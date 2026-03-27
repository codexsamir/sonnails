import Link from "next/link";
import { navItems } from "@/data/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[rgba(251,246,240,0.78)] backdrop-blur-xl">
      <div className="container-padded flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-rose to-[#241b1f] text-sm font-semibold tracking-wide text-white transition-transform duration-300 group-hover:scale-105">
            SN
          </span>
          <div>
            <p className="font-[var(--font-playfair)] text-xl leading-none">SON-NAILS</p>
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-[var(--ink-soft)]">Salón de belleza + tienda</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-[var(--ink-soft)] md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition duration-300 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#newsletter"
          className="rounded-full border border-black/10 bg-ink px-5 py-2.5 text-sm text-white transition duration-300 hover:-translate-y-0.5 hover:bg-black"
        >
          Únete
        </Link>
      </div>
    </header>
  );
}
