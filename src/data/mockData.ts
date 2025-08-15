import { Project, ExperienceItem, EducationItem, SkillCategory } from './types';

export const projects: Project[] = [
  {
    title: "Postful",
    description: "Built a mobile application that optimizes the social media content strategies of small businesses. We created a Model Context Protocol (MCP) server to effectively generate prompts by taking in information from instagram and tiktok APIs",
    imageUrl: "/assets/project1.jpg",
    githubUrl: "https://github.com/shubhrangshu/project-one",
    demoUrl: "https://project-one-demo.com"
  },
  {
    title: "BlueVect",
    description: "An application to determine the most sustainable paths for shipping vessels by taking NOAA wind and current data into account. We used physics force simulations and an A* algorithm to determine the best routes.",
    imageUrl: "/assets/project1.jpg",
    githubUrl: "https://github.com/shubhrangshu/project-one",
    demoUrl: "https://project-one-demo.com"
  },
  {
    title: "Autocheck", 
    description: "An automated fake news detection application that uses machine learning and natural language processing to give a fake news threat score to a given article. The model was created by fine-tuning Google's BERT model on a Fake News dataset and bundling it into a FastAPI web application.",
    imageUrl: "/assets/project2.jpg",
    githubUrl: "https://github.com/shubhrangshu/project-two",
    demoUrl: "https://project-two-demo.com"
  },
  {
    title: "EldCare", 
    description: "I Architected a novel machine learning framework for markerless fall detection in a team of 3 students.",
    imageUrl: "/assets/project3.jpg",
    githubUrl: "",
    demoUrl: "https://eldcare-demo.com"
  },
  {
    title: "chatbot for UVA career guidance", 
    description: "I led a team of 5 students to create an end-to-end RAG pipeline implemented through a UVA chatbot. Implemented evaluation metrics on common student questions to refine the dataset and improve algorithms.",
    imageUrl: "/assets/project3.jpg",
    githubUrl: "",
    demoUrl: "https://eldcare-demo.com"
  },
  {
    title: "RedisLite", 
    description: "I built a redis-like key-value store in C++ with a focus on performance and concurrency. The project involved implementing data structures, memory management, and multi-threading to handle concurrent requests efficiently.",
    imageUrl: "/assets/project3.jpg",
    githubUrl: "",
    demoUrl: "https://eldcare-demo.com"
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
    institution: "University of Virginia",
    degree: "Bachelor of Computer Science",
    logoUrl: "/assets/university-logo.png",
    details: [
      "Relevant coursework in algorithms, data structures, and artificial intelligence",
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