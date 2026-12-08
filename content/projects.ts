// Project catalogue. Framed as the products of a growing ecosystem.
// Sources: tasks/03-project-briefs/*.md (+ QUESTIONS.md decisions).
// Rules: no repo link for private work, no internal system names for employer work,
// no invented facts. Strings starting with "TODO:" must be filled by the owner.
import type { Localized } from './types';

export type ProjectStatus = 'live' | 'private' | 'public' | 'internal';

export type ProjectImage = {
  /** Path under /public. */
  src: string;
  alt: Localized;
  width?: number;
  height?: number;
  /**
   * Pre-cropped 16:10 version used when this image is the card thumbnail / detail lead visual,
   * so a tall screenshot is not shipped just to show its top (T33, ux m12).
   */
  lead?: { src: string; width: number; height: number };
};

export type ProjectCopy = {
  /** One line for cards. */
  pitch: string;
  /** 2–4 sentences for the detail page intro. */
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
};

export type Project = {
  slug: string;
  /** Product name (TR / default). */
  title: string;
  /** English title when `title` is a Turkish description, not a brand name (read via projectTitle()). */
  titleEn?: string;
  featured: boolean;
  order: number;
  status: ProjectStatus;
  category: Localized;
  tags: string[];
  stack: string[];
  /** Hex accent colour from the brief. */
  accent: string;
  /** Year the work was built; null = unknown (owner to provide). */
  year: number | null;
  links: { live?: string; repo?: string };
  badge?: Localized;
  /** Short mandatory notice shown on the card and detail page (e.g. disclaimers). */
  notice?: Localized;
  /** Suggested lucide icon name for cards without images. */
  icon?: string;
  /**
   * Slug of the product this one belongs to (a smaller sibling in the same family, T41).
   * Children are shown under their parent (sidebar, parent card, parent detail page) and are
   * never listed as top-level cards.
   */
  parent?: string;
  /** Very short descriptor used when listed under its parent (e.g. "personal tracker"). */
  tagline?: Localized;
  images: ProjectImage[];
  i18n: Localized<ProjectCopy>;
};

const PRIVATE_BADGE: Localized = {
  tr: 'Private / İstek üzerine demo',
  en: 'Private / Demo on request',
};

