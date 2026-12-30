// Sample law firm websites, drawn in HTML like a screenshot.
// Everything inside .mock-root is sized in em, and .mock-root's font size follows the
// container width (container query units), so the sample scales as one picture and
// never reflows, wraps or clips at any screen size.

import Skyline from "./Skyline";

const INK = "#161616";
const GOLD = "#CBA463";
const GOLD_TEXT = "#8C6A2E";

export const VARIANTS = [
  {
    practice: "Personal injury",
    place: "Personal injury lawyers in Dallas",
    headline: ["Hurt in an accident?", "Talk to a lawyer today."],
    body: "Free case review. We answer every call, day or night.",
    cta: "Free case review",
    areas: ["Car accidents", "Truck accidents", "Injuries at work"],
    dark: true,
  },
  {
    practice: "Estate planning",
    place: "Estate planning in Austin",
    headline: ["Protect what you've built.", "Plan with confidence."],
    body: "Wills, trusts and probate, explained in plain language.",
    cta: "Book a consultation",
    areas: ["Wills and trusts", "Probate", "Powers of attorney"],
    dark: false,
  },
  {
    practice: "Criminal defense",
    place: "Criminal defense in Atlanta",
    headline: ["Charged with a crime?", "Call us now."],
    body: "Confidential consultations, available day and night.",
    cta: "Speak with an attorney",
    areas: ["DUI and DWI", "Drug charges", "Assault"],
    dark: true,
  },
  {
    practice: "Family law",
    place: "Family law in Phoenix",
    headline: ["Steady guidance", "through hard changes."],
    body: "Divorce, custody and support, handled with care.",
    cta: "Book a consultation",
    areas: ["Divorce", "Child custody", "Support"],
    dark: false,
  },
];

function Lock() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="1" /><path d="M8 11V7a4 4 0 018 0v4" />
    </svg>
  );
}

export function BrowserBar({ url }: { url: string }) {
  return (
    <div className="browser-bar" aria-hidden="true">
      <span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" />
      <span className="browser-url"><Lock />{url}</span>
    </div>
  );
}

