import { PROFILE, TECH_GROUPS } from '../data/portfolioData';

export function StackAndAbout() {
  return (
    <>
      {/* Technologies Section */}
      <section
        id="stack"
        className="mx-auto max-w-[90rem] border-t border-[var(--border-subtle)] px-5 py-16 md:px-10 md:py-24"
      >
        <div className="mb-10">
          <p className="font-mono-ui mb-2 text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
            ENGINEERING TOOLKIT
          </p>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technologies Used
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.title}
              className="border border-[var(--border-subtle)] bg-[var(--surface-default)] p-6"
            >
              <h3 className="font-mono-ui mb-4 border-b border-[var(--border-subtle)] pb-2.5 text-xs font-bold tracking-[0.2em] text-[var(--accent)] uppercase">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                    <span className="font-mono-ui text-xs text-[var(--text-muted)]">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* About Section — focused on web engineering & data precision */}
      <section
        id="about"
        className="mx-auto max-w-[90rem] border-t border-[var(--border-subtle)] px-5 py-16 md:px-10 md:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-ui mb-2 text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              BACKGROUND
            </p>
            <h2 className="font-display text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Precision-Driven Builder
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-7">
            <p>
              I’m <strong className="text-[var(--text-primary)]">{PROFILE.name}</strong>, a
              full-stack web developer based in {PROFILE.location}. I design and ship fast client
              websites, booking platforms, and custom admin dashboards using React, Next.js,
              TypeScript, Tailwind CSS, and Cloudflare edge infrastructure.
            </p>
            <p>
              Alongside freelance web engineering, I work as a Junior Research Analyst at{' '}
              <strong className="text-[var(--text-primary)]">Excelra Knowledge Solutions</strong>,
              curating and validating structured records in complex databases with 98% accuracy.
              That analytical discipline carries directly into how I model schemas, validate forms
              with Zod, and build reliable admin portals.
            </p>

            <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
              <div>
                <span className="font-mono-ui block text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  LOCATION
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.location}
                </span>
              </div>
              <div>
                <span className="font-mono-ui block text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  EDUCATION
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  M.Sc. · Andhra University (2025)
                </span>
              </div>
              <div>
                <span className="font-mono-ui block text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  FOCUS
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  Full-Stack Web &amp; Admin CMS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
