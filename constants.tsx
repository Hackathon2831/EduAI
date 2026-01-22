
import { Mentor, VideoContent } from './types';

export const MOCK_MENTORS: Mentor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    role: 'Senior Data Scientist',
    company: 'Google',
    bio: 'Passionate about AI ethics and mentoring women in STEM. 10+ years of experience in machine learning.',
    expertise: ['Machine Learning', 'AI Ethics', 'Python', 'Career Transition'],
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/sarah/300/300',
    availability: 'Tuesday, Thursday'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Financial Analyst',
    company: 'Goldman Sachs',
    bio: 'Helping students navigate the competitive world of investment banking and corporate finance.',
    expertise: ['Investment Banking', 'Financial Modeling', 'Excel', 'Interview Prep'],
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/marcus/300/300',
    availability: 'Monday, Wednesday'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Creative Director',
    company: 'Adobe',
    bio: 'Visual storyteller focused on UI/UX design and brand identity for startups.',
    expertise: ['UI/UX Design', 'Branding', 'Portfolio Review', 'Figma'],
    rating: 5.0,
    imageUrl: 'https://picsum.photos/seed/elena/300/300',
    availability: 'Friday afternoons'
  }
];

export const MOCK_VIDEOS: VideoContent[] = [
  {
    id: 'v1',
    title: 'Landing your first FAANG Internship',
    description: 'A deep dive into the preparation strategy for top tech companies.',
    category: 'Career',
    thumbnail: 'https://picsum.photos/seed/vid1/400/225',
    duration: '15:20',
    mentorName: 'Kevin Wu'
  },
  {
    id: 'v2',
    title: 'Mastering the GRE in 3 Months',
    description: 'Step-by-step guide to scoring high on the GRE for Higher Studies.',
    category: 'Academic',
    thumbnail: 'https://picsum.photos/seed/vid2/400/225',
    duration: '12:45',
    mentorName: 'Dr. Sarah Chen'
  },
  {
    id: 'v3',
    title: 'Building a Portfolio that Pops',
    description: 'Visual designers share tips on making your work stand out.',
    category: 'Skills',
    thumbnail: 'https://picsum.photos/seed/vid3/400/225',
    duration: '08:12',
    mentorName: 'Elena Rodriguez'
  }
];

export const CATEGORIES = [
  'All',
  'Software Engineering',
  'Data Science',
  'Design',
  'Finance',
  'Marketing',
  'Entrepreneurship'
];
