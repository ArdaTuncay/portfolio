# Arda Tuncay — Portfolyo v2 — Tasarım & Animasyon Brief

> Bu dosya CLAUDE.md ile birlikte okunmalı. CLAUDE.md genel proje/içerik yapısını, bu dosya görsel tasarım ve animasyon davranışını tanımlar.
>
> **Referans:** Kullanıcının paylaştığı, "Design by Matthew" tarzı bir Awwwards portfolyo konseptinin jitter.video ile hazırlanmış animasyon prototipi. Birebir kopya değil — aynı enerji/akışla, YZ & otonom sistemler temalı özgün bir yorum.

## 1. Genel Yaklaşım

- Tek sayfa (single page), scroll ile ilerleyen bölümler
- Bölüm bölüm **alternatif açık/koyu zemin** (referanstaki gibi güçlü kontrast)
- Görsel/fotoğraf yok — kimlik tamamen kalın tipografi ve hareketle kuruluyor
- **İstisna (Faz 9 sonrası eklendi):** Proje detay sayfalarında (`/projeler/[slug]`), projenin gerçek ekran görüntüleri varsa gösterilir — bu, hero/nav/genel site kimliğindeki "görsel yok" kuralını bozmaz, sadece proje vaka analizi (case study) bağlamına özel bir istisnadır. Ekran görüntüsü olmayan projelerde TechSchema soyut bloğu fallback olarak kalmaya devam eder.
- Monokrom (siyah/beyaz/gri) temel palet; aksan rengi şimdilik yok, ileride bir vurgu rengi eklenebilir (link/hover için — netleşince eklenir)
- Geliştirme **faz faz** ilerleyecek: önce Hero tamamlanıp onaylanacak, sonra sıradaki bölüme geçilecek (bkz. Bölüm 9)

## 2. Bölüm Sırası

```
Preloader → Hero → Hakkımda → Projeler → Deneyim → Basın → Blog → İletişim
```

## 3. Renk Şeması (bölüm bölüm)

| Bölüm | Zemin | Tipografi |
|---|---|---|
| Hero | Beyaz | Siyah |
| Hakkımda | Siyah | Beyaz |
| Projeler | Açık gri/beyaz | Siyah |
| Deneyim | Siyah | Beyaz |
| Basın | Açık gri/beyaz | Siyah |
| Blog | Siyah | Beyaz |
| İletişim | Açık gri | Siyah |

## 4. Tipografi

- **Başlık:** çok kalın, condensed grotesk — Anton, Archivo Black veya Bebas Neue (Google Fonts, hızlı entegrasyon). Sıkı/negatif letter-spacing.
- **Gövde:** temiz modern sans-serif — Space Grotesk veya Inter.
- Büyük tipografide `clamp()` ile responsive boyutlandırma, taşmayı önlemek için `overflow-hidden`.
- **Bölüm başlıkları düz metin, "/" ön eki YOK** — "HAKKIMDA", "PROJELER", "DENEYİM", "BASIN", "BLOG" gibi tüm bölüm başlıklarından baştaki "/" işareti kaldırılır (önceki tasarımda vardı, kaldırıldı — site genelinde tutarlı olacak şekilde).

## 5. Bölüm Bölüm Detay

### 5.0 Preloader
- Kısa ve şık (maks. ~1.5–2 sn)
- "ARDA TUNCAY" yazısı fade/scale ile beliriyor, sonra yukarı kayarak Hero'ya geçiyor
- `sessionStorage` ile sadece ilk ziyarette gösterilir, iç sayfa geçişlerinde tekrar oynamaz

### 5.1 Hero
- Zemin beyaz, dev kalın siyah **"ARDA TUNCAY"** yazısı arka planda — **sürekli yatay kayan marquee bandı** (durmadan akan bant, CSS tabanlı)
- Görsel/fotoğraf yok, sadece tipografi
- Üst nav: Hakkımda / Projeler / Blog / İletişim (Deneyim ve Basın sayfa içinde mevcut ama nav'da kalabalık olmasın diye ana linkler bunlar — istersen hepsini nav'a ekleyebiliriz)
- Sol üstte etiket: **"OTONOM SİSTEMLER & YAPAY ZEKA GELİŞTİRİCİSİ"**
- CTA: **"Projeler →"** ve **"İletişim →"** (iki buton yan yana)
- Sağ altta "Scroll" yazısı + aşağı ok, hafif bounce animasyonu
- İnce dekoratif çizgi/daire detayları (referanstaki gibi) opsiyonel

