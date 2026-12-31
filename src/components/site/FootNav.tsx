"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { PAGES } from "@/lib/site";
import s from "./Footer.module.css";

const GROUPS = [
  { id: "industries", title: "Industries", links: INDUSTRIES.map((i) => ({ href: `/${i.slug}`, label: i.name })) },
  { id: "company", title: "Company", links: [...PAGES, { href: "/book", label: "Book a call" }, { href: "/privacy", label: "Privacy" }] },
];

// On a phone each group is closed until its title is pressed. From 900px both are always open
// and the title is plain text, so the button is only there where it does something.
export function FootNav() {
  const path = usePathname();
  const [open, setOpen] = useState<{ path: string; ids: string[] }>({ path, ids: [] });
  const ids = open.path === path ? open.ids : []; // changing page closes them
  const toggle = (id: string) => setOpen({ path, ids: ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id] });

  return (
    <div className={`wrap ${s.nav}`}>
      {GROUPS.map((g) => (
        <nav key={g.id} aria-label={g.title} className={s.group} data-open={ids.includes(g.id)}>
          <p className={s.title}>{g.title}</p>
          <button type="button" className={s.toggle} aria-expanded={ids.includes(g.id)} aria-controls={`foot-${g.id}`} onClick={() => toggle(g.id)}>{g.title}</button>
          <div id={`foot-${g.id}`} className={s.fold}>
            <ul className={s.links}>
              {g.links.map((l) => <li key={l.href}><Link href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link></li>)}
            </ul>
          </div>
        </nav>
      ))}
    </div>
  );
}
