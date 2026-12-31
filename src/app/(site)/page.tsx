import { Desks } from "@/components/home/Desks";
import { Hero } from "@/components/home/Hero";
import { Layers } from "@/components/home/Layers";
import { Packages } from "@/components/home/Packages";
import { Steps } from "@/components/home/Steps";
import { Win } from "@/components/home/Win";
import { Work } from "@/components/home/Work";
import { Faq } from "@/components/site/Blocks";
import { BookHere } from "@/components/site/BookHere";
import { faqLd, JsonLd } from "@/components/site/JsonLd";
import { FAQS } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Website and App Design for Local Business | Rebuilth", SITE.description, "/");

export default function Home() {
  return (
    <>
      <Hero />
      <Win />
      <Layers />
      <Desks />
      <Steps />
      <Work />
      <Packages />
      <Faq items={FAQS} wash />
      <BookHere big title="Tell us what you do. We'll tell you what we'd build." body="You'll leave the call with a plan, whether you hire us or not." source="Homepage" />
      <JsonLd data={[faqLd(FAQS)]} />
    </>
  );
}
