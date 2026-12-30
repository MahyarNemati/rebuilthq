import Link from "next/link";
import { Conversion } from "@/components/site/VisitSource";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Thank You | Rebuilth", "We have your message.", "/start/thanks", false);

export default function Thanks() {
  return (
    <section className="phero"><div className="wrap grid12">
      <Conversion />
      <h1 className="t1 t1-page c10">We have it. Thank you.</h1>
      <p className="lead c7">We&apos;ll be in touch by the next business day. If you&apos;d rather choose the time yourself, pick one now.</p>
      <div className="row"><Link className="btn" href="/book">Book a call</Link><Link className="link" href="/work">Look at the examples</Link></div>
    </div></section>
  );
}
