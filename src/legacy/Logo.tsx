// Rebuilth for Lawyers logo.
// The mark: a classical pediment and entablature (the roofline of a courthouse) in brass,
// set over an R drawn from Newsreader, the site's headline face. Law, and building.

export const R_PATH = "M 30.03 38.36 Q 32.59 38.36 33.95 36.99 Q 35.32 35.62 35.32 32.96 Q 35.32 31.28 34.74 30.13 Q 34.15 28.98 32.89 28.39 Q 31.63 27.81 29.58 27.81 H 22.83 L 23.83 26.50 H 31.56 Q 35.20 26.50 37.31 27.31 Q 39.42 28.12 40.32 29.51 Q 41.23 30.90 41.23 32.67 Q 41.23 34.32 40.31 35.71 Q 39.39 37.11 37.58 37.98 Q 35.76 38.85 33.07 38.97 V 38.90 Q 34.93 38.96 36.15 39.47 Q 37.37 39.97 38.16 40.92 Q 38.95 41.87 39.50 43.29 L 41.63 48.43 Q 42.19 49.76 42.66 50.41 Q 43.14 51.05 43.78 51.24 Q 44.42 51.43 45.45 51.43 V 52.32 Q 42.69 52.52 40.97 52.50 Q 39.25 52.47 38.25 52.13 Q 37.25 51.78 36.68 51.05 Q 36.11 50.31 35.64 49.12 L 33.05 42.61 Q 32.55 41.34 32.07 40.72 Q 31.59 40.09 31.04 39.88 Q 30.49 39.67 29.73 39.67 H 23.68 L 22.66 38.36Z M 27.61 26.50 V 50.86 L 30.65 51.72 V 52.32 H 18.55 V 51.72 L 21.58 50.86 V 27.94 L 18.55 27.10 V 26.50Z";
export const PEDIMENT_PATH = "M13 20.5L32 10L51 20.5Z";
export const ENTABLATURE = { x: 13, y: 22.5, width: 38, height: 1.8 };

type Tone = "box" | "onLight" | "onDark";

export function LogoMark({ tone = "box", size = 40, className = "" }: { tone?: Tone; size?: number; className?: string }) {
  const gold = tone === "onLight" ? "#8C6A2E" : "#CBA463";
  const letter = tone === "onLight" ? "#161616" : "#FFFFFF";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {tone !== "onLight" && <rect width="64" height="64" rx="8" fill={tone === "box" ? "#151515" : "#262626"} />}
      <path d={PEDIMENT_PATH} fill={gold} />
      <rect {...ENTABLATURE} fill={gold} />
      <path d={R_PATH} fill={letter} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap">
      <LogoMark tone={light ? "onDark" : "box"} size={40} className="flex-shrink-0 w-[34px] h-[34px] sm:w-10 sm:h-10" />
      <span className="flex items-baseline gap-1.5 sm:gap-2">
        <span className={`text-[23px] sm:text-[27px] leading-none tracking-[-0.02em] ${light ? "text-white" : "text-[var(--ink)]"}`} style={{ fontFamily: "var(--font-display)" }}>Rebuilth</span>
        <span className={`kicker !text-[14px] sm:!text-[16px] ${light ? "text-[var(--brass-light)]" : "text-[var(--brass)]"}`}>for Lawyers</span>
      </span>
    </span>
  );
}
