import ChangePasswordForm from "@/app/components/ChangePasswordForm";

export default function AdminSettings() {
  return (
    <main className="min-h-screen bg-surface px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-2xl">
        <a href="/admin/dashboard" className="btn-ghost">
          <span className="material-symbols-outlined text-[15px]">arrow_back</span>
          Back to dashboard
        </a>

        <p className="eyebrow mt-10">Workspace</p>
        <h1 className="mt-4 font-display text-[40px] font-light leading-[1.05] text-on-surface">
          Settings
        </h1>

        <section className="panel mt-10 p-7 sm:p-9">
          <p className="eyebrow">Account</p>
          <h2 className="mt-3 font-display text-2xl text-on-surface">Change password</h2>
          <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
            Rotate the password you use to sign in. Use at least 8 characters.
          </p>
          <div className="hairline my-7" />
          <ChangePasswordForm />
        </section>

        <section className="panel mt-6 p-7 sm:p-9">
          <p className="eyebrow">Environment</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="field-label">Site name</dt>
              <dd className="text-sm text-on-surface">Mentora</dd>
            </div>
            <div>
              <dt className="field-label">Environment</dt>
              <dd className="text-sm text-on-surface">Production</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
