import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageSquareCode } from 'lucide-react';
import { useAppState } from '../context/StateContext';

export const FAQ: React.FC = () => {
  const { faqs } = useAppState();
  const [activeId, setActiveId] = useState<string | null>(faqs[0].id);

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-12 font-sans" id="faq-view-wrapper">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="faq-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest flex items-center justify-center gap-1"><HelpCircle className="w-4 h-4 text-emerald-700" /> Voyager Queries Support</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Frequently Asked Questions</h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          Get transparent, detailed responses regarding high-altitude fitness prep, visa logistics, mountaineering gear checklists, and refund conditions.
        </p>
      </div>

      {/* Accordion list */}
      <div className="max-w-3xl mx-auto space-y-3.5 text-left" id="faq-accordion-container">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            id={`faq-row-${faq.id}`}
          >
            <button
              onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-bold text-sm tracking-wide text-slate-800 hover:text-emerald-900 transition-colors cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ml-4 ${activeId === faq.id ? 'rotate-180 text-emerald-800' : ''}`} />
            </button>

            {activeId === faq.id && (
              <div className="px-6 pb-6 pt-2 text-xs text-slate-600 leading-relaxed border-t border-slate-200 font-medium animate-fade-in">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
