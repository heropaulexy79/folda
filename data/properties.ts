import { Property } from "../types/property";

export const properties: Property[] = [
  {
    id: "lekki-azure",
    title: "The Azure Studio",
    description: "A sleek, modern studio apartment located in the heart of Lekki Phase 1. Perfect for business travelers and couples seeking a minimalist yet luxury experience.",
    pricePerNight: 85000,
    location: "Lekki Phase 1",
    area: "Lekki",
    images: ["/images/lekki.png"],
    amenities: ["Free WiFi", "24/7 Power", "Smart TV", "Swimming Pool", "Gym", "Security"],
    rating: 4.8,
    reviews: 24,
    sqft: 650,
    bedrooms: 1,
    bathrooms: 1,
    features: ["Smart Home Lock", "Coffee Bar", "Walk-in Shower", "Work-friendly Space"],
    reviewsList: [
      { id: "r1", userName: "Tunde O.", rating: 5, comment: "Incredible stay! The internet speed was perfect for my remote meetings.", date: "2 weeks ago" },
      { id: "r2", userName: "Sarah J.", rating: 4, comment: "Very clean and modern. Great location in Lekki.", date: "1 month ago" }
    ]
  },
  {
    id: "ikoyi-penthouse",
    title: "The Penthouse Suite",
    description: "Experience unparalleled luxury in this 3-bedroom penthouse with stunning views of the Lagos lagoon and skyline. Features premium finishes and world-class amenities.",
    pricePerNight: 250000,
    location: "Old Ikoyi",
    area: "Ikoyi",
    images: ["/images/ikoyi.png"],
    amenities: ["Private Lift", "Lagoon View", "Chef Service", "Home Theater", "24/7 Security", "Automated Lighting"],
    rating: 5.0,
    reviews: 12,
    sqft: 2800,
    bedrooms: 3,
    bathrooms: 3.5,
    features: ["Private Lagoon Deck", "Wine Cellar", "Master Suite with Tub", "Automated Curtains"],
    reviewsList: [
      { id: "r3", userName: "Chief Emeka", rating: 5, comment: "The best view in Lagos. Period. The chef was excellent.", date: "3 days ago" },
      { id: "r4", userName: "David L.", rating: 5, comment: "Ultimate luxury. Highly recommend for high-profile stays.", date: "1 month ago" }
    ]
  },
  {
    id: "vi-zen",
    title: "The Zen Retreat",
    description: "A serene 1-bedroom oasis in Victoria Island. Designed for tranquility with natural materials, indoor greenery, and a peaceful atmosphere amidst the city bustle.",
    pricePerNight: 120000,
    location: "Victoria Island",
    area: "Victoria Island",
    images: ["/images/vi.png"],
    amenities: ["Spa-style Bathroom", "Garden View", "Fiber Internet", "Balcony", "24/7 Power", "Coffee Station"],
    rating: 4.9,
    reviews: 18,
    sqft: 950,
    bedrooms: 1,
    bathrooms: 1,
    features: ["Rainfall Shower", "Yoga Mat Included", "Organic Tea Bar", "Soundproof Windows"],
    reviewsList: [
      { id: "r5", userName: "Aisha M.", rating: 5, comment: "I've never felt so peaceful in VI. The garden view is lovely.", date: "1 week ago" },
      { id: "r6", userName: "Babatunde", rating: 4, comment: "Very stylish and zen. Perfect for a staycation.", date: "2 months ago" }
    ]
  },
  {
    id: "ikeja-garden",
    title: "Lush Garden Residency",
    description: "Spacious and elegant 2-bedroom apartment in Ikeja GRA. Offers a private garden space and premium interiors, providing a quiet escape in the mainland's most prestigious area.",
    pricePerNight: 95000,
    location: "Ikeja GRA",
    area: "Ikeja",
    images: ["/images/ikeja.png"],
    amenities: ["Private Garden", "Covered Parking", "In-unit Laundry", "Smart Security", "Breakfast Included", "WiFi"],
    rating: 4.7,
    reviews: 31,
    sqft: 1400,
    bedrooms: 2,
    bathrooms: 2,
    features: ["Private BBQ Area", "Gated Compound", "Luxury Bedding", "Executive Lounge Access"],
    reviewsList: [
      { id: "r7", userName: "Oluwaseun", rating: 5, comment: "The garden is perfect for morning coffee. Very secure area.", date: "4 days ago" },
      { id: "r8", userName: "Grace P.", rating: 4, comment: "Great for families. My kids loved the space.", date: "3 weeks ago" }
    ]
  },
];
