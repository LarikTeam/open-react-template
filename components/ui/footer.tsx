import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080e19]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Nahmaa home">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-blue-300/25 bg-blue-400/10 text-xs font-semibold text-blue-200">N</span>
          <span className="text-sm font-semibold tracking-[0.12em] text-white">NAHMAA</span>
        </Link>
        <p className="text-xs text-slate-500">Automation &amp; integrations for work that moves forward.</p>
        <a href="mailto:hello@nahmaa.com" className="text-xs text-slate-400 transition hover:text-blue-300">hello@nahmaa.com</a>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Nahmaa</p>
      </div>
    </footer>
  );
}
