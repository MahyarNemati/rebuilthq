import { ImageResponse } from "next/og";
import { ENTABLATURE, PEDIMENT_PATH, R_PATH } from "@/components/Logo";

export const alt = "Rebuilth for Lawyers: law firm websites, built and set up for you";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXT = "Rebuilth for Lawyers A proper website your law firm. Built and set up you.";

async function newsreader() {
  // Fetch only the glyphs we need, at build time, for the share image.
  const css = await fetch(`https://fonts.googleapis.com/css2?family=Newsreader:opsz@72&text=${encodeURIComponent(TEXT)}`, {
    headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_8_8) AppleWebKit/534.30 (KHTML, like Gecko) Safari/534.30" },
  }).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
}

export default async function OGImage() {
  const font = await newsreader().catch(() => null);
  const serif = font ? "Newsreader" : "serif";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "76px 84px", background: "#151515", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="8" fill="#232323" />
            <path d={PEDIMENT_PATH} fill="#CBA463" />
            <rect x={ENTABLATURE.x} y={ENTABLATURE.y} width={ENTABLATURE.width} height={ENTABLATURE.height} fill="#CBA463" />
            <path d={R_PATH} fill="#FFFFFF" />
          </svg>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <div style={{ fontSize: 46, fontFamily: serif }}>Rebuilth</div>
            <div style={{ fontSize: 28, color: "#CBA463", fontFamily: serif }}>for Lawyers</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, lineHeight: 1.05, fontFamily: serif, letterSpacing: -2 }}>A proper website for your law firm.</div>
          <div style={{ fontSize: 80, lineHeight: 1.05, fontFamily: serif, letterSpacing: -2, color: "#CBA463" }}>Built and set up for you.</div>
        </div>
        <div style={{ display: "flex", height: 3, width: 120, background: "#CBA463" }} />
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Newsreader", data: font, style: "normal", weight: 400 }] : [] }
  );
}
