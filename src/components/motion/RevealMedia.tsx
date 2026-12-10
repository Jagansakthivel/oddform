"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_DURATION, MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface RevealMediaProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealMedia({
  children,
  delay = 0,
  className,
}: RevealMediaProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.001, y: 12 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.cinematic,
        delay,
        ease: MOTION_EASE.primary,
      }}
    >
      {children}
    </motion.div>
  );
}
