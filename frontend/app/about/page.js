import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Understanding over coverage',
    body: 'Finishing the syllabus is not the goal. Walking into the exam hall unafraid is. We plan around mastery, not page counts.',
  },
  {
    index: '02',
    title: 'Small batches, real attention',
    body: 'Every batch is capped at 50 students. Your mentor knows your name, your weak chapters, and what you avoided last week.',
  },
  {
    index: '03',
    title: 'Honest measurement',
    body: 'Diagnostics, weekly checks, and review calls. If the plan is not working, we change the plan — not the story.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="relative overflow-hidden px-6 pb-16 pt-16 sm:pt-24 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
          <div className="absolute left-1/2 top-[-220px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-secondary/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1000px]">
          <p className="eyebrow">About · Mentora</p>
          <h1 className="mt-6 max-w-3xl font-display text-[48px] font-light leading-[1.02] text-on-surface sm:text-[66px] lg:text-[78px]">
            Built for the <span className="gold-italic">long game</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
            Mentora is a student-focused JEE preparation platform for Classes 9–12. We pair
            structured, self-paced curricula with live batch sessions and personal mentor calls —
            one calm system instead of ten scattered resources.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {[
              ['2026', 'first full cohort'],
              ['3', 'JEE tracks'],
              ['50', 'students max per batch'],
            ].map(([figure, label]) => (
              <div key={label} className="border-l border-outline-variant/60 pl-5">
                <p className="stat-figure">{figure}</p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-outline">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1000px]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Our Story</p>
              <h2 className="mt-4 font-display text-[40px] leading-[1.06] text-on-surface">
                Fewer tools. <span className="gold-italic">Better</span> ones.
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-on-surface-variant lg:col-span-8 lg:pt-2">
              <p>
                Most JEE preparation fails quietly: a student collects lectures, notes, test
                series, and advice from five different places, then drowns in the maintenance of
                it all. The work is real, but the system is not.
              </p>
              <p>
                Mentora was built to remove that overhead. One curriculum, one mentor, one weekly
                rhythm. Every resource in the platform has a place in the plan, and every plan is
                reviewed with a human who knows the student.
              </p>
              <p>
                We are intentionally small. Batches are capped, admissions are manual, and we
                would rather run three tracks well than thirty badly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 bg-surface-container-lowest/60 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1000px]">
          <p className="eyebrow">What we believe</p>
          <h2 className="mt-4 max-w-2xl font-display text-[40px] leading-[1.06] text-on-surface sm:text-[52px]">
            Three principles, held <span className="gold-italic">tightly</span>.
          </h2>

          <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-outline-variant/60">
            {PRINCIPLES.map((principle, i) => (
              <div
                key={principle.index}
                className={`grid gap-4 bg-surface-container-low p-7 sm:grid-cols-12 sm:p-9 ${
                  i !== 0 ? 'border-t border-outline-variant/60' : ''
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-secondary sm:col-span-1">
                  {principle.index}
                </p>
                <h3 className="font-display text-[28px] leading-tight text-on-surface sm:col-span-4">
                  {principle.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant sm:col-span-7">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-between gap-6 rounded-[1.5rem] border border-outline-variant/60 bg-surface-container-low px-8 py-10">
          <div>
            <h2 className="font-display text-[34px] leading-tight text-on-surface">
              Come do the <span className="gold-italic">work</span>.
            </h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              Admissions for the 2026 cohort are open until 25 December.
            </p>
          </div>
          <Link href="/auth/signup" className="btn-gold">
            Apply Now
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
