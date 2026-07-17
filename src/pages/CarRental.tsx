import React, { useState } from 'react';
import { Key, ShieldCheck, CheckCircle, ChevronRight, Fuel, Star, Users, Briefcase, Activity } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { BookingModal } from '../components/BookingModal';
import { Vehicle } from '../types';

export const CarRental: React.FC = () => {
  const { vehicles, currency } = useAppState();
  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);

  const handleOpenBooking = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowBookingModal(true);
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="rental-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="rental-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Premium Road Safaris</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">Luxury Mountain Transit Fleet</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Navigate the twists and turns of the Karakoram Highway in absolute safety and high comfort. Choose from our line of bulletproof SUVs, rugged 4x4 Land Cruisers, or premium group vans.
        </p>
      </div>

      {/* Trust badges */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-left" id="rental-trust-badges">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-start gap-3 shadow-sm">
          <ShieldCheck className="w-6 h-6 text-emerald-800 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display font-bold text-slate-900 text-sm">Chauffeur Included</h4>
            <p className="text-[11px] text-slate-600 font-medium">All rentals default with highly experienced local Karakoram highway drivers.</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-start gap-3 shadow-sm">
          <Key className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display font-bold text-slate-900 text-sm">Fuel & Toll Plans</h4>
            <p className="text-[11px] text-slate-600 font-medium">Transparent custom all-inclusive fuel options with automatic toll pass tags.</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-start gap-3 shadow-sm">
          <Activity className="w-6 h-6 text-emerald-800 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display font-bold text-slate-900 text-sm">Satellite Monitoring</h4>
            <p className="text-[11px] text-slate-600 font-medium">GPS trackers with real-time altitude telemetry, remote locking, and diagnostics.</p>
          </div>
        </div>
      </div>

      {/* Main Vehicles Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left" id="rental-vehicles-grid">
        {vehicles.map((car) => {
          const convertedPrice = Math.round(car.pricePerDayUSD * curr.rate);
          
          return (
            <div
              key={car.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col hover:border-emerald-900/40 transition-colors group"
              id={`car-card-${car.id}`}
            >
              {/* Image and rate badge */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 bg-white/95 border border-slate-200 px-4 py-2 rounded-xl shadow-sm text-left">
                  <span className="text-[9px] text-slate-500 block font-bold">Daily Rental Price</span>
                  <span className="text-xl font-display font-black text-slate-900">
                    {curr.symbol}{convertedPrice} <span className="text-xs font-semibold text-slate-500">/ day</span>
                  </span>
                </div>
              </div>

              {/* Specs & Features */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest block">{car.type} Expedition Class</span>
                    <h3 className="font-display font-bold text-slate-900 text-xl mt-0.5">{car.name}</h3>
                  </div>

                  {/* Specification Quick-grid */}
                  <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3.5 border border-slate-200 rounded-2xl text-center text-xs font-semibold text-slate-700">
                    <div className="space-y-1">
                      <Users className="w-4 h-4 mx-auto text-emerald-850" />
                      <span className="block">{car.specs.seating} Seats</span>
                    </div>
                    <div className="grid border-x border-slate-200">
                      <div className="space-y-1">
                        <Briefcase className="w-4 h-4 mx-auto text-emerald-850" />
                        <span className="block">{car.specs.luggage} Luggages</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Fuel className="w-4 h-4 mx-auto text-emerald-850" />
                      <span className="block capitalize">{car.specs.fuel}</span>
                    </div>
                  </div>

                  {/* Ground clearance & transmission */}
                  <div className="flex justify-between items-center text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono font-semibold">
                    <span>Clearance: <strong className="text-slate-900">{car.specs.clearance}</strong></span>
                    <span>Transmission: <strong className="text-slate-900 capitalize">{car.transmission}</strong></span>
                  </div>

                  {/* Features Bullet list */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Premium Amenities</span>
                    <ul className="space-y-1 text-xs text-slate-600 font-medium">
                      {car.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-850" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Rent Button */}
                <button
                  onClick={() => handleOpenBooking(car)}
                  className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
                  id={`car-rent-btn-${car.id}`}
                >
                  <span>Book this vehicle</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedVehicle && (
        <BookingModal
          type="car"
          item={selectedVehicle}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedVehicle(null);
          }}
        />
      )}

    </div>
  );
};