### 5.2 Hakkımda
- Zemin siyah, tipografi beyaz
- Büyük **"HAKKIMDA"** başlığı, scroll ile içeri giriyor
- Bio paragrafı (CLAUDE.md Bölüm 5'teki seed içerik)
- Altında sürekli kayan kelime şeridi (marquee) — güncel içerik: "Yapay Zeka ✳ Otonom Sistemler ✳ Robotik ✳ Görüntü İşleme ✳ Gerçek Zamanlı Sistemler ✳ Otomasyon ✳ YZ Mühendisliği" (ROS 2 kaldırıldı — kullanıcı istemedi)

### 5.3 Projeler
- Zemin açık
- Liste görünümü: her proje satırı büyük kalın fontla, kategori etiketi sağda, kesikli ayraç çizgisi
- Hover'da fare yanında proje görseli/ekran görüntüsü beliriyor (floating thumbnail)
- **Özel imleç sadece bu bölümde aktif** — hover'da büyüyen, üzerinde "GÖR" yazan imleç
- Kategori filtresi: Robotik / Görüntü İşleme / Yapay Zeka / AI Agent / Web
- Satıra tıklayınca `/projeler/[slug]` detay sayfasına gider

### 5.4 Deneyim
- Zemin siyah, tipografi beyaz
- Dikey timeline: tarih aralığı + ünvan + kurum + madde madde açıklamalar
- Scroll ile sırayla beliren kartlar (staggered reveal)

### 5.5 Basın
- Zemin açık
- Projeler'e benzer hover-reveal liste stili, **ama daha dikkat çekici** — arka planda kaybolmayacak şekilde:
  - Büyük punto kaynak adı (TRT Haber, Habertürk, Selçuk Üniversitesi, İKAF-2026)
  - Sağda kategori etiketi (Ulusal TV, Ulusal Medya, Okul Medyası, Teknoloji Yarışması)
  - Hover'da haber görseli/thumbnail + kısa başlık beliriyor
  - Satırlara hafif kart/gölge dokunuşu ile listeden ayrışan bir görünüm

### 5.6 Blog
- Zemin siyah, tipografi beyaz
- Yazı kartları/listesi + etiket filtresi
- Her yazı `/blog/[slug]` sayfasına gider (MDX render)

### 5.7 İletişim / Footer
- Zemin açık gri
- Başlık: **"BİRLİKTE ÇALIŞALIM"** + ok ikonu
- **"Mesaj Gönder"** butonu → modal açılır, içinde iletişim formu (react-hook-form + zod + Resend API route)
- Altta devasa **outline (sadece kontur) "ARDA TUNCAY"** yazısı
- Sosyal linkler (GitHub, LinkedIn, email) + copyright

### 5.8 Bağımsız Projeler ve CV Sayfaları (Faz 9)

**`/projeler`** — Blog'un standalone listeleme sayfasıyla tutarlı bir yaklaşım: aynı liste + kategori filtresi + özel imleç/floating önizleme kartı bileşenleri, ama anasayfanın diğer bölümleri olmadan, kendi `<main>`'i içinde (Blog'da Faz 6'da yapılan `min-h-svh` düzeltmesiyle aynı desen). Üstte "PROJELER" başlığı ve kısa bir üst bilgi metni.

**`/projeler/[slug]`** — Şu an sadece başlık + açıklama render ediyor, brief'e uygun stil yok. Hedef:
- Üstte "← Projelere dön" linki
- Büyük Anton başlık, kategori + durum (tamamlandı/devam) etiketi
- Tam açıklama (data/projects.ts'teki `description`)
- Teknoloji chip'leri (liste bölümündeki floating kartla aynı stil)
- GitHub/demo linkleri varsa buton olarak
- Görsel yok — bunun yerine, listedeki floating önizleme kartına benzer büyük, teknik/şema hissi veren bir dekoratif blok (proje no, durum noktası) sayfa üstünde
- Koyu ya da açık zemin — Projeler bölümüyle tutarlı olsun (açık zemin öneriyorum, listeyle aynı ton)

**`/cv`** — Şu an muhtemelen tamamen boş/iskelet. Hedef:
- Site tipografisiyle tutarlı basit bir özet: Hakkımda kısa metni, beceriler, deneyim özeti (Deneyim bölümüyle aynı veri, sade liste halinde)
- Büyük, belirgin "CV İndir (TR)" / "Download CV (EN)" butonları → `public/cv-tr.pdf` ve `public/cv-en.pdf`
- PDF dosyaları henüz yoksa placeholder/"yakında" durumu net gösterilsin, buton kırık link vermesin

## 6. Etkileşim & Mikro-animasyon Kuralları

- Scroll reveal: Framer Motion `whileInView`, bölüm girişlerinde hafif fade+slide
- Marquee bantları: CSS keyframe tabanlı, JS'siz, GPU dostu sürekli akış
- Custom cursor: sadece Projeler bölümünde — React state + Framer Motion spring ile takip
- Hover'daki floating proje görseli: fare pozisyonunu hafif gecikmeli (spring) takip eden kutu
- Sayfa içi geçiş yok (tek sayfa); proje/blog detay sayfalarına geçişte hafif fade

## 7. Mobil Davranış (öncelik: performans)

- 768px altında: scroll-linked ağır animasyonlar ve custom cursor **kapalı**
- Marquee bantları kalabilir (CSS tabanlı, performans sorunu yaratmıyor)
- Scroll reveal'lar sade fade-in'e indirgenir
- Hover-reveal görseller mobilde **tap ile aç/kapa** alternatifine döner (fare yok)

## 8. Teknik Notlar

- Marquee: `react-fast-marquee` veya custom CSS keyframe component
- Custom cursor: `"use client"` component, mouse position tracking, sadece Projeler bölümü scope'unda mount edilir
- Preloader: `sessionStorage` flag + `AnimatePresence` exit animasyonu
- Büyük tipografi: `clamp()` ile responsive, `overflow-hidden` ile taşma kontrolü
- **Windows dev sunucu notu:** Kök layout/middleware/provider dosyaları (next-intl config, MotionConfig vb.) değiştikten sonra HMR'a güvenmeyin — sunucuyu tam durdurup `.next` silip yeniden başlatın. Ayrıca Ctrl+C sonrası Node child process'i bazen arkada asılı kalabiliyor (port 3000 dolu görünür); yeniden başlatmadan önce `netstat -ano | findstr :3000` ile kontrol edip gerekirse `Stop-Process -Id <PID> -Force` ile temizleyin.

## 9. Yapım Fazları (Claude Code için)

1. **Faz 0** — Proje iskeleti (CLAUDE.md Bölüm 10)
2. **Faz 1** — Preloader + Hero (marquee isim bandı, nav, etiket, CTA'lar)
3. **Faz 2** — Hakkımda (koyu tema, bio, marquee kelime şeridi placeholder)
4. **Faz 3** — Projeler (liste, hover görsel, custom cursor, kategori filtresi)
5. **Faz 4** — Deneyim (timeline)
6. **Faz 5** — Basın (dikkat çekici hover liste)
7. **Faz 6** — Blog (liste + MDX detay sayfası)
8. **Faz 7** — İletişim/Footer (modal form, outline isim, Resend entegrasyonu)
9. **Faz 8** — Mobil optimizasyon + genel performans/SEO taraması
10. **Faz 9** — Bağımsız Projeler ve CV sayfaları (bkz. Bölüm 5.8) — orijinal planda atlanmış bir boşluk

> Her faz bitiminde görsel olarak gözden geçirilip onay alındıktan sonra bir sonraki faza geçilir — "sayfa sayfa" ilerleme prensibi.

## 10. Kod Kalitesi & Görsel Doğrulama Kuralları

### Anti-Jenerik Kurallar
- Tailwind'in varsayılan renk paletini (indigo-500, blue-600 vb.) kullanma; Bölüm 3'teki monokrom palet + (varsa) aksan rengi kullan
- Düz `shadow-md` kullanma; katmanlı, düşük opaklıklı, renk tonlu gölgeler tercih et
- Animasyonlarda sadece `transform` ve `opacity` kullan — `transition-all` YASAK
- Her tıklanabilir öğede hover, focus-visible ve active state olacak, istisna yok
- Spacing için tutarlı bir ölçek kullan (rastgele değerler değil — örn. 4/8/12/16/24/32/48/64 sistemi)
- Yüzeyler arasında derinlik/katman hiyerarşisi olsun (base → elevated → floating), her şey aynı düzlemde durmasın

### Görsel Kendi Kendini Doğrulama (Self-QA)
Her faz bitiminde Claude Code:
1. Projeyi localhost'ta çalıştırsın (`npm run dev`)
2. **Playwright** ile ekran görüntüsü alsın ve etkileşimleri (tıklama, klavye, focus) programatik test etsin — `scripts/screenshot.mjs` gibi proje-içi göreli yol kullanan bir script, kalıcı devDependency olarak kurulu. Chrome uzantısı bağlantısına bağımlı değildir, bu yüzden tercih edilen yöntem budur.
3. Görüntüyü kendi Read tool'uyla inceleyip bu dosyadaki hedeflerle karşılaştırsın (spacing, font boyutu, renk, hizalama)
4. Farkları düzeltip en az bir kez daha ekran görüntüsü alıp doğrulasın
5. Kullanıcıya "Faz X hazır" diyerek bildirsin ve bir sonraki faza onay almadan geçmesin
