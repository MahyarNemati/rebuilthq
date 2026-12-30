import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export default function NotFound() {
  return (
    <><Header /><main id="main" className="site"><section className="phero"><div className="wrap grid12"><h1 className="t1 t1-page">This page isn&apos;t here.</h1><p className="lead c7">The address may have changed when we rebuilt the site.</p><div className="row"><Link className="btn" href="/">Go to the homepage</Link><Link className="link" href="/book">Book a call</Link></div></div></section></main><Footer /></>
  );
}
