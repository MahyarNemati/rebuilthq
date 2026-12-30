// The mark: an R assembled from three pieces. The leg is the piece that has been rebuilt,
// so it is the one piece drawn in the theme colour. A dark surface sets --leg to a lighter value.

export const MARK_STEM = "M6 4H17V44H6Z";
export const MARK_BOWL = "M19.5 4H29.5A12.5 12.5 0 0 1 29.5 29H19.5V20H29A3.5 3.5 0 0 0 29 13H19.5Z";
export const MARK_LEG = "M19.5 31.5H31.5L43 44H30Z";

export function LogoMark({ className = "", leg = "var(--leg, var(--theme))" }: { className?: string; leg?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d={MARK_STEM} fill="currentColor" />
      <path d={MARK_BOWL} fill="currentColor" />
      <path d={MARK_LEG} fill={leg} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark className="logo-mark" />
      <span className="logo-word">Rebuilth</span>
    </span>
  );
}
