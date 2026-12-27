import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Copy,
  Crosshair,
  FileText,
  Globe,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE, UI_TEXT } from '../data/portfolioData';
import type { DeckMode, Lang } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onLangChange: (lang: Lang) => void;
  onModeChange: (mode: DeckMode) => void;
  onOpenHr: () => void;
  onCopy: (text: string, label: string) => void;
}

interface CmdAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  run: () => void;
}

export function CommandPalette({
  open,
  lang,
  onClose,
  onLangChange,
  onModeChange,
  onOpenHr,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = useMemo<CmdAction[]>(() => {
    const jump = (hash: string) => {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
      onClose();
    };
    return [
      { id: 'hr', group: 'Quick', label: lang === 'ru' ? 'Открыть HR 10-sec Brief' : 'Open HR 10-sec Brief', hint: 'PDF', icon: FileText, run: () => { onClose(); onOpenHr(); } },
      { id: 'copy-email', group: 'Quick', label: `${UI_TEXT.contact.copyEmail[lang]} (${PROFILE.email})`, icon: Copy, run: () => { onCopy(PROFILE.email, UI_TEXT.contact.copied[lang]); onClose(); } },
      { id: 'copy-tg', group: 'Quick', label: `${UI_TEXT.contact.copyTg[lang]} (${PROFILE.telegram})`, icon: Copy, run: () => { onCopy(PROFILE.telegram, UI_TEXT.contact.copied[lang]); onClose(); } },
      { id: 'nav-exp', group: 'Navigate', label: UI_TEXT.nav.experience[lang], hint: '#experience', icon: ArrowRight, run: () => jump('#experience') },
      { id: 'nav-proj', group: 'Navigate', label: UI_TEXT.nav.projects[lang], hint: '#projects', icon: ArrowRight, run: () => jump('#projects') },
      { id: 'nav-tool', group: 'Navigate', label: UI_TEXT.nav.toolkit[lang], hint: '#toolkit', icon: ArrowRight, run: () => jump('#toolkit') },
      { id: 'nav-skills', group: 'Navigate', label: UI_TEXT.nav.skills[lang], hint: '#skills', icon: ArrowRight, run: () => jump('#skills') },
      { id: 'nav-certs', group: 'Navigate', label: UI_TEXT.nav.certs[lang], hint: '#certs', icon: ArrowRight, run: () => jump('#certs') },
      { id: 'nav-contact', group: 'Navigate', label: UI_TEXT.nav.contact[lang], hint: '#contact', icon: ArrowRight, run: () => jump('#contact') },
      { id: 'mode-def', group: 'Deck Mode', label: 'Blue Defense · SIEM & SOC', hint: 'Cyan', icon: ShieldCheck, run: () => { onModeChange('defense'); jump('#hero'); } },
      { id: 'mode-auto', group: 'Deck Mode', label: 'AutoSOC · SOAR & RAG', hint: 'Emerald', icon: Bot, run: () => { onModeChange('automation'); jump('#hero'); } },
      { id: 'mode-off', group: 'Deck Mode', label: 'Offense & Labs · Vuln Audit', hint: 'Crimson', icon: Crosshair, run: () => { onModeChange('offense'); jump('#hero'); } },
      { id: 'lang-ru', group: 'Language', label: 'Русский (RU)', icon: Globe, run: () => { onLangChange('ru'); onClose(); } },
      { id: 'lang-en', group: 'Language', label: 'English (EN)', icon: Globe, run: () => { onLangChange('en'); onClose(); } },
      { id: 'lang-kz', group: 'Language', label: 'Қазақша (KZ)', icon: Globe, run: () => { onLangChange('kz'); onClose(); } },
    ];
  }, [lang, onClose, onCopy, onLangChange, onModeChange, onOpenHr]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e14] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ru'
                ? 'Поиск разделов, режимов, команд...'
                : lang === 'kz'
                  ? 'Бөлімдер, режимдер, командалар...'
                  : 'Search sections, modes, actions...'
            }
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-slate-400 hover:text-white"
          >
            Esc
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">No matching commands</div>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.run}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/[0.07]"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-100">{action.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[10px] uppercase text-slate-500">
                      {action.hint ?? action.group}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
