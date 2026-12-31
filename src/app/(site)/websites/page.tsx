import Link from "next/link";
import { BookBand, Faq, IndustryIndex, PageHero } from "@/components/site/Blocks";
import { crumbsLd, faqLd, JsonLd, serviceLd } from "@/components/site/JsonLd";
import { Timeline } from "@/components/site/Timeline";
import { WorkShot } from "@/components/site/WorkShot";
import { pageMeta } from "@/lib/seo";

const DESC = "Custom websites for local businesses, clinics and tech companies: written, designed, built and set up on Google for you. You own all of it.";
export const metadata = pageMeta("Custom Website Design for Local Businesses | Rebuilth", DESC, "/websites");

const PARTS = [
  { t: "The words", b: "We interview you, then write every page in language your customers use. You correct what we got wrong." },
  { t: "The design", b: "Drawn for your business. No theme, no stock photo of a handshake. The eleven examples on this site share nothing but the people who made them." },
  { t: "One tool that earns its place", b: "A price guide, a booking calendar, a load calculator, a plant list. One useful thing beats ten sections about your values." },
  { t: "A page per service", b: "Each job you want more of gets its own page, because that's how people search and how Google sorts." },
  { t: "Your Google profile", b: "Hours, services, areas and photos, matched to the site. For many local businesses it brings in as many calls as the website." },
  { t: "Ads that land properly", b: "If you run ads, each one gets a page that repeats its promise, with a short form, no menu and tracking for calls and messages." },
  { t: "Speed and access", b: "Built for a phone on a weak signal, and for people who use a keyboard or a screen reader." },
  { t: "The keys", b: "Domain, hosting, content and accounts are in your name from day one." },
];
const FAQ = [
  { q: "Can I change the site myself?", a: "Yes. We set up editing for the parts that change, such as projects, prices, hours and team, and show you how. For anything bigger, send us a note." },
  { q: "Do I need good photos?", a: "They help, and we'll tell you which ones are worth taking. If you have none yet, we design around drawings, type and useful tools, as you can see in the examples." },
  { q: "Will I lose my Google ranking if I change websites?", a: "Not if the move is done carefully. We keep a list of every address on your old site and send each one to its new page, so links and rankings carry over." },
  { q: "Can you work with the website I have?", a: "Sometimes that's the better choice. Run the free audit or book a call, and we'll tell you honestly whether to repair or rebuild." },
];

export default function Websites() {
  return (
    <>
      <PageHero title="A website should do some of the work before the phone rings." lead="Answer the first question. Say what it costs. Offer a time. By the time someone calls, half the conversation is done.">
        <Link href="/book" className="btn">Book a call</Link><Link href="/work" className="btn btn-line">See the examples</Link>
      </PageHero>
      <section className="wrap grid12" style={{ paddingBottom: 96, rowGap: 24 }}>
        <div className="c8"><WorkShot id="landscaping" eager /></div>
        <div className="c4" style={{ alignSelf: "end" }}><WorkShot id="law" phone /></div>
      </section>
      <section className="band band-top"><div className="wrap"><h2 className="t2 sec-head">What you get</h2><div className="facts">{PARTS.map((p) => <div key={p.t}><h3 className="t3">{p.t}</h3><p className="copy">{p.b}</p></div>)}</div></div></section>
      <Timeline title="How it goes" />
      <IndustryIndex title="See what yours would need" />
      <Faq items={FAQ} />
      <BookBand />
      <JsonLd data={[serviceLd("Website design and development", DESC, "/websites"), faqLd(FAQ), crumbsLd(["Websites", "/websites"])]} />
    </>
  );
}
