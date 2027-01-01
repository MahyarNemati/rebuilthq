"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ButtonHTMLAttributes, type KeyboardEvent, type ReactNode, type ToggleEvent } from "react";
import { createPortal } from "react-dom";
import { Tick } from "./Icons";
import s from "./Choice.module.css";

export type Option = { value: string; label: string };
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "name"> & {
  options: Option[]; value: string; choose: (value: string) => void;
  title: string;  // shown above the list on a phone, and read out with it
  name?: string;  // sends the value along with a form
  children: ReactNode; // what the closed menu looks like
};

const ROW = 46, EDGE = 12, GAP = 10, HEAD = 88; // the row height matches .option in the stylesheet, HEAD keeps the panel off the page header
const never = () => () => {};

function reveal(list: HTMLElement | null, at: number) {
  const row = list?.querySelector<HTMLElement>(`[data-row="${at}"]`);
  if (!list || !row) return;
  if (row.offsetTop < list.scrollTop + 8) list.scrollTop = row.offsetTop - 8;
  else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight - 8) list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight + 8;
}

// One menu for the whole site. A panel under its button on a computer, a sheet from the bottom of the screen on a phone.
// It opens in the top layer, so nothing on the page can cut it off. The focus stays on the button and the arrow keys move the highlight.
export function Choice({ options, value, choose, title, name, children, ...rest }: Props) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const ready = useSyncExternalStore(never, () => true, () => false); // the list has no place in the page until it runs
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const typed = useRef({ text: "", time: 0 });
  const now = options.findIndex((o) => o.value === value); // -1 until something is chosen

  function place() {
    if (!button.current || !panel.current) return;
    const r = button.current.getBoundingClientRect(), page = document.documentElement.clientWidth;
    const width = Math.min(Math.max(r.width, 280), 340, page - 2 * EDGE);
    const below = innerHeight - r.bottom - GAP - EDGE, above = r.top - GAP - HEAD;
    const up = below < options.length * ROW + 16 && above > below;
    const css = panel.current.style;
    css.setProperty("--w", `${width}px`);
    css.setProperty("--x", `${Math.max(EDGE, Math.min(r.left, page - width - EDGE))}px`);
    css.setProperty("--top", up ? "auto" : `${r.bottom + GAP}px`);
    css.setProperty("--bottom", up ? `${innerHeight - r.top + GAP}px` : "auto");
    css.setProperty("--tall", `${Math.max(up ? above : below, 3 * ROW)}px`);
    css.setProperty("--shift", up ? "8px" : "-8px");
  }

  // Keeps the panel beside its button while the page moves.
  useEffect(() => {
    if (!open) return;
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    return () => { removeEventListener("scroll", place); removeEventListener("resize", place); };
  });

  // Keeps the highlighted row in view when the list is longer than its panel.
  useEffect(() => { if (open) reveal(panel.current, at); }, [at, open]);

  function toggling(e: ToggleEvent<HTMLDivElement>) {
    const opens = e.newState === "open";
    if (opens) { place(); setAt(Math.max(0, now)); }
    setOpen(opens);
  }

  function pick(i: number) {
    panel.current?.hidePopover();
    button.current?.focus({ preventScroll: true });
    if (options[i].value !== value) choose(options[i].value);
  }

  function keys(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const last = options.length - 1, fresh = e.timeStamp - typed.current.time > 700;
    const letter = e.key.length === 1 && (e.key !== " " || (open && !fresh));
    if (e.key === "Tab") { panel.current?.hidePopover(); return; }
    if (e.key === "Escape") { if (open) { e.preventDefault(); panel.current?.hidePopover(); } return; }
    const to = { ArrowDown: Math.min(at + 1, last), ArrowUp: Math.max(at - 1, 0), Home: 0, End: last }[e.key];
    if (to === undefined && !letter && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (!open) panel.current?.showPopover();
    if (letter) {
      typed.current = { text: (fresh ? "" : typed.current.text) + e.key.toLowerCase(), time: e.timeStamp };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setAt(hit);
    } else if (open) {
      if (to !== undefined) setAt(to); else if (!e.repeat) pick(at);
    }
  }

  return (
    <>
      <button
        {...rest} ref={button} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${at}` : undefined} popoverTarget={`${id}-list`} onKeyDown={keys}
        onKeyUp={(e) => { if (e.key === " ") e.preventDefault(); }}
      >{children}</button>
      {name && <input type="hidden" name={name} value={value} />}
      {ready && createPortal(
        <div
          ref={panel} id={`${id}-list`} popover="auto" className={`on-white ${s.panel}`} role="listbox" aria-label={title}
          onBeforeToggle={toggling} onToggle={(e) => { if (e.newState === "open") { button.current?.focus({ preventScroll: true }); reveal(panel.current, at); } }} onMouseDown={(e) => e.preventDefault()}
        >
          <p className={s.title} aria-hidden="true">{title}</p>
          {options.map((o, i) => (
            <div key={o.value} id={`${id}-${i}`} data-row={i} role="option" aria-selected={i === now} data-at={i === at || undefined} className={s.option} onPointerMove={(e) => { if (e.pointerType === "mouse" && i !== at) setAt(i); }} onClick={() => pick(i)}>
              {o.label}{i === now && <Tick size={20} />}
            </div>
          ))}
        </div>, document.body)}
    </>
  );
}
