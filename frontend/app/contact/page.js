import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

const CHANNELS = [
  ['Admissions', 'Admissions team · Classes 9–12', 'admissions@mentora.example.com', 'mail'],
  ['Support', 'Portal, access, and billing help', 'support@mentora.example.com', 'support_agent'],
  ['Phone', 'Mon – Sat · 10:00 – 18:00 IST', '+91 98765 43210', 'call'],
];

const ANSWERS = [
  ['How do I know which programme fits?', 'Start with the diagnostic call. Your mentor will recommend Rise, Spark, or Apex based on your target and current level.'],
  ['What happens after I apply?', 'Admissions reviews your details, allocates a student ID, and schedules a short call. Seat confirmation follows the call.'],
  ['Do you offer scholarships?', 'A limited number of need-based seats are reviewed case by case. Mention it on the call and the team will share the process.'],
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="relative overflow-hidden px-6 pb-16 pt-16 sm:pt-24 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
          <div className="absolute left-1/2 top-[-220px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-secondary/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1000px]">
          <p className="eyebrow">Contact · Admissions Desk</p>
          <h1 className="mt-6 max-w-3xl font-display text-[48px] font-light leading-[1.02] text-on-surface sm:text-[66px] lg:text-[78px]">
            Ask us <span className="gold-italic">anything</span>.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Questions about programmes, batches, fees, or enrolment — a human replies within one
            working day.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {CHANNELS.map(([label, sub, value, icon]) => (
              <div
                key={label}
                className="rounded-[1.4rem] border border-outline-variant/70 bg-surface-container-low p-6"
              >
                <span className="material-symbols-outlined text-[22px] text-secondary">{icon}</span>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-outline">
                  {label}
                </p>
                <p className="mt-2 text-sm text-on-surface">{value}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-on-surface-variant">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1000px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Enquiries</p>
            <h2 className="mt-4 font-display text-[40px] leading-[1.06] text-on-surface">
              The fastest <span className="gold-italic">path</span>.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-surface-variant">
              If you already know the programme you want, skip the queue and submit an
              application. Admissions will call you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth/signup" className="btn-gold">
                Begin Application
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </Link>
              <a href="mailto:admissions@mentora.example.com" className="btn-outline">
                Email admissions
              </a>
            </div>

            <div className="mt-10 rounded-[1.4rem] border border-outline-variant/60 bg-surface-container-low p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-secondary">
                Visit by appointment
              </p>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                Mentora Studio
                <br />
                Sector 62, Noida
                <br />
                Uttar Pradesh 201309
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[1.5rem] border border-outline-variant/60">
              {ANSWERS.map(([question, answer], i) => (
                <div
                  key={question}
                  className={`bg-surface-container-low px-6 py-6 sm:px-8 ${
                    i !== 0 ? 'border-t border-outline-variant/60' : ''
                  }`}
                >
                  <h3 className="font-display text-[23px] leading-tight text-on-surface">
                    {question}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-on-surface-variant">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
