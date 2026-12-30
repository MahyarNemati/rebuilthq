import type { ReactNode } from "react";
import s from "./Frames.module.css";

export function BrowserFrame({ address, label, children, className = "" }: { address: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`${s.browser} ${className}`}>
      <div className={s.bar} aria-hidden="true"><span className={s.address}>{address}</span></div>
      <div className={s.view} data-scroller tabIndex={0} role="region" aria-label={label}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ label, scroll = false, children, className = "" }: { label: string; scroll?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={`${s.phone} ${className}`}>
      <div className={scroll ? s.screenScroll : s.screen} {...(scroll ? { "data-scroller": true, tabIndex: 0 } : {})} role="region" aria-label={label}>{children}</div>
    </div>
  );
}
