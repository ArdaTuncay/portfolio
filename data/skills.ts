export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Diller",
    items: ["Python", "TypeScript"],
  },
  {
    category: "YZ & Görüntü İşleme",
    items: [
      "OpenCV",
      "YOLOv8",
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "MediaPipe",
      "Roboflow",
      "NumPy",
      "Pandas",
      "ChromaDB",
      "sentence-transformers",
      "Groq API",
      "Vapi.ai",
    ],
  },
  {
    category: "Robotik & Gömülü Sistemler",
    items: ["ROS 2", "Gazebo", "Arduino", "Raspberry Pi", "Jetson Orin NX"],
  },
  {
    category: "Web & Backend",
    items: ["React", "Next.js", "Tailwind CSS", "Flask", "Elixir", "Phoenix", "WebRTC", "SQLite"],
  },
  {
    category: "Araçlar",
    items: ["Git", "Docker", "Linux", "Tkinter"],
  },
];
