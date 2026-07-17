import React, { useState } from 'react';
import { Star, MapPin, Calendar, Clock, Users, ArrowLeft, CheckCircle2, XCircle, Award, Thermometer, ShieldCheck } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { BookingModal } from '../components/BookingModal';

export const SingleTour: React.FC = () => {
  const { currentSlug, setCurrentPage, tours, currency } = useAppState();

  const tour = tours.find(t => t.slug === currentSlug);
  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  const [activeDay, setActiveDay] = useState<number>(1);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);

  if (!tour) {
    return (
      <div className="bg-slate-950 text-white min-h-screen py-24 text-center space-y-4">
        <h3 className="text-xl font-display font-bold">Expedition Package Not Found</h3>
        <p className="text-slate-400 text-xs">The route slug you request is not configured. Return to package lists.</p>
        <button
          onClick={() => setCurrentPage('packages')}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-display font-bold text-xs uppercase px-6 py-2.5 rounded-xl cursor-pointer"
        >
          Back to tours list
        </button>
      </div>
    );
  }

  const convertedPrice = Math.round(tour.priceUSD * curr.rate);

  return (
    <div className="bg-slate-950 text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-12" id="single-tour-view-wrapper">
      
      {/* Back button */}
      <div className="max-w-7xl mx-auto text-left">
        <button
          onClick={() => setCurrentPage('packages')}
          className="text-slate-400 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          id="single-tour-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Packages</span>
        </button>
      </div>

      {/* 1. TOUR HERO DISPLAY */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="single-tour-hero">
        
        {/* Left Gallery & Summary (Column Span 8) */}
        <div className="lg:col-span-8 space-y-6" id="single-tour-gallery-side">
          <div className="space-y-3 text-left">
            <span className="text-xs font-bold uppercase text-emerald-400 tracking-widest">{tour.destinationName} • {tour.adventureType}</span>
            <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight leading-tight">{tour.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium" id="single-tour-meta-row">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-emerald-400" /> {tour.durationDays} Days / {tour.durationDays - 1} Nights</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4 text-emerald-400" /> Max Team: {tour.maxGroupSize}</span>
              <span className="flex items-center gap-1 text-amber-400"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {tour.rating} ({tour.reviewCount} Guest reviews)</span>
            </div>
          </div>

          {/* Main big landscape photo */}
          <div className="h-96 rounded-3xl overflow-hidden border border-white/5 relative shadow-xl" id="tour-detail-photo">
            <img src={tour.images[0]} alt={tour.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
          </div>

          {/* Smaller gallery thumb images */}
          <div className="grid grid-cols-3 gap-4" id="tour-gallery-thumbs">
            {tour.images.map((img, i) => (
              <div key={i} className="h-24 rounded-2xl overflow-hidden border border-white/5 shadow-md">
                <img src={img} alt={`${tour.title} scenery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Booking Panel (Column Span 4) */}
        <div className="lg:col-span-4 bg-slate-900 border border-white/10 rounded-3xl p-6 space-y-6 shadow-xl text-left lg:sticky lg:top-24" id="single-tour-booking-side">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">All-Inclusive Standard Rate</span>
            <div className="flex items-baseline mt-1" id="tour-price-display">
              <span className="text-4xl font-display font-black text-white">{curr.symbol}{convertedPrice}</span>
              <span className="text-slate-400 text-xs font-semibold ml-1">/ voyager</span>
            </div>
          </div>

          <div className="space-y-3.5 border-t border-white/5 pt-4 text-xs font-medium text-slate-300" id="tour-stats-card">
            <div className="flex justify-between">
              <span>Next Planned Departure</span>
              <span className="text-white font-semibold font-mono">{tour.nextDepartures[0]}</span>
            </div>
            <div className="flex justify-between">
              <span>Available Group Spots</span>
              <span className="text-emerald-400 font-bold">{tour.availableSpots} remaining</span>
            </div>
            <div className="flex justify-between">
              <span>Trekking Difficulty</span>
              <span className="text-white uppercase tracking-wider font-bold text-[10px]">{tour.difficulty}</span>
            </div>
            <div className="flex justify-between">
              <span>Optimum Season</span>
              <span className="text-amber-400 capitalize">{tour.season}</span>
            </div>
          </div>

          <button
            onClick={() => setShowBookingModal(true)}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-display font-bold text-xs uppercase tracking-wider py-4 rounded-xl cursor-pointer hover:scale-102 transition-all shadow-lg text-center block"
            id="tour-book-now-trigger"
          >
            Secure Package Spot
          </button>

          <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-400" id="tour-booking-badges">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Refundable up to 30 Days before</span>
          </div>
        </div>

      </section>

      {/* 2. DESCRIPTION & DAY-BY-DAY ITINERARY */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="single-tour-details">
        
        {/* Left Detailed text (Column Span 8) */}
        <div className="lg:col-span-8 text-left space-y-10" id="tour-details-main">
          
          {/* Summary description */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-white text-2xl tracking-wide">Expedition Narrative</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{tour.description}</p>
          </div>

          {/* Expandable Itinerary Days */}
          <div className="space-y-4" id="itinerary-section">
            <h3 className="font-display font-bold text-white text-2xl tracking-wide">Planned Daily Itinerary</h3>
            
            <div className="space-y-2" id="itinerary-days-container">
              {tour.itinerary.map((dayItem) => (
                <div
                  key={dayItem.day}
                  className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-md"
                  id={`itinerary-day-row-${dayItem.day}`}
                >
                  <button
                    onClick={() => setActiveDay(dayItem.day === activeDay ? 0 : dayItem.day)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-display font-bold text-sm tracking-wide text-white hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0">D{dayItem.day}</span>
                      <span>{dayItem.title}</span>
                    </div>
                    <span className="text-slate-500 text-xs font-mono">{activeDay === dayItem.day ? 'Collapse [-]' : 'Expand [+]'}</span>
                  </button>

                  {activeDay === dayItem.day && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-300 space-y-3 border-t border-white/5 leading-relaxed">
                      <p>{dayItem.description}</p>
                      {dayItem.activity && (
                        <div className="inline-flex items-center gap-1 bg-white/5 text-emerald-400 px-3 py-1 rounded-lg border border-white/10 font-mono text-[10px]">
                          <Award className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Core Activity: {dayItem.activity}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions / Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="inclusions-section">
            
            {/* Inclusions */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl text-left space-y-4 shadow-md">
              <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Services Included</span>
              <ul className="space-y-2 text-xs text-slate-300" id="inclusions-list">
                {tour.included.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exclusions */}
            <div className="bg-rose-500/5 border border-rose-500/20 p-6 rounded-3xl text-left space-y-4 shadow-md">
              <span className="text-xs font-bold uppercase text-rose-400 tracking-wider">Services Excluded</span>
              <ul className="space-y-2 text-xs text-slate-300" id="exclusions-list">
                {tour.excluded.map((exc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 3. BOOKING MODAL */}
      {showBookingModal && (
        <BookingModal
          type="tour"
          item={tour}
          onClose={() => setShowBookingModal(false)}
        />
      )}

    </div>
  );
};
