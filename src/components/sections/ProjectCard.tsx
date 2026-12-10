"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import type { MouseEvent } from "react";
import { RevealMedia } from "@/components/motion/RevealMedia";
import type { ProjectItem } from "@/data/projects";
import { MOTION_SPRING } from "@/lib/motion";

interface ProjectCardProps {
  project: ProjectItem;
  revealDelay?: number;
  onSelect: (project: ProjectItem, triggerEl: HTMLButtonElement) => void;
}

export function ProjectCard({
  project,
  revealDelay = 0,
  onSelect,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const offsetX = useSpring(rawX, MOTION_SPRING.gentle);
  const offsetY = useSpring(rawY, MOTION_SPRING.gentle);

  const handlePointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 8);
    rawY.set(normY * 6);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        aria-label={`Open ${project.title} concept details — ${project.category}`}
        className="flex w-full cursor-pointer flex-col text-left focus-visible:outline-2"
      >
        <RevealMedia
          delay={revealDelay}
          className="relative aspect-[1376/768] w-full overflow-hidden rounded-[9px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          <motion.div
            layoutId={prefersReducedMotion ? undefined : `project-image-${project.id}`}
            style={prefersReducedMotion ? undefined : { x: offsetX, y: offsetY }}
            className="relative h-full w-full scale-[1.02] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </RevealMedia>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-[23px] font-medium leading-none tracking-[-0.02em] text-[var(--text-primary)] md:text-[25px]">
              {project.title}
            </h3>
            <span className="font-serif-italic text-[18px] leading-none text-[var(--text-primary)] md:text-[19px]">
              {project.tagline}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-[20px] font-medium leading-none text-[var(--text-secondary)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
          >
            ↗
          </span>
        </div>

        <p className="font-meta mt-1.5 text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
          {project.category}
        </p>

        <div className="mt-4 h-px w-full bg-[var(--border-hairline)] transition-colors duration-300 group-hover:bg-[var(--text-secondary)]" />
      </button>
    </article>
  );
}
