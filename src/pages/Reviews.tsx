import React, { useState } from 'react';
import { Star, Award, PenTool, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAppState } from '../context/StateContext';

export const Reviews: React.FC = () => {
  const { testimonials, addTestimonial } = useAppState();

  const [fullName, setFullName] = useState<string>('');
  const [packageName, setPackageName] = useState<string>('Hunza Autumn Safari');
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedBanner, setSubmittedBanner] = useState<boolean>(false);

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !text) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addTestimonial({
        fullName,
        packageName,
        rating,
        text,
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        verified: true
      });

      setIsSubmitting(false);
      setSubmittedBanner(true);
      setFullName('');
      setText('');
      
      setTimeout(() => {
        setSubmittedBanner(false);
      }, 4000);
    }, 1000);
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="reviews-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="reviews-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest flex items-center justify-center gap-1.5"><Award className="w-4 h-4 text-emerald-700 animate-pulse" /> Verified Guest Archives</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Reviews from Our Voyagers</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Read genuine, unaltered accounts written by high-altitude mountaineers, nature photographers, and luxury road-safari groups who traveled with our teams.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="reviews-main-grid">
        
        {/* Left Side: Testimonials List (Column Span 7) */}
        <div className="lg:col-span-7 space-y-6" id="reviews-list-panel">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 p-6 rounded-3xl text-left space-y-4 shadow-sm"
              id={`review-card-${idx}`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 shrink-0">
                    <img src={t.image} alt={t.fullName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">{t.fullName}</h4>
                    <p className="text-[10px] text-slate-500">Package: <strong className="text-emerald-800 font-bold">{t.packageName}</strong></p>
                  </div>
                </div>
                
                {/* Verified tag & stars */}
                <div className="text-right space-y-1">
                  <div className="flex gap-0.5" id={`review-stars-${idx}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < t.rating ? 'fill-amber-500 text-amber-500' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  {t.verified && (
                    <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded font-mono">
                      <ShieldCheck className="w-3 h-3 text-emerald-700" /> Verified Guest
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic font-sans font-medium">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Right Side: Post a Review Form (Column Span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm text-left lg:sticky lg:top-24" id="reviews-form-panel">
          <form onSubmit={handlePostReview} className="space-y-4" id="add-review-form">
            <div>
              <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest block flex items-center gap-1">
                <PenTool className="w-3.5 h-3.5 text-emerald-700" /> Voyager feedback
              </span>
              <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl mt-0.5">Submit Your Experience</h3>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500">Your Legal Name</label>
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
              <label className="block text-xs font-bold text-slate-500">Select Expedition Package</label>
              <select
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-850 border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-emerald-800 cursor-pointer"
              >
                <option value="K2 Base Camp Concord Concord Concord">K2 Base Camp Concord Concord Concord</option>
                <option value="Hunza Valley Autumn Foliage Safari">Hunza Valley Autumn Foliage Safari</option>
                <option value="Fairy Meadows & Nanga Parbat base trek">Fairy Meadows & Nanga Parbat base trek</option>
                <option value="Skardu Valley Glacial Expedition">Skardu Valley Glacial Expedition</option>
                <option value="Toyota Land Cruiser Rental Booking">Toyota Land Cruiser Rental Booking</option>
              </select>
            </div>

            {/* Interactive Stars Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500">Your Rating Star Scale</label>
              <div className="flex gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 justify-center" id="stars-selector-row">
                {[1, 2, 3, 4, 5].map((starNum) => (
                  <button
                    key={starNum}
                    type="button"
                    onClick={() => setRating(starNum)}
                    className="p-1.5 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        starNum <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500">Review Message</label>
              <textarea
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Describe your guide's wilderness safety skills, chef's high-altitude meal qualities, or general road safari comfort..."
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none focus:border-emerald-800 resize-none text-left"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-900 hover:bg-emerald-850 disabled:opacity-50 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
              id="submit-review-btn"
            >
              {isSubmitting ? 'Posting Experience...' : 'Publish Experience'}
            </button>

            {submittedBanner && (
              <div className="bg-emerald-55 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-center text-xs font-bold animate-fade-in" id="review-success-banner">
                ✓ Review published! It is displayed on the active wall feed.
              </div>
            )}
          </form>
        </div>

      </div>

    </div>
  );
};
