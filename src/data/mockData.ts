import { Project, ExperienceItem, EducationItem, SkillCategory } from './types';

export const projects: Project[] = [
  {
    title: "Project One",
    description: "A full-stack web application built with React and Node.js.",
    imageUrl: "/assets/project1.jpg",
    githubUrl: "https://github.com/shubhrangshu/project-one",
    demoUrl: "https://project-one-demo.com"
  },
  {
    title: "Project Two", 
    description: "Mobile application developed with React Native.",
    imageUrl: "/assets/project2.jpg",
    githubUrl: "https://github.com/shubhrangshu/project-two",
    demoUrl: "https://project-two-demo.com"
  }
];

export const experience: ExperienceItem[] = [
  {
    company: "Humanforce",
    role: "Software Engineer",
    logoUrl: "/assets/humanforce-logo.png",
    period: "2023 - Present",
    description: "Working in the platform team building and maintaining full-stack systems."
  },
  {
    company: "Previous Company",
    role: "Junior Developer",
    logoUrl: "/assets/company-logo.png", 
    period: "2021 - 2023",
    description: "Developed web applications and gained experience in modern frameworks."
  }
];

export const education: EducationItem[] = [
  {
    institution: "University Name",
    degree: "Bachelor of Computer Science",
    logoUrl: "/assets/university-logo.png",
    details: [
      "Relevant coursework in algorithms and data structures",
      "Graduated with honors",
      "Participated in coding competitions"
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "Redis", "Docker"]
  },
  {
    name: "Frontend", 
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"]
  },
  {
    name: "DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"]
  }
];

export const practices = [
  "Test-Driven Development",
  "Code Reviews",
  "Agile Methodologies",
  "Clean Architecture",
  "Version Control (Git)"
];

export const tools = [
  "VS Code",
  "Jira",
  "Figma",
  "Postman",
  "Docker Desktop"
]; 