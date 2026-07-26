"use client";

import { motion } from "motion/react";
import { skillGroups, softSkills } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-[var(--surface-2)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10">
            <p className="section-kicker">Skills</p>
            <h2 className="section-title">Technical skills</h2>
          </header>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 80}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="h-full rounded-lg border border-[var(--line)] bg-white p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-[var(--surface-2)] px-3 py-1.5 text-sm text-[var(--ink)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <h3 className="mb-4 mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
            Soft Skills
          </h3>
          <ul className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm text-[var(--ink)]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
