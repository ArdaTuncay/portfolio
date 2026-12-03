# CV + Portfolyo Güncelleme: Durum Takibi

> Her çalışma oturumunun başında bu dosyayı oku, sonunda güncelle.
> Son güncelleme: **2026-12-02**

## Hızlı bilgiler

| | |
|---|---|
| Proje klasörü | `C:\Users\ardat\Desktop\Projects\PortfoySite` |
| Yerelde çalıştırma | `npm run dev` → http://localhost:3000 (`/tr`, `/en`) |
| Canlı site | https://arda-tuncay.vercel.app (yeni sürüm, 2026-12-02'den beri yayında) |
| Eski kaynak repo | `ArdaTuncay/portfolio` (canlı sitenin kodu, **üzerine yazma**) |
| Güvenli geri dönüş noktası | `git checkout guncel-proje-listesi-2026-12-01` (commit `f95fb59`) |
| CV dosyaları | `public/cv-tr.pdf`, `public/cv-en.pdf` |
| İçerik verisi | `data/projects.ts`, `data/experience.ts`, `data/skills.ts`, `messages/` (TR/EN metinler) |
| Proje görselleri | `public/projects/<slug>/` |

## Mevcut durum (2026-12-02)

- 15 proje `data/projects.ts` içinde, durum etiketleriyle (tamamlandı / devam).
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
| servis-yonetim | Mobil | devam | yok |

## Yapılacaklar

