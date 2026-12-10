"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { RevealText } from "@/components/motion/RevealText";
import { HERO_CONTENT } from "@/data/site";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="hero-viewport relative flex w-full flex-col justify-between overflow-hidden bg-[#09090b] text-[#f5f3f8]"
    >
      {/* Animated Cinematic Aurora Background */}
      <AuroraBackground containerRef={sectionRef} />

      {/* Main centered editorial hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pt-28 pb-10 text-center sm:pt-32 md:px-[76px] md:pt-36 md:pb-12">
        <RevealText delay={0.1} duration={MOTION_DURATION.standard}>
          <p className="font-meta text-[13px] font-medium text-[#d4d1dc] md:text-[14px]">
            {HERO_CONTENT.eyebrow}
          </p>
        </RevealText>

        <h1
          id="hero-heading"
          className="mt-6 [text-shadow:0_4px_32px_rgba(9,9,11,0.55)] md:mt-7"
        >
          <RevealText
            delay={0.18}
            duration={MOTION_DURATION.cinematic}
            className="font-display block text-[clamp(42px,10.2vw,83px)] font-medium leading-[1.04] tracking-[-0.03em] text-[#f5f3f8]"
          >
            {HERO_CONTENT.headlineLine1}
          </RevealText>
          <RevealText
            delay={0.28}
            duration={MOTION_DURATION.cinematic}
            className="font-serif-italic mt-1 block text-[clamp(48px,11.6vw,98px)] leading-[0.98] tracking-[-0.02em] text-[#f5f3f8]"
          >
            {HERO_CONTENT.headlineLine2}
          </RevealText>
        </h1>

        <RevealText delay={0.38} duration={MOTION_DURATION.spatial}>
          <p className="mx-auto mt-6 max-w-[540px] text-[16px] leading-[1.45] text-[#a8a5b0] md:mt-7 md:text-[19px]">
            {HERO_CONTENT.supportingCopy}
          </p>
        </RevealText>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.001, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { ...MOTION_SPRING.gentle, delay: 0.45 }
          }
          className="mt-8 md:mt-9"
        >
          <a
            href={HERO_CONTENT.ctaHref}
            className="group inline-flex h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#f5f3f8] px-7 text-[15px] font-medium text-[#09090b] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>{HERO_CONTENT.ctaLabel}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </motion.div>
      </div>

      {/* Bottom studio rule bar */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION_DURATION.spatial, delay: 0.52, ease: MOTION_EASE.primary }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-7 md:px-[76px] md:pb-8"
      >
        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#303037] pt-5 sm:flex-row sm:items-center">
          <p className="text-[14px] text-[#a8a5b0] md:text-[15px]">
            {HERO_CONTENT.bottomLeft}
          </p>
          <p className="font-meta hidden text-[13px] font-medium text-[#a8a5b0] sm:block md:text-[14px]">
            {HERO_CONTENT.bottomRight}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
