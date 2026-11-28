"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollCanvas from "@/components/ScrollCanvas";
import MagneticCard from "@/components/MagneticCard";
import AISearchDemo from "@/components/AISearchDemo";
import AuditForm from "@/components/AuditForm";
import { FAQS, LANGUAGES, MORE_LANGUAGES, PRACTICE_AREAS, SITE } from "@/lib/site";
gsap.registerPlugin(ScrollTrigger);

const AUDIT = "#audit";

const ROTATING = ["Spanish.", "Português.", "中文.", "Tagalog."];

const PLATFORMS = ["Google Search", "Google Maps", "ChatGPT", "Perplexity", "Gemini", "AI Overviews", "Bing Copilot", "Claude", "Apple Maps", "Avvo", "Justia", "Yelp"];

const PROBLEMS = [
  { title: "English-only website", desc: "A client searches “abogado de inmigración” — and your firm simply isn’t in the results." },
  { title: "Plugin-translated pages", desc: "Machine translation reads awkwardly, loses client trust and rarely ranks for anything." },
  { title: "Invisible to AI assistants", desc: "If ChatGPT can’t verify that your team speaks Portuguese, it recommends a firm that says so clearly." },
  { title: "After-hours leads go cold", desc: "A Tagalog-speaking caller at 9pm who can’t reach anyone calls the next firm on the list." },
];

const SERVICES = [
  { icon: "01", title: "Multilingual Law Firm Website", description: "A fast, mobile-first site with real pages in every language you serve — practice areas, attorney bios and intake forms written for your clients, not run through a translation widget." },
  { icon: "02", title: "AI Search Optimization (GEO)", description: "We structure your firm so ChatGPT, Perplexity, Gemini and Google AI Overviews can read it, verify it and recommend it — including exactly which languages your team speaks." },
  { icon: "03", title: "Local SEO & Google Business Profile", description: "Show up in the map pack for “abogado cerca de mí” and “附近的律师”. Profiles, categories, citations and posts — set up properly in each language." },
  { icon: "04", title: "Native-Language Content", description: "Answer-first guides to the questions your clients actually ask, written or reviewed by native speakers and approved by you before anything goes live." },
  { icon: "05", title: "Reviews in Your Clients’ Language", description: "A simple review-request flow so happy clients can review you in Spanish, Portuguese, Chinese or Tagalog — the reviews future clients from that community trust most." },
  { icon: "06", title: "24/7 Bilingual Intake & Lead Routing", description: "After-hours intake that collects case details in the caller’s language (never legal advice) and sends you the lead instantly by text or email, tagged by language and source." },
];

const SIGNALS = [
  { title: "Real pages in each language", desc: "Dedicated Spanish, Portuguese, Chinese and Tagalog pages with proper hreflang — so search engines and AI know exactly who each page is for." },
  { title: "Structured data AI can verify", desc: "LegalService and Attorney schema with the languages you speak, the areas you serve and your practice areas — machine-readable facts, not guesses." },
  { title: "Consistent citations everywhere", desc: "Matching name, address, phone and languages across Google, Bing, Apple Maps, Avvo, Justia, Yelp and community directories." },
  { title: "Reviews that mention the language", desc: "Reviews like “me atendieron en español” are exactly the evidence AI assistants and searchers look for." },
  { title: "Answer-first, crawlable content", desc: "Fast, server-rendered pages, clear FAQs, and open access for AI crawlers — so assistants can quote you directly." },
];

const LEADS = [
  { kind: "Call", lang: "Español", source: "Google Maps", detail: "Car accident · 6 min call" },
  { kind: "Intake", lang: "中文", source: "ChatGPT", detail: "Immigration · Family petition" },
  { kind: "Form", lang: "Português", source: "Perplexity", detail: "Workers’ comp · Wants a callback" },
  { kind: "Text-back", lang: "Tagalog", source: "Website", detail: "Missed call → auto-reply sent" },
];

