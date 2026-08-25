export const projectCategories = [
  "Robotik",
  "Görüntü İşleme",
  "Yapay Zeka",
  "AI Agent",
  "Web",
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
  images?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "stw-insansiz-kara-araci",
    title: "STW İnsansız Kara Aracı",
    category: "Robotik",
    status: "tamamlandı",
    summary:
      "ROS 2 tabanlı otonom kara aracı; gerçek zamanlı engel kaçınma, yol planlama, Gazebo simülasyonu.",
    description:
      "ROS 2 üzerine kurulu, gerçek zamanlı engel kaçınma ve yol planlama algoritmaları çalıştıran otonom bir kara aracı. Gazebo ortamında simüle edildi ve Jetson Orin NX üzerinde gerçek donanımla test edildi.",
    tech: ["ROS 2", "Gazebo", "Jetson NX", "OpenCV"],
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
    slug: "sesli-sohbet-uygulamasi",
    title: "Zircle — Sesli Sohbet Uygulaması",
    category: "Web",
    status: "devam",
    summary:
      "Sunucu/kanal yapılı, gerçek zamanlı sesli ve yazılı sohbet platformu — Elixir/Phoenix backend, React/TypeScript frontend.",
    description:
      "Zircle, sunucu (guild) ve kanal yapısı, gerçek zamanlı mesajlaşma, WebRTC üzerinden P2P sesli görüşme ve arkadaşlık sistemini bir araya getiren tam-yığın bir sohbet uygulaması. Phoenix Channels ile tüm gerçek zamanlı iletişim (mesaj, yazıyor göstergesi, sunucu/DM bildirimleri, ses sinyalleşmesi) tek bir broadcast tabanlı mimari üzerinden yürüyor; backend WebRTC sinyal içeriğine hiç dokunmadan sadece kimlik doğrulanmış bir röle görevi görüyor. Hesap silme akışı KVKK'nın 'unutulma hakkı' ilkesine uygun şekilde anonimleştirme ile çalışıyor. Çekirdek özellik seti (mesajlaşma, DM, arkadaşlık, sesli kanallar, arama, kategori yönetimi) yüzlerce otomatik testle doğrulanmış durumda; UI yeniden tasarımı aktif olarak sürüyor.",
    tech: ["Elixir", "Phoenix", "React", "TypeScript", "WebRTC"],
    links: {
      github: "https://github.com/ArdaTuncay/voiceprogram-monorepo",
      demo: "https://zircle.vercel.app",
      download:
        "https://github.com/ArdaTuncay/voiceprogram-monorepo/releases/tag/desktop-v1",
    },
    images: [
      { src: "/projects/zircle/zircle-01-giris.png", alt: "Giriş ekranı" },
      {
        src: "/projects/zircle/zircle-02-sunucu.png",
        alt: "Sunucu ve metin/ses kanalları",
      },
      { src: "/projects/zircle/zircle-03-mesajlar.png", alt: "Direkt mesajlar" },
    ],
  },
];
