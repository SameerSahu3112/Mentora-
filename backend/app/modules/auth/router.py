"""Auth domain routes.

Phase 2: Identity and Access Control
- POST /auth/signup — student registration
- POST /auth/login — login with Student ID or email + password
- POST /auth/logout — logout
- GET /auth/me — current user profile
"""

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.permissions import require_admin
from app.core.rate_limit import check_rate_limit, client_ip
from app.core.security import hash_password, verify_password
from app.modules.auth.schemas import (
    StudentSignupRequest,
    StudentSignupResponse,
    LoginRequest,
    LoginResponse,
    MeResponse,
    LogoutResponse,
    ChangePasswordRequest,
    ChangePasswordResponse,
)
from app.modules.auth.service import AuthService
from app.modules.users.schemas import TeacherCreateRequest, TeacherProfileAdminResponse
from app.modules.users.models import StudentProfile, TeacherProfile
from app.modules.auth.models import User, UserRole
from app.modules.auth.dependencies import get_current_user as get_authenticated_user

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=StudentSignupResponse, status_code=status.HTTP_201_CREATED)
async def signup_student(
    data: StudentSignupRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Register a new student.

    Creates user account, student profile, and assigns the student role.
    Generates a unique Student ID. Password is hashed with Argon2id.
    """
    allowed, _ = await check_rate_limit(
        f"signup:{client_ip(request)}", max_requests=10, window_seconds=3600
    )
    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many registrations from this address. Please try again later.",
            headers={"Retry-After": "3600"},
        )

    try:
        profile = await AuthService.signup_student(db, data)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(exc))

    return StudentSignupResponse(
        user_id=str(profile.user_id),
        student_id=profile.student_id,
        email=profile.email,
        full_name=profile.full_name,
        class_level=profile.class_level,
    )


@router.post("/login", response_model=LoginResponse)
async def login(
    data: LoginRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Log in with Student ID or email plus password.

    On success, sets a secure HTTP-only session cookie. Login attempts are
    rate limited per client IP and per account identifier to blunt
    brute-force attacks.
    """
    ip = client_ip(request)
    identifier = data.identifier.strip().lower()

    allowed_ip, _ = await check_rate_limit(
        f"login:ip:{ip}", max_requests=50, window_seconds=300
    )
    allowed_account, _ = await check_rate_limit(
        f"login:acct:{identifier}", max_requests=8, window_seconds=300
    )
    if not allowed_ip or not allowed_account:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many login attempts. Please wait a few minutes and try again.",
            headers={"Retry-After": "300"},
        )

    user = await AuthService.authenticate(db, data.identifier, data.password)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )

    request.session.clear()
    request.session["user_id"] = str(user.id)

    return LoginResponse(
        user={
            "id": str(user.id),
            "email": user.email,
            "role": user.role,
            "is_active": user.is_active,
        },
    )


@router.post("/change-password", response_model=ChangePasswordResponse)
async def change_password(
    data: ChangePasswordRequest,
    current_user: User = Depends(get_authenticated_user),
    db: AsyncSession = Depends(get_db),
):
    """Change the password for the signed-in account.

    Requires the current password. Other active sessions are not revoked
    because sessions are stateless signed cookies; the user should sign out
    on shared devices.
    """
    if not verify_password(data.current_password, current_user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Current password is incorrect",
        )

    if data.current_password == data.new_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from the current password",
        )

    current_user.password_hash = hash_password(data.new_password)
    await db.commit()

    return ChangePasswordResponse()


@router.post("/logout", response_model=LogoutResponse)
async def logout(request: Request):
    """Log out — clear the signed session cookie."""
    request.session.clear()
    return LogoutResponse()


@router.get("/me", response_model=MeResponse)
async def get_current_user(
    current_user: User = Depends(get_authenticated_user),
):
    """Get the current user's profile from the signed session."""
    profile = current_user.student_profile
    return MeResponse(
        id=current_user.id,
        email=current_user.email,
        role=current_user.role,
        is_active=current_user.is_active,
        student_id=profile.student_id if profile else None,
        full_name=profile.full_name if profile else (
            current_user.teacher_profile.full_name
            if current_user.teacher_profile
            else None
        ),
        class_level=profile.class_level if profile else None,
        phone=profile.phone if profile else (
            current_user.teacher_profile.phone
            if current_user.teacher_profile
            else None
        ),
    )


# ---------------------------------------------------------------------------
# Admin-only: create teacher account (no teacher self-registration)
# ---------------------------------------------------------------------------

@router.post(
    "/admin/teachers",
    response_model=TeacherProfileAdminResponse,
    status_code=status.HTTP_201_CREATED,
)
async def admin_create_teacher(
    data: TeacherCreateRequest,
    db: AsyncSession = Depends(get_db),
    current_admin: User = Depends(require_admin),
):
    """Admin creates a teacher account.

    Teachers cannot self-register. Only Admin can call this endpoint.
    Phase 2: role check is a placeholder; full admin auth in Phase 2 middleware.
    """
    # Check email uniqueness
    existing = await db.execute(
        User.__table__.select().where(User.email == data.email)  # type: ignore[attr-defined]
    )
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )

    password_hash = hash_password(data.password)

    try:
        user = User(
            email=data.email,
            password_hash=password_hash,
            role="teacher",
            is_active=True,
        )
        db.add(user)
        await db.flush()

        user_role = UserRole(user_id=user.id, role="teacher")
        db.add(user_role)

        profile = TeacherProfile(
            user_id=user.id,
            full_name=data.full_name,
            phone=data.phone,
            bio=data.bio,
            is_public=False,
        )
        db.add(profile)

        await db.commit()
        await db.refresh(profile)
        return TeacherProfileAdminResponse(
            id=str(profile.id),
            user_id=str(profile.user_id),
            full_name=profile.full_name,
            bio=profile.bio,
            is_public=profile.is_public,
            phone=profile.phone,
            email=user.email,
            created_at=profile.created_at,
            updated_at=profile.updated_at,
        )

    except Exception:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create teacher account",
        )
