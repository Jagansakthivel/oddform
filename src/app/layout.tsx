import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SITE_META } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://oddform-signal.vercel.app"
  ),
  title: {
    default: "oddform. — Independent Creative Studio",
    template: "%s | oddform.",
  },
  description: SITE_META.description,
  keywords: [
    "oddform",
    "independent creative studio",
    "brand strategy",
    "UI/UX design",
    "web development",
    "digital campaigns",
  ],
  authors: [{ name: "ODDFORM Studio" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "oddform.",
    title: "oddform. — Make the familiar feel unexpected.",
    description: SITE_META.description,
    images: [
      {
        url: "/images/ultraviolet-atmosphere.webp",
        width: 1264,
        height: 848,
        alt: "ODDFORM ultraviolet studio atmosphere",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "oddform. — Make the familiar feel unexpected.",
    description: SITE_META.description,
    images: ["/images/ultraviolet-atmosphere.webp"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#F8F7FA" },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('oddform-theme');
    var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (systemDark ? 'dark' : 'dark');
    if (stored !== 'light' && stored !== 'dark' && window.matchMedia) {
      theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${geist.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
