import { Tour } from '../types';

export const DESTINATIONS = [
  {
    id: 'hunza',
    name: 'Hunza Valley',
    description: 'The legendary Valley of Eternal Youth, surrounded by soaring peaks like Rakaposhi, Ladyfinger, and Ultar Sar. Rich in heritage, apricot blossoms, and majestic forts.',
    image: 'https://images.unsplash.com/photo-1627483262769-04d0a1401487?auto=format&fit=crop&w=1200&q=80', // Royalty free landscape placeholder
    highlights: ['Baltit Fort', 'Attabad Lake', 'Passu Cones', 'Khunjerab Pass (China Border)']
  },
  {
    id: 'skardu',
    name: 'Skardu & Baltistan',
    description: 'The gateway to the mighty Karakoram range and some of the world\'s highest peaks. Home to cold deserts, emerald lakes, and ancient Tibetan culture.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Shangrila Resort', 'Katpana Cold Desert', 'Shigar Fort', 'Satpara Lake']
  },
  {
    id: 'fairy-meadows',
    name: 'Fairy Meadows',
    description: 'An alpine meadow situated right at the foot of Nanga Parbat, the "Killer Mountain". Offers one of the most spectacular, jaw-dropping campsite views in the world.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Nanga Parbat Base Camp Trek', 'Alpine Camping', 'Raikot Bridge Jeep Track', 'Reflection Lake']
  },
  {
    id: 'deosai',
    name: 'Deosai National Park',
    description: 'The "Land of Giants", one of the highest plateaus in the world at 4,114 meters. A sea of wildflowers in summer and home to the rare Himalayan Brown Bear.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Sheosar Lake', 'Brown Bear Sanctuary', 'Bara Pani river crossing', 'Stunning night stargazing']
  },
  {
    id: 'astore',
    name: 'Astore Valley',
    description: 'A hidden jewel of the Gilgit-Baltistan region, presenting lush green fields, high-altitude lakes, and beautiful alpine meadows of Rama Meadows.',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Rama Meadows', 'Rama Lake', 'Chilim Valley', 'Minimarg and Rainbow Lake']
  },
  {
    id: 'naran',
    name: 'Naran & Kaghan',
    description: 'Famous for its winding Kunhar River, lush emerald pines, and the mythical Saif-ul-Mulook Lake, reflecting towering snowy summits.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Saif-ul-Mulook Lake', 'Babusar Top (13,700 ft)', 'Lulusar Lake', 'Ansoo Lake Trek']
  },
  {
    id: 'neelum',
    name: 'Neelum Valley',
    description: 'A 144km-long bow-shaped thick forested valley in Azad Kashmir, characterized by dramatic rivers, roaring waterfalls, and serene mountain villages.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Ratti Gali Lake', 'Arang Kel village', 'Kutton Waterfall', 'Taobat border settlement']
  },
  {
    id: 'swat',
    name: 'Swat Valley',
    description: 'Often dubbed the "Switzerland of the East", Swat features historical Buddhist ruins, thick alpine forests, dynamic snow resorts, and pristine glacial lakes.',
    image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Malam Jabba Ski Resort', 'Kalam Valley', 'Mahodand Lake', 'Ushu Forest']
  },
  {
    id: 'chitral',
    name: 'Chitral & Kalash',
    description: 'A land of rich ancient heritage and mystical culture. The home of the Kalash people, who preserve a unique Greek-descendant pagan lifestyle in the Hindu Kush.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Kalash Valleys (Bumburet)', 'Chitral Fort', 'Shandur Pass (Highest Polo Ground)', 'Tirich Mir viewpoints']
  }
];

