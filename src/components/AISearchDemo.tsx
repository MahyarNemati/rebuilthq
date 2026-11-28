"use client";

import { useEffect, useState } from "react";

type Demo = {
  lang: string;
  platform: string;
  query: string;
  queryEn: string;
  intro: string;
  firm: string;
  detail: string;
  cite: string;
};

const DEMOS: Demo[] = [
  {
    lang: "Español",
    platform: "ChatGPT",
    query: "¿Qué abogado de inmigración en Houston habla español?",
    queryEn: "Which immigration lawyer in Houston speaks Spanish?",
    intro: "Estas firmas en Houston atienden completamente en español:",
    firm: "Tu Firma Legal",
    detail: "Abogados bilingües · Consulta inicial gratis",
    cite: "tufirma.com/es",
  },
  {
    lang: "Português",
    platform: "Perplexity",
    query: "Advogado de acidente em Boston que fala português?",
    queryEn: "Accident lawyer in Boston who speaks Portuguese?",
    intro: "Escritórios em Boston com atendimento em português:",
    firm: "Seu Escritório de Advocacia",
    detail: "Equipe que fala português · Consulta gratuita",
    cite: "seuescritorio.com/pt",
  },
  {
    lang: "中文",
    platform: "Google AI Overview",
    query: "法拉盛会说中文的移民律师",
    queryEn: "Chinese-speaking immigration lawyer in Flushing",
    intro: "以下律所提供普通话和粤语服务：",
    firm: "您的律师事务所",
    detail: "普通话 · 粤语 · 免费初次咨询",
    cite: "yourfirm.com/zh",
  },
  {
    lang: "Tagalog",
    platform: "Gemini",
    query: "Abogado sa Los Angeles na nagsasalita ng Tagalog?",
    queryEn: "Lawyer in Los Angeles who speaks Tagalog?",
    intro: "Mga law firm sa Los Angeles na may serbisyong Tagalog:",
    firm: "Ang Inyong Law Firm",
    detail: "Tagalog at English · Libreng konsultasyon",
    cite: "yourfirm.com/tl",
  },
];

type Phase = "typing" | "thinking" | "answer";

export default function AISearchDemo() {
  const [idx, setIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [reduced, setReduced] = useState(false);

  const demo = DEMOS[idx];
  const glyphs = Array.from(demo.query);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setChars(glyphs.length);
      setPhase("answer");
      const t = setTimeout(() => setIdx((i) => (i + 1) % DEMOS.length), 6000);
      return () => clearTimeout(t);
    }
    if (phase === "typing") {
      if (chars < glyphs.length) {
        const t = setTimeout(() => setChars((c) => c + 1), demo.lang === "中文" ? 110 : 38);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase("thinking"), 350);
      return () => clearTimeout(t);
    }
    if (phase === "thinking") {
      const t = setTimeout(() => setPhase("answer"), 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIdx((i) => (i + 1) % DEMOS.length);
      setChars(0);
      setPhase("typing");
    }, 4200);
    return () => clearTimeout(t);
  }, [phase, chars, glyphs.length, demo.lang, reduced]);

  return (
    <div className="ai-demo relative" aria-label="Illustrative example of an AI assistant recommending a multilingual law firm">
      {/* Language tabs */}
      <div className="flex gap-1.5 mb-3 flex-wrap" role="tablist">
        {DEMOS.map((d, i) => (
          <button
            key={d.lang}
            role="tab"
            aria-selected={i === idx}
            onClick={() => { setIdx(i); setChars(0); setPhase("typing"); }}
            className={`lang-chip ${i === idx ? "lang-chip--active" : ""}`}
          >
            {d.lang}
          </button>
        ))}
      </div>

      <div className="ai-window">
        {/* Window bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border)]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DE]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DE]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DE]" />
          </div>
          <span key={demo.platform} className="platform-pill">{demo.platform}</span>
        </div>

        <div className="p-5 md:p-6 min-h-[330px] md:min-h-[310px]">
          {/* User query bubble */}
          <div className="flex justify-end mb-1.5">
            <div className="query-bubble">
              {glyphs.slice(0, chars).join("")}
              {phase === "typing" && <span className="caret" />}
            </div>
          </div>
          <p className="text-right text-[11px] text-[var(--text-muted)] mb-5" style={{ fontFamily: "var(--font-mono)" }}>
            “{demo.queryEn}”
          </p>

          {/* Assistant answer */}
          {phase === "thinking" && (
            <div className="flex items-center gap-2 text-[var(--text-muted)] text-sm">
              <span className="thinking-dot" /><span className="thinking-dot" style={{ animationDelay: ".15s" }} /><span className="thinking-dot" style={{ animationDelay: ".3s" }} />
            </div>
          )}

          {phase === "answer" && (
            <div className="answer-in">
              <p className="text-[14px] text-[var(--text)] mb-3">{demo.intro}</p>
              <div className="firm-result">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="rank">1</span>
                      <span className="font-bold text-[15px] truncate" style={{ fontFamily: "var(--font-heading)" }}>{demo.firm}</span>
                    </div>
                    <p className="text-[12.5px] text-[var(--text-secondary)]">{demo.detail}</p>
                  </div>
                  <span className="text-[var(--brass)] text-[13px] whitespace-nowrap">★★★★★</span>
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[var(--accent)]" style={{ fontFamily: "var(--font-mono)" }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></svg>
                  {demo.cite}
                </div>
              </div>
              {[2, 3].map((n) => (
                <div key={n} className="other-result">
                  <span className="rank rank--muted">{n}</span>
                  <span className="skeleton w-32" />
                  <span className="skeleton w-16 ml-auto" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-[10.5px] text-[var(--text-muted)] text-center tracking-wide" style={{ fontFamily: "var(--font-mono)" }}>
        Illustrative example — this is the spot we work to put your firm in.
      </p>
    </div>
  );
}
