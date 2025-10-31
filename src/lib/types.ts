export interface Attraction {
  id: number;
  slug: string;
  title_fa: string;
  category: string;
  summary_fa: string;
  content_fa: string;
  images: string[];
  location: {
    lat: number;
    lng: number;
  };
}

export interface Tour {
  id: number;
  slug: string;
  title_fa: string;
  duration_fa: string;
  price_fa: string;
  summary_fa: string;
  itinerary: {
    day: number;
    description: string;
  }[];
}

export interface Post {
  id: number;
  slug: string;
  title_fa: string;
  excerpt_fa: string;
  date: string;
  author: string;
  tags: string[];
  content_fa: string;
}
