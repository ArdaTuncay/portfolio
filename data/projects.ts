export const projectCategories = [
  "Robotik",
  "Görüntü İşleme",
  "Yapay Zeka",
  "AI Agent",
  "Web",
  "Mobil",
  "Otomasyon",
  "Oyun",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectStatus = "tamamlandı" | "devam";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  description: string;
  tech: string[];
  links?: {
    github?: string;
    demo?: string;
    download?: string;
  };
  images?: { src: string; alt: string; mobile?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "sesli-sohbet-uygulamasi",
    title: "Zircle — Sesli Sohbet Uygulaması",
    category: "Web",
    status: "devam",
    summary:
      "Sunucu/kanal yapılı, gerçek zamanlı sesli ve yazılı sohbet platformu — Elixir/Phoenix backend, React/TypeScript web ve Electron masaüstü istemcisi.",
    description:
      "Zircle, sunucu (guild) ve kanal yapısı, gerçek zamanlı mesajlaşma, WebRTC tabanlı sesli kanallar ve arkadaşlık sistemini bir araya getiren tam-yığın bir sohbet uygulaması. Phoenix Channels ile tüm gerçek zamanlı iletişim (mesaj, yazıyor göstergesi, bildirimler, ses sinyalleşmesi) tek bir broadcast tabanlı mimari üzerinden yürüyor; sesli kanallar perfect negotiation deseniyle kuruluyor, büyük odalar için isteğe bağlı Cloudflare Realtime SFU desteği ve kopan bağlantıda otomatik yeniden bağlanma var. Ses kanalında YouTube veya doğrudan link ile \"Birlikte İzle\" özelliği bulunuyor. Güvenlik tarafında iki adımlı doğrulama (2FA) ve kurtarma kodları, aktif oturum yönetimi, fotoğraflardan EXIF temizleme, imza (magic-bytes) doğrulamalı dosya yükleme, süreli bağlantılarla korunan DM ekleri ve HTTP + WebSocket katmanlarında çok katmanlı rate limiting uygulanıyor. Uygulama kapalıyken Web Push bildirimleri (PWA), Türkçe/İngilizce arayüz ve KVKK'ya uygun anonimleştirmeli hesap silme de mevcut. Sesli kanallarda ekran paylaşımı ve kişiye özel ses düzeyi ayarı da bulunuyor. Uygulama tarayıcıda kurulum gerektirmeden çalışıyor; Windows masaüstü istemcisinin 1.0 sürümü (29 Kasım 2026) yayınlandı. Özellikler, güvenlik ve sürüm notlarını anlatan kendi tanıtım sitesi de yayında.",
    tech: ["Elixir", "Phoenix", "PostgreSQL", "React", "TypeScript", "WebRTC", "Electron"],
    links: {
      github: "https://github.com/ArdaTuncay/voiceprogram-monorepo",
      demo: "https://zircle.vercel.app",
      download: "https://zircle.vercel.app/indir",
    },
    images: [
      {
        src: "/projects/zircle/zircle-app-01-sesli-kanal.png",
        alt: "Sunucu görünümü: metin kanalı sohbeti ve üç kişinin bağlı olduğu sesli kanal",
      },
      {
        src: "/projects/zircle/zircle-app-02-dm.png",
        alt: "Direkt mesajlar ekranı",
      },
      {
        src: "/projects/zircle/zircle-app-03-arkadaslar.png",
        alt: "Arkadaşlar listesi ve çevrimiçi durumları",
      },
      {
        src: "/projects/zircle/zircle-site-01-anasayfa.png",
        alt: "Zircle tanıtım sitesi ana sayfası ve giriş formu",
      },
      {
        src: "/projects/zircle/zircle-site-02-ozellikler.png",
        alt: "Zircle özellikler sayfası",
      },
      {
        src: "/projects/zircle/zircle-site-03-indir.png",
        alt: "Windows masaüstü uygulaması indirme sayfası",
      },
    ],
  },
  {
    slug: "stw-insansiz-kara-araci",
    title: "STW İnsansız Kara Aracı",
    category: "Robotik",
    status: "tamamlandı",
    summary:
      "ROS 2 tabanlı otonom kara aracı; gerçek zamanlı engel kaçınma, yol planlama, Gazebo simülasyonu.",
    description:
      "STWolf Team bünyesinde, \"Hazır almıyoruz, tasarlıyoruz\" mottosuyla geliştirilen Keykubat adlı otonom insansız kara aracı. Yazılım birim kaptanı olarak ROS mimarisini kurguladım ve YOLOv8 tabanlı otonom hedef tespit algoritmalarını geliştirdim. Araç; ROS 2 üzerinde gerçek zamanlı engel kaçınma ve yol planlama çalıştırıyor, derin öğrenme ve 3D sensör füzyonuyla saniyeler içinde otonom kararlar alıyor. Gazebo ortamında simüle edildi ve Jetson Orin NX üzerinde gerçek donanımla test edildi. Mekanik tarafta zorlu arazi için 6 tekerlekli Rocker-Bogie süspansiyon kullanılıyor; elektronik ve güç yönetimi de ekip içinde baştan tasarlandı.",
    tech: ["ROS 2", "YOLOv8", "Gazebo", "Jetson Orin NX", "OpenCV", "3D Sensör Füzyonu"],
  },
  {
    slug: "plaka-tespit-sistemi",
    title: "Plaka Tespit Sistemi",
    category: "Görüntü İşleme",
    status: "tamamlandı",
    summary:
      "YOLOv8 tabanlı, video ve fotoğraf üzerinde çalışan gerçek zamanlı araç plakası tespit ve karakter tanıma sistemi.",
    description:
      "Video ve fotoğraf üzerinde çalışan, YOLOv8 tabanlı bir plaka tespit ve karakter tanıma sistemi. Plaka bölgesi bir modelle tespit edildikten sonra, kırpılan alan iki ayrı karakter tanıma modeliyle ve dört farklı görüntü ön işleme varyasyonuyla (gri tonlama, histogram eşitleme) okunuyor; en yüksek güven skoruna sahip sonuç seçilip yaygın OCR hataları (O↔0, I↔1, S↔5) otomatik düzeltiliyor. Tkinter tabanlı masaüstü arayüzünden video veya tek görsel işlenebiliyor, tespitler SQLite veritabanına kaydediliyor, gerekirse manuel plaka girişi de yapılabiliyor.",
    tech: ["Python", "Ultralytics YOLOv8", "OpenCV", "Tkinter", "SQLite"],
    links: {
      github: "https://github.com/ArdaTuncay/plaka-tanima",
    },
    images: [
      {
        src: "/projects/plaka-tespit/plaka-tespit-01-arayuz.png",
        alt: "Plaka tanıma masaüstü uygulaması arayüzü",
      },
    ],
  },
  {
    slug: "sesli-universite-asistani",
    title: "Sesli Üniversite Asistanı",
    category: "AI Agent",
    status: "tamamlandı",
    summary:
      "RAG tabanlı, sesli etkileşimli üniversite bilgi asistanı — yerel bilgi tabanı ile canlı arama arasında otomatik yönlendirme yapıyor.",
    description:
      "Selçuk AI, üniversite öğrencileri ve adayları için geliştirilmiş, sesle etkileşim kurulabilen bir RAG asistanı. Sabit bilgiler ChromaDB üzerinde yerel semantik arama ile yanıtlanırken, güncel haber ve duyurular Tavily Search API ve üniversite sitesinden çekilen canlı verilerle karşılanıyor; bir yönlendirme adımı, gelen soruyu hangi kaynağın cevaplayacağına karar veriyor. Cevap üretimi Groq üzerinden Llama 3.3 70B ile yapılıyor, sesli etkileşim ise tarayıcıdan doğrudan Vapi.ai'ye bağlanarak sağlanıyor.",
    tech: [
      "Python",
      "Flask",
      "ChromaDB",
      "sentence-transformers",
      "Groq API",
      "Tavily Search API",
      "Vapi.ai",
    ],
    links: {
      github: "https://github.com/ArdaTuncay/Selcuk-AI-Voice-Assistant",
    },
    images: [
      {
        src: "/projects/selcuk-ai/selcuk-ai-01-arayuz.png",
        alt: "Selçuk AI arayüzü — sesli asistan ekranı",
      },
    ],
  },
  {
    slug: "kuafor-bot",
    title: "Kuaför Bot — WhatsApp Randevu Asistanı",
    category: "AI Agent",
    status: "tamamlandı",
    summary:
      "Berberler için WhatsApp üzerinden soru yanıtlayan ve randevu alan LLM destekli müşteri asistanı, web paneliyle birlikte.",
    description:
      "Erkek berberleri için WhatsApp Cloud API üzerinde çalışan bir müşteri asistanı ve randevu sistemi. Bot; fiyat, çalışma saati ve adres gibi soruları yalnızca dükkânın kendi bilgilerine dayanarak Groq üzerindeki bir LLM ile yanıtlıyor, bilgide olmayan konularda uydurmuyor. Hangi saatin boş olduğuna LLM değil, saf fonksiyonlardan oluşan bir randevu motoru karar veriyor. Müşteriler WhatsApp butonları ve listeleriyle randevu alıp taşıyabiliyor veya iptal edebiliyor; berberler günün programını, molalarını ve izinlerini şifreli bir web panelinden yönetiyor. Randevu öncesi şablonlu hatırlatmalar, webhook imza doğrulaması, Alembic ile şema geçişleri ve KVKK kapsamında \"verilerimi sil\" komutu bulunuyor.",
    tech: ["Python", "FastAPI", "Groq API", "SQLAlchemy", "PostgreSQL", "WhatsApp Cloud API"],
    links: {
      github: "https://github.com/ArdaTuncay/whatsapp-rag-agent",
    },
    images: [
      {
        src: "/projects/kuafor-bot/kuafor-01-gunluk-program.png",
        alt: "Berber paneli: günlük randevu listesi, berber filtresi ve botun müşterilere sunduğu boş saatler",
      },
      {
        src: "/projects/kuafor-bot/kuafor-02-ayarlar.png",
        alt: "Berber paneli ayarlar ekranı: hizmet süreleri, fiyatlar ve çalışma saatleri",
      },
    ],
  },
  {
    slug: "iskur-ogrenci-takip",
    title: "İŞKUR Öğrenci Çalışma Takip Otomasyonu",
    category: "Web",
    status: "devam",
    summary:
      "İŞKUR programındaki öğrencilerin çalışma planı, QR ile devam takibi, izinleri ve aylık raporları için web uygulaması.",
    description:
      "Selçuk Üniversitesi Teknoloji Fakültesi'nde İŞKUR programındaki öğrencilerin kaydı, aylık çalışma planı, QR kod ile devam takibi, izin hakları, sorumlu personel ve görev takibi ile aylık raporlarını yöneten bir web uygulaması. Dört farklı rol (öğrenci, fakülte yönetimi, birim yetkilisi, sorumlu personel) için ayrı ekranlar bulunuyor. İki giriş modu destekleniyor: yerel şifreli kayıtlı mod ve şifrenin üniversitenin OBİS sistemi üzerinden doğrulandığı OBİS'li mod. Dışa aktarma CSV ile yapılıyor; kurulum ve yedekleme PowerShell betikleriyle otomatikleştirildi.",
    tech: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "QRCoder"],
    links: {
      github: "https://github.com/ArdaTuncay/iskur-otomasyon",
    },
    images: [
      {
        src: "/projects/iskur/iskur-01-genel-bakis.png",
        alt: "Personel paneli genel bakış: bugünün çalışma listesi, bekleyen onaylar ve uyarılar",
      },
      {
        src: "/projects/iskur/iskur-02-aylik-planlar.png",
        alt: "Aylık planlar listesi: bölüm, birim, durum ve filtreler",
      },
      {
        src: "/projects/iskur/iskur-03-raporlar.png",
        alt: "Aylık puantaj raporu ve gün bazlı doluluk grafiği",
      },
      {
        src: "/projects/iskur/iskur-04-ogrenci-ana-sayfa.png",
        alt: "Öğrenci ana sayfası (mobil): bugünün çalışma durumu ve QR ile giriş",
        mobile: true,
      },
      {
        src: "/projects/iskur/iskur-05-ogrenci-calisma-plani.png",
        alt: "Öğrenci aylık çalışma planı takvimi (mobil)",
        mobile: true,
      },
    ],
  },
  {
    slug: "skorbord",
    title: "Skorbord — Süper Lig Canlı Skor",
    category: "Web",
    status: "tamamlandı",
    summary:
      "Süper Lig için canlı skor, fikstür, puan durumu ve maç detayı gösteren Next.js uygulaması.",
    description:
      "Süper Lig için canlı skor, fikstür, puan durumu ve maç detaylarını gösteren bir Next.js uygulaması. Skor verileri API-Football üzerinden sunucu tarafında çekiliyor ve Next.js'in revalidate önbelleğiyle sunuluyor; API anahtarı hiçbir zaman tarayıcıya gönderilmiyor. Arayüz, Tailwind kullanılmadan elle yazılmış CSS ile kendi tasarım sisteminden türetilen token'larla hazırlandı. Hesap, yorum ve tahmin yarışması gibi sosyal özellikler demo düzeyinde arayüzde yer alıyor.",
    tech: ["Next.js", "TypeScript", "React", "API-Football", "Vercel"],
    links: {
      github: "https://github.com/ArdaTuncay/football-app",
      demo: "https://football-app-tawny-pi.vercel.app",
    },
    images: [
      { src: "/projects/skorbord/skorbord-anasayfa.jpg", alt: "Skorbord ana sayfa" },
      { src: "/projects/skorbord/skorbord-mac-detay.jpg", alt: "Maç detayı ekranı" },
    ],
  },
  {
    slug: "futbol-tahmin",
    title: "Futbol Tahmin Sistemi",
    category: "Yapay Zeka",
    status: "devam",
    summary:
      "Dixon-Coles modeliyle dört büyük lig için maç sonucu, alt/üst ve karşılıklı gol olasılıklarını hesaplayan sistem.",
    description:
      "Süper Lig, Premier Lig, La Liga ve Serie A maçları için form, gol ortalamaları, eksik oyuncular ve geçmiş karşılaşmaları bir araya getirip maç sonucu (1/X/2), alt/üst ve karşılıklı gol olasılıklarını hesaplayan bir sistem. Model, lig başına zaman ağırlıklı Dixon-Coles ve eksik oyuncu düzeltmesinden oluşuyor; geçmiş sezonlarda zaman sıralı (walk-forward) backtest ile doğrulandı. Sonuçlar FastAPI + Jinja2 ile hazırlanan bir web sitesinde maç analizi, puan durumu ve performans sayfalarıyla sunuluyor. Zamanlayıcı omurgası, bildirim kuyruğu, CSP güvenlik başlıkları ve service worker içeriyor. Ücretsiz veri kaynaklarıyla çalışır; olasılıklar istatistiksel tahmindir, bahis tavsiyesi değildir.",
    tech: ["Python", "FastAPI", "Jinja2", "pandas", "API-Football"],
    images: [
      {
        src: "/projects/futbol-tahmin/futbol-01-mac-analizi.png",
        alt: "Maç analizi: MS, alt/üst ve karşılıklı gol olasılıkları ile beklenen skor",
      },
      {
        src: "/projects/futbol-tahmin/futbol-02-puan-durumu.png",
        alt: "Süper Lig puan durumu ve son beş maç formu",
      },
      {
        src: "/projects/futbol-tahmin/futbol-03-performans.png",
        alt: "Modelin geçmiş tahminlerdeki performansı: log loss ve Brier skorları",
      },
    ],
  },
  {
    slug: "focusassist",
    title: "FocusAssist — ADHD Odak Asistanı",
    category: "Mobil",
    status: "devam",
    summary:
      "Yetişkin ADHD kullanıcıları için yapay zeka ile görev parçalayan ve dikkat dağınıklığını algılayan Android uygulaması.",
    description:
      "Yetişkin ADHD kullanıcılarının göreve başlama zorluğu ve dikkat dağınıklığına odaklanan bir Android üretkenlik asistanı. Büyük görevler bulut LLM ile küçük adımlara bölünüyor, bağlantı yoksa yerel bir kural motoru devreye giriyor. UsageStatsManager tabanlı bir ajan, kullanıcının belirlediği dikkat dağıtıcı uygulamaları algılayıp ayarlanabilir ton ve bekleme süresiyle nazik hatırlatmalar yapıyor. Dairesel zamanlayıcı, suçluluk hissettirmeyen bir arayüz, kendi marka teması ve RevenueCat soyutlamasıyla ücretsiz/premium ayrımı bulunuyor. Kod tarafı tamamlandı; Play Store yayını hazırlanıyor.",
    tech: ["Kotlin", "Jetpack Compose", "Room", "LLM API", "RevenueCat"],
    links: {
      github: "https://github.com/ArdaTuncay/focusassist",
    },
  },
  {
    slug: "servis-yonetim",
    title: "Servis Yönetim Sistemi",
    category: "Mobil",
    status: "devam",
    summary:
      "Öğrenci servis firmaları için güzergâh, durak ve yoklama yöneten, yönetici ve şoför ekranlı Flutter uygulaması.",
    description:
      "Öğrenci servis firmaları için geliştirilen, Flutter ve Supabase tabanlı bir servis yönetim uygulaması. Yönetici ekranında öğrenciler, güzergâhlar ve duraklar düzenleniyor, raporlar görüntüleniyor; şoför ekranında ise kendisine atanan güzergâh adım adım yürütülüp öğrenci binişleri yoklama olarak kaydediliyor. Adresler OpenStreetMap Nominatim ile koordinata çevriliyor, durak sıralaması ve rota OSRM ile hesaplanıyor, duraklara Google Maps bağlantısıyla yol tarifi açılabiliyor. Veritabanı çok kiracılı (multi-tenant) tasarlandı: her firma yalnızca kendi verisini görüyor ve bu ayrım Supabase üzerinde Row Level Security politikalarıyla veritabanı seviyesinde sağlanıyor.",
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "OSRM", "OpenStreetMap"],
    links: {
      github: "https://github.com/ArdaTuncay/servis-yonetim",
    },
  },
  {
    slug: "stajbot",
    title: "StajBot — Staj İlanı Bildirim Botu",
    category: "Otomasyon",
    status: "devam",
    summary:
      "Seçilen şehirlerdeki yazılım stajı ilanlarını, etkinlikleri ve haberleri toplayıp Telegram'dan bildiren bot.",
    description:
      "Seçilen şehirlerdeki yazılım stajı ilanlarını, yazılım etkinliklerini ve faydalı haberleri toplayıp Telegram üzerinden bildiren kişisel bir bot. Şirketlerin resmi ilan API'lerinden (Greenhouse, Lever) düzenli aralıklarla veri çekiyor, iş alarmı e-postalarını Gmail üzerinden okuyor. İlanın konumunu (81 il, ilçe ve teknokentler) ve türünü kendisi tespit ediyor, farklı kaynaklardan gelen aynı ilanı bir kez gönderiyor. Anlık, günlük veya haftalık özet; sessiz saatler, anahtar kelime filtresi, kaydetme ve son başvuru hatırlatması destekleniyor. Bir kaynak bozulduğunda yöneticiye otomatik uyarı gidiyor; Docker ile Oracle Cloud üzerinde çalışıyor.",
    tech: ["Python", "Telegram Bot API", "Docker", "Oracle Cloud"],
    links: {
      github: "https://github.com/ArdaTuncay/StajBildiriOtomasyon",
    },
  },
  {
    slug: "teknofest-havacilik-ai",
    title: "TEKNOFEST Havacılık AI",
    category: "Yapay Zeka",
    status: "tamamlandı",
    summary: "Havacılık YZ yarışması, TensorFlow ile özel nesne tespiti.",
    description:
      "TEKNOFEST Havacılıkta Yapay Zeka yarışması kapsamında geliştirilen, TensorFlow ile eğitilmiş özel nesne tespit modeli kullanan bir sistem.",
    tech: ["Python", "TensorFlow", "OpenCV"],
  },
  {
    slug: "teknofest-tarim",
    title: "TEKNOFEST Tarım",
    category: "Yapay Zeka",
    status: "tamamlandı",
    summary: "YOLOv8 tabanlı bitki hastalığı tespiti.",
    description:
      "TEKNOFEST Tarım Teknolojileri kategorisi kapsamında geliştirilen, YOLOv8 ile bitki hastalıklarını tespit eden, Raspberry Pi üzerinde çalışan bir sistem.",
    tech: ["YOLOv8", "Raspberry Pi", "OpenCV"],
  },
  {
    slug: "blok-patlat",
    title: "Blok Patlat",
    category: "Oyun",
    status: "devam",
    summary: "Flutter ile geliştirilen mobil blok yerleştirme bulmaca oyunu.",
    description:
      "Flutter ile geliştirilen bir mobil blok yerleştirme bulmaca oyunu. Ana menü, oyun ekranı, duraklatma diyaloğu ve tasarım sistemine göre düzenlenmiş ayarlar ekranı bulunuyor; uygulama içi altın paketleri için bir mağaza altyapısı hazırlandı. Fiziksel cihaz testleriyle arayüz hataları giderildi; Play Store yayını için hazırlanıyor.",
    tech: ["Flutter", "Dart"],
    links: {
      github: "https://github.com/ArdaTuncay/block-game",
    },
    images: [
      { src: "/projects/blok-patlat/blok-01-ana-menu.png", alt: "Blok Patlat ana menü", mobile: true },
      { src: "/projects/blok-patlat/blok-02-oyun.png", alt: "Oyun ekranı: 8x8 tahta, güçlendiriciler ve parça tepsisi", mobile: true },
      { src: "/projects/blok-patlat/blok-03-mod-sec.png", alt: "Oyun modu seçimi: sınırsız, zamana karşı, sınırlı hamle ve günün meydan okuması", mobile: true },
      { src: "/projects/blok-patlat/blok-04-temalar.png", alt: "Altınla açılan materyal temaları", mobile: true },
      { src: "/projects/blok-patlat/blok-05-magaza.png", alt: "Güç artırıcıların satın alındığı mağaza", mobile: true },
    ],
  },
  {
    slug: "kaos-parti-oyunu",
    title: "KAOS — Online Parti Oyunu",
    category: "Oyun",
    status: "devam",
    summary:
      "2-4 oyunculu, online çok oyunculu 3D parti oyunu; oda koduyla buluşup art arda mini oyunlar oynanıyor.",
    description:
      "2-4 oyunculu, online çok oyunculu, eğik üstten kameralı bir 3D parti oyunu (kod adı KAOS). Oyuncular oda koduyla buluşuyor, art arda rastgele mini oyunlar oynayıp sıralamaya göre puan topluyor; itiş kakış, tutup fırlatma ve sabotaj üzerine kurulu. İlk sürüm için Sıcak Bomba, Çöken Zemin ve İtiş Ringi mini oyunları planlanıyor. Unity 6 ve Photon Fusion 2 (Host Mode) ile geliştiriliyor, PC/Steam hedefleniyor. Proje erken geliştirme aşamasında.",
    tech: ["Unity", "C#", "URP", "Photon Fusion 2"],
    links: {
      github: "https://github.com/ArdaTuncay/PartyGame",
    },
  },
];
