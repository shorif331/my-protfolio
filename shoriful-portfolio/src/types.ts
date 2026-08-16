export interface Project {
  id: string;
  title: string;
  description: string;
  details: string;
  category: 'web' | 'electrical' | 'hybrid' | 'mobile';
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  downloadUrl?: string; // e.g. custom reports, SLD diagrams, or resumes
  keyFeatures: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  companyOrType: string;
  period: string;
  description: string;
  achievements: string[];
  skillsGained: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
  deliverables: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100 percentage
  category: 'electrical' | 'web' | 'ai';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  session?: string;
  cgpa?: string;
  status: string;
  training?: string;
  futureGoals?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
}
