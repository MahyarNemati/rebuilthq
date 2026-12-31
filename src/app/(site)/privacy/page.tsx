import Link from "next/link";
import { PageHero } from "@/components/site/Blocks";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Privacy | Rebuilth", "What Rebuilth collects when you book a call or send a message, why, and how to have it deleted.", "/privacy");

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy" lead="We collect what you type into our forms so we can answer you. We don't sell it or share it for advertising." />
      <section className="wrap prose" style={{ paddingBottom: 128, maxWidth: 1440 }}>
        <div className="prose">
          <h2 className="t3">What we keep</h2>
          <ul>
            <li>When you book a call: your name, phone, email, business, industry, notes, timezone and the time you chose. If you add them, the sites, colours and package you picked are sent with it.</li>
            <li>When you send a message: what you wrote and how to reach you.</li>
            <li>With either one: the ad or link that brought you here, if there was one. Your browser holds this for the visit only, and we see it only if you send a form.</li>
          </ul>
          <h2 className="t3">Where it goes</h2>
          <p>Bookings and messages are stored in a database hosted by Supabase. Our website runs on Vercel. Alerts and confirmations travel through our email provider. Each of them processes the data for us and may store it outside your country, including in the United States.</p>
          <h2 className="t3">The website audit</h2>
          <p>When you check a website, our server reads its public homepage and returns the result to you. We don&apos;t save the address or the score.</p>
          <h2 className="t3">Cookies and tracking</h2>
          <p>{process.env.NEXT_PUBLIC_GTAG_ID ? "We use Google's tag to measure whether our ads lead to calls and messages. It sets cookies and shares your visit with Google. You can block it in your browser and everything here still works." : "This site sets no advertising or analytics cookies."}</p>
          <h2 className="t3">Our examples</h2>
          <p>The concept websites and apps run in your browser. What you type into them is not sent anywhere.</p>
          <h2 className="t3">See it, correct it, delete it</h2>
          <p>Ask us and we&apos;ll show you what we have, fix it or delete it. {SITE.email ? <>Write to <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</> : <>Use the form on the <Link className="link" href="/start">contact page</Link> and mention privacy.</>}</p>
        </div>
      </section>
    </>
  );
}
