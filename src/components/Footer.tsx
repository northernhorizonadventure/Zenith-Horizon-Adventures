import React, { useState } from 'react';
import { Compass, Mail, Phone, MapPin, Send, MessageSquareCode, ShieldCheck, Heart, Award } from 'lucide-react';
import { useAppState } from '../context/StateContext';

export const Footer: React.FC = () => {
  const { setCurrentPage, subscribeNewsletter } = useAppState();
  const [email, setEmail] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'success' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const added = subscribeNewsletter(email);
    if (added) {
      setStatus('success');
      setEmail('');
    } else {
      setStatus('subscribed');
    }

    setTimeout(() => {
      setStatus('idle');
    }, 4000);
  };

  const navTo = (page: string, slug: string | null = null) => {
    setCurrentPage(page, slug);
  };

  return (
    <footer className="bg-emerald-950 border-t border-emerald-900/60 text-emerald-200/95 pt-16 pb-8 font-sans" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Section: Brand and Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-12 border-b border-emerald-900/40" id="footer-top-row">
          
          {/* Brand Presentation */}
          <div className="space-y-4" id="footer-brand-column">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navTo('home')} id="footer-logo">
              <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center shadow-lg">
                <Compass className="w-5.5 h-5.5 text-emerald-50" />
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-wider text-white block uppercase leading-none">Zenith</span>
                <span className="font-display font-medium text-[9px] tracking-widest text-emerald-400 uppercase">Horizon Adventures</span>
              </div>
            </div>
            <p className="text-xs text-emerald-200/70 leading-relaxed max-w-sm">
              We specialize in custom high-altitude trekking, premium vehicle road-trips, and deep cultural experiences across Northern Pakistan. Certified partners in sustainable, community-first adventure tourism.
            </p>
            <div className="flex items-center gap-3" id="footer-social-icons">
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-emerald-900/55 hover:bg-emerald-500 hover:text-slate-950 transition-all flex items-center justify-center text-emerald-100">
                <MessageSquareCode className="w-4 h-4" />
              </a>
              <span className="text-[10px] text-emerald-400 font-mono">24/7 Live Concierge Active</span>
            </div>
          </div>

          {/* Quick Links Directory */}
          <div className="grid grid-cols-2 gap-8" id="footer-directory-column">
            <div>
              <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-4">Discover</h4>
              <ul className="space-y-2.5 text-xs font-medium" id="footer-discover-links">
                <li><button onClick={() => navTo('destinations')} className="hover:text-amber-400 transition-colors block cursor-pointer">Destinations Map</button></li>
                <li><button onClick={() => navTo('packages')} className="hover:text-amber-400 transition-colors block cursor-pointer">Featured Tours</button></li>
                <li><button onClick={() => navTo('trekking')} className="hover:text-amber-400 transition-colors block cursor-pointer">Trekking Expeditions</button></li>
                <li><button onClick={() => navTo('car-rental')} className="hover:text-amber-400 transition-colors block cursor-pointer">Premium Car Fleets</button></li>
                <li><button onClick={() => navTo('calendar')} className="hover:text-amber-400 transition-colors block cursor-pointer">Fixed Departures</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-4">Information</h4>
              <ul className="space-y-2.5 text-xs font-medium" id="footer-info-links">
                <li><button onClick={() => navTo('about')} className="hover:text-amber-400 transition-colors block cursor-pointer">Our Legacy Story</button></li>
                <li><button onClick={() => navTo('blog')} className="hover:text-amber-400 transition-colors block cursor-pointer">Traveler Blogs</button></li>
                <li><button onClick={() => navTo('reviews')} className="hover:text-amber-400 transition-colors block cursor-pointer">Guest Reviews</button></li>
                <li><button onClick={() => navTo('faq')} className="hover:text-amber-400 transition-colors block cursor-pointer">FAQs Toggle</button></li>
                <li><button onClick={() => navTo('privacy')} className="hover:text-amber-400 transition-colors block cursor-pointer">Privacy & Terms</button></li>
              </ul>
            </div>
          </div>

          {/* Newsletter subscription form */}
          <div className="space-y-4" id="footer-newsletter-column">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest">Horizon Bulletin</h4>
            <p className="text-xs text-emerald-200/70 leading-relaxed">
              Subscribe to unlock custom high-altitude itineraries, weather forecasts, and early departure discount slots.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2" id="footer-subscribe-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="flex-1 bg-emerald-900 border border-emerald-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-2.5 rounded-xl transition-colors cursor-pointer"
                id="footer-subscribe-submit"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            
            {status === 'success' && (
              <span className="text-[11px] text-emerald-400 block font-semibold">✓ Subscription successful! Check inbox.</span>
            )}
            {status === 'subscribed' && (
              <span className="text-[11px] text-amber-400 block font-semibold">⚠ Email is already subscribed.</span>
            )}
          </div>

        </div>

        {/* Lower Section: Contact Details and Copyrights */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-emerald-200/60 items-start" id="footer-bottom-row">
          
          {/* Addresses */}
          <div className="space-y-2" id="footer-address-box">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Headquarters - Islamabad</p>
                <p className="text-[11px] text-emerald-200/60">Plot 12, Blue Area Sector F-7, Capital Territory, Pakistan</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Operations Lodge - Gilgit</p>
                <p className="text-[11px] text-emerald-200/60">River Road, Near Karakoram Highway Crossing, Gilgit-Baltistan</p>
              </div>
            </div>
          </div>

          {/* Telecom Contact */}
          <div className="space-y-2" id="footer-telecom-box">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Helpline: +92 51 111 936 484</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Concierge: info@zenithhorizon.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-[11px] text-emerald-100">Sustainable Tourism Pakistan certified</span>
            </div>
          </div>

          {/* Copyright statements */}
          <div className="space-y-4 md:text-right" id="footer-copyright-box">
            <p className="text-[11px]">
              &copy; {new Date().getFullYear()} Zenith Horizon Adventures (Pvt) Ltd. All Rights Reserved. Registered with Government of Pakistan Tourism Division (Permit No. GB-4921).
            </p>
            <div className="flex items-center md:justify-end gap-3 text-[10px]" id="footer-badges">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                SSL Encrypted Bookings
              </span>
              <span>•</span>
              <span className="flex items-center gap-0.5">
                Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for Alpinism
              </span>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};
