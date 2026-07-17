import React from 'react';
import { Compass, Users, Map, Star, ShieldCheck, Heart, ArrowRight, Activity, CalendarDays, Key, Flame } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { DESTINATIONS } from '../data/tours';

export const Home: React.FC = () => {
  const { setCurrentPage, tours, vehicles, currency, setSearchQuery } = useAppState();

  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const featuredTours = tours.filter(t => t.featured).slice(0, 3);
  const luxurySUVs = vehicles.filter(v => v.type === 'suv' || v.type === 'luxury').slice(0, 2);

  const [destVal, setDestVal] = React.useState('');
  const [typeVal, setTypeVal] = React.useState('');
  const [seasonVal, setSeasonVal] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery({
      destination: destVal,
      type: typeVal,
      season: seasonVal
    });
    setCurrentPage('packages');
  };

  const STATS = [
    { value: '14,200+', label: 'Happy Explorers', desc: 'Verified luxury travelers' },
    { value: '18+', label: '8,000m peaks', desc: 'Trekking expeditions' },
    { value: '4.95 / 5', label: 'Guest Rating', desc: 'From 500+ real reviews' },
    { value: '100%', label: 'Carbon Offset', desc: 'Sustainable community tourism' }
  ];

  return (
    <div className="space-y-20 bg-[#f8fafc] text-slate-800 min-h-screen pb-16 font-sans" id="home-view-wrapper">
      
      {/* 1. HERO BANNER & SEARCH CONSOLE */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden" id="hero-section">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0" id="hero-backdrop">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
            alt="Cinematic Karakoram Mountain peaks"
            className="w-full h-full object-cover scale-105 animate-pulse-slow brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8" id="hero-content">
          <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-widest animate-fade-in" id="hero-badge">
            <Flame className="w-3.5 h-3.5 animate-bounce" />
            <span>Summer Departures Now Booking</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-tight" id="hero-title">
            Conquer the Giants of the <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-400">Karakoram</span>
          </h1>
          
          <p className="text-slate-200 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-sans" id="hero-subtitle">
            Bespoke, sustainable, high-altitude expeditions and luxury safaris across Hunza Valley, Skardu, and Nanga Parbat. Crafted for the extraordinary.
          </p>

          {/* Search Engine Form */}
          <form
            onSubmit={handleSearch}
            className="bg-white/95 backdrop-blur-md border border-slate-200 p-5 rounded-3xl shadow-2xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 items-end text-left"
            id="hero-search-form"
          >
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Destination</label>
              <select
                value={destVal}
                onChange={e => setDestVal(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">Any Destination</option>
                {DESTINATIONS.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Adventure Style</label>
              <select
                value={typeVal}
                onChange={e => setTypeVal(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">All Categories</option>
                <option value="cultural">Cultural & Heritage</option>
                <option value="trekking">Trekking Expedition</option>
                <option value="jeep-safari">Jeep Safari</option>
                <option value="sightseeing">Sightseeing</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Season</label>
              <select
                value={seasonVal}
                onChange={e => setSeasonVal(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">Any Season</option>
                <option value="spring">Spring Bloom</option>
                <option value="summer">Summer Trekking</option>
                <option value="autumn">Golden Autumn</option>
                <option value="winter">Winter Frost</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
              id="hero-search-submit"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Routes</span>
            </button>
          </form>
        </div>
      </section>

      {/* 2. STATISTICS COUNTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="stats-section">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white border border-slate-200/70 p-8 rounded-3xl text-center shadow-sm" id="stats-grid">
          {STATS.map((stat, idx) => (
            <div key={idx} className="space-y-1" id={`stat-item-${idx}`}>
              <h3 className="text-3xl sm:text-4xl font-display font-black text-emerald-900">{stat.value}</h3>
              <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{stat.label}</p>
              <p className="text-[11px] text-slate-500 font-semibold">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="popular-destinations-section">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Wanderlust Territories</span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Spectacular Northern Havens</h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto font-medium">
            Discover breathtaking glacial valleys, ancient fort settlements, and massive high-altitude cold deserts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="destinations-summary-grid">
          {DESTINATIONS.slice(0, 3).map((dest) => (
            <div
              key={dest.id}
              onClick={() => setCurrentPage('destinations')}
              className="group relative h-96 rounded-3xl overflow-hidden shadow-xl cursor-pointer border border-slate-200 hover:border-emerald-900 transition-all duration-500"
              id={`dest-card-${dest.id}`}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 space-y-2 text-left">
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">Verified Territory</span>
                <h3 className="text-2xl font-display font-bold text-white tracking-wide">{dest.name}</h3>
                <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed">{dest.description}</p>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-1">
                  <span>Explore Region</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED TOUR PACKAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="featured-packages-section">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4" id="packages-header">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Handcrafted Itineraries</span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Luxury Guided Expeditions</h2>
          </div>
          <button
            onClick={() => setCurrentPage('packages')}
            className="bg-white border border-slate-200 shadow-sm text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="featured-packages-grid">
          {featuredTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden hover:border-emerald-900 hover:shadow-xl transition-all duration-350 shadow-sm flex flex-col group"
              id={`featured-tour-card-${tour.id}`}
            >
              <div className="relative h-56 overflow-hidden" id={`card-img-container-${tour.id}`}>
                <img
                  src={tour.images[0]}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-lg text-emerald-900 text-[10px] font-bold uppercase tracking-widest border border-slate-200">
                  {tour.durationDays} Days / {tour.adventureType}
                </div>
                <div className="absolute top-4 right-4 bg-emerald-900 text-white px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-md">
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>{tour.rating}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest block">{tour.destinationName}</span>
                  <h3 className="font-display font-bold text-slate-900 text-lg group-hover:text-emerald-800 transition-colors line-clamp-2">{tour.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-medium">{tour.description}</p>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block font-medium">All-Inclusive</span>
                    <span className="text-xl font-display font-black text-slate-900">
                      {curr.symbol}{Math.round(tour.priceUSD * curr.rate)}
                    </span>
                  </div>
                  <button
                    onClick={() => setCurrentPage('packages', tour.slug)}
                    className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl flex items-center gap-1 cursor-pointer hover:scale-103 transition-all"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="why-choose-us-section">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Alpinism Distinction</span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">The Zenith Standard</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left" id="why-choose-us-grid">
          <div className="bg-white border border-slate-200/80 p-8 rounded-3xl space-y-4 shadow-sm" id="wcu-item-1">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center text-emerald-800">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900">Safety-First Altitude Protocols</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              All high-altitude treks include professional certified wilderness first-responders, medical-grade oxygen canisters, satellite telephones, and emergency helicopter rescue coverage maps.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 p-8 rounded-3xl space-y-4 shadow-sm" id="wcu-item-2">
            <div className="w-12 h-12 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center text-amber-700">
              <Key className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900">Elite Boutique Accommodations</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Skip average lodges. We book premium heritage fort rooms at the Aga-Khan-restored Shigar Fort, the Serena Altit lodges, or private luxury glass cabins over Borith Lake with spectacular mountain vistas.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 p-8 rounded-3xl space-y-4 shadow-sm" id="wcu-item-3">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center text-emerald-800">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900">Deep Local Mountain Guides</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Travel alongside expert local guides from Gilgit, Hunza, and Baltistan. They share ancient mountain lore, speak local dialects, and secure exclusive entry permissions for community kitchens.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CAR RENTAL TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="rental-teaser-section">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4" id="rental-teaser-header">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Premium Mountain Transit</span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Luxury 4x4 Fleet Listings</h2>
          </div>
          <button
            onClick={() => setCurrentPage('car-rental')}
            className="bg-white border border-slate-200 text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <span>View All Cars</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left" id="rental-teaser-grid">
          {luxurySUVs.map((car) => (
            <div key={car.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm p-6 flex flex-col md:flex-row gap-6 hover:border-emerald-900/35 transition-all" id={`teaser-car-${car.id}`}>
              <div className="w-full md:w-1/2 h-44 rounded-2xl overflow-hidden">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-slate-900 text-lg">{car.name}</h3>
                  <p className="text-[10px] uppercase font-bold text-slate-500 font-mono">Engine: {car.specs.engine} • Clearance: {car.specs.clearance}</p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 font-medium">{car.features[0]}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-4">
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-medium">Daily Chauffeur Rate</span>
                    <span className="text-lg font-display font-bold text-slate-900">{curr.symbol}{Math.round(car.pricePerDayUSD * curr.rate)} <span className="text-xs font-normal">/ day</span></span>
                  </div>
                  <button onClick={() => setCurrentPage('car-rental')} className="text-xs text-emerald-800 hover:text-emerald-950 font-bold flex items-center gap-1 group cursor-pointer uppercase tracking-widest">
                    <span>Rent Fleet</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. INSTAGRAM GALLERY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="instagram-gallery-section">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Visual Portfolio</span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Whispers of the Wild</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="instagram-grid">
          {[
            'https://images.unsplash.com/photo-1627483262769-04d0a1401487?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80'
          ].map((url, i) => (
            <div key={i} className="relative group h-48 rounded-2xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer" id={`insta-item-${i}`}>
              <img src={url} alt="Spectacular northern valleys landscape" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/20 transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* 8. CALL TO ACTION PANEL */}
      <section className="max-w-5xl mx-auto px-4" id="cta-section">
        <div className="bg-gradient-to-br from-emerald-950 to-emerald-900 border border-emerald-800 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden" id="cta-card">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center" />
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white relative z-10 leading-tight">Ready to Outline Your Custom Karakoram Route?</h2>
          <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto relative z-10 font-sans">
            Speak to Zenith, our premium AI Travel Concierge, or join one of our planned fixed-departure groups for the season today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4 relative z-10" id="cta-buttons">
            <button
              onClick={() => setCurrentPage('packages')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-display font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl cursor-pointer hover:scale-103 active:scale-97 transition-all shadow-lg"
            >
              Secure Package Spot
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-white/10 border border-white/20 text-slate-100 hover:bg-white/20 px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Get Custom Quote
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
