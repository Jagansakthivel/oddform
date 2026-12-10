"use client";

import { motion } from "framer-motion";
import { AppWindow, Code2, Compass, Megaphone } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { ServiceIconKey, ServiceItem } from "@/data/services";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

interface ServiceCardProps {
  service: ServiceItem;
  prefersReducedMotion: boolean;
}

function ServiceIcon({
  iconKey,
  hovered,
  prefersReducedMotion,
}: {
  iconKey: ServiceIconKey;
  hovered: boolean;
  prefersReducedMotion: boolean;
}) {
  const animateProps = prefersReducedMotion
    ? {}
    : iconKey === "brand"
      ? { rotate: hovered ? 24 : 0 }
      : iconKey === "uiux"
        ? { x: hovered ? 3 : 0, y: hovered ? -2 : 0 }
        : iconKey === "web"
          ? { scale: hovered ? 1.12 : 1 }
          : { rotate: hovered ? -10 : 0, x: hovered ? 2 : 0 };

  const IconComponent =
    iconKey === "brand"
      ? Compass
      : iconKey === "uiux"
        ? AppWindow
        : iconKey === "web"
          ? Code2
          : Megaphone;

  return (
    <motion.div
      animate={animateProps}
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary }}
      className="inline-flex size-7 items-center justify-center text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]"
      aria-hidden="true"
    >
      <IconComponent className="size-6" strokeWidth={1.6} />
    </motion.div>
  );
}

export function ServiceCard({
  service,
  prefersReducedMotion,
}: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative border-b border-[var(--border-hairline)] py-7 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:py-8"
    >
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:items-center md:gap-8">
        {/* Index & Icon (mobile top row; desktop left columns) */}
        <div className="flex items-center justify-between md:col-span-2 md:justify-start md:gap-8">
          <span className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
            {service.index}
          </span>
          <ServiceIcon
            iconKey={service.icon}
            hovered={hovered}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>

        {/* Title & Description */}
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 md:text-[38px]">
              {service.title}
            </h3>
            <span
              aria-hidden="true"
              className="text-[18px] text-[var(--text-secondary)] opacity-0 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:opacity-100"
            >
              →
            </span>
          </div>
          <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.5] text-[var(--text-secondary)] md:mt-3 md:text-[18px]">
            {service.description}
          </p>
        </div>

        {/* Dedicated Service Artwork */}
        <div className="md:col-span-4 md:justify-self-end">
          <div className="relative aspect-[1376/768] w-full overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:h-[165px] md:w-[314px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 314px"
              className={`object-cover transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                prefersReducedMotion ? "" : "group-hover:scale-[1.035]"
              }`}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
