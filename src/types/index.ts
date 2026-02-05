
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Faculty = 
  | 'Arts & Humanities'
  | 'Science'
  | 'IT & Computing'
  | 'Business & Management'
  | 'Engineering'
  | 'Medicine & Health'
  | 'Law'
  | 'Agriculture'
  | 'Education'
  | 'Commerce';

export interface RoadmapStep {
  title: string;
  items: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
}

export interface FeaturedImage {
  description: string;
  alt: string;
  caption: string;
  title: string;
}

export interface SalaryData {
  local: string;
  foreign: string;
}

export interface Role {
  id: string;
  title: string;
  faculty: Faculty;
  icon: string;
  difficulty: Difficulty;
  timeframe: string;
  description: string;
  introduction: string;
  conclusion: string;
  skills: {
    foundation: string[];
    core: string[];
  };
  tools: string[];
  practice: string[];
  certifications: {
    free: { name: string; url: string }[];
    paid: { name: string; url: string }[];
  };
  projects: string[];
  jobSkills: string[];
  milestones: string[];
  roadmap: RoadmapStep[];
  tips: string[];
  mistakes: string[];
  faqs: FAQ[];
  seo: SEOData;
  featuredImage: FeaturedImage;
  salary: SalaryData;
}
