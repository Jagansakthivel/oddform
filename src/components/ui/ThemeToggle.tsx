"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeToggleProps {
  variant?: "icon" | "pill";
  className?: string;
}

export function ThemeToggle({
  variant = "icon",
  className = "",
}: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();

  const label = mounted
    ? theme === "dark"
      ? "Switch to light theme"
      : "Switch to dark theme"
    : "Toggle color theme";

  const isLight = mounted && theme === "light";

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 text-[13px] font-medium text-[#f5f3f8] transition-colors duration-200 hover:bg-white/12 ${className}`}
      >
        {isLight ? (
          <>
            <Moon className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Light</span>
          </>
        ) : (
          <>
            <Sun className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Dark</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors duration-200 hover:bg-white/12 ${className}`}
    >
      {isLight ? (
        <Moon className="size-4" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Sun className="size-4" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
