"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution, googleTag, trackConversion } from "@/lib/attribution";

const TAG = process.env.NEXT_PUBLIC_GTAG_ID;

export function VisitSource() {
  useEffect(() => { captureAttribution(); googleTag(); }, []);
  return TAG ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${TAG}`} strategy="afterInteractive" /> : null;
}

// Placed on the thank you page, so an ad conversion is counted once per form sent.
export function Conversion() {
  useEffect(trackConversion, []);
  return null;
}
