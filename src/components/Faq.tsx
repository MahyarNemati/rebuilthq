"use client";

import { useState } from "react";

// One answer open at a time. Opening a question closes the one before it,
// and answers slide open and closed smoothly (grid row 0fr to 1fr).
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div data-stagger>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`faq-item border-b border-[var(--rule)] first:border-t ${isOpen ? "is-open" : ""}`}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full flex items-start justify-between gap-6 py-7 text-left"
              >
                <span className="text-[21px] sm:text-[23px] leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--brass)]" style={{ fontFamily: "var(--font-serif)" }}>{f.q}</span>
                <span className="faq-plus mt-2" aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-panel">
              <div className="overflow-hidden min-h-0">
                <p className="pb-8 -mt-1 body-lg measure">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