const PACKAGES = [
  {
    name: "Launch",
    pitch: "A multilingual website that turns visitors into calls.",
    features: [
      "Custom law firm website",
      "Up to 2 languages, natively written",
      "Practice-area & attorney pages",
      "Attorney & LegalService schema",
      "Google Business Profile setup",
      "Lead forms routed to your phone",
    ],
  },
  {
    name: "Growth",
    pitch: "Get found on Google and AI search — every month.",
    recommended: true,
    features: [
      "Everything in Launch",
      "Monthly local SEO & citations",
      "AI search optimization (GEO)",
      "New native-language content monthly",
      "Review-request system",
      "Monthly AI visibility report by language",
    ],
  },
  {
    name: "Market Leader",
    pitch: "Own your language market across every channel.",
    features: [
      "Everything in Growth",
      "3+ languages or multiple offices",
      "24/7 bilingual intake assistant",
      "Call tracking by language & source",
      "Landing pages for paid campaigns",
      "Priority support & quarterly strategy",
    ],
  },
];

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" className="flex-shrink-0 mt-0.5"><path d="M20 6L9 17l-5-5" /></svg>
);

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--border)]">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center justify-between py-5 text-left group">
        <span className="font-semibold text-[16px] pr-8 group-hover:text-[var(--accent)] transition-colors" style={{ fontFamily: "var(--font-heading)" }}>{q}</span>
        <span className={`text-[var(--text-muted)] transition-transform duration-300 ${open ? "rotate-45" : ""}`} style={{ fontSize: 24 }}>+</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-[400px] pb-5" : "max-h-0"}`}>
        <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed pr-12">{a}</p>
      </div>
    </div>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <span key={i} className="rotate-word">{ROTATING[i]}</span>;
}

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Cursor glow follower
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const onMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      cursor.style.opacity = "1";
    };
    const onLeave = () => { cursor.style.opacity = "0"; };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => { window.removeEventListener("mousemove", onMove); document.removeEventListener("mouseleave", onLeave); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { y: 80, opacity: 0, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.2 });
      gsap.from(".hero-sub", { y: 40, opacity: 0, duration: 1, ease: "power3.out", delay: 0.8 });
      gsap.from(".hero-cta", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", delay: 1.05 });
      gsap.from(".hero-stat", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.1, delay: 1.25 });
      gsap.from(".hero-demo", { y: 60, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.5 });

      gsap.utils.toArray<HTMLElement>(".reveal-text").forEach((el) => {
        gsap.to(el, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((el, i) => {
        gsap.to(el, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out", delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-left").forEach((el) => {
        gsap.to(el, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-right").forEach((el) => {
        gsap.to(el, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-fade").forEach((el) => {
        gsap.to(el, { opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" } });
      });
      gsap.utils.toArray<HTMLElement>(".parallax-slow").forEach((el) => {
        gsap.to(el, { y: -20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 2 } });
      });
      gsap.utils.toArray<HTMLElement>(".lead-row").forEach((el, i) => {
        gsap.from(el, { x: 40, opacity: 0, duration: 0.7, ease: "power3.out", delay: i * 0.15, scrollTrigger: { trigger: ".lead-stack", start: "top 80%", toggleActions: "play none none none" } });
      });
      ScrollTrigger.create({ trigger: ".cta-section", start: "top 80%", once: true, onEnter: () => { gsap.from(".cta-section .cta-inner", { scale: 0.96, opacity: 0, duration: 1, ease: "power3.out" }); } });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen overflow-x-clip">
      <div ref={cursorRef} className="cursor-glow hidden md:block" style={{ opacity: 0 }} />

      {/* ========== NAV ========== */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[rgba(250,249,246,0.88)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--charcoal)] flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ fontFamily: "var(--font-mono)" }}>R</div>
            <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>RebuiltHQ</span>
            <span className="hidden sm:inline text-[11px] text-[var(--text-muted)] uppercase tracking-[0.15em] mt-0.5" style={{ fontFamily: "var(--font-mono)" }}>for Law Firms</span>
          </Link>
          <div className="hidden lg:flex items-center gap-7 text-[14px] text-[var(--text-secondary)]" style={{ fontFamily: "var(--font-heading)" }}>
            <a href="#languages" className="hover:text-[var(--text)] transition-colors">Languages</a>
            <a href="#services" className="hover:text-[var(--text)] transition-colors">Services</a>
            <a href="#ai-search" className="hover:text-[var(--text)] transition-colors">AI Search</a>
            <a href="#how" className="hover:text-[var(--text)] transition-colors">Process</a>
            <a href="#packages" className="hover:text-[var(--text)] transition-colors">Packages</a>
            <a href="#faq" className="hover:text-[var(--text)] transition-colors">FAQ</a>
          </div>
          <a href={AUDIT} className="btn-primary !py-2.5 !px-5 !text-sm whitespace-nowrap">
            Free Audit
            <CalendarIcon />
          </a>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative min-h-[100vh] flex items-center pt-16 mesh-gradient overflow-hidden">
        <div className="absolute inset-0 dots-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 py-20 md:py-28 w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-12 items-center">
          <div>
            <div className="hero-line mb-7">
              <div className="status-pill !bg-[var(--brass-bg)] !text-[#7C5F22]"><span className="dot !bg-[var(--brass)]" />Websites + AI search for multilingual law firms</div>
            </div>
            <h1 className="mb-7" style={{ fontFamily: "var(--font-display)" }}>
              <span className="hero-line block text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[0.98] tracking-tight text-[var(--charcoal)]">Your next client</span>
              <span className="hero-line block text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[0.98] tracking-tight text-[var(--charcoal)]">is searching in</span>
              <span className="hero-line block text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[1.08] tracking-tight min-h-[1.1em]"><RotatingWord /></span>
            </h1>
            <p className="hero-sub text-[17px] md:text-[19px] text-[var(--text-secondary)] max-w-xl leading-relaxed mb-9">
              We build multilingual law firm websites and get you found on Google, ChatGPT, Perplexity and AI Overviews — by clients who search in their own language. More calls from the clients you&apos;re best equipped to serve.
            </p>
            <div className="hero-cta flex flex-col sm:flex-row gap-3 sm:gap-4 mb-14">
              <a href={AUDIT} className="btn-primary text-base justify-center">
                Get a Free AI Visibility Audit
                <CalendarIcon />
              </a>
              <a href="#how" className="btn-secondary text-base text-center">See How It Works</a>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-6">
              {[
                { value: "68M+", label: "U.S. residents speak another language at home" },
                { value: "~26M", label: "have limited English proficiency" },
                { value: "5+", label: "search & AI platforms covered" },
              ].map((stat) => (
                <div key={stat.label} className="hero-stat max-w-[170px]">
                  <div className="text-3xl md:text-[34px] font-bold text-[var(--charcoal)] mb-1" style={{ fontFamily: "var(--font-mono)" }}>{stat.value}</div>
                  <div className="text-[10.5px] text-[var(--text-muted)] uppercase tracking-[0.12em] leading-snug" style={{ fontFamily: "var(--font-mono)" }}>{stat.label}</div>
                </div>
              ))}
            </div>
            <p className="hero-stat mt-4 text-[10px] text-[var(--text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>Source: U.S. Census Bureau, American Community Survey.</p>
          </div>
          <div className="hero-demo w-full max-w-xl mx-auto lg:mx-0 lg:ml-auto">
            <AISearchDemo />
          </div>
        </div>
      </section>

      {/* ========== MARQUEE ========== */}
      <section className="py-6 border-y border-[var(--border)] overflow-hidden bg-[var(--bg-warm)]" aria-label="Platforms we optimize for">
        <div className="flex whitespace-nowrap marquee-track">
          {[...PLATFORMS, ...PLATFORMS, ...PLATFORMS].map((p, i) => (
            <span key={i} className="mx-8 text-[13px] text-[var(--text-muted)] uppercase tracking-[0.2em] font-medium" style={{ fontFamily: "var(--font-mono)" }}>{p}<span className="ml-16 text-[var(--brass)]">◆</span></span>
          ))}
        </div>
      </section>

      {/* ========== PROBLEM ========== */}
      <section className="py-28 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <div>
            <p className="section-label reveal-text mb-4 parallax-slow">The Problem</p>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6 reveal-text" style={{ fontFamily: "var(--font-display)" }}>
              Search changed.<br />Most law firm websites didn&apos;t.
            </h2>
            <div className="space-y-4 text-[var(--text-secondary)] text-[16px] leading-relaxed reveal-text">
              <p>Clients no longer just Google “lawyer near me.” They ask ChatGPT, Perplexity or Google&apos;s AI Overview — often in Spanish, Portuguese, Chinese or Tagalog — and get back a short list of firms. Usually just two or three names.</p>
              <p>If your firm serves a language community, that&apos;s a huge advantage: <strong className="text-[var(--text)]">there are far fewer firms competing for “abogado” than for “lawyer.”</strong> But only if search engines and AI assistants can actually see that you speak your clients&apos; language.</p>
              <p>We make sure they can — and we make sure the calls land with you.</p>
            </div>
          </div>
          <div className="reveal-right">
            <div className="glass-card rounded-2xl p-7 md:p-8 space-y-6 !transform-none">
              <h3 className="font-bold text-lg" style={{ fontFamily: "var(--font-heading)" }}>Why multilingual firms lose clients online:</h3>
              {PROBLEMS.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-bg)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-0.5" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h4>
                    <p className="text-sm text-[var(--text-secondary)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="glow-line" /></div>

      {/* ========== LANGUAGES ========== */}
      <section id="languages" className="py-28 md:py-32 px-4 sm:px-6 bg-[var(--bg-warm)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="section-label reveal-text mb-4 parallax-slow">Languages</p>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-4 reveal-text" style={{ fontFamily: "var(--font-display)" }}>
              Built for the communities<br className="hidden md:block" /> you already serve.
            </h2>
            <p className="text-[var(--text-secondary)] text-lg max-w-2xl reveal-text">
              Every language community searches differently — different words, different platforms, different neighborhoods. We build for how your clients actually look for a lawyer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LANGUAGES.map((l) => (
              <MagneticCard key={l.code} className="glass-card rounded-2xl p-7 md:p-8 reveal-card group !bg-white">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-5">
                  <div className="min-w-0">
                    <div className="text-[40px] md:text-[48px] leading-none text-[var(--charcoal)] mb-2" style={{ fontFamily: "var(--font-display)" }}>{l.native}</div>
                    <div className="section-label !text-[var(--text-muted)]">{l.name}-speaking clients</div>
                  </div>
                  <div className="sm:text-right flex-shrink-0 flex sm:block items-baseline gap-2">
                    <div className="text-2xl font-bold text-[var(--accent)]" style={{ fontFamily: "var(--font-mono)" }}>{l.speakers}</div>
                    <div className="text-[11px] text-[var(--text-muted)] sm:max-w-[140px] leading-snug">{l.speakersNote}</div>
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg)] border border-[var(--border)] px-4 py-3 mb-5">
                  <div className="flex items-start gap-2 text-[15px] text-[var(--text)]">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.5" className="flex-shrink-0 mt-[3px]"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
                    <span>{l.search}</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1 ml-[23px]" style={{ fontFamily: "var(--font-mono)" }}>“{l.searchEn}”</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {l.markets.map((m) => (<span key={m} className="tag !text-[10.5px] !py-0.5 !px-2.5">{m}</span>))}
                </div>
              </MagneticCard>
            ))}
          </div>

          <div className="mt-10 reveal-fade flex flex-col md:flex-row md:items-center gap-4">
            <span className="text-sm text-[var(--text-secondary)] font-semibold whitespace-nowrap" style={{ fontFamily: "var(--font-heading)" }}>We also build for:</span>
            <div className="flex flex-wrap gap-2">
              {MORE_LANGUAGES.map((l) => (<span key={l} className="lang-chip !cursor-default">{l}</span>))}
            </div>
          </div>
          <p className="mt-6 text-[10.5px] text-[var(--text-muted)] reveal-fade" style={{ fontFamily: "var(--font-mono)" }}>Speaker estimates: U.S. Census Bureau, American Community Survey (language spoken at home).</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="glow-line" /></div>

      {/* ========== SERVICES ========== */}
      <section id="services" className="py-28 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="section-label reveal-text mb-4 parallax-slow">Services</p>
            <h2 className="text-4xl md:text-6xl tracking-tight reveal-text" style={{ fontFamily: "var(--font-display)" }}>
              Get found. Get trusted.<br />Get the call.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <MagneticCard key={service.title} className="glass-card rounded-2xl p-8 reveal-card group">
                <div className="flex items-start justify-between mb-5">
                  <span className="text-[36px] font-bold text-[var(--border)]" style={{ fontFamily: "var(--font-mono)", lineHeight: 1 }}>{service.icon}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--border)" strokeWidth="2" className="group-hover:stroke-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                </div>
                <h3 className="text-lg font-bold mb-2 tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>{service.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed text-[14px]">{service.description}</p>
              </MagneticCard>
            ))}
          </div>
          <div className="mt-14 reveal-fade">
            <p className="text-sm text-[var(--text-secondary)] font-semibold mb-3" style={{ fontFamily: "var(--font-heading)" }}>Practice areas we build for</p>
            <div className="flex flex-wrap gap-2">
              {PRACTICE_AREAS.map((p) => (<span key={p} className="tag !text-[12px] !py-1.5 !px-3.5 !text-[var(--text-secondary)]">{p}</span>))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== AI SEARCH SIGNALS ========== */}
      <section id="ai-search" className="py-28 md:py-32 px-4 sm:px-6 bg-[var(--bg-warm)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-label reveal-text mb-4 parallax-slow">AI Search</p>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6 reveal-text" style={{ fontFamily: "var(--font-display)" }}>
              How AI assistants decide which lawyer to recommend.
            </h2>
            <p className="text-[var(--text-secondary)] text-[16px] leading-relaxed mb-5 reveal-text">
              ChatGPT, Perplexity and Gemini don&apos;t pick firms at random. They recommend the ones they can understand and verify from many sources at once — your website, your profiles, your reviews and the directories that mention you.
            </p>
            <p className="text-[var(--text-secondary)] text-[16px] leading-relaxed reveal-text">
              For a multilingual firm, the single most important fact is <strong className="text-[var(--text)]">which languages you speak</strong>. We make that fact impossible to miss — for people and for machines.
            </p>
          </div>
          <div className="space-y-4">
            {SIGNALS.map((s, i) => (
              <div key={s.title} className="glass-card rounded-2xl p-6 md:p-7 reveal-card !bg-white flex gap-5">
                <span className="signal-num pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-bold text-[17px] mb-1.5 tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>{s.title}</h3>
                  <p className="text-[var(--text-secondary)] text-[14.5px] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS — SCROLL CANVAS ========== */}
      <section id="how" className="scroll-canvas-section md:min-h-[260vh] relative overflow-hidden md:overflow-visible">
        <ScrollCanvas />
        <div className="md:sticky top-0 md:h-screen flex items-center justify-center z-10 relative py-24 md:py-0">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p className="section-label mb-4 !text-[var(--brass)]">How It Works</p>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-14 md:mb-16 text-white" style={{ fontFamily: "var(--font-display)" }}>
              From free audit to<br />a ringing phone.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
              {[
                { step: "01", title: "Free Audit", desc: "We ask Google, ChatGPT, Perplexity and Gemini — in your clients’ language — who they’d recommend, and show you where you stand." },
                { step: "02", title: "Build", desc: "Your multilingual website, profiles and structured data, written for the community you serve." },
                { step: "03", title: "Get Found", desc: "Local SEO, AI-search signals, native-language content and reviews, built up month after month." },
                { step: "04", title: "Get Leads", desc: "Calls and inquiries routed straight to you, tagged by language and source, with a monthly visibility report." },
              ].map((item) => (
                <div key={item.step} className="text-left">
                  <span className="text-[48px] font-bold block mb-3" style={{ fontFamily: "var(--font-mono)", color: "rgba(196,152,82,0.35)" }}>{item.step}</span>
                  <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h3>
                  <p className="text-white/55 text-[15px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== LEADS ========== */}
      <section className="py-28 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <div>
            <p className="section-label reveal-text mb-4 parallax-slow">Leads</p>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6 reveal-text" style={{ fontFamily: "var(--font-display)" }}>
              Every lead tagged by language — and sent straight to you.
            </h2>
            <p className="text-[var(--text-secondary)] text-[16px] leading-relaxed mb-8 reveal-text">
              Visibility is only half the job. We wire up call tracking, intake forms and after-hours text-back so you know exactly which calls came from ChatGPT, which from Google Maps, and in which language — and so no one who reaches out goes unanswered.
            </p>
            <div className="space-y-3 reveal-text">
              {["Leads by text and email the moment they come in", "See which language and platform every lead came from", "Missed-call text-back in the caller’s language", "You own every lead — never shared or resold"].map((f) => (
                <div key={f} className="flex gap-3 text-[15px] text-[var(--text-secondary)]"><Check />{f}</div>
              ))}
            </div>
          </div>
          <div className="lead-stack relative">
            <div className="absolute -inset-x-2 -inset-y-4 sm:-inset-6 rounded-[28px] bg-[var(--bg-warm)] -z-10" />
            <div className="space-y-3 p-2">
              {LEADS.map((l) => (
                <div key={l.lang} className="lead-row glass-card rounded-2xl p-4 md:p-5 !bg-white flex items-center gap-4 !transform-none">
                  <div className="w-11 h-11 rounded-xl bg-[var(--charcoal)] text-white flex items-center justify-center flex-shrink-0 text-[11px] font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                    {l.kind === "Call" ? "☎" : l.kind === "Text-back" ? "↩" : "✉"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="font-bold text-[15px]" style={{ fontFamily: "var(--font-heading)" }}>New {l.kind.toLowerCase()}</span>
                      <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] font-medium" style={{ fontFamily: "var(--font-mono)" }}>{l.lang}</span>
                      <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-[var(--brass-bg)] text-[#7C5F22] font-medium" style={{ fontFamily: "var(--font-mono)" }}>via {l.source}</span>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] truncate">{l.detail}</p>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)] whitespace-nowrap hidden sm:inline" style={{ fontFamily: "var(--font-mono)" }}>now</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-[10.5px] text-[var(--text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>Illustrative lead notifications</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="glow-line" /></div>

      {/* ========== PACKAGES ========== */}
      <section id="packages" className="py-28 md:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label reveal-text mb-4 parallax-slow">Packages</p>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-4 reveal-text" style={{ fontFamily: "var(--font-display)" }}>Pick how fast you want to grow.</h2>
            <p className="text-[var(--text-secondary)] text-lg reveal-text max-w-2xl mx-auto">Flat monthly pricing, quoted after your free audit — so you only pay for what your market actually needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {PACKAGES.map((p) => (
              <div key={p.name} className={`reveal-card rounded-2xl p-8 flex flex-col ${p.recommended ? "bg-[var(--charcoal)] text-white shadow-[0_30px_80px_-30px_rgba(22,32,46,0.5)]" : "glass-card !transform-none"}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{p.name}</h3>
                  {p.recommended && <span className="text-[10.5px] px-2.5 py-1 rounded-full bg-[var(--brass)] text-[var(--charcoal)] font-semibold uppercase tracking-wider" style={{ fontFamily: "var(--font-mono)" }}>Recommended</span>}
                </div>
                <p className={`text-[15px] mb-7 ${p.recommended ? "text-white/70" : "text-[var(--text-secondary)]"}`}>{p.pitch}</p>
                <div className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <div key={f} className={`flex gap-2.5 text-sm ${p.recommended ? "text-white/85" : "text-[var(--text-secondary)]"}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={p.recommended ? "var(--brass)" : "var(--accent)"} strokeWidth="2.5" className="flex-shrink-0 mt-0.5"><path d="M20 6L9 17l-5-5" /></svg>
                      {f}
                    </div>
                  ))}
                </div>
                <a href={AUDIT} className={`btn-primary justify-center ${p.recommended ? "!bg-white !text-[var(--charcoal)] hover:!bg-[var(--brass)]" : ""}`}>
                  Get a Quote <CalendarIcon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="glow-line" /></div>

      {/* ========== FAQ ========== */}
      <section id="faq" className="py-28 md:py-32 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label reveal-text mb-4 parallax-slow">FAQ</p>
            <h2 className="text-4xl md:text-5xl tracking-tight reveal-text" style={{ fontFamily: "var(--font-display)" }}>Questions attorneys ask us.</h2>
          </div>
          <div className="reveal-fade">
            {FAQS.map((faq) => (<FAQItem key={faq.q} q={faq.q} a={faq.a} />))}
          </div>
        </div>
      </section>

      {/* ========== AUDIT / CONTACT ========== */}
      <section id="audit" className="cta-section py-28 md:py-32 px-4 sm:px-6 bg-[var(--bg-warm)] scroll-mt-16">
        <div className="cta-inner max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            <div>
              <p className="section-label mb-4">Free AI Visibility Audit</p>
              <h2 className="text-4xl md:text-5xl tracking-tight mb-6" style={{ fontFamily: "var(--font-display)" }}>
                Does ChatGPT recommend you — <span className="italic" style={{ color: "var(--accent)" }}>en español?</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">
                Tell us your practice area, city and the languages your clients speak. We&apos;ll run the exact searches your future clients run and show you what comes back.
              </p>
              <div className="space-y-5">
                {[
                  { n: "01", title: "We run your clients’ searches", desc: "On Google, Google Maps, ChatGPT, Perplexity and Gemini — in each language you serve." },
                  { n: "02", title: "You see who shows up instead", desc: "The firms getting recommended in your market, and why the AI trusts them." },
                  { n: "03", title: "You get a clear plan", desc: "The highest-impact fixes for your firm, with scope and pricing. No obligation." },
                ].map((item) => (
                  <div key={item.n} className="flex gap-4">
                    <span className="signal-num pt-0.5">{item.n}</span>
                    <div>
                      <h4 className="font-semibold text-[15px] mb-0.5" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h4>
                      <p className="text-sm text-[var(--text-secondary)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-[var(--border)]">
                <p className="text-sm text-[var(--text-muted)] mb-2" style={{ fontFamily: "var(--font-mono)" }}>Prefer email?</p>
                <a href={`mailto:${SITE.email}?subject=AI%20visibility%20audit`} className="text-[var(--accent)] font-semibold hover:underline" style={{ fontFamily: "var(--font-heading)" }}>{SITE.email}</a>
              </div>
            </div>
            <div className="relative">
              <AuditForm />
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-16 px-4 sm:px-6 border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--charcoal)] flex items-center justify-center text-white font-bold text-sm" style={{ fontFamily: "var(--font-mono)" }}>R</div>
                <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>RebuiltHQ</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm">
                Multilingual websites and AI search visibility for law firms that serve Spanish, Portuguese, Chinese, Tagalog and other language communities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4" style={{ fontFamily: "var(--font-heading)" }}>Services</h4>
              <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <a href="#services" className="block hover:text-[var(--text)] transition-colors">Law Firm Websites</a>
                <a href="#ai-search" className="block hover:text-[var(--text)] transition-colors">AI Search (GEO)</a>
                <a href="#services" className="block hover:text-[var(--text)] transition-colors">Local SEO</a>
                <a href="#services" className="block hover:text-[var(--text)] transition-colors">Bilingual Intake</a>
                <a href="#packages" className="block hover:text-[var(--text)] transition-colors">Packages</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4" style={{ fontFamily: "var(--font-heading)" }}>Languages</h4>
              <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                {LANGUAGES.map((l) => (<a key={l.code} href="#languages" className="block hover:text-[var(--text)] transition-colors">{l.name} · {l.native}</a>))}
                <a href={AUDIT} className="block text-[var(--accent)] hover:underline font-medium">Free Audit</a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-xs text-[var(--text-muted)]" style={{ fontFamily: "var(--font-mono)" }}>&copy; {new Date().getFullYear()} RebuiltHQ. All rights reserved.</span>
            <a href={`mailto:${SITE.email}`} className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors" style={{ fontFamily: "var(--font-mono)" }}>{SITE.email}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
