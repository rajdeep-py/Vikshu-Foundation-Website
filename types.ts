
export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  impact: string;
  imageUrl: string;
  successStats?: {
    label: string;
    value: string;
  }[];
  compliments?: {
    text: string;
    author: string;
    location: string;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  category: string;
}

export interface WellWisher {
  id: string;
  name: string;
  role: string;
  testimonial: string;
  imageUrl: string;
}
