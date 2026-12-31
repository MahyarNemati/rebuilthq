import { SITE } from "@/lib/site";
import { FootNav } from "./FootNav";
import { FootWord } from "./FootWord";
import { FootYear } from "./FootYear";
import s from "./Footer.module.css";

export function Footer() {
  const contact = SITE.phone || SITE.email || SITE.address;
  return (
    <footer className={`foot ${s.foot}`}>
      <div className={`wrap grid12 ${s.top}`}>
        <p className={`t2 ${s.say}`}>{SITE.tagline}.</p>
        <div className={s.promise}>
          <p className="copy">Written, designed and built for you. You own the domain, the site and every inquiry.</p>
          {contact && (
            <address className={s.contact}>
              {SITE.phone && <a href={SITE.tel}>{SITE.phone}</a>}
              {SITE.email && <a href={`mailto:${SITE.email}`}>{SITE.email}</a>}
              {SITE.address && (SITE.maps ? <a href={SITE.maps}>{SITE.address}</a> : <span>{SITE.address}</span>)}
            </address>
          )}
        </div>
      </div>
      <FootNav />
      <FootWord />
      <div className={`wrap small ${s.end}`}>
        <p>© <FootYear built={new Date().getFullYear()} /> Rebuilth.</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
