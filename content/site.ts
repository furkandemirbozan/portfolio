// Site-wide identity, contact and section copy (TR primary, EN secondary).
// Source of truth for the text: tasks/04-content.md -> "## Final içerik".
import type { Localized } from './types';

export type SocialLink = {
  id: 'github' | 'linkedin' | 'x';
  label: string;
  /** Empty string = not published; the UI must skip it. */
  url: string;
};

export type WhatIDoArea = {
  id: 'integrations' | 'automation-ai' | 'web' | 'native' | 'devops';
  /** Suggested lucide icon name; the scaffold may ignore it. */
  icon: string;
  title: Localized;
  body: Localized;
};

export const site = {
  name: 'Furkan Demirbozan',
  title: { tr: 'Full Stack Developer', en: 'Full Stack Developer' } satisfies Localized,
  location: { tr: 'İstanbul, Türkiye', en: 'Istanbul, Türkiye' } satisfies Localized,
  email: 'furkan97demirbozan@gmail.com',
  phone: {
    /** For tel: links. */
    e164: '+905426229798',
    display: '+90 542 622 97 98',
  },
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/furkandemirbozan' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/furkan-demirbozan/' },
    // No X/Twitter account yet (Q6). Keep the slot; fill `url` later to publish it.
    { id: 'x', label: 'X', url: '' },
  ] satisfies SocialLink[],
  languages: [
    { name: { tr: 'Türkçe', en: 'Turkish' }, level: { tr: 'Ana dil', en: 'Native' } },
    { name: { tr: 'İngilizce', en: 'English' }, level: { tr: 'B1', en: 'B1' } },
  ] satisfies { name: Localized; level: Localized }[],

  seo: {
    title: {
      tr: 'Furkan Demirbozan — Full Stack Developer',
      en: 'Furkan Demirbozan — Full Stack Developer',
    } satisfies Localized,
    description: {
      tr: 'İstanbul’da Full Stack Developer. Web platformları, kurumsal entegrasyonlar, macOS uygulamaları ve yapay zekâ destekli otomasyonlar.',
      en: 'Full Stack Developer in Istanbul. Web platforms, enterprise integrations, macOS apps and AI-assisted automation.',
    } satisfies Localized,
  },

  hero: {
    eyebrow: {
      tr: 'Furkan Demirbozan · Full Stack Developer',
      en: 'Furkan Demirbozan · Full Stack Developer',
    } satisfies Localized,
    /** Recommended option. Alternatives below are kept for the design pass. */
    headline: {
      tr: 'Fikirden çalışan ürüne.',
      en: 'From idea to working product.',
    } satisfies Localized,
    subline: {
      tr: 'Web platformları, kurumsal entegrasyonlar, macOS araçları ve yapay zekâ destekli üretim hatları geliştiriyorum. Burası, bu ürünlerin bir araya geldiği yer.',
      en: 'I build web platforms, enterprise integrations, macOS tools and AI-assisted production pipelines. This is where those products come together.',
    } satisfies Localized,
    alternatives: [
      {
        headline: {
          tr: 'Ürünler, araçlar ve otomasyonlar — tek kapıdan.',
          en: 'Products, tools and automations — one front door.',
        },
        subline: {
          tr: 'Canlı bir yatırım analitiği platformundan masaüstü uygulamalarına kadar, uçtan uca geliştirdiğim işler.',
          en: 'From a live investment analytics platform to desktop apps — work I build end to end.',
        },
      },
      {
        headline: {
          tr: 'Veriden arayüze, uçtan uca yazılım.',
          en: 'Software end to end, from data to interface.',
        },
        subline: {
          tr: 'Backend, arayüz, entegrasyon ve yayın altyapısını tek elden kuran bir Full Stack Developer.',
          en: 'A Full Stack Developer who builds the backend, the interface, the integrations and the deployment.',
        },
      },
    ] satisfies { headline: Localized; subline: Localized }[],
    ctaPrimary: { tr: 'Projeleri gör', en: 'See the projects' } satisfies Localized,
    ctaSecondary: { tr: 'İletişime geç', en: 'Get in touch' } satisfies Localized,
  },

  about: {
    heading: { tr: 'Hakkımda', en: 'About' } satisfies Localized,
    short: {
      tr: 'İstanbul’da yaşayan bir Full Stack Developer’ım. Aralık 2024’ten bu yana Aile Holding’de kurumsal uygulamalar ve entegrasyonlar geliştiriyorum; boş zamanımda kendi ürünlerimi yapıyorum.',
      en: 'I’m a Full Stack Developer based in Istanbul. Since December 2024 I’ve been building enterprise applications and integrations at Aile Holding, and I build my own products on the side.',
    } satisfies Localized,
    long: {
      tr: [
        'Sakarya Üniversitesi’nde Çevre Mühendisliği okudum ve kısa bir süre laboratuvarda çalıştım. 2023’te yazılıma geçtim: Anadolu Üniversitesi’nde Bilgisayar Programcılığı okumaya başladım, 2024’te Wissen Akademie’nin Full Stack programını tamamladım.',
        'Aralık 2024’ten beri Aile Holding’de Full Stack Developer olarak çalışıyorum. İşimin büyük kısmı, şirketin ERP ve iş akışı sistemlerini birbirine ve günlük kullanılan uygulamalara bağlamak: API’ler, otomasyonlar, çalışan uygulamaları ve bunların arkasındaki veri katmanı.',
        'İş dışında kendi ürünlerimi geliştiriyorum. Canlıda çalışan bir yatırım analitiği platformu, yapay zekâ ile kısa video üreten bir üretim hattı ve macOS için masaüstü araçları bunlardan bazıları. Fikirden yayına kadar her adımı — veri, backend, arayüz, sunucu — kendim kuruyorum.',
        'Bu site, o ürünlerin ortak giriş kapısı. Yeni uygulamalar hazır oldukça burada yer alacak.',
      ],
      en: [
        'I studied Environmental Engineering at Sakarya University and worked briefly in a laboratory. In 2023 I moved into software: I started Computer Programming at Anadolu University and in 2024 completed Wissen Akademie’s Full Stack programme.',
        'Since December 2024 I’ve been a Full Stack Developer at Aile Holding. Most of my work is connecting the company’s ERP and workflow systems to each other and to the apps people use every day: APIs, automations, employee-facing applications and the data layer behind them.',
        'Outside work I build my own products — among them a live investment analytics platform, an AI-assisted pipeline that produces short videos, and desktop tools for macOS. I set up every step myself, from data and backend to interface and servers.',
        'This site is the front door to those products. New apps will appear here as they are ready.',
      ],
    } satisfies Localized<string[]>,
  },

  whatIDo: {
    heading: { tr: 'Ne yapıyorum', en: 'What I do' } satisfies Localized,
    areas: [
      {
        id: 'integrations',
        icon: 'workflow',
        title: { tr: 'BPM / ERP entegrasyonları', en: 'BPM / ERP integrations' },
        body: {
          tr: 'Kurumsal ERP ve iş akışı sistemlerini API’lerle birbirine ve şirket içi uygulamalara bağlıyorum. Elle yapılan veri girişini azaltan, onay süreçlerini otomatik başlatan servisler yazıyorum.',
          en: 'I connect enterprise ERP and workflow systems to each other and to internal apps through APIs, writing services that cut manual data entry and start approval flows automatically.',
        },
      },
      {
        id: 'automation-ai',
        icon: 'sparkles',
        title: { tr: 'Otomasyon ve yapay zekâ araçları', en: 'Automation & AI tools' },
        body: {
          tr: 'LLM’leri şemaya bağlı, doğrulanmış çıktı üretecek şekilde iş akışlarına yerleştiriyorum. Bulut ve yerel modelleri yedekli zincirlerle, maliyeti gözeterek kullanıyorum.',
          en: 'I put LLMs into workflows so they return schema-bound, validated output, and run cloud and local models in fallback chains with an eye on cost.',
        },
      },
      {
        id: 'web',
        icon: 'layout-dashboard',
        title: { tr: 'Web (full stack)', en: 'Web (full stack)' },
        body: {
          tr: 'Next.js ve TypeScript ile arayüz, .NET, Node.js veya Go ile API, PostgreSQL ve Redis ile veri katmanı. Veri toplama işlerinden kimlik doğrulamaya kadar ürünün tamamını kuruyorum.',
          en: 'Interfaces with Next.js and TypeScript, APIs with .NET, Node.js or Go, data with PostgreSQL and Redis — the whole product, from data collection jobs to authentication.',
        },
      },
      {
        id: 'native',
        icon: 'app-window',
        title: { tr: 'macOS, mobil ve TV', en: 'macOS, mobile & TV' },
        body: {
          tr: 'Swift ve SwiftUI ile sisteme derinlemesine entegre macOS uygulamaları geliştiriyorum. Web’in dışındaki ekranlar için de uygulama yazıyorum; örneğin TV ekranı için bir Android uygulaması (APK).',
          en: 'I build macOS apps in Swift and SwiftUI that integrate deeply with the system, and I also write apps for screens beyond the browser — for example an Android app (APK) for a TV screen.',
        },
      },
      {
        id: 'devops',
        icon: 'server',
        title: { tr: 'DevOps ve self-hosting', en: 'DevOps & self-hosting' },
        body: {
          tr: 'Uygulamalarımı Docker ve Caddy ile kendi sunucumda ya da Vercel’de yayınlıyorum. Zamanlanmış işler, yedekleme ve servis olarak çalışan worker’ları kendim kurup işletiyorum.',
          en: 'I ship my apps on my own server with Docker and Caddy, or on Vercel, and set up and run scheduled jobs, backups and always-on workers myself.',
        },
      },
    ] satisfies WhatIDoArea[],
  },

  sections: {
    projects: { tr: 'Projeler', en: 'Projects' } satisfies Localized,
    featured: { tr: 'Öne çıkanlar', en: 'Featured' } satisfies Localized,
    moreProjects: { tr: 'Diğer işler', en: 'More work' } satisfies Localized,
    skills: { tr: 'Beceriler', en: 'Skills' } satisfies Localized,
    experience: { tr: 'Deneyim', en: 'Experience' } satisfies Localized,
    education: { tr: 'Eğitim', en: 'Education' } satisfies Localized,
    contact: { tr: 'İletişim', en: 'Contact' } satisfies Localized,
  },

  projectLabels: {
    live: { tr: 'Canlı', en: 'Live' } satisfies Localized,
    repo: { tr: 'Kaynak kod', en: 'Source code' } satisfies Localized,
    loginRequired: { tr: 'Giriş gerekli', en: 'Login required' } satisfies Localized,
    noRepo: { tr: 'Kaynak kod paylaşılmıyor', en: 'Source code not public' } satisfies Localized,
    problem: { tr: 'Problem', en: 'Problem' } satisfies Localized,
    solution: { tr: 'Çözüm', en: 'Solution' } satisfies Localized,
    highlights: { tr: 'Öne çıkanlar', en: 'Highlights' } satisfies Localized,
    stack: { tr: 'Teknolojiler', en: 'Stack' } satisfies Localized,
  },

  /** Placeholder slot for future products. Never fill with invented products. */
  comingSoon: {
    enabled: true,
    title: { tr: 'Yakında', en: 'Coming soon' } satisfies Localized,
    body: {
      tr: 'Yeni uygulamalar hazır oldukça bu alana eklenecek.',
      en: 'New apps will be added here as they are ready.',
    } satisfies Localized,
  },

  contact: {
    heading: { tr: 'İletişim', en: 'Contact' } satisfies Localized,
    body: {
      tr: 'Bir proje, iş fikri ya da private projelerimden birinin demosu için yazabilirsiniz. E-posta en hızlı yol.',
      en: 'Write to me about a project, a job, or a demo of one of my private projects. Email is the fastest way to reach me.',
    } satisfies Localized,
    emailLabel: { tr: 'E-posta', en: 'Email' } satisfies Localized,
    phoneLabel: { tr: 'Telefon', en: 'Phone' } satisfies Localized,
    copyEmail: { tr: 'E-postayı kopyala', en: 'Copy email' } satisfies Localized,
    copied: { tr: 'Kopyalandı', en: 'Copied' } satisfies Localized,
  },

  footer: {
    /** Render the current year at build time; do not hard-code it. */
    rights: { tr: 'Tüm hakları saklıdır.', en: 'All rights reserved.' } satisfies Localized,
  },
};

export type Site = typeof site;
