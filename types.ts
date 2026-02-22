import { LucideIcon } from 'lucide-react';

export interface Community {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}