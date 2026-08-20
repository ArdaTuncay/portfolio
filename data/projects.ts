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
  };
  images?: string[];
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
      "YOLOv8 ile plaka tespiti ve karakter tanıma, FastAPI REST endpoint.",
    description:
      "YOLOv8 tabanlı bir model ile araç plakalarının tespiti ve karakter tanıma işlemlerini gerçekleştiren, FastAPI üzerinden REST API olarak servis edilen bir sistem.",
    tech: ["YOLOv8", "OpenCV", "FastAPI", "Python"],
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
      "LangChain tabanlı üniversite bilgi asistanı, NLP + konuşma tanıma.",
    description:
      "LangChain üzerine kurulu, doğal dil işleme ve konuşma tanıma teknolojilerini bir araya getiren, öğrencilere üniversite ile ilgili sorularında yardımcı olan sesli bir asistan.",
    tech: ["LangChain", "FastAPI", "Speech", "Python"],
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
    title: "Sesli Sohbet Uygulaması",
    category: "Web",
    status: "devam",
    summary: "Discord benzeri gerçek zamanlı sesli sohbet.",
    description:
      "WebRTC tabanlı, gerçek zamanlı sesli sohbet imkanı sunan, Discord'a benzer bir web uygulaması. Geliştirmesi devam ediyor.",
    tech: ["React", "WebRTC", "Node.js", "Socket.io"],
  },
];
