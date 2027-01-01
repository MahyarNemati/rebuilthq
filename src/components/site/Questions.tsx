"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { INDUSTRIES } from "@/lib/industries";
import { Choice } from "./Choice";
import { Down } from "./Icons";

const TRADES = [...INDUSTRIES.map((i) => ({ value: i.key as string, label: i.name })), { value: "other", label: "Something else" }];

export type Answers = Record<string, string>;
export type Problem = { field: string; text: string };
type Say = string | ((a: Answers) => string);
export type Question = {
  name: string;
  ask: Say;
  hint?: Say;
  type?: "text" | "tel" | "email" | "select" | "textarea";
  autoComplete?: string;
  max?: number;
  when?: (a: Answers) => boolean; // asked only when an earlier answer calls for it
  check?: (a: Answers) => string | undefined; // what is wrong with the answer. An empty answer that passes can be skipped.
};

const say = (s: Say | undefined, a: Answers) => (typeof s === "function" ? s(a) : s);
const firstName = (a: Answers) => a.name?.trim().split(/\s+/)[0].slice(0, 24) ?? "";
const phoneProblem = (s: string) =>
  /[^+()\d\s.\-x]/i.test(s) ? "That phone number has letters or symbols we can't dial." : s.replace(/\D/g, "").length < 7 ? "That phone number looks too short." : undefined;
const emailProblem = (s: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? undefined : "That email address looks incomplete.");

const NAME: Question = { name: "name", ask: "What's your name?", autoComplete: "name", max: 120, check: (a) => (a.name ? undefined : "Add your name so we know who to ask for.") };
const BUSINESS: Question = { name: "business", ask: (a) => `Good to meet you, ${firstName(a)}. What's your business called?`, autoComplete: "organization", max: 160 };
const INDUSTRY: Question = { name: "industry", ask: "What kind of work do you do?", type: "select" };
const TRADE: Question = {
  name: "trade", ask: "Something else, then. What do you do?", hint: "A few words is enough, like dog grooming or bookkeeping.", max: 80,
  when: (a) => a.industry === "other", check: (a) => (a.trade ? undefined : "Tell us what you do in a few words."),
};
const PHONE: Question = { name: "phone", ask: "What number should we call?", type: "tel", autoComplete: "tel", max: 40 };
const EMAIL: Question = { name: "email", ask: "What's your email?", type: "email", autoComplete: "email", max: 254 };

// Without a calendar a phone number or an email is enough. A booked call needs both.
export const PROJECT_QUESTIONS: Question[] = [
  NAME, BUSINESS, INDUSTRY, TRADE,
  { ...PHONE, hint: "If you'd rather hear from us by email, skip this one.", check: (a) => (a.phone ? phoneProblem(a.phone) : undefined) },
  { ...EMAIL, hint: (a) => (a.phone ? "We have your number, so you can skip this one." : "You skipped the phone number, so this is how we'll reach you."),
    check: (a) => (a.email ? emailProblem(a.email) : a.phone ? undefined : "Add your email so we can answer.") },
  { name: "message", ask: "What would you like to change?", hint: "A sentence or two is plenty. You can also leave it empty.", type: "textarea", max: 3000 },
];
export const CALL_QUESTIONS: Question[] = [
  NAME,
  { ...PHONE, check: (a) => (a.phone ? phoneProblem(a.phone) : "Add the number we should call.") },
  { ...EMAIL, check: (a) => (a.email ? emailProblem(a.email) : "Add your email so we can confirm the call.") },
  { ...BUSINESS, ask: "What's your business called?" }, INDUSTRY, TRADE,
  { name: "notes", ask: "Anything we should know first?", hint: "You can leave this empty.", type: "textarea", max: 2000 },
];

// Ad pages already know the trade and only need to know who to call.
export const SHORT_QUESTIONS = PROJECT_QUESTIONS.filter((q) => !["industry", "trade", "message"].includes(q.name));

type Props = {
  questions: Question[];
  start?: Answers;
  button: string;
  busyButton: string;
  compact?: boolean; // sits beside the calendar, so the type is smaller and it does not take focus on load
  send: (a: Answers) => Promise<Problem | null>; // null when it went through
};

