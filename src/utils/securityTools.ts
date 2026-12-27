export type IocKind =
  | 'IPv4'
  | 'URL'
  | 'Email'
  | 'Domain'
  | 'SHA-256'
  | 'SHA-1'
  | 'MD5'
  | 'CVE'
  | 'Unknown';

export interface ParsedIoc {
  raw: string;
  defanged: string;
  kind: IocKind;
  isPrivateIp?: boolean;
  note: string;
}

const IPV4_RE = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const URL_RE = /^(?:https?|hxxps?):\/\/\S+$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOMAIN_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;
const SHA256_RE = /^[a-f0-9]{64}$/i;
const SHA1_RE = /^[a-f0-9]{40}$/i;
const MD5_RE = /^[a-f0-9]{32}$/i;
const CVE_RE = /^CVE-\d{4}-\d{4,7}$/i;

function isValidIpv4(value: string): boolean {
  if (!IPV4_RE.test(value)) return false;
  return value.split('.').every((octet) => {
    const n = Number(octet);
    return n >= 0 && n <= 255;
  });
}

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts[0] === 10) return true;
  if (parts[0] === 127) return true;
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  if (parts[0] === 192 && parts[1] === 168) return true;
  if (parts[0] === 169 && parts[1] === 254) return true;
  return false;
}

export function defangText(value: string): string {
  return value
    .replace(/^https:\/\//i, 'hxxps://')
    .replace(/^http:\/\//i, 'hxxp://')
    .replace(/\./g, '[.]')
    .replace(/@/g, '[@]');
}

export function refangText(value: string): string {
  return value
    .replace(/^hxxps:\/\//i, 'https://')
    .replace(/^hxxp:\/\//i, 'http://')
    .replace(/\[\.\]/g, '.')
    .replace(/\[@\]/g, '@')
    .replace(/\(dot\)/gi, '.');
}

export function analyzeIocInput(rawInput: string): ParsedIoc[] {
  const tokens = rawInput
    .split(/[\s,;]+/)
    .map((t) => t.trim().replace(/^["'`(<[]+|["'`)>\]]+$/g, ''))
    .filter(Boolean);

  const unique = Array.from(new Set(tokens));

  return unique.map((raw) => {
    const clean = refangText(raw);

    if (CVE_RE.test(clean)) {
      return {
        raw: clean.toUpperCase(),
        defanged: clean.toUpperCase(),
        kind: 'CVE',
        note: 'Vulnerability ID — check EPSS, CISA KEV & affected asset version',
      };
    }
    if (SHA256_RE.test(clean)) {
      return {
        raw: clean.toLowerCase(),
        defanged: clean.toLowerCase(),
        kind: 'SHA-256',
        note: 'File hash — pivot across EDR / SIEM / VT',
      };
    }
    if (SHA1_RE.test(clean)) {
      return {
        raw: clean.toLowerCase(),
        defanged: clean.toLowerCase(),
        kind: 'SHA-1',
        note: 'Legacy hash — prefer SHA-256 when available',
      };
    }
    if (MD5_RE.test(clean)) {
      return {
        raw: clean.toLowerCase(),
        defanged: clean.toLowerCase(),
        kind: 'MD5',
        note: 'Weak hash — verify with SHA-256 if possible',
      };
    }
    if (URL_RE.test(clean)) {
      return {
        raw: clean,
        defanged: defangText(clean),
        kind: 'URL',
        note: 'Defanged for safe sharing in tickets / IRIS / chat',
      };
    }
    if (EMAIL_RE.test(clean)) {
      return {
        raw: clean,
        defanged: defangText(clean),
        kind: 'Email',
        note: 'Check SPF / DKIM / DMARC & sender infrastructure',
      };
    }
    if (isValidIpv4(clean)) {
      const priv = isPrivateIpv4(clean);
      return {
        raw: clean,
        defanged: defangText(clean),
        kind: 'IPv4',
        isPrivateIp: priv,
        note: priv ? 'RFC1918 / Private / Loopback — internal host' : 'Public IPv4 — enrich via TI / ASN / firewall logs',
      };
    }
    if (DOMAIN_RE.test(clean)) {
      return {
        raw: clean.toLowerCase(),
        defanged: defangText(clean.toLowerCase()),
        kind: 'Domain',
        note: 'Check passive DNS, CT logs & JA3/SNI sessions',
      };
    }
    return {
      raw,
      defanged: defangText(raw),
      kind: 'Unknown',
      note: 'Custom string / artifact — inspect manually',
    };
  });
}

export function buildSplPivotQuery(items: ParsedIoc[]): string {
  const searchable = items.filter((i) => i.kind !== 'Unknown' && i.kind !== 'CVE').slice(0, 12);
  if (searchable.length === 0) {
    return 'index=* earliest=-24h@h | head 50';
  }
  const terms = searchable.map((i) => `"${i.raw.replace(/"/g, '')}"`).join(' OR ');
  return `index=* earliest=-7d@d (${terms})
| stats count earliest(_time) as first_seen latest(_time) as last_seen values(sourcetype) as sourcetypes by index, host
| convert ctime(first_seen) ctime(last_seen)
| sort - count`;
}
