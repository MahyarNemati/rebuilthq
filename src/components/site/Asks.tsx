"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Question } from "@/lib/faqs";
import { Chevron, Cross } from "./Icons";

// Questions stay closed as underlined text. Pressing one opens its answer in a window over the page.
export function Asks({ items }: { items: Question[] }) {
  const [at, setAt] = useState(0);
  const pop = useRef<HTMLDialogElement>(null);
  const f = items[at];
  // An answer written as one paragraph is split after its first sentence, so it still opens with something short.
  const cut = f.points ? null : f.a.match(/^(.+?[.!?])\s+(?=[A-Z“])(.+)$/);
  const big = cut?.[1] ?? f.a;
  const step = (by: number) => { setAt((at + by + items.length) % items.length); pop.current?.scrollTo({ top: 0 }); };
  const close = () => pop.current?.close();

  return (
    <>
      <ul className="asks">
        {items.map((x, i) => <li key={x.q}><button type="button" aria-haspopup="dialog" onClick={() => { setAt(i); pop.current?.showModal(); }}>{x.q}</button></li>)}
      </ul>
      <dialog ref={pop} className="answer on-white" aria-labelledby="answer-title" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="answer-top">
          <h2 id="answer-title" tabIndex={-1} autoFocus>{f.q}</h2>
          <button type="button" className="btn btn-line btn-round" aria-label="Close" onClick={close}><Cross /></button>
        </div>
        <div key={f.q} aria-live="polite">
          <p className="answer-big" data-long={big.length > 85}>{big}</p>
          {cut && <p className="answer-more">{cut[2]}</p>}
          {f.points?.map((p, i) => <div key={p.t} className="answer-row" style={{ animationDelay: `${0.1 + i * 0.08}s` }}><h3>{p.t}</h3><p className="soft">{p.b}</p></div>)}
        </div>
        <div className="answer-foot">
          <button type="button" className="btn btn-line btn-round" aria-label="Previous question" onClick={() => step(-1)}><Chevron back /></button>
          <button type="button" className="btn btn-line btn-round" aria-label="Next question" onClick={() => step(1)}><Chevron /></button>
          <Link href="/book" className="btn" onClick={close}>Book a call</Link>
        </div>
      </dialog>
    </>
  );
}
