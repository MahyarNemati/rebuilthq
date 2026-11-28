import Link from "next/link";
import HeroShowcase from "@/components/HeroShowcase";
import HeroStart from "@/components/HeroStart";
import BeforeAfter from "@/components/BeforeAfter";
import PresenceVisual from "@/components/PresenceVisual";
import SiteAudit from "@/components/SiteAudit";
import ConsultForm from "@/components/ConsultForm";
import ScrollFX from "@/components/ScrollFX";
import { FAQS, LANGUAGES, PRACTICE_AREAS, SITE } from "@/lib/site";

// House style: no dashes or hyphens in visible copy.

const CONSULT = "#consult";

const SIGNS = [
  "You have no website, only a directory listing or a social media page.",
  "Your site was built years ago and is hard to use on a phone.",
  "It doesn't clearly say what you do or where you practice.",
  "There's no easy way for a client to reach you after hours.",
  "You don't appear on Google Maps, or when someone asks ChatGPT for a lawyer.",
];

const ICONS: Record<string, JSX.Element> = {
  site: <><rect x="3" y="4" width="18" height="13" rx="1.5" /><path d="M3 8h18M8 21h8M12 17v4" /></>,
  pen: <><path d="M4 20l4.5-1 10-10a2.1 2.1 0 00-3-3l-10 10L4 20z" /><path d="M14 7l3 3" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  book: <><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4z" /><path d="M5 17a3 3 0 013-3h11" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.8-4.8" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
};

const INCLUDED = [
  { icon: "site", title: "A professional website", body: "A custom design for your firm with pages for each practice area, attorney profiles and contact forms. Fast, secure and easy to read on any phone." },
  { icon: "pen", title: "Writing done for you", body: "We talk with you for about an hour and write every page in plain language your clients understand. You review and approve." },
  { icon: "globe", title: "Domain and hosting", body: "We register or connect your domain, host the site and keep it secure and up to date." },
  { icon: "pin", title: "Google Business Profile", body: "Set up and completed so you appear on Google Maps with your hours, services and reviews." },
  { icon: "book", title: "Legal directory listings", body: "Consistent listings on Avvo, Justia, Bing Places, Apple Maps and Yelp, so every source agrees about your firm." },
  { icon: "search", title: "Ready for AI search", body: "Organized so ChatGPT, Perplexity, Gemini and Google AI Overviews can understand who you are and what you do." },
  { icon: "phone", title: "Inquiries sent straight to you", body: "Calls, forms and messages reach your phone and email right away, so no potential client is left waiting." },
  { icon: "shield", title: "Ongoing care", body: "Updates, security and edits whenever your practice changes, handled for you." },
];

const PROCESS = [
  { n: "I", title: "Free consultation", body: "A short call about your practice and your goals. If you have a website now, we review it together." },
  { n: "II", title: "Interview and writing", body: "We talk with you for about an hour, then write every page. You don't write a thing." },
  { n: "III", title: "Design and review", body: "We design the site and share a working draft. You request changes and approve every page." },
  { n: "IV", title: "Launch", body: "We launch on your domain and set up your Google profile, directory listings and AI search details." },
  { n: "V", title: "Ongoing care", body: "Hosting, security and updates, handled for you month after month." },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-baseline gap-1.5 sm:gap-2 whitespace-nowrap">
      <span className={`text-[24px] sm:text-[28px] leading-none tracking-[-0.02em] ${light ? "text-white" : "text-[var(--ink)]"}`} style={{ fontFamily: "var(--font-display)" }}>Rebuilth</span>
      <span className={`kicker !text-[14px] sm:!text-[16px] ${light ? "text-[var(--brass-light)]" : "text-[var(--brass)]"}`}>for Lawyers</span>
    </span>
  );
}

