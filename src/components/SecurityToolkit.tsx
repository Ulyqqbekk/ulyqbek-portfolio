import { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  FileCode2,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { SPL_TEMPLATES, UI_TEXT } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { analyzeIocInput, buildSplPivotQuery } from '../utils/securityTools';
import { SpotlightCard } from './SpotlightCard';

interface SecurityToolkitProps {
  lang: Lang;
  onNotify: (msg: string) => void;
}

type ToolTab = 'ioc' | 'spl' | 'wazuh' | 'triage';

interface WazuhPreset {
  id: string;
  label: string;
  ruleId: string;
  level: string;
  ifSid: string;
  group: string;
  mitreId: string;
  match: string;
  field: string;
  frequency: string;
  timeframe: string;
  description: string;
}

const WAZUH_PRESETS: WazuhPreset[] = [
  {
    id: 'ssh-brute',
    label: 'SSH Brute-Force',
    ruleId: '100101',
    level: '10',
    ifSid: '5710',
    group: 'custom,authentication_failures,ssh,',
    mitreId: 'T1110',
    match: '',
    field: '',
    frequency: '8',
    timeframe: '60',
    description: 'Multiple SSH failed login attempts from the same source IP',
  },
  {
    id: 'sudo-privesc',
    label: 'Sudo / Account Change',
    ruleId: '100102',
    level: '8',
    ifSid: '5402',
    group: 'custom,privilege_escalation,linux,',
    mitreId: 'T1548.003',
    match: 'usermod|visudo|passwd|su ',
    field: '',
    frequency: '',
    timeframe: '',
    description: 'Sensitive privilege escalation or account modification via sudo',
  },
  {
    id: 'web-scan',
    label: 'Web Scanner Spike',
    ruleId: '100103',
    level: '9',
    ifSid: '31101',
    group: 'custom,web,attack,',
    mitreId: 'T1595',
    match: '',
    field: '',
    frequency: '12',
    timeframe: '30',
    description: 'Repeated HTTP 4xx errors indicating web scanning or probing',
  },
  {
    id: 'fim-critical',
    label: 'FIM Critical Path',
    ruleId: '100104',
    level: '7',
    ifSid: '550',
    group: 'custom,syscheck,fim,',
    mitreId: 'T1565',
    match: '/etc/ssh/sshd_config|/etc/sudoers',
    field: 'file',
    frequency: '',
    timeframe: '',
    description: 'Integrity modification detected in critical Linux auth config',
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const DEFAULT_IOC_SAMPLE =
  '203.0.113.42, 10.20.4.15\nhttps://login-verify.example.invalid/auth\nsuspicious-c2.example.invalid\nCVE-2024-3094\n44d88612fea8a8f36de82e1278abb02f';

const TRIAGE_FACTORS = [
  {
    id: 'ext-untrusted',
    weight: 25,
    ru: 'Внешний источник не входит в доверенный список / периметр',
    en: 'Source IP is external and not a known gateway/trusted asset',
    kz: 'Сыртқы IP сенімді тізімге / шлюзге кірмейді',
  },
  {
    id: 'no-pam',
    weight: 25,
    ru: 'Нет связанной сессии бастиона / тикета на изменения',
    en: 'No matching PAM/bastion session or change ticket found',
    kz: 'Байланысқан бастион сессиясы немесе өзгеріс тикеті жоқ',
  },
  {
    id: 'priv-account',
    weight: 20,
    ru: 'Затронута привилегированная учётная запись или критичный сервис (K8s / DB / AD)',
    en: 'Privileged account or critical asset involved (K8s / DB / AD)',
    kz: 'Артықшылықты аккаунт немесе критикалық сервис қатысады',
  },
  {
    id: 'repeat',
    weight: 15,
    ru: 'Повторяющиеся всплески / brute-force / сканирование за короткое окно',
    en: 'Repeated burst / brute-force / scan pattern in short window',
    kz: 'Қысқа уақытта қайталанатын шабуыл / brute-force үлгісі',
  },
  {
    id: 'known-fp',
    weight: -35,
    ru: 'Паттерн совпадает с известным легитимным процессом / базой FP',
    en: 'Matches verified legitimate automation or RAG FP memory',
    kz: 'Расталған легитимді процесс / RAG FP базасымен сәйкес келеді',
  },
  {
    id: 'authorized-admin',
    weight: -20,
    ru: 'Оператор подтверждён в allowlist и работал в рабочее окно',
    en: 'Operator verified in admin allowlist within approved window',
    kz: 'Оператор allowlist-те расталған және жұмыс терезесінде әрекет етті',
  },
];

export function SecurityToolkit({ lang, onNotify }: SecurityToolkitProps) {
  const [tab, setTab] = useState<ToolTab>('ioc');
  const [iocText, setIocText] = useState(DEFAULT_IOC_SAMPLE);
  const [selectedSplId, setSelectedSplId] = useState(SPL_TEMPLATES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedFactors, setCheckedFactors] = useState<string[]>([
    'ext-untrusted',
    'no-pam',
  ]);
  const [wazuhRule, setWazuhRule] = useState<WazuhPreset>(WAZUH_PRESETS[0]);

  const wazuhXml = useMemo(() => {
    const r = wazuhRule;
    const isCorr = Boolean(r.frequency.trim() && r.timeframe.trim());
    const attrs = [
      `id="${escapeXml(r.ruleId || '100100')}"`,
      `level="${escapeXml(r.level || '7')}"`,
      isCorr ? `frequency="${escapeXml(r.frequency)}"` : '',
      isCorr ? `timeframe="${escapeXml(r.timeframe)}"` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const lines: string[] = [];
    lines.push(`<group name="${escapeXml(r.group || 'custom,')}">`);
    lines.push(`  <rule ${attrs}>`);
    if (isCorr) {
      lines.push(`    <if_matched_sid>${escapeXml(r.ifSid || '5710')}</if_matched_sid>`);
      lines.push('    <same_source_ip />');
    } else if (r.ifSid.trim()) {
      lines.push(`    <if_sid>${escapeXml(r.ifSid.trim())}</if_sid>`);
    }
    if (r.match.trim()) {
      if (r.field.trim()) {
        lines.push(`    <field name="${escapeXml(r.field.trim())}" type="pcre2">${escapeXml(r.match.trim())}</field>`);
      } else {
        lines.push(`    <match type="pcre2">${escapeXml(r.match.trim())}</match>`);
      }
    }
    lines.push(`    <description>${escapeXml(r.description || 'Custom Wazuh detection rule')}</description>`);
    if (r.mitreId.trim()) {
      lines.push('    <mitre>');
      lines.push(`      <id>${escapeXml(r.mitreId.trim().toUpperCase())}</id>`);
      lines.push('    </mitre>');
    }
    lines.push('  </rule>');
    lines.push('</group>');
    return lines.join('\n');
  }, [wazuhRule]);

  const parsedIocs = useMemo(() => analyzeIocInput(iocText), [iocText]);
  const pivotSpl = useMemo(() => buildSplPivotQuery(parsedIocs), [parsedIocs]);
  const activeSpl = SPL_TEMPLATES.find((s) => s.id === selectedSplId) ?? SPL_TEMPLATES[0];

  const triageScore = useMemo(() => {
    const raw = TRIAGE_FACTORS.reduce(
      (sum, f) => (checkedFactors.includes(f.id) ? sum + f.weight : sum),
      20
    );
    return Math.max(0, Math.min(100, raw));
  }, [checkedFactors]);

  const triageVerdict = useMemo(() => {
    if (triageScore >= 70) {
      return {
        label: {
          ru: 'ЭСКАЛАЦИЯ / TRUE POSITIVE (HIGH)',
          en: 'ESCALATE / LIKELY TRUE POSITIVE',
          kz: 'ЭСКАЛАЦИЯ / TRUE POSITIVE (HIGH)',
        },
        action: {
          ru: 'Открыть кейс в DFIR-IRIS, собрать контекст сессий/процессов и уведомить ответственного.',
          en: 'Open a DFIR-IRIS case, pull session/process timeline, and notify the incident lead.',
          kz: 'DFIR-IRIS-те кейс ашып, сессия/процесс тарихын жинап, жауаптыға хабарлаңыз.',
        },
        color: 'text-rose-300 border-rose-400/40 bg-rose-500/12',
        bar: 'bg-rose-400',
      };
    }
    if (triageScore >= 40) {
      return {
        label: {
          ru: 'ПРОВЕРКА L1/L2 (ENRICH)',
          en: 'INVESTIGATE / ENRICH CONTEXT',
          kz: 'L1/L2 ТЕКСЕРІС (ENRICH)',
        },
        action: {
          ru: 'Проверить смежные логи (PAM/NGFW/EDR), уточнить легитимность у владельца хоста.',
          en: 'Cross-check related logs (PAM/NGFW/EDR) and confirm legitimacy with asset owner.',
          kz: 'Аралас логтарды (PAM/NGFW/EDR) тексеріп, хост иесінен растау алыңыз.',
        },
        color: 'text-amber-200 border-amber-400/40 bg-amber-500/12',
        bar: 'bg-amber-400',
      };
    }
    return {
      label: {
        ru: 'ВЕРОЯТНЫЙ FALSE POSITIVE',
        en: 'LIKELY FALSE POSITIVE',
        kz: 'ЫҚТИМАЛ FALSE POSITIVE',
      },
      action: {
        ru: 'Закрыть с комментарием-обоснованием и при повторении добавить безопасное исключение / запись в RAG.',
        en: 'Close with documented rationale and consider tuning or adding to FP memory if recurring.',
        kz: 'Негіздемемен жауып, қайталанса ережені баптауға немесе RAG FP базасына қосуға болады.',
      },
      color: 'text-emerald-200 border-emerald-400/40 bg-emerald-500/12',
      bar: 'bg-emerald-400',
    };
  }, [triageScore]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      onNotify(UI_TEXT.contact.copied[lang]);
      window.setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const toggleFactor = (id: string) => {
    setCheckedFactors((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const tabs: { id: ToolTab; label: string; icon: typeof Sparkles }[] = [
    {
      id: 'ioc',
      label: lang === 'en' ? '/ioc-defang' : '/ioc-defang',
      icon: ShieldAlert,
    },
    {
      id: 'spl',
      label: '/spl-library',
      icon: Code2,
    },
    {
      id: 'wazuh',
      label: '/wazuh-rule',
      icon: FileCode2,
    },
    {
      id: 'triage',
      label: '/triage-score',
      icon: Sliders,
    },
  ];

  return (
    <SpotlightCard accent="automation" className="p-4 sm:p-6">
      {/* Header Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`font-mono-tech flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="font-mono-tech flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>CLIENT-SIDE ONLY · 0 REQUESTS</span>
        </div>
      </div>

      {/* Tab 1: IOC Defanger & SPL Pivot */}
      {tab === 'ioc' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label className="font-mono-tech mb-2 block text-[11px] uppercase tracking-wider text-slate-400">
              {lang === 'ru'
                ? 'Вставьте IOC (IP, URL, Domain, Email, Hash, CVE)'
                : lang === 'kz'
                  ? 'IOC енгізіңіз (IP, URL, Domain, Email, Hash, CVE)'
                  : 'Paste IOCs (IP, URL, Domain, Email, Hash, CVE)'}
            </label>
            <textarea
              value={iocText}
              onChange={(e) => setIocText(e.target.value)}
              rows={7}
              className="font-mono-tech w-full rounded-xl border border-white/12 bg-[#05070b] p-3 text-xs leading-relaxed text-slate-100 outline-none transition focus:border-emerald-400/50"
              placeholder="203.0.113.10, https://bad.example.invalid"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    'defanged-all',
                    parsedIocs.map((i) => i.defanged).join('\n')
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-slate-200"
              >
                {copiedId === 'defanged-all' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {lang === 'ru' ? 'Копировать defanged' : lang === 'kz' ? 'Defanged көшіру' : 'Copy defanged'}
              </button>
              <button
                type="button"
                onClick={() => setIocText(DEFAULT_IOC_SAMPLE)}
                className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/[0.1]"
              >
                {lang === 'ru' ? 'Демо-набор' : lang === 'kz' ? 'Демо үлгі' : 'Reset sample'}
              </button>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {parsedIocs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-xs text-slate-500">
                  {lang === 'ru' ? 'Нет распознанных индикаторов' : 'No indicators detected'}
                </div>
              ) : (
                parsedIocs.map((item) => (
                  <div
                    key={`${item.kind}-${item.raw}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-tech rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            item.kind === 'CVE'
                              ? 'bg-rose-500/20 text-rose-300'
                              : item.isPrivateIp
                                ? 'bg-amber-500/20 text-amber-200'
                                : item.kind === 'Unknown'
                                  ? 'bg-slate-600/30 text-slate-300'
                                  : 'bg-sky-500/20 text-sky-300'
                          }`}
                        >
                          {item.kind}
                          {item.isPrivateIp ? ' · PRIV' : ''}
                        </span>
                        <span className="font-mono-tech truncate text-xs text-white">
                          {item.defanged}
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">{item.note}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Auto-built SPL pivot */}
            <div className="rounded-xl border border-white/10 bg-[#05070b] p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300">
                  Auto-generated SPL Pivot Query
                </span>
                <button
                  type="button"
                  onClick={() => copyText('pivot-spl', pivotSpl)}
                  className="font-mono-tech inline-flex items-center gap-1 rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-200 hover:bg-white/[0.1]"
                >
                  {copiedId === 'pivot-spl' ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {UI_TEXT.common.copy[lang]}
                </button>
              </div>
              <pre className="font-mono-tech whitespace-pre-wrap break-words text-[11px] leading-relaxed text-sky-200">
                {pivotSpl}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: SPL Detection Library */}
      {tab === 'spl' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {SPL_TEMPLATES.map((tpl) => {
              const active = tpl.id === activeSpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedSplId(tpl.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-sky-400/50 bg-sky-500/12'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-mono-tech rounded bg-white/8 px-1.5 py-0.5 text-[9px] font-bold text-slate-200">
                      {tpl.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-sky-300">{tpl.mitre}</span>
                  </div>
                  <div className="text-xs font-semibold text-white">{tpl.title[lang]}</div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#05070b] p-4 lg:col-span-8">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{activeSpl.title[lang]}</div>
                  <p className="mt-0.5 text-xs text-slate-400">{activeSpl.description[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(activeSpl.id, activeSpl.query)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-slate-200"
                >
                  {copiedId === activeSpl.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {UI_TEXT.common.copy[lang]}
                </button>
              </div>
              <pre className="font-mono-tech mt-3 overflow-x-auto rounded-lg border border-white/8 bg-black/50 p-3.5 text-[11.5px] leading-relaxed text-emerald-200">
                {activeSpl.query}
              </pre>
            </div>
            <div className="mt-3 font-mono-tech text-[10px] text-slate-500">
              * Sanitized templates — adapt index names, sourcetypes, and allowlists to your environment.
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Wazuh local_rules.xml Generator */}
      {tab === 'wazuh' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap gap-1.5">
              {WAZUH_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setWazuhRule(p)}
                  className={`font-mono-tech rounded-lg border px-2.5 py-1 text-[10.5px] font-semibold transition ${
                    wazuhRule.id === p.id
                      ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">RULE ID</span>
                <input
                  value={wazuhRule.ruleId}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, ruleId: e.target.value })}
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">LEVEL (0-15)</span>
                <input
                  value={wazuhRule.level}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, level: e.target.value })}
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">IF_SID</span>
                <input
                  value={wazuhRule.ifSid}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, ifSid: e.target.value })}
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">MITRE ID</span>
                <input
                  value={wazuhRule.mitreId}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, mitreId: e.target.value })}
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">FREQ</span>
                <input
                  value={wazuhRule.frequency}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, frequency: e.target.value })}
                  placeholder="opt"
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">TIME (s)</span>
                <input
                  value={wazuhRule.timeframe}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, timeframe: e.target.value })}
                  placeholder="opt"
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">FIELD</span>
                <input
                  value={wazuhRule.field}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, field: e.target.value })}
                  placeholder="opt (e.g. file)"
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
              <label className="col-span-2 block">
                <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">MATCH (PCRE2)</span>
                <input
                  value={wazuhRule.match}
                  onChange={(e) => setWazuhRule({ ...wazuhRule, match: e.target.value })}
                  placeholder="regex pattern"
                  className="font-mono-tech w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono-tech mb-1 block text-[10px] text-slate-400">DESCRIPTION</span>
              <input
                value={wazuhRule.description}
                onChange={(e) => setWazuhRule({ ...wazuhRule, description: e.target.value })}
                className="w-full rounded-lg border border-white/12 bg-[#05070b] px-2.5 py-1.5 text-xs text-white outline-none focus:border-sky-400/50"
              />
            </label>
          </div>

          <div className="flex flex-col justify-between gap-3 lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#05070b] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300">
                  /var/ossec/etc/rules/local_rules.xml
                </span>
                <button
                  type="button"
                  onClick={() => copyText('wazuh-xml', wazuhXml)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-slate-200"
                >
                  {copiedId === 'wazuh-xml' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {UI_TEXT.common.copy[lang]} XML
                </button>
              </div>
              <pre className="font-mono-tech whitespace-pre-wrap break-words rounded-lg border border-white/8 bg-black/50 p-3.5 text-[11.5px] leading-relaxed text-sky-200">
                {wazuhXml}
              </pre>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#05070b] p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-emerald-300">
                  {lang === 'ru'
                    ? 'Команда проверки правила'
                    : lang === 'kz'
                      ? 'Ережені тексеру командасы'
                      : 'Validate Rule Command'}
                </span>
                <button
                  type="button"
                  onClick={() => copyText('wazuh-test', '/var/ossec/bin/wazuh-logtest')}
                  className="font-mono-tech text-[10px] text-slate-400 hover:text-white"
                >
                  {UI_TEXT.common.copy[lang]}
                </button>
              </div>
              <code className="font-mono-tech text-xs text-slate-200">
                /var/ossec/bin/wazuh-logtest
              </code>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Alert Triage Risk Matrix */}
      {tab === 'triage' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            {TRIAGE_FACTORS.map((f) => {
              const checked = checkedFactors.includes(f.id);
              const isPos = f.weight > 0;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFactor(f.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                    checked
                      ? isPos
                        ? 'border-rose-400/40 bg-rose-500/10'
                        : 'border-emerald-400/40 bg-emerald-500/10'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                        checked
                          ? 'border-white bg-white text-slate-950'
                          : 'border-white/25 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-xs text-slate-200">{f[lang]}</span>
                  </div>
                  <span
                    className={`font-mono-tech shrink-0 text-[11px] font-bold ${
                      isPos ? 'text-rose-300' : 'text-emerald-300'
                    }`}
                  >
                    {isPos ? `+${f.weight}` : f.weight}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#05070b] p-5 lg:col-span-5">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-400">
                {lang === 'ru' ? 'Итоговый индекс риска' : lang === 'kz' ? 'Қорытынды тәуекел индексі' : 'Computed Triage Risk'}
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold text-white">
                  {triageScore}
                </span>
                <span className="font-mono-tech text-sm text-slate-500">/ 100</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${triageVerdict.bar}`}
                  style={{ width: `${triageScore}%` }}
                />
              </div>
              <div className={`mt-4 inline-flex rounded-lg border px-3 py-1.5 font-mono-tech text-[11px] font-bold ${triageVerdict.color}`}>
                {triageVerdict.label[lang]}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {triageVerdict.action[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCheckedFactors([])}
              className="mt-4 w-full rounded-lg border border-white/12 bg-white/[0.04] py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.08]"
            >
              {lang === 'ru' ? 'Сбросить факторы' : lang === 'kz' ? 'Тазарту' : 'Reset factors'}
            </button>
          </div>
        </div>
      )}
    </SpotlightCard>
  );
}
