// Experience and education timeline. Source: old CV PDF + QUESTIONS.md (Q7, Q8).
// Dates are "YYYY-MM"; end = null means ongoing.
import type { Localized } from './types';

export type TimelineItem = {
  id: string;
  org: string;
  /**
   * Hidden client-side toggle swaps in an alternate org name. The alternate string itself is
   * NOT stored here (it must never reach prerendered HTML/RSC) — it lives in
   * components/marketing/experience/org-alt.ts, loaded with import() only after the combo.
   */
  orgAltToggle?: boolean;
  role: Localized;
  location?: Localized;
  start: string;
  end: string | null;
  kind: 'work' | 'education' | 'bootcamp';
  /** Short bullet points; keep them high-level for employer work. */
  points: Localized<string[]>;
};

export const experience: TimelineItem[] = [
  {
    id: 'aile-holding',
    org: 'Aile Holding',
    /** Alternate display name toggle (hidden; see 06-build-log "Gizli özellik", T33). */
    orgAltToggle: true,
    role: { tr: 'Full Stack Developer', en: 'Full Stack Developer' },
    location: { tr: 'İstanbul', en: 'Istanbul' },
    start: '2024-12',
    end: null,
    kind: 'work',
    points: {
      tr: [
        'C# (.NET) ve JavaScript ile REST API’ler geliştiriyor, sistemler arası entegrasyonları yürütüyorum.',
        'ERP entegrasyonlarıyla stok, muhasebe ve sipariş süreçlerini otomatikleştiriyorum.',
        'Low-code iş akışı platformunda süreçleri otomatikleştiriyor, platformun yetmediği yerlerde JavaScript ve C# ile özel çözümler yazıyorum.',
        'SQL Server ve PostgreSQL ile veri katmanı, API gateway ve performans iyileştirmeleri üzerinde çalışıyorum.',
        'Kurum içi uygulamalar geliştiriyorum: yapay zekâ destekli masraf uygulaması ve çalışan portalının yeniden tasarımı.',
      ],
      en: [
        'I build REST APIs with C# (.NET) and JavaScript and run integrations between systems.',
        'I automate stock, accounting and order processes through ERP integrations.',
        'I automate processes on a low-code workflow platform and write custom JavaScript and C# where the platform falls short.',
        'I work on the data layer with SQL Server and PostgreSQL, on API gateway work and on performance improvements.',
        'I build internal applications: an AI-assisted expense app and a redesign of the employee portal.',
      ],
    },
  },
  {
    id: 'avrasya-lab',
    org: 'Avrasya Çevre Laboratuvarı',
    role: { tr: 'Çevre Mühendisi', en: 'Environmental Engineer' },
    start: '2023-03',
    end: '2023-08',
    kind: 'work',
    points: {
      tr: ['Çevresel analizler, laboratuvar testleri ve raporlama, saha çalışmaları. Yazılıma geçmeden önceki son işim.'],
      en: ['Environmental analyses, laboratory testing and reporting, field work. My last role before moving into software.'],
    },
  },
];

export const education: TimelineItem[] = [
  {
    id: 'anadolu',
    org: 'Anadolu Üniversitesi',
    role: { tr: 'Bilgisayar Programcılığı', en: 'Computer Programming' },
    location: { tr: 'Eskişehir', en: 'Eskişehir' },
    start: '2023',
    end: null, // ongoing (confirmed by owner, Q15)
    kind: 'education',
    points: { tr: [], en: [] },
  },
  {
    id: 'wissen',
    org: 'Wissen Akademie',
    role: { tr: 'BAU Bright Full Stack Programlama (bootcamp)', en: 'BAU Bright Full Stack Programming (bootcamp)' },
    start: '2024-02',
    end: '2024-08',
    kind: 'bootcamp',
    points: {
      tr: [
        'Veri yapıları, algoritmalar, nesne yönelimli programlama ve SOLID.',
        'ASP.NET Core MVC, Entity Framework Core ve SQL Server ile backend; JWT ile REST API; React ile arayüz.',
        'Program kapsamında bir e-ticaret uygulamasının geliştirilmesinde yer aldım.',
      ],
      en: [
        'Data structures, algorithms, object-oriented programming and SOLID.',
        'Backend with ASP.NET Core MVC, Entity Framework Core and SQL Server; REST APIs with JWT; front end with React.',
        'Took part in building an e-commerce application during the programme.',
      ],
    },
  },
  {
    id: 'sakarya',
    org: 'Sakarya Üniversitesi',
    role: { tr: 'Çevre Mühendisliği', en: 'Environmental Engineering' },
    location: { tr: 'Sakarya', en: 'Sakarya' },
    start: '2016',
    end: '2021',
    kind: 'education',
    points: { tr: [], en: [] },
  },
];

export const timelineLabels = {
  present: { tr: 'Günümüz', en: 'Present' } satisfies Localized,
  ongoing: { tr: 'Devam ediyor', en: 'Ongoing' } satisfies Localized,
};