function Icon({ name }: { name: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const Dot = () => <span className="mt-[13px] w-[7px] h-[7px] rounded-full bg-[var(--brass-light)] flex-shrink-0" aria-hidden="true" />;

export default function Home() {
  return (
    <>
      {/* ========== HEADER ========== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[var(--rule)]">
        <div className="wrap h-[76px] flex items-center justify-between gap-6">
          <Link href="/" aria-label="Rebuilth for Lawyers, home"><Wordmark /></Link>
          <nav className="hidden lg:flex items-center gap-9 text-[17px] text-[var(--slate)]" aria-label="Main">
            <a href="#included" className="hover:text-[var(--ink)] transition-colors">What&apos;s included</a>
            <a href="#process" className="hover:text-[var(--ink)] transition-colors">Process</a>
            <a href="#faq" className="hover:text-[var(--ink)] transition-colors">FAQ</a>
            <a href="#audit" className="hover:text-[var(--ink)] transition-colors">Free website audit</a>
          </nav>
          <a href={CONSULT} className="btn btn-brand !py-3 !px-4 sm:!px-5 !text-[15px] sm:!text-[16px] whitespace-nowrap"><span className="sm:hidden">Get started</span><span className="hidden sm:inline">Free consultation</span></a>
        </div>
      </header>

      <main>
        {/* ========== HERO ========== */}
        <section data-hero-section className="relative bg-[var(--brand)] text-white overflow-hidden">
          <div className="wrap pt-16 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 xl:grid-cols-[0.92fr_1.08fr] gap-16 xl:gap-14 items-center">
            <div className="min-w-0 max-w-3xl">
              <p data-hero className="kicker text-[var(--brass-light)] mb-6">Websites for lawyers, done for you</p>
              <h1 data-hero className="display text-[clamp(2.9rem,6vw,4.9rem)] xl:text-[clamp(3.6rem,4.4vw,4.6rem)] 3xl:text-[5.8rem] mb-8">
                A proper website for your law firm. Built and set up for you.
              </h1>
              <p data-hero className="text-[20px] md:text-[21px] leading-[1.6] text-white/75 measure mb-10">
                Clients look you up before they call. We write, design and launch a professional website for your firm, then set up your Google profile, legal directories and AI search presence so new clients can find you.
              </p>
              <div data-hero><HeroStart /></div>
              <p data-hero className="text-[17px] text-white/60">
                Already have a website? <a href="#audit" className="text-white underline decoration-[var(--brass-light)] underline-offset-[6px] decoration-2">Check how it scores</a>
              </p>
            </div>
            <div className="hero-stage min-w-0 w-full max-w-3xl xl:max-w-none mx-auto">
              <div data-hero-mock className="hero-tilt">
                <HeroShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* ========== SIGNS ========== */}
        <section className="py-28 md:py-36">
          <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">
            <div data-reveal className="lg:sticky lg:top-32">
              <h2 className="h2 mb-7">Does this sound like your firm?</h2>
              <p className="lede measure">
                Most people look a lawyer up online before they ever pick up the phone. If what they find is thin, dated or missing, they call the next firm on the list.
              </p>
            </div>
            <div>
              <ul data-stagger>
                {SIGNS.map((s) => (
                  <li key={s} className="flex gap-5 py-6 border-b border-[var(--rule)] first:border-t">
                    <Dot />
                    <span className="text-[21px] text-[var(--ink)] leading-snug">{s}</span>
                  </li>
                ))}
              </ul>
              <p data-reveal className="mt-8 kicker !text-[22px] text-[var(--ink)]">If even one of these is true, we can help.</p>
            </div>
          </div>
        </section>

        {/* ========== BEFORE / AFTER (pinned scroll) ========== */}
        <BeforeAfter />

        {/* ========== EVERY PRACTICE (scroll highlight) ========== */}
        <section className="py-28 md:py-40">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[0.6fr_1.4fr] gap-12 lg:gap-20 items-start">
            <div data-reveal className="lg:sticky lg:top-40">
              <h2 className="h2 mb-6">Built for every practice.</h2>
              <p className="body-lg measure">Solo attorneys and growing firms alike. Each site is written for the clients your practice serves, in the words they actually search for.</p>
            </div>
            <ul aria-label="Practice areas we build websites for">
              {PRACTICE_AREAS.map((p) => (
                <li key={p} className="practice-line">{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ========== FOUND EVERYWHERE ========== */}
        <section className="py-28 md:py-36 bg-[var(--stone)] overflow-hidden">
          <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div data-reveal>
              <h2 className="h2 mb-7">Found on Google, Maps and AI assistants.</h2>
              <p className="lede measure mb-9">A website is only the start. We connect it to everywhere people look for a lawyer today, so every search leads back to you.</p>
              <ul className="space-y-4">
                {["Google Business Profile, set up and completed", "Legal directories that match your website", "Clear details AI assistants can read and trust"].map((t) => (
                  <li key={t} className="flex gap-4 text-[20px] text-[var(--ink)]"><Dot />{t}</li>
                ))}
              </ul>
            </div>
            <PresenceVisual />
          </div>
        </section>

        {/* ========== WHAT'S INCLUDED ========== */}
        <section id="included" className="py-28 md:py-36 scroll-mt-20">
          <div className="wrap">
            <div data-reveal className="max-w-3xl mb-16">
              <h2 className="h2 mb-6">Everything your firm needs online, in one plan.</h2>
              <p className="lede measure">You practice law. We handle the website, the listings and every technical detail. One plan, one fixed price, quoted after your free consultation.</p>
            </div>
            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-20">
              {INCLUDED.map((item) => (
                <div key={item.title} className="flex gap-6 py-8 border-t border-[var(--rule)]">
                  <Icon name={item.icon} />
                  <div>
                    <h3 className="h3 mb-2">{item.title}</h3>
                    <p className="body-lg measure">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== LANGUAGES (sideways scroll) ========== */}
        <section className="py-28 md:py-32 bg-[var(--brand)] text-white overflow-hidden">
          <div className="wrap mb-14 md:mb-16">
            <div data-reveal className="max-w-3xl">
              <h2 className="h2 !text-white mb-6">Serve clients in their own language.</h2>
              <p className="text-[21px] leading-relaxed text-white/70 measure">If your firm works with clients in Spanish, Portuguese, Chinese, Tagalog or another language, we build full pages in that language, written or reviewed by native speakers.</p>
            </div>
          </div>
          <div className="space-y-4" aria-hidden="true">
            <div data-marquee="left" className="flex gap-16 pl-8 w-max">
              {[...LANGUAGES, ...LANGUAGES].map((l, i) => (<span key={i} className="lang-word text-white" lang={l.code}>{l.native}</span>))}
            </div>
            <div data-marquee="right" className="flex gap-16 pl-8 w-max">
              {[...LANGUAGES.slice(4), ...LANGUAGES, ...LANGUAGES.slice(0, 4)].map((l, i) => (<span key={i} className="lang-word text-[var(--brass-light)]/80" lang={l.code}>{l.native}</span>))}
            </div>
          </div>
        </section>

        {/* ========== PROCESS ========== */}
        <section id="process" className="py-28 md:py-36 scroll-mt-20">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-24 items-start">
            <div data-reveal className="lg:sticky lg:top-36">
              <h2 className="h2 mb-6">From first call to launch.</h2>
              <p className="lede measure mb-9">About an hour of your time, a review of the draft, and a website you&apos;re proud to send clients to.</p>
              <a href={CONSULT} className="text-link text-[19px]">Start with a free consultation</a>
            </div>
            <ol data-timeline className="relative">
              <span className="timeline-track" aria-hidden="true" />
              <span className="timeline-fill" aria-hidden="true" />
              {PROCESS.map((p) => (
                <li key={p.n} className="timeline-step relative flex gap-7 pb-14 last:pb-0">
                  <span className="timeline-num relative z-10 flex-shrink-0">{p.n}</span>
                  <div className="pt-2">
                    <h3 className="h3 mb-2">{p.title}</h3>
                    <p className="body-lg measure">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section id="faq" className="py-28 md:py-36 bg-[var(--stone)] scroll-mt-20">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24 items-start">
            <div data-reveal className="lg:sticky lg:top-36">
              <h2 className="h2 mb-6">Questions lawyers ask us.</h2>
              <p className="lede">Something else on your mind? Email <a href={`mailto:${SITE.email}`} className="text-link !font-normal">{SITE.email}</a></p>
            </div>
            <div>
              {FAQS.map((f) => (
                <details key={f.q} className="faq border-b border-[var(--rule)] first:border-t">
                  <summary className="flex items-start justify-between gap-6 py-7">
                    <span className="text-[23px] leading-snug text-[var(--ink)]" style={{ fontFamily: "var(--font-serif)" }}>{f.q}</span>
                    <span className="faq-icon text-[30px] leading-none text-[var(--brass)] mt-0.5" aria-hidden="true">+</span>
                  </summary>
                  <p className="pb-8 -mt-2 body-lg measure">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ========== WEBSITE AUDIT ========== */}
        <section id="audit" className="py-28 md:py-36 bg-[var(--brand)] text-white scroll-mt-20">
          <div className="wrap">
            <div data-reveal className="max-w-3xl mb-12">
              <h2 className="h2 !text-white mb-6">Audit your current website.</h2>
              <p className="text-[21px] leading-relaxed text-white/70 measure">
                Enter your website address. We&apos;ll check the 13 things that matter most for a law firm website, from phone use to AI search, and show you where you stand in seconds.
              </p>
            </div>
            <SiteAudit />
          </div>
        </section>

        {/* ========== CONSULTATION ========== */}
        <section id="consult" className="py-28 md:py-36 bg-[var(--stone)] scroll-mt-20">
          <div className="wrap grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-24 items-start">
            <div data-reveal>
              <h2 className="h2 mb-7">Request a free consultation.</h2>
              <p className="lede measure mb-10">Tell us a little about your practice. We&apos;ll recommend exactly what to build and give you a fixed quote, with no obligation.</p>
              <ul className="space-y-4 mb-12">
                {["Your domain, website and every inquiry belong to you.", "Written with attorney advertising rules in mind.", "Nothing goes live without your approval."].map((t) => (
                  <li key={t} className="flex gap-4 text-[19px] text-[var(--ink)]"><Dot />{t}</li>
                ))}
              </ul>
              <p className="text-[17px] text-[var(--slate)]">Prefer email? <a href={`mailto:${SITE.email}?subject=Website%20consultation`} className="text-link !font-normal">{SITE.email}</a></p>
            </div>
            <div data-reveal className="relative shadow-[0_40px_90px_-50px_rgba(0,0,0,0.45)]">
              <ConsultForm />
            </div>
          </div>
        </section>
      </main>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[var(--brand-deep)] text-white/70 pt-20 pb-12">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-12 pb-14 border-b border-white/10">
            <div>
              <Wordmark light />
              <p className="mt-5 text-[17px] leading-relaxed max-w-sm">Professional websites for lawyers in every practice area, written, built and set up for you.</p>
            </div>
            <div className="text-[17px] space-y-3">
              <a href="#included" className="block hover:text-white transition-colors">What&apos;s included</a>
              <a href="#process" className="block hover:text-white transition-colors">Process</a>
              <a href="#faq" className="block hover:text-white transition-colors">FAQ</a>
              <a href="#audit" className="block hover:text-white transition-colors">Free website audit</a>
            </div>
            <div className="text-[17px] space-y-3">
              <a href={CONSULT} className="block text-[var(--brass-light)] hover:text-white transition-colors">Free consultation</a>
              <a href={`mailto:${SITE.email}`} className="block hover:text-white transition-colors">{SITE.email}</a>
            </div>
          </div>
          <div className="pt-9 flex flex-col md:flex-row justify-between gap-4 text-[15px] text-white/45">
            <span>&copy; {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</span>
            <span className="max-w-xl md:text-right">Rebuilth is a web design and marketing company, not a law firm, and does not provide legal advice.</span>
          </div>
        </div>
      </footer>

      <ScrollFX />
    </>
  );
}
