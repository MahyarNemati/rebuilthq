import Link from "next/link";
import { AppDemo } from "@/apps";
import { BookBand, Faq, PageHero } from "@/components/site/Blocks";
import { PhoneFrame } from "@/components/site/Frames";
import { crumbsLd, faqLd, JsonLd, serviceLd } from "@/components/site/JsonLd";
import { byKey, type IndustryKey } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

const DESC = "Mobile and web apps for contractors, trades and law firms: crew job apps, client portals and approvals. Try three working examples in your browser.";
export const metadata = pageMeta("App Development for Contractors, Trades and Law Firms | Rebuilth", DESC, "/apps");

const DEMOS: { id: IndustryKey; title: string; body: string; tryIt: string[] }[] = [
  { id: "electrical", title: "A job app for the crew", body: "One list for the day, in driving order. Everything about a job is on one screen, and the invoice makes itself out of the work.", tryIt: ["Open the first job and say you're on the way", "Tick off the work", "Make the invoice and take the payment"] },
  { id: "law", title: "A portal for clients who are waiting", body: "Most calls to a law office ask the same question. This answers it at midnight, in plain words, without interrupting anyone.", tryIt: ["Open a step to see what it means", "Sign the paper that's waiting", "Send the lawyer a message"] },
  { id: "renovation", title: "A diary for a long job", body: "Progress, decisions and extra costs, each with a date. When someone asks who agreed to what, the answer is already written down.", tryIt: ["Check how the kitchen is going", "Choose the grout", "Approve the extra cost, or ask about it"] },
];
const PLAIN = [
  { t: "Start in the browser", b: "Most business apps don't need an app store. Yours opens from a link, sits on the home screen like any other app and updates by itself." },
  { t: "Go to the stores when it pays", b: "If you need notifications, scanning or work without a signal, we build for iPhone and Android and handle the App Store and Google Play." },
  { t: "Fit the software you have", b: "If you use a scheduler, a case manager or accounting software, we check what it allows us to connect before we quote." },
  { t: "One job at a time", b: "The first version does the one thing that costs you the most time. You use it for a few weeks, then decide what comes next." },
];
const FAQ = [
  { q: "Why not just buy software that exists?", a: "Often you should, and we'll say so. A custom app makes sense when you pay for a big system to use a tenth of it, or when the way you work is the reason customers choose you." },
  { q: "Who can see our data?", a: "Only the people you add. Each person signs in, sees what their role allows and can be removed in a minute. The data belongs to you and can be exported at any time." },
  { q: "Can the app and the website share information?", a: "Yes, and that's usually the point. A booking on the website becomes a job in the app without anyone typing it again." },
  { q: "What happens after launch?", a: "Phones and browsers change, so apps need care. We agree on a support plan in writing before launch. If you'd rather have someone else look after it, the code is yours." },
];

export default function Apps() {
  return (
    <>
      <PageHero title="Small apps for the part of the job that happens on a phone." lead="Three working examples. Press everything.">
        <Link href="/book" className="btn">Book a call</Link>
      </PageHero>
      {DEMOS.map((d, n) => (
        <section key={d.id} className="band demo-band" style={{ "--mark": byKey[d.id].color, "--on-mark": byKey[d.id].on } as React.CSSProperties}>
          <div className="wrap grid12 demo-grid">
            <div className="c6 demo-phone" style={n % 2 ? { order: 2 } : undefined}><PhoneFrame label={d.title} industry={d.id}><AppDemo id={d.id} /></PhoneFrame></div>
            <div className="c6 demo-text">
              <h2 className="t2">{d.title}</h2>
              <p className="lead">{d.body}</p>
              <div style={{ width: "100%" }}><p style={{ fontWeight: 700, marginBottom: 8 }}>Try this</p><ul className="plain-list">{d.tryIt.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <p><strong>Concept project.</strong> The people and prices are made up.</p>
            </div>
          </div>
        </section>
      ))}
      <section className="band"><div className="wrap"><h2 className="t2 sec-head">How we decide what to build</h2><div className="facts">{PLAIN.map((p) => <div key={p.t}><h3 className="t3">{p.t}</h3><p className="copy">{p.b}</p></div>)}</div></div></section>
      <Faq items={FAQ} />
      <BookBand title="Which part of your day would you hand to an app?" />
      <JsonLd data={[serviceLd("App development", DESC, "/apps"), faqLd(FAQ), crumbsLd(["Apps", "/apps"])]} />
    </>
  );
}
