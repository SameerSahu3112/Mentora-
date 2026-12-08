import Link from 'next/link';
import { SiteHeader, SiteFooter } from './components/SiteChrome';

const STEPS = [
  { label: 'Diagnose', detail: 'Baseline test' },
  { label: 'Plan', detail: 'Weekly map' },
  { label: 'Practice', detail: 'Curated sets' },
  { label: 'Review', detail: '1:1 mentor call' },
];

const METHOD = [
  {
    index: '01',
    title: 'Diagnose',
    body: 'A short, honest diagnostic maps what you already know and — more importantly — what you only think you know.',
  },
  {
    index: '02',
    title: 'Plan',
    body: 'Your mentor converts the syllabus into a weekly rhythm: chapters, problem sets, and revision windows you can actually keep.',
  },
  {
    index: '03',
    title: 'Compound',
    body: 'Weekly batch sessions and personal calls keep the loop tight. Small corrections, repeated, become rank movement.',
  },
];

const BATCHES = [
  {
    index: '01',
    name: 'Rise',
    kicker: 'JEE Main · January',
    body: 'A focused sprint through the highest-yield JEE Main chapters, built for Classes 11 and 12.',
    price: '₹299',
    meta: 'Self-paced + weekly batch',
  },
  {
    index: '02',
    name: 'Spark',
    kicker: 'JEE Main · April',
    body: 'Depth over dashboards. Full-syllabus coverage with structured revision and multi-tier testing.',
    price: '₹499',
    meta: 'Classes 12 & droppers',
  },
  {
    index: '03',
    name: 'Apex',
    kicker: 'JEE Advanced',
    body: 'Cross-subject problem archives and mentor-led crucibles for students chasing the top percentile.',
    price: '₹699',
    meta: 'By diagnostic call',
  },
];

