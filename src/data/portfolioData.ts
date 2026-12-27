import type {
  CertificateItem,
  DeckModeData,
  ExperienceItem,
  Lang,
  ProjectItem,
  SkillGroup,
  SocialLinkItem,
  SplTemplate,
} from '../types/portfolio';

/**
 * =========================================================================
 *  ЦЕНТРАЛЬНЫЙ КОНФИГ ПОРТФОЛИО
 *  Чтобы заменить демо-данные на свои (компании, email, telegram, ссылки,
 *  сканы сертификатов и PDF-резюме), просто отредактируйте этот файл.
 *  PDF-файлы положите в папку /public/cv/ с именами ниже.
 * =========================================================================
 */

export const PROFILE = {
  monogram: 'UO',
  domain: 'ulyqbek.sec',
  name: {
    kz: 'Ұлықбек Озғанбай',
    ru: 'Улыкбек Озганбай',
    en: 'Ulyqbek Ozganbai',
  },
  role: {
    ru: 'SIEM Engineer · SOC Analyst · Security Automation',
    en: 'SIEM Engineer · SOC Analyst · Security Automation',
    kz: 'SIEM-инженер · SOC-аналитик · Қауіпсіздік автоматизациясы',
  },
  shortRole: {
    ru: 'SIEM Engineer & SOC',
    en: 'SIEM Engineer & SOC',
    kz: 'SIEM & SOC инженері',
  },
  status: {
    ru: 'Открыт к предложениям · Астана',
    en: 'Open to opportunities · Astana',
    kz: 'Ұсыныстарға ашық · Астана',
  },
  location: {
    ru: 'Астана, Казахстан',
    en: 'Astana, Kazakhstan',
    kz: 'Астана, Қазақстан',
  },
  timezone: 'Asia/Almaty', // UTC+5 (Astana)
  email: 'ulykbek060706@gmail.com',
  telegram: '@uula72',
  cvFiles: {
    ru: '/cv/Ulyqbek_Ozganbai_CV_RU.pdf',
    en: '/cv/Ulyqbek_Ozganbai_CV_EN.pdf',
    kz: '/cv/Ulyqbek_Ozganbai_CV_KZ.pdf',
  } as Record<Lang, string>,
  heroLead: {
    ru: 'Проектирую отказоустойчивые SIEM-контуры на Splunk ES, пишу корреляции по MITRE ATT&CK и строю AI-пайплайны триажа (AutoSOC), которые снимают шум с дежурной смены.',
    en: 'I engineer resilient Splunk ES multi-contour pipelines, craft MITRE-mapped detections, and build AI-assisted AutoSOC triage workflows that cut alert fatigue.',
    kz: 'Splunk ES негізіндегі тұрақты SIEM контурларын жобалаймын, MITRE ATT&CK бойынша корреляциялар жазамын және кезекші ауысымның шуын азайтатын AutoSOC пайплайндарын құрамын.',
  },
  aboutCols: {
    ru: [
      'Работаю инженером по кибербезопасности (Engineer Cybersecurity): выстраиваю и поддерживаю защищённую инфраструктуру, настраиваю мониторинг и обнаружение угроз, провожу расследование инцидентов и снижаю реальные риски для корпоративных и облачных систем.',
      'Сочетаю инженерную защиту с автоматизацией — связываю SIEM, очереди, RAG-базу False Positive и DFIR-IRIS, чтобы команда быстрее реагировала на реальные угрозы, параллельно развиваясь в анализе уязвимостей и offensive-лабораториях.',
    ],
    en: [
      'I work as a Cybersecurity Engineer: building and securing enterprise and cloud infrastructure, designing threat monitoring and detection logic, investigating security incidents, and reducing real-world operational risk.',
      'I combine defensive engineering with automation — integrating SIEM, message queues, RAG false-positive memory, and DFIR-IRIS to speed up response, while growing in vulnerability assessment and offensive labs.',
    ],
    kz: [
      'Киберқауіпсіздік инженері (Engineer Cybersecurity) болып жұмыс істеймін: корпоративтік және бұлтты инфрақұрылымды қорғаймын, қауіп-қатерді бақылау мен анықтау жүйелерін дамытамын, инциденттерді тергеп, нақты тәуекелдерді азайтамын.',
      'Инженерлік қорғанысты автоматизациямен ұштастырамын — SIEM, кезектер, RAG False Positive жады және DFIR-IRIS жүйелерін байланыстыра отырып, осалдықтарды талдау мен offensive-зертханаларда тәжірибе жинаймын.',
    ],
  },
};

export const HERO_METRICS = [
  {
    value: '1,000+',
    label: {
      ru: 'правил ESCU адаптировано',
      en: 'ESCU rules tuned',
      kz: 'ESCU ережесі бапталды',
    },
  },
  {
    value: '35%↓',
    label: {
      ru: 'нагрузка планировщика SH',
      en: 'scheduler load reduced',
      kz: 'SH жүктемесі азайды',
    },
  },
  {
    value: '0',
    label: {
      ru: 'пропущенных поисков',
      en: 'skipped searches',
      kz: 'жіберіп алынған іздеу',
    },
  },
  {
    value: '24/7',
    label: {
      ru: 'AutoSOC · RAG · IRIS',
      en: 'AutoSOC · RAG · IRIS',
      kz: 'AutoSOC · RAG · IRIS',
    },
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@uula72',
    url: 'https://t.me/uula72',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/ozganbai-ulyqbek-3238b029b',
    url: 'https://www.linkedin.com/in/ozganbai-ulyqbek-3238b029b/',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Ulyqqbekk',
    url: 'https://github.com/Ulyqqbekk',
  },
  {
    id: 'tryhackme',
    label: 'HTB / THM',
    handle: 'Lab Profile',
    url: 'https://academy.hackthebox.com/',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'ulykbek060706@gmail.com',
    url: 'mailto:ulykbek060706@gmail.com',
  },
];

