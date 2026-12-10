"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

interface AuroraBackgroundProps {
  containerRef?: RefObject<HTMLElement | null>;
  className?: string;
}

const GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export function AuroraBackground({
  containerRef,
  className = "",
}: AuroraBackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Pause continuous CSS animations when offscreen or when tab is hidden
  useEffect(() => {
    const target = containerRef?.current ?? rootRef.current;
    if (!target) return;

    let inView = true;
    let tabVisible = document.visibilityState === "visible";

    const syncPaused = () => {
      setIsPaused(!inView || !tabVisible);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPaused();
      },
      { threshold: 0.05 }
    );
    observer.observe(target);

    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
      syncPaused();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [containerRef]);

  // Subtle desktop-only cursor parallax via CSS custom properties (no React re-renders)
  useEffect(() => {
    const target = containerRef?.current ?? rootRef.current;
    const layer = rootRef.current;
    if (!target || !layer) return;

    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      rafId = 0;
      layer.style.setProperty("--aurora-px", `${nextX.toFixed(2)}px`);
      layer.style.setProperty("--aurora-py", `${nextY.toFixed(2)}px`);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      nextX = normX * 28;
      nextY = normY * 14;
      if (!rafId) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    const handlePointerLeave = () => {
      nextX = 0;
      nextY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    target.addEventListener("pointermove", handlePointerMove, { passive: true });
    target.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      target.removeEventListener("pointermove", handlePointerMove);
      target.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [containerRef]);

  return (
    <div
      ref={rootRef}
      data-paused={isPaused}
      aria-hidden="true"
      className={`aurora-root pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Parallax-coupled luminous plasma stage */}
      <div className="aurora-parallax-stage absolute -inset-x-[10%] top-0 h-[84%]">
        {/* 1. Wide Ambient Electric Indigo & Violet Illumination extending behind headline */}
        <div className="aurora-layer aurora-ambient" />

        {/* 2. Saturated Plasma Purple & Magenta Surrounding Bloom */}
        <div className="aurora-layer aurora-bloom" />

        {/* 3. Moving Optical Light Waves & Frosted Glass Curtains */}
        <div className="aurora-layer aurora-waves" />

        {/* 4. High-Intensity Irregular Horizontal Plasma Ribbon + Near-White Lavender Core */}
        <div className="aurora-layer aurora-core" />
      </div>

      {/* Natural fade into pure #09090B canvas below the headline */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 9, 11, 0.16) 0%, rgba(9, 9, 11, 0) 14%, rgba(9, 9, 11, 0) 44%, rgba(9, 9, 11, 0.62) 66%, #09090B 84%, #09090B 100%)",
        }}
      />

      {/* Ultra-subtle film grain to eliminate gradient banding */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_DATA_URI, backgroundSize: "160px 160px" }}
      />
    </div>
  );
}
