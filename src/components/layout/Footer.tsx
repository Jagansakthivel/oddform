"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FOOTER_CONTENT } from "@/data/site";

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="theme-transition relative w-full overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Subtle animated violet bloom behind the oversized wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center overflow-hidden"
      >
        <div
          className="footer-bloom h-[260px] w-[min(960px,92vw)] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 60%, rgba(135, 0, 255, 0.22) 0%, rgba(180, 79, 255, 0.12) 45%, rgba(9, 9, 11, 0) 78%)",
            filter: "blur(44px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-[76px]">
        {/* Top thin horizontal divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)]"
        />

        {/* Upper editorial row: statement, minimal nav, circular back-to-top */}
        <div className="grid grid-cols-1 items-start gap-10 pt-12 pb-10 md:grid-cols-12 md:items-end md:gap-8 md:pt-16 md:pb-12">
          {/* Left: Editorial signature statement */}
          <div className="md:col-span-6">
            <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
              {FOOTER_CONTENT.eyebrow}
            </p>
            <p className="mt-3 text-[clamp(28px,3.6vw,44px)] leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)]">
              <span className="font-display block font-medium">
                {FOOTER_CONTENT.headlineLine1}
              </span>
              <span className="font-serif-italic mt-0.5 block text-[clamp(32px,4vw,48px)] leading-[1.06] tracking-[-0.02em]">
                {FOOTER_CONTENT.headlineLine2}
              </span>
            </p>
          </div>

          {/* Middle: Minimal section navigation links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-4 md:justify-self-center"
          >
            <ul className="flex flex-col gap-2.5">
              {FOOTER_CONTENT.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex min-h-[36px] items-center gap-2 text-[15px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="size-3.5 text-[var(--text-secondary)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Circular back-to-top button */}
          <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label={FOOTER_CONTENT.backToTop}
              title={FOOTER_CONTENT.backToTop}
              className="group inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowUp
                className="size-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Oversized, nearly full-width brand wordmark */}
        <div className="pt-4 pb-6 md:pt-6 md:pb-8">
          <p
            aria-label="oddform."
            className="font-display w-full text-center text-[clamp(72px,20.5vw,286px)] font-medium leading-[0.88] tracking-[-0.055em] text-[var(--text-primary)] select-none"
          >
            {FOOTER_CONTENT.wordmarkBase}
            <span className="text-[var(--accent-primary)]">.</span>
          </p>
        </div>

        {/* Bottom thin horizontal divider + colophon */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)]"
        />

        <div className="flex flex-col items-start justify-between gap-2 py-6 md:flex-row md:items-center md:py-7">
          <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)]">
            {FOOTER_CONTENT.copyright}
          </p>
          <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)]">
            {FOOTER_CONTENT.disciplines}
          </p>
        </div>
      </div>
    </footer>
  );
}
