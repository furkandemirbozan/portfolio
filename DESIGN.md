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
