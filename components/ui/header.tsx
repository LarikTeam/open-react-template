import Link from "next/link";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Our approach", href: "#approach" },
];

export default function Header() {
  return (
    <header className="relative z-30 w-full pt-4 sm:pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex min-h-16 items-center justify-between rounded-2xl border border-white/10 bg-[#0b1425]/90 px-4 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-6">
          <Link href="/" aria-label="Nahmaa home" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-300/30 bg-blue-400/10 text-sm font-semibold text-blue-200">N</span>
            <span className="text-lg font-semibold tracking-[0.12em] text-white">NAHMAA</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">{item.label}</a>)}
          </nav>
          <a href="mailto:hello@nahmaa.com?subject=Let's%20talk" className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-400 sm:text-sm">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
