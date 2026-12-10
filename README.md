# ODDFORM

Independent creative studio homepage built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React** for a Next.js frontend developer internship assignment.

- **Live Website:** [https://oddform-design.vercel.app](https://oddform-design.vercel.app)
- **Repository:** [https://github.com/Jagansakthivel/oddform](https://github.com/Jagansakthivel/oddform)

> **Note:** **ODDFORM** is a fictional independent creative studio, and all four showcase projects (**OBJECT**, **PACE**, **AXIS**, **SYNTH**) are self-initiated design concepts created for this assignment.

---

## Technology Stack

- **Framework:** Next.js 15 (`App Router`)
- **UI Library:** React 19 (functional components only)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`Dark` & `Light` themes)
- **Motion:** Framer Motion + GPU-composited CSS aurora keyframes (`prefers-reduced-motion` compliant)
- **Icons:** Lucide React
- **Image Optimization:** `next/image` with locally hosted WebP assets

---

## Project Structure

```text
oddform-signal/
├── public/
│   └── images/
│       ├── portfolio/          # OBJECT, PACE, AXIS, SYNTH (WebP)
│       ├── services/           # Brand, UI/UX, Web, Campaigns (WebP)
│       └── ultraviolet-atmosphere.webp
├── src/
│   ├── app/
│   │   ├── globals.css         # Theme tokens, base rules, typography & capsule nav
│   │   ├── icon.svg            # Studio favicon
│   │   ├── layout.tsx          # Root layout, next/font, SEO/OG metadata, theme init
│   │   └── page.tsx            # Homepage section composition
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx      # Editorial brand signature footer
│   │   │   └── Navbar.tsx      # Floating capsule nav + expanding mobile dropdown
│   │   ├── motion/
│   │   │   ├── RevealMedia.tsx # Directional image-mask entrance
│   │   │   └── RevealText.tsx  # Masked typographic line reveal
│   │   ├── providers/
│   │   │   └── ThemeProvider.tsx
│   │   ├── sections/
│   │   │   ├── Contact.tsx     # Validated demo enquiry form
│   │   │   ├── Hero.tsx        # Full-viewport (100svh) hero section
│   │   │   ├── Portfolio.tsx   # 2-column showcase + drawer state
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectDrawer.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   └── Services.tsx    # 4-row practice exhibition
│   │   └── ui/
│   │       ├── AuroraBackground.tsx
│   │       └── ThemeToggle.tsx
│   ├── data/
│   │   ├── projects.ts         # Typed portfolio concept data
│   │   ├── services.ts         # Typed practice disciplines data
│   │   └── site.ts             # Navigation, hero, contact & footer copy
│   ├── lib/
│   │   └── motion.ts           # Shared duration, easing & spring tokens
│   └── styles/
│       └── aurora.css          # Optical aurora & footer bloom keyframes
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** 10+

### Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Available Scripts

- `npm run dev` — Start the development server (`next dev --turbopack`)
- `npm run lint` — Run ESLint (`next lint`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Create an optimized production build (`next build`)
- `npm run start` — Serve the production build locally (`next start`)

---

## Implemented Features

- **Full-Viewport Hero (`100svh`):** Layered 4-layer CSS optical aurora (`AuroraBackground.tsx`) with desktop cursor parallax, offscreen/hidden-tab pausing, and `DM Sans` + `Instrument Serif Italic` display typography.
- **Floating Capsule Navigation:** Active-section tracking via scroll/viewport boundaries, `ThemeToggle`, and a morphing two-line mobile menu that expands the capsule into a keyboard-accessible dropdown (`Escape` + focus restoration).
- **Practice (`#services`) & Showcase (`#work`):** Editorial 4-row capabilities list with dedicated artwork, plus a 2-column showcase of **OBJECT**, **PACE**, **AXIS**, and **SYNTH** opening into an accessible `ProjectDrawer`.
- **Contact (`#contact`):** Project focus selector, controlled inputs, inline `role="alert"` validation, and a client-side demo confirmation state.
- **Theme Persistence:** Respects `prefers-color-scheme` on first visit and persists user preference in `localStorage` (`oddform-theme`) without hydration flash.

---

## Assumptions, Limitations & Credits

- **Demo Contact Form:** No backend API is connected; submitting the form validates inputs on the client and displays an explicit demo confirmation without transmitting data to a server.
- **Visual Assets:** Custom raster imagery was sourced from the project's Figma design files and converted locally to optimized WebP assets via `sharp`.
