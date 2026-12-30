"use client";

import { Concept } from "@/concepts";
import type { IndustryKey } from "@/lib/industries";
import { BrowserFrame } from "./Frames";

export function ConceptFrame({ industry, name, address }: { industry: IndustryKey; name: string; address: string }) {
  return <BrowserFrame address={address} label={`Example website for ${name}`}><Concept id={industry} name={name} /></BrowserFrame>;
}
