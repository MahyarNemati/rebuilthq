"use client";

import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { aNoun, byKey, type IndustryKey } from "@/lib/industries";
import { NAME_FONTS } from "@/lib/nameFonts";
import { NAME_SPOTS } from "@/lib/words";
import s from "./Shot.module.css";

const WIDE = { width: 1800, height: 1125 }, TALL = { width: 780, height: 1688 };

type Props = { id: IndustryKey; name?: string; view: "desk" | "phone" | "both"; sizes: string; eager?: boolean; alt?: string };

// A picture of an example site. With a `name`, a copy without its own name is shown and the visitor's is set in the same place and typeface.
// "both" is the desktop picture on a wide screen and the phone one on a phone.
export function Shot({ id, name, view, sizes, eager, alt }: Props) {
  const end = name ? "-blank" : "";
  const common = { alt: alt ?? `Concept website for ${aNoun(byKey[id].noun)}`, sizes, loading: eager ? "eager" as const : "lazy" as const };
  const desk = getImageProps({ ...common, ...WIDE, src: `/shots/${id}${end}.webp` }).props;
  const phone = getImageProps({ ...common, ...TALL, src: `/shots/${id}-phone${end}.webp` }).props;
  const spot = NAME_SPOTS[id], place = (p: number[], v: string) => ({ [`--${v}x`]: p[0], [`--${v}y`]: p[1], [`--${v}h`]: p[2], [`--${v}s`]: p[3] });
  const img = view === "desk" ? desk : phone;
  return (
    <span className={`${s.shot} ${s[view]}`}>
      <picture>
        {view === "both" && <source media="(min-width: 1000px)" srcSet={desk.srcSet} width={WIDE.width} height={WIDE.height} />}

        <img {...img} alt={common.alt} fetchPriority={eager ? "high" : undefined} />
      </picture>
      {name && <span className={s.name} aria-hidden="true" style={{ ...NAME_FONTS[id], color: spot.color, letterSpacing: `${spot.track}em`, ...place(spot.desk, "d"), ...place(spot.phone, "p") } as CSSProperties}>{name}</span>}
    </span>
  );
}
