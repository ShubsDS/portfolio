export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  logoUrl: string;
  period: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  logoUrl: string;
  details: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
} 