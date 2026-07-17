import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ShieldCheck, Heart, Award, MessageSquareCode } from 'lucide-react';

export const Contact: React.FC = () => {
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [sentStatus, setSentStatus] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    setSentStatus(true);
    setTimeout(() => {
      setSentStatus(false);
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4000);
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="contact-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="contact-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest flex items-center justify-center gap-1.5"><MessageSquareCode className="w-4 h-4 text-emerald-700" /> 24/7 Operations Room</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Connect with a Route Designer</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Need a fully custom mountaineering package, corporate team bonding expedition, or luxury SUV rental? Fill out the form, and our regional directors will coordinate a draft proposal in 4 hours.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="contact-main-grid">
        
        {/* Left Side: Contact Information (Column Span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-8 shadow-sm text-left" id="contact-info-panel">
          <div>
            <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest block">Helpline & Concierge</span>
            <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-0.5">Reach Our Offices</h3>
          </div>

          <div className="space-y-6" id="contact-details-list">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-900 font-bold text-sm">Islamabad Headquarters</p>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">Plot 12, Blue Area Sector F-7, Capital Territory, Pakistan</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-900 font-bold text-sm">Gilgit-Baltistan Base Lodge</p>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">River Road, Near Karakoram Highway Crossing, Gilgit</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-emerald-800 shrink-0" />
              <div>
                <p className="text-slate-900 font-bold text-sm">Direct Office Line</p>
                <p className="text-xs text-slate-500 font-mono font-semibold">+92 51 111 936 484</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-emerald-800 shrink-0" />
              <div>
                <p className="text-slate-900 font-bold text-sm">Email Mailroom</p>
                <p className="text-xs text-slate-500 font-mono font-semibold">concierge@zenithhorizon.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-150 pt-6 space-y-3" id="contact-whatsapp-promo">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Instant Mobile Chat</span>
            <a
              href="https://wa.me/9251111936484"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-55 border border-emerald-200 hover:bg-emerald-900 hover:text-white p-4 rounded-2xl flex items-center justify-between text-emerald-800 font-display font-black text-xs uppercase tracking-widest transition-all block text-center"
            >
              <span>Instant WhatsApp Concierge</span>
              <MessageSquareCode className="w-5 h-5" />
            </a>
            <p className="text-[10px] text-slate-500 text-center font-semibold">Satellite radio link connected. Direct responses in under 5 mins.</p>
          </div>
        </div>

        {/* Right Side: Interactive Form (Column Span 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm text-left" id="contact-form-panel">
          <form onSubmit={handleSubmit} className="space-y-4" id="contact-email-form">
            <div>
              <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest block">Electronic Inquiry System</span>
              <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-0.5">Transmit Message</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-500">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none focus:border-emerald-800"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-500">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane.doe@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none focus:border-emerald-800"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Inquiry about K2 Base Camp Expedition reschedule rules..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none focus:border-emerald-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500">Message / Inquiry Details</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Detail your group size, preferred start date, peak climbing history if any, and diet requirements..."
                rows={5}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none focus:border-emerald-800 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={sentStatus}
              className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
              id="contact-submit-btn"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>

            {sentStatus && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-center text-xs font-bold animate-fade-in" id="contact-success-banner">
                ✓ Message transmitted successfully! Our regional route designer will email you within 4 hours.
              </div>
            )}
          </form>
        </div>

      </div>

    </div>
  );
};
