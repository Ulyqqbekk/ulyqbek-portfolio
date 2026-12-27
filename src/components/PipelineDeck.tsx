import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Bot, Crosshair, ShieldCheck, Terminal } from 'lucide-react';
import { DECK_MODES } from '../data/portfolioData';
import type { DeckMode, Lang } from '../types/portfolio';

interface PipelineDeckProps {
  lang: Lang;
  mode: DeckMode;
  onModeChange: (mode: DeckMode) => void;
}

const MODE_META: Record<
  DeckMode,
  {
    accentText: string;
    accentBorder: string;
    accentBg: string;
    glow: string;
    icon: typeof ShieldCheck;
  }
> = {
  defense: {
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400/40',
    accentBg: 'bg-sky-500/12',
    glow: 'radial-gradient(circle at 50% 40%, rgba(56,189,248,0.22), transparent 65%)',
    icon: ShieldCheck,
  },
  automation: {
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/40',
    accentBg: 'bg-emerald-500/12',
    glow: 'radial-gradient(circle at 50% 40%, rgba(16,185,129,0.22), transparent 65%)',
    icon: Bot,
  },
  offense: {
    accentText: 'text-rose-300',
    accentBorder: 'border-rose-400/40',
    accentBg: 'bg-rose-500/12',
    glow: 'radial-gradient(circle at 50% 40%, rgba(244,63,94,0.22), transparent 65%)',
    icon: Crosshair,
  },
};

export function PipelineDeck({ lang, mode, onModeChange }: PipelineDeckProps) {
  const data = DECK_MODES[mode];
  const meta = MODE_META[mode];
  const ModeIcon = meta.icon;
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    setActiveLine(0);
    const id = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % data.terminalLines.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [mode, data.terminalLines.length]);

  const modes: DeckMode[] = ['defense', 'automation', 'offense'];

  return (
    <div className="relative">
      {/* Dynamic Aura Glow Behind Deck */}
      <div
        className="pointer-events-none absolute -inset-8 rounded-full opacity-90 blur-3xl transition-all duration-700"
        style={{ background: meta.glow }}
      />

      <div className="relative rounded-2xl border border-white/12 bg-[#0a0d13]/88 p-4 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-5">
        {/* Top Control Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
            <span className={`font-mono-tech ml-2 text-[10px] font-semibold tracking-widest ${meta.accentText}`}>
              {data.badge[lang]}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-emerald-300">
            <Activity className="h-3.5 w-3.5" />
            <span>ONLINE</span>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/8 bg-black/40 p-1">
          {modes.map((m) => {
            const Icon = MODE_META[m].icon;
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => onModeChange(m)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition ${
                  active
                    ? `${MODE_META[m].accentBg} ${MODE_META[m].accentText} border ${MODE_META[m].accentBorder}`
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="font-mono-tech tracking-wide">{DECK_MODES[m].shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            {/* Active Mode Summary */}
            <div className="mb-3.5 flex items-start gap-2.5">
              <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${meta.accentBorder} ${meta.accentBg}`}>
                <ModeIcon className={`h-4 w-4 ${meta.accentText}`} />
              </div>
              <div>
                <div className="text-sm font-bold text-white">{data.label[lang]}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {data.description[lang]}
                </p>
              </div>
            </div>

            {/* 3-Layer Interactive Pipeline */}
            <div className="relative space-y-2">
              {data.layers.map((layer, idx) => (
                <div key={layer.id}>
                  <div className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5 transition hover:border-white/25 hover:bg-white/[0.05]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono-tech text-[10px] font-semibold ${meta.accentText}`}>
                          {layer.code}
                        </span>
                        <span className="truncate text-xs font-semibold text-white">
                          {layer.title[lang]}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        {layer.subtitle[lang]}
                      </div>
                    </div>
                    <div className="hidden shrink-0 items-center gap-1 sm:flex">
                      {layer.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="font-mono-tech rounded border border-white/10 bg-black/40 px-1.5 py-0.5 text-[10px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                      <span className={`font-mono-tech ml-1 rounded-full border px-2 py-0.5 text-[9px] font-bold ${meta.accentBorder} ${meta.accentBg} ${meta.accentText}`}>
                        {layer.status}
                      </span>
                    </div>
                  </div>
                  {idx < data.layers.length - 1 && (
                    <div className="mx-auto my-0.5 flex h-2.5 w-20 items-center justify-center">
                      <div className="stream-line h-[2px] w-full rounded-full opacity-75" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* KPI Strip */}
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              {data.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/8 bg-black/40 px-2.5 py-2 text-center"
                >
                  <div className="font-mono-tech text-[9px] tracking-wider text-slate-500">
                    {m.label}
                  </div>
                  <div className="font-mono-tech mt-0.5 text-[11px] font-bold text-slate-100">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Mini Live Terminal */}
            <div className="relative mt-3.5 overflow-hidden rounded-xl border border-white/10 bg-[#05070b] p-3">
              <div className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
              <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[10px] text-slate-500">
                <Terminal className="h-3 w-3" />
                <span>pipeline-preview.log</span>
              </div>
              <div className="space-y-1 font-mono-tech text-[10.5px] leading-relaxed">
                {data.terminalLines.map((line, i) => {
                  const isCurrent = i === activeLine;
                  const isResult = line.startsWith('>>');
                  return (
                    <div
                      key={line}
                      className={`truncate transition-colors duration-300 ${
                        isCurrent
                          ? isResult
                            ? meta.accentText
                            : 'text-white'
                          : isResult
                            ? 'text-slate-400'
                            : 'text-slate-500'
                      }`}
                    >
                      <span className="mr-1.5 select-none opacity-40">{String(i + 1).padStart(2, '0')}</span>
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
