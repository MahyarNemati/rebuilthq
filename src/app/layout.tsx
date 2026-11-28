import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FAQS, LANGUAGES, SITE } from "@/lib/site";

const title = "RebuiltHQ — Multilingual Law Firm Websites & AI Search Marketing";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  keywords: [
    "law firm marketing",
    "bilingual law firm website",
    "Spanish speaking lawyer marketing",
    "abogado marketing",
    "AI search optimization for lawyers",
    "GEO for law firms",
    "ChatGPT lawyer visibility",
    "legal lead generation",
    "multilingual SEO for attorneys",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: "Get your firm found on Google, ChatGPT and AI search — by clients searching in Spanish, Portuguese, Chinese and Tagalog.",
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Multilingual websites & AI search visibility for law firms.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
      slogan: SITE.tagline,
      areaServed: { "@type": "Country", name: "United States" },
      knowsLanguage: ["en", ...LANGUAGES.map((l) => l.code)],
      serviceType: [
        "Law firm website design",
        "Multilingual SEO",
        "Generative engine optimization (GEO)",
        "Local SEO for attorneys",
        "Legal lead generation",
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Law firms and attorneys serving multilingual communities" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,900&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
