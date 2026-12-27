import { useEffect } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Printer,
  Shield,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_TEXT,
} from '../data/portfolioData';
import type {
  CertificateItem,
  DeckMode,
  ExperienceItem,
  Lang,
  ProjectItem,
} from '../types/portfolio';

const ACCENT_STYLES: Record<DeckMode, string> = {
  defense: 'border-sky-400/40 bg-sky-500/12 text-sky-300',
  automation: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-300',
  offense: 'border-rose-400/40 bg-rose-500/12 text-rose-300',
};

function useEscClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [open, onClose]);
}

/* --------------------- Experience Modal --------------------- */
export function ExperienceModal({
  item,
  lang,
  onClose,
}: {
  item: ExperienceItem | null;
  lang: Lang;
  onClose: () => void;
}) {
  useEscClose(Boolean(item), onClose);
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0d13] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3.5">
            <div className={`font-display flex h-12 w-12 items-center justify-center rounded-xl border text-base font-extrabold ${ACCENT_STYLES[item.accent]}`}>
              {item.monogram}
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{item.company}</h3>
              <p className="text-xs text-slate-400">{item.meta[lang]}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.summary[lang]}</p>

        <div className="mt-5 space-y-5">
          {item.roles.map((role) => (
            <div key={role.title.en} className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-white">{role.title[lang]}</h4>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {role.period[lang]}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                {role.bullets[lang].map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <div className="font-mono-tech mb-2 text-[10px] uppercase tracking-widest text-slate-500">
            {UI_TEXT.common.stack[lang]}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((s) => (
              <span
                key={s}
                className="font-mono-tech rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4">
          <a
            href={PROFILE.cvFiles[lang]}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.12]"
          >
            <Download className="h-3.5 w-3.5" />
            {UI_TEXT.hero.downloadCv[lang]} ({lang.toUpperCase()})
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
          >
            {UI_TEXT.common.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------- Project Architecture Modal --------------------- */
export function ProjectModal({
  item,
  lang,
  onClose,
}: {
  item: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}) {
  useEscClose(Boolean(item), onClose);
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0d13] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className={`font-mono-tech inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${ACCENT_STYLES[item.accent]}`}>
              {item.tag[lang]}
            </span>
            <h3 className="font-display mt-2.5 text-2xl font-bold text-white">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {item.metrics.map((m) => (
            <div key={m.value} className="rounded-xl border border-white/10 bg-black/45 p-3.5">
              <div className="font-display text-2xl font-extrabold text-white">{m.value}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{m.label[lang]}</div>
            </div>
          ))}
        </div>

        {/* Problem / Solution */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="font-mono-tech mb-1.5 text-[10px] uppercase tracking-wider text-rose-300">
              {lang === 'ru' ? 'Задача / Проблема' : lang === 'kz' ? 'Міндет / Мәселе' : 'Challenge'}
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{item.problem[lang]}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="font-mono-tech mb-1.5 text-[10px] uppercase tracking-wider text-emerald-300">
              {lang === 'ru' ? 'Инженерное решение' : lang === 'kz' ? 'Инженерлік шешім' : 'Solution'}
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{item.solution[lang]}</p>
          </div>
        </div>

        {/* Architecture Flow */}
        <div className="mt-5">
          <div className="font-mono-tech mb-2.5 text-[10px] uppercase tracking-widest text-slate-400">
            {lang === 'ru' ? 'Обезличенная схема потока' : lang === 'kz' ? 'Ағын схемасы' : 'Sanitized Flow Architecture'}
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#05070b] p-4">
            {item.architecture.map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span className="font-mono-tech rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[11px] font-medium text-white">
                  {node}
                </span>
                {i < item.architecture.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {item.stack.map((s) => (
            <span
              key={s}
              className="font-mono-tech rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-white/10 pt-4">
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.1]"
            >
              Live Demo <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
          >
            {UI_TEXT.common.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------- Certificate Modal --------------------- */
export function CertificateModal({
  item,
  lang,
  onClose,
}: {
  item: CertificateItem | null;
  lang: Lang;
  onClose: () => void;
}) {
  useEscClose(Boolean(item), onClose);
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0a0d13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {item.image ? (
          <div className="relative border-b border-white/10 bg-black/60">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-slate-200 backdrop-blur-sm hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={item.image}
              alt={item.title[lang]}
              className="max-h-[55vh] w-full bg-white object-contain"
            />
          </div>
        ) : (
          <div className="relative flex h-44 items-center justify-center border-b border-white/10 bg-gradient-to-br from-[#0f172a] via-[#0a0d13] to-[#05070b] p-6">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-slate-300 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-center">
              <Award className="mx-auto h-10 w-10 text-sky-300" />
              <div className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.22em] text-slate-400">
                {item.issuer}
              </div>
              <div className="font-display mt-1 text-lg font-bold text-white">{item.title[lang]}</div>
            </div>
          </div>
        )}
        <div className="p-6">
          <p className="text-xs leading-relaxed text-slate-300">{item.details[lang]}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono-tech text-[10px] text-slate-500">TYPE</div>
              <div className="mt-0.5 font-semibold text-white">{item.type[lang]}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono-tech text-[10px] text-slate-500">DATE</div>
              <div className="mt-0.5 font-semibold text-white">{item.date[lang]}</div>
            </div>
            <div className="col-span-2 rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono-tech text-[10px] text-slate-500">CREDENTIAL ID</div>
              <div className="font-mono-tech mt-0.5 text-sky-300">{item.credentialId}</div>
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            {item.verifyUrl && (
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.1]"
              >
                Verify <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
            >
              {UI_TEXT.common.close[lang]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------- Education Modal --------------------- */
export function EducationModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  useEscClose(open, onClose);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0a0d13] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/12 text-sky-300">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{EDUCATION.school}</h3>
              <p className="text-xs text-slate-400">
                {EDUCATION.degree[lang]} · {EDUCATION.location[lang]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-black/45 p-3">
            <div className="font-mono-tech text-[10px] text-slate-500">
              {lang === 'ru' ? 'ПЕРИОД' : lang === 'kz' ? 'КЕЗЕҢ' : 'YEARS'}
            </div>
            <div className="mt-0.5 text-sm font-bold text-white">{EDUCATION.year}</div>
          </div>
          <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-3">
            <div className="font-mono-tech text-[10px] text-sky-300">GPA</div>
            <div className="mt-0.5 text-sm font-bold text-white">{EDUCATION.gpa}</div>
          </div>
          <div className="col-span-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 sm:col-span-1">
            <div className="font-mono-tech text-[10px] text-emerald-300">
              {lang === 'ru' ? 'ЗВАНИЕ' : lang === 'kz' ? 'АТАҚ' : 'RANK'}
            </div>
            <div className="mt-0.5 text-xs font-bold text-white">
              {lang === 'ru' ? 'Мл. сержант' : lang === 'kz' ? 'Кіші сержант' : 'Junior Sergeant'}
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{EDUCATION.summary[lang]}</p>

        <ul className="mt-4 space-y-2 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-xs leading-relaxed text-slate-300">
          {EDUCATION.highlights[lang].map((h) => (
            <li key={h} className="flex gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200"
          >
            {UI_TEXT.common.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------- Light ATS HR 10-Second Brief Modal --------------------- */
export function HrBriefModal({
  open,
  lang,
  onLangChange,
  onClose,
  onCopy,
}: {
  open: boolean;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}) {
  useEscClose(open, onClose);
  if (!open) return null;

  const langs: Lang[] = ['kz', 'ru', 'en'];

  return (
    <div
      className="print-only-modal fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="HR Brief"
    >
      <div
        className="print-sheet my-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-emerald-600" />
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-slate-700">
              {lang === 'ru'
                ? 'HR-сводка за 10 секунд'
                : lang === 'kz'
                  ? '10 секундтық HR түйіндеме'
                  : '10-Second Recruiter Brief'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
              {langs.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => onLangChange(l)}
                  className={`font-mono-tech rounded-md px-2 py-1 text-[10px] font-bold uppercase ${
                    lang === l ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
            >
              <Printer className="h-3.5 w-3.5" />
              {UI_TEXT.common.print[lang]}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-950">
              {PROFILE.name[lang]}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-sky-700">{PROFILE.role[lang]}</p>
            <p className="mt-1 text-xs text-slate-500">
              {PROFILE.location[lang]} · {PROFILE.email} · {PROFILE.telegram}
            </p>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onCopy(PROFILE.email, UI_TEXT.contact.copied[lang])}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Copy className="h-3 w-3" /> Email
            </button>
            <a
              href={PROFILE.cvFiles[lang]}
              download
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Download className="h-3 w-3" /> CV ({lang.toUpperCase()})
            </a>
          </div>
        </div>

        {/* 2x2 Summary Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="font-mono-tech text-[10px] font-bold uppercase text-slate-500">
              {lang === 'ru' ? 'Целевые роли' : lang === 'kz' ? 'Мақсатты рөлдер' : 'Target Roles'}
            </div>
            <div className="mt-1 text-xs font-semibold text-slate-900">
              Engineer Cybersecurity · SIEM Engineer · SOC Analyst (L1) · SOAR / AutoSOC
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="font-mono-tech text-[10px] font-bold uppercase text-slate-500">
              {lang === 'ru' ? 'Статус и локация' : lang === 'kz' ? 'Мәртебе және локация' : 'Status & Location'}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" /> {PROFILE.status[lang]}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="font-mono-tech text-[10px] font-bold uppercase text-slate-500">
              {lang === 'ru' ? 'Образование' : lang === 'kz' ? 'Білім' : 'Education'}
            </div>
            <div className="mt-1 text-xs font-semibold text-slate-900">
              {EDUCATION.school} · {EDUCATION.year} · GPA {EDUCATION.gpa}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="font-mono-tech text-[10px] font-bold uppercase text-slate-500">
              {lang === 'ru' ? 'Языки' : lang === 'kz' ? 'Тілдер' : 'Languages'}
            </div>
            <div className="mt-1 text-xs font-semibold text-slate-900">
              {EDUCATION.languages.map((l) => `${l.code} (${l.level[lang]})`).join(' · ')}
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-5">
          <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {lang === 'ru' ? 'Опыт и результаты' : lang === 'kz' ? 'Тәжірибе және нәтижелер' : 'Experience & Impact'}
          </h3>
          <div className="mt-2 space-y-2.5">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="rounded-lg border border-slate-200 p-3">
                <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-slate-900">
                  <span>{exp.company} — {exp.roles[0].title[lang]}</span>
                  <span className="font-mono-tech text-[11px] font-medium text-slate-500">
                    {exp.roles[0].period[lang]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{exp.summary[lang]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Key Projects */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {lang === 'ru' ? 'Ключевой стек' : lang === 'kz' ? 'Негізгі стек' : 'Core Stack'}
            </h3>
            <div className="mt-2 space-y-2">
              {SKILL_GROUPS.map((g) => (
                <div key={g.id} className="text-xs">
                  <span className="font-bold text-slate-900">{g.title[lang]}: </span>
                  <span className="text-slate-600">
                    {g.items.map((i) => i.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {lang === 'ru' ? 'Ключевые кейсы' : lang === 'kz' ? 'Негізгі кейстер' : 'Key Deliverables'}
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-slate-700">
              {PROJECTS.slice(0, 4).map((p) => (
                <li key={p.id}>• {p.title}</li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] text-slate-500">
              {lang === 'ru'
                ? `Сертификаты (${CERTIFICATES.length}): `
                : lang === 'kz'
                  ? `Сертификаттар (${CERTIFICATES.length}): `
                  : `Certificates (${CERTIFICATES.length}): `}
              {CERTIFICATES.slice(0, 4).map((c) => c.title.en).join(', ')}...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
