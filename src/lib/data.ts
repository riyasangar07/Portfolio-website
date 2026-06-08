import { Briefcase, Code2, Laptop } from 'lucide-react';

export const personalInfo = {
  name: "Riya Sangar",
  title: "B.Tech CSE Student & Developer",
  bio: "I'm a passionate Computer Science Engineering student who loves building colorful, interactive, and modern web applications. Always eager to learn new technologies and solve complex problems through code.",
  email: "riyasangar07@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
}

export const skills = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "C++", "Java"] },
  { category: "Frontend", items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "SQL", "MongoDB"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Docker"] },
];

export const projects = [
  {
    title: "Eco-Track Web App",
    description: "A comprehensive dashboard for tracking personal carbon footprint with interactive charts.",
    tags: ["React", "Tailwind", "Node.js", "MongoDB"],
    color: "from-pink-500 to-rose-400"
  },
  {
    title: "AI Study Assistant",
    description: "A machine learning based application that summarizes notes and generates quizzes.",
    tags: ["Python", "TensorFlow", "Flask", "React"],
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "Smart Campus App",
    description: "Mobile-first application helping students navigate campus and find available study rooms.",
    tags: ["React Native", "Firebase", "Google Maps API"],
    color: "from-cyan-400 to-blue-500"
  },
  {
    title: "Crypto Tracker",
    description: "Real-time cryptocurrency portfolio tracker using WebSockets and external APIs.",
    tags: ["TypeScript", "React", "Tailwind", "Charts.js"],
    color: "from-amber-400 to-orange-500"
  }
];

export const experiences = [
  {
    role: "Software Engineering Intern",
    company: "Tech Solutions Inc.",
    duration: "Summer 2025",
    description: "Developed meaningful UI components for a SaaS dashboard and improved page load speed by 20%.",
    icon: "Briefcase",
    color: "bg-blue-500"
  },
  {
    role: "Open Source Contributor",
    company: "GitHub",
    duration: "2024 - Present",
    description: "Contributed to various popular JavaScript and Python repositories focusing on bug fixes and documentation.",
    icon: "Code2",
    color: "bg-purple-500"
  },
  {
    role: "Hackathon Winner",
    company: "Global Codefest",
    duration: "October 2024",
    description: "Built an accessibility-first educational tool for visually impaired students in 48 hours.",
    icon: "Laptop",
    color: "bg-pink-500"
  }
];
