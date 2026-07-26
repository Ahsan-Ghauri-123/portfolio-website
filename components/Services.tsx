"use client";

import { motion } from "motion/react";
import { commitments, services } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="section-pad bg-[var(--surface)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10 max-w-3xl">
            <p className="section-kicker">Services</p>
            <h2 className="section-title">What I can build for you</h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Development services to help businesses and individuals bring ideas to
              life — from cross-platform mobile apps and full stack websites to
              AI-powered features and app store deployment.
            </p>
          </header>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90}>
              <motion.article
                whileHover={{ y: -6, borderColor: "var(--accent)" }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="border border-[var(--line)] bg-white p-6"
              >
                <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {s.description}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyWorkWithMe() {
  return (
    <section id="why-me" className="section-pad bg-[var(--surface-2)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10 max-w-3xl">
            <p className="section-kicker">My Commitment</p>
            <h2 className="section-title">Why work with me</h2>
            <p className="mt-4 text-[var(--muted)]">
              What you can expect when we work together — on every project, every
              time.
            </p>
          </header>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 90}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="h-full rounded-lg border border-[var(--line)] bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent-deep)]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {c.description}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
