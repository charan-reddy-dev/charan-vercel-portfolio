import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { profile, socials } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Only the hero display face is preloaded; body/mono fonts swap in (metric-matched fallbacks, no CLS)
// so they don't compete with the LCP portrait for early bandwidth.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], preload: false });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], preload: false });

const description =
  "B. Charan Kumar Reddy: Student Intern (AI/ML & Data Automation) at General Motors Technical Center India and B.Tech ECE (Data Science) student at SRM Institute of Science and Technology. Builds LLM services, streaming data platforms and fault-tolerant distributed systems. Open to SWE-I / SDE-I / AI-Infra / Data roles in Bengaluru.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | AI Infra · Distributed Systems · Data`,
  description,
  keywords: ["B. Charan Kumar Reddy", "Software Engineer", "SDE", "AI Infrastructure", "LLM", "Distributed Systems", "Data Engineering", "Bengaluru"],
  authors: [{ name: profile.name, url: socials.github }],
  // og:image / twitter:image come from app/opengraph-image.tsx (1200×630 card).
  openGraph: {
    type: "profile",
    title: profile.name,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#05070d", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  email: `mailto:${profile.email}`,
  image: `${siteUrl}/dp.png`,
  url: siteUrl,
  jobTitle: "Student Intern (AI/ML & Data Automation)",
  worksFor: { "@type": "Organization", name: "General Motors Technical Center India" },
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [socials.github, socials.linkedin, socials.leetcode],
};

// Applies the saved Motion On/Off choice before first paint, so CSS intro animations respect it immediately.
const motionScript = `try{var m=localStorage.getItem("bckr-motion"),r=matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=m?m:r?"off":"on"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen font-sans text-slate-200">
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
