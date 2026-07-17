import React from 'react';
import { Award, Compass, Users, Map, ShieldCheck, Flame, Heart } from 'lucide-react';
import { useAppState } from '../context/StateContext';

export const About: React.FC = () => {
  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16 font-sans" id="about-view-wrapper">
      
      {/* Narrative Section */}
      <section className="max-w-4xl mx-auto space-y-6 text-center" id="about-story-section">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Our Legacy Story</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Crafting Alpinism Since 2012</h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto font-medium">
          Zenith Horizon Adventures was founded by a small team of veteran high-altitude climbers, wilderness doctors, and local Gilgiti guides with a single vision: to deliver world-class mountaineering safety and boutique accommodations, while strictly protecting the fragile communities of Northern Pakistan.
        </p>
      </section>

      {/* Philosophy grids */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left" id="about-philosophy-grid">
        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-sm" id="phil-item-1">
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center text-emerald-800">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Ecol-Conscious Mountain Preservation</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            We are zero-plastic certified. All high-altitude camps are strictly low-impact pack-in pack-out operations. 2% of your booking fee goes directly into local village tree-reforestation and glacier-cleaning projects.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-sm" id="phil-item-2">
          <div className="w-12 h-12 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-center text-amber-600">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Porter Equality & Fair Wages</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            We strictly enforce the mountain Porter Code of Conduct: maximum weight guidelines, high-calorie meals, medical-rescue coverage, and pay scales exceeding government thresholds by 25%.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-sm" id="phil-item-3">
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center text-emerald-800">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Cultural Heritage Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            We bypass global conglomerate agents. We source 100% of our supplies, logistics, chefs, porters, and local homestead rooms directly from regional family enterprises in Gilgit-Baltistan and Chitral.
          </p>
        </div>
      </section>

      {/* Achievements visual panel */}
      <section className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center gap-8 shadow-sm text-left" id="about-achievements">
        <div className="w-full md:w-1/3 h-56 rounded-2xl overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=400&q=80"
            alt="Local team of porters and guides"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 space-y-4">
          <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest">Global Affiliations</span>
          <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl">Certified Quality Assurance Partnerships</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Zenith Horizon Adventures is an official licensed tour operator recognized by the Department of Tourist Services, Government of Pakistan (License GB-4921). We hold strategic climate-action partnerships with Sustainable Tourism Pakistan and are active members of the Alpine Club of Pakistan.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-800" id="affil-badges">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span className="font-bold">Licensed High-Altitude Operator</span>
          </div>
        </div>
      </section>

    </div>
  );
};
