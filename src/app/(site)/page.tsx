import Link from "next/link";
import { Faq, Steps } from "@/components/site/Blocks";
import { faqLd, JsonLd } from "@/components/site/JsonLd";
import { MarketApp, MarketAudit, MarketBefore, MarketBook } from "@/components/site/Market";
import { Studio } from "@/components/site/Studio";
import { FAQS } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Website and App Design for Law Firms, Contractors and Trades | Rebuilth", SITE.description, "/");

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="grid12 hero-top">
            <h1 className="t1 c8">Be the business they call first.</h1>
            <p className="copy c4">Rebuilth designs and builds websites and apps for law firms, contractors and the trades. Say what you run and see how yours wins the work.</p>
          </div>
          <Studio />
        </div>
      </section>

      <MarketBefore />
      <MarketApp />

      <section className="band">
        <div className="wrap grid12 offers">
          <div className="offer c6">
            <h2 className="t2">Websites that bring in the work</h2>
            <p className="copy">We write it, design it, build it and set it up on Google. You review a working draft and tell us what to change.</p>
            <ul className="plain-list"><li>A page for every service you want more of</li><li>Calls, forms and booking that reach your phone</li><li>Landing pages that match your ads word for word</li><li>Everything in your name: domain, site and inquiries</li></ul>
            <Link href="/websites" className="link">What a website includes</Link>
          </div>
          <div className="offer c6">
            <h2 className="t2">Apps that run the day</h2>
            <p className="copy">Small, specific apps for the part of your business that lives in text messages and on whiteboards today.</p>
            <ul className="plain-list"><li>Job lists, photos and invoices for crews</li><li>Private portals where clients see progress</li><li>Approvals and signatures with a date on them</li><li>Connected to the software you already use, where it allows it</li></ul>
            <Link href="/apps" className="link">Try three working apps</Link>
          </div>
        </div>
      </section>

      <Steps title="From first call to launch" />

      <section className="band band-top">
        <div className="wrap">
          <div className="grid12 sec-head"><h2 className="t2 c7">What is your website losing you today?</h2><p className="copy c5">We read your homepage the way Google and a customer in a hurry would, then list what&apos;s missing. It takes about ten seconds and we don&apos;t ask for your email.</p></div>
          <MarketAudit />
        </div>
      </section>

      <Faq items={FAQS} />
      <MarketBook />
      <JsonLd data={[faqLd(FAQS)]} />
    </>
  );
}
