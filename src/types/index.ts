export interface Service {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  duration: string;
  price: string;
  icon: React.ComponentType<{ className?: string }>;
  popular?: boolean;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}
