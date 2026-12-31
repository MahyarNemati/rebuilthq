import Link from "next/link";
import { Chevron } from "@/components/site/Icons";
import { PACKAGES, PRICE } from "@/lib/packages";
import s from "./Packages.module.css";

export function Packages() {
  return (
    <section id="pricing" className="band">
      <div className="wrap">
        <div className="head2"><h2 className="t2">Three packages. You choose how far to go.</h2><p className="lead soft">Every one ends in a written plan with one price. Work starts only when you say yes.</p></div>
        <ul className={s.list}>
          {PACKAGES.map((p, i) => (
            <li key={p.name} className={i === 1 ? `on-blue ${s.mid}` : undefined}>
              <h3>{p.name}</h3>
              <p className="soft">{p.fit}</p>
              <p className={s.price}>{PRICE}</p>
              <Link href="/pricing" aria-label={`See everything in ${p.name}`} className={i === 1 ? "btn" : "btn btn-line"}><span>See everything in it</span><Chevron /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
