import Link from "next/link";
import { Logo } from "@/components/site/Logo";

// Landing pages for ads: no menu, one form.
export default function StartLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="head" style={{ position: "static" }}><div className="wrap head-row"><Link href="/" aria-label="Rebuilth, home"><Logo /></Link></div></header>
      <main id="main" className="site">{children}</main>
      <footer className="wrap small row" style={{ paddingBlock: 28 }}><span>© {new Date().getFullYear()} Rebuilth</span><Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy</Link></footer>
    </>
  );
}
