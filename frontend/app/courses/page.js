import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

const PROGRAMMES = [
  {
    name: 'Rise',
    kicker: 'JEE Main · January',
    price: '₹299',
    summary: 'A focused sprint through the highest-yield JEE Main chapters, built for Classes 11 and 12.',
    includes: ['High-yield chapter modules', 'Recorded archive access', 'Weekly batch session', 'One mentor call / month'],
    featured: false,
  },
  {
    name: 'Spark',
    kicker: 'JEE Main · April',
    price: '₹499',
    summary: 'Depth over dashboards. Full-syllabus coverage with structured revision and multi-tier testing.',
    includes: ['Complete syllabus coverage', 'Multi-tier test archive', 'Two batch sessions / week', 'Weekly 1:1 mentor call'],
    featured: true,
  },
  {
    name: 'Apex',
    kicker: 'JEE Advanced',
    price: '₹699',
    summary: 'Cross-subject problem archives and mentor-led crucibles for students chasing the top percentile.',
    includes: ['Advanced problem archives', 'Cross-subject crucibles', 'Two batch sessions / week', 'Weekly 1:1 mentor call'],
    featured: false,
  },
];

const FAQ = [
  ['How is a batch assigned?', 'Every application is reviewed by the admissions team. Your diagnostic call confirms the batch and mentor.'],
  ['Is the fee one-time?', 'Yes. The programme fee is one-time for the 2026 cohort. There are no recurring platform charges.'],
  ['Can I switch tracks?', 'Within the first two weeks, yes — speak to your mentor and admissions will move the seat.'],
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="relative overflow-hidden px-6 pb-16 pt-16 sm:pt-24 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
          <div className="absolute left-1/2 top-[-220px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-secondary/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1100px]">
          <p className="eyebrow">Programmes · 2026 Cohort</p>
          <h1 className="mt-6 max-w-3xl font-display text-[48px] font-light leading-[1.02] text-on-surface sm:text-[66px] lg:text-[80px]">
            Three tracks. One <span className="gold-italic">standard</span>.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Every programme pairs curated self-paced modules with live batch sessions and personal
            mentorship. Choose the distance you need to cover.
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {PROGRAMMES.map((programme) => (
              <div
                key={programme.name}
                className={`relative flex flex-col rounded-[1.5rem] border p-7 transition-all ${
                  programme.featured
                    ? 'border-secondary/55 bg-surface-container shadow-glow'
                    : 'border-outline-variant/70 bg-surface-container-low hover:border-outline'
                }`}
              >
                {programme.featured && (
                  <span className="absolute -top-3 left-7 rounded-full border border-secondary/50 bg-surface px-3 py-1 font-mono text-[8px] uppercase tracking-[0.22em] text-secondary">
                    Most enrolled
                  </span>
                )}

                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-secondary">
                  {programme.kicker}
                </p>
                <h2 className="mt-4 font-display text-[42px] leading-none text-on-surface">
                  {programme.name}
                </h2>
                <p className="mt-3 min-h-[60px] text-[13px] leading-relaxed text-on-surface-variant">
                  {programme.summary}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-t border-outline-variant/60 pt-6">
                  <span className="font-display text-[44px] leading-none text-secondary">
                    {programme.price}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-outline">
                    one-time
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {programme.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-on-surface-variant">
                      <span className="material-symbols-outlined mt-[1px] text-[15px] text-secondary">
                        check
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth/signup"
                  className={programme.featured ? 'btn-gold mt-8 w-full' : 'btn-outline mt-8 w-full'}
                >
                  Apply Now
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-outline">
            Application verified · Seat confirmed at database level · No hidden fees
          </p>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Included in every track</p>
              <h2 className="mt-4 font-display text-[40px] leading-[1.06] text-on-surface">
                The parts that <span className="gold-italic">matter</span>.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-surface-variant">
                No tier hides the essentials. Every student gets the same mentoring standard and
                the same access to the problem archives.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-outline-variant/60 bg-outline-variant/60 sm:grid-cols-2 lg:col-span-8">
              {[
                ['Structured syllabus', 'Chapter-by-chapter plans, not a playlist.', 'menu_book'],
                ['Recorded archives', 'Revisit any session, at any pace.', 'history_edu'],
                ['Weekly mentorship', 'Thirty focused minutes with your mentor.', 'call'],
                ['Curated problem sets', 'JEE-level, sequenced by difficulty.', 'task_alt'],
              ].map(([title, body, icon]) => (
                <div key={title} className="bg-surface-container-low p-7">
                  <span className="material-symbols-outlined text-[22px] text-secondary">{icon}</span>
                  <h3 className="mt-5 font-display text-[25px] leading-tight text-on-surface">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-on-surface-variant">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/50 bg-surface-container-lowest/60 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[880px]">
          <p className="eyebrow">Questions</p>
          <h2 className="mt-4 font-display text-[40px] leading-[1.06] text-on-surface sm:text-[52px]">
            Before you <span className="gold-italic">apply</span>.
          </h2>

          <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-outline-variant/60">
            {FAQ.map(([question, answer], i) => (
              <div
                key={question}
                className={`bg-surface-container-low px-6 py-6 sm:px-8 ${
                  i !== 0 ? 'border-t border-outline-variant/60' : ''
                }`}
              >
                <h3 className="font-display text-[23px] leading-tight text-on-surface">{question}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-on-surface-variant">{answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/auth/signup" className="btn-gold">
              Begin Application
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
