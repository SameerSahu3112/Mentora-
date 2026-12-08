import Link from 'next/link';

const NAV_LINKS = [
  { href: '/courses', label: 'Programmes' },
  { href: '/#method', label: 'The Method' },
  { href: '/#batches', label: 'Batches' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function AnnouncementBar() {
  return (
    <div className="border-b border-outline-variant/50 bg-surface-container-lowest">
      <div className="mx-auto flex max-w-[1240px] items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-on-surface-variant sm:text-[10px] sm:tracking-[0.2em]">
        <span className="text-secondary">Mentora Cohort ’26</span>
        <span className="text-outline/60">·</span>
        <span>Admissions open · Classes 9–12</span>
        <span className="hidden text-outline/60 md:inline">·</span>
        <span className="hidden md:inline">Weekly 1:1 mentor calls</span>
        <span className="hidden text-outline/60 lg:inline">·</span>
        <span className="hidden lg:inline">Enrolment closes 25 Dec</span>
      </div>
    </div>
  );
}

export function Logo({ compact = false }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-secondary/35 bg-surface-container-lowest/80 font-display text-[26px] leading-none text-secondary transition-colors group-hover:border-secondary/70">
        M
      </span>
      <span className="leading-none">
        <span className="block font-display text-[23px] tracking-tight text-on-surface">
          Mentora
        </span>
        {!compact && (
          <span className="mt-1.5 block font-mono text-[8px] uppercase tracking-[0.26em] text-outline">
            JEE Preparation
          </span>
        )}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 px-3 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full border border-outline-variant/70 bg-surface-container-low/85 px-3 py-2.5 shadow-panel backdrop-blur-xl sm:px-4">
          <Logo />

          <nav className="hidden items-center rounded-full border border-outline-variant/60 bg-surface-container/50 p-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/auth/login"
              className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-on-surface-variant transition-colors hover:text-on-surface sm:block"
            >
              Log in
            </Link>

            <details className="group relative lg:hidden">
              <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-outline-variant/70 text-on-surface-variant transition-colors hover:text-on-surface [&::-webkit-details-marker]:hidden">
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </summary>
              <div className="absolute right-0 top-12 z-50 w-60 rounded-2xl border border-outline-variant/70 bg-surface-container-low p-2 shadow-panel">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant transition-colors hover:bg-surface-container hover:text-secondary"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/auth/login"
                  className="mt-1 block border-t border-outline-variant/60 px-4 pb-2 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant transition-colors hover:text-secondary sm:hidden"
                >
                  Log in
                </Link>
              </div>
            </details>

            <Link href="/auth/signup" className="btn-outline px-5 py-2.5">
              Apply Now
              <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant/50 bg-surface-container-lowest">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/35 font-display text-[32px] leading-none text-secondary">
                M
              </span>
              <div>
                <p className="font-display text-[30px] leading-none text-on-surface">Mentora</p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.28em] text-outline">
                  JEE Preparation · Classes 9–12
                </p>
              </div>
            </div>
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-on-surface-variant">
              Structured self-paced curricula, weekly batch sessions, and personal mentor calls —
              engineered for students who would rather understand deeply than watch endlessly.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3 text-sm text-on-surface-variant">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-secondary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-5">Portals</p>
            <ul className="space-y-3 text-sm text-on-surface-variant">
              <li>
                <Link href="/student/dashboard" className="transition-colors hover:text-secondary">
                  Student
                </Link>
              </li>
              <li>
                <Link href="/teacher/dashboard" className="transition-colors hover:text-secondary">
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="/admin/dashboard" className="transition-colors hover:text-secondary">
                  Administration
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="transition-colors hover:text-secondary">
                  Stories
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <p className="eyebrow mb-5">Mentorship Desk</p>
            <ul className="space-y-3 text-sm text-on-surface-variant">
              <li className="break-all text-[13px]">support@mentora.example.com</li>
              <li>+91 98765 43210</li>
              <li>Mon – Sat · 10:00 – 18:00 IST</li>
            </ul>
            <Link href="/auth/signup" className="btn-outline mt-6 px-5 py-2.5">
              Begin Application
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-outline-variant/50 pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-outline sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mentora. All rights reserved.</p>
          <p>Built for the long game.</p>
        </div>
      </div>
    </footer>
  );
}
