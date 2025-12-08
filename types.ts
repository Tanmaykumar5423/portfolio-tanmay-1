export interface ExperienceItem {
  title: string;
  role: string;
  period?: string;
  description: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
}

export interface Achievement {
  title: string;
  description: string;
}
