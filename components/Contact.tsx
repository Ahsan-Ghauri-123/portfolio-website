"use client";

import { FormEvent, useState } from "react";
import { motion } from "motion/react";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

type FormStatus = "idle" | "loading" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(result.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section id="contact" className="section-pad bg-[var(--surface)]">
      <div className="section-inner">
        <Reveal>
          <header className="mb-10 max-w-3xl">
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">Let&apos;s collaborate</h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Reach out for projects, inquiries, or just to say hello. I typically
              respond within 24 hours.
            </p>
          </header>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal delay={80}>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Address
                </h3>
                <p className="mt-1 text-[var(--ink)]">
                  {profile.address}, {profile.city}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Phone
                </h3>
                <a
                  href={`tel:${profile.phone}`}
                  className="mt-1 block text-[var(--ink)] hover:text-[var(--accent-deep)]"
                >
                  {profile.phone}
                </a>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Email
                </h3>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block text-[var(--ink)] hover:text-[var(--accent-deep)]"
                >
                  {profile.email}
                </a>
              </div>
              <div className="overflow-hidden rounded-lg border border-[var(--line)]">
                <iframe
                  title="Location map"
                  src={profile.mapEmbed}
                  width="100%"
                  height="240"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-[var(--ink)]">
                    Your Name *
                  </span>
                  <input
                    name="name"
                    required
                    disabled={status === "loading"}
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-[var(--ink)]">
                    Your Email *
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    disabled={status === "loading"}
                    placeholder="your.email@example.com"
                    className="w-full rounded-md border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[var(--ink)]">
                  Subject *
                </span>
                <input
                  name="subject"
                  required
                  disabled={status === "loading"}
                  placeholder="What's this about?"
                  className="w-full rounded-md border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[var(--ink)]">
                  Message *
                </span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  disabled={status === "loading"}
                  placeholder="Your message here..."
                  className="w-full resize-y rounded-md border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                />
              </label>

              {status === "sent" && (
                <p className="text-sm text-[var(--accent-deep)]">
                  Message sent successfully. I&apos;ll get back to you soon!
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-600">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-md bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <motion.a
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -5, 0],
      }}
      transition={{
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
        y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
        />
      </svg>
    </motion.a>
  );
}
