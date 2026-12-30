import type { CSSProperties, ReactNode } from "react";
import { byKey, type IndustryKey } from "@/lib/industries";
import s from "./Frames.module.css";

export function BrowserFrame({ address, label, children, className = "" }: { address: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`${s.browser} ${className}`}>
      <div className={s.bar} aria-hidden="true"><span className={s.address}>{address}</span></div>
      <div className={s.view} data-scroller tabIndex={0} role="region" aria-label={label}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ label, industry, scroll = false, children, className = "" }: { label: string; industry: IndustryKey; scroll?: boolean; children: ReactNode; className?: string }) {
  const { color, on } = byKey[industry];
  return (
    <div className={`${s.phone} ${className}`} style={{ "--app": color, "--on-app": on } as CSSProperties}>
      <div className={scroll ? s.screenScroll : s.screen} {...(scroll ? { "data-scroller": true, tabIndex: 0 } : {})} role="region" aria-label={label}>{children}</div>
    </div>
  );
}
