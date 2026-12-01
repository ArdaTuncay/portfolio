# Arda Tuncay — Portfolyo Sitesi v2 — Proje Brief

> Bu dosya Claude Code için proje context dosyasıdır. Proje klasörünün (`C:\Users\ardat\Desktop\PortfoySite`) köküne konulmalı, Claude Code otomatik olarak okur.

> **Her oturumda:** Önce `DURUM.md` dosyasını oku (güncel durum, yapılacaklar, kararlar). Oturum sonunda `DURUM.md`'yi güncelle: yapılanları işaretle, oturum günlüğüne kısa not ekle.

## 1. Proje Özeti

Mevcut site: https://arda-tuncay.vercel.app/ (Next.js, TypeScript, Tailwind — GitHub: `ArdaTuncay/portfolio`)

Hedef: Aynı kişisel marka ve içerik omurgasını koruyarak, daha gelişmiş, animasyonlu, çok dilli ve blog destekli **sıfırdan yeni bir sürüm** geliştirmek. Eski repo referans alınacak ama kod tabanı sıfırdan, temiz bir mimariyle kurulacak.

**Kişi:** Arda Tuncay — Selçuk Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi. Otonom sistemler, savunma sanayi teknolojileri, görüntü işleme ve yapay zeka odaklı.

## 2. Teknoloji Stack'i

| Katman | Seçim | Not |
|---|---|---|
| Framework | Next.js 15 (App Router) | Vercel'e native deploy, mevcut deneyimle uyumlu |
| Dil | TypeScript | Strict mode |
| Stil | Tailwind CSS v4 | Design token'ları `globals.css`'te tanımlanacak (bkz. Bölüm 6) |
| Animasyon | Framer Motion | Scroll reveal, sayfa geçişleri, hover mikro-etkileşimler |
| UI primitives | shadcn/ui | Form, buton, kart, dialog gibi bileşenler; tasarım sistemine göre özelleştirilecek |
| Form | react-hook-form + zod | İletişim formu validasyonu |
| Email gönderimi | Resend | İletişim formu → email API route |
| Çoklu dil | next-intl | `/tr` ve `/en` route'ları, varsayılan `tr` |
| Blog içeriği | MDX (`.mdx` dosyaları, `content/blog/`) | CMS yok, git-tabanlı, Claude Code ile düzenlemesi kolay |
| Proje/deneyim verisi | TypeScript veri dosyaları (`data/*.ts`) | Tip güvenli, basit |
| Analytics | Vercel Analytics (+ opsiyonel GA4) | Zero-config, zaten Vercel'de |
| Deploy | Vercel | Mevcut domain/proje aynı şekilde bağlanabilir |
| CV/Özgeçmiş | Statik PDF (`public/cv-tr.pdf`, `public/cv-en.pdf`) | İndirme butonu |

## 3. Site Haritası

```
/ (veya /tr, /en)
├── Hero — isim, unvan, kısa tanım, CTA (Projeler / İletişim)
├── Hakkımda
├── Beceriler & Teknolojiler
├── Öne çıkan projeler (3-4 kart, "Tümünü Gör" → /projeler)
├── Deneyim / Kariyer (timeline)
├── Basın
└── İletişim (form + sosyal linkler)

/projeler                 — tüm projeler, kategori filtresi (Robotik, Görüntü İşleme, YZ, AI Agent, Web)
/projeler/[slug]           — proje detay: açıklama, görseller, teknolojiler, GitHub/demo linkleri
/blog                      — yazı listesi, etiket filtresi
/blog/[slug]                — yazı detay (MDX render)
/cv                         — CV önizleme + indirme (TR/EN)
```

## 4. İçerik Modeli

**`data/projects.ts`**
```ts
type Project = {
  slug: string;
  title: string;
  category: "Robotik" | "Görüntü İşleme" | "Yapay Zeka" | "AI Agent" | "Web";
  status: "tamamlandı" | "devam";
  summary: string;
  description: string; // detay sayfası için uzun açıklama
  tech: string[];
  links?: { github?: string; demo?: string };
  images?: string[];
};
```

**`data/experience.ts`** — tarih aralığı, ünvan, kurum, madde madde açıklamalar, kullanılan teknolojiler.

**`content/blog/*.mdx`** frontmatter:
```yaml
title:
date:
excerpt:
tags: []
locale: tr | en
coverImage:
```

## 5. Seed İçerik (mevcut siteden taşınacak)

**Hakkımda:** Selçuk Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi. Otonom sistemler, savunma sanayi teknolojileri ve yapay zeka odaklı çalışmalar. OpenCV/YOLOv8 tabanlı görüntü işleme, ROS 2 tabanlı robotik ve otonom araç algoritmaları üzerine aktif projeler. Hedef: YZ ve robotik sistemleri birleştirip karmaşık mühendislik problemlerine yenilikçi çözümler üretmek.

**İletişim:** ceng.ardatuncay@gmail.com · github.com/ArdaTuncay · linkedin.com/in/arda-tuncay-a893532a4 · Konya / Denizli, Türkiye

**Beceriler:**
- YZ & Görüntü İşleme: Python, OpenCV, YOLOv8, TensorFlow, PyTorch, scikit-learn, MediaPipe, Roboflow
- Robotik & Simülasyon: ROS 2, Gazebo, Arduino, Raspberry Pi, Jetson Orin NX
- Framework & Kütüphaneler: FastAPI, Flask, NumPy, Pandas, LangChain
- Web & Araçlar: React, Next.js, TypeScript, Tailwind CSS, Git, Docker, Linux

