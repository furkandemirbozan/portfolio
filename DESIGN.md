# DESIGN.md — Kalıcı tasarım kuralları (v2 "Katalog")

> Bu site, ileride yazılacak bir "super app"in giriş sayfasıdır. Bu dosya `design-v2` dalındaki **ikinci tasarım seçeneğinin** kurallarıdır (v1 = `main`, tag `v1-lotlist`). Yön, palet, hareket listesi ve v1 farkları: `tasks/09-design-v2.md` (yerel not). Yeni bir sayfa, bileşen veya içerik eklerken önce bunlara uy.

## Kimlik ve ton
- Görünen ad **Furkan Demirbozan**, unvan **Full Stack Developer**.
- Ton: sakin, özgüvenli, sade. "Tutkulu", "hevesli" gibi klişe yok; uydurma rakam, tarih, unvan, müşteri, referans yok. Metin yalnız `content/*.ts` ve `messages/*` içinden gelir; olmayan bir metin gerekiyorsa `tasks/QUESTIONS-v2.md`'ye yazılır, sitede kullanılmaz.
- Site bir CV sayfası değil, **büyüyen bir ürün ekosisteminin kapısı**: projeler numaralı bir katalog gibi sunulur, listenin sonunda ürün adı vermeyen bir "Yakında" satırı bulunur.

## Tema
- Palet **"cool-grey-cobalt"**: soğuk gri kâğıt zemin + kobalt mürekkep. Değerler yalnız `styles/tokens.css` §1'de; bileşenler anlamsal token kullanır (`bg-bg`, `bg-surface`, `bg-elevated`, `text-fg`, `text-fg-muted`, `border-border`, `bg-accent text-accent-fg`, `text-accent-text` …). Bileşende hex yok (proje `accent` verisi hariç).
- Açık tema `#eef0f3` / `#0b0c0e` / kobalt `#1f2de6`; koyu tema `#0b0c0e` / `#eef0f3` / kobalt dolgu `#3355f5`, metin-link `#7aa2ff`.
- Tema **işletim sistemini izler**, ziyaretçi seçince seçimi kalır (next-themes `system` + `data-theme`). Sistem bir şey söylemiyorsa açık tema.
- Kobalt (`--accent`) **dolgu**; zeminde metin/link için `--accent-text`. `fg-subtle` metin için kullanılmaz, yalnız ikon/süs.
- **Mor/lavanta yok** (OKLCH ton 270–330°). Proje `accent` renkleri içerik verisidir; yalnız küçük nokta ve mockup içinde görünür.
- Yazı tipi yalnız **Manrope** (başlık 500, gövde 400, buton/etiket 600) + **JetBrains Mono** (künye, numara, etiket). `next/font` ile self-host, `latin-ext`.
- Yarıçap ölçeği "sharp": chip 4, kontrol 6, kart 8, çerçeve 12. Butonlar 44px, "tonal" görünüm: görünümde tek dolu kobalt birincil, ikincil hep kobalt tonu.

