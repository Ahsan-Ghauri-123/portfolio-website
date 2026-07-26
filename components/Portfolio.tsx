"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  liveApps,
  portfolioFilters,
  portfolioItems,
  type PortfolioCategory,
} from "@/lib/data";
import { Reveal } from "@/components/Reveal";

type PortfolioItem = (typeof portfolioItems)[number];

function PlayStoreIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M3.6 2.3c-.3.2-.5.6-.5 1v17.4c0 .4.2.8.5 1l9.5-9.7L3.6 2.3zm11.2 6.5L6.4 3.1l9.4 5.4-1 0.3zm.8 1.5 2.3 1.3c.8.5.8 1.3 0 1.8l-2.3 1.3-1.2-1.6 1.2-1.6v-.2zm-1.8 2.4 1 0.3-9.4 5.4 8.4-5.7z"
      />
    </svg>
  );
}

function AppStoreIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8.85-.17 1.66-.86 3.06-.75 1.68.13 2.94.8 3.77 2.01-3.47 2.08-2.65 6.66.55 7.92-.63 1.66-1.45 2.31-2.46 2.99zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
      />
    </svg>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} preview`}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
        aria-label="Close"
      >
        ×
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20 sm:left-6"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20 sm:right-6"
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}

      <motion.div
        key={item.image}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative mx-auto h-[min(70vh,720px)] w-full overflow-hidden rounded-lg bg-black">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="text-sm text-white/70">{item.subtitle}</p>
            <p className="mt-1 text-xs text-white/45">
              {index + 1} / {items.length}
            </p>
          </div>
          {(item.playStore || item.appStore) && (
            <div className="flex flex-wrap gap-2">
              {item.playStore && (
                <a
                  href={item.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-2 text-xs font-semibold text-[var(--ink)]"
                >
                  <PlayStoreIcon className="h-3.5 w-3.5" />
                  Play Store
                </a>
              )}
              {item.appStore && (
                <a
                  href={item.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/40 px-3 py-2 text-xs font-semibold text-white"
                >
                  <AppStoreIcon className="h-3.5 w-3.5" />
                  App Store
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<"all" | PortfolioCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === "all"
        ? portfolioItems
        : portfolioItems.filter((i) => i.category === filter),
    [filter],
  );

  function openLightbox(index: number) {
    setLightboxIndex(index);
  }

  function closeLightbox() {
    setLightboxIndex(null);
  }

  function showPrev() {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  }

  function showNext() {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  }

  return (
    <section id="portfolio" className="section-pad bg-[var(--surface-2)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10 max-w-3xl">
            <p className="section-kicker">Portfolio</p>
            <h2 className="section-title">Selected work</h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Featured apps live on Google Play Store, plus selected mobile, web,
              and branding projects focused on functionality and user experience.
              Click any image to preview it.
            </p>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="mb-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
              Live on Play Store
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {liveApps.map((app, i) => (
                <motion.article
                  key={app.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-lg border border-[var(--line)] bg-white p-6"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-1 text-xs font-semibold text-[var(--accent-deep)]">
                        Live
                      </span>
                      <span className="text-xs text-[var(--muted)]">{app.category}</span>
                      <span className="text-xs text-[var(--muted)]">·</span>
                      <span className="text-xs text-[var(--muted)]">{app.downloads}</span>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                      {app.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-deep)]">
                      {app.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {app.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={app.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
                    >
                      <PlayStoreIcon />
                      Play Store
                    </a>
                    {app.appStore && (
                      <a
                        href={app.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-md border border-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-white"
                      >
                        <AppStoreIcon />
                        App Store
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mb-8 flex flex-wrap gap-2">
            {portfolioFilters.map((f) => (
              <motion.button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  filter === f.id
                    ? "bg-[var(--ink)] text-white"
                    : "bg-white text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {f.label}
              </motion.button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <motion.article
                key={`${item.title}-${item.image}`}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg bg-[var(--ink)]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-40"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {item.live && (
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)]">
                    Live
                  </span>
                )}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[var(--ink)]/85 via-transparent to-transparent p-5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75">{item.subtitle}</p>
                  {(item.playStore || item.appStore) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.playStore && (
                        <a
                          href={item.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex w-fit items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-[var(--accent)] hover:text-[var(--ink)]"
                        >
                          <PlayStoreIcon className="h-3.5 w-3.5" />
                          Play Store
                        </a>
                      )}
                      {item.appStore && (
                        <a
                          href={item.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex w-fit items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-[var(--accent)] hover:text-[var(--ink)]"
                        >
                          <AppStoreIcon className="h-3.5 w-3.5" />
                          App Store
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={items}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={showPrev}
            onNext={showNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
