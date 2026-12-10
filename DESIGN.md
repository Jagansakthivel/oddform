# DESIGN.md — ODDFORM VIOLET

## Visual Identity

### Dark Palette (Authoritative Default)
- **Canvas**: `#09090B`
- **Surface**: `#141418`
- **Elevated / Input Surface**: `#25242B`
- **Primary Text**: `#F5F3F8`
- **Secondary Text**: `#A8A5B0`
- **Hairline Borders**: `#303037`
- **Accent**: `#C7B8FF`
- **Violet**: `#7549E8`

### Light Palette
- **Canvas**: `#F8F7FA`
- **Surface**: `#FFFFFF`
- **Elevated / Input Surface**: `#EFEFF5`
- **Primary Text**: `#111114`
- **Secondary Text**: `#5E5B66`
- **Hairline Borders**: `#DEDBE5`
- **Accent**: `#6542C6`
- **Hero**: Retains the cinematic dark ultraviolet hero artwork (`#09090B` / `#F5F3F8`) for visual continuity.

## Typography
- **Display & Interface**: `DM Sans` (400, 500, 600) via `next/font/google`
- **Expressive Secondary Headlines**: `Instrument Serif` (400 Italic) via `next/font/google`
- **Editorial Labels & Metadata**: `IBM Plex Mono` (400, 500) via `next/font/google`

## Motion Tokens
- **Micro-interactions**: `150–220ms`
- **Standard transitions**: `250–400ms`
- **Spatial transitions**: `450–650ms`
- **Reveal easing**: `cubic-bezier(0.22, 1, 0.36, 1)`
- **Reduced motion**: Full `prefers-reduced-motion` support across CSS and Framer Motion.