## Çerçeve ve yerleşim
- Uygulama kabuğu (yan menü, alt menü, dashboard başlığı) **yok**. Üstte tek, sabit, **opak** 64px çubuk (`header.nav`): solda wordmark, ortada bölümler (≥1024px, aktif bölüm 2px kobalt alt çizgi, animasyonsuz), sağda dil, tema, paylaş/QR, CV. <1024px: menü düğmesi → **tam ekran** menü (bölümler + ürünler; FD Portföy, Lotlist'in altında iç içe).
- Tek içerik kenarı `.wrap` (en çok 1280px; kenar boşluğu 24 / 48 / 80). Nav, her bölüm ve footer aynı çizgide.
- Ana sayfa bölümleri birer **ekran** (`.section`, `--h: 1|2`; iki ekranlık bölüm `.g2-row1/.g2-row2` ile iki grup). Bölümler yalnız boşlukla ayrılır; kutu içinde kutu, bölüm arası çizgi yok. Liste satırları 1px çizgiyle kapanabilir.
- Sıra: hero → öne çıkanlar → ürünler ve projeler → ne yapıyorum → deneyim → hakkımda; **iletişim her sayfanın kapanışıdır** (`footer.closing#contact`: tek `.wrap` içinde iletişim + QR, en altta aynı zeminde © / bölüm bağlantıları satırı; tam genişlik bant yok).
- Proje detayı: üstte başlık/rozet/yığın + `.wrap` genişliğinde ana görsel; altta "şartname" satırları (solda mono etiket, sağda içerik); Lotlist ⇄ FD Portföy aile kartları korunur.

## Görseller
- Ürün görselleri yalnız `public/projects/**` altındaki **gerçek ekran görüntüleri** veya markasız, sahte verili **"Temsilî arayüz"** mockup'larıdır. Stok fotoğraf ürün ya da sahip yerine kullanılmaz; sahte logo yok. Sahibin fotoğrafı `public/images/profile.*`.
- Mockup içeriği ekran okuyuculardan gizlenir (`aria-hidden`; sarmalayıcıda tek `role="img"` etiketi). "Temsilî arayüz" etiketi çerçevenin köşesinde görünür (telefondaki 96px katalog küçük resminde gizli, ≥640px ve detay sayfasında görünür); **görselin altına açıklama/alt yazı konmaz**.
- Ürün ekran görüntülerinde hesap/oturum arayüzü (avatar, bildirim, bölge seçici), eski marka adları ve geliştirme göstergeleri görünmez.
- Efekt: WebGL/shader yok. Hero'da tek statik CSS zemini (`--hero-ground`, üstten soğuk mavi ışık).

## Gizlilik ve içerik dili
- Private projelerde repo/canlı linki yok; rozet: **"Private / İstek üzerine demo"**. fd-portfoy ve lotlist'e yeni link eklenmez.
- İşveren projeleri **üstü kapalı, yüzeysel teknik dille** anlatılır: ne yaptığı ve genel teknoloji; iç sistem adları, uç noktalar, veri modeli, mimari ayrıntı yok.
- Bir projenin hassas bulunan yönleri (ör. Sinema'nın video kaynağı ve reklam engelleme) sitede, CV'de ve public repoda **hiç anılmaz**.
- Ücretli sağlayıcı/model adları, panel adresleri, IP'ler, yerel yollar ve sunucu bilgileri yayınlanmaz.
- İşverenin alternatif adı (gizli tuş kombinasyonu: 7× Boşluk, ardından T) yalnız `components/marketing/experience/org-alt.ts` içindedir, `import()` ile tembel yüklenir; hiçbir prerender HTML/RSC çıktısında yer almaz.
- Gerçek e-posta ve telefon yayında kalır.
- Çalışma notları (`tasks/`, `design/`, `.taste-skill/`) public repoya girmez.

## Hareket
- İlk ekrandaki hiçbir öğe opacity 0'dan başlamaz; hero girişi yalnız transform (yükselme + pencere yerine oturma), oturum başına bir kez, CSS ile.
- Bölüm girişleri (scroll reveal) **yok**: içerik JS'siz, JS hatasında ve baskıda görünür.
- Sayfanın tek "moment"i **öne çıkanlar** bölümüdür (pinned chapters): ≥1024px, ≥640px yükseklik ve reduced-motion kapalıyken sahne sabitlenir, adımlar sırayla açılır, sağdaki tek çerçeve görsel değiştirir. Aksi hâlde (ve sunucu HTML'inde) her adım statik bir satırdır.
- Hover yalnız ince imleçli cihazlarda: bağlantılı kart/satır 2px kalkar, görsel çerçevesinde 1.025 büyür, metin linkinin alt çizgisi soldan çizilir. Basma `scale(.97)` 140ms `--ease-out`.
- Klavyeyle tetiklenen, sık tekrarlanan ve yerleşim animasyonu yok (tema, dil, scroll-spy anında). 5 sn'yi aşan döngü yok. `prefers-reduced-motion` → hareket yok.

## Erişilebilirlik ve mobil
- Dokunma hedefleri ≥ 44px; erişilebilir ad görünen metni içerir; metin kontrastı her iki temada AA.
- "İçeriğe geç" bağlantısı Tab ile ilk odaklanan öğedir; odak halkası `--ring`.
- Tarayıcı durum çubuğu rengi sitenin temasını izler; `viewport-fit=cover` ile güvenli alanlar hesaplanır.
- Hedef: Lighthouse mobil Performance ≥ 90, Accessibility ≥ 95, CLS ≈ 0.
