// Illustration: the same firm, found on Google Maps, in an AI assistant and in a legal directory.
// Each layer drifts at its own speed on scroll (see ScrollFX [data-parallax]).

function Stars() {
  return <span className="text-[var(--brass-light)] tracking-[1px] text-[13px]" aria-hidden="true">★★★★★</span>;
}

export default function PresenceVisual() {
  return (
    <div className="relative h-[650px] sm:h-[600px]" role="img" aria-label="Your firm shown on Google Maps, in an AI assistant answer and on a legal directory profile">
      {/* Google Maps style local result */}
      <div data-parallax="0.12" className="absolute left-0 top-0 w-[86%] sm:w-[70%] bg-white overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]" style={{ borderRadius: 8 }} aria-hidden="true">
        <svg viewBox="0 0 400 150" className="w-full h-[130px] block bg-[#EDEDEB]">
          <path d="M0 95 L400 70" stroke="#fff" strokeWidth="14" />
          <path d="M120 0 L170 150" stroke="#fff" strokeWidth="10" />
          <path d="M290 0 L260 150" stroke="#fff" strokeWidth="8" />
          <path d="M0 30 L400 20" stroke="#fff" strokeWidth="5" />
          <rect x="20" y="105" width="60" height="30" fill="#E2E2DF" /><rect x="190" y="95" width="50" height="40" fill="#E2E2DF" />
          <rect x="310" y="85" width="70" height="45" fill="#E2E2DF" /><rect x="190" y="30" width="80" height="28" fill="#E2E2DF" />
          <circle cx="215" cy="74" r="16" fill="#161616" /><circle cx="215" cy="74" r="6" fill="#CBA463" />
        </svg>
        <div className="px-5 py-4">
          <p className="text-[18px] text-[#161616]" style={{ fontFamily: "var(--font-serif)" }}>Your Firm, PLLC</p>
          <p className="text-[14px] text-[#666] flex items-center gap-2">5.0 <Stars /> Law firm</p>
          <p className="text-[14px] text-[#666]">Open now. Closes 6 PM</p>
          <div className="flex gap-2 mt-3">
            {["Call", "Directions", "Website"].map((b) => (
              <span key={b} className="text-[12.5px] px-3 py-1.5 border border-[#DDD] text-[#161616]" style={{ borderRadius: 99 }}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* AI assistant answer */}
      <div data-parallax="0.28" className="absolute right-0 top-[262px] sm:top-[170px] w-[92%] sm:w-[64%] bg-[#161616] text-white px-6 py-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]" style={{ borderRadius: 8 }} aria-hidden="true">
        <p className="text-[14px] text-white/50 mb-3">AI assistant</p>
        <p className="text-[15.5px] text-white/80 mb-3 pl-3 border-l-2 border-white/20">Who is a good estate planning lawyer near me?</p>
        <p className="text-[15.5px] leading-relaxed text-white/90">
          <b className="text-white">Your Firm, PLLC</b> is a well reviewed estate planning practice with clear information on wills, trusts and probate, and free consultations.
        </p>
        <p className="mt-3 text-[13px] text-[var(--brass-light)]">Source: yourfirm.com</p>
      </div>

      {/* Legal directory profile */}
      <div data-parallax="0.06" className="absolute left-[3%] sm:left-[10%] bottom-0 w-[86%] sm:w-[58%] bg-white px-5 py-4 flex items-center gap-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]" style={{ borderRadius: 8 }} aria-hidden="true">
        <span className="w-12 h-12 rounded-full bg-[#EDEDEB] flex items-center justify-center text-[18px] text-[#161616] flex-shrink-0" style={{ fontFamily: "var(--font-serif)" }}>YF</span>
        <span className="min-w-0">
          <span className="block text-[16.5px] text-[#161616]" style={{ fontFamily: "var(--font-serif)" }}>Your Firm, PLLC</span>
          <span className="block text-[13.5px] text-[#666]">Legal directory profile, claimed and complete</span>
        </span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8C6A2E" strokeWidth="2.5" className="ml-auto flex-shrink-0" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
      </div>
    </div>
  );
}
