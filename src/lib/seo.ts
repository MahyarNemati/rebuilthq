import type { Metadata } from "next";

// A page that sets openGraph replaces everything above it, the share image included, so it is named here.
// A page with its own opengraph-image file passes ownImage, because naming one here would hide the file.
const SHARE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Rebuilth. See your next website before you call us." };

export function pageMeta(title: string, description: string, path: string, index = true, ownImage = false): Metadata {
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Rebuilth", type: "website", locale: "en_US", ...(ownImage ? {} : { images: [SHARE] }) },
    twitter: { card: "summary_large_image", title, description },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