const PROCESS = [
  ['01', 'Choose a track', 'Review the three programmes and pick the one that matches your target exam.'],
  ['02', 'Submit details', 'A short application allocates your student ID and reserves a seat.'],
  ['03', 'Speak with a mentor', 'A 20-minute call maps your syllabus, targets, and weekly rhythm.'],
  ['04', 'Begin the work', 'Portal access, resources, and your first weekly plan go live.'],
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:pt-20 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px]">
          <div className="absolute left-1/2 top-[-220px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-secondary/[0.07] blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-[1100px]">
          <p className="eyebrow">Admissions · 2026 Cohort · Classes 9–12</p>

          <h1 className="mt-7 max-w-[900px] font-display text-[52px] font-light leading-[1.02] tracking-[-0.02em] text-on-surface sm:text-[68px] lg:text-[86px]">
            Prepare for JEE with{' '}
            <span className="gold-italic">quiet precision</span>.
          </h1>

          <p className="mt-7 max-w-2xl text-[15px] leading-relaxed text-on-surface-variant sm:text-base">
            Structured self-paced curricula, weekly batch sessions, and personal mentor calls —
            engineered for students in Classes 9 to 12 who would rather understand deeply than
            watch endlessly.
          </p>

          <div className="mt-11 grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.label}>
                <div
                  className={`h-[3px] rounded-full ${
                    i === 0 ? 'bg-primary' : 'bg-outline-variant/80'
                  }`}
                />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
                  <span className="text-on-surface">0{i + 1}.</span> {step.label}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-outline/70">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Programme format panel */}
          <div className="panel mt-14 p-6 shadow-panel sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[32px] leading-tight text-on-surface sm:text-[38px]">
                  Programme Format
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-on-surface-variant">
                  One unified mentorship track for every student — a flat fee whether you join
                  early or sprint to the exam.
                </p>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-outline">
                1st Edition · 2026
              </span>
            </div>

            <div className="hairline my-7" />

            <div className="rounded-[1.4rem] border border-secondary/45 bg-surface-container p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/40 text-secondary">
                  <span className="material-symbols-outlined text-[22px]">groups</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-secondary">
                  Selected
                </span>
              </div>

              <h3 className="mt-7 font-display text-[30px] leading-tight text-on-surface sm:text-[34px]">
                Full Mentorship Track{' '}
                <span className="text-on-surface-variant">(Classes 9–12)</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-on-surface-variant">
                Self-paced modules, weekly batch sessions, and a personal mentor on call. Capped
                at 50 students per batch so nobody disappears into a video library.
              </p>

              <div className="mt-7 grid gap-px overflow-hidden rounded-xl border border-outline-variant/60 bg-outline-variant/60 sm:grid-cols-3">
                {[
                  ['1:1 mentor calls', 'Weekly, 30 minutes'],
                  ['Batch sessions', 'Live, twice a week'],
                  ['Problem archives', 'Curated, JEE-level'],
                ].map(([title, sub]) => (
                  <div key={title} className="bg-surface-container-low px-4 py-4">
                    <p className="text-sm text-on-surface">{title}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-outline">
                      {sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[1.4rem] border border-outline-variant/60 bg-surface-container-low px-6 py-5">
              <div>
                <p className="font-display text-[24px] leading-tight text-on-surface">
                  Self-Paced Archive
                </p>
                <p className="mt-1 text-[13px] text-on-surface-variant">
                  Recorded modules and problem sets, without the mentor layer.
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-outline">
                From ₹1,499 / programme
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/auth/signup" className="btn-ivory">
                Begin Application
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </Link>
              <Link href="/courses" className="btn-ghost">
                Compare programmes
                <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Method */}
      <section id="method" className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">The Method</p>
              <h2 className="mt-4 max-w-2xl font-display text-[44px] leading-[1.05] text-on-surface sm:text-[58px]">
                A small loop, run with{' '}
                <span className="gold-italic">discipline</span>.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-on-surface-variant">
              No marathon lectures. No borrowed toppers’ timetables. A tight feedback loop,
              repeated until it compounds.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-outline-variant/60 bg-outline-variant/60 md:grid-cols-3">
            {METHOD.map((item) => (
              <div key={item.index} className="bg-surface-container-low p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-secondary">
                  {item.index}
                </p>
                <h3 className="mt-6 font-display text-[32px] text-on-surface">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              ['50', 'students max per batch'],
              ['2×', 'live sessions every week'],
              ['3', 'JEE tracks, one mentor'],
            ].map(([figure, label]) => (
              <div key={label} className="flex items-baseline gap-4 border-l border-outline-variant/60 pl-5">
                <span className="stat-figure">{figure}</span>
                <span className="text-[13px] leading-snug text-on-surface-variant">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Batches */}
      <section
        id="batches"
        className="border-t border-outline-variant/50 bg-surface-container-lowest/60 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-[1100px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Batches · 2026</p>
              <h2 className="mt-4 font-display text-[44px] leading-[1.05] text-on-surface sm:text-[58px]">
                Choose your <span className="gold-italic">distance</span>.
              </h2>
            </div>
            <Link href="/courses" className="btn-outline px-5 py-2.5">
              Full programme guide
              <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
            </Link>
          </div>

          <div className="mt-14 overflow-hidden rounded-[1.5rem] border border-outline-variant/60">
            {BATCHES.map((batch, i) => (
              <Link
                key={batch.name}
                href="/courses"
                className={`group grid items-center gap-6 bg-surface-container-low p-7 transition-colors hover:bg-surface-container sm:p-9 md:grid-cols-12 ${
                  i !== 0 ? 'border-t border-outline-variant/60' : ''
                }`}
              >
                <div className="md:col-span-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-outline">
                    {batch.index}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-secondary">
                    {batch.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-[40px] leading-none text-on-surface transition-colors group-hover:text-secondary">
                    {batch.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-on-surface-variant">
                    {batch.body}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-outline">
                    Includes
                  </p>
                  <p className="mt-2 text-sm text-on-surface-variant">{batch.meta}</p>
                </div>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <p className="font-display text-[38px] leading-none text-secondary">
                    {batch.price}
                  </p>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/80 text-on-surface-variant transition-all group-hover:border-secondary/60 group-hover:text-secondary">
                    <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-outline">
            Application verified · Seat confirmed at database level · No hidden fees
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div className="max-w-2xl">
            <p className="eyebrow">Admissions</p>
            <h2 className="mt-4 font-display text-[42px] leading-[1.06] text-on-surface sm:text-[56px]">
              Four steps. <span className="gold-italic">No theatre.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(([index, title, body]) => (
              <div key={index} className="border-t border-outline-variant/70 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-secondary">
                  {index}
                </p>
                <h3 className="mt-4 font-display text-[26px] leading-tight text-on-surface">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-on-surface-variant">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="border-t border-outline-variant/50 bg-surface-container-lowest px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="font-display text-[34px] font-light leading-[1.25] text-on-surface sm:text-[46px]">
            “The goal isn’t to finish the syllabus. It’s to walk into the exam hall{' '}
            <span className="gold-italic">unafraid</span>.”
          </p>
          <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.26em] text-outline">
            The Mentora principle · Cohort ’26
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-10">
        <div className="panel mx-auto max-w-[1100px] px-6 py-16 text-center sm:px-12">
          <p className="eyebrow">Admissions · Closing 25 Dec</p>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-[42px] leading-[1.05] text-on-surface sm:text-[60px]">
            Your seat is one <span className="gold-italic">conversation</span> away.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Begin the five-minute application. We’ll confirm your batch, your mentor, and your
            first week of work.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/auth/signup" className="btn-gold">
              Apply for Cohort ’26
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
            <Link href="/contact" className="btn-outline">
              Talk to admissions
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
