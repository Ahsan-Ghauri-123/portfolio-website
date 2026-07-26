"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/lib/data";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const full = profile.typedRoles[roleIndex];
    const speed = deleting ? 40 : 80;

    if (!deleting && display === full) {
      const pause = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(pause);
    }

    if (deleting && display === "") {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % profile.typedRoles.length);
      return;
    }

    const t = setTimeout(() => {
      setDisplay((prev) =>
        deleting ? full.slice(0, prev.length - 1) : full.slice(0, prev.length + 1),
      );
    }, speed);

    return () => clearTimeout(t);
  }, [display, deleting, roleIndex]);

  const item = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={profile.heroPhoto}
          alt=""
          fill
          priority
          className="object-cover object-[center_20%]"
          sizes="(min-width: 1024px) calc(100vw - 280px), 100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)]/90 via-[var(--ink)]/55 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.18),transparent_50%)]" />

      <div className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        <motion.p
          custom={0}
          variants={item}
          initial="hidden"
          animate="show"
          className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-[var(--accent)]"
        >
          Portfolio
        </motion.p>
        <motion.h2
          custom={1}
          variants={item}
          initial="hidden"
          animate="show"
          className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
        >
          {profile.name}
        </motion.h2>
        <motion.p
          custom={2}
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-5 max-w-xl text-lg text-white/80 sm:text-xl"
        >
          I&apos;m{" "}
          <span className="font-semibold text-[var(--accent)]">
            {display}
            <motion.span
              className="ml-0.5 inline-block text-white"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            >
              |
            </motion.span>
          </span>
        </motion.p>
        <motion.div
          custom={3}
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap gap-3"
        >
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--ink)]"
          >
            View Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.97 }}
            className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
