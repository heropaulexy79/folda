export interface Review {
  id: string;
  userName: string;
  userImage?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  pricePerNight: number;
  location: string;
  area: "Lekki" | "Ikoyi" | "Victoria Island" | "Ikeja";
  images: string[];
  amenities: string[];
  rating: number;
  reviews: number;
  // New Enhanced Fields
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  reviewsList: Review[];
}
