export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "YZ & Görüntü İşleme",
    items: ["Python", "OpenCV", "YOLOv8", "TensorFlow", "PyTorch", "scikit-learn", "MediaPipe", "Roboflow"],
  },
  {
    category: "Robotik & Simülasyon",
    items: ["ROS 2", "Gazebo", "Arduino", "Raspberry Pi", "Jetson Orin NX"],
  },
  {
    category: "Framework & Kütüphaneler",
    items: ["FastAPI", "Flask", "NumPy", "Pandas", "LangChain"],
  },
  {
    category: "Web & Araçlar",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git", "Docker", "Linux"],
  },
];