export default function SiteMock({ variant = 0 }: { variant?: number }) {
  const v = VARIANTS[variant % VARIANTS.length];
  const heroBg = v.dark ? INK : "#F3F3F1";
  const heroText = v.dark ? "#FFFFFF" : INK;
  const sub = v.dark ? "rgba(255,255,255,0.68)" : "#555555";

  return (
    <div className="browser" role="img" aria-label={`Sample ${v.practice.toLowerCase()} law firm website designed by Rebuilth`}>
      <BrowserBar url="yourfirm.com" />
      <div className="mock-scale">
        <div className="mock-root bg-white text-left select-none" aria-hidden="true">
          {/* header */}
          <div className="flex items-center justify-between" style={{ padding: "1.5em 3em", borderBottom: "1px solid #ECECEC" }}>
            <span className="flex items-center whitespace-nowrap" style={{ gap: "0.8em" }}>
              <span className="flex items-center justify-center" style={{ width: "2.6em", height: "2.6em", background: INK, color: GOLD, fontFamily: "var(--font-serif)", fontSize: "1.1em", borderRadius: 2 }}>YF</span>
              <span style={{ fontFamily: "var(--font-serif)", color: INK, fontSize: "1.7em" }}>Your Firm, PLLC</span>
            </span>
            <span className="flex items-center whitespace-nowrap" style={{ gap: "1.9em", fontSize: "1.12em", color: "#666" }}>
              <span>Practice areas</span><span>Attorneys</span>
              <span style={{ color: GOLD_TEXT, fontWeight: 600 }}>(555) 010 2400</span>
              <span style={{ background: INK, color: "#fff", padding: "0.75em 1.2em", borderRadius: 2, fontWeight: 600 }}>Free consultation</span>
            </span>
          </div>

          {/* hero: copy + image */}
          <div className="grid" style={{ gridTemplateColumns: "1.15fr 1fr", background: heroBg }}>
            <div style={{ padding: "4.6em 3em 4.4em" }}>
              <p style={{ color: v.dark ? GOLD : GOLD_TEXT, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.45em", marginBottom: "0.9em" }}>{v.place}</p>
              <p style={{ fontFamily: "var(--font-display)", color: heroText, fontSize: "4.1em", lineHeight: 1.05, letterSpacing: "-0.015em", marginBottom: "0.45em" }}>
                {v.headline[0]}<br />{v.headline[1]}
              </p>
              <p style={{ color: sub, fontSize: "1.5em", lineHeight: 1.5, marginBottom: "1.8em", maxWidth: "24em" }}>{v.body}</p>
              <span className="flex items-center whitespace-nowrap" style={{ gap: "1em" }}>
                <span style={{ background: v.dark ? GOLD : INK, color: v.dark ? INK : "#fff", fontWeight: 600, fontSize: "1.3em", padding: "0.95em 1.5em", borderRadius: 2 }}>{v.cta}</span>
                <span style={{ color: heroText, fontWeight: 600, fontSize: "1.3em", padding: "0.95em 1.3em", border: `1px solid ${v.dark ? "rgba(255,255,255,0.3)" : "#CCC"}`, borderRadius: 2 }}>Call 24/7</span>
              </span>
              <span className="flex items-center whitespace-nowrap" style={{ gap: "1.8em", marginTop: "2.4em", fontSize: "1.15em", color: sub }}>
                <span><span style={{ color: GOLD, letterSpacing: "0.1em" }}>★★★★★</span> Client reviews</span>
                <span>Free consultation</span>
              </span>
            </div>
            <div className="relative overflow-hidden" style={{ minHeight: "30em" }}>
              <Skyline id={`sky-${variant}`} />
              <span className="absolute flex items-center" style={{ left: "2.2em", bottom: "2.2em", gap: "1em", background: "#fff", padding: "1.1em 1.4em", borderRadius: 4, boxShadow: "0 1.4em 2.8em -1.2em rgba(0,0,0,0.55)" }}>
                <span className="flex items-center justify-center" style={{ width: "2.6em", height: "2.6em", borderRadius: "50%", background: INK, color: GOLD, fontSize: "1.1em" }}>★</span>
                <span>
                  <span className="block" style={{ fontSize: "1.3em", color: INK, fontWeight: 600 }}>Trusted by local families</span>
                  <span className="block" style={{ fontSize: "1.1em", color: "#777" }}>Reviews on Google</span>
                </span>
              </span>
            </div>
          </div>

          {/* practice areas */}
          <div className="grid grid-cols-3" style={{ gap: "2.4em", padding: "2.6em 3em 3em" }}>
            {v.areas.map((t) => (
              <div key={t} style={{ borderTop: `2px solid ${GOLD}`, paddingTop: "1.1em" }}>
                <p style={{ fontFamily: "var(--font-serif)", color: INK, fontSize: "1.65em" }}>{t}</p>
                <p style={{ color: GOLD_TEXT, fontSize: "1.18em", marginTop: "0.4em" }}>Learn more ›</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// The same sample site as it looks on a phone, for small screens.
// 1em = 1/24 of the screen width, so it scales as one picture.
export function PhoneSiteMock({ variant = 0 }: { variant?: number }) {
  const v = VARIANTS[variant % VARIANTS.length];
  const heroBg = v.dark ? INK : "#F3F3F1";
  const heroText = v.dark ? "#FFFFFF" : INK;
  const sub = v.dark ? "rgba(255,255,255,0.7)" : "#555555";

  return (
    <div className="phone" role="img" aria-label={`Sample ${v.practice.toLowerCase()} law firm website on a phone, designed by Rebuilth`}>
      <div className="phone-screen mock-scale" style={{ aspectRatio: "9 / 18.6" }}>
        <span className="phone-notch" aria-hidden="true" />
        <div className="mock-root-phone h-full bg-white text-left select-none overflow-hidden" aria-hidden="true">
          {/* status bar */}
          <div className="flex items-center justify-between" style={{ padding: "0.85em 1.7em 0.4em", fontSize: "0.95em", fontWeight: 600, color: heroText, background: heroBg }}>
            <span>9:41</span>
            <span className="flex items-center" style={{ gap: "0.35em" }}>
              <span style={{ width: "1.1em", height: "0.65em", borderRadius: 2, background: heroText, opacity: 0.85 }} />
              <span style={{ width: "1.7em", height: "0.8em", borderRadius: 3, border: `1.5px solid ${heroText}`, opacity: 0.85 }} />
            </span>
          </div>
          {/* header */}
          <div className="flex items-center justify-between" style={{ padding: "0.9em 1.4em", background: heroBg, borderBottom: `1px solid ${v.dark ? "rgba(255,255,255,0.1)" : "#E4E4E2"}` }}>
            <span className="flex items-center whitespace-nowrap" style={{ gap: "0.6em" }}>
              <span className="flex items-center justify-center" style={{ width: "2.1em", height: "2.1em", background: v.dark ? "#FFFFFF" : INK, color: v.dark ? INK : GOLD, fontFamily: "var(--font-serif)", fontSize: "0.95em", borderRadius: 2 }}>YF</span>
              <span style={{ fontFamily: "var(--font-serif)", color: heroText, fontSize: "1.35em" }}>Your Firm</span>
            </span>
            <span className="flex flex-col" style={{ gap: "0.3em" }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: "1.5em", height: 2, background: heroText }} />)}
            </span>
          </div>
          {/* hero */}
          <div style={{ background: heroBg, padding: "1.8em 1.4em 2em" }}>
            <p style={{ color: v.dark ? GOLD : GOLD_TEXT, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.1em", marginBottom: "0.7em" }}>{v.place}</p>
            <p style={{ fontFamily: "var(--font-display)", color: heroText, fontSize: "2.55em", lineHeight: 1.04, letterSpacing: "-0.015em", marginBottom: "0.5em" }}>
              {v.headline[0]} {v.headline[1]}
            </p>
            <p style={{ color: sub, fontSize: "1.1em", lineHeight: 1.45, marginBottom: "1.3em" }}>{v.body}</p>
            <span className="block text-center" style={{ background: v.dark ? GOLD : INK, color: v.dark ? INK : "#fff", fontWeight: 600, fontSize: "1.1em", padding: "0.85em", borderRadius: 3, marginBottom: "0.6em" }}>{v.cta}</span>
            <span className="block text-center" style={{ color: heroText, fontWeight: 600, fontSize: "1.1em", padding: "0.8em", border: `1px solid ${v.dark ? "rgba(255,255,255,0.3)" : "#CCC"}`, borderRadius: 3 }}>Call (555) 010 2400</span>
            <span className="flex items-center whitespace-nowrap" style={{ gap: "0.5em", marginTop: "1.2em", fontSize: "0.95em", color: sub }}>
              <span style={{ color: GOLD, letterSpacing: "0.1em" }}>★★★★★</span> Trusted by local families
            </span>
          </div>
          {/* image */}
          <div className="relative overflow-hidden" style={{ height: "12em" }}>
            <Skyline id={`psky-${variant}`} />
          </div>
          {/* practice areas */}
          <div style={{ padding: "0.6em 1.4em" }}>
            {v.areas.map((t) => (
              <div key={t} className="flex items-center justify-between" style={{ padding: "0.85em 0", borderBottom: "1px solid #ECECEC" }}>
                <span style={{ fontFamily: "var(--font-serif)", color: INK, fontSize: "1.3em" }}>{t}</span>
                <span style={{ color: GOLD_TEXT, fontSize: "1.3em" }}>›</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OldSiteMock() {
  return (
    <div className="browser h-full flex flex-col" role="img" aria-label="An outdated law office website">
      <BrowserBar url="lawoffice.example.net/index.html" />
      <div className="mock-scale flex-1 old-site">
        <div className="mock-root h-full text-center overflow-hidden" style={{ padding: "3.2em 3em" }} aria-hidden="true">
          <p style={{ color: "#800000", fontSize: "3.4em", fontWeight: 700, letterSpacing: 1 }}>LAW OFFICE</p>
          <p style={{ fontSize: "1.7em", marginBottom: "0.8em" }}><i>Welcome to our Web Site!!</i></p>
          <p style={{ fontSize: "1.5em", marginBottom: "1.4em" }}>
            <span className="lnk">Home</span> | <span className="lnk">About Us</span> | <span className="lnk">Services</span> | <span className="lnk">Contact Us</span>
          </p>
          <div style={{ border: "2px dashed #999", width: "56%", margin: "0 auto 1.6em", padding: "3.4em 0", fontSize: "1.35em", color: "#666", background: "#F4F2E8" }}>
            [ image not found ]
          </div>
          <p style={{ fontSize: "1.6em", maxWidth: "26em", margin: "0 auto 1em", lineHeight: 1.35 }}>
            We handle all types of cases. Please call the office during business hours for more information.
          </p>
          <p style={{ fontSize: "1.4em", marginBottom: "1.2em" }}><span className="lnk">Click here</span> to email us</p>
          <span style={{ display: "inline-block", background: "#000", color: "#3CFF3C", fontFamily: "Courier New, monospace", fontSize: "1.35em", padding: "0.2em 0.5em", letterSpacing: 2 }}>004127</span>
          <p style={{ fontSize: "1.15em", color: "#555", marginTop: "1em" }}>Best viewed at 800 x 600. Last updated 03/14/2011.</p>
        </div>
      </div>
    </div>
  );
}
