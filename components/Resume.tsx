import { certifications, education, experience, profile } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Resume() {
  return (
    <section id="resume" className="section-pad bg-[var(--surface)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10">
            <p className="section-kicker">Resume</p>
            <h2 className="section-title">Experience & education</h2>
          </header>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                Summary
              </h3>
              <article className="relative border-l-2 border-[var(--line)] pl-6">
                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[var(--accent)]" />
                <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                  {profile.name}
                </h4>
                <p className="mt-3 text-[var(--muted)] leading-relaxed">{profile.summary}</p>
                <ul className="mt-4 space-y-1 text-sm text-[var(--ink)]">
                  <li>{profile.address}</li>
                  <li>{profile.phone}</li>
                  <li>{profile.email}</li>
                </ul>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <h3 className="mb-6 mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                Education
              </h3>
              <div className="space-y-8">
                {education.map((item) => (
                  <article
                    key={item.title}
                    className="relative border-l-2 border-[var(--line)] pl-6"
                  >
                    <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[var(--accent)]" />
                    <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-deep)]">
                      {item.period}
                    </p>
                    <p className="mt-1 italic text-[var(--muted)]">{item.place}</p>
                    {item.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <h3 className="mb-6 mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                Certifications
              </h3>
              <ul className="space-y-3 border-l-2 border-[var(--line)] pl-6 text-sm text-[var(--muted)]">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal delay={120}>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                Professional Experience
              </h3>
              <div className="space-y-8">
                {experience.map((item) => (
                  <article
                    key={`${item.title}-${item.period}`}
                    className="relative border-l-2 border-[var(--line)] pl-6"
                  >
                    <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[var(--accent)]" />
                    <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-deep)]">
                      {item.period}
                    </p>
                    <p className="mt-1 italic text-[var(--muted)]">{item.place}</p>
                    {item.points.length > 0 && (
                      <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--muted)]">
                        {item.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
