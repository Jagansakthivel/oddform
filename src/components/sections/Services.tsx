"use client";

import { useReducedMotion } from "framer-motion";
import { RevealText } from "@/components/motion/RevealText";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SERVICES, SERVICES_HEADER } from "@/data/services";
import { MOTION_DURATION } from "@/lib/motion";

export function Services() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="w-full bg-[#09090b]">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="theme-transition w-full rounded-t-[20px] bg-[var(--bg-canvas)] text-[var(--text-primary)] md:rounded-t-[32px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-14 md:px-[76px] md:pt-20 md:pb-20">
        {/* Practice Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                {SERVICES_HEADER.index}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[var(--border-hairline)]"
              />
              <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                {SERVICES_HEADER.label}
              </p>
            </div>
            <h2 id="services-heading" className="mt-4">
              <RevealText
                inView
                duration={MOTION_DURATION.spatial}
                className="font-display block text-[clamp(38px,6vw,66px)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {SERVICES_HEADER.headingLine1}
              </RevealText>
              <RevealText
                inView
                delay={0.08}
                duration={MOTION_DURATION.spatial}
                className="font-serif-italic mt-1 block text-[clamp(42px,6.8vw,78px)] leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]"
              >
                {SERVICES_HEADER.headingLine2}
              </RevealText>
            </h2>
          </div>

          <p className="max-w-[420px] text-[16px] leading-[1.5] text-[var(--text-secondary)] md:text-[18px]">
            {SERVICES_HEADER.supportingCopy}
          </p>
        </div>

        {/* Editorial 4-row practice list */}
        <div className="mt-10 border-t border-[var(--border-hairline)] md:mt-14">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
      </section>
    </div>
  );
}
