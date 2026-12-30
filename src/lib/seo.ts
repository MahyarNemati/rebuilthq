import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string, index = true): Metadata {
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Rebuilth", type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
