import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MARK_BOWL, MARK_LEG, MARK_STEM } from "@/components/site/Logo";

export const OG_SIZE = { width: 1200, height: 630 };

// A share image: the headline on the marking colour of the page.
export async function shareImage(headline: string, color: string, on: string) {
  const font = await readFile(join(process.cwd(), "src/assets/Archivo-Bold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: color, color: on, padding: "60px 64px 56px", fontFamily: "Archivo" }}>
        <div style={{ display: "flex", fontSize: headline.length > 44 ? 92 : 108, lineHeight: 0.96, letterSpacing: "-0.045em", maxWidth: 1040 }}>{headline}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 50, letterSpacing: "-0.04em" }}>
          <svg width="62" height="62" viewBox="0 0 48 48"><path d={MARK_STEM} fill={on} /><path d={MARK_BOWL} fill={on} /><path d={MARK_LEG} fill={on} fillOpacity="0.55" /></svg>
          Rebuilth
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Archivo", data: font, weight: 700 }] }
  );
}
