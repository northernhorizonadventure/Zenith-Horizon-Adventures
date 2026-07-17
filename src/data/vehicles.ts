import { Vehicle } from '../types';

export const SEED_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Land Cruiser Prado (TZ/TX)',
    type: 'suv',
    seats: 7,
    transmission: 'automatic',
    fuelType: 'diesel',
    pricePerDayUSD: 140,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    features: [
      'Dual Zone Climate Control Aircon',
      'High ground clearance (9.5 inches) for mountain terrain',
      'Dual-tank range capacity (150 liters)',
      'Experienced local mountain driver included',
      'Roof luggage rack with waterproof tarp',
      '4WD Low & High range locking differential'
    ],
    specs: {
      engine: '3.0L Turbo Diesel D-4D',
      drivetrain: 'Full-Time 4WD with Active Traction Control',
      clearance: '220 mm'
    },
    available: true
  },
  {
    id: 'v2',
    name: 'Toyota Land Cruiser V8 (ZX Luxury)',
    type: 'luxury',
    seats: 7,
    transmission: 'automatic',
    fuelType: 'petrol',
    pricePerDayUSD: 240,
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80',
    features: [
      'Premium leather electric heated and cooled seats',
      'Premium JBL Surround Sound System',
      'Active Height Control adaptive suspension',
      'Experienced luxury chauffeur included',
      'Sunroof & integrated cooler box for drinks',
      'Top-tier safety airbags and crash protection'
    ],
    specs: {
      engine: '4.6L Twin-Turbo V8',
      drivetrain: 'Full-Time 4WD with Multi-Terrain Select',
      clearance: '230 mm'
    },
    available: true
  },
  {
    id: 'v3',
    name: 'Toyota Grand Cabin (Super Long Wheelbase)',
    type: 'van',
    seats: 14,
    transmission: 'automatic',
    fuelType: 'diesel',
    pricePerDayUSD: 110,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    features: [
      'Extra spacious headroom and legroom for large groups',
      'Triple-blower high performance air conditioning',
      'Ample luggage capacity (rear compartment)',
      'Experienced commercial driver included',
      'High-definition multimedia screen for road movies',
      'USB fast-charging ports for all 14 travelers'
    ],
    specs: {
      engine: '2.8L D-4D Turbo Diesel',
      drivetrain: 'Rear-Wheel Drive with Traction Control',
      clearance: '185 mm'
    },
    available: true
  },
  {
    id: 'v4',
    name: 'Suzuki Jimny (Sierra Compact 4x4)',
    type: '4x4',
    seats: 4,
    transmission: 'manual',
    fuelType: 'petrol',
    pricePerDayUSD: 70,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80',
    features: [
      'Compact size - extremely easy to maneuver on narrow paths',
      'Unmatched lightweight climbing capability',
      'High/Low manual transfer gear case',
      'Self-drive option available for experienced drivers',
      'Foldable rear seats for extra camping gear luggage',
      'High-strength roof-rack bars pre-installed'
    ],
    specs: {
      engine: '1.5L VVT Petrol',
      drivetrain: 'Part-Time 4WD (ALLGRIP PRO)',
      clearance: '210 mm'
    },
    available: true
  },
  {
    id: 'v5',
    name: 'Toyota Corolla Altis (Executive Grand)',
    type: 'sedan',
    seats: 5,
    transmission: 'automatic',
    fuelType: 'hybrid',
    pricePerDayUSD: 60,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    features: [
      'Superior luxury sedan comfort for highway cruising',
      'Excellent hybrid fuel economy (22 km/liter)',
      'Spacious luggage trunk (470 Liters)',
      'Smooth suspension for long-distance road trips',
      'Chauffeur included with local knowledge of eateries',
      'Bluetooth pairing and cruise control'
    ],
    specs: {
      engine: '1.8L Hybrid Synergy Drive',
      drivetrain: 'Front-Wheel Drive',
      clearance: '150 mm'
    },
    available: true
  }
];
