# DESIGN.md — Kalıcı tasarım kuralları

> Bu site, ileride yazılacak bir "super app"in giriş sayfasıdır. Aşağıdaki kurallar proje sahibinin oturum boyunca verdiği kararlardan çıkarılmıştır; yeni bir sayfa, bileşen veya içerik eklerken önce bunlara uy.

## Kimlik ve ton
- Görünen ad **Furkan Demirbozan**, unvan **Full Stack Developer**.
- Ton: sakin, özgüvenli, sade. "Tutkulu", "hevesli" gibi klişe yok; uydurma rakam, tarih, unvan yok.
- Site bir CV sayfası değil, **büyüyen bir ürün ekosisteminin kapısı**: projeler ürün/uygulama gibi sunulur, rafın sonunda ürün adı vermeyen bir "Yakında" yeri bulunur.

## Tema ve çerçeve
- Renk, yüzey, yarıçap, gölge ve odak değerleri lotlist'in **"Grafit + Limon"** temasından birebir gelir (`styles/tokens.css`). Koyu tema varsayılan.
- Limon (`--accent`) **yalnız dolgu**; metin ve link için `--accent-text`. `fg-subtle` metin için kullanılmaz (kontrast), yalnız ikon/süs.
- Yazı tipi yalnız **Geist + Geist Mono**.
- Çerçeve lotlist uygulama kabuğudur: solda daraltılabilir yan menü (daraltma **anında**, animasyonsuz), üstte sabit başlık, mobilde alt menü ve soldan çekmece.
- Başka bir üründen yalnız **CSS/tema ve çerçeve** alınır; o ürünün içeriği, logosu, menü öğeleri ve iş bileşenleri alınmaz.

## Görseller
- Ürün ekran görüntülerinde **hesap/oturum arayüzü görünmez**: avatar, baş harfler, bildirim zili, bölge/pazar seçici gibi uygulama başlığı öğeleri kırpılır.
- Eski marka adları ve geliştirme göstergeleri görünmez.
- Gerçek görüntüsü olmayan projelerde markasız, sahte verili **"Temsilî arayüz"** mockup'ı kullanılır; mockup içeriği ekran okuyuculardan gizlenir.

## Gizlilik ve içerik dili
- Private projelerde repo linki yok; rozet: **"Private / İstek üzerine demo"**.
- İşveren projeleri **üstü kapalı, yüzeysel teknik dille** anlatılır: ne yaptığı ve genel teknoloji; iç sistem adları, uç noktalar, veri modeli, mimari ayrıntı yok.
- Bir projenin hassas bulunan yönleri (ör. üçüncü taraf kaynaklar) sitede, CV'de ve public repoda **hiç anılmaz**.
- Ücretli sağlayıcı/model adları, panel adresleri, yerel yollar ve sunucu bilgileri yayınlanmaz.
- Çalışma notları (`tasks/`, `design/`) public repoya girmez.

## Hareket
- İlk ekrandaki hiçbir öğe opacity 0'dan başlamaz (LCP); girişler yalnız transform.
- Bölüm girişleri JavaScript'e bağımlı olmaz: hata/gecikmede içerik görünür kalır, baskıda her şey görünür.
- Klavyeyle tetiklenen, sık tekrarlanan ve yerleşim (width/height) animasyonu yok. `prefers-reduced-motion` → hareket yok, en fazla 200ms opaklık.
- Basma: `scale(.97)`, 140ms `--ease-out`; hover yalnız ince imleçli cihazlarda.

## Erişilebilirlik ve mobil
- Mobilde dokunma hedefleri ≥ 44px; erişilebilir ad görünen metni içerir.
- Tarayıcı durum çubuğu rengi sitenin temasını izler; `viewport-fit=cover` ile güvenli alanlar hesaplanır.
- Hedef: Lighthouse Performance ≥ 90, Accessibility ≥ 95, CLS ≈ 0 (yayında tüm skorlar 99–100).

## Ürün yönetimi
- Kenar çubuğu "Ürünler" grubundaki **+ Yeni ürün** düğmesi, satır üstündeki kalem ve ürün sayfasındaki **Düzenle / Kaldır** aynı `<dialog>` formunu açar (kod ilk tıklamada tembel yüklenir; ana sayfa paketi etkilenmez).
- Veri: Vercel Blob'da tek `products.json` (tam ürün dizisi) + yüklenen görseller. Blob yoksa `content/projects.ts` tohum olarak kullanılır; ilk kayıt tüm diziyi yazar. Okuma `products` etiketli `use cache` ile yapılır, her kayıt/silmede etiket geçersiz kılınır ve `router.refresh()` çağrılır.
- Yetki: `app/api/admin/products/*` ve `app/api/admin/upload` her istekte `x-admin-password` başlığını **yalnız sunucuda** `ADMIN_PASSWORD` ile (SHA-256 + `timingSafeEqual`) karşılaştırır. Yanlış parola 500 ms gecikir; IP başına 15 dakikada 10 hata → 429. `ADMIN_PASSWORD` yoksa tüm yazma işlemleri reddedilir. Parola istemcide yalnız açık diyaloğun React state'inde durur.
- Ortam değişkenleri (**yalnız Vercel ortamında**, repo public): `ADMIN_PASSWORD`, `BLOB_READ_WRITE_TOKEN` (Blob deposu projeye bağlanınca otomatik gelir). Repoda parola değeri bulunmaz; `.env.example` boş şablon içerir.
- Kurallar: slug `^[a-z0-9]+(-[a-z0-9]+)*$`, benzersiz, rezerve değil ve düzenlemede değişmez; `parent` var olan, kendisi olmayan, tek seviyeli bir ana ürün olmalı. **Alt ürünü olan ürün silinemez** (409): önce alt ürünler silinir veya taşınır. Alt ürünler `featured` olamaz. Yan menüde öne çıkan ürünler ve alt ürünü olan ürünler listelenir; diğerleri ana sayfa ızgarasındadır.
- Yerel test: Blob token yokken yazmalar `.data/products.json` (gitignored) dosyasına gider — `next dev` ile ya da `LOCAL_PRODUCTS_FILE=1` ile.
- Dikkat: Sonradan eklenen sayfalar prerender edilmez, istekte üretilir; silinen ürün sayfası "bulunamadı" içeriğiyle 200 döner (akış başladıktan sonra durum kodu değişmez).

