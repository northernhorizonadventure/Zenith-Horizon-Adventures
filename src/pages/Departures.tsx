import React, { useState } from 'react';
import { CalendarDays, Users, Star, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { BookingModal } from '../components/BookingModal';
import { Tour } from '../types';

export const Departures: React.FC = () => {
  const { setCurrentPage, tours, currency } = useAppState();
  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  const [activeTour, setActiveTour] = useState<Tour | null>(null);
  const [showBooking, setShowBooking] = useState<boolean>(false);

  const handleJoin = (tour: Tour) => {
    setActiveTour(tour);
    setShowBooking(true);
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="departures-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="departures-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest flex items-center justify-center gap-1.5 font-sans">
          <CalendarDays className="w-4 h-4 text-emerald-700" /> Fixed Departure Calendars
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Planned Seasonal Groups</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Skip private custom pricing. Join our planned, small-group expeditions departing on designated dates. All departures are guaranteed to operate with a minimum of 4 registered participants.
        </p>
      </div>

      {/* Main departures listing */}
      <div className="max-w-6xl mx-auto space-y-6 text-left" id="departures-list-container">
        {tours.map((tour) => {
          const convertedPrice = Math.round(tour.priceUSD * curr.rate);
          
          return (
            <div
              key={tour.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 hover:border-emerald-900/40 transition-colors shadow-sm"
              id={`departure-row-${tour.id}`}
            >
              
              {/* Tour and dates column */}
              <div className="space-y-3 flex-1">
                <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest">{tour.destinationName} • {tour.adventureType}</span>
                <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl">{tour.title}</h3>
                
                {/* Dates badges */}
                <div className="flex flex-wrap gap-2.5 pt-1" id={`departure-dates-${tour.id}`}>
                  {tour.nextDepartures.map((dateStr, i) => (
                    <span key={i} className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-mono text-slate-600 font-semibold flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5 text-emerald-800" />
                      <span>{dateStr}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Spots and ratings */}
              <div className="flex flex-wrap gap-6 items-center lg:px-6" id={`departure-meta-${tour.id}`}>
                <div className="text-left space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold font-sans">Registered Seats</span>
                  <div className="flex items-center gap-1.5 text-slate-800 font-bold text-sm">
                    <Users className="w-4 h-4 text-emerald-800" />
                    <span>{tour.maxGroupSize - tour.availableSpots} / {tour.maxGroupSize} filled</span>
                  </div>
                  <span className="text-[10px] text-emerald-800 block font-black">{tour.availableSpots} seats remaining</span>
                </div>

                <div className="text-left space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold font-sans">Expert Rating</span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span>{tour.rating} stars</span>
                  </div>
                </div>
              </div>

              {/* Price and Action triggers */}
              <div className="flex sm:flex-row items-center justify-between lg:justify-end gap-6 w-full lg:w-auto border-t lg:border-t-0 border-slate-150 pt-4 lg:pt-0">
                <div className="text-left">
                  <span className="text-[10px] text-slate-500 block font-bold">All-Inclusive Price</span>
                  <span className="text-2xl font-display font-black text-slate-900">
                    {curr.symbol}{convertedPrice}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage('packages', tour.slug)}
                    className="p-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-colors cursor-pointer"
                    title="View Full Itinerary"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleJoin(tour)}
                    className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest px-5 py-3 rounded-xl cursor-pointer hover:scale-102 transition-all shadow-md animate-none"
                  >
                    Join Departure
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Booking Dialog */}
      {showBooking && activeTour && (
        <BookingModal
          type="tour"
          item={activeTour}
          onClose={() => {
            setShowBooking(false);
            setActiveTour(null);
          }}
        />
      )}

    </div>
  );
};
