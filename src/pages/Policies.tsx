import React, { useState } from 'react';
import { ShieldCheck, Compass, FileText } from 'lucide-react';

export const Policies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'cancellation'>('cancellation');

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-12 font-sans" id="policies-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="policies-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest flex items-center justify-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-700" /> Standard Protection Contracts</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Legal & Cancellation Policies</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Review our legal terms, guest privacy rights, and transparent mountain expedition cancellation refund matrix.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2 max-w-lg mx-auto bg-white border border-slate-200 p-1.5 rounded-2xl shadow-sm" id="policies-tabs">
        <button
          onClick={() => setActiveTab('cancellation')}
          className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'cancellation'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-slate-500 hover:text-emerald-900'
          }`}
        >
          Cancellation
        </button>
        <button
          onClick={() => setActiveTab('privacy')}
          className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'privacy'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-slate-500 hover:text-emerald-900'
          }`}
        >
          Privacy Policy
        </button>
        <button
          onClick={() => setActiveTab('terms')}
          className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'terms'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-slate-500 hover:text-emerald-900'
          }`}
        >
          Terms of Service
        </button>
      </div>

      {/* Content card */}
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 p-8 sm:p-10 rounded-3xl text-left shadow-sm space-y-6" id="policies-content-card">
        
        {activeTab === 'cancellation' && (
          <div className="space-y-6 animate-fade-in" id="cancellation-policy-text">
            <div>
              <span className="text-emerald-850 text-[10px] font-black uppercase tracking-widest block">Refund & Rescheduling Matrix</span>
              <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-0.5">Expedition Cancellation Terms</h3>
            </div>
            
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              Due to the high-altitude nature of Karakoram expeditions and upfront non-refundable security permits, porter logistics, and local lodge bookings, we enforce a strict but fair rescheduling policy:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-slate-700" id="refund-grid">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
                <span className="text-emerald-850 block font-black">30+ Days Before Departure</span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">100% full refund of total tour deposit OR free rescheduling to any future date in the same year.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
                <span className="text-amber-650 block font-black">14 - 29 Days Before Departure</span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">50% refund of total tour deposit OR rescheduling subject to a 15% local booking administration surcharge.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
                <span className="text-rose-650 block font-black">Under 14 Days Before Departure</span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">No refunds or rescheduling permitted, due to porter allocation. Heli-evacuation and travel insurance are mandatory for all tours.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6 animate-fade-in" id="privacy-policy-text">
            <div>
              <span className="text-emerald-850 text-[10px] font-black uppercase tracking-widest block">Data Security & Encryption</span>
              <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-0.5">Privacy & Secure Booking Policy</h3>
            </div>
            
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              We take the privacy of our guest voyagers extremely seriously. We do not sell, rent, or lease your personal information, passport scans, credit details, or high-altitude medical logs to third parties. All personal credentials submitted are transmitted securely over 256-bit SSL encryption.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              We only share pertinent traveler details (Name, Passport number, Nationality) with necessary government authorities in Gilgit-Baltistan and the Capital Territory of Islamabad to secure official trekking permits, security clearances, and helicopter rescue insurance allocations.
            </p>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="space-y-6 animate-fade-in" id="terms-policy-text">
            <div>
              <span className="text-emerald-850 text-[10px] font-black uppercase tracking-widest block">Binding Voyager Agreement</span>
              <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-0.5">Guest Terms of Service</h3>
            </div>
            
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              By reserving any custom package or vehicle with Zenith Horizon Adventures (Pvt) Ltd, you agree to comply with all rules and safety instructions shared by our lead wilderness guides. We reserve the right to cancel or alter any active route itinerary in real-time due to high-altitude landsliding, rockfall, heavy snowfall, military airspace restrictions, or health status of crew members.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              Furthermore, guests must agree to treat all local porters, chefs, and family guestrooms with respect. Local customs in Hunza, Gilgit, and Skardu must be strictly respected. Photography of certain military checkpoints is strictly prohibited.
            </p>
          </div>
        )}

      </div>

    </div>
  );
};
