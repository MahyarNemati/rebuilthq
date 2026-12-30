import { bySlug, INDUSTRIES } from "@/lib/industries";
import { OG_SIZE, shareImage } from "@/lib/og";

export const alt = "Rebuilth: websites and apps for your industry";
export const size = OG_SIZE;
export const contentType = "image/png";
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const i = bySlug((await params).industry) ?? INDUSTRIES[0];
  return shareImage(i.h1, i.color, i.on);
}
