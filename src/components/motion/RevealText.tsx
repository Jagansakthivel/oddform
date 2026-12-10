"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_DURATION, MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  inView?: boolean;
  className?: string;
}

export function RevealText({
  children,
  delay = 0,
  duration = MOTION_DURATION.spatial,
  inView = false,
  className,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        {...(inView
          ? {
              whileInView: { y: 0 },
              viewport: VIEWPORT_ONCE,
            }
          : {
              animate: { y: 0 },
            })}
        transition={{
          duration,
          delay,
          ease: MOTION_EASE.primary,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
