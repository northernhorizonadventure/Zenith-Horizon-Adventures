import React, { useState } from 'react';
import { MapPin, Compass, ArrowRight, Sun, Cloud, Thermometer, Wind, Droplets } from 'lucide-react';
import { useAppState, WEATHER_SIMULATIONS } from '../context/StateContext';
import { DESTINATIONS } from '../data/tours';

export const Destinations: React.FC = () => {
  const { setCurrentPage, setSearchQuery } = useAppState();
  const [activeId, setActiveId] = useState<string>(DESTINATIONS[0].id);

  const activeDest = DESTINATIONS.find(d => d.id === activeId) || DESTINATIONS[0];
  const weather = WEATHER_SIMULATIONS[activeDest.id] || WEATHER_SIMULATIONS.hunza;

  const handleFilterTours = () => {
    setSearchQuery({
      destination: activeDest.id,
      type: '',
      season: ''
    });
    setCurrentPage('packages');
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="destinations-view-wrapper">
      
      {/* Page Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="destinations-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Wanderlust Archives</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Vast Northern Dossiers</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Navigate through legendary valleys, cold alpine deserts, high pastures, and ancient Greek pagan settlements nestled in the Karakoram and Hindu Kush ranges.
        </p>
      </div>

      {/* Main Interactive Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="destinations-main-grid">
        
        {/* Left Side Destination Selector (Column Span 4) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 p-6 space-y-2 shadow-sm rounded-3xl" id="destinations-selector-panel">
          <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest pl-2">Select Territory</span>
          <div className="space-y-1" id="dest-selectors-list">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                onClick={() => setActiveId(dest.id)}
                className={`w-full text-left font-display font-bold text-sm tracking-wide px-4 py-3.5 rounded-2xl flex items-center justify-between transition-all cursor-pointer ${
                  activeId === dest.id
                    ? 'bg-emerald-900 text-white shadow-md translate-x-2'
                    : 'text-slate-600 hover:text-emerald-900 hover:bg-slate-50'
                }`}
              >
                <span>{dest.name}</span>
                <Compass className={`w-4.5 h-4.5 ${activeId === dest.id ? 'rotate-45' : 'opacity-0'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side Visual Dossier (Column Span 8) */}
        <div className="lg:col-span-8 space-y-6" id="destination-dossier-panel">
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col" id="dossier-card">
            
            {/* Visual Header */}
            <div className="relative h-96 overflow-hidden" id="dossier-image-box">
              <img
                src={activeDest.image}
                alt={activeDest.name}
                className="w-full h-full object-cover animate-fade-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/95 backdrop-blur-xs px-4 py-2 border border-slate-200 rounded-xl shadow-sm" id="dossier-tag">
                <MapPin className="w-4.5 h-4.5 text-emerald-900" />
                <span className="font-display font-bold text-slate-900 text-sm">{activeDest.name}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-8 space-y-8 text-left" id="dossier-content">
              
              {/* Description */}
              <div className="space-y-3">
                <h3 className="font-display font-bold text-slate-900 text-2xl tracking-wide">About the Territory</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{activeDest.description}</p>
              </div>

              {/* Weather & Highlights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="dossier-sub-grid">
                
                {/* Specific weather block */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3" id="dossier-weather-box">
                  <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest block">Local Weather Conditions</span>
                  <div className="flex items-center gap-4 justify-between">
                    <div className="flex items-center gap-2">
                      <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" />
                      <div>
                        <div className="flex items-baseline">
                          <span className="text-2xl font-bold font-display text-slate-900">{weather.temp}</span>
                          <span className="text-emerald-800 text-xs font-semibold">°C</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold">{weather.condition}</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-slate-600 text-[11px] font-semibold border-l border-slate-200 pl-4">
                      <div className="flex items-center gap-1"><Thermometer className="w-3.5 h-3.5 text-rose-500" /> High: {weather.temp + 3}°C</div>
                      <div className="flex items-center gap-1"><Wind className="w-3.5 h-3.5 text-sky-500" /> {weather.windSpeed} km/h</div>
                      <div className="flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-blue-500" /> Humidity: {weather.humidity}%</div>
                    </div>
                  </div>
                </div>

                {/* Highlights list */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3" id="dossier-highlights-box">
                  <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest block">Must-See Highlights</span>
                  <ul className="space-y-1.5 text-xs text-slate-600 font-medium" id="dossier-highlights-list">
                    {activeDest.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action routing button */}
              <div className="border-t border-slate-150 pt-6 flex items-center justify-between" id="dossier-action-row">
                <p className="text-xs text-slate-500 max-w-sm font-semibold">We operate multiple luxury 4x4 guided tours and customized private expeditions in this region.</p>
                <button
                  onClick={handleFilterTours}
                  className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-102 transition-all cursor-pointer shadow-md"
                  id="dossier-action-btn"
                >
                  <span>Search {activeDest.name} Tours</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
