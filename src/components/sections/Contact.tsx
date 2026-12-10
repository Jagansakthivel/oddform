"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type FormEvent, useState } from "react";
import { RevealText } from "@/components/motion/RevealText";
import { CONTACT_CONTENT } from "@/data/site";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CARD_GRAIN_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedScope, setSelectedScope] = useState<string>(
    CONTACT_CONTENT.scopeOptions[0]
  );
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!details.trim() || details.trim().length < 10) {
      next.details = "Please share a few details (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSelectedScope(CONTACT_CONTENT.scopeOptions[0]);
    setDetails("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="theme-transition relative w-full overflow-hidden bg-[var(--bg-canvas)] pt-20 pb-14 text-[var(--text-primary)] md:pt-24 md:pb-16"
    >
      {/* Subtle violet aurora atmosphere interacting with the contact section */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-[440px]"
          style={{
            background: "var(--contact-aura)",
            filter: "blur(32px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-[76px]">
        {/* Art-directed surface card adapting to dark and light themes */}
        <div
          className="theme-transition relative overflow-hidden rounded-[20px] border p-7 backdrop-blur-xl md:p-12 lg:p-14"
          style={{
            background: "var(--contact-card-bg)",
            borderColor: "var(--contact-card-border)",
            boxShadow: "var(--contact-card-shadow)",
          }}
        >
          {/* Soft grain inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay"
            style={{ backgroundImage: CARD_GRAIN_URI, backgroundSize: "160px 160px" }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left panel: Editorial introduction */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                    {CONTACT_CONTENT.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-[var(--border-hairline)]"
                  />
                  <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                    {CONTACT_CONTENT.label}
                  </p>
                </div>

                <h2 id="contact-heading" className="mt-5">
                  <RevealText
                    inView
                    duration={MOTION_DURATION.spatial}
                    className="font-display block text-[clamp(38px,5.2vw,60px)] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]"
                  >
                    {CONTACT_CONTENT.headingLine1}
                  </RevealText>
                  <RevealText
                    inView
                    delay={0.08}
                    duration={MOTION_DURATION.spatial}
                    className="font-serif-italic mt-1 block text-[clamp(44px,6vw,70px)] leading-[1.0] tracking-[-0.02em] text-[var(--text-primary)]"
                  >
                    {CONTACT_CONTENT.headingLine2}
                  </RevealText>
                </h2>

                <p className="mt-5 max-w-[420px] text-[15px] leading-[1.6] text-[var(--text-secondary)] md:text-[16px]">
                  {CONTACT_CONTENT.supportingCopy}
                </p>

                {/* Concise studio value points */}
                <ul className="mt-8 space-y-3 border-t border-[var(--border-hairline)] pt-7">
                  {CONTACT_CONTENT.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] leading-[1.5] text-[var(--text-primary)] opacity-85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Availability & direct studio line */}
              <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
                <p className="font-meta inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-primary)]">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2 rounded-full bg-[#9d5cff] shadow-[0_0_8px_rgba(157,92,255,0.7)]"
                  />
                  <span>{CONTACT_CONTENT.availability}</span>
                </p>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="font-meta text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                >
                  {CONTACT_CONTENT.email}
                </a>
              </div>
            </div>

            {/* Right panel: Refined studio brief form */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmation"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : MOTION_SPRING.tactile
                    }
                    className="flex min-h-[420px] flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 md:p-9"
                    role="status"
                    aria-live="polite"
                  >
                    <div>
                      <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)]">
                        {CONTACT_CONTENT.confirmation.label}
                      </p>
                      <h3 className="font-display mt-3 text-[34px] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
                        {CONTACT_CONTENT.confirmation.heading}
                      </h3>
                      <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                        {CONTACT_CONTENT.confirmation.body}
                      </p>
                      <div className="mt-7 space-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-[14px] text-[var(--text-secondary)]">
                        <p>
                          <span className="font-medium text-[var(--text-primary)]">Name:</span> {name}
                        </p>
                        <p>
                          <span className="font-medium text-[var(--text-primary)]">Email:</span> {email}
                        </p>
                        <p>
                          <span className="font-medium text-[var(--text-primary)]">Focus:</span> {selectedScope}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex h-[48px] w-fit cursor-pointer items-center justify-center rounded-full bg-[var(--cta-bg)] px-7 text-[14px] font-medium text-[var(--cta-text)] transition-transform duration-200 hover:scale-[1.02]"
                    >
                      {CONTACT_CONTENT.confirmation.resetLabel}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: MOTION_DURATION.standard,
                      ease: MOTION_EASE.primary,
                    }}
                    className="flex flex-col gap-6"
                  >
                    {/* Focus / Scope Selector */}
                    <div>
                      <span className="mb-2.5 block text-[14px] font-medium text-[var(--text-primary)]">
                        Project focus
                      </span>
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Project focus">
                        {CONTACT_CONTENT.scopeOptions.map((option) => {
                          const active = selectedScope === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setSelectedScope(option)}
                              aria-pressed={active}
                              className={`min-h-[38px] cursor-pointer rounded-full border px-4 text-[13px] font-medium transition-all duration-200 ${
                                active
                                  ? "border-[var(--accent-primary)] bg-[var(--accent-violet)]/18 text-[var(--text-primary)]"
                                  : "border-[var(--border-input)] bg-[var(--bg-input)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Email row */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-[14px] font-medium text-[var(--text-primary)]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          placeholder="Elena Vance"
                          className="h-[52px] w-full rounded-[10px] border border-[var(--border-input)] bg-[var(--bg-input)] px-4 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-input-focus)] focus:ring-2 focus:ring-[var(--accent-violet)]/25 focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#e14949]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-[14px] font-medium text-[var(--text-primary)]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          placeholder="elena@atelier.com"
                          className="h-[52px] w-full rounded-[10px] border border-[var(--border-input)] bg-[var(--bg-input)] px-4 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-input-focus)] focus:ring-2 focus:ring-[var(--accent-violet)]/25 focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-[13px] text-[#e14949]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project details */}
                    <div>
                      <label
                        htmlFor="contact-details"
                        className="mb-2 block text-[14px] font-medium text-[var(--text-primary)]"
                      >
                        Project details
                      </label>
                      <textarea
                        id="contact-details"
                        name="details"
                        rows={4}
                        value={details}
                        onChange={(e) => {
                          setDetails(e.target.value);
                          if (errors.details)
                            setErrors((prev) => ({ ...prev, details: undefined }));
                        }}
                        aria-invalid={Boolean(errors.details)}
                        aria-describedby={
                          errors.details ? "contact-details-error" : undefined
                        }
                        placeholder="Share your goals, timeline, and what you are building..."
                        className="min-h-[116px] w-full resize-y rounded-[10px] border border-[var(--border-input)] bg-[var(--bg-input)] px-4 py-3.5 text-[15px] leading-[1.55] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] transition-colors duration-200 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-input-focus)] focus:ring-2 focus:ring-[var(--accent-violet)]/25 focus:outline-none"
                      />
                      {errors.details && (
                        <p
                          id="contact-details-error"
                          role="alert"
                          className="mt-1.5 text-[13px] text-[#e14949]"
                        >
                          {errors.details}
                        </p>
                      )}
                    </div>

                    {/* Polished full-width CTA */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="group inline-flex h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--cta-bg)] px-7 text-[15px] font-medium text-[var(--cta-text)] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01] active:scale-[0.99]"
                      >
                        <span>{CONTACT_CONTENT.submitLabel}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </button>
                      <p className="mt-3 text-center text-[12px] text-[var(--text-secondary)] sm:text-left">
                        {CONTACT_CONTENT.demoDisclosure}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
