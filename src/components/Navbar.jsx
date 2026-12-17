import React, { useEffect, useState } from 'react';
import { Info, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#tworcy', label: 'Twórcy' },
  { href: '#dzialy', label: 'Działy edukacyjne' },
  { href: '#przewodnik', label: 'Przewodnik' },
  { href: '#filmy', label: 'Filmy (10)' },
  { href: '#informator', label: 'Informator' },
  { href: '#fakty-i-mity', label: 'Fakty i mity' },
];

export default function Navbar({ onOpenWelcome }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel');
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        id="nav-sentinel"
        className="pointer-events-none absolute top-0 h-8 w-full"
        aria-hidden="true"
      />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding] duration-200 ${
          scrolled
            ? 'bg-[#03091A]/95 border-b border-sky-200/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-8">
          <a
            href="#"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3 text-left focus:outline-none"
          >
            <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300/25 bg-gradient-to-br from-blue-500/30 via-sky-400/15 to-indigo-500/25">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-sky-200"
                aria-hidden="true"
              >
                <circle cx="10" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.75" />
                <circle cx="14.5" cy="12" r="5.5" stroke="#60A5FA" strokeWidth="1.75" strokeOpacity="0.85" />
              </svg>
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.02em] text-white">
                Terapia ma wiele twarzy
              </span>
              <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D96BE]">
                Małopolska · 2027–2029
              </span>
            </div>
          </a>

          <nav aria-label="Nawigacja główna" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#B3C4E0] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenWelcome}
              title="Pokaż okno powitalne projektu"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-sky-200/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-[#C5D6F1] transition hover:border-sky-300/30 hover:bg-white/[0.1] hover:text-white"
            >
              <Info className="h-3.5 w-3.5 text-sky-300" />
              <span>O projekcie</span>
            </button>

            <a
              href="#informator"
              className="whitespace-nowrap rounded-full bg-white px-3.5 sm:px-5 py-2 text-center text-xs sm:text-sm font-semibold text-[#040B1C] transition duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              Gdzie po pomoc
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Otwórz menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#07142E]/90 text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mx-4 mt-3 rounded-2xl border border-sky-300/20 bg-[#050E22]/98 p-5 shadow-2xl lg:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWelcome();
                }}
                className="mt-1 flex items-center gap-2 rounded-xl border border-sky-200/15 bg-white/[0.04] px-3 py-2.5 text-left text-sm font-medium text-sky-200"
              >
                <Info className="h-4 w-4" />
                <span>Pokaż powitanie projektu</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