// Asks one question at a time. The next field is swapped in and focused inside the tap or key press itself,
// because phones only keep the keyboard open that way. The old question is a copy that animates out on top.
export function Questions({ questions: all, start = {}, button, busyButton, compact, send }: Props) {
  const id = useId();
  const [typed, setAnswers] = useState<Answers>({});
  const answers: Answers = { ...start, ...typed }; // what the page already knows can still change until it is answered here
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState<"on" | "back">("on");
  const [gone, setGone] = useState<{ key: number; ask: string } | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(0);

  const asked = (a: Answers) => all.filter((x) => !x.when || x.when(a));
  const questions = asked(answers);
  const q = questions[at], value = answers[q.name] ?? "", last = at === questions.length - 1;
  const ask = say(q.ask, answers)!, hint = say(q.hint, answers);
  const canSkip = !last && !value.trim() && !q.check?.({ ...answers, [q.name]: "" });
  const focusField = () => form.current?.querySelector<HTMLElement>("[data-answer]")?.focus({ preventScroll: true });

  useEffect(() => {
    // On a phone this would open the keyboard before anyone has read the page.
    if (!compact && matchMedia("(hover: hover) and (pointer: fine)").matches) focusField();
  }, [compact]);

  function go(to: number, text = "") {
    if (to !== at) moved.current = performance.now();
    flushSync(() => {
      if (to !== at) { setGone({ key: performance.now(), ask }); setDir(to > at ? "on" : "back"); setAt(to); }
      setProblem(text);
    });
    focusField();
    form.current?.scrollIntoView({ block: "nearest" });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // A double tap must not skip the question that has just arrived.
    if (busy || performance.now() - moved.current < 350) return;
    const clean = { ...answers, [q.name]: value.trim() };
    setAnswers(clean);
    const wrong = q.check?.(clean);
    if (wrong) return go(at, wrong);
    if (!last) return go(at + 1);

    const website2 = String(new FormData(e.currentTarget).get("website2") ?? "");
    setBusy(true); setProblem("");
    const failed = await send({ ...clean, website2 });
    setBusy(false);
    if (failed) { const i = questions.findIndex((x) => x.name === failed.field); go(i < 0 ? at : i, failed.text); }
  }

  function keys(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Enter") return;
    if (e.repeat) return e.preventDefault(); // Enter held down
    if ((e.metaKey || e.ctrlKey) && e.target instanceof HTMLTextAreaElement) { e.preventDefault(); form.current?.requestSubmit(); }
  }

  const shared = {
    id: `${id}-field`, name: q.name, value, className: "input", "data-answer": true,
    "aria-invalid": problem ? true : undefined,
    "aria-describedby": [hint && `${id}-hint`, problem && `${id}-problem`].filter(Boolean).join(" ") || undefined,
  };
  const change = (e: { target: { value: string } }) => { setAnswers({ ...answers, [q.name]: e.target.value }); setProblem(""); };

  return (
    <form ref={form} className={compact ? "ask ask-compact" : "ask"} onSubmit={submit} onKeyDown={keys} noValidate aria-busy={busy}>
      <div className="ask-progress">
        <div className="ask-bar" aria-hidden="true"><span style={{ transform: `scaleX(${(at + 1) / questions.length})` }} /></div>
        <p className="small">Question {at + 1} of {questions.length}</p>
      </div>
      <div className="ask-stage" data-dir={dir}>
        {gone && <p key={gone.key} className="ask-title ask-gone" aria-hidden="true" onAnimationEnd={() => setGone(null)}>{gone.ask}</p>}
        <div key={q.name} className="ask-now">
          <label className="ask-title" htmlFor={shared.id}>{ask}</label>
          <div className="ask-answer">
            {q.type === "select" ? (
              <Choice {...shared} title={ask} options={TRADES} choose={(to) => change({ target: { value: to } })} disabled={busy}>{TRADES.find((t) => t.value === value)?.label ?? "Choose one"}<Down /></Choice>
            ) : q.type === "textarea" ? (
              <textarea {...shared} onChange={change} maxLength={q.max} disabled={busy} />
            ) : (
              <input {...shared} onChange={change} type={q.type ?? "text"} autoComplete={q.autoComplete} maxLength={q.max} enterKeyHint={last ? "send" : "next"} disabled={busy} />
            )}
            {problem ? <p className="alert" role="alert" id={`${id}-problem`}>{problem}</p> : null}
            {hint && <p className="small" id={`${id}-hint`}>{hint}</p>}
          </div>
          <div className="row ask-buttons">
            <button className={canSkip ? "btn btn-line" : "btn"} disabled={busy}>{busy ? busyButton : last ? button : canSkip ? "Skip" : "Continue"}</button>
            {at > 0 && <button type="button" className="ask-back" onClick={() => go(at - 1)} disabled={busy}>Back</button>}
          </div>
        </div>
      </div>
      <div className="trap" aria-hidden="true"><label>Leave this empty<input name="website2" tabIndex={-1} autoComplete="off" /></label></div>
    </form>
  );
}
