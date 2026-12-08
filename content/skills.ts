// Skill groups. Only skills evidenced in the project briefs or the CV.
import type { Localized } from './types';

export type SkillGroup = {
  id: 'frontend' | 'backend' | 'native' | 'integration' | 'devops';
  title: Localized;
  /** Optional one-line context for the group. */
  note?: Localized;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: { tr: 'Frontend', en: 'Frontend' },
    note: {
      tr: 'Erişilebilir, açık/koyu temalı, mobil uyumlu arayüzler.',
      en: 'Accessible, light/dark, responsive interfaces.',
    },
    skills: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Radix UI',
      'TanStack Query',
      'Motion',
      'Vite',
      'Recharts / Lightweight Charts',
    ],
  },
  {
    id: 'backend',
    title: { tr: 'Backend', en: 'Backend' },
    note: {
      tr: 'API’ler, veri katmanı ve servis mimarisi.',
      en: 'APIs, data layer and service architecture.',
    },
    skills: [
      'C# / .NET',
      'ASP.NET Core',
      'Entity Framework Core',
      'Node.js',
      'Fastify',
      'Express',
      'Go',
      'Python',
      'PostgreSQL',
      'SQL Server',
      'MongoDB',
      'SQLite',
      'Redis',
      'Drizzle ORM',
      'REST API',
      'JWT / OAuth',
      'Microservices',
      'NATS JetStream',
      'RabbitMQ',
    ],
  },
  {
    id: 'native',
    title: { tr: 'Mobil · macOS · TV', en: 'Mobile · macOS · TV' },
    note: {
      tr: 'Sisteme entegre masaüstü uygulamaları ve kumandayla kullanılan TV arayüzleri.',
      en: 'System-integrated desktop apps and remote-driven TV interfaces.',
    },
    skills: [
      'Swift',
      'SwiftUI',
      'AppKit',
      'Metal',
      'Core Animation',
      'Swift Charts',
      'Electron',
      'Android TV / 10-foot UI',
    ],
  },
  {
    id: 'integration',
    title: { tr: 'Entegrasyon ve otomasyon', en: 'Integration & automation' },
    note: {
      tr: 'Kurumsal sistemleri ve yapay zekâyı iş akışlarına bağlamak.',
      en: 'Connecting enterprise systems and AI to workflows.',
    },
    skills: [
      'ERP entegrasyonları',
      'BPM / low-code iş akışları',
      'LLM entegrasyonu (JSON Schema çıktı)',
      'Yedekli model zincirleri',
      'Yerel AI (Ollama, mflux)',
      'AI OCR',
      'Zamanlanmış veri toplayıcılar',
      'Platform API’leri ve OAuth',
      'FFmpeg medya hattı',
    ],
  },
  {
    id: 'devops',
    title: { tr: 'DevOps ve sistem yönetimi', en: 'DevOps & sysadmin' },
    note: {
      tr: 'Kendi sunucumda ya da bulutta yayın, işletme ve test.',
      en: 'Shipping, running and testing on my own server or in the cloud.',
    },
    skills: [
      'Docker / Docker Compose',
      'Caddy',
      'Linux sunucu (VDS)',
      'Vercel',
      'launchd servisleri',
      'Cron / zamanlanmış işler',
      'Git / GitHub',
      'Vitest',
      'Playwright',
    ],
  },
];

/**
 * Some skill names are Turkish phrases; EN rendering uses this map.
 * Names not listed here are the same in both languages.
 */
export const skillNameEn: Record<string, string> = {
  'ERP entegrasyonları': 'ERP integrations',
  'BPM / low-code iş akışları': 'BPM / low-code workflows',
  'LLM entegrasyonu (JSON Schema çıktı)': 'LLM integration (JSON Schema output)',
  'Yedekli model zincirleri': 'Model fallback chains',
  'Yerel AI (Ollama, mflux)': 'Local AI (Ollama, mflux)',
  'Zamanlanmış veri toplayıcılar': 'Scheduled data collectors',
  'Platform API’leri ve OAuth': 'Platform APIs & OAuth',
  'FFmpeg medya hattı': 'FFmpeg media pipeline',
  'Linux sunucu (VDS)': 'Linux server (VDS)',
  'launchd servisleri': 'launchd services',
  'Cron / zamanlanmış işler': 'Cron / scheduled jobs',
};