export const projects: Project[] = [
  // ───────────────────────────── Featured ─────────────────────────────
  {
    slug: 'lotlist',
    title: 'Lotlist',
    featured: true,
    order: 1,
    status: 'live',
    category: { tr: 'FinTech · Veri hattı · Full stack', en: 'FinTech · Data pipeline · Full stack' },
    tags: ['FinTech', 'Data', 'AI', 'Full stack'],
    stack: ['Next.js', 'TypeScript', '.NET 10', 'PostgreSQL', 'MongoDB', 'Redis', 'Fastify', 'Docker', 'Caddy', 'LLM'],
    accent: '#C8F04A',
    year: 2026,
    links: { live: 'https://lotlist.com.tr' },
    badge: PRIVATE_BADGE,
    notice: { tr: 'Giriş gerekli', en: 'Login required' },
    icon: 'candlestick-chart',
    images: [
      {
        src: '/projects/lotlist/sektor-haritasi-genel-desktop-dark.webp',
        alt: {
          tr: 'ABD sektör ısı haritası ve dönem getirisi tablosu, koyu tema',
          en: 'US sector heatmap with a period-return table, dark theme',
        },
        width: 1188,
        height: 3038,
        lead: { src: '/projects/lotlist/sektor-haritasi-lead.webp', width: 1188, height: 743 },
      },
      {
        src: '/projects/lotlist/takvim-desktop-dark.webp',
        alt: {
          tr: 'Birleşik piyasa takvimi: ekonomik veriler, merkez bankası kararları, bilançolar ve halka arzlar',
          en: 'Unified market calendar: economic data, central-bank decisions, earnings and IPOs',
        },
        width: 1188,
        height: 1997,
      },
      {
        src: '/projects/lotlist/halka-arz-desktop-dark.webp',
        alt: {
          tr: 'Halka arz takibi: özet kartlar, takvim ve değerleme tablosu',
          en: 'IPO tracker: summary cards, calendar and valuation table',
        },
        width: 1188,
        height: 863,
      },
      {
        src: '/projects/lotlist/kongre-islemleri-desktop-light.webp',
        alt: {
          tr: 'ABD Kongre üyelerinin beyan ettiği hisse işlemleri listesi, açık tema',
          en: 'Stock trades disclosed by US Congress members, light theme',
        },
        width: 1188,
        height: 2807,
      },
      {
        src: '/projects/lotlist/takvim-mobile-dark.webp',
        alt: {
          tr: 'Piyasa takviminin mobil görünümü',
          en: 'Mobile view of the market calendar',
        },
        width: 750,
        height: 1356,
      },
    ],
    i18n: {
      tr: {
        pitch: 'BIST ve ABD piyasaları için analiz, takvim ve yapay zekâ asistanını tek panelde toplayan yatırım analitiği platformu.',
        summary:
          'Lotlist; hisse analizi, ekonomik takvim, sektör ısı haritaları, bilançolar, halka arzlar ve kripto sayfalarını tek bir arayüzde sunar. Arka planda 30’dan fazla zamanlanmış veri toplayıcı resmî ve açık kaynaklardan veri çeker. Tek başıma geliştirip kendi sunucumda yayınladığım, giriş gerektiren canlı bir ürün.',
        problem:
          'Hem BIST hem ABD hissesi takip eden bir yatırımcı; fiyat, makro takvim, bilanço, halka arz ve haberi farklı sitelerden, farklı biçimlerde topluyor. Türkçe, tek yerde ve sade bir analiz ekranı yok.',
        solution:
          'Takvimden sektöre, sektörden hisseye ve habere uzanan tek bir akış. Veri toplayıcılar idempotent çalışır ve kota sınırlarına uyar; önbellekli API, Next.js arayüzünü besler. Platform verisiyle sınırlı bir yapay zekâ asistanı soruları yanıtlar. Backend, canlı trafik kesilmeden Node.js + MongoDB’den .NET 10 + PostgreSQL’e taşındı.',
        highlights: [
          'Hisse detay ekranı: mum grafik, teknik göstergeler ve birden çok göstergeyi birleştiren yön skoru',
          'Ekonomik veri, merkez bankası kararları, bilanço, halka arz ve temettü günlerini birleştiren piyasa takvimi',
          'BIST ve ABD için sektör ısı haritaları ve dönem getirileri',
          'Yalnız platform verisine erişen, akış hâlinde yanıt veren yapay zekâ analist asistanı',
          'Canlıda kesintisiz backend göçü: gölge karşılaştırma ve aç-kapa geçişiyle doğrulandı',
        ],
      },
      en: {
        pitch: 'An investment analytics platform that brings analysis, market calendars and an AI assistant for Borsa Istanbul and US markets into one panel.',
        summary:
          'Lotlist brings stock analysis, an economic calendar, sector heatmaps, earnings, IPOs and crypto pages into one interface. More than 30 scheduled collectors pull data from official and open sources behind the scenes. A live, login-only product I built on my own and run on my own server.',
        problem:
          'An investor following both Turkish and US stocks has to gather prices, the macro calendar, earnings, IPOs and news from different sites in different formats. There was no simple, single-place analysis screen in Turkish.',
        solution:
          'One flow from the calendar to sectors, from sectors to stocks and news. Collectors are idempotent and stay within quota limits; a cached API feeds the Next.js front end. An AI assistant answers questions using platform data only. The backend was migrated from Node.js + MongoDB to .NET 10 + PostgreSQL without interrupting live traffic.',
        highlights: [
          'Stock detail view: candlestick chart, technical indicators and a direction score that combines several of them',
          'A market calendar combining economic data, central-bank decisions, earnings, IPOs and dividend dates',
          'Sector heatmaps and period returns for Borsa Istanbul and US markets',
          'A streaming AI analyst assistant that only accesses platform data',
          'A zero-downtime backend migration, verified with shadow comparison and a feature switch',
        ],
      },
    },
  },
  // ── Lotlist family (child of lotlist; order 1.5 → prev/next right after Lotlist) ──
  {
    slug: 'fd-portfoy',
    title: 'FD Portföy',
    titleEn: 'FD Portfolio',
    parent: 'lotlist',
    tagline: { tr: 'kişisel takip', en: 'personal tracker' },
    featured: false,
    order: 1.5,
    status: 'private',
    category: { tr: 'FinTech · Kişisel portföy takibi', en: 'FinTech · Personal portfolio tracking' },
    tags: ['FinTech', 'Full stack'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Neon Postgres', 'Vercel'],
    accent: '#AECB5C', // Lotlist lemon, slightly muted — same family
    year: 2026,
    links: {}, // no live / repo link on purpose (T41)
    badge: PRIVATE_BADGE,
    notice: { tr: 'Yatırım tavsiyesi değildir.', en: 'Not investment advice.' },
    icon: 'chart-pie',
    images: [], // brand-free mockup (FdPortfoyScreen)
    i18n: {
      tr: {
        pitch: 'Lotlist ailesinden, kişisel ölçekte bir takip sayfası: BIST, ABD hisseleri, kripto ve gram altın/gümüş/platin tek ekranda.',
        summary:
          'FD Portföy, Lotlist’in küçük ve kişisel yan ürünü. Lotlist geniş bir analiz platformuyken bu uygulama tek bir şeye odaklanır: kendi varlıklarımı farklı piyasalarda tek ekranda izlemek. Varlıklar eklenir; maliyet, güncel değer, kâr/zarar ve dağılım hesaplanır. Tasarım dili Lotlist’ten gelir.',
        problem:
          'BIST hissesi, ABD hissesi, kripto ve gram altın gibi varlıklar ayrı uygulamalarda, ayrı para birimlerinde izlenince toplam tablo kayboluyor. Lotlist’in kapsamlı analiz ekranları ise günlük “portföyüm ne durumda” sorusu için fazla geniş.',
        solution:
          'Fiyatlar sunucu tarafında, kısa süreli önbellekli bir fiyat servisiyle toplanır; aynı anda gelen istekler tekilleştirilir. Gram altın, gümüş ve platin TL’ye çevrilerek hesaplanır. Portföy Neon Postgres’te saklanır ve kayıt durumu arayüzde görünür. Next.js 16 ile yazıldı, Vercel’de çalışır.',
        highlights: [
          'BIST, ABD hisseleri, kripto ve gram altın/gümüş/platin tek portföyde: maliyet, değer, kâr/zarar ve halka dağılım grafiği',
          'Sunucu tarafında önbellekli fiyat servisi; hata durumunda son geçerli fiyat korunur',
          'TL’ye çevrilmiş gram emtia fiyatları',
          'Üstte kayan fiyat bandı',
          'Piyasa takvimleri ve ABD Kongre işlemleri sayfaları (şimdilik örnek veriyle)',
        ],
      },
      en: {
        pitch: 'A personal-scale tracker from the Lotlist family: Turkish stocks, US stocks, crypto and gold/silver/platinum per gram on one screen.',
        summary:
          'FD Portfolio is Lotlist’s small, personal companion. Where Lotlist is a broad analytics platform, this app does one thing: track my own holdings across markets on a single screen. Holdings are added; cost basis, market value, P&L and allocation are calculated. The design language comes from Lotlist.',
        problem:
          'When Turkish stocks, US stocks, crypto and gram gold live in separate apps and currencies, the overall picture gets lost. Lotlist’s in-depth analysis screens, on the other hand, are too broad for the everyday “how is my portfolio doing” question.',
        solution:
          'Prices are gathered server-side by a short-lived cached price service that de-duplicates concurrent requests. Gold, silver and platinum are priced per gram in Turkish lira. The portfolio is stored in Neon Postgres and the save status is shown in the interface. Built with Next.js 16, running on Vercel.',
        highlights: [
          'Turkish stocks, US stocks, crypto and gold/silver/platinum per gram in one portfolio: cost, value, P&L and a donut allocation chart',
          'Server-side cached price service; the last good price is kept when a source fails',
          'Gram commodity prices converted to Turkish lira',
          'A scrolling price ticker at the top',
          'Market calendar and US Congress trades pages (sample data for now)',
        ],
      },
    },
  },
  {
    slug: 'shorts-factory',
    title: 'Shorts Factory',
    featured: true,
    order: 2,
    status: 'private',
    category: { tr: 'Yapay zekâ · Otomasyon · Medya', en: 'AI · Automation · Media' },
    tags: ['AI', 'Automation', 'Media', 'Full stack'],
    stack: ['Next.js', 'TypeScript', 'Python', 'PostgreSQL', 'Drizzle', 'FFmpeg', 'LLM orchestration', 'Local AI', 'OAuth', 'Vercel'],
    accent: '#F2B33D',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'clapperboard',
    images: [],
    i18n: {
      tr: {
        pitch: 'Bir web panelinden yönetilen, konudan yayına hazır dikey videoya kadar her adımı yapay zekâ ile yürüten bir video üretim hattı.',
        summary:
          'Panelden bir hikâye fikri yazılır ya da bir kanal için konu paketi ürettirilir; onaylanan işleri bir Mac mini üzerinde servis olarak çalışan worker sırayla alır. Worker senaryoyu yazıp denetler, sahneleri planlar, seslendirmeyi ve görselleri üretir, altyazılı dikey videoyu render eder. Paylaşım yalnızca video başına sahibin tıklamasıyla yapılır.',
        problem:
          'Kısa video kanalı işletmek her video için senaryo, ses, görsel, kurgu ve birden çok platforma yükleme demek. Ücretli servislerle maliyet hızla artar; ücretsiz katmanlar ise kota ve geçici hatalar yüzünden güvenilmezdir. Tarih ve kıssa gibi konularda uydurma bilgi ayrıca risklidir.',
        solution:
          'Paneldeki “Oluştur” düğmesinden paylaşıma kadar on istasyonlu bir üretim hattı. Yapay zekâ kullanan istasyonlarda (konu, senaryo, sahne planı) bir model yanıt vermezse sıradakine, sağlayıcı tükenirse bir sonrakine geçilir; hiçbiri olmazsa iş bozulmaz, ertelenir ve tamamlanan adımlar önbellekte korunur. Yanıt gelmesi yetmez: her çıktı kurallara göre denetlenir. Kanalın tonu, görsel stili ve yasakları kodda değil, kanal başına bir kılavuz dokümanında durur.',
        highlights: [
          '“Oluştur”dan paylaşıma on istasyonlu hat; her yapay zekâ istasyonunun kendi yedekli model zinciri var, bulut ve yerel modeller birlikte',
          'Hata yerine erteleme: zincir tükenirse iş beklemeye alınır, önceki adımların sonuçları önbellekte kalır (senaryo geçtiyse yeniden yazılmaz)',
          'Zinciri yöneten iki hafıza: son 30 dakikada o adımı başaran model önce denenir; büyük istekte boş yanıt veren model 60 dakika atlanır',
          'Kural denetimi: kelime sayısı, süre, anlatı sırası ve tasvir kuralları kontrol edilir; yapısal hatalar kodda düzeltilir, anlamsal hatalar modele geri gönderilir',
          'Konu paketleri: birbirini ve geçmiş videoları tekrar etmeyen konular, tek tıkla toplu onay',
          'Panelden hesap bağlama ve sahip onaylı çok platformlu paylaşım',
          'Sır tutmayan panel: hesap yetkilendirmesi üretim makinesinde tamamlanır',
        ],
      },
      en: {
        pitch: 'A video production pipeline, controlled from a web panel, that uses AI to take each video from topic to a ready-to-publish vertical short.',
        summary:
          'In the panel I write a story idea or ask for a pack of topics for a channel; a worker running as a service on a Mac mini picks up approved jobs in order. It writes and checks the script, plans scenes, generates narration and images, and renders a captioned vertical video. Publishing only happens when the owner clicks, per video.',
        problem:
          'Running a short-video channel means a script, voice, images, editing and uploads to several platforms for every video. Paid services get expensive fast, while free tiers are unreliable because of quotas and transient errors. Made-up facts are an extra risk for history and storytelling content.',
        solution:
          'A ten-station pipeline from the panel’s “Create” button to publishing. At the AI stations (topic, script, scene plan), if a model fails the next one is tried, and if a provider runs out the chain moves to the next; if none succeed the job is not broken but deferred, with finished steps kept in cache. Getting a response is not enough: every output is checked against rules. A channel’s tone, visual style and taboos live in a per-channel guide document, not in code.',
        highlights: [
          'Ten stations from “Create” to publishing; every AI station has its own fallback chain of cloud and local models',
          'Defer instead of fail: when the chain is exhausted the job waits, and earlier results stay cached (a passed script is not rewritten)',
          'Two memories steer the chain: the model that last succeeded at a step in the past 30 minutes goes first; a model that returned empty on a large request is skipped for large requests for 60 minutes',
          'Rule checks on word count, duration, story-beat order and depiction rules; structural errors are fixed in code, semantic ones are sent back to the model',
          'Topic packs that avoid repeating each other or past videos, with one-click bulk approval',
          'Account connection from the panel and owner-approved multi-platform publishing',
          'A panel that holds no secrets: account authorisation completes on the production machine',
        ],
      },
    },
  },
  {
    slug: 'deskling',
    title: 'Deskling',
    featured: true,
    order: 3,
    status: 'public',
    category: { tr: 'macOS uygulaması', en: 'macOS app' },
    tags: ['macOS', 'Native', 'Open source'],
    stack: ['Swift', 'SwiftUI', 'AppKit', 'Metal', 'Core Animation', 'AVFoundation', 'PDFKit'],
    accent: '#6AA8FF',
    year: 2026,
    links: { repo: 'https://github.com/furkandemirbozan/deskling' },
    badge: { tr: 'Açık kaynak', en: 'Open source' },
    icon: 'bot',
    images: [
      {
        src: '/projects/deskling/hali-katli.webp',
        alt: {
          tr: 'Köşesi katlanmış Türk motifli halı; altına dosya saklanır, Touch ID ile kilitlenir',
          en: 'A Turkish-motif rug with a folded corner — hide files underneath, locked with Touch ID',
        },
        width: 1000,
        height: 704,
      },
      {
        src: '/projects/deskling/kara-delik.webp',
        alt: {
          tr: 'Bırakılan dosyaları sıkıştırıp dönüştüren kara delik',
          en: 'A black hole that compresses and converts dropped files',
        },
        width: 880,
        height: 600,
      },
      {
        src: '/projects/deskling/robot.webp',
        alt: {
          tr: 'Deskling’in tamamen kodla çizilmiş robot süpürgesi',
          en: 'Deskling’s robot vacuum, drawn entirely in code',
        },
        width: 420,
        height: 420,
      },
      {
        src: '/projects/deskling/ada.webp',
        alt: {
          tr: 'MacBook çentiğinde dinamik ada: şu an çalan, zamanlayıcı ve dosya rafı',
          en: 'A Dynamic Island in the MacBook notch: now playing, timers and a file shelf',
        },
        width: 1600,
        height: 1746,
      },
      {
        src: '/projects/deskling/icecekler.webp',
        alt: {
          tr: 'İçecekli Pomodoro: çay, Türk kahvesi, kahve ve bira odaklandıkça azalır',
          en: 'Drink Pomodoro: tea, Turkish coffee, coffee and beer empty as you focus',
        },
        width: 1320,
        height: 375,
      },
    ],
    i18n: {
      tr: {
        pitch: 'Ekran görüntülerini toplayan robot süpürgeden dosya sıkıştıran kara deliğe, düzinelerce küçük aracı tek bir oyunbaz menü çubuğu uygulamasında birleştiren macOS yardımcısı.',
        summary:
          'Deskling bir robot süpürge olarak başladı: masaüstündeki gerçek ekran görüntülerini bulup bir klasöre taşıyor, hiçbir dosyayı silmiyor. Sonra masaüstünün her köşesine yayıldı: dosya saklanan bir halı, pencerelerin üstünde biriken kar, dosya işleyen bir kara delik, port ve Docker kontrolü, pano yöneticisi, Pomodoro ve çentikte bir dinamik ada. Hepsi çevrimdışı çalışır ve her özellik ayrı ayrı kapatılabilir.',
        problem:
          'Masaüstü ekran görüntüleriyle dolar; görsel sıkıştırma, port kapatma, pano geçmişi, disk temizliği gibi küçük işler onlarca ayrı uygulamaya ve terminal komutuna dağılmıştır — ve hiçbiri keyifli değildir.',
        solution:
          'Bu işleri tek bir menü çubuğu uygulamasında, masaüstüyle etkileşen oyunbaz nesnelere dönüştürmek. Veriler Mac’ten çıkmaz; dosya işlemleri orijinale dokunmaz ve silmek yerine Çöp Kutusu’na taşır.',
        highlights: [
          'Gerçek pencerelerin üstünde biriken, Metal ile çizilen kar simülasyonu ve fareyle yapılan kardan adam',
          'Sürükle-bırak ile görsel/PDF/video sıkıştırma, PDF birleştirme ve arşiv açma',
          'MacBook çentiğinde şu an çalan, zamanlayıcı ve dosya rafı gösteren dinamik ada',
          'Robot, halı ve bardaklar dahil tüm görseller harici dosya olmadan kodla çiziliyor',
          'Gerçek masaüstüne dokunmadan çalışan, uygulamaya gömülü kendi kendini doğrulama modları',
        ],
      },
      en: {
        pitch: 'A playful macOS menu-bar companion that packs dozens of small tools into one app — from a robot vacuum that tidies screenshots to a black hole that compresses files.',
        summary:
          'Deskling started as a robot vacuum that finds genuine screenshots on the desktop and moves them to a folder, never deleting anything. It then spread across the desktop: a rug you can hide files under, snow that piles up on windows, a black hole that processes files, ports and Docker control, a clipboard manager, a Pomodoro timer and a Dynamic Island in the notch. Everything works offline and every feature can be turned off on its own.',
        problem:
          'The desktop fills up with screenshots, and small chores — compressing images, killing ports, clipboard history, disk cleanup — are spread across dozens of apps and terminal commands. None of them are fun.',
        solution:
          'Turn those chores into playful objects that interact with the desktop, in a single menu-bar app. No data leaves the Mac; file operations never touch the original and move files to the Trash instead of deleting them.',
        highlights: [
          'A Metal-rendered snow simulation that piles up on real windows, with snowmen you roll with the mouse',
          'Drag-and-drop image/PDF/video compression, PDF merging and archive extraction',
          'A Dynamic Island in the MacBook notch for now playing, timers and a file shelf',
          'Every visual — robot, rug, glasses — is drawn in code with no external image files',
          'Built-in self-check modes that run without touching the real desktop',
        ],
      },
    },
  },
  {
    // Built by the owner; code intentionally kept off GitHub (Q9). Brief: tasks/03-project-briefs/sinema.md.
    slug: 'sinema',
    title: 'Sinema',
    featured: true,
    order: 4,
    status: 'private',
    category: { tr: 'Medya · Android TV · Çok platform', en: 'Media · Android TV · Multi-platform' },
    tags: ['Android TV', '10-foot UI', 'Media', 'Full stack'],
    stack: ['Next.js', 'TypeScript', 'JavaScript', 'SQLite', 'Electron', 'Android (WebView)', 'TMDB API', 'launchd'],
    accent: '#D9533A', // muted cinema red from the lotlist palette family (near --neg)
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'tv',
    images: [], // TV mockup will be built (T22); a real TV photo can replace it if the owner provides one
    i18n: {
      tr: {
        pitch: 'Mac’te web ve masaüstü uygulaması olarak başlayıp ev TV’sinde çalışan ~115 KB’lık bir Android TV uygulamasına dönüşen, kumandayla kullanılan kişisel film ve dizi kataloğu.',
        summary:
          'Tek bir bağlantıdan film numarası çıkaran küçük bir betik olarak başladı; 14 adımda tam bir platforma dönüştü. Mac tarafında resmî film veri setlerinden kurulan 753 bin film, 141 bin dizi ve 1,1 milyon bölümlük bir katalog, arama ve sayfalama API’si, sinematik bir web arayüzü ve Electron masaüstü uygulaması var. TV tarafında hafif bir 10-foot arayüzüne sahip Android uygulaması, meta veriyi Mac’e ihtiyaç duymadan doğrudan TMDB’den alıyor. Bu ürün TMDB API’sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.',
        problem:
          'Kişisel film ve dizi kataloğunu TV’de, kumandayla rahatça gezilebilecek bir arayüzde kullanmak; bunu yaparken ev TV kutusu gibi sınırlı bir cihazda hızlı ve hafif kalmak.',
        solution:
          'Katalog, API ve web/masaüstü arayüzü Mac’te; TV’de ise Mac’e bağımlı olmayan, meta veriyi doğrudan TMDB’den alan ve agresif önbellek kullanan küçük bir Android uygulaması. Altyapı sadeleştirilerek Redis + Docker yerine tek dosyalık SQLite’a geçildi.',
        highlights: [
          'Kumanda için tasarlanmış 1920 px 10-foot arayüz: raflar, Türkçe harf destekli arama, detay, sezon/bölüm ve “Sonraki bölüm”',
          'APK ~115 KB, TV arayüzü 13 KB JavaScript; ana ekran açılışta yalnız 3 istek, raflar 6 saat, detaylar 10 dakika önbellekte',
          'Redis + Docker yerine tek dosyalık SQLite: toplam bellek 2,5 GB’tan ~224 MB’a indi',
          'Next.js web, Electron masaüstü ve Android TV istemcisi; birim, entegrasyon, tarayıcı ve masaüstü testleri',
          'Bu ürün TMDB API’sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.',
        ],
      },
      en: {
        pitch: 'A personal movie and series catalogue, driven by the remote, that started as a web and desktop app on the Mac and became a ~115 KB Android TV app on the living-room TV.',
        summary:
          'It began as a small script that pulled a title ID out of a link and grew into a full platform over 14 iterations. On the Mac there is a catalogue of 753k movies, 141k series and 1.1 million episodes built from official film datasets, a search and paging API, a cinematic web interface and an Electron desktop app. On the TV, an Android app with a lightweight 10-foot interface fetches metadata straight from TMDB, without needing the Mac. This product uses the TMDB API but is not endorsed or certified by TMDB.',
        problem:
          'Browsing a personal movie and series catalogue on the TV, comfortably with a remote — while staying fast and light on a limited device like a TV box.',
        solution:
          'Catalogue, API and web/desktop interface on the Mac; on the TV, a small Android app that does not depend on the Mac, fetches metadata directly from TMDB and caches aggressively. The stack was simplified from Redis + Docker to a single-file SQLite database.',
        highlights: [
          'A 1920 px 10-foot interface built for the remote: shelves, search with Turkish characters, details, seasons/episodes and “Next episode”',
          'APK ~115 KB, TV interface 13 KB of JavaScript; only 3 requests on home-screen launch, shelves cached for 6 hours and details for 10 minutes',
          'Single-file SQLite instead of Redis + Docker: total memory down from 2.5 GB to ~224 MB',
          'Next.js web, Electron desktop and Android TV clients; unit, integration, browser and desktop tests',
          'This product uses the TMDB API but is not endorsed or certified by TMDB.',
        ],
      },
    },
  },

  // ───────────────────────────── Grid ─────────────────────────────
  {
    // Employer work (Aile Holding). Reserved, high-level copy only — brief "Yayınlanabilir sürüm".
    // Slug intentionally avoids the internal product name.
    slug: 'kurumsal-portal',
    title: 'Kurumsal Çalışan Portalı',
    titleEn: 'Corporate Employee Portal',
    featured: false,
    order: 5,
    status: 'internal',
    category: { tr: 'Kurumsal · Aile Holding', en: 'Enterprise · Aile Holding' },
    tags: ['Enterprise', 'Full stack'],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Microservices', 'Docker'],
    accent: '#8E8CF0',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'building-2',
    images: [],
    i18n: {
      tr: {
        pitch: 'Aile Holding çalışanları için kurumsal çalışan portalının yeniden tasarımı.',
        summary:
          'Haberler, duyurular, etkinlikler, çalışan rehberi ve şirket içi hizmetler gibi günlük ihtiyaçları tek, hızlı ve modern bir arayüzde topluyor. Next.js ve TypeScript ile geliştirilen ön yüz, PostgreSQL üzerinde çalışan ölçeklenebilir, servis tabanlı bir backend’le konuşuyor.',
        problem:
          'Çalışanların günlük ihtiyaç duyduğu bilgi ve hizmetlerin tek, hızlı ve tutarlı bir deneyimde toplanması gerekiyordu.',
        solution:
          'Mevcut portalın işlevlerini koruyarak arayüzü ve backend’i yeniden kurmak: modern bir ön yüz, servis tabanlı bir backend ve baştan tasarımın parçası olan erişilebilirlik ve performans testleri.',
        highlights: [
          'Haber, duyuru, etkinlik ve çalışan rehberi tek arayüzde',
          'Servis tabanlı, ölçeklenebilir backend',
          'Açık/koyu tema ve mobil uyum',
          'Erişilebilirlik ve performans testleri sürecin parçası',
        ],
      },
      en: {
        pitch: 'A redesign of Aile Holding’s corporate employee portal.',
        summary:
          'It brings everyday needs — news, announcements, events, the employee directory and internal services — together in one fast, modern interface. The Next.js + TypeScript front end talks to a scalable, service-based backend on PostgreSQL.',
        problem:
          'The information and services employees need every day had to come together in one fast, consistent experience.',
        solution:
          'Rebuild the interface and backend while keeping the existing portal’s functionality: a modern front end, a service-based backend, and accessibility and performance testing built into the design from the start.',
        highlights: [
          'News, announcements, events and the employee directory in one interface',
          'A scalable, service-based backend',
          'Light/dark themes and responsive layouts',
          'Accessibility and performance testing as part of the process',
        ],
      },
    },
  },
  {
    // Employer work (Aile Holding). Reserved, high-level copy only — brief "Yayınlanabilir sürüm".
    slug: 'masraf-onay',
    title: 'Masraf Onay',
    titleEn: 'Expense Approval',
    featured: false,
    order: 6,
    status: 'internal',
    category: { tr: 'Kurumsal · Otomasyon · Aile Holding', en: 'Enterprise · Automation · Aile Holding' },
    tags: ['Enterprise', 'AI', 'Automation'],
    stack: ['Go', 'React', 'TypeScript', 'AI OCR', 'Workflow Automation', 'Enterprise Integration'],
    accent: '#E87FA8',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'receipt-text',
    images: [],
    i18n: {
      tr: {
        pitch: 'Fiş fotoğrafından masraf formunu dolduran ve onay sürecini otomatik başlatan masraf uygulaması.',
        summary:
          'Aile Holding’de çalışanların masraf beyan sürecini hızlandırmak için geliştirdiğim bir uygulama. Çalışan fiş fotoğrafını yükler, yapay zekâ fişteki bilgileri okuyup formu doldurur; kullanıcı kontrol ettikten sonra masraf, şirketin iş akışı sistemindeki onay sürecine otomatik olarak aktarılır.',
        problem: 'Fiş bilgilerinin masraf formuna elle girilmesi yavaş ve hataya açıktı.',
        solution:
          'Fişi yapay zekâ ile okuyup formu dolduran, değerleri sunucuda doğrulayan ve onaylanan masrafı iş akışı sistemine aktaran bir uygulama. Go ile yazılmış bir backend ve React + TypeScript arayüzden oluşur.',
        highlights: [
          'Fiş fotoğrafından yapay zekâ ile form doldurma',
          'Sunucu tarafında veri doğrulama',
          'Onay sürecinin iş akışı sisteminde otomatik başlatılması',
          'Güvenli deneme modu ve birim testleri',
        ],
      },
      en: {
        pitch: 'An expense app that fills in the expense form from a receipt photo and starts the approval process automatically.',
        summary:
          'An application I built at Aile Holding to speed up employee expense reporting. Employees upload a receipt photo, AI reads the receipt and fills in the form, and after a quick review the expense is automatically handed off to the company’s workflow system for approval.',
        problem: 'Typing receipt details into the expense form by hand was slow and error-prone.',
        solution:
          'An app that reads the receipt with AI, fills in the form, validates the values on the server and hands the approved expense to the workflow system. It consists of a Go backend and a React + TypeScript front end.',
        highlights: [
          'AI fills in the form from a receipt photo',
          'Server-side validation',
          'Approval started automatically in the workflow system',
          'A safe dry-run mode and unit tests',
        ],
      },
    },
  },
  {
    slug: 'mac-bakim',
    title: 'Mac Bakım',
    titleEn: 'Mac Maintenance',
    featured: false,
    order: 7,
    status: 'private',
    category: { tr: 'macOS uygulaması · Sistem aracı', en: 'macOS app · System tool' },
    tags: ['macOS', 'Native', 'AI'],
    stack: ['Swift', 'SwiftUI', 'Swift Charts', 'macOS', 'Mach APIs', 'Ollama'],
    accent: '#3DBFA0',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'gauge',
    images: [],
    i18n: {
      tr: {
        pitch: 'Mac’in belleğini, diskini ve yerel yapay zekâ modellerini tek pencerede izleyip güvenle temizleyen bakım uygulaması.',
        summary:
          'Yerel LLM ve görsel modelleri çalıştıran bir Mac mini için yazdığım SwiftUI uygulaması. Bellek baskısını ve uygulama başına kullanımı gösterir, diskte yer kaplayanı tıklanabilir bir haritada bulur, önbellek ve artıkları risk etiketleriyle listeler; yerel AI modellerinin disk ve RAM kullanımını tek listede yönetir.',
        problem:
          'Yerel AI modelleri onlarca GB disk ve RAM kullanır ve farklı araçların klasörlerine dağıldıkları için ne kadar yer kapladıkları görünmez. Hazır temizlik araçları ya agresif siler ya da arka planda sürekli kaynak tüketir.',
        solution:
          'Görünür değilken ölçüm yapmayan, yalnızca çekirdeğin bellek baskısı olaylarını dinleyen hafif bir yerel uygulama. Silme her zaman elle seçilir ve onay ister.',
        highlights: [
          'Bellek baskısı, takas ve uygulama başına bellek kullanımı',
          'İçine inilebilen halka grafik disk haritası',
          '“Güvenli / Gözden geçir / Dikkat” etiketli temizlik',
          'Yerel AI modellerinin boyutu, RAM’de olanlar ve bellekten atma',
        ],
      },
      en: {
        pitch: 'A Mac maintenance app that monitors memory, disk and local AI models in one window and cleans up safely.',
        summary:
          'A SwiftUI app I wrote for a Mac mini that runs local LLMs and image models. It shows memory pressure and per-app usage, finds what takes up disk space on a drill-down map, lists caches and leftovers with risk labels, and manages the disk and RAM use of local AI models in one list.',
        problem:
          'Local AI models use tens of gigabytes of disk and RAM, and because they are spread across different tools’ folders, their footprint is invisible. Off-the-shelf cleaners either delete aggressively or keep consuming resources in the background.',
        solution:
          'A lightweight native app that stops measuring when it is not visible and only listens to the kernel’s memory-pressure events. Deletion is always chosen by hand and asks for confirmation.',
        highlights: [
          'Memory pressure, swap and per-app memory usage',
          'A drill-down sunburst disk map',
          'Cleanup tagged “Safe / Review / Careful”',
          'Local AI model sizes, what is loaded in RAM, and unloading',
        ],
      },
    },
  },
  {
    slug: 'asistan-app',
    title: 'Asistan-App',
    featured: false,
    order: 8,
    status: 'private',
    category: { tr: 'Yapay zekâ deneyi', en: 'AI experiment' },
    tags: ['AI', 'Experiment', 'Web'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Gemini API', 'Supabase Auth', 'SSE'],
    accent: '#C9A27A',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    notice: {
      tr: 'Hukuki tavsiye değildir; bilgilendirme amaçlı deneysel bir projedir.',
      en: 'Not legal advice; an experimental, informational project.',
    },
    icon: 'scale',
    images: [], // abstract UI mockup (T22); logo kept at public/projects/Asistan-App/logo-mentora.webp but not shown
    i18n: {
      tr: {
        pitch: 'Türk Ceza Kanunu maddelerine dayanarak sade Türkçeyle yanıt veren ve kaynak gösteren deneysel bir hukuk bilgilendirme asistanı.',
        summary:
          'Kullanıcının sorusu ilgili TCK maddeleriyle eşleştirilir, bu maddeler bağlam olarak dil modeline verilir ve yanıt kaynak madde rozetleriyle akış hâlinde gösterilir. Yanında farklı konularda hazır asistanlar ve kullanıcının kendi asistanını tanımlayabildiği bir pano bulunur. Hukuki tavsiye değildir; bilgilendirme amaçlı deneysel bir projedir.',
        problem:
          'Hukuk dili sıradan kullanıcı için zor anlaşılır; genel amaçlı dil modelleri ise kanun maddesi uydurabilir.',
        solution:
          'Yanıtı ilgili kanun maddelerine bağlayan, kaynağını gösteren, uydurmayı ve suça teşvik eden soruları reddeden ve her yanıtta yasal uyarı veren bir asistan.',
        highlights: [
          'Kaynak madde rozetleriyle akış hâlinde yanıt',
          'Uydurma yasağı, kaynak zorunluluğu ve yasal uyarı içeren sorumlu yapay zekâ kuralları',
          'Kullanıcının kendi asistanını tanımlayabildiği oluşturucu',
          'Sürükle-bırak pano, açık/koyu tema, TR/EN dil desteği',
        ],
      },
      en: {
        pitch: 'An experimental legal-information assistant that answers in plain Turkish from Turkish Penal Code articles, with citations.',
        summary:
          'A question is matched to relevant Turkish Penal Code articles, which are passed to a language model as context; the answer streams back with article citation badges. Alongside it is a dashboard of ready-made assistants on other topics and a way to define your own. Not legal advice; an experimental, informational project.',
        problem:
          'Legal language is hard for ordinary people to follow, and general-purpose language models can make up statutes.',
        solution:
          'An assistant that ties its answers to the relevant articles, cites them, refuses to fabricate or to help with wrongdoing, and adds a legal disclaimer to every answer.',
        highlights: [
          'Streaming answers with article citation badges',
          'Responsible-AI rules: no fabrication, mandatory sources, a disclaimer on every answer',
          'A builder for defining your own assistant',
          'Drag-and-drop dashboard, light/dark theme, TR/EN',
        ],
      },
    },
  },
  {
    slug: 'rom-reklam',
    title: 'ROM Reklam',
    featured: false,
    order: 9,
    status: 'private',
    category: { tr: 'Müşteri işi · Kurumsal web sitesi', en: 'Client work · Corporate website' },
    tags: ['Web', 'Frontend', 'SEO'],
    stack: ['React 19', 'Vite', 'TypeScript', 'React Router', 'Tailwind CSS', 'Motion', 'Lenis', 'react-hook-form', 'Zod'],
    accent: '#E4572E',
    year: 2026,
    links: {},
    badge: PRIVATE_BADGE,
    icon: 'megaphone',
    images: [],
    i18n: {
      tr: {
        pitch: 'İstanbul’daki bir reklam üretim firmasının 2011’den kalma Flash sitesini hızlı, mobil uyumlu ve aranabilir bir siteye taşıdım.',
        summary:
          'ROM Reklam Organizasyon Merkezi için kurumsal web sitesi. Eski Flash sitedeki tüm içeriği statik bir React uygulamasına taşıdım: hizmetler, referanslar, makine parkuru, katalog ve teklif formu. Build sırasında her sayfa ayrı HTML olarak üretildiği için site sunucusuz çalışır ve arama motorlarına tamamen açıktır.',
        problem:
          'Eski site Flash ile yapılmıştı: bozuktu, 960 piksel sabit genişlikteydi, metinler görsellere gömülüydü ve katalog .rar dosyası olarak indiriliyordu. Mobilde açılmıyor, arama motorlarında görünmüyordu.',
        solution:
          'Vite + React 19 ile yazılmış, build anında her rotayı statik HTML’e çeviren (sayfa başlıkları, Open Graph, JSON-LD, sitemap) bir site. Tüm içerik tipli veri dosyalarında durduğu için ileride bir içerik yönetim sistemine taşınması kolay.',
        highlights: [
          'Lighthouse masaüstünde 100 / 100 / 100 / 100, CLS 0',
          'Build anında her sayfa için statik HTML, sitemap ve JSON-LD',
          'Rota bazlı kod bölme; animasyon kütüphaneleri yalnızca gerektiğinde yüklenir',
          'Açık/koyu tema, Türkçe karakter kümesine indirilmiş fontlar, doğrulamalı teklif formu',
        ],
      },
      en: {
        pitch: 'I moved an Istanbul advertising production firm’s 2011 Flash site to a fast, mobile-friendly, searchable website.',
        summary:
          'A corporate website for ROM Reklam Organizasyon Merkezi. I moved all the content from the old Flash site into a static React app: services, references, machine park, catalogue and a quote form. Every page is rendered to its own HTML file at build time, so the site needs no server and is fully crawlable.',
        problem:
          'The old site was built in Flash: it was broken, fixed at 960 pixels wide, had its text baked into images and offered the catalogue as a .rar download. It did not work on phones and did not show up in search engines.',
        solution:
          'A Vite + React 19 site that prerenders every route to static HTML at build time (page titles, Open Graph, JSON-LD, sitemap). All content lives in typed data files, so it can move to a CMS later with little effort.',
        highlights: [
          'Lighthouse 100 / 100 / 100 / 100 on desktop, CLS 0',
          'Static HTML, sitemap and JSON-LD generated per page at build time',
          'Route-based code splitting; animation libraries load only when needed',
          'Light/dark theme, fonts subset to the Turkish character set, a validated quote form',
        ],
      },
    },
  },
];

export const featuredProjects: Project[] = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export const otherProjects: Project[] = projects
  .filter((p) => !p.featured)
  .sort((a, b) => a.order - b.order);
