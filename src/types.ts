export interface Course {
  id: string;
  name: string;
  category: 'Competitive' | 'Academic' | 'Computer' | 'Language';
  image: string;
  duration: string;
  eligibility: string;
  description: string;
  careerOpportunities: string[];
  originalFee: number;
  discountedFee: number;
  features: string[];
  popular: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  specialization: string;
  bio: string;
  image: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Student' | 'Parent' | 'Alumni';
  course: string;
  rating: number;
  content: string;
  image: string;
  achievement?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Classroom' | 'Computer Lab' | 'Events' | 'Seminars' | 'Workshops';
  image: string;
}

export interface BatchTiming {
  id: string;
  courseName: string;
  mode: 'Offline' | 'Online' | 'Hybrid';
  schedule: string; // e.g., "Mon - Sat"
  timings: {
    morning?: string;
    afternoon?: string;
    evening?: string;
    weekend?: string;
  };
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Admission' | 'Exam' | 'Holiday' | 'Result' | 'Events';
  description: string;
  linkText?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Education Tips' | 'Career Guidance' | 'Technology' | 'Exam Preparation' | 'Language Tips';
  date: string;
  author: string;
  excerpt: string;
  readTime: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Admission' | 'Classes' | 'Fees' | 'General';
}

export interface Ranker {
  id: string;
  name: string;
  achievement: string; // e.g., "AIR 12" or "98.6% in 12th Board"
  course: string;
  year: string;
  image: string;
}
