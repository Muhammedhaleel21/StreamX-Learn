export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  rating: number;
  reviews: number;
  students: number;
  duration: string;
  lessons: number;
  price: number;
  originalPrice: number;
  image: string;
  badge?: "Bestseller" | "New" | "Hot";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  course: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface DashboardCourse {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  image: string;
  lastAccessed: string;
  totalLessons: number;
  completedLessons: number;
}

export interface Certificate {
  id: string;
  title: string;
  issueDate: string;
  instructor: string;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}
