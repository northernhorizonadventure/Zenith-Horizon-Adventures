import React from 'react';
import { Compass, Flame, ShieldAlert, ArrowRight, Heart, Award } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';

export const Trekking: React.FC = () => {
  const { setCurrentPage, tours, currency } = useAppState();
  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  // Filter specialized mountain tours
  const trekkingTours = tours.filter(t => t.adventureType === 'trekking' || t.adventureType === 'expedition' || t.difficulty === 'challenging' || t.difficulty === 'extreme');

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="trekking-view-wrapper">
      
      {/* Cinematic Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto" id="trekking-header">
        <span className="text-xs font-black uppercase text-emerald-800 tracking-widest flex items-center justify-center gap-1.5 font-sans">
          <Flame className="w-4 h-4 animate-bounce text-emerald-700" /> High-Altitude Mountaineering Division
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Extreme Trekking Expeditions</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Traverse glacial rivers, negotiate vertical scree slopes, and watch dawn break over K2, Nanga Parbat, and Rakaposhi. Certified sustainable eco-climbing with professional porters and high-altitude food ratios.
        </p>
      </div>

      {/* Safety Alert card */}
      <div className="max-w-4xl mx-auto bg-amber-50 border border-amber-200 p-6 rounded-3xl text-left flex flex-col md:flex-row gap-4 items-start shadow-sm" id="trekking-safety-alert">
        <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-1" />
        <div className="space-y-1">
          <h4 className="font-display font-bold text-amber-900 text-sm">Altitude Acclimatization Notice</h4>
          <p className="text-xs text-amber-800 leading-relaxed font-semibold">
            All expeditions above 3,500m require strict medical vetting, physical stress checks, and structured rest-day modules. Our teams carry professional portable hyperbaric chambers and modern pulse-oximeters. No technical climbing experience needed for standard paths, but excellent cardiovascular health is mandatory.
          </p>
        </div>
      </div>

      {/* Trekking packages listing */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left" id="trekking-packages-grid">
        {trekkingTours.map((tour) => {
          const convertedPrice = Math.round(tour.priceUSD * curr.rate);
          
          return (
            <div
              key={tour.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-emerald-900/40 transition-all duration-300 shadow-sm flex flex-col group"
              id={`trekking-card-${tour.id}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img src={tour.images[0]} alt={tour.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-rose-600 text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider font-mono">
                  Level: {tour.difficulty}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-slate-500 font-bold">
                    <span>Duration: {tour.durationDays} Days</span>
                    <span>Max Elevation: {tour.id === 'k2-base-camp' ? '5,150m' : '3,800m'}</span>
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-lg group-hover:text-emerald-850 transition-colors">{tour.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-medium">{tour.description}</p>
                </div>

                <div className="border-t border-slate-150 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-500 block font-bold">Expedition Cost</span>
                    <span className="text-xl font-display font-black text-slate-900">{curr.symbol}{convertedPrice}</span>
                  </div>
                  <button
                    onClick={() => setCurrentPage('packages', tour.slug)}
                    className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest px-5 py-3 rounded-xl flex items-center gap-1 cursor-pointer hover:scale-103 transition-all shadow-md"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
