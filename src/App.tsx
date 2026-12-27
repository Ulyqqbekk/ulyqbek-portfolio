import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Plus,
  Send,
  Shield,
  Terminal,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { Header } from './components/Header';
import {
  CertificateModal,
  EducationModal,
  ExperienceModal,
  HrBriefModal,
  ProjectModal,
} from './components/Modals';
import { PipelineDeck } from './components/PipelineDeck';
import { SecurityToolkit } from './components/SecurityToolkit';
import { SpotlightCard } from './components/SpotlightCard';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
  UI_TEXT,
} from './data/portfolioData';
import type {
  CertificateItem,
  DeckMode,
  ExperienceItem,
  Lang,
  ProjectItem,
} from './types/portfolio';

const ACCENT_BADGE: Record<DeckMode, string> = {
  defense: 'border-sky-400/35 bg-sky-500/12 text-sky-300',
  automation: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
  offense: 'border-rose-400/35 bg-rose-500/12 text-rose-300',
};

const ACCENT_BAR: Record<DeckMode, string> = {
  defense: 'bg-gradient-to-r from-sky-500 to-cyan-300',
  automation: 'bg-gradient-to-r from-emerald-500 to-teal-300',
  offense: 'bg-gradient-to-r from-rose-500 to-orange-300',
};

function SectionHeading({
  idx,
  title,
  sub,
}: {
  idx: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-3">
        <span className="font-mono-tech text-sm font-semibold text-slate-500">{idx} //</span>
        <h2 className="font-mono-tech text-lg font-bold tracking-[0.14em] text-white sm:text-xl">
          {title}
        </h2>
      </div>
      {sub && <p className="mt-2.5 max-w-2xl text-sm text-slate-400">{sub}</p>}
    </div>
  );
}

function getAstanaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+5';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>('kz');
  const [mode, setMode] = useState<DeckMode>('defense');
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [eduOpen, setEduOpen] = useState(false);
  const [hrOpen, setHrOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cvDropdownOpen, setCvDropdownOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [astanaTime, setAstanaTime] = useState(getAstanaTime);
  const [copiedContact, setCopiedContact] = useState<'email' | 'tg' | null>(null);

  // Sync <html lang> attribute with selected UI language
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang === 'kz' ? 'kk' : lang);
  }, [lang]);

  // Sync theme accent mode attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  // Live Astana clock
  useEffect(() => {
    const id = window.setInterval(() => setAstanaTime(getAstanaTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Active section scrollspy
  useEffect(() => {
    const ids = ['hero', 'about', 'experience', 'education', 'projects', 'toolkit', 'skills', 'certs', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2000);
  };

  const copyValue = async (text: string, label: string, tag?: 'email' | 'tg') => {
    try {
      await navigator.clipboard.writeText(text);
      if (tag) {
        setCopiedContact(tag);
        window.setTimeout(() => setCopiedContact((p) => (p === tag ? null : p)), 1800);
      }
      notify(label);
    } catch {
      notify(text);
    }
  };

  const socialIcon = (id: (typeof SOCIAL_LINKS)[number]['id']) => {
    switch (id) {
      case 'telegram':
        return <Send className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'tryhackme':
        return <Shield className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
    }
  };

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="relative min-h-screen bg-[#06070a] text-slate-100">
      {/* Subtle Architectural Grid & Ambient Glows */}
      <div className="cyber-grid-bg no-print" />
      <div className="cyber-noise-vignette no-print" />

      <Header
        lang={lang}
        onLangChange={setLang}
        activeSection={activeSection}
        onOpenHr={() => setHrOpen(true)}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ==================== HERO ==================== */}
        <section
          id="hero"
          className="grid min-h-[92vh] items-center gap-10 pb-16 pt-28 lg:grid-cols-12 lg:gap-8 lg:pb-20"
        >
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0.35, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38 }}
            className="lg:col-span-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
              <span>{PROFILE.status[lang]}</span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
              {PROFILE.name[lang]}
            </h1>

            <p className="font-mono-tech mt-3 text-sm font-medium text-sky-300 sm:text-[15px]">
              {PROFILE.role[lang]}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.heroLead[lang]}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-200"
              >
                <span>{UI_TEXT.hero.ctaPrimary[lang]}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#toolkit"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.1]"
              >
                <Terminal className="h-4 w-4 text-emerald-300" />
                <span>{UI_TEXT.hero.ctaLab[lang]}</span>
              </a>
            </div>

            {/* CV Download Row + Quick Cmd Hint */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <a
                href={PROFILE.cvFiles[lang]}
                download
                className="inline-flex items-center gap-1.5 font-semibold text-slate-200 transition hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>
                  {UI_TEXT.hero.downloadCv[lang]} ({lang.toUpperCase()})
                </span>
              </a>
              <span className="text-slate-700">|</span>
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-white"
              >
                <span>{UI_TEXT.hero.cmdTip[lang]}</span>
                <kbd className="font-mono-tech rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-slate-300">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Compact KPI Strip */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HERO_METRICS.map((m) => (
                <div
                  key={m.value}
                  className="rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2.5 backdrop-blur-sm"
                >
                  <div className="font-display text-lg font-extrabold text-white sm:text-xl">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[10.5px] leading-snug text-slate-400">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Live Pipeline Deck */}
          <motion.div
            initial={{ opacity: 0.35, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, delay: 0.04 }}
            className="lg:col-span-6"
          >
            <PipelineDeck lang={lang} mode={mode} onModeChange={setMode} />
          </motion.div>
        </section>

        {/* ==================== 01 // ABOUT ==================== */}
        <section id="about" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.about.idx}
            title={UI_TEXT.sections.about.title[lang]}
          />
          <div className="grid gap-6 text-[15px] leading-relaxed text-slate-300 md:grid-cols-2">
            <p>{PROFILE.aboutCols[lang][0]}</p>
            <p>{PROFILE.aboutCols[lang][1]}</p>
          </div>
        </section>

        {/* ==================== 02 // EXPERIENCE ==================== */}
        <section id="experience" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.experience.idx}
            title={UI_TEXT.sections.experience.title[lang]}
          />
          <div className="space-y-4">
            {EXPERIENCE.map((exp) => (
              <SpotlightCard
                key={exp.id}
                accent={exp.accent}
                onClick={() => setSelectedExp(exp)}
                className="group cursor-pointer p-5 sm:p-6"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedExp(exp);
                  }
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-base font-extrabold ${ACCENT_BADGE[exp.accent]}`}
                    >
                      {exp.monogram}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg font-bold text-white">{exp.company}</h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {UI_TEXT.common.now[lang]}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{exp.meta[lang]}</p>
                      <div className="mt-3 space-y-1">
                        {exp.roles.map((r) => (
                          <div key={r.title.en} className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                            <span className="font-semibold text-slate-100">{r.title[lang]}</span>
                            <span className="font-mono-tech text-xs text-slate-500">
                              — {r.period[lang]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono-tech text-xs text-slate-400 transition group-hover:text-white">
                    <Plus className="h-3.5 w-3.5" />
                    <span>{UI_TEXT.common.details[lang]}</span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ==================== 03 // EDUCATION & LANGUAGES ==================== */}
        <section id="education" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.education.idx}
            title={UI_TEXT.sections.education.title[lang]}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <SpotlightCard
              accent="defense"
              onClick={() => setEduOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setEduOpen(true);
                }
              }}
              className="group cursor-pointer p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/12 text-sky-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-white">
                      {EDUCATION.school}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {EDUCATION.degree[lang]} ·{' '}
                      <span className="font-mono-tech text-slate-400">{EDUCATION.year}</span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="font-mono-tech rounded-md border border-sky-400/35 bg-sky-500/12 px-2 py-0.5 text-[10.5px] font-semibold text-sky-200">
                        GPA {EDUCATION.gpa}
                      </span>
                      <span className="font-mono-tech rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-200">
                        {EDUCATION.military[lang]}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1 font-mono-tech text-[11px] text-slate-400 transition group-hover:text-white">
                  <Plus className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{UI_TEXT.common.details[lang]}</span>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard accent="automation" className="flex flex-wrap items-center gap-2.5 p-5 sm:p-6">
              {EDUCATION.languages.map((l) => (
                <div
                  key={l.code}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${
                    l.highlight
                      ? 'border-sky-400/40 bg-sky-500/12 text-sky-200'
                      : 'border-white/10 bg-white/[0.03] text-slate-200'
                  }`}
                >
                  <span className="font-mono-tech font-bold text-white">{l.code}</span>
                  <span className="text-slate-400">{l.level[lang]}</span>
                </div>
              ))}
            </SpotlightCard>
          </div>
        </section>

        {/* ==================== 04 // ARCHITECTURE & CASES ==================== */}
        <section id="projects" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.projects.idx}
            title={UI_TEXT.sections.projects.title[lang]}
            sub={UI_TEXT.sections.projects.sub[lang]}
          />

          {/* Bento Layout: 2 large featured + 3 compact */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="grid gap-4 lg:col-span-7">
              {featuredProjects.map((proj) => (
                <SpotlightCard
                  key={proj.id}
                  accent={proj.accent}
                  onClick={() => setSelectedProject(proj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(proj);
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${ACCENT_BADGE[proj.accent]}`}>
                        {proj.tag[lang]}
                      </span>
                      <span className="font-mono-tech text-[11px] text-slate-400 transition group-hover:text-white">
                        {UI_TEXT.common.details[lang]} →
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-xl font-bold text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {proj.summary[lang]}
                    </p>
                    {/* Mini flow preview */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {proj.architecture.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          <span className="font-mono-tech rounded-md border border-white/10 bg-black/45 px-2 py-0.5 text-[10px] text-slate-300">
                            {step}
                          </span>
                          {i < proj.architecture.length - 1 && (
                            <span className="text-[10px] text-slate-600">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                    <div className="font-mono-tech text-[11px] text-slate-400">
                      {proj.stack.slice(0, 4).join(' · ')}
                    </div>
                    <div className="flex items-center gap-3">
                      {proj.metrics.slice(0, 2).map((m) => (
                        <span key={m.value} className="font-mono-tech text-xs font-bold text-white">
                          {m.value}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="grid gap-4 lg:col-span-5">
              {secondaryProjects.map((proj) => (
                <SpotlightCard
                  key={proj.id}
                  accent={proj.accent}
                  onClick={() => setSelectedProject(proj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(proj);
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono-tech rounded-full border px-2 py-0.5 text-[9.5px] font-bold uppercase ${ACCENT_BADGE[proj.accent]}`}>
                        {proj.tag[lang]}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                    </div>
                    <h3 className="font-display mt-2.5 text-base font-bold text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {proj.summary[lang]}
                    </p>
                  </div>
                  <div className="font-mono-tech mt-4 text-[10.5px] text-slate-500">
                    {proj.stack.join(' · ')}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 05 // INTERACTIVE SECURITY TOOLKIT ==================== */}
        <section id="toolkit" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.toolkit.idx}
            title={UI_TEXT.sections.toolkit.title[lang]}
            sub={UI_TEXT.sections.toolkit.sub[lang]}
          />
          <SecurityToolkit lang={lang} onNotify={notify} />
        </section>

        {/* ==================== 06 // SKILL MATRIX ==================== */}
        <section id="skills" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.skills.idx}
            title={UI_TEXT.sections.skills.title[lang]}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <SpotlightCard key={group.id} accent={group.accent} className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-white">
                    {group.title[lang]}
                  </h3>
                  <span className={`h-2.5 w-2.5 rounded-full ${ACCENT_BAR[group.accent]}`} />
                </div>
                <div className="space-y-3.5">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-100">{skill.name}</span>
                        <span className="font-mono-tech text-[10.5px] text-slate-400">
                          {skill.note}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                        <div
                          className={`h-full rounded-full ${ACCENT_BAR[group.accent]}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ==================== 07 // CERTIFICATES ==================== */}
        <section id="certs" className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20">
          <SectionHeading
            idx={UI_TEXT.sections.certs.idx}
            title={UI_TEXT.sections.certs.title[lang]}
            sub={UI_TEXT.sections.certs.sub[lang]}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATES.map((cert) => (
              <SpotlightCard
                key={cert.id}
                accent={cert.accent}
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between p-4"
              >
                <div>
                  <div className="relative mb-3.5 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-black/50">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title[lang]}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 px-3 text-center">
                        <Award className="h-8 w-8 text-slate-300 transition-transform duration-300 group-hover:scale-110 group-hover:text-white" />
                        <span className="font-mono-tech text-[9.5px] uppercase tracking-wider text-slate-400">
                          {cert.credentialId}
                        </span>
                      </div>
                    )}
                    {cert.verifyUrl && (
                      <span className="font-mono-tech absolute left-2 top-2 rounded border border-emerald-400/40 bg-emerald-950/80 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300 backdrop-blur-sm">
                        VERIFIED
                      </span>
                    )}
                    <span className="font-mono-tech absolute bottom-2 right-2 rounded border border-white/10 bg-black/70 px-2 py-0.5 text-[9.5px] text-slate-200 backdrop-blur-sm">
                      {cert.date[lang]}
                    </span>
                  </div>
                  <span className={`font-mono-tech inline-flex rounded-full border px-2 py-0.5 text-[9.5px] font-semibold ${ACCENT_BADGE[cert.accent]}`}>
                    {cert.issuer}
                  </span>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-white">
                    {cert.title[lang]}
                  </h3>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="truncate">{cert.type[lang]}</span>
                  {cert.verifyUrl && (
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-white" />
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/8 pb-16 pt-20 text-center sm:pt-24"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
            <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
            <span>{PROFILE.status[lang]}</span>
          </div>

          <h2 className="font-display mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {UI_TEXT.contact.heading[lang]}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            {UI_TEXT.contact.sub[lang]}
          </p>

          {/* One-Click Copy Chips */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, UI_TEXT.contact.copied[lang], 'email')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-sky-400/50 hover:bg-sky-500/10"
            >
              {copiedContact === 'email' ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-slate-400" />
              )}
              <span className="font-mono-tech text-xs sm:text-sm">{PROFILE.email}</span>
            </button>

            <button
              type="button"
              onClick={() => copyValue(PROFILE.telegram, UI_TEXT.contact.copied[lang], 'tg')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-emerald-400/50 hover:bg-emerald-500/10"
            >
              {copiedContact === 'tg' ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Send className="h-4 w-4 text-emerald-300" />
              )}
              <span className="font-mono-tech text-xs sm:text-sm">{PROFILE.telegram}</span>
            </button>
          </div>

          {/* Floating macOS-Style Social & CV Dock */}
          <div className="relative mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/12 bg-[#0c1017]/90 p-2 shadow-[0_24px_60px_-25px_rgba(0,0,0,0.95)] backdrop-blur-xl">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target={s.id === 'email' ? undefined : '_blank'}
                rel={s.id === 'email' ? undefined : 'noreferrer'}
                title={`${s.label} — ${s.handle}`}
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
              >
                {socialIcon(s.id)}
              </a>
            ))}

            <div className="mx-1 hidden h-7 w-px bg-white/12 sm:block" />

            <div className="relative">
              <button
                type="button"
                onClick={() => setCvDropdownOpen((v) => !v)}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-bold text-slate-950 transition hover:bg-slate-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CV · KZ / RU / EN</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {cvDropdownOpen && (
                <div className="absolute bottom-14 right-0 z-30 w-44 overflow-hidden rounded-xl border border-white/15 bg-[#0e121a] p-1.5 text-left shadow-2xl">
                  <div className="font-mono-tech px-2.5 py-1 text-[9.5px] uppercase tracking-widest text-slate-500">
                    Download PDF
                  </div>
                  {(
                    [
                      ['kz', 'Қазақша (KZ)'],
                      ['ru', 'Русский (RU)'],
                      ['en', 'English (EN)'],
                    ] as [Lang, string][]
                  ).map(([code, label]) => (
                    <a
                      key={code}
                      href={PROFILE.cvFiles[code]}
                      download
                      onClick={() => setCvDropdownOpen(false)}
                      className="block rounded-lg px-2.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Live Astana Clock */}
          <div className="mt-6 flex items-center justify-center gap-2 font-mono-tech text-[11px] text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {UI_TEXT.contact.localTime[lang]}: {astanaTime} (UTC+5)
            </span>
          </div>

          <footer className="mt-12 border-t border-white/8 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} {PROFILE.name[lang]} · {PROFILE.location[lang]}
          </footer>
        </section>
      </main>

      {/* Modals & Command Palette */}
      <ExperienceModal item={selectedExp} lang={lang} onClose={() => setSelectedExp(null)} />
      <ProjectModal item={selectedProject} lang={lang} onClose={() => setSelectedProject(null)} />
      <CertificateModal item={selectedCert} lang={lang} onClose={() => setSelectedCert(null)} />
      <EducationModal open={eduOpen} lang={lang} onClose={() => setEduOpen(false)} />
      <HrBriefModal
        open={hrOpen}
        lang={lang}
        onLangChange={setLang}
        onClose={() => setHrOpen(false)}
        onCopy={(text, msg) => copyValue(text, msg)}
      />
      <CommandPalette
        open={cmdOpen}
        lang={lang}
        onClose={() => setCmdOpen(false)}
        onLangChange={setLang}
        onModeChange={setMode}
        onOpenHr={() => setHrOpen(true)}
        onCopy={(text, msg) => copyValue(text, msg)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-emerald-400/40 bg-[#0b1215]/95 px-4 py-2 font-mono-tech text-xs font-semibold text-emerald-200 shadow-2xl backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
}
