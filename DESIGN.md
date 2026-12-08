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

## Özel portal (süper app)
- Başlıktaki kilit simgesi (`AccountSlot`) `/giris`'e gider; giriş sonrası `/apps` uygulama panelidir. İkisi de `noindex`.
- Parola yalnız `PORTAL_PASSWORD` ortam değişkenindedir (SHA-256 + `timingSafeEqual`, IP başına 15 dk'da 10 hata → kilit, yanlış parola 500 ms gecikir). Oturum: HMAC imzalı, yalnız bitiş zamanı taşıyan `fd_portal` httpOnly çerezi (30 gün). `PORTAL_PASSWORD` yoksa giriş kapalıdır.
- Uygulama listesi `lib/portal/apps.ts`; URL'ler `PORTAL_*_URL` ile değiştirilebilir. Durum noktası sunucudan 60 sn önbellekli erişilebilirlik yoklamasıdır (3xx = "giriş ister").
- Bu geçici bir kapıdır; A3'te onaylanacak erişim katmanı (ör. Cloudflare Access + 2FA/passkey) gelince yerini alır.
