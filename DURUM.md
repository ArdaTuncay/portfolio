# CV + Portfolyo Güncelleme: Durum Takibi

> Her çalışma oturumunun başında bu dosyayı oku, sonunda güncelle.
> Son güncelleme: **2026-12-02**

## Hızlı bilgiler

| | |
|---|---|
| Proje klasörü | `C:\Users\ardat\Desktop\Projects\PortfoySite` |
| Yerelde çalıştırma | `npm run dev` → http://localhost:3000 (`/tr`, `/en`) |
| Canlı site | https://arda-tuncay.vercel.app (**eski sürüm**, yeni hali henüz yayında değil) |
| Eski kaynak repo | `ArdaTuncay/portfolio` (canlı sitenin kodu, **üzerine yazma**) |
| Güvenli geri dönüş noktası | `git checkout guncel-proje-listesi-2026-12-01` (commit `f95fb59`) |
| CV dosyaları | `public/cv-tr.pdf`, `public/cv-en.pdf` |
| İçerik verisi | `data/projects.ts`, `data/experience.ts`, `data/skills.ts`, `messages/` (TR/EN metinler) |
| Proje görselleri | `public/projects/<slug>/` |

## Mevcut durum (2026-12-02)

- 14 proje `data/projects.ts` içinde, durum etiketleriyle (tamamlandı / devam).
- 8 projenin ekran görüntüsü var: blok-patlat, futbol-tahmin, iskur, kuafor-bot, plaka-tespit, selcuk-ai, skorbord, zircle.
- Yerel test: `/tr`, `/en`, `/tr/projeler`, `/tr/projeler/skorbord`, `/tr/cv`, `/tr/blog` sayfaları 200 dönüyor.
- Commit edilmemiş: `.gitignore` (`.vercel`, `.env*` eklendi), `portfolio-audit-report.md` (izlenmiyor).
- **Repo yalnızca bu bilgisayarda**, GitHub'da yedeği yok.

### Projeler

| Slug | Kategori | Durum | Görsel |
|---|---|---|---|
| sesli-sohbet-uygulamasi | Web | devam | zircle |
| stw-insansiz-kara-araci | Robotik | tamamlandı | yok |
| plaka-tespit-sistemi | Görüntü İşleme | tamamlandı | var |
| sesli-universite-asistani | AI Agent | tamamlandı | selcuk-ai |
| kuafor-bot | AI Agent | tamamlandı | var |
| iskur-ogrenci-takip | Web | devam | iskur |
| skorbord | Web | tamamlandı | var |
| futbol-tahmin | Yapay Zeka | devam | var |
| focusassist | Mobil | devam | yok |
| stajbot | Otomasyon | devam | yok |
| teknofest-havacilik-ai | Yapay Zeka | tamamlandı | yok |
| teknofest-tarim | Yapay Zeka | tamamlandı | yok |
| blok-patlat | Oyun | devam | var |
| kaos-parti-oyunu | Oyun | devam | yok |

## Yapılacaklar

### Portfolyo sitesi
- [ ] Yerelde göz testi: ana sayfa, projeler, proje detayları, CV, blog, TR/EN geçişi, mobil görünüm
- [ ] Görseli olmayan projelere görsel ekle ya da kart tasarımını görselsiz hale uyumla
- [ ] Hakkımda / Hero metinlerini güncelle (`messages/tr.json`, `messages/en.json`)
- [ ] Deneyim timeline'ını güncelle (`data/experience.ts`)
- [ ] Beceriler listesini gözden geçir (`data/skills.ts`)
- [ ] Blog: yazı eklenecek mi kararı
- [ ] İletişim formu (Resend) yerelde test
- [ ] `npm run build` ve `npm run lint` temiz geçsin
- [ ] Özel GitHub reposu açıp yedekle (onay bekliyor)
- [ ] Vercel'e deploy, canlı siteyi yeni sürümle değiştir

### CV
- [ ] CV içeriğini güncelle (projeler, deneyim, beceriler siteyle tutarlı olsun)
- [ ] `cv-tr.pdf` ve `cv-en.pdf` yeniden üret ve `public/` altına koy
- [ ] `/cv` sayfasında önizleme ve indirmeyi kontrol et

### GitHub repoları (bkz. `portfolio-audit-report.md`)
- [ ] Portfolyoda linklenen repolara LICENSE, About açıklaması ve topics ekle
- [ ] README'lere ekran görüntüsü / GIF ekle

## Kararlar
- Eski `portfolio` reposunun üzerine yazılmayacak; yedek için ayrı özel repo.
- Demo veriler yerelde: İŞKUR için `IskurOtomasyon_Portfolyo` veritabanı, Zircle için yerel PostgreSQL'deki demo kullanıcılar (arda, elif vb.). Görsel yenilemek için tekrar kullanılabilir.

## Oturum günlüğü
<!-- En yeni en üstte. Her oturumda: ne yapıldı, ne kaldı. -->

### 2026-12-02
- Yeni sürüm yerelde açıldı (localhost:3000), ana sayfalar 200 dönüyor.
- Bu takip dosyası oluşturuldu.
- Plaka tespit projesinden model karşılaştırma görseli kaldırıldı (modeller plakayı yanlış okuyordu). Projede artık yalnızca arayüz görseli var.
- Sıradaki: göz testi, sonra CV ve site içeriğinin güncellenmesi.

### 2026-12-01
- 14 proje, durum etiketleri ve ekran görüntüleri eklendi. Commit `f95fb59`, etiket `guncel-proje-listesi-2026-12-01`.
