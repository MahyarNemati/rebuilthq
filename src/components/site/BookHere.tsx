import Link from "next/link";
import type { ReactNode } from "react";
import { Calendar } from "./Calendar";
import s from "./BookHere.module.css";

// The closing section of a page: a reason to talk, with the booking card right beside it.
export function BookHere({ title, body, source, children, big }: { title: string; body: string; source: string; children?: ReactNode; big?: boolean }) {
  return (
    <section id="book" className={`band on-blue ${s.section}`}>
      <svg className={s.leg} viewBox="19.5 31.5 23.5 12.5" preserveAspectRatio="none" aria-hidden="true"><path d="M19.5 31.5H31.5L43 44H30Z" /></svg>
      <div className={`wrap ${s.split}`}>
        <div className={s.words}>
          <h2 className={big ? `t2 ${s.big}` : "t2"}>{title}</h2>
          <p className="lead soft">{body}</p>
          {children ?? (
            <><Link className="btn btn-line btn-big" href="/book">Send us sites you like</Link><p className={`soft ${s.hint}`}>Optional. Links, colours and a feeling help us start closer to your taste.</p></>
          )}
        </div>
        <Calendar source={source} />
      </div>
    </section>
  );
}