## Özel portal bağlantısı
- Başlıktaki küçük kilit simgesi (`AccountSlot`) yalnız `NEXT_PUBLIC_PORTAL_URL` tanımlıyken görünür. Tıklayınca küçük bir pencerede e-posta + şifre sorar; bunlar `fetch` ile portalın `/api/login` ucuna JSON modunda (`Accept: application/json`, FormData → CORS basit istek) gider, kontrol portalda yapılır. Doğruysa pencere kapanır ve kilit animasyonla açılır (reduced-motion'da animasyonsuz); portal 10 dk geçerli bir bilet döndürür. Açık kilide tıklamak portalın `/api/login/ticket?t=…` ucuna gider; portal bileti kendi oturum çerezine çevirip `/apps`'e yönlendirir. `/giris` sayfası yedek olarak durur.

## Öne çıkanlar — kaydırmalı sahne
- `FeaturedProjects` md+ ve hareket azaltma kapalıyken `ScrollShowcase` gösterir: uzun pist (ürün başına ~95vh) + `top-14` yapışkan sahne. Doğal kaydırma 0→1 ilerlemeye çevrilir (rAF, passive scroll; scroll-jacking yok), ürün başına bir bölüm. Sağdaki görsel bir sonraki ürüne alttan `clip-path` perdesiyle geçer ve hafifçe kayar; soldaki yazı/sekme geçişin ortasında değişir; altta ilerleme çizgisi. Yalnız `transform`/`clip-path` yazılır.
- Mobilde ve `prefers-reduced-motion`'da eski 2 sütunlu kart ızgarası gösterilir (`.scrub-track` / `.scrub-fallback`, tokens.css).

- Yeni ürün formu "Öne çıkanlara eklensin mi?" diye sorar (varsayılan yok: Evet/Hayır seçmeden kaydedilemez). Evet → yan menü + kaydırmalı öne çıkanlar; bu durumda görsel **zorunludur** (istemci + sunucu `image: required-for-featured`). Hazır mockup'lı eski öne çıkanlar (görselsiz) muaftır. Hayır → Projeler ızgarası.
- Ürün listesi **önbelleğe alınmaz**: her istekte Blob'dan okunur (`getAllProducts` = React `cache` + `connection()`). `use cache` ve `use cache: remote` Vercel'de mutasyondan sonra eski listeyi sunmaya devam etti (yeni ürün 404, silinen yan menüde). Ürüne bağlı UI (yan menü, header, alt nav, öne çıkanlar, projeler) Suspense içinde akıtılır; ürün sayfası `instant = false` (istek anında, doğru 404). Blob okuması `get(products.json, { useCache: false })` ile asıl depodan yapılır: CDN, üzerine yazılan dosyanın eski kopyasını bir süre sunuyor (sorgu parametresini de yok sayıyor), bu da yeni ürünün 404 vermesine ve yan menünün gecikmesine yol açıyordu. Kayıt/silme sonrası tam sayfa yenilenir.
- Uçtan uca test: `npm run test:e2e-admin` — yerel production build'e karşı (`next build && next start`, `LOCAL_PRODUCTS_FILE=1`, test parolası `.data/e2e.env`); canlıya asla çalıştırılmaz (betik localhost dışını reddeder).

### Düzenleme kontrolleri yalnız kilit açıkken
- Yan menüdeki kalemler, "Yeni ürün" ve ürün sayfasındaki Düzenle/Kaldır yalnız başlıktaki kilit açıldığında (portal girişi başarılı, bilet geçerli) görünür. Ziyaretçinin HTML'inde bu butonlar hiç yoktur.
- Durum `components/admin/unlock.ts` içinde, sessionStorage'da (bilet süresiyle, ~10 dk) tutulur; kayıt sonrası tam yenilemelerde kaybolmaz.
- Bu yalnız görünürlüktür; yazma API'leri yine sunucuda ADMIN_PASSWORD ile korunur.
- Kilit açıkken yanında "SuperApp →" butonu çıkar; portala o götürür. Açık kilide tıklamak "Kilitlemek ister misin?" onayı açar; "Kilitle" bileti siler, düzenleme araçları gizlenir.
