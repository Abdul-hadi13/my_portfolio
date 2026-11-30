"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent, type ReactNode } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { contact, profile } from "@/lib/site";
import { FaGithub, FaLinkedinIn } from "./icons";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type Values = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  else if (v.message.length > 2000) errors.message = "Message is too long (max 2000 characters).";
  return errors;
}

const inputBase =
  "peer w-full rounded-xl border bg-card px-4 py-3 text-sm text-fg placeholder-transparent outline-none transition-all duration-300 focus:ring-2 focus:ring-accent/40";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-3 origin-left text-sm text-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:left-3 peer-focus:bg-bg peer-focus:px-1 peer-focus:text-xs peer-focus:text-accent-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:bg-bg peer-[:not(:placeholder-shown)]:px-1 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs text-rose-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SuccessState({ onReset, message }: { onReset: () => void; message: string }) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-10 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-white shadow-[0_0_50px_-5px_var(--glow)]"
      >
        <motion.span
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 1.2, repeat: 2, ease: "easeOut" }}
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-accent-2/40"
        />
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          />
        </svg>
      </motion.div>
      <h3 className="font-display text-2xl font-semibold">Message sent</h3>
      <p className="mt-2 max-w-sm text-sm text-muted">{message}</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm text-accent-2 underline-offset-4 hover:underline">
        Send another message
      </button>
    </motion.div>
  );
}

export function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honey, setHoney] = useState(""); // spam trap: hidden from humans

  function update(field: keyof Values, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    if (contact.mode === "mailto") {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honey }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setServerError("");
  }

  return (
    <section id="contact" aria-label="Contact" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="06 — Contact" title="Let's build something" description={contact.intro} />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal direction="left" className="space-y-6">
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${profile.email}`} className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_-10px_var(--glow)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform duration-300 group-hover:scale-110">
                    <FiMail aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted">Email</span>
                    <span className="block truncate text-sm font-medium">{profile.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneHref}`} className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_-10px_var(--glow)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-2/15 text-accent-2 transition-transform duration-300 group-hover:scale-110">
                    <FiPhone aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">Phone</span>
                    <span className="block text-sm font-medium">{profile.phone}</span>
                  </span>
                </a>
              </li>
              <li className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/15 text-fuchsia-400">
                  <FiMapPin aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted">Location</span>
                  <span className="block text-sm font-medium">{profile.location}</span>
                </span>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              <span className="mr-1 text-sm text-muted">Find me on</span>
              {[
                { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
                { label: "GitHub", href: profile.github, Icon: FaGithub },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile (opens in a new tab)`}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-fg hover:shadow-[0_0_24px_-4px_var(--glow)]"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <SuccessState
                    key="success"
                    onReset={reset}
                    message={
                      contact.mode === "mailto"
                        ? "Your email app should have opened with the message pre-filled. Thanks for reaching out!"
                        : "Thanks for reaching out. I'll get back to you soon."
                    }
                  />
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-5"
                    aria-label="Contact form"
                  >
                    <Field id="name" label="Your name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(e) => update("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`${inputBase} ${errors.name ? "border-rose-400/70" : "border-border focus:border-accent"}`}
                      />
                    </Field>

                    <Field id="email" label="Email address" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) => update("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`${inputBase} ${errors.email ? "border-rose-400/70" : "border-border focus:border-accent"}`}
                      />
                    </Field>

                    <Field id="message" label="Message" error={errors.message}>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project"
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={`${inputBase} resize-y ${errors.message ? "border-rose-400/70" : "border-border focus:border-accent"}`}
                      />
                    </Field>

                    {/* Honeypot: hidden from people and screen readers, bots tend to fill it */}
                    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
                    </div>

                    {status === "error" && (
                      <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                        {serverError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-muted">
                        {contact.mode === "mailto" ? "Opens your email app with this message." : "Sent securely to my inbox."}
                      </p>
                      <Button type="submit" disabled={status === "sending"}>
                        {status === "sending" ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send message
                          </>
                        )}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
