import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LogoMark } from "@/components/site/Logo";
import { Concept } from "@/concepts";
import { byKey, CONCEPTS, type IndustryKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ key: string }>; searchParams: Promise<{ name?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  if (!(key in byKey)) return {};
  const c = CONCEPTS[key as IndustryKey];
  return pageMeta(`Concept Project: ${c.name} | Rebuilth`, `${c.what} An invented business, made to show how we work.`, `/live/${key}`, false);
}

export default async function Live({ params, searchParams }: Props) {
  const { key } = await params;
  if (!(key in byKey)) notFound();
  const id = key as IndustryKey;
  const given = (await searchParams).name;
  const name = (Array.isArray(given) ? given[0] : given ?? "").trim().slice(0, 40);
  return (
    <div data-mark={id}>
      <div className="live-bar">
        <div className="wrap">
          <div className="live-id"><Link href="/" aria-label="Rebuilth, home"><LogoMark className="logo-mark" /></Link><p><strong>Concept project.</strong> <span>{name ? "An example with a name you typed. " : "This business is invented. "}</span><Link href={`/${byKey[id].slug}`} className="under-link">Back to Rebuilth</Link></p></div>
          <Link href={`/book?industry=${id}${name ? `&business=${encodeURIComponent(name)}` : ""}`} className="btn btn-small">Book a call</Link>
        </div>
      </div>
      <main><Concept id={id} name={name || CONCEPTS[id].name} full /></main>
    </div>
  );
}
