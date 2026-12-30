import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdPage } from "@/components/site/AdPage";
import { byKey, INDUSTRIES, type IndustryKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ industry: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.key }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = byKey[(await params).industry as IndustryKey];
  return i ? pageMeta(`${i.name}: Websites Built for You | Rebuilth`, i.ad.sub, `/start/${i.key}`, false) : {};
}

export default async function StartIndustry({ params }: Props) {
  const i = byKey[(await params).industry as IndustryKey];
  if (!i) notFound();
  return <AdPage industry={i.key} source={`Ad page, ${i.name}`} h1={i.ad.h1} sub={i.ad.sub} points={i.ad.points} />;
}
