"use client";

import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { byKey, INDUSTRIES, type IndustryKey } from "@/lib/industries";
import { renameTo, setMarket, useTrade } from "@/lib/market";
import { WORDS } from "@/lib/words";
import { Choice } from "./Choice";
import { Down } from "./Icons";
import s from "./TradeFields.module.css";

const options = INDUSTRIES.map((i) => ({ value: i.key, label: i.name }));

// On a trade page the menu opens another trade page. Everywhere else the page changes in place.
function useChoose(open: boolean) {
  const router = useRouter();
  return (value: string) => {
    const key = value as IndustryKey;
    setMarket({ key, byHand: true });
    if (open) router.push(`/${byKey[key].slug}`);
  };
}

// The trade inside a big headline. The word itself is the menu.
export function TradeWord({ id }: { id?: IndustryKey }) {
  const market = useTrade();
  const key = id ?? market.key;
  const choose = useChoose(Boolean(id));
  return (
    <Choice className={s.word} options={options} value={key} choose={choose} title="What do you do?" aria-label={id ? "What do you do? Opens the page for your trade." : "What do you do? The page changes to match."}>
      <span>{WORDS[key].who}</span>
      <span className={s.drop} aria-hidden="true"><Down /></span>
      <span className={s.rule} aria-hidden="true" />
    </Choice>
  );
}

// A headline sized to the trade in it, so the longest names keep to their lines.
export const fitTo = (key: IndustryKey, page: 0 | 1) => ({ "--fit": WORDS[key].fit?.[page] ?? 1 }) as CSSProperties;

export function TradePick({ label }: { label: string }) {
  const { key } = useTrade();
  const choose = useChoose(false);
  return <Choice className="pick" options={options} value={key} choose={choose} title="What do you do?" aria-label={label}>{byKey[key].name}<Down /></Choice>;
}

export function NameField({ label }: { label: string }) {
  const { name, concept } = useTrade();
  return (
    <label className="field">
      <span>{label}</span>
      <input className="input" value={name} maxLength={40} onChange={(e) => renameTo(e.target.value)} placeholder={concept.name} autoComplete="organization" spellCheck={false} enterKeyHint="done" />
    </label>
  );
}
