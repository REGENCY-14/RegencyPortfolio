import { ScrollReveals } from "@/components/motion/ScrollReveals";
import { SectionGlide } from "@/components/motion/SectionGlide";
import type { Metadata } from "next";

import "./globals.css";

import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Osman Zakaria: Frontend Development, QA & Test Automation, AI Agents",
  description:
    "Personal engineering portfolio spanning frontend development, QA & test automation, and AI agent building.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title:
      "Osman Zakaria: Frontend Development, QA & Test Automation, AI Agents",
    description:
      "Personal engineering portfolio spanning frontend development, QA & test automation, and AI agent building.",
    type: "website",
  },
};

/** Person structured data for search engines. `sameAs` links to the real
 * GitHub and LinkedIn profiles in the footer (src/data/footer.ts). */
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Osman Zakaria",
  jobTitle: "Frontend Lead & QA Architect",
  url: SITE_URL,
  sameAs: [
    "https://github.com/REGENCY-14/",
    "https://www.linkedin.com/in/osman-zakaria-6577b4247",
  ],
  knowsAbout: [
    "Frontend Development",
    "QA & Test Automation",
    "AI Agent Building",
  ],
};

const THEME_INIT_SCRIPT =
  "try{if(localStorage.getItem('theme')==='dark')document.documentElement.removeAttribute('data-theme')}catch{}";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      data-scroll-behavior="smooth"
      className="antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body
        id="top"
        className="min-h-screen flex flex-col bg-background text-primary"
      >
        {children}
        <SectionGlide />
        <ScrollReveals />
      </body>
    </html>
  );
}
