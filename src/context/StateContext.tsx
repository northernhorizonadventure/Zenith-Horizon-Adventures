import React, { createContext, useContext, useState, useEffect } from 'react';
import { Tour, Vehicle, BlogPost, Testimonial, FAQItem, Booking, Review, CurrencyCode, LanguageCode, WeatherData } from '../types';
import { SEED_TOURS, DESTINATIONS } from '../data/tours';
import { SEED_VEHICLES } from '../data/vehicles';
import { SEED_BLOGS } from '../data/blogs';

// Currency conversions based on standard exchange rates
export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.78 },
  PKR: { symbol: '₨', rate: 278 }
};

// Seed FAQs
const SEED_FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'Do I need a visa to visit Northern Pakistan?',
    answer: 'Yes, most international travelers require a visa. Pakistan offers a convenient online e-Visa and Visa on Arrival for tourists from over 175 countries. Zenith Horizon provides full invitation letter (LOI) assistance for all our booked package travelers.',
    category: 'booking'
  },
  {
    id: 'f2',
    question: 'What is the best season to visit Hunza and Skardu?',
    answer: 'Each season is gorgeous. Spring (April-May) brings blossom cherry and apricot orchards. Summer (June-August) is perfect for high-altitude trekking and road safaris. Autumn (Oct-Nov) brings fiery golden trees and clear skies. Winter (Dec-Feb) offers frozen lakes and ski adventures.',
    category: 'general'
  },
  {
    id: 'f3',
    question: 'How difficult are the trekking expeditions?',
    answer: 'We categorize our tours into Easy (minimal walking), Moderate (day hikes up to 3-4 hours, standard fitness), Challenging (multi-day treks up to 5-7 hours/day at elevations above 3,500m), and Extreme (such as K2 Base Camp, which requires high stamina and technical altitude walking).',
    category: 'trekking'
  },
  {
    id: 'f4',
    question: 'Is it safe to drive/rental a car in Gilgit-Baltistan?',
    answer: 'Due to narrow mountain roads, landsliding, and sharp drops, we strongly advise against self-driving for uninitiated drivers. Therefore, all our car rentals (except the Suzuki Jimny for local trail exploration) come with highly experienced local mountain drivers and fuel included in the price.',
    category: 'logistics'
  },
  {
    id: 'f5',
    question: 'What is your booking cancellation policy?',
    answer: 'Cancel up to 30 days before departure for a full 100% refund. Cancellations made between 15-29 days receive a 50% refund. Cancellations made under 14 days are non-refundable but can be credited as a voucher for any future departure calendar in the next 12 months.',
    category: 'booking'
  }
];

// Seed Testimonials
const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: 't_test1',
    name: 'Sarah Mitchell',
    location: 'London, United Kingdom',
    rating: 5,
    text: 'The Karakoram Silk Road Odyssey was the trip of a lifetime. The landscape is monumental, but the service from Zenith Horizon made it luxury. The stays at Serena lodges were perfect, and our driver was a true master of the mountains. Highly recommended!',
    tourName: 'Karakoram Luxury Silk Road Odyssey',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    date: '2026-05-24'
  },
  {
    id: 't_test2',
    name: 'David Ahn',
    location: 'Seoul, South Korea',
    rating: 5,
    text: 'Trekking to Nanga Parbat Base Camp was intense, but our guides made us feel completely safe. They monitored our oxygen levels, prepared delicious hot meals, and the campsite setup at Fairy Meadows was magical. Standing below that mountain is something I will never forget.',
    tourName: 'Fairy Meadows & Nanga Parbat Base Camp Trek',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    date: '2026-06-12'
  },
  {
    id: 't_test3',
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    rating: 5,
    text: 'We rented the Toyota Land Cruiser Prado for a custom family trip to Shigar and Deosai. The driver, Kamran, was amazing - incredibly polite, knew the best local trout spots, and drove with absolute safety. It is worth every single dollar.',
    tourName: 'Toyota Land Cruiser Prado (TZ/TX) Rental',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    date: '2026-07-01'
  }
];

