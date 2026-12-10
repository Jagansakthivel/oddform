"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_LINKS, SITE_META } from "@/data/site";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

const SCROLL_THRESHOLD_PX = 60;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrolledRef = useRef(false);
  const capsuleRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  // Active section tracking (clears active state whenever Hero is visible)
  useEffect(() => {
    const heroEl = document.getElementById("top");
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const sectionEls = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const updateActiveFromScroll = () => {
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
      if (heroBottom > window.innerHeight * 0.45) {
        setActiveHref(null);
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let matched: string | null = null;
      for (const el of sectionEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = `#${el.id}`;
          break;
        }
      }
      setActiveHref(matched);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, []);

  useEffect(() => {
    const checkScroll = () => {
      const next = window.scrollY > SCROLL_THRESHOLD_PX;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  // Keyboard Escape, outside click, and focus restoration for expanding capsule menu
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        capsuleRef.current &&
        !capsuleRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed top-4 right-0 left-0 z-40 px-3 sm:px-5 md:top-7 md:px-6">
      <motion.div
        ref={capsuleRef}
        initial={prefersReducedMotion ? false : { opacity: 0.001, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: MOTION_DURATION.spatial,
          delay: 0.06,
          ease: MOTION_EASE.primary,
        }}
        data-scrolled={scrolled}
        data-open={menuOpen}
        className={`violet-capsule-nav pointer-events-auto mx-auto w-full overflow-hidden text-[#f5f3f8] transition-[border-radius,max-width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? "rounded-[26px]" : "rounded-[30px]"
        } ${scrolled ? "max-w-[660px]" : "max-w-[700px]"}`}
      >
        {/* Primary capsule bar */}
        <div className="flex h-[54px] w-full items-center justify-between pl-4 pr-1.5 sm:pl-5 md:h-[60px] md:pl-6">
          {/* Left: wordmark */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="font-display shrink-0 text-[20px] font-medium leading-none tracking-[-0.04em] transition-opacity duration-200 hover:opacity-80 sm:text-[22px] md:text-[25px]"
          >
            {SITE_META.name}
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center md:flex"
          >
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative inline-flex min-h-[44px] items-center text-[15px] font-medium leading-none transition-opacity duration-200 hover:opacity-100 ${
                        isActive ? "text-[#f5f3f8] opacity-100" : "opacity-75"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion ? undefined : "nav-active-dot"
                          }
                          transition={{
                            duration: MOTION_DURATION.micro,
                            ease: MOTION_EASE.primary,
                          }}
                          aria-hidden="true"
                          className="absolute right-0 bottom-2 left-0 mx-auto h-[2px] w-3 rounded-full bg-[#c7b8ff]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right controls */}
          <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
            {/* Desktop theme toggle */}
            <ThemeToggle variant="icon" className="hidden md:inline-flex" />

            {/* Mobile two-line menu toggle */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-capsule-dropdown"
              className="inline-flex size-[44px] cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-white/10 md:hidden"
            >
              <span className="relative flex h-3.5 w-[18px] flex-col justify-between" aria-hidden="true">
                <motion.span
                  animate={
                    menuOpen
                      ? { y: 6, rotate: 45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { duration: 0.24, ease: MOTION_EASE.primary }
                  }
                  className="block h-[1.5px] w-full origin-center rounded-full bg-[#f5f3f8]"
                />
                <motion.span
                  animate={
                    menuOpen
                      ? { y: -6, rotate: -45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { duration: 0.24, ease: MOTION_EASE.primary }
                  }
                  className="block h-[1.5px] w-full origin-center rounded-full bg-[#f5f3f8]"
                />
              </span>
            </button>

            {/* Primary CTA */}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#f5f3f8] px-4 text-[13.5px] font-medium text-[#09090b] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98] sm:px-5 sm:text-[14px] md:h-[48px] md:px-6 md:text-[15px]"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>

        {/* Expanding Mobile Dropdown Panel inside the capsule */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-capsule-dropdown"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, height: "auto" }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, height: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : MOTION_SPRING.tactile
              }
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="px-4 pt-3 pb-4 sm:px-5">
                <ul className="flex flex-col divide-y divide-white/[0.08]">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = activeHref === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion
                            ? 0.01
                            : MOTION_DURATION.standard,
                          delay: prefersReducedMotion ? 0 : 0.04 + index * 0.045,
                          ease: MOTION_EASE.primary,
                        }}
                      >
                        <a
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "location" : undefined}
                          className="group flex min-h-[48px] items-center justify-between py-2.5 text-[18px] font-medium tracking-[-0.02em] text-[#f5f3f8] transition-colors duration-200 hover:text-[#c7b8ff]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-meta text-[12px] text-[#a8a5b0]">
                              0{index + 1}
                            </span>
                            <span>{link.label}</span>
                          </span>
                          <ArrowUpRight
                            className={`size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isActive ? "text-[#c7b8ff]" : "text-[#a8a5b0]"
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Appearance control at the bottom of the dropdown */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.standard,
                    delay: prefersReducedMotion ? 0 : 0.18,
                  }}
                  className="mt-3 flex items-center justify-between border-t border-white/10 pt-3"
                >
                  <span className="font-meta text-[13px] font-medium text-[#a8a5b0]">
                    Appearance
                  </span>
                  <ThemeToggle variant="pill" />
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
