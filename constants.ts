import { ExperienceItem, SkillCategory, Project, Achievement } from './types';

export const SOCIALS = {
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  email: "mailto:contact@tanmay.com"
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Google",
    role: "Software Engineering Intern",
    description: [
      "Worked on high-impact development tasks, contributing to scalable systems.",
      "Gained exposure to real-world engineering workflows, collaboration, and code-quality standards."
    ]
  },
  {
    title: "Google Summer of Code",
    role: "Contributor",
    description: [
      "Selected among global developers to contribute to open-source projects.",
      "Improved features, performance, and documentation for large-scale software systems."
    ]
  },
  {
    title: "Digital Creator",
    role: "Content Creator (1M+ Followers)",
    description: [
      "Monetized creator producing content in technology, lifestyle, learning, and creativity.",
      "Collaborated with brands for campaigns, promotions, and digital ads.",
      "Experienced in digital marketing, content strategy, and community growth."
    ]
  }
];

export const EDUCATION = {
  institution: "National Institute of Technology (NIT) Surathkal",
  degree: "B.Tech – Computer Science & Engineering (AI Specialization)",
  highlights: [
    "Graduated with strong fundamentals in AI, ML, software engineering, and system design.",
    "Member of key student communities and entrepreneurship initiatives."
  ]
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Python", "C", "C++", "TypeScript", "JavaScript"]
  },
  {
    category: "Development",
    skills: ["Web Dev (Full Stack)", "App Development", "System Design", "Scalable Systems"]
  },
  {
    category: "AI & Data",
    skills: ["Machine Learning", "Deep Learning", "AI Integration", "Data Analysis"]
  },
  {
    category: "Tools & Creative",
    skills: ["Git/GitHub", "Figma", "UI/UX Design", "Video Editing", "Content Strategy"]
  }
];

export const INITIATIVES = [
  {
    name: "ITRI Pathi Club",
    role: "Member",
    desc: "Engaged in tech communities, workshops, and collaborative projects."
  },
  {
    name: "Incubate Fest",
    role: "Host/Organizer",
    desc: "Led and hosted the flagship entrepreneurial fest at NIT Surathkal."
  },
  {
    name: "Launch Pride",
    role: "Startup Initiative",
    desc: "Promoting student-led startups and innovative project ideas."
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { title: "Google Intern", description: "Completed internship at Google" },
  { title: "GSoC Scholar", description: "Selected contributor for Google Summer of Code" },
  { title: "1M+ Followers", description: "Combined audience across Instagram & YouTube" },
  { title: "Youtube Silver Play", description: "100K+ Subscribers on YouTube" }
];