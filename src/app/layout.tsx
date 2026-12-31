import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { JsonLd } from "@/components/site/JsonLd";
import { VisitSource } from "@/components/site/VisitSource";
import { INDUSTRIES } from "@/lib/industries";
import { SITE } from "@/lib/site";
import "./globals.css";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Rebuilth", template: "%s | Rebuilth" },
  description: SITE.description,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={[
          {
            "@type": "ProfessionalService", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, description: SITE.description,
            logo: `${SITE.url}/apple-icon.png`, image: `${SITE.url}/opengraph-image`, slogan: SITE.tagline,
            ...(SITE.email ? { email: SITE.email } : {}),
            ...(SITE.phone ? { telephone: SITE.phone } : {}),
            ...(SITE.address ? { address: SITE.address } : {}),
            ...(SITE.maps ? { hasMap: SITE.maps } : {}),
            areaServed: ["CA", "US"].map((c) => ({ "@type": "Country", name: c })),
            knowsAbout: ["Website design", "Web development", "Mobile app development", ...INDUSTRIES.map((i) => `Websites for ${i.noun.replace(/y$/, "ie")}s`)],
          },
          { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#org` }, inLanguage: "en" },
        ]} />
        <VisitSource />
        {children}
      </body>
    </html>
  );
}
