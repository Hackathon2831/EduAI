
export type UserRole = 'student' | 'mentor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  collegeName?: string;
  nextGoal?: 'Higher Education' | 'Job Opportunity';
  major?: string;
  institution?: string;
  interests?: string[];
  goals?: string[];
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  expertise: string[];
  rating: number;
  imageUrl: string;
  availability: string;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  category: 'Academic' | 'Career' | 'Skills';
  thumbnail: string;
  duration: string;
  mentorName: string;
}

export interface CareerPath {
  title: string;
  description: string;
  milestones: string[];
  skillsRequired: string[];
  salaryRange: string;
}