// Weather for different locations (Simulated)
export const WEATHER_SIMULATIONS: Record<string, WeatherData> = {
  'hunza': { temp: 24, condition: 'Sunny & Clear', humidity: 42, windSpeed: 12 },
  'skardu': { temp: 26, condition: 'Mild Wind', humidity: 35, windSpeed: 18 },
  'fairy-meadows': { temp: 16, condition: 'Alpine Breeze', humidity: 50, windSpeed: 8 },
  'deosai': { temp: 11, condition: 'Cold & Sunny', humidity: 28, windSpeed: 25 },
  'astore': { temp: 20, condition: 'Partly Cloudy', humidity: 45, windSpeed: 10 },
  'naran': { temp: 18, condition: 'Passing Showers', humidity: 65, windSpeed: 14 },
  'neelum': { temp: 22, condition: 'Clear', humidity: 55, windSpeed: 6 },
  'swat': { temp: 27, condition: 'Sunny', humidity: 40, windSpeed: 9 },
  'chitral': { temp: 29, condition: 'Clear Skies', humidity: 30, windSpeed: 11 }
};

interface User {
  email: string;
  fullName: string;
  role: 'user' | 'admin';
}

interface StateContextType {
  currentPage: string;
  currentSlug: string | null;
  setCurrentPage: (page: string, slug?: string | null) => void;
  
  tours: Tour[];
  setTours: React.Dispatch<React.SetStateAction<Tour[]>>;
  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  faqs: FAQItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'>) => Booking;
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  
  wishlist: string[]; // Tour IDs
  toggleWishlist: (tourId: string) => void;
  compareTours: string[]; // Tour IDs (max 3)
  toggleCompare: (tourId: string) => void;
  
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  
  user: User | null;
  login: (email: string, fullName: string, isAdmin?: boolean) => void;
  logout: () => void;
  signup: (email: string, fullName: string, isAdmin?: boolean) => void;
  
  subscribers: string[];
  subscribeNewsletter: (email: string) => boolean;

  searchQuery: {
    destination: string;
    type: string;
    season: string;
  };
  setSearchQuery: React.Dispatch<React.SetStateAction<{ destination: string; type: string; season: string }>>;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation Routing States
  const [currentPage, setCurrentPageState] = useState<string>('home');
  const [currentSlug, setCurrentSlugState] = useState<string | null>(null);

