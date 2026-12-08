import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

const RECORD = [
  ['Diagnostic to first plan', 'Within 72 hours of the intro call'],
  ['Weekly mentor check-in', '30 minutes, every week'],
  ['Batch size ceiling', '50 students, enforced at enrolment'],
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="relative overflow-hidden px-6 pb-16 pt-16 sm:pt-24 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
          <div className="absolute left-1/2 top-[-220px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-secondary/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1000px]">
          <p className="eyebrow">Student Stories · Consent First</p>
          <h1 className="mt-6 max-w-3xl font-display text-[48px] font-light leading-[1.02] text-on-surface sm:text-[66px] lg:text-[78px]">
            Results, <span className="gold-italic">honestly</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
            We do not publish invented toppers, stock photos, or unverified scores. Student
            stories and results appear here only when a student has given explicit written
            consent.
          </p>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1000px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our Policy</p>
            <h2 className="mt-4 font-display text-[40px] leading-[1.06] text-on-surface">
              No borrowed <span className="gold-italic">glory</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              Mentora is new. The first cohort is in progress. When students choose to share their
              experience — name, score, or story — we will publish it here exactly as approved.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              Until then, judge us by the process, not the marketing: capped batches, named
              mentors, and a weekly rhythm you can hold us to.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[1.5rem] border border-outline-variant/60">
              {RECORD.map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex flex-wrap items-center justify-between gap-3 bg-surface-container-low px-6 py-6 sm:px-8 ${
                    i !== 0 ? 'border-t border-outline-variant/60' : ''
                  }`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-outline">
                    {label}
                  </span>
                  <span className="text-sm text-on-surface">{value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-dashed border-outline-variant/70 bg-surface-container-lowest px-6 py-10 text-center sm:px-8">
              <span className="material-symbols-outlined text-[24px] text-secondary">
                verified_user
              </span>
              <p className="mt-4 font-display text-[26px] leading-tight text-on-surface">
                Story slots are reserved for consented students.
              </p>
              <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-on-surface-variant">
                Cohort ’26 is underway. Approved stories will be added after the first review
                cycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 bg-surface-container-lowest/60 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1000px] rounded-[1.5rem] border border-outline-variant/60 bg-surface-container-low px-8 py-12 text-center">
          <p className="eyebrow">Cohort ’26</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-[38px] leading-[1.06] text-on-surface sm:text-[50px]">
            Be part of the <span className="gold-italic">first</span> record.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/auth/signup" className="btn-gold">
              Apply Now
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
            <Link href="/courses" className="btn-outline">
              View programmes
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
