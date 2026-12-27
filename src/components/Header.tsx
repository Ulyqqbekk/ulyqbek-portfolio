import { useEffect, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { PROFILE, UI_TEXT } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  activeSection: string;
  onOpenHr: () => void;
  onOpenCmd: () => void;
}

const NAV_ITEMS = [
  { id: 'experience', labelKey: 'experience' as const },
  { id: 'projects', labelKey: 'projects' as const },
  { id: 'toolkit', labelKey: 'toolkit' as const },
  { id: 'skills', labelKey: 'skills' as const },
  { id: 'certs', labelKey: 'certs' as const },
];

export function Header({
  lang,
  onLangChange,
  activeSection,
  onOpenHr,
  onOpenCmd,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const langs: Lang[] = ['ru', 'en', 'kz'];

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#06070a]/82 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-white no-underline"
          aria-label="Home"
        >
          <span className="font-display relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-sm font-extrabold tracking-tight transition-colors group-hover:border-sky-400/50 group-hover:bg-sky-400/10">
            {PROFILE.monogram}
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#06070a]" />
          </span>
          <span className="font-mono-tech hidden text-xs font-medium tracking-wider text-slate-400 transition-colors group-hover:text-white xl:inline">
            {PROFILE.domain}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {UI_TEXT.nav[item.labelKey][lang]}
                {isActive && (
                  <span
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-colors"
                    style={{ backgroundColor: 'var(--accent-active)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCmd}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white sm:flex"
            title="Command Palette (Ctrl/Cmd + K)"
          >
            <Command className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-mono-tech text-[11px]">{UI_TEXT.nav.cmdHint[lang]}</span>
          </button>

          {/* Language Segmented Control */}
          <div
            className="flex h-8 items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5"
            role="group"
            aria-label="Language"
          >
            {langs.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onLangChange(l)}
                className={`font-mono-tech h-6 rounded-md px-2 text-[11px] font-semibold uppercase transition ${
                  lang === l
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* HR 10-Second Brief */}
          <button
            type="button"
            onClick={onOpenHr}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 text-xs font-semibold text-emerald-200 transition hover:border-emerald-300/60 hover:bg-emerald-500/20"
            title="Open 10-second recruiter brief"
          >
            <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
            <span>{UI_TEXT.nav.hr[lang]}</span>
          </button>

          {/* Contact CTA */}
          <a
            href="#contact"
            className="hidden h-8 items-center rounded-lg border border-white/20 bg-white/[0.05] px-3 text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.12] md:inline-flex"
          >
            {UI_TEXT.nav.contact[lang]}
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07090d]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
              >
                {UI_TEXT.nav[item.labelKey][lang]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-950"
            >
              {UI_TEXT.nav.contact[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
