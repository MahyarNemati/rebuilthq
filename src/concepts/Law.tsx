"use client";

import { Besley } from "next/font/google";
import { Fragment, useId, useState } from "react";
import { Head, useJump, type ConceptProps } from "./shared";
import s from "./Law.module.css";

const font = Besley({ subsets: ["latin"], display: "swap", preload: false });

const SITUATIONS = [
  {
    q: "I was hurt in an accident", area: "Injury",
    steps: ["See a doctor today, even if you feel fine. Some injuries take days to show.", "Write down what happened while you remember it.", "Don't give the other side's insurer a recorded statement yet."],
    bring: "Photos, the police report number and your insurance card.",
    fee: "We are paid a share of what we recover for you. If we recover nothing, you owe us no fee.",
  },
  {
    q: "My marriage is ending", area: "Family",
    steps: ["You don't have to move out before you talk to us.", "Copy the bank, mortgage and tax papers you can reach.", "Keep the children's routine as steady as you can."],
    bring: "Your marriage certificate, last year's tax return and a list of what you own together.",
    fee: "A flat fee when you both agree. An hourly rate, with a monthly cap you set, when you don't.",
  },
  {
    q: "Someone in my family died", area: "Estates",
    steps: ["Nothing legal has to happen this week.", "Look for the original will. A copy may not be enough.", "Don't pay the estate's debts from your own account."],
    bring: "The will if you have it, the death certificate and a rough list of accounts.",
    fee: "A flat fee for most estates, agreed before we start.",
  },
  {
    q: "I was arrested", area: "Criminal defense",
    steps: ["Say that you want a lawyer, then say nothing else.", "Don't talk about it by text or from a jail phone.", "Write down the names of anyone who saw it."],
    bring: "Your release papers and your court date.",
    fee: "One flat fee for each stage of the case. You always know the next number.",
  },
  {
    q: "I want to write a will", area: "Wills",
    steps: ["Choose who would look after your children.", "Choose one person to carry out your wishes.", "List what you own. Rough numbers are fine."],
    bring: "The names of the people you trust. We draft the rest.",
    fee: "A flat fee for one person or a couple, quoted on the first call.",
  },
];

export default function Law({ name, full }: ConceptProps) {
  const { root, jump } = useJump();
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const id = useId();

  return (
    <div ref={root} className={`${s.root} ${font.className}`}>
      <div className={s.page}>
        <header className={s.top}>
          <p className={s.name}>{name}</p>
          <nav className={s.nav} aria-label={`${name} sections`}>
            <button onClick={() => jump("fees")}>Fees</button>
            <button onClick={() => jump("people")}>Lawyers</button>
            <button onClick={() => jump("contact")}>Contact</button>
          </nav>
        </header>

        <section className={s.hero}>
          <Head full={full} level={1} className={s.question}>What happened?</Head>
          <div className={s.pick}>
            {SITUATIONS.map((x, i) => (
              <Fragment key={x.q}>
                <button className={s.option} aria-expanded={open === i} aria-controls={`${id}a`} onClick={() => { setOpen(i); setSent(false); }}>{x.q}</button>
                {open === i && (
                  <div className={s.answer} id={`${id}a`} key={i}>
                    <Head full={full} level={2} className={s.answerTitle}>What to do first</Head>
                    <ol>{x.steps.map((t) => <li key={t}>{t}</li>)}</ol>
                    <dl>
                      <div><dt>Bring with you</dt><dd>{x.bring}</dd></div>
                      <div><dt>What it costs</dt><dd>{x.fee}</dd></div>
                    </dl>
                    <button className={s.solid} onClick={() => jump("contact")}>Talk to a lawyer about this</button>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </section>

        <section className={s.fees} data-sec="fees">
          <Head full={full} level={2} className={s.h2}>You will know the fee before you hire us.</Head>
          <div className={s.feeText}>
            <p>The first conversation is free and takes about twenty minutes. At the end of it we tell you whether you need a lawyer at all.</p>
            <p>If you do, we put the fee in writing on one page. If the case changes, we call you before the number changes.</p>
          </div>
        </section>

        <section className={s.people} data-sec="people">
          <div><Head full={full} level={3} className={s.person}>Miriam Halden</Head><p>Injury and criminal defense. Eleven years as a public defender before opening this office.</p></div>
          <div><Head full={full} level={3} className={s.person}>Kwabena Osei</Head><p>Family, wills and estates. Speaks English, Twi and French.</p></div>
        </section>

        <section className={s.contact} data-sec="contact">
          <Head full={full} level={2} className={s.h2}>Tell us in a sentence.</Head>
          {sent ? (
            <p className={s.sent} role="status">On a real site, this would now be on the lawyer&apos;s phone. This is a demo, so nothing was sent.</p>
          ) : (
            <form className={s.form} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label>What happened<input key={open} required defaultValue={`${SITUATIONS[open].q}.`} autoComplete="off" /></label>
              <label>Phone number<input type="tel" inputMode="tel" required pattern="[0-9 ()+.\-]{7,}" title="A phone number with at least seven digits" placeholder="(416) 555 0142" autoComplete="off" /></label>
              <button className={s.solid}>Ask for a call</button>
            </form>
          )}
        </section>

        <footer className={s.foot}>
          <p>{name}. 214 Carrow Street, second floor.</p>
          <p>General information, not legal advice. Reading this page does not make us your lawyers.</p>
        </footer>
      </div>
    </div>
  );
}