export const DECK_MODES: Record<'defense' | 'automation' | 'offense', DeckModeData> = {
  defense: {
    id: 'defense',
    label: {
      ru: 'Blue Defense · SIEM & SOC',
      en: 'Blue Defense · SIEM & SOC',
      kz: 'Blue Defense · SIEM & SOC',
    },
    shortLabel: 'SIEM',
    badge: {
      ru: 'LIVE TELEMETRY SIMULATION',
      en: 'LIVE TELEMETRY SIMULATION',
      kz: 'LIVE ТЕЛЕМЕТРИЯ СИМУЛЯЦИЯСЫ',
    },
    description: {
      ru: 'Многоконтурный сбор, нормализация, балансировка нагрузки и корреляция привилегированных действий.',
      en: 'Multi-contour ingestion, normalization, load-balanced forwarding, and identity-aware correlation.',
      kz: 'Көпконтурлы жинау, нормализация, жүктемені теңестіру және артықшылықты әрекеттерді корреляциялау.',
    },
    metrics: [
      { label: 'INGEST', value: 'MULTI-CONTOUR' },
      { label: 'SKIP_RATE', value: '0.00%' },
      { label: 'RULES', value: 'ESCU + IB' },
    ],
    layers: [
      {
        id: 'sources',
        code: 'L1 // COLLECT',
        title: {
          ru: 'Источники событий',
          en: 'Telemetry Sources',
          kz: 'Телеметрия көздері',
        },
        subtitle: {
          ru: 'Linux · Win · K8s · NGFW · Cloud',
          en: 'Linux · Win · K8s · NGFW · Cloud',
          kz: 'Linux · Win · K8s · NGFW · Cloud',
        },
        tags: ['Syslog', 'UF', 'Auditd', 'PAM'],
        status: 'ACTIVE',
      },
      {
        id: 'routing',
        code: 'L2 // FORWARD',
        title: {
          ru: 'HF & S3 Cold Archive',
          en: 'HF & S3 Cold Archive',
          kz: 'HF & S3 Архив',
        },
        subtitle: {
          ru: 'AutoLB · Swap · Immutable S3',
          en: 'AutoLB · Swap · Immutable S3',
          kz: 'AutoLB · Swap · Immutable S3',
        },
        tags: ['TLS', 'NDJSON', 'GZIP'],
        status: 'HEALTHY',
      },
      {
        id: 'correlate',
        code: 'L3 // DETECT',
        title: {
          ru: 'Splunk ES & ESCU',
          en: 'Splunk ES & ESCU',
          kz: 'Splunk ES & ESCU',
        },
        subtitle: {
          ru: 'MITRE ATT&CK · Risk-Based Alerting',
          en: 'MITRE ATT&CK · Risk-Based Alerting',
          kz: 'MITRE ATT&CK · Risk-Based Alerting',
        },
        tags: ['RBA', 'Correlation', 'SPL'],
        status: '0 SKIP',
      },
    ],
    terminalLines: [
      'index=security_contour sourcetype=linux:audit "sudo"',
      '| join type=left sid [ search sourcetype=bastion:audit ]',
      '| eval actor=coalesce(sso_user, "UNMAPPED_SESSION")',
      '| stats count values(cmd) by host, actor, severity',
      '>> status: CORRELATED | risk_object=actor | err=0',
    ],
  },
  automation: {
    id: 'automation',
    label: {
      ru: 'AutoSOC · SOAR & RAG',
      en: 'AutoSOC · SOAR & RAG',
      kz: 'AutoSOC · SOAR & RAG',
    },
    shortLabel: 'AUTO',
    badge: {
      ru: 'AUTOSOC TRIAGE PIPELINE',
      en: 'AUTOSOC TRIAGE PIPELINE',
      kz: 'AUTOSOC ТРИАЖ ПАЙПЛАЙНЫ',
    },
    description: {
      ru: 'Webhook → очередь → дедупликация → RAG-поиск похожих FP → LLM-обогащение → кейс в DFIR-IRIS.',
      en: 'Webhook → queue → deduplication → RAG FP similarity search → LLM enrichment → DFIR-IRIS case.',
      kz: 'Webhook → кезек → дедупликация → ұқсас FP іздеу (RAG) → LLM байыту → DFIR-IRIS кейсі.',
    },
    metrics: [
      { label: 'DEDUP', value: 'REDIS TTL' },
      { label: 'MEMORY', value: 'QDRANT RAG' },
      { label: 'CASE_OPS', value: 'DFIR-IRIS' },
    ],
    layers: [
      {
        id: 'ingest',
        code: 'P1 // QUEUE',
        title: {
          ru: 'Webhook & RabbitMQ',
          en: 'Webhook & RabbitMQ',
          kz: 'Webhook & RabbitMQ',
        },
        subtitle: {
          ru: 'Буферизация всплесков High/Critical',
          en: 'Burst buffering for High/Critical alerts',
          kz: 'High/Critical алерттерін буферлеу',
        },
        tags: ['Webhook', 'AMQP', 'Redis'],
        status: 'STREAMING',
      },
      {
        id: 'rag',
        code: 'P2 // ENRICH',
        title: {
          ru: 'Qdrant RAG & LLM Triage',
          en: 'Qdrant RAG & LLM Triage',
          kz: 'Qdrant RAG & LLM Триаж',
        },
        subtitle: {
          ru: 'Сравнение с историей False Positive',
          en: 'Similarity check against verified FP history',
          kz: 'Тексерілген FP тарихымен салыстыру',
        },
        tags: ['Vector DB', 'TP/FP %', 'MITRE'],
        status: 'SCORING',
      },
      {
        id: 'iris',
        code: 'P3 // RESPOND',
        title: {
          ru: 'DFIR-IRIS & Notify',
          en: 'DFIR-IRIS & Notify',
          kz: 'DFIR-IRIS & Хабарлама',
        },
        subtitle: {
          ru: 'Автосоздание алертов и эскалация',
          en: 'Structured alerts & analyst escalation',
          kz: 'Құрылымды алерттер мен эскалация',
        },
        tags: ['IRIS API', 'Telegram', 'SLA'],
        status: 'SYNCED',
      },
    ],
    terminalLines: [
      '[soar] webhook received: rule="Privilege Escalation"',
      '[redis] dedup_key=sha256(host+user+rule) -> NEW',
      '[qdrant] top_match=0.21 (no known FP pattern)',
      '[triage] verdict=INVESTIGATE | confidence=88%',
      '>> [dfir-iris] alert created + analyst notified',
    ],
  },
  offense: {
    id: 'offense',
    label: {
      ru: 'Offense & Labs · Vuln Audit',
      en: 'Offense & Labs · Vuln Audit',
      kz: 'Offense & Labs · Осалдық аудиті',
    },
    shortLabel: 'LABS',
    badge: {
      ru: 'AUTHORIZED ASSESSMENT MODE',
      en: 'AUTHORIZED ASSESSMENT MODE',
      kz: 'АВТОРИЗАЦИЯЛАНҒАН СТЕНД РЕЖИМІ',
    },
    description: {
      ru: 'Проверка защищённости на авторизованных стендах, валидация сработок SIEM и разбор уязвимостей.',
      en: 'Authorized lab assessments, detection validation (purple-team mindset), and vulnerability triage.',
      kz: 'Авторизацияланған стендтердегі тексеріс, SIEM детекцияларын валидациялау және осалдықтарды талдау.',
    },
    metrics: [
      { label: 'SCANS', value: 'OPENVAS' },
      { label: 'LABS', value: 'HTB / OTW' },
      { label: 'MINDSET', value: 'PURPLE' },
    ],
    layers: [
      {
        id: 'enum',
        code: 'O1 // DISCOVER',
        title: {
          ru: 'Инвентаризация и сканирование',
          en: 'Discovery & Vuln Scanning',
          kz: 'Инвентаризация және сканерлеу',
        },
        subtitle: {
          ru: 'Nmap · OpenVAS / Greenbone · Trivy',
          en: 'Nmap · OpenVAS / Greenbone · Trivy',
          kz: 'Nmap · OpenVAS / Greenbone · Trivy',
        },
        tags: ['TCP/UDP', 'CVE', 'CVSS'],
        status: 'SCOPED',
      },
      {
        id: 'web',
        code: 'O2 // TEST',
        title: {
          ru: 'Web & Linux Labs',
          en: 'Web & Linux Labs',
          kz: 'Web & Linux зертханасы',
        },
        subtitle: {
          ru: 'Burp Suite · OWASP · OverTheWire',
          en: 'Burp Suite · OWASP · OverTheWire',
          kz: 'Burp Suite · OWASP · OverTheWire',
        },
        tags: ['HTB', 'Bandit', 'PrivEsc'],
        status: 'PRACTICE',
      },
      {
        id: 'validate',
        code: 'O3 // HARDEN',
        title: {
          ru: 'Purple Team Feedback',
          en: 'Purple Team Feedback',
          kz: 'Purple Team кері байланыс',
        },
        subtitle: {
          ru: 'Укрепление правил обнаружения и FP-проверка',
          en: 'Closing gaps in rules & verifying real exposure',
          kz: 'Детекция ережелерін күшейту және FP тексеру',
        },
        tags: ['Mitigation', 'CIS', 'Retest'],
        status: 'VERIFIED',
      },
    ],
    terminalLines: [
      '[lab] target=isolated-bench | scope=AUTHORIZED',
      '[gvm] report parsed -> verifying CVSS >= 7.0',
      '[check] separating real exposure vs false positive',
      '[purple] mapped finding -> MITRE T1068 / T1190',
      '>> output: hardening steps + SIEM rule check',
    ],
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'isv-central-asia',
    company: 'ISV Central Asia',
    monogram: 'ISV',
    accent: 'defense',
    current: true,
    meta: {
      ru: 'Полный день · Астана, Казахстан',
      en: 'Full-time · Astana, Kazakhstan',
      kz: 'Толық жұмыс күні · Астана, Қазақстан',
    },
    summary: {
      ru: 'Эксплуатация и развитие решений информационной безопасности, мониторинг событий в SIEM, корреляция инцидентов и автоматизация процессов SOC.',
      en: 'Operating and improving cybersecurity platforms, SIEM monitoring and correlation engineering, and SOC workflow automation.',
      kz: 'Ақпараттық қауіпсіздік шешімдерін пайдалану мен дамыту, SIEM мониторингі, инциденттерді корреляциялау және SOC процестерін автоматтандыру.',
    },
    roles: [
      {
        title: {
          ru: 'Engineer Cybersecurity',
          en: 'Engineer Cybersecurity',
          kz: 'Engineer Cybersecurity',
        },
        period: {
          ru: 'Октябрь 2026 – н.в.',
          en: 'Oct 2026 – Present',
          kz: 'Қазан 2026 – қазір',
        },
        bullets: {
          ru: [
            'Поддержка и тюнинг распределённой инфраструктуры Splunk Enterprise Security (Heavy Forwarders, кластер индексаторов, маршрутизация логов).',
            'Эксплуатация и настройка Wazuh SIEM/XDR: менеджер, индексатор, дашборд, агенты, кастомные правила/декодеры, FIM, SCA и контроль поступления алертов.',
            'Разработка и оптимизация корреляционных правил по MITRE ATT&CK, снижение ложных срабатываний и нагрузки на планировщик.',
            'Интеграция и автоматизация процессов триажа и реагирования (RabbitMQ, Redis, Qdrant RAG, DFIR-IRIS, Python).',
            'Контроль покрытия источниками логов (Linux, Kubernetes, Cloud Audit, FortiGate, Teleport) и аудит безопасности инфраструктуры.',
          ],
          en: [
            'Operating and tuning distributed Splunk Enterprise Security infrastructure (Heavy Forwarders, indexer cluster, contour log routing).',
            'Administering and tuning Wazuh SIEM/XDR: manager, indexer, dashboard, agents, custom rules/decoders, FIM, SCA, and alert ingestion health.',
            'Developing and optimizing MITRE ATT&CK correlation rules, reducing false positives and scheduler overhead.',
            'Automating alert triage and incident response workflows (RabbitMQ, Redis, Qdrant RAG, DFIR-IRIS, Python).',
            'Monitoring log-source coverage across Linux, Kubernetes, Cloud Audit, FortiGate, and Teleport environments.',
          ],
          kz: [
            'Таратылған Splunk Enterprise Security инфрақұрылымын қолдау және баптау (Heavy Forwarders, индексатор кластері, лог маршруттау).',
            'Wazuh SIEM/XDR жүйесін пайдалану және баптау: manager, indexer, dashboard, агенттер, кастомды ережелер/декодерлер, FIM, SCA және алерт түсуін бақылау.',
            'MITRE ATT&CK бойынша корреляция ережелерін әзірлеу және оңтайландыру, False Positive пен жүктемені азайту.',
            'Триаж бен инциденттерге әрекет ету процестерін автоматтандыру (RabbitMQ, Redis, Qdrant RAG, DFIR-IRIS, Python).',
            'Linux, Kubernetes, Cloud Audit, FortiGate және Teleport лог көздерінің қамтылуын бақылау.',
          ],
        },
      },
    ],
    stack: ['Splunk ES', 'Wazuh', 'ESCU', 'SPL', 'Python', 'DFIR-IRIS', 'FortiGate', 'Kubernetes', 'Teleport'],
  },
  {
    id: 'enterprise-soc',
    company: 'Enterprise Multi-Contour SOC', // <- замените на название компании (или оставьте под NDA)
    monogram: 'ES',
    accent: 'defense',
    current: true,
    meta: {
      ru: 'Полный день · Астана · Опыт под NDA',
      en: 'Full-time · Astana · NDA-safe summary',
      kz: 'Толық жұмыс күні · Астана · NDA аясында',
    },
    summary: {
      ru: 'Построение, стабилизация и развитие распределённой инфраструктуры Splunk Enterprise Security и корреляционных правил для нескольких изолированных контуров.',
      en: 'Designing, stabilizing, and scaling a distributed Splunk Enterprise Security stack and detection rules across multiple isolated security contours.',
      kz: 'Бірнеше оқшауланған қауіпсіздік контуры үшін Splunk Enterprise Security инфрақұрылымын және корреляция ережелерін дамыту.',
    },
    roles: [
      {
        title: {
          ru: 'SIEM / SOC Engineer',
          en: 'SIEM / SOC Engineer',
          kz: 'SIEM / SOC инженері',
        },
        period: {
          ru: '2025 – н.в.',
          en: '2025 – Present',
          kz: '2025 – қазір',
        },
        bullets: {
          ru: [
            'Тюнинг Heavy Forwarders (autoBatch, autoLB, таймауты, swap/OOM защита) — устранение зависаний очередей и потерь событий при пиках 24/7.',
            'Адаптация и аудит 1 000+ правил ESCU с маппингом на MITRE ATT&CK, чистка пустых Data Models и снижение нагрузки планировщика SH примерно на 35% (0 пропусков).',
            'Разработка корреляций повышения привилегий с join по audit-сессиям Zero-Trust бастиона (привязка ОС-действий к реальному SSO-пользователю).',
            'Настройка холодного S3-архива (NDJSON + GZIP, TLS CA) и сверка покрытия логами под нормативные требования (аудит молчащих источников и маршрутизации).',
          ],
          en: [
            'Tuned Heavy Forwarders (autoBatch, autoLB, timeouts, swap/OOM protection) to eliminate queue stalls and ingestion drops under 24/7 load.',
            'Curated and mapped 1,000+ ESCU rules to MITRE ATT&CK, disabled unused Data Model accelerations, cutting Search Head load by ~35% with 0 skipped searches.',
            'Built identity-aware privilege escalation correlations joining Linux audit logs with Zero-Trust bastion sessions to attribute OS actions to real SSO users.',
            'Configured immutable S3 cold archiving (NDJSON + GZIP, TLS CA) and ran compliance log-coverage reconciliations across dozens of asset classes.',
          ],
          kz: [
            'Heavy Forwarder баптауы (autoBatch, autoLB, тайм-ауттар, swap/OOM қорғау) — 24/7 жүктемедегі кідірістер мен оқиға жоғалуын жою.',
            '1 000+ ESCU ережесін MITRE ATT&CK бойынша бейімдеу, бос Data Model-дерді өшіру және SH жүктемесін ~35% азайту (0 skipped).',
            'Linux audit логтарын Zero-Trust бастион сессияларымен біріктіріп, нақты SSO-пайдаланушыға байлайтын корреляция жасау.',
            'S3 суық архивін баптау (NDJSON + GZIP, TLS CA) және нормативтік талаптарға сай лог қамтылуын тексеру.',
          ],
        },
      },
    ],
    stack: ['Splunk ES', 'ESCU', 'SPL', 'Linux', 'FortiGate', 'Kubernetes', 'Teleport', 'S3 / Cloud'],
  },
  {
    id: 'autosoc-eng',
    company: 'Security Automation & SOAR Initiative',
    monogram: 'AS',
    accent: 'automation',
    current: true,
    meta: {
      ru: 'Внутренний проект · AutoSOC Pipeline',
      en: 'Internal Initiative · AutoSOC Pipeline',
      kz: 'Ішкі жоба · AutoSOC пайплайны',
    },
    summary: {
      ru: 'Автоматизация L1/L2 триажа алертов: снижение времени первичной реакции, дедупликация шума и память проверенных False Positive.',
      en: 'Automating L1/L2 alert triage: faster initial response, smart noise deduplication, and long-term False Positive memory.',
      kz: 'L1/L2 алерт триажын автоматтандыру: бастапқы реакцияны жеделдету, шуды дедупликациялау және False Positive жады.',
    },
    roles: [
      {
        title: {
          ru: 'SOC Automation Builder',
          en: 'SOC Automation Builder',
          kz: 'SOC автоматизация инженері',
        },
        period: {
          ru: '2025 – н.в.',
          en: '2025 – Present',
          kz: '2025 – қазір',
        },
        bullets: {
          ru: [
            'Сборка конвейера Splunk Webhook → RabbitMQ → Orchestrator → Redis (dedup) → Qdrant (RAG) → LLM triage → DFIR-IRIS / Telegram.',
            'Стандартизация карточек инцидентов и заметок в DFIR-IRIS, разделение по клиентам и массовая синхронизация закрытых False Positive.',
            'Интеграция проверок контекста (сетевые интерфейсы периметра, авторизованные админы, критичность СУБД/K8s) для снижения ошибочных эскалаций.',
          ],
          en: [
            'Assembled an event pipeline: Splunk Webhook → RabbitMQ → Orchestrator → Redis deduplication → Qdrant RAG → LLM triage → DFIR-IRIS / Telegram.',
            'Standardized alert notes, client separation, and bulk False Positive synchronization scripts in DFIR-IRIS.',
            'Embedded context enrichment (perimeter gateway IPs, authorized admin baselines, DB/K8s criticality) to prevent noisy escalations.',
          ],
          kz: [
            'Splunk Webhook → RabbitMQ → Orchestrator → Redis (dedup) → Qdrant (RAG) → LLM triage → DFIR-IRIS / Telegram конвейерін құру.',
            'DFIR-IRIS жүйесіндегі карточкалар мен жазбаларды стандарттау, клиенттер бойынша бөлу және False Positive синхрондауы.',
            'Қате эскалацияларды азайту үшін контекстпен байыту логикасын енгізу.',
          ],
        },
      },
    ],
    stack: ['SOAR Workflows', 'RabbitMQ', 'Redis', 'Qdrant RAG', 'DFIR-IRIS', 'Python', 'REST API', 'Docker'],
  },
  {
    id: 'sts-kz',
    company: 'State Technical Service (STS)',
    monogram: 'STS',
    accent: 'defense',
    meta: {
      ru: 'Практика / Стажировка · Астана, Казахстан',
      en: 'Practical Training · Astana, Kazakhstan',
      kz: 'Практика / Тағылымдама · Астана, Қазақстан',
    },
    summary: {
      ru: 'Практическая подготовка по направлению кибербезопасности и SOC: мониторинг событий ИБ в Splunk, анализ логов, первичный триаж алертов и базовое расследование инцидентов.',
      en: 'Hands-on cybersecurity training in a SOC-oriented environment: security event monitoring and log analysis with Splunk, alert triage, and incident investigation workflows.',
      kz: 'SOC бағытындағы практикалық даярлық: Splunk жүйесінде оқиғаларды мониторингтеу, логтарды талдау, алерт триажы және бастапқы инциденттерді тергеу.',
    },
    roles: [
      {
        title: {
          ru: 'Cybersecurity / SOC Analyst',
          en: 'Cybersecurity / SOC Analyst',
          kz: 'Киберқауіпсіздік / SOC-аналитик',
        },
        period: {
          ru: 'Март 2026 – Май 2026',
          en: 'Mar 2026 – May 2026',
          kz: 'Наурыз 2026 – Мамыр 2026',
        },
        bullets: {
          ru: [
            'Прошёл практическую подготовку по кибербезопасности в среде, приближённой к боевому SOC.',
            'Работал с SIEM-инструментами (включая Splunk) для мониторинга событий безопасности и анализа логов.',
            'Анализировал подозрительную активность и отрабатывал базовое расследование инцидентов.',
            'Закрепил процессы L1/Blue Team: триаж оповещений, эскалация и документирование выводов.',
          ],
          en: [
            'Completed practical cybersecurity training in a SOC-oriented operational environment.',
            'Worked with SIEM platforms, including Splunk, for security event monitoring and log analysis.',
            'Analyzed suspicious activities and practiced foundational incident investigation workflows.',
            'Built hands-on understanding of SOC processes, alert triage, and Blue Team operations.',
          ],
          kz: [
            'SOC бағытындағы ортада киберқауіпсіздік бойынша практикалық даярлықтан өттім.',
            'Қауіпсіздік оқиғаларын бақылау және логтарды талдау үшін Splunk SIEM жүйесімен жұмыс істедім.',
            'Күдікті белсенділікті талдап, инциденттерді тергеу дағдыларын пысықтадым.',
            'Blue Team және алерт триажы процестерін тәжірибеде меңгердім.',
          ],
        },
      },
    ],
    stack: ['Splunk', 'ELK Stack', 'SOC Workflows', 'Log Analysis', 'Alert Triage', 'Blue Team'],
  },
  {
    id: 'blue-red-lab',
    company: 'Independent Lab & Vuln Assessment',
    monogram: 'VL',
    accent: 'offense',
    meta: {
      ru: 'Практический стенд · Continuous Learning',
      en: 'Hands-on Lab · Continuous Learning',
      kz: 'Практикалық стенд · Үздіксіз даму',
    },
    summary: {
      ru: 'Собственный полигон для тестирования Wazuh, OpenVAS/Greenbone, сканирования инфраструктуры и отработки техник атак/защиты.',
      en: 'Dedicated homelab for Wazuh, OpenVAS/Greenbone troubleshooting, network discovery, and offensive/defensive practice.',
      kz: 'Wazuh, OpenVAS/Greenbone тестілеу, желілік сканерлеу және шабуыл/қорғаныс техникаларын пысықтауға арналған стенд.',
    },
    roles: [
      {
        title: {
          ru: 'Security Researcher (Lab)',
          en: 'Security Researcher (Lab)',
          kz: 'Қауіпсіздік зерттеушісі (Lab)',
        },
        period: {
          ru: '2024 – н.в.',
          en: '2024 – Present',
          kz: '2024 – қазір',
        },
        bullets: {
          ru: [
            'Диагностика и исправление нулевых сканов OpenVAS/Greenbone, настройка отчётов, приоритезация CVE и отделение реальных рисков от FP.',
            'Развёртывание и тюнинг Wazuh (manager, indexer, dashboard, custom decoders/rules) как альтернативного Open-Source SIEM/XDR.',
            'Регулярная практика в HTB Academy и OverTheWire (Linux CLI, web enumeration, auth, SQLi/XSS/SSRF, privilege escalation).',
          ],
          en: [
            'Diagnosed and fixed empty OpenVAS/Greenbone scans, tuned target configs, triaged CVE reports, and filtered false positives.',
            'Deployed and tuned Wazuh (manager, indexer, dashboard, custom rules/decoders) for hands-on open-source SIEM/XDR engineering.',
            'Practicing continuously on HTB Academy and OverTheWire (Linux fundamentals, web enumeration, auth flaws, privilege escalation).',
          ],
          kz: [
            'OpenVAS/Greenbone бос скан ақауларын диагностикалау және түзету, CVE есептерін талдау және FP сүзу.',
            'Wazuh (manager, indexer, dashboard, custom rules/decoders) жүйесін орнатып баптау.',
            'HTB Academy және OverTheWire зертханаларында тұрақты тәжірибе.',
          ],
        },
      },
    ],
    stack: ['Wazuh', 'OpenVAS / GVM', 'Nmap', 'Burp Suite', 'HTB Academy', 'OverTheWire', 'Trivy'],
  },
];

