import type { Metadata, Viewport } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { FAQS, LANGUAGES, SITE } from "@/lib/site";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap", adjustFontFallback: false });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

const title = "Rebuilth for Lawyers | Law Firm Websites, Built and Set Up for You";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  keywords: [
    "law firm website design",
    "lawyer website",
    "attorney website design",
    "website for lawyers",
    "bilingual law firm website",
    "Spanish law firm website",
    "law firm Google Business Profile",
    "AI search for law firms",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: "Professional websites for lawyers in every practice area, written, built and set up for you.",
    url: SITE.url,
    siteName: SITE.fullName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Professional law firm websites, built and set up for you.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#151515",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#org`,
      logo: `${SITE.url}/apple-icon.png`,
      image: `${SITE.url}/opengraph-image`,
      name: SITE.fullName,
      alternateName: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
      slogan: SITE.tagline,
      areaServed: { "@type": "Country", name: "United States" },
      knowsLanguage: ["en", ...LANGUAGES.map((l) => l.code)],
      serviceType: [
        "Law firm website design",
        "Law firm website writing",
        "Google Business Profile setup",
        "Legal directory listings",
        "Multilingual websites",
        "AI search optimization",
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Law firms and attorneys" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.fullName,
      publisher: { "@id": `${SITE.url}/#org` },
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
