export interface Tour {
  id: string;
  title: string;
  slug: string;
  destinationId: string;
  destinationName: string;
  durationDays: number;
  priceUSD: number;
  adventureType: 'cultural' | 'trekking' | 'sightseeing' | 'jeep-safari' | 'expedition';
  difficulty: 'easy' | 'moderate' | 'challenging' | 'extreme';
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  featured: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: { day: number; title: string; description: string; activity?: string }[];
  maxGroupSize: number;
  availableSpots: number;
  nextDepartures: string[];
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'suv' | 'sedan' | 'van' | 'luxury' | '4x4';
  seats: number;
  transmission: 'automatic' | 'manual';
  fuelType: 'diesel' | 'petrol' | 'hybrid';
  pricePerDayUSD: number;
  image: string;
  features: string[];
  specs: {
    engine: string;
    drivetrain: string;
    clearance: string;
  };
  available: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  tags: string[];
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  tourName: string;
  avatar: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'trekking' | 'logistics' | 'general';
}

export interface Booking {
  id: string;
  bookingCode: string;
  type: 'tour' | 'car';
  itemId: string; // tourId or vehicleId
  itemName: string;
  bookingDate: string;
  startDate: string;
  endDate?: string; // for car rentals
  travelerInfo: {
    fullName: string;
    email: string;
    phone: string;
    nationality: string;
    specialRequirements?: string;
    guestsCount?: number;
  };
  paymentInfo: {
    cardBrand: string;
    last4: string;
    amountPaid: number;
    status: 'paid' | 'pending' | 'failed';
  };
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  itemId: string; // tourId or general
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export type CurrencyCode = 'USD' | 'EUR' | 'PKR' | 'GBP';
export type LanguageCode = 'en' | 'ur' | 'zh';

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}
