export type Experience = {
  period: string;
  title: string;
  organization: string;
  location?: string;
  bullets: string[];
  tech?: string[];
};

export const experience: Experience[] = [
  {
    period: "Haz 2024 – Eyl 2024",
    title: "Yapay Zeka & Görüntü İşleme Stajyeri",
    organization: "Üzüm Teknoloji",
    location: "Denizli Teknokent",
    bullets: [
      "YOLOv8/OpenCV ile plaka tespit sistemi geliştirdi",
      "Model eğitimi, validasyon ve optimizasyon süreçlerinde çalıştı",
    ],
    tech: ["Python", "YOLOv8", "OpenCV", "FastAPI"],
  },
  {
    period: "2023 – devam",
    title: "Bilgisayar Mühendisliği Öğrencisi",
    organization: "Selçuk Üniversitesi",
    location: "Konya",
    bullets: ["Otonom sistemler ve yapay zeka odaklı araştırmalar yürütüyor"],
  },
  {
    period: "2025 – devam",
    title: "TEKNOFEST Yarışmacısı",
    organization: "TEKNOFEST",
    bullets: [
      "Havacılıkta Yapay Zeka kategorisi",
      "Tarım Teknolojileri kategorisi",
      "İnsansız Kara Aracı kategorisi",
    ],
  },
];

export type PressMention = {
  source: string;
  category: string;
  description: string;
};

export const press: PressMention[] = [
  {
    source: "TRT Haber",
    category: "Ulusal TV",
    description: "İKA otonom araç haberi",
  },
  {
    source: "Habertürk",
    category: "Ulusal Medya",
    description: "Konya haberleri",
  },
  {
    source: "Selçuk Üniversitesi",
    category: "Okul Medyası",
    description: "Üniversite medyasında yer alan haber",
  },
  {
    source: "İKAF-2026",
    category: "Teknoloji Yarışması",
    description: "Teknoloji yarışması kapsamında yer alan haber",
  },
];