### Portfolyo sitesi
- [ ] Yerelde göz testi: ana sayfa, projeler, proje detayları, CV, blog, TR/EN geçişi, mobil görünüm
- [ ] Görseli olmayan projelere görsel ekle ya da kart tasarımını görselsiz hale uyumla
- [ ] Hakkımda / Hero metinlerini güncelle (`messages/tr.json`, `messages/en.json`)
- [ ] Deneyim timeline'ını güncelle (`data/experience.ts`)
- [ ] Beceriler listesini gözden geçir (`data/skills.ts`)
- [ ] Blog: yazı eklenecek mi kararı
- [x] İletişim formu (Resend) yerelde test (2026-12-02, mail ardatuncay05@gmail.com'a geldi)
- [ ] `npm run build` ve `npm run lint` temiz geçsin
- [ ] Özel GitHub reposu açıp yedekle (onay bekliyor)
- [ ] Vercel'e deploy, canlı siteyi yeni sürümle değiştir

### CV
- [x] CV içeriğini güncelle (projeler, deneyim, beceriler siteyle tutarlı olsun) (2026-12-03)
- [x] `cv-tr.pdf` ve `cv-en.pdf` yeniden üret ve `public/` altına koy (2026-12-03)
- [ ] `/cv` sayfasında önizleme ve indirmeyi kontrol et

### GitHub repoları (bkz. `portfolio-audit-report.md`)
- [ ] Portfolyoda linklenen repolara LICENSE, About açıklaması ve topics ekle
- [ ] README'lere ekran görüntüsü / GIF ekle

## Kararlar
- Eski `portfolio` reposunun üzerine yazılmayacak; yedek için ayrı özel repo.
- Demo veriler yerelde: İŞKUR için `IskurOtomasyon_Portfolyo` veritabanı, Zircle için yerel PostgreSQL'deki demo kullanıcılar (arda, elif vb.). Görsel yenilemek için tekrar kullanılabilir.

## Oturum günlüğü
<!-- En yeni en üstte. Her oturumda: ne yapıldı, ne kaldı. -->

### 2026-12-03 (2)
- GitHub'da `PartyGame`, `StajBildiriOtomasyon`, `iskur-otomasyon`, `servis-yonetim` public yapıldı (önce gizli bilgi taraması: dosya adları, `.env` geçmişi, ayar/betik/doküman içerikleri; gerçek anahtar bulunmadı).
- Siteye `servis-yonetim` (Mobil, Flutter + Supabase) eklendi; KAOS, StajBot, İŞKUR projelerine GitHub linki eklendi. Toplam 15 proje.
- Açık kalan riskler: StajBot `docs/DEVAM_RAPORU.md`'de sunucu IP'si ve bot Gmail adresi yazıyor; servis-yonetim `seed.js` tüm test hesaplarına `Test1234!` veriyor (canlı Supabase projesinde çalıştırıldıysa şifreler değişmeli); İŞKUR `vizesunum/` raporu (docx/pdf) okul bilgisi içerebilir, kontrol edilmedi.
- Halen private: `ai-voice-pipeline`, `voice-conversion-rvc`, `iddia-bot`, `turinglab-ardatuncay`.

### 2026-12-03
- LinkedIn adresi `linkedin.com/in/ardatuncay` olarak değişti: CV'ler (site + masaüstü/Files), `components/Contact.tsx` ve `CLAUDE.md` güncellendi.
- CV baştan yenilendi (TR + EN, aynı şablon: Anton + Space Grotesk, sol koyu sütun, fotoğraf). `public/cv-tr.pdf` ve `public/cv-en.pdf` güncellendi, masaüstüne de kopyalandı.
- CV kararları: unvan "Yapay Zeka & Yazılım Geliştiricisi"; 12 proje (Skorbord ve Futbol Tahmin hariç), her biri başlık + 2–4 ana teknoloji, "devam ediyor" etiketi yok; staj Haziran–Eylül 2025 (SQLite); GANO 3.23; TEKNOFEST rolü Yazılım/YZ sorumlusu (derece yok), İKAF-2026 katılımcı; basın İKA projesinin altında tek cümle; teknik beceriler 6 kategoriye sadeleştirildi; telefon ve fotoğraf iki sürümde de var; İngilizce B1.

### 2026-12-02
- `RESEND_API_KEY` `.env.local`'e eklendi. Resend hesabı ardatuncay05@gmail.com'a ait ve alan adı doğrulanmadığı için yalnızca bu adrese gönderebiliyor; form alıcısı `ardatuncay05@gmail.com` yapıldı. Yerel test başarılı.
- Yeni sürüm yayında (commit `65ae280`, yerel dal `master` → uzak `main`). Sayfalar ve Search Console etiketi canlıda doğrulandı.
- Canlıda form önce `send_failed` verdi (Vercel'deki anahtar değeri hatalıydı). Değer düzeltilip Redeploy yapıldı, canlı test başarılı, mail geldi.
- Not: yerel dal adı `master`; push için `git push origin master:main` (upstream ayarlandı, artık `git push` yeter).
- Yeni sürüm yerelde açıldı (localhost:3000), ana sayfalar 200 dönüyor.
- Bu takip dosyası oluşturuldu.
- Plaka tespit projesinden model karşılaştırma görseli kaldırıldı (modeller plakayı yanlış okuyordu). Projede artık yalnızca arayüz görseli var.
- İletişim formu: kod zaten hazırdı. Honeypot spam koruması ve bozuk istek kontrolü eklendi. Gereken tek şey `RESEND_API_KEY` (`.env.local` ve Vercel paneli > Settings > Environment Variables).
- Google Search Console doğrulama kodu eski siteden taşındı.
- Yayın kararı: yeni kod `ArdaTuncay/portfolio` reposunun main dalına gidecek. Eski site `v1-eski-site` etiketinde. Yerelde `git merge -s ours` ile eski geçmiş birleştirildi, force push gerekmiyor.
- Not: git push/fetch için `git -c credential.helper= -c "credential.helper=!gh auth git-credential" ...` kullan, yoksa kimlik penceresinde takılıyor.
- Not: `next build` çalışırken dev sunucusunun `.next` klasörü bozulur. Build sonrası `.next`'i silip dev'i yeniden başlat.
- Sıradaki: Resend anahtarı eklenince formu yerelde test et, `git push origin main`, Vercel deploy'unu kontrol et.
- Sıradaki: göz testi, sonra CV ve site içeriğinin güncellenmesi.

### 2026-12-01
- 14 proje, durum etiketleri ve ekran görüntüleri eklendi. Commit `f95fb59`, etiket `guncel-proje-listesi-2026-12-01`.
