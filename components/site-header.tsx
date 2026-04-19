import Link from "next/link";
import { navigation } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0b0d12]/80 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="text-sm font-semibold tracking-[0.25em] text-white uppercase">
          Fredhy
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--muted)] transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#cta"
          className="rounded-full border border-[var(--line)] px-4 py-2 text-sm text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
        >
          Conversar
        </Link>
      </div>
    </header>
  );
}
