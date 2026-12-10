"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectItem } from "@/data/projects";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.standard,
              ease: MOTION_EASE.primary,
            }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion ? { duration: 0.01 } : MOTION_SPRING.tactile
            }
            className="theme-transition relative z-10 flex h-full w-full max-w-[620px] flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-4 md:px-8">
              <span className="font-meta text-[13px] font-medium text-[var(--text-secondary)]">
                {project.index} — {project.conceptNote}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} details`}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)]"
              >
                <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col px-6 py-8 md:px-8">
              <motion.div
                layoutId={
                  prefersReducedMotion ? undefined : `project-image-${project.id}`
                }
                className="relative aspect-[1376/768] w-full overflow-hidden rounded-[9px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 560px"
                  className="object-cover"
                />
              </motion.div>

              <div className="mt-6">
                <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)]">
                  {project.category} · {project.year}
                </p>
                <h3
                  id="drawer-project-title"
                  className="font-display mt-2 text-[36px] font-medium leading-[1.08] tracking-[-0.03em]"
                >
                  {project.title}
                </h3>
                <p className="font-serif-italic mt-1 text-[22px] text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              </div>

              <p className="mt-5 text-[16px] leading-[1.55] text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-meta text-[13px] font-medium text-[var(--text-primary)]">
                    Challenge
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-meta text-[13px] font-medium text-[var(--text-primary)]">
                    Approach
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                <h4 className="font-meta text-[13px] font-medium text-[var(--text-primary)]">
                  Deliverables
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