  const setCurrentPage = (page: string, slug: string | null = null) => {
    setCurrentPageState(page);
    setCurrentSlugState(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hydrate states with LocalStorage and fallback on seeds
  const [tours, setTours] = useState<Tour[]>(() => {
    const saved = localStorage.getItem('zh_tours');
    return saved ? JSON.parse(saved) : SEED_TOURS;
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('zh_vehicles');
    return saved ? JSON.parse(saved) : SEED_VEHICLES;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('zh_blogs');
    return saved ? JSON.parse(saved) : SEED_BLOGS;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('zh_faqs');
    return saved ? JSON.parse(saved) : SEED_FAQS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('zh_testimonials');
    return saved ? JSON.parse(saved) : SEED_TESTIMONIALS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('zh_bookings');
    if (saved) return JSON.parse(saved);
    
    // Seed initial demo booking
    const demoBooking: Booking = {
      id: 'bk_demo_1',
      bookingCode: 'ZH-EXP-9241',
      type: 'tour',
      itemId: 't1',
      itemName: 'The Karakoram Luxury Silk Road Odyssey',
      bookingDate: '2026-07-10',
      startDate: '2026-08-10',
      travelerInfo: {
        fullName: 'Jane Doe',
        email: 'jane.doe@example.com',
        phone: '+44 7911 123456',
        nationality: 'British',
        guestsCount: 2
      },
      paymentInfo: {
        cardBrand: 'Visa',
        last4: '4242',
        amountPaid: 2900, // 1450 * 2
        status: 'paid'
      },
      status: 'confirmed',
      createdAt: '2026-07-10T12:00:00Z'
    };
    return [demoBooking];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('zh_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareTours, setCompareTours] = useState<string[]>([]);

  // Currency & Language
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('zh_currency');
    return (saved as CurrencyCode) || 'USD';
  });

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem('zh_currency', code);
  };

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('zh_language');
    return (saved as LanguageCode) || 'en';
  });

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    localStorage.setItem('zh_language', code);
  };

  // User Authentication State
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('zh_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Subscribers State
  const [subscribers, setSubscribers] = useState<string[]>(() => {
    const saved = localStorage.getItem('zh_subscribers');
    return saved ? JSON.parse(saved) : ['explorer1@gmail.com'];
  });

  // Global Home Page Search Query State
  const [searchQuery, setSearchQuery] = useState({
    destination: '',
    type: '',
    season: ''
  });

  // Write changes back to localStorage to persist admin CMS data edits!
  useEffect(() => {
    localStorage.setItem('zh_tours', JSON.stringify(tours));
  }, [tours]);

  useEffect(() => {
    localStorage.setItem('zh_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('zh_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('zh_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('zh_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('zh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('zh_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Actions
  const toggleWishlist = (tourId: string) => {
    setWishlist(prev => 
      prev.includes(tourId) ? prev.filter(id => id !== tourId) : [...prev, tourId]
    );
  };

  const toggleCompare = (tourId: string) => {
    setCompareTours(prev => {
      if (prev.includes(tourId)) {
        return prev.filter(id => id !== tourId);
      }
      if (prev.length >= 3) {
        return prev; // Max 3
      }
      return [...prev, tourId];
    });
  };

  const addBooking = (newBookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'>) => {
    const code = 'ZH-' + Math.floor(1000 + Math.random() * 9000);
    const id = 'bk_' + Date.now();
    const fullBooking: Booking = {
      ...newBookingData,
      id,
      bookingCode: code,
      createdAt: new Date().toISOString()
    };
    
    setBookings(prev => [fullBooking, ...prev]);

    // If booking is for a tour, deduct spots
    if (newBookingData.type === 'tour') {
      const guests = newBookingData.travelerInfo.guestsCount || 1;
      setTours(prevTours => 
        prevTours.map(t => {
          if (t.id === newBookingData.itemId) {
            return {
              ...t,
              availableSpots: Math.max(0, t.availableSpots - guests)
            };
          }
          return t;
        })
      );
    }

    return fullBooking;
  };

  const login = (email: string, fullName: string, isAdmin: boolean = false) => {
    const userObj: User = {
      email,
      fullName,
      role: isAdmin || email.toLowerCase().includes('admin') ? 'admin' : 'user'
    };
    setUser(userObj);
    localStorage.setItem('zh_user', JSON.stringify(userObj));
  };

  const signup = (email: string, fullName: string, isAdmin: boolean = false) => {
    login(email, fullName, isAdmin);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zh_user');
    setCurrentPage('home');
  };

  const subscribeNewsletter = (email: string) => {
    if (!subscribers.includes(email)) {
      setSubscribers(prev => {
        const next = [...prev, email];
        localStorage.setItem('zh_subscribers', JSON.stringify(next));
        return next;
      });
      return true;
    }
    return false;
  };

  return (
    <StateContext.Provider
      value={{
        currentPage,
        currentSlug,
        setCurrentPage,
        tours,
        setTours,
        vehicles,
        setVehicles,
        blogs,
        setBlogs,
        faqs,
        setFaqs,
        testimonials,
        setTestimonials,
        bookings,
        setBookings,
        addBooking,
        wishlist,
        toggleWishlist,
        compareTours,
        toggleCompare,
        currency,
        setCurrency,
        language,
        setLanguage,
        user,
        login,
        logout,
        signup,
        subscribers,
        subscribeNewsletter,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
};
