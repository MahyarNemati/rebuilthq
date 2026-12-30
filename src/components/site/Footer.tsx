import Link from "next/link";
import { INDUSTRIES } from "@/lib/industries";
import { NAV, SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap grid12 foot-grid">
        <div className="foot-key">
          <p className="t3">Why the colors?</p>
          <p>Before anyone digs, utility crews spray the ground so nobody hits a line. Red is power, blue is water, yellow is gas, pink is a survey, green is drains, orange is communications. We use the same code, plus purple, the color universities give to law.</p>
        </div>
        <nav aria-label="Industries">
          <p className="foot-title">Industries</p>
          <ul>{INDUSTRIES.map((i) => <li key={i.key}><Link href={`/${i.slug}`}><span className="chip" style={{ background: i.color }} />{i.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Rebuilth">
          <p className="foot-title">Rebuilth</p>
          <ul>
            {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><Link href="/book">Book a call</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            {SITE.email && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
          </ul>
        </nav>
      </div>
      <div className="wrap foot-word" aria-hidden="true"><LogoMark /><span>Rebuilth</span></div>
      <p className="wrap small foot-end">© {new Date().getFullYear()} Rebuilth. The businesses in our examples are invented.</p>
    </footer>
  );
}
