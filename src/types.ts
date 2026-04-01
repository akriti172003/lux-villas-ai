export interface Villa {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  description: string;
  amenities: string[];
  images: string[];
  mood: string[]; // e.g., "romantic", "family", "party", "peaceful"
}

export interface RecommendationRequest {
  budget?: number;
  mood?: string;
  location?: string;
  guests?: number;
}
