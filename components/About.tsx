import Image from "next/image";
import { profile, stats } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function About() {
  const facts = [
    { label: "Birthday", value: profile.birthday },
    { label: "Phone", value: profile.phone },
    { label: "City", value: profile.city },
    { label: "Age", value: String(profile.age) },
    { label: "Degree", value: profile.degree },
    { label: "Email", value: profile.email },
    { label: "Freelance", value: profile.freelance },
  ];

  return (
    <section id="about" className="section-pad bg-[var(--surface)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10 max-w-3xl">
            <p className="section-kicker">About</p>
            <h2 className="section-title">Who I am</h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">{profile.about}</p>
          </header>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-[280px_1fr]">
          <Reveal delay={100}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
                {profile.title}
              </h3>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="border-b border-[var(--line)] pb-3">
                    <dt className="text-xs uppercase tracking-wider text-[var(--muted)]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="border-t-2 border-[var(--accent)] pt-4">
                <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink)]">
                  {s.value}
                </p>
                <p className="mt-2 font-semibold text-[var(--ink)]">{s.label}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
