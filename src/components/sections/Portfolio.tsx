"use client";

import { LayoutGroup } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { RevealText } from "@/components/motion/RevealText";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProjectDrawer } from "@/components/sections/ProjectDrawer";
import { PORTFOLIO_HEADER, PROJECTS, type ProjectItem } from "@/data/projects";
import { MOTION_DURATION } from "@/lib/motion";

export function Portfolio() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectProject = useCallback(
    (project: ProjectItem, triggerEl: HTMLButtonElement) => {
      triggerRef.current = triggerEl;
      setActiveProject(project);
    },
    []
  );

  const handleCloseDrawer = useCallback(() => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="theme-transition w-full bg-[var(--bg-canvas)] text-[var(--text-primary)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-20 md:px-[76px] md:pt-20 md:pb-24">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                {PORTFOLIO_HEADER.index}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[var(--border-hairline)]"
              />
              <p className="font-meta text-[13px] font-medium text-[var(--text-secondary)] md:text-[14px]">
                {PORTFOLIO_HEADER.label}
              </p>
            </div>
            <h2 id="portfolio-heading" className="mt-4">
              <RevealText
                inView
                duration={MOTION_DURATION.spatial}
                className="font-display block text-[clamp(38px,6vw,65px)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {PORTFOLIO_HEADER.headingLine1}
              </RevealText>
              <RevealText
                inView
                delay={0.08}
                duration={MOTION_DURATION.spatial}
                className="font-serif-italic mt-1 block text-[clamp(42px,7vw,83px)] leading-[1.0] tracking-[-0.02em] text-[var(--text-primary)]"
              >
                {PORTFOLIO_HEADER.headingLine2}
              </RevealText>
            </h2>
          </div>

          <p className="max-w-[430px] text-[16px] leading-[1.5] text-[var(--text-secondary)] md:text-[18px]">
            {PORTFOLIO_HEADER.supportingCopy}
          </p>
        </div>

        <LayoutGroup id="portfolio-showcase">
          <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-12">
            {PROJECTS.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                revealDelay={(idx % 2) * 0.08}
                onSelect={handleSelectProject}
              />
            ))}
          </div>

          <ProjectDrawer project={activeProject} onClose={handleCloseDrawer} />
        </LayoutGroup>
      </div>
    </section>
  );
}