**Projeler (6):**
1. STW İnsansız Kara Aracı — Robotik, tamamlandı — ROS 2 tabanlı otonom kara aracı; gerçek zamanlı engel kaçınma, yol planlama, Gazebo simülasyonu — `ROS 2, Gazebo, Jetson NX, OpenCV`
2. Plaka Tespit Sistemi — Görüntü İşleme, tamamlandı — YOLOv8 ile plaka tespiti ve karakter tanıma, FastAPI REST endpoint — `YOLOv8, OpenCV, FastAPI, Python`
3. TEKNOFEST Havacılık AI — Yapay Zeka, tamamlandı — Havacılık YZ yarışması, TensorFlow ile özel nesne tespiti — `Python, TensorFlow, OpenCV`
4. Sesli Üniversite Asistanı — AI Agent, tamamlandı — LangChain tabanlı üniversite bilgi asistanı, NLP + konuşma tanıma — `LangChain, FastAPI, Speech, Python`
5. TEKNOFEST Tarım — Yapay Zeka, tamamlandı — YOLOv8 tabanlı bitki hastalığı tespiti — `YOLOv8, Raspberry Pi, OpenCV`
6. Sesli Sohbet Uygulaması — Web, devam ediyor — Discord benzeri gerçek zamanlı sesli sohbet — `React, WebRTC, Node.js, Socket.io`

*Not: GitHub'da ayrıca `plaka-tanima`, `Yuz-Tanima`, `Selcuk-AI-Voice-Assistant`, `ai-voice-pipeline`, `voice-conversion-rvc` repoları var — bunlardan hangilerinin yeni siteye proje kartı olarak ekleneceğine karar verilecek (özellikle Yüz Tanıma ve Voice Pipeline projeleri eksik görünüyor, eklenebilir).*

**Deneyim:**
- Haz 2024 – Eyl 2024 — Yapay Zeka & Görüntü İşleme Stajyeri, Üzüm Teknoloji (Denizli Teknokent) — YOLOv8/OpenCV ile plaka tespit sistemi, model eğitimi/validasyon/optimizasyon — `Python, YOLOv8, OpenCV, FastAPI`
- 2023 – devam — Bilgisayar Mühendisliği Öğrencisi, Selçuk Üniversitesi (Konya) — Otonom sistemler ve YZ odaklı araştırma
- 2025 – devam — TEKNOFEST Yarışmacısı — Havacılıkta YZ, Tarım Teknolojileri, İnsansız Kara Aracı kategorileri

**Basında:**
- TRT Haber (Ulusal TV) — İKA otonom araç haberi
- Habertürk (Ulusal Medya) — Konya haberleri
- Selçuk Üniversitesi (Okul Medyası)
- İKAF-2026 (Teknoloji Yarışması)

## 6. Tasarım Sistemi — TAMAMLANDI → bkz. `DESIGN-BRIEF.md`

Tasarım ve animasyon kararları netleşti; tüm detaylar proje kökündeki **`DESIGN-BRIEF.md`** dosyasında. Bu dosyayı CLAUDE.md ile birlikte oku.

Özet: Tek sayfa, bölüm bölüm alternatif açık/koyu zemin, dev kalın tipografi (marquee), görsel/fotoğraf yok, custom cursor sadece Projeler bölümünde, faz faz (sayfa sayfa) geliştirme.

> Claude Code'a: Görsel tasarım ve animasyon uygularken önce `DESIGN-BRIEF.md`'yi oku. Bölüm 9'daki faz sırasına uy — her faz bitince bir sonrakine geçmeden önce kullanıcı onayını bekle.

## 7. SEO & Performans

- `next/image` ile tüm görseller optimize edilecek
- `next/font` ile font yükleme optimizasyonu
- Her sayfa için dinamik metadata (title, description, OG image)
- `sitemap.xml`, `robots.txt`
- next-intl ile `hreflang` etiketleri (TR/EN)
- Lighthouse hedefi: Performance/SEO/Accessibility 90+

## 8. Önerilen Klasör Yapısı

```
PortfoySite/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx
│   │   ├── projeler/
│   │   ├── blog/
│   │   └── cv/
│   └── api/
│       └── contact/route.ts
├── components/
├── data/
│   ├── projects.ts
│   └── experience.ts
├── content/
│   └── blog/
├── public/
│   ├── cv-tr.pdf
│   └── cv-en.pdf
├── messages/
│   ├── tr.json
│   └── en.json
└── CLAUDE.md
```

## 9. Ek Özellikler — Kontrol Listesi

- [x] İletişim formu (Resend ile email gönderimi)
- [x] Çoklu dil (TR/EN, next-intl)
- [x] CV/Özgeçmiş indirme butonu
- [x] Analytics (Vercel Analytics)
- [x] Blog bölümü

## 10. Claude Code İçin İlk Görev

Bu dosyayı okuduktan sonra:
1. Next.js 15 + TypeScript + Tailwind projesini App Router ile kur
2. Bölüm 8'deki klasör yapısını oluştur
3. Bölüm 5'teki seed içeriği `data/projects.ts` ve `data/experience.ts` içine işle
4. Bölüm 3'teki sayfa iskeletlerini oluştur (henüz stilsiz/minimal, tasarım sistemi bekleniyor)
5. next-intl kurulumu ve TR/EN mesaj dosyalarının iskeletini oluştur
6. İletişim formu için `/api/contact` route'unu Resend entegrasyonu ile hazırla (API key `.env.local`'dan okunacak, placeholder bırak)
7. Git repo'yu başlat, `.gitignore` ekle, ilk commit'i at