export const EDUCATION = {
  school: 'Astana IT University',
  degree: {
    ru: 'Кибербезопасность · Бакалавр',
    en: 'Cybersecurity · Bachelor’s Degree',
    kz: 'Киберқауіпсіздік · Бакалавр',
  },
  year: '2023 – 2026',
  gpa: '3.12 / 4.00',
  location: {
    ru: 'Астана, Казахстан',
    en: 'Astana, Kazakhstan',
    kz: 'Астана, Қазақстан',
  },
  military: {
    ru: 'Военная кафедра: мл. сержант',
    en: 'Military Dept: Junior Sergeant',
    kz: 'Әскери кафедра: кіші сержант',
  },
  summary: {
    ru: 'Профильное образование в сфере кибербезопасности: защита сетей и инфраструктуры, SOC/SIEM-мониторинг, анализ логов и цифровая криминалистика.',
    en: 'Dedicated cybersecurity degree focused on network & infrastructure security, SOC/SIEM monitoring, log analysis, and digital forensics.',
    kz: 'Киберқауіпсіздік бағытындағы бейінді білім: желі мен инфрақұрылымды қорғау, SOC/SIEM мониторингі, лог талдау және цифрлық криминалистика.',
  },
  highlights: {
    ru: [
      'Сетевая безопасность и маршрутизация (курс Cisco CCNA SRWE на базе AITU).',
      'SOC-процессы, работа с SIEM (Splunk / ELK Stack), анализ событий и реагирование на инциденты.',
      'Окончил военную кафедру со званием «младший сержант» (дисциплина, ответственность, командная работа).',
      'Исследовательская работа по применению AR и ML (LightGBM, 91.67% accuracy) в обучении компьютерным сетям.',
    ],
    en: [
      'Network security and routing (Cisco CCNA SRWE completed through AITU).',
      'SOC workflows, SIEM tooling (Splunk / ELK Stack), event analysis, and incident response.',
      'Completed the Military Department training program with the rank of Junior Sergeant.',
      'Applied research paper on AR and ML (LightGBM, 91.67% accuracy) in computer network education.',
    ],
    kz: [
      'Желілік қауіпсіздік және маршруттау (AITU базасындағы Cisco CCNA SRWE).',
      'SOC процестері, SIEM жүйелерімен жұмыс (Splunk / ELK Stack), оқиғаларды талдау және инцидентке әрекет ету.',
      'Әскери кафедраны «кіші сержант» атағымен аяқтадым (тәртіп, жауапкершілік, командалық жұмыс).',
      'Компьютерлік желілерді оқытуда AR мен ML (LightGBM, 91.67% дәлдік) қолдану бойынша ғылыми жұмыс.',
    ],
  },
  languages: [
    { code: 'KZ', level: { ru: 'Родной', en: 'Native', kz: 'Ана тілі' }, highlight: true },
    { code: 'RU', level: { ru: 'Свободный', en: 'Fluent', kz: 'Еркін' }, highlight: false },
    { code: 'EN', level: { ru: 'Intermediate', en: 'Intermediate', kz: 'Intermediate' }, highlight: false },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'splunk-es-scale',
    title: 'Multi-Contour Splunk ES Architecture & Tuning',
    tag: { ru: 'Production SIEM', en: 'Production SIEM', kz: 'Production SIEM' },
    accent: 'defense',
    featured: true,
    summary: {
      ru: 'Стабилизация 3 Heavy Forwarders, балансировка на кластер индексаторов, 1 000+ правил ESCU и холодный S3-архив.',
      en: 'Stabilized multi-HF ingestion, balanced indexer routing, 1,000+ curated ESCU rules, and immutable S3 cold archive.',
      kz: 'Көпконтурлы HF тұрақтандыру, индексатор балансировкасы, 1 000+ ESCU ережесі және S3 суық архиві.',
    },
    problem: {
      ru: 'Очереди на forwarders блокировались под нагрузкой из-за таймаутов ACK и нехватки памяти (OOM-kill), а на Search Head росла нагрузка из-за ускорения неиспользуемых Data Models и «шумных» правил.',
      en: 'Forwarder queues stalled under burst load due to ACK timeouts and OOM kills, while Search Head load climbed from unused Data Model accelerations and noisy vendor rules.',
      kz: 'ACK тайм-ауттары мен OOM салдарынан forwarder кезектері тұрып қалған, ал пайдаланылмайтын Data Model-дер SH жүктемесін өсірген.',
    },
    solution: {
      ru: 'Перестроен outputs.conf (autoBatch, динамический autoLB, корректные таймауты), добавлен swapfile с vm.swappiness=10, отключены 13 пустых Data Models, настроен S3 NDJSON/GZIP-архив и выверено покрытие ESCU по MITRE.',
      en: 'Re-engineered outputs.conf (autoBatch, dynamic autoLB, tuned timeouts), provisioned swapfile with swappiness=10, disabled 13 empty Data Models, configured S3 NDJSON/GZIP archiving, and mapped ESCU rules to MITRE.',
      kz: 'outputs.conf қайта бапталды (autoBatch, autoLB, тайм-ауттар), swapfile қосылды, 13 бос Data Model өшірілді және S3 NDJSON/GZIP архиві іске қосылды.',
    },
    architecture: ['Linux / K8s / NGFW', 'Heavy Forwarders (x3)', 'TLS Indexer Cluster', 'S3 Cold Archive', 'Splunk ES + ESCU'],
    metrics: [
      { value: '1,000+', label: { ru: 'активных/staged правил', en: 'active/staged rules', kz: 'белсенді/staged ереже' } },
      { value: '~35%↓', label: { ru: 'снижение load avg', en: 'load avg drop', kz: 'load avg төмендеуі' } },
      { value: '0', label: { ru: 'пропущенных поисков', en: 'skipped searches', kz: 'жіберілген іздеу' } },
    ],
    stack: ['Splunk 10', 'ESCU', 'SPL', 'S3 Object Storage', 'Linux Systemd'],
  },
  {
    id: 'autosoc-rag',
    title: 'AutoSOC AI & RAG Triage Pipeline',
    tag: { ru: 'Automation / SOAR', en: 'Automation / SOAR', kz: 'Automation / SOAR' },
    accent: 'automation',
    featured: true,
    summary: {
      ru: 'Автоматическая обработка High/Critical вебхуков с очередями, дедупликацией и векторной памятью False Positive.',
      en: 'Automated High/Critical webhook triage with durable queuing, deduplication, and vector-based False Positive memory.',
      kz: 'High/Critical вебхуктерін кезектер, дедупликация және False Positive векторлық жадымен автоматты өңдеу.',
    },
    problem: {
      ru: 'Аналитики тратили много времени на повторный разбор однотипных сработок и ручное заполнение карточек в кейс-менеджере при всплесках событий.',
      en: 'Analysts spent excessive time re-triaging recurring false positives and manually formatting case tickets during alert bursts.',
      kz: 'Талдаушылар қайталанатын False Positive алерттерін қайта тексеріп, кейс карточкаларын қолмен толтыруға көп уақыт жұмсайтын.',
    },
    solution: {
      ru: 'Реализован событийный конвейер с RabbitMQ (защита от всплесков), Redis TTL-дедупликацией, поиском по Qdrant RAG (база исторических FP), LLM-обогащением и автопубликацией в DFIR-IRIS и Telegram.',
      en: 'Built an event-driven workflow using RabbitMQ burst buffering, Redis TTL deduplication, Qdrant RAG similarity lookup over closed FPs, LLM enrichment, and automated DFIR-IRIS + Telegram delivery.',
      kz: 'RabbitMQ, Redis TTL дедупликация, Qdrant RAG (тарихи FP базасы), LLM байыту және DFIR-IRIS / Telegram интеграциясы бар пайплайн жасалды.',
    },
    architecture: ['SIEM Webhook', 'RabbitMQ', 'SOAR Orchestrator', 'Redis Dedup', 'Qdrant RAG + LLM', 'DFIR-IRIS'],
    metrics: [
      { value: '<30s', label: { ru: 'обогащение алерта', en: 'alert enrichment', kz: 'алерт байыту уақыты' } },
      { value: 'RAG', label: { ru: 'память проверенных FP', en: 'verified FP memory', kz: 'FP векторлық жады' } },
      { value: '100%', label: { ru: 'единый шаблон IRIS', en: 'unified IRIS schema', kz: 'бірыңғай IRIS шаблоны' } },
    ],
    stack: ['SOAR', 'RabbitMQ', 'Redis', 'Qdrant', 'DFIR-IRIS', 'Python'],
  },
  {
    id: 'identity-correlation',
    title: 'Zero-Trust Bastion Identity Correlation',
    tag: { ru: 'Detection Eng', en: 'Detection Eng', kz: 'Detection Eng' },
    accent: 'defense',
    summary: {
      ru: 'Точная атрибуция sudo и изменений аккаунтов к реальной SSO-личности через корреляцию с логами бастиона (Teleport).',
      en: 'Attributing Linux privilege escalation and account changes to real SSO identities via Teleport session correlation.',
      kz: 'Linux артықшылық арттыру оқиғаларын Teleport сессиялары арқылы нақты SSO-пайдаланушыға байлау.',
    },
    problem: {
      ru: 'В ОС-логах большинство админ-действий выполняется от общих учётных записей — без привязки к сессии бастиона сложно понять, кто именно запустил команду.',
      en: 'OS logs often show shared admin accounts, making it hard to attribute commands to a specific human operator without session joins.',
      kz: 'ОС логтарында әрекеттер ортақ аккаунтпен көрінеді, сондықтан нақты операторды анықтау қиын болатын.',
    },
    solution: {
      ru: 'Создана корреляция v3 с left-join по sid, UTC-нормализацией, очисткой суффиксов хостов/доменов и lookup-списком авторизованных администраторов с отдельными полями actor и os_user.',
      en: 'Crafted correlation v3 with left-join on session ID, UTC timestamp normalization, hostname/domain cleanup, and an authorized-admin lookup separating actor from os_user.',
      kz: 'sid бойынша left-join, UTC нормализация, хост/домен атауларын тазалау және рұқсат етілген админдер тізімі бар v3 корреляциясы жасалды.',
    },
    architecture: ['Linux Audit / Syslog', 'Hostname Normalizer', 'Teleport Audit Join', 'Allowlist CSV', 'Risk Event'],
    metrics: [
      { value: '100%', label: { ru: 'матчинг тестовых сессий', en: 'live test match rate', kz: 'тест сессия сәйкестігі' } },
      { value: 'v3', label: { ru: 'итерация правила', en: 'rule iteration', kz: 'ереже нұсқасы' } },
    ],
    stack: ['Splunk SPL', 'Teleport Audit', 'Lookup CSV', 'RBA'],
  },
  {
    id: 'cloud-k8s-audit',
    title: 'Cloud, K8s & Perimeter Audit Onboarding',
    tag: { ru: 'Cloud & Network', en: 'Cloud & Network', kz: 'Cloud & Network' },
    accent: 'defense',
    summary: {
      ru: 'Централизация аудит-логов Managed K8s, СУБД, Object Storage и FortiGate VPN с фильтрацией шума и аномалий.',
      en: 'Centralizing Managed K8s, DB, Object Storage, and FortiGate VPN logs with noise filtering and anomaly rules.',
      kz: 'Managed K8s, ДҚ, Object Storage және FortiGate VPN аудит логтарын орталықтандыру және сүзу.',
    },
    problem: {
      ru: 'Часть событий попадала в общий индекс, а VPN-брутфорс и ошибки СУБД требовали умной агрегации без лишних ложных срабатываний.',
      en: 'Events leaked into default indexes, while VPN brute-force and DB fatal errors needed smart thresholding to avoid false alarms.',
      kz: 'Оқиғалардың бір бөлігі ортақ индекске түсетін, ал VPN және ДҚ қателері нақты агрегацияны қажет ететін.',
    },
    solution: {
      ru: 'Выстроена маршрутизация по контурам, исключены известные шумы контейнеров, добавлены пороги неудачных VPN-попыток и аудит доступа к K8s Ingress / PostgreSQL.',
      en: 'Enforced contour-based routing, excluded noisy container signatures, and added thresholding for failed VPN attempts plus K8s Ingress & PostgreSQL audit rules.',
      kz: 'Контурлық маршруттау, шулы контейнер сигналдарын сүзу және VPN / K8s Ingress / PostgreSQL ережелері енгізілді.',
    },
    architecture: ['Cloud Audit Trails', 'K8s Audit', 'FortiGate Syslog', 'Contour Index Routing', 'High/Crit Search'],
    metrics: [
      { value: '10+', label: { ru: 'типов источников', en: 'source types', kz: 'дереккөз түрі' } },
      { value: 'Zero', label: { ru: 'утечек в main', en: 'main index leaks', kz: 'main-ге ауытқу' } },
    ],
    stack: ['Kubernetes', 'FortiGate', 'PostgreSQL', 'Yandex Cloud', 'rsyslog'],
  },
  {
    id: 'wazuh-openvas',
    title: 'Wazuh XDR & OpenVAS Assessment Stack',
    tag: { ru: 'Lab & VulnMgmt', en: 'Lab & VulnMgmt', kz: 'Lab & VulnMgmt' },
    accent: 'offense',
    summary: {
      ru: 'Диагностика и развёртывание Open-Source связки для детекции (Wazuh) и сканирования уязвимостей (Greenbone/OpenVAS).',
      en: 'Deploying and troubleshooting an open-source detection (Wazuh) and vulnerability scanning (Greenbone/OpenVAS) lab.',
      kz: 'Open-Source детекция (Wazuh) және осалдық сканері (Greenbone/OpenVAS) зертханасын орнату мен диагностикасы.',
    },
    problem: {
      ru: 'Нужен был независимый тестовый стенд для проверки детекций, анализа CVE-отчётов и отработки расследований без риска для прод-среды.',
      en: 'Needed an isolated sandbox to validate detection logic, troubleshoot scan feeds, and practice incident workflows safely.',
      kz: 'Прод-ортаға қауіп төндірмей детекциялар мен CVE есептерін тексеру үшін оқшауланған стенд қажет болды.',
    },
    solution: {
      ru: 'Поднят кластер Wazuh (custom XML decoders/rules, FIM, SCA) и исправлена конфигурация OpenVAS/GVM для корректного обнаружения хостов и портов.',
      en: 'Deployed Wazuh (custom XML decoders/rules, FIM, SCA) and fixed OpenVAS/GVM scan profiles for reliable host discovery and reporting.',
      kz: 'Wazuh (custom XML decoders/rules, FIM, SCA) орнатылып, OpenVAS/GVM хост пен порт анықтауы түзетілді.',
    },
    architecture: ['Lab Network', 'Wazuh Agents', 'Manager + Indexer', 'OpenVAS / GVM', 'CVE Triage'],
    metrics: [
      { value: '100%', label: { ru: 'восстановление сканов', en: 'scan recovery', kz: 'скан қалпына келді' } },
      { value: 'XML', label: { ru: 'кастомные правила', en: 'custom rules', kz: 'арнайы ережелер' } },
    ],
    stack: ['Wazuh', 'OpenVAS', 'Docker', 'Nmap', 'MITRE'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'siem',
    title: {
      ru: 'SIEM & Detection Engineering',
      en: 'SIEM & Detection Engineering',
      kz: 'SIEM & Detection Engineering',
    },
    accent: 'defense',
    items: [
      { name: 'Splunk ES / SPL', level: 95, note: 'Correlation, RBA, Tuning' },
      { name: 'ESCU / Sigma', level: 88, note: 'MITRE ATT&CK Mapping' },
      { name: 'Wazuh XDR', level: 82, note: 'Decoders, Rules, FIM' },
      { name: 'Log Pipelines', level: 92, note: 'HF, UF, rsyslog, routing' },
    ],
  },
  {
    id: 'auto',
    title: {
      ru: 'AutoSOC & SOAR Engineering',
      en: 'AutoSOC & SOAR Engineering',
      kz: 'AutoSOC & SOAR инженериясы',
    },
    accent: 'automation',
    items: [
      { name: 'SOAR & Webhooks', level: 88, note: 'API, Playbooks, Automation' },
      { name: 'RabbitMQ & Redis', level: 82, note: 'Queues, Deduplication' },
      { name: 'Qdrant RAG / LLM', level: 80, note: 'FP Memory & Triage' },
      { name: 'DFIR-IRIS', level: 88, note: 'Cases, IOCs, Automation' },
    ],
  },
  {
    id: 'infra',
    title: {
      ru: 'Cloud, Network & Identity',
      en: 'Cloud, Network & Identity',
      kz: 'Cloud, Желі және Қолжетімділік',
    },
    accent: 'defense',
    items: [
      { name: 'Linux Admin & Auditd', level: 90, note: 'Systemd, OOM, Hardening' },
      { name: 'FortiGate & VPN', level: 84, note: 'Firewall Logs, Policies' },
      { name: 'Kubernetes / Docker', level: 78, note: 'kube_audit, Ingress' },
      { name: 'Teleport & Cloud S3', level: 85, note: 'SSO Audit, Cold Archive' },
    ],
  },
  {
    id: 'offense',
    title: {
      ru: 'Offensive & Vuln Assessment',
      en: 'Offensive & Vuln Assessment',
      kz: 'Offensive & Осалдық аудиті',
    },
    accent: 'offense',
    items: [
      { name: 'OpenVAS / Greenbone', level: 82, note: 'Scanning & Triage' },
      { name: 'Nmap & Network Enum', level: 84, note: 'Discovery & Recon' },
      { name: 'Web Security (OWASP)', level: 72, note: 'Burp, HTB Academy' },
      { name: 'Python / Bash', level: 80, note: 'Scripts, API, Parsing' },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-tools-security',
    issuer: 'Codio · Coursera',
    title: {
      ru: 'Tools for Security Specialists',
      en: 'Tools for Security Specialists',
      kz: 'Tools for Security Specialists',
    },
    type: {
      ru: 'Специализация · 4 курса',
      en: 'Specialization · 4 Courses',
      kz: 'Мамандану · 4 курс',
    },
    date: { ru: '4 сен 2026', en: 'Sep 4, 2026', kz: '4 қыр 2026' },
    credentialId: 'WY6CW937ZOO3',
    verifyUrl: 'https://coursera.org/verify/specialization/WY6CW937ZOO3',
    image: '/certs/tools-security.jpg',
    accent: 'automation',
    details: {
      ru: '4 курса: Security Infrastructure Management, SOAR for Enterprise Security, Understanding ISO Security Standards for Your Organization, Linux for Security Experts.',
      en: '4 courses: Security Infrastructure Management, SOAR for Enterprise Security, Understanding ISO Security Standards for Your Organization, Linux for Security Experts.',
      kz: '4 курс: Security Infrastructure Management, SOAR for Enterprise Security, Understanding ISO Security Standards for Your Organization, Linux for Security Experts.',
    },
  },
  {
    id: 'cert-cism-prep',
    issuer: 'LearnKartS · Coursera',
    title: {
      ru: 'CISM Certification Preparation',
      en: 'CISM Certification Preparation',
      kz: 'CISM Certification Preparation',
    },
    type: {
      ru: 'Специализация · 4 курса',
      en: 'Specialization · 4 Courses',
      kz: 'Мамандану · 4 курс',
    },
    date: { ru: '3 сен 2026', en: 'Sep 3, 2026', kz: '3 қыр 2026' },
    credentialId: 'NHHF6AC814U8',
    verifyUrl: 'https://coursera.org/verify/specialization/NHHF6AC814U8',
    image: '/certs/cism-prep.jpg',
    accent: 'defense',
    details: {
      ru: '4 курса: Information Security Governance, Risk Management, Information Security Program Management, Information Security Incident Management.',
      en: '4 courses: Information Security Governance, Risk Management, Information Security Program Management, Information Security Incident Management.',
      kz: '4 курс: Information Security Governance, Risk Management, Information Security Program Management, Information Security Incident Management.',
    },
  },
  {
    id: 'cert-adv-netsec',
    issuer: 'LearnQuest · Coursera',
    title: {
      ru: 'Advanced Network Security',
      en: 'Advanced Network Security',
      kz: 'Advanced Network Security',
    },
    type: {
      ru: 'Специализация · 3 курса',
      en: 'Specialization · 3 Courses',
      kz: 'Мамандану · 3 курс',
    },
    date: { ru: '2 фев 2025', en: 'Feb 2, 2025', kz: '2 ақп 2025' },
    credentialId: 'F0JZEPB8Q31M',
    verifyUrl: 'https://coursera.org/verify/specialization/F0JZEPB8Q31M',
    image: '/certs/advanced-netsec.jpg',
    accent: 'defense',
    details: {
      ru: '3 курса: Next-Generation Firewalls and Intrusion Prevention, Securing Cloud and Hybrid Networks, Advanced Threat Hunting and Incident Response.',
      en: '3 courses: Next-Generation Firewalls and Intrusion Prevention, Securing Cloud and Hybrid Networks, Advanced Threat Hunting and Incident Response.',
      kz: '3 курс: Next-Generation Firewalls and Intrusion Prevention, Securing Cloud and Hybrid Networks, Advanced Threat Hunting and Incident Response.',
    },
  },
  {
    id: 'cert-cisco-cyberops',
    issuer: 'Cisco · Coursera',
    title: {
      ru: 'Cybersecurity Operations Fundamentals',
      en: 'Cybersecurity Operations Fundamentals',
      kz: 'Cybersecurity Operations Fundamentals',
    },
    type: {
      ru: 'Специализация · 7 курсов',
      en: 'Specialization · 7 Courses',
      kz: 'Мамандану · 7 курс',
    },
    date: { ru: '27 янв 2025', en: 'Jan 27, 2025', kz: '27 қаң 2025' },
    credentialId: '10YNL6N6SGPW',
    verifyUrl: 'https://coursera.org/verify/specialization/10YNL6N6SGPW',
    image: '/certs/cisco-cyberops.jpg',
    accent: 'defense',
    details: {
      ru: '7 курсов: SOC, Endpoints & Systems, Network Security, Data Security, Threat Analysis, Threat Investigation, Threat Response.',
      en: '7 courses: SOC, Endpoints & Systems, Network Security, Data Security, Threat Analysis, Threat Investigation, Threat Response.',
      kz: '7 курс: SOC, Endpoints & Systems, Network Security, Data Security, Threat Analysis, Threat Investigation, Threat Response.',
    },
  },
  {
    id: 'cert-stanford-ml',
    issuer: 'Stanford · DeepLearning.AI',
    title: {
      ru: 'Machine Learning',
      en: 'Machine Learning',
      kz: 'Machine Learning',
    },
    type: {
      ru: 'Специализация · 3 курса (Andrew Ng)',
      en: 'Specialization · 3 Courses (Andrew Ng)',
      kz: 'Мамандану · 3 курс (Andrew Ng)',
    },
    date: { ru: '26 янв 2025', en: 'Jan 26, 2025', kz: '26 қаң 2025' },
    credentialId: '5JGWK7B7589G',
    verifyUrl: 'https://coursera.org/verify/specialization/5JGWK7B7589G',
    image: '/certs/stanford-ml.jpg',
    accent: 'automation',
    details: {
      ru: '3 курса: Supervised Machine Learning (Regression & Classification), Advanced Learning Algorithms, Unsupervised Learning, Recommenders & RL.',
      en: '3 courses: Supervised Machine Learning (Regression & Classification), Advanced Learning Algorithms, Unsupervised Learning, Recommenders & RL.',
      kz: '3 курс: Supervised Machine Learning (Regression & Classification), Advanced Learning Algorithms, Unsupervised Learning, Recommenders & RL.',
    },
  },
  {
    id: 'cert-ibm-ml',
    issuer: 'IBM · Coursera',
    title: {
      ru: 'IBM Machine Learning',
      en: 'IBM Machine Learning',
      kz: 'IBM Machine Learning',
    },
    type: {
      ru: 'Профессиональный сертификат · 6 курсов',
      en: 'Professional Certificate · 6 Courses',
      kz: 'Кәсіби сертификат · 6 курс',
    },
    date: { ru: '25 янв 2025', en: 'Jan 25, 2025', kz: '25 қаң 2025' },
    credentialId: 'W9EAPR628Y42',
    verifyUrl: 'https://coursera.org/verify/professional-cert/W9EAPR628Y42',
    image: '/certs/ibm-ml.jpg',
    accent: 'automation',
    details: {
      ru: '6 курсов: EDA for ML, Supervised Regression & Classification, Unsupervised ML, Deep Learning & RL, Machine Learning Capstone.',
      en: '6 courses: EDA for ML, Supervised Regression & Classification, Unsupervised ML, Deep Learning & RL, Machine Learning Capstone.',
      kz: '6 курс: EDA for ML, Supervised Regression & Classification, Unsupervised ML, Deep Learning & RL, Machine Learning Capstone.',
    },
  },
  {
    id: 'cert-academica-da',
    issuer: 'Academica · Астана',
    title: {
      ru: 'Аналитика данных (2-дневный мастер-класс)',
      en: 'Data Analytics (2-Day Masterclass)',
      kz: 'Деректер аналитикасы (2 күндік мастер-класс)',
    },
    type: {
      ru: 'Сертификат о прохождении',
      en: 'Completion Certificate',
      kz: 'Аяқтау сертификаты',
    },
    date: { ru: '14 сен 2025', en: 'Sep 14, 2025', kz: '14 қыр 2025' },
    credentialId: 'ACADEMICA-2025-09',
    image: '/certs/academica-data-analytics.jpg',
    accent: 'offense',
    details: {
      ru: 'Интенсивный 2-дневный мастер-класс по аналитике данных, обработке и визуализации наборов данных (Academica Courses, CEO Галымбек Жарасов).',
      en: 'Intensive 2-day masterclass covering core data analytics, preprocessing, and dataset visualization (Academica Courses, CEO Galymbek Zharasov).',
      kz: 'Деректерді талдау, өңдеу және визуализациялау бойынша 2 күндік интенсивті мастер-класс (Academica Courses).',
    },
  },
  {
    id: 'cert-ccna-srwe',
    issuer: 'Cisco NetAcad · AITU',
    title: {
      ru: 'CCNA: Switching, Routing, and Wireless Essentials',
      en: 'CCNA: Switching, Routing, and Wireless Essentials',
      kz: 'CCNA: Switching, Routing, and Wireless Essentials',
    },
    type: {
      ru: 'Сертификат Cisco Networking Academy',
      en: 'Cisco Networking Academy Certificate',
      kz: 'Cisco Networking Academy сертификаты',
    },
    date: { ru: '4 ноя 2024', en: 'Nov 4, 2024', kz: '4 қар 2024' },
    credentialId: 'AITU-CCNA-SRWE-2024',
    image: '/certs/ccna-srwe.jpg',
    accent: 'defense',
    details: {
      ru: 'Курс Cisco Networking Academy на базе Astana IT University (коммутация, маршрутизация, VLAN, беспроводные сети; преподаватель Balzhan Azibek).',
      en: 'Completed through Astana IT University under the Cisco Networking Academy program (switching, routing, VLANs, wireless essentials; instructor Balzhan Azibek).',
      kz: 'Astana IT University базасында Cisco Networking Academy бағдарламасы бойынша аяқталған курс (коммутация, маршруттау, сымсыз желілер).',
    },
  },
];

export const SPL_TEMPLATES: SplTemplate[] = [
  {
    id: 'spl-hc',
    title: {
      ru: 'High/Critical корреляция с VPN-фильтром',
      en: 'High/Critical Correlation with VPN Threshold',
      kz: 'VPN шекті мәні бар High/Critical корреляциясы',
    },
    category: 'DETECTION',
    mitre: 'T1110 · T1078',
    description: {
      ru: 'Обезличенный шаблон: объединяет critical/fatal события и отсеивает единичные неудачные VPN-логины (< 10).',
      en: 'Sanitized template: captures critical/fatal events while suppressing isolated failed VPN attempts (< 10).',
      kz: 'Тазартылған шаблон: critical/fatal оқиғаларын жинап, жекеленген сәтсіз VPN әрекеттерін (< 10) сүзеді.',
    },
    query: `index=* NOT ("failed to validate image signature" OR "dockerd-rootless.sh")
| eval severity=case(
    match(lower(_raw), "panic|critical"), "critical",
    match(lower(_raw), "fatal|error|alert"), "high",
    true(), "info"
  )
| where severity IN ("high", "critical")
| eval vpn_key=if(sourcetype="fortinet" AND subtype="vpn", coalesce(src_ip, "unknown"), "all")
| eval is_vpn_fail=if(sourcetype="fortinet" AND subtype="vpn" AND action="tunnel-down", 1, 0)
| stats count as attempts latest(_time) as incident_time latest(_raw) as sample by index, host, sourcetype, severity, vpn_key
| where NOT (vpn_key!="all" AND attempts < 10)
| sort - incident_time`,
  },
  {
    id: 'spl-privesc',
    title: {
      ru: 'Привилегии Linux + Join по сессии бастиона',
      en: 'Linux PrivEsc + Bastion Session Join',
      kz: 'Linux PrivEsc + Бастион сессиясын біріктіру',
    },
    category: 'TRIAGE',
    mitre: 'T1548.003',
    description: {
      ru: 'Связывает локальные sudo/account события с SSO-учёткой из аудита Zero-Trust бастиона.',
      en: 'Attributes local sudo/account modification events to the SSO operator from bastion audit logs.',
      kz: 'Жергілікті sudo/account оқиғаларын Zero-Trust бастион аудитіндегі SSO-оператормен байланыстырады.',
    },
    query: `index=security_linux (sourcetype=linux:audit OR sourcetype=syslog) ("sudo" OR "usermod")
| eval norm_host=replace(lower(host), "-\\d{10,}$", "")
| join type=left sid [
    search index=security_pam sourcetype="bastion:audit" event="session.start"
    | rename user as sso_user
    | table sid, sso_user
  ]
| eval actor=coalesce(sso_user, "NO_BASTION_SESSION")
| stats count values(command) as cmds by _time, norm_host, actor, os_user
| table _time, norm_host, actor, os_user, count, cmds`,
  },
  {
    id: 'spl-ingest',
    title: {
      ru: 'Суточный объём логов по хостам (GB / MB)',
      en: 'Daily Ingest Volume by Host (GB / MB)',
      kz: 'Хосттар бойынша тәуліктік лог көлемі (GB / MB)',
    },
    category: 'TUNING',
    mitre: 'OPS · HEALTH',
    description: {
      ru: 'Быстрый контроль «болтунов», балансировки индексаторов и аномальных всплесков трафика.',
      en: 'Spot top noisy emitters, check indexer balance, and catch unexpected ingestion spikes.',
      kz: 'Шулы көздерді, индексатор теңгерімін және күтпеген лог өсімдерін тексеру.',
    },
    query: `index=_internal source=*license_usage.log type=Usage earliest=-24h@h
| stats sum(b) as bytes by h, idx, st
| eval mb=round(bytes/1024/1024, 2), gb=round(bytes/1024/1024/1024, 3)
| sort - bytes
| head 25
| rename h as host, idx as index, st as sourcetype`,
  },
  {
    id: 'spl-main-leak',
    title: {
      ru: 'Проверка утечки логов в index=main',
      en: 'Main Index Routing Leakage Check',
      kz: 'index=main бағыттау қателігін тексеру',
    },
    category: 'HUNTING',
    mitre: 'COMPLIANCE',
    description: {
      ru: 'Находит источники, которые по ошибке льются в default-индекс вместо целевых контуров.',
      en: 'Detects misrouted sources writing into default index=main instead of dedicated contour indexes.',
      kz: 'Нысаналы контурлар орнына index=main-ге қате түсіп жатқан көздерді анықтайды.',
    },
    query: `index=main earliest=-24h@h
| stats count earliest(_time) as first_seen latest(_time) as last_seen by host, sourcetype, source
| convert ctime(first_seen) ctime(last_seen)
| sort - count`,
  },
];

export const UI_TEXT = {
  nav: {
    experience: { ru: 'Опыт', en: 'Experience', kz: 'Тәжірибе' },
    projects: { ru: 'Кейсы', en: 'Cases', kz: 'Кейстер' },
    toolkit: { ru: 'Инструменты', en: 'Toolkit', kz: 'Құралдар' },
    skills: { ru: 'Стек', en: 'Stack', kz: 'Стек' },
    certs: { ru: 'Сертификаты', en: 'Certificates', kz: 'Сертификаттар' },
    contact: { ru: 'Связаться', en: 'Contact', kz: 'Байланысу' },
    hr: { ru: 'HR', en: 'HR', kz: 'HR' },
    cmdHint: { ru: '⌘K', en: '⌘K', kz: '⌘K' },
  },
  hero: {
    ctaPrimary: {
      ru: 'Смотреть архитектуру и кейсы',
      en: 'Explore architecture & cases',
      kz: 'Архитектура мен кейстерді көру',
    },
    ctaLab: {
      ru: 'Открыть Toolkit',
      en: 'Try Security Toolkit',
      kz: 'Toolkit ашу',
    },
    downloadCv: {
      ru: 'Скачать CV',
      en: 'Download CV',
      kz: 'CV жүктеу',
    },
    cmdTip: {
      ru: 'Быстрая навигация',
      en: 'Quick jump',
      kz: 'Жылдам өту',
    },
  },
  sections: {
    about: { idx: '01', title: { ru: 'ОБО МНЕ', en: 'ABOUT', kz: 'МЕН ТУРАЛЫ' } },
    experience: { idx: '02', title: { ru: 'ОПЫТ РАБОТЫ', en: 'EXPERIENCE', kz: 'ЖҰМЫС ТӘЖІРИБЕСІ' } },
    education: { idx: '03', title: { ru: 'ОБРАЗОВАНИЕ И ЯЗЫКИ', en: 'EDUCATION & LANGUAGES', kz: 'БІЛІМ ЖӘНЕ ТІЛДЕР' } },
    projects: {
      idx: '04',
      title: { ru: 'АРХИТЕКТУРА И КЕЙСЫ', en: 'ARCHITECTURE & CASES', kz: 'АРХИТЕКТУРА ЖӘНЕ КЕЙСТЕР' },
      sub: {
        ru: 'Обезличенные боевые и лабораторные проекты. Нажмите на любую карточку для разбора схемы.',
        en: 'Sanitized production and lab case studies. Click any card for the full architecture breakdown.',
        kz: 'Жасырылған өндірістік және зертханалық кейстер. Схеманы көру үшін карточканы басыңыз.',
      },
    },
    toolkit: {
      idx: '05',
      title: { ru: 'SECURITY TOOLKIT (LIVE)', en: 'SECURITY TOOLKIT (LIVE)', kz: 'SECURITY TOOLKIT (LIVE)' },
      sub: {
        ru: 'Интерактивные мини-инструменты прямо в браузере — 100% локально, без отправки данных в сеть.',
        en: 'Interactive client-side utilities — 100% local in your browser, zero outbound requests.',
        kz: 'Браузердегі интерактивті құралдар — 100% локалды, желіге дерек жібермейді.',
      },
    },
    skills: {
      idx: '06',
      title: { ru: 'МАТРИЦА НАВЫКОВ', en: 'SKILL MATRIX', kz: 'ДАҒДЫ МАТРИЦАСЫ' },
    },
    certs: {
      idx: '07',
      title: { ru: 'СЕРТИФИКАТЫ И СПЕЦИАЛИЗАЦИИ', en: 'CERTIFICATES & SPECIALIZATIONS', kz: 'СЕРТИФИКАТТАР МЕН МАМАНДАНУЛАР' },
      sub: {
        ru: '8 подтверждённых сертификатов и специализаций (Coursera, Cisco, IBM, Stanford, Academica). Нажмите на карточку для проверки ID и ссылки.',
        en: '8 verified certificates and specializations (Coursera, Cisco, IBM, Stanford, Academica). Click any card to inspect the ID and verification link.',
        kz: '8 расталған сертификат пен мамандану (Coursera, Cisco, IBM, Stanford, Academica). ID мен тексеру сілтемесін көру үшін карточканы басыңыз.',
      },
    },
  },
  contact: {
    heading: {
      ru: 'Давайте работать вместе',
      en: "Let's build resilient security",
      kz: 'Бірге қауіпсіз жүйе құрайық',
    },
    sub: {
      ru: 'Открыт к позициям SOC Engineer / SIEM Engineer / Security Automation и интересным ИБ-задачам.',
      en: 'Open to SOC Engineer / SIEM Engineer / Security Automation roles and high-impact security projects.',
      kz: 'SOC Engineer / SIEM Engineer / Security Automation позициялары мен қызықты АҚ жобаларына ашықпын.',
    },
    copyEmail: { ru: 'Скопировать Email', en: 'Copy Email', kz: 'Email көшіру' },
    copyTg: { ru: 'Скопировать Telegram', en: 'Copy Telegram', kz: 'Telegram көшіру' },
    copied: { ru: 'Скопировано!', en: 'Copied!', kz: 'Көшірілді!' },
    localTime: { ru: 'Время в Астане', en: 'Astana time', kz: 'Астана уақыты' },
  },
  common: {
    now: { ru: 'Сейчас', en: 'Present', kz: 'Қазір' },
    details: { ru: 'Подробнее', en: 'Details', kz: 'Толығырақ' },
    close: { ru: 'Закрыть', en: 'Close', kz: 'Жабу' },
    stack: { ru: 'Стек и инструменты', en: 'Stack & Tools', kz: 'Стек және құралдар' },
    copy: { ru: 'Копировать', en: 'Copy', kz: 'Көшіру' },
    print: { ru: 'Печать / PDF', en: 'Print / PDF', kz: 'Басып шығару / PDF' },
  },
};
