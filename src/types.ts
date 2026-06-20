export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  iconName: string; // Refers to Lucide Icon name
  bgColor: string; // Pastely background
  accentColor: string; // Deep highlight
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  priceRange: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
  rating: number;
  highlight: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