export const SEED_TOURS: Tour[] = [
  {
    id: 't1',
    title: 'The Karakoram Luxury Silk Road Odyssey',
    slug: 'karakoram-silk-road-odyssey',
    destinationId: 'hunza',
    destinationName: 'Hunza Valley',
    durationDays: 8,
    priceUSD: 1450,
    adventureType: 'cultural',
    difficulty: 'easy',
    season: 'spring',
    featured: true,
    rating: 4.9,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1627483262769-04d0a1401487?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Immerse yourself in the ultimate boutique adventure through the Karakoram Mountains along the ancient Silk Road. Travel in private premium 4x4 Land Cruisers, stay in luxury heritage forts, experience private Sufi musical dinners, and witness the towering Passu Cones up close. Perfect for discerning travelers seeking extreme mountain beauty paired with high comfort.',
    highlights: [
      'Private 4x4 luxury transport with experienced local mountain driver',
      'Stay at the premium Serena Altit Fort Lodge and Luxus Hunza',
      'Boating excursion on the turquoise, glowing waters of Attabad Lake',
      'Scenic excursion to Khunjerab Pass - the world\'s highest paved border (15,400 ft)',
      'Traditional organic dining at Baltit Fort Cafe'
    ],
    included: [
      'Premium accommodation (Double/Twin sharing basis)',
      'All meals (Breakfast, lunch, dinner) incorporating organic local delicacies',
      'Private 4x4 Prado/Land Cruiser transport with fuel and toll expenses',
      'Experienced English-speaking certified mountain guide',
      'Attabad Lake boating tickets and fort entrance permits',
      'Traditional welcome dinner and musical evening'
    ],
    excluded: [
      'International flight tickets and visa fees',
      'Personal insurance and emergency rescue evacuation fees',
      'Beverages, laundry, and items of a personal nature',
      'Tips for drivers, guides, and porters'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Gilgit & Scenic Drive to Hunza',
        description: 'Arrive at Gilgit Airport. Meet your luxury concierge team and begin the beautiful journey on the Karakoram Highway along the Hunza River. Stop at the spectacular Rakaposhi Viewpoint for fresh mountain tea and enjoy checking into the magnificent Luxus Hunza Resort.',
        activity: 'Aviation arrival & Scenic highway drive'
      },
      {
        day: 2,
        title: 'Ancient Forts & Cultural Heritage',
        description: 'Visit the 1,100-year-old Altit Fort and the 700-year-old Baltit Fort. Wander the beautifully restored cobblestone streets of Karimabad. In the evening, enjoy a private rooftop dinner overlooking the Hunza Valley as sunset paints the peaks in golden hues.',
        activity: 'Heritage walk and historical touring'
      },
      {
        day: 3,
        title: 'The Turquoise Attabad Lake & Passu Cones',
        description: 'Drive through majestic rock-carved tunnels to the sparkling turquoise Attabad Lake. Take a private motorboat cruise. Proceed to Gulmit and Passu to admire the dramatic Passu Cones, and attempt crossing the thrilling Hussaini Suspension Bridge if you dare.',
        activity: 'Boating, suspension bridge walk, photography'
      },
      {
        day: 4,
        title: 'Expedition to Khunjerab Pass (Pakistan-China Border)',
        description: 'Depart early for the Khunjerab National Park. Ascend to 4,693m (15,397 ft) to the highest paved international border cross in the world. Look out for wild ibexes and golden marmots in the meadows, and return to Passu for a cozy luxury log cabin overnight.',
        activity: 'High-altitude border expedition'
      },
      {
        day: 5,
        title: 'Hike to Passu Glacier & Borith Lake',
        description: 'Embark on a gentle morning trek to the white glacier of Passu. Relax at Borith Lake, a serene saltwater lake frequented by migratory birds. Sip on local apricot kernel tea and listen to local folk tales around a bonfire.',
        activity: 'Glacial hike and lake-side relaxation'
      },
      {
        day: 6,
        title: 'Hopar Valley & Golden Peak View',
        description: 'Cross the river to Hopar Valley in Nagar. Marvel at the active Hopar Glacier and the giant snowy peak of Golden Peak (Spantik). Interact with local organic orchard farmers and sample fresh cherries and apricots straight from the trees.',
        activity: 'Glacier viewpoint & Orchard agricultural tours'
      },
      {
        day: 7,
        title: 'Return to Gilgit & Luxury Farewell Dinner',
        description: 'Travel back to Gilgit. Stop at the collision point of the Eurasian and Indian continental plates. Check into the Gilgit Serena Hotel. Conclude the grand voyage with a spectacular traditional culinary banquet and live local Rubab music.',
        activity: 'Plate-collision sightseeing & Sufi musical dinner'
      },
      {
        day: 8,
        title: 'Departure flights',
        description: 'Transfer to Gilgit Airport for your domestic flight back to Islamabad/Lahore, taking home lifelong memories of the Karakoram giants.',
        activity: 'Airport departure transfer'
      }
    ],
    maxGroupSize: 12,
    availableSpots: 8,
    nextDepartures: ['2026-08-10', '2026-08-24', '2026-09-07']
  },
  {
    id: 't2',
    title: 'Fairy Meadows & Nanga Parbat Base Camp Trek',
    slug: 'fairy-meadows-nanga-parbat-base-camp',
    destinationId: 'fairy-meadows',
    destinationName: 'Fairy Meadows',
    durationDays: 6,
    priceUSD: 850,
    adventureType: 'trekking',
    difficulty: 'moderate',
    season: 'summer',
    featured: true,
    rating: 4.95,
    reviewCount: 52,
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An legendary trek that combines a heart-racing mountain jeep drive with beautiful walks through pine forests, opening into a emerald green alpine pasture right beneath Nanga Parbat (8,126m). Camp under millions of stars, wake up to golden rays striking the giant ice walls, and hike to the active base camp of the world\'s ninth highest mountain.',
    highlights: [
      'Legendary extreme mountain Jeep track over Raikot Bridge',
      'Hike through aromatic alpine pine forests along glacial streams',
      'Uninterrupted face-to-face views of Nanga Parbat\'s giant northern wall',
      'Cozy wooden log-cabin stay with traditional wood stoves',
      'Epic trek to the active mountaineering Nanga Parbat Base Camp'
    ],
    included: [
      'Dedicated mountain Jeeps (4x4) from Raikot Bridge to Tato village',
      'Log cabin accommodation / high-altitude dual-layer tents',
      'All meals on trek prepared by experienced camp chefs',
      'Professional certified wilderness first-responder mountain guides',
      'Porters for carrying group camping gear and 12kg of personal luggage',
      'National park conservation and camping permits'
    ],
    excluded: [
      'Personal trekking gear (boots, poles, sleeping bags - available for rent)',
      'Extra porter services beyond 12kg',
      'Tips, drinks, and snacks purchased at local tuck shops'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Gilgit/Chilas to Raikot Bridge & Jeep to Tato Village',
        description: 'Meet at Gilgit. Drive to Raikot Bridge. Transfer to local open-top rugged Jeeps for the famous, narrow cliff-side track to Tato Village. From Tato, start a steady, 3-hour gradual trek through pine forests to the magical Fairy Meadows.',
        activity: 'Extreme Jeep ride & Forest hike'
      },
      {
        day: 2,
        title: 'Exploration of Fairy Meadows & Reflection Lake',
        description: 'Spend a relaxing day acclimatizing in the meadows. Hike to the Reflection Lake to capture Nanga Parbat mirrored perfectly in the calm alpine waters. Share stories with local shepherds and watch the evening glow illuminate the snow.',
        activity: 'Acclimatization, walking, photography'
      },
      {
        day: 3,
        title: 'Trek to Beyal Camp & Viewpoints',
        description: 'Trek for 2 hours to Beyal Camp, a quieter alpine pasture. Continue to the dramatic Viewpoint 1 to see the Raikot Glacier creaking below and towering avalanches falling off the ridge lines safely in the distance.',
        activity: 'Trekking through high-altitude birch forests'
      },
      {
        day: 4,
        title: 'Summit Expedition to Nanga Parbat Base Camp',
        description: 'The big day! An early morning push over lateral moraines and rocky trails to the active mountaineering Base Camp at 3,967 meters. Stand directly beneath the giant glacial walls, breathe the thin mountain air, and return to Fairy Meadows.',
        activity: 'Challenging high-altitude trek'
      },
      {
        day: 5,
        title: 'Return to Gilgit',
        description: 'Trek down from Fairy Meadows to Tato Village. Reboard the 4x4 Jeeps for the thrilling descent back to the Karakoram Highway. Meet our luxury vans and transfer back to Gilgit Serena Hotel for warm showers and a victory dinner.',
        activity: 'Trek down, Jeep descent, Highway drive'
      },
      {
        day: 6,
        title: 'Farewell',
        description: 'After a hearty organic breakfast, check out of Gilgit as our team transfers you to your departure point.',
        activity: 'Checkout and farewell transfer'
      }
    ],
    maxGroupSize: 15,
    availableSpots: 12,
    nextDepartures: ['2026-07-28', '2026-08-12', '2026-08-26']
  },
  {
    id: 't3',
    title: 'The Great Baltistan Cold Desert & Deosai Explorer',
    slug: 'skardu-deosai-explorer',
    destinationId: 'skardu',
    destinationName: 'Skardu & Baltistan',
    durationDays: 7,
    priceUSD: 1100,
    adventureType: 'jeep-safari',
    difficulty: 'moderate',
    season: 'summer',
    featured: true,
    rating: 4.88,
    reviewCount: 29,
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Explore the fascinating duality of Baltistan: from the arid Katpana Cold Desert with its beautiful wind-blown sand dunes surrounded by snowy mountains, to the lush, flower-carpeted high-altitude plateau of Deosai National Park at 4,100 meters. A safari full of surprises, high mountain lakes, and organic culinary experiences.',
    highlights: [
      'Sunset photography on the sand dunes of Katpana Cold Desert',
      'Excursion to Sheosar Lake, one of the world\'s highest lakes',
      'Touring of the 17th-century Shigar Fort (Aga Khan restored)',
      'Boat ride in the deep blue Satpara Lake',
      'Glimpse of Himalayan Brown Bears and Marmots in Deosai'
    ],
    included: [
      'Air-conditioned 4x4 Prado transport throughout the tour',
      'Hotel stays (Comfortable deluxe category)',
      'Full pension meal plan (Breakfast, Lunch, Dinner)',
      'Services of a dedicated local Balti culture and mountain guide',
      'Deosai National Park wildlife permit fees',
      'Boat rentals and museum entrance tickets'
    ],
    excluded: [
      'Domestic flights (Islamabad to Skardu - subject to weather)',
      'Laundry, phone calls, and individual shopping'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Fly to Skardu & Cold Desert Sunset',
        description: 'Take a spectacular mountain flight from Islamabad to Skardu, flying past Nanga Parbat and K2 (if clear). Check into your boutique hotel and head to the Katpana Cold Desert in the afternoon to witness sand dunes framed by snowy giants under a pink sunset.',
        activity: 'Mountain flight & Desert dunes safari'
      },
      {
        day: 2,
        title: 'Shigar Valley & Ancient Fort Heritage',
        description: 'Drive to Shigar Valley, carved by the roaring Shigar River. Visit the stunning Shigar Fort, beautifully restored into a museum and heritage hotel. Walk through organic village orchards and learn about local Balti wood carving.',
        activity: 'Cultural walk & Fort exploration'
      },
      {
        day: 3,
        title: 'Shangrila Lake & Kachura Lakes',
        description: 'Visit the legendary Shangrila Resort, centered around a heart-shaped deep blue lake surrounded by Chinese-style cottages. Later, hike for 20 minutes to the pristine Upper Kachura Lake for trout-spotting, canoeing, and local orchard dining.',
        activity: 'Boating, walking, and resort tour'
      },
      {
        day: 4,
        title: 'Crossing the Deosai Plateau (Land of Giants)',
        description: 'Ascend to the vast Deosai National Park at 4,114 meters. Drive across the endless flat tableland dotted with colorful alpine wildflowers. Visit Sheosar Lake, reflecting the peak of Nanga Parbat, and search for the rare brown bears near Bara Pani.',
        activity: 'High-altitude 4x4 wildlife safari'
      },
      {
        day: 5,
        title: 'Kharpocho Fort & Skardu Bazaar',
        description: 'Hike up to the historic Kharpocho Fort (King of Forts) perched on a giant rock overlooking Skardu town and the Indus River. Spend the afternoon shopping for authentic gemstone jewelry, handmade carpets, and dried apricots in the local bazaar.',
        activity: 'Hike to fort and shopping excursion'
      },
      {
        day: 6,
        title: 'Excursion to Satpara Lake & Organic Trout Tasting',
        description: 'Drive to the majestic Satpara Lake, which feeds water to Skardu. Admire the stunning blue water, enjoy a fresh, locally caught pan-fried organic trout lunch, and visit the ancient rock-carved Manthal Buddha Relief.',
        activity: 'Lakeside dining & Archaelogical touring'
      },
      {
        day: 7,
        title: 'Departure from Skardu',
        description: 'Transfer to Skardu Airport for your return flight or start the drive back with a treasure trove of photos.',
        activity: 'Airport departure'
      }
    ],
    maxGroupSize: 10,
    availableSpots: 6,
    nextDepartures: ['2026-07-25', '2026-08-08', '2026-08-22']
  },
  {
    id: 't4',
    title: 'K2 Base Camp & Concordia Expedition',
    slug: 'k2-base-camp-concordia-trek',
    destinationId: 'skardu',
    destinationName: 'Skardu & Baltistan',
    durationDays: 18,
    priceUSD: 3900,
    adventureType: 'expedition',
    difficulty: 'extreme',
    season: 'summer',
    featured: false,
    rating: 5.0,
    reviewCount: 14,
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'This is the crown jewel of global trekking. Journey into the heart of the Karakoram along the Baltoro Glacier, leading to Concordia - the "Throne Room of the Mountain Gods" - where four of the world\'s fourteen 8,000m peaks stand within arm\'s reach. Walk to the base of K2 (8,611m), the savage mountain. For extreme adventurers only.',
    highlights: [
      'Walk the length of the monumental Baltoro and Godwin-Austen Glaciers',
      'Camp at Concordia, surrounded by K2, Broad Peak, and Gasherbrums',
      'Stand at K2 Base Camp and touch the memorial of fallen climbers',
      'Cross the challenging Gondogoro La Pass (5,585m) with ropes (optional)',
      'Experience true camaraderie with legendary Balti mountain porters'
    ],
    included: [
      'All government trekking permits, environmental fees, and military briefings',
      'Full expedition style camping (Single tents, dining tents with chairs, kitchen tents)',
      'Three hot nutritious meals a day prepared by high-altitude cooks',
      'Wages, food, insurance, and equipment for porters and kitchen staff',
      'Satellite phone and emergency medical oxygen cylinders',
      'First-aid medical kit and professional mountain guides'
    ],
    excluded: [
      'Sleeping bag and personal mountaineering/trekking gear',
      'Helicopter evacuation insurance (Mandatory for all participants)',
      'Tips for support staff (Standard crew pool shared at end of trek)'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Skardu & Expedition Briefing',
        description: 'Gather in Skardu. Complete government formalities at the tourism department and receive our technical briefing. Check gears, pack duffel bags, and meet the guide and cooking staff.',
        activity: 'Government briefing and gear check'
      },
      {
        day: 2,
        title: 'Drive to Askole (Gateway to the Glaciers)',
        description: 'Board rugged 4x4 Jeeps for a wild, bouncy, 7-hour drive along the roaring Braldu River, crossing suspended wooden bridges, arriving in Askole village (3,000m) to establish our first camp.',
        activity: 'Off-road mountain Jeep safari'
      },
      {
        day: 3,
        title: 'Trek Askole to Jhola',
        description: 'Begin trekking! Walk along the riverbed of the Braldu River. Cross the Dumordo River bridge and arrive at Jhola campsite, framed by the spectacular Bakhor Das peak.',
        activity: 'Trekking on sandy and rocky trails (6 hours)'
      },
      {
        day: 4,
        title: 'Trek Jhola to Paiju',
        description: 'Trek through the river valley, catching the first breathtaking, distant glimpse of the majestic Broad Peak and the massive Baltoro Glacier snout. Camp at Paiju (3,400m) under ancient trees.',
        activity: 'Trekking on valley trails (7 hours)'
      },
      {
        day: 5,
        title: 'Rest & Acclimatization at Paiju',
        description: 'A vital day for rest and acclimatization. Porters prepare flatbread, sing local Balti songs, dance, and divide load weights before stepping onto the glacier tomorrow.',
        activity: 'Rest day, medical checkups, local musical dances'
      },
      {
        day: 6,
        title: 'Step onto the Baltoro Glacier: Paiju to Urdukas',
        description: 'Step onto the massive lateral moraine of the Baltoro Glacier. Traverse rolling ice ridges covered in gravel, arriving at Urdukas campsite (4,000m), situated on a grassy cliff face overlooking the glacier.',
        activity: 'Glacial trekking (7 hours)'
      },
      {
        day: 7,
        title: 'Trek Urdukas to Goro II',
        description: 'Walk on the center of the giant glacier. Witness spectacular rock towers like the Trango Towers and Masherbrum (7,821m). Camp directly on the cold ice moraine at Goro II (4,300m).',
        activity: 'Ice-moraine trekking (6 hours)'
      },
      {
        day: 8,
        title: 'Arrive at Concordia (Throne Room of Mountain Gods)',
        description: 'An unforgettable trek leading to Concordia (4,600m). The landscape opens up to reveal K2, Broad Peak, Gasherbrum IV, and Mitre Peak in a 360-degree amphitheater of snow and ice.',
        activity: 'Moraine walking to Concordia (5 hours)'
      },
      {
        day: 9,
        title: 'Excursion to Broad Peak Base Camp & K2 Base Camp',
        description: 'An early start walking past Broad Peak Base Camp to the foot of K2. Visit the Gilkey Memorial, stand in awe of K2\'s Abruzzi Ridge, and talk to international mountaineers.',
        activity: 'Summit Base Camp exploration'
      },
      {
        day: 10,
        title: 'Concordia Exploration & Photography',
        description: 'A dedicated photography and rest day at Concordia. Witness sunrise and sunset colors lighting up the K2 summit. Breathe the glacial air and sleep in comfortable insulated tents.',
        activity: 'Stargazing, panoramic photography'
      },
      {
        day: 11,
        title: 'Trek Concordia to Ali Camp',
        description: 'Begin the return journey or head towards Ali Camp (4,800m) to prepare for the Gondogoro La pass crossing.',
        activity: 'Glacial walking'
      },
      {
        day: 12,
        title: 'Cross Gondogoro La Pass (5,585m) to Khuspang',
        description: 'Wake up at midnight. Strap on crampons, harness up, and climb the steep snow slope using fixed ropes to the top of Gondogoro La. Witness all four 8,000m peaks at once before descending safely to Khuspang.',
        activity: 'Technical mountaineering pass crossing'
      },
      {
        day: 13,
        title: 'Trek Khuspang to Saicho',
        description: 'Descend off the glacier into the green Hushe Valley. Breathe the rich oxygen and enjoy the sight of real grass and flowers once again. Camp at Saicho.',
        activity: 'Descent trekking'
      },
      {
        day: 14,
        title: 'Saicho to Hushe Village & Drive to Skardu',
        description: 'A short morning walk to Hushe Village. Say goodbye to your porters. Board our 4x4 vehicles and enjoy a scenic drive back to Skardu for a warm bath and comfortable bed.',
        activity: 'Walk and Jeep ride back to town'
      },
      {
        day: 15,
        title: 'Rest Day in Skardu',
        description: 'A cushion day in case of delays during the pass crossing. Rest, enjoy massage services, or buy souvenirs.',
        activity: 'Leisure rest day'
      },
      {
        day: 16,
        title: 'De-briefing & Celebratory Feast',
        description: 'Complete the official de-briefing with the Alpine Club and celebrate your extreme achievement with a premium Balti roast lamb dinner feast with the team.',
        activity: 'De-briefing and celebration'
      },
      {
        day: 17,
        title: 'Fly Skardu to Islamabad',
        description: 'Board the domestic flight back to Islamabad or drive down the Indus Gorge highway.',
        activity: 'Flight transit'
      },
      {
        day: 18,
        title: 'Departure flights',
        description: 'Final transfers for your onward international flights.',
        activity: 'International departure'
      }
    ],
    maxGroupSize: 10,
    availableSpots: 4,
    nextDepartures: ['2026-07-15', '2026-07-30']
  },
  {
    id: 't5',
    title: 'The Hidden Emeralds of Swat & Kalam',
    slug: 'swat-kalam-emerald-tour',
    destinationId: 'swat',
    destinationName: 'Swat Valley',
    durationDays: 5,
    priceUSD: 590,
    adventureType: 'sightseeing',
    difficulty: 'easy',
    season: 'autumn',
    featured: false,
    rating: 4.82,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Discover the gorgeous alpine forests, winding trout-filled rivers, and historical Buddhist heritage of Swat. Take a chairlift to Malam Jabba, walk through the dense pine forests of Kalam, and boat on the emerald-blue Mahodand Lake.',
    highlights: [
      'Scenic chairlift and ski resort visit at Malam Jabba',
      'Boating on the crystal-clear glacial Mahodand Lake',
      'Explore Ushu Forest and the whispering pine paths',
      'Inspect 2,000-year-old Buddhist archaeological ruins in Jahanabad',
      'Delicious organic spicy trout dinings alongside Kalam River'
    ],
    included: [
      'Comfortable private transport (Coaster/Grand Cabin saloon car)',
      'Stay in premium family-friendly hotels',
      'Breakfast and dinner daily',
      'Entrance permits and guide services',
      'Ski resort/Malam Jabba ticket passes'
    ],
    excluded: [
      'Lunch and extra personal snacks',
      'Any horse riding/boating fees at Mahodand Lake'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Islamabad to Swat via Motorway',
        description: 'Travel from Islamabad on the scenic Swat Motorway. Arrive in Mingora and visit the famous Swat Museum containing ancient Gandhara civilization relics. Overnight in Fazaia Hills.',
        activity: 'Comfortable highway drive'
      },
      {
        day: 2,
        title: 'Malam Jabba Ski Resort Adventure',
        description: 'Ascend to Malam Jabba, Pakistan\'s premier ski and adventure resort. Enjoy a chairlift ride over lush pine trees, experience the zip-line, and appreciate gorgeous views of the Hindu Kush range.',
        activity: 'Chairlift and resort activities'
      },
      {
        day: 3,
        title: 'Drive to Kalam & Exploring Ushu Forest',
        description: 'Travel along the rushing Swat River to Kalam Valley. Walk inside the towering, dark pine Ushu Forest. Experience the chilling cold air of the Ushu Glacier and check into your riverside hotel.',
        activity: 'Forest walk and scenic transfer'
      },
      {
        day: 4,
        title: 'Mahodand Lake & Waterfall Safari',
        description: 'Hire local 4x4 Jeeps to drive to Mahodand Lake. Pass through Matiltan waterfall and gorgeous wild pasture. Rent a boat to cruise the emerald green glacial waters, and ride horses through fields.',
        activity: 'Jeep safari and lake boating'
      },
      {
        day: 5,
        title: 'Return to Islamabad',
        description: 'Enjoy a leisurely morning, sample hot local walnut bread, and begin the drive back to Islamabad.',
        activity: 'Return drive'
      }
    ],
    maxGroupSize: 20,
    availableSpots: 15,
    nextDepartures: ['2026-09-10', '2026-09-25']
  }
];
