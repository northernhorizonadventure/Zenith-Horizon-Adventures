import React, { useState } from 'react';
import { CalendarDays, User, ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { useAppState } from '../context/StateContext';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const { blogs } = useAppState();
  const [activeTag, setActiveTag] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  // Extract primary tags as categories
  const categories = ['All', 'Travel Guides', 'Heritage', 'Altitude Tips'];

  const filteredBlogs = activeTag === 'All'
    ? blogs
    : blogs.filter(b => b.tags.includes(activeTag) || b.tags[0] === activeTag);

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-12 font-sans" id="blog-view-wrapper">
      
      {/* Conditionally render reading panel or articles list */}
      {selectedArticle ? (
        
        /* FULL TEXT READING PANEL */
        <article className="max-w-3xl mx-auto space-y-8 text-left animate-fade-in" id="blog-reader-panel">
          <button
            onClick={() => setSelectedArticle(null)}
            className="text-slate-500 hover:text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer font-sans"
            id="reader-back-btn"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-800" />
            <span>Back to Articles</span>
          </button>

          <div className="space-y-4" id="reader-meta">
            <span className="bg-emerald-50 text-emerald-850 border border-emerald-200 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest">{selectedArticle.tags[0]}</span>
            <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">{selectedArticle.title}</h1>
            
            <div className="flex items-center gap-4 text-xs text-slate-500 font-bold font-mono">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-emerald-800" /> By {selectedArticle.author.name} ({selectedArticle.author.role})</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><CalendarDays className="w-4 h-4 text-emerald-800" /> Published {selectedArticle.date}</span>
            </div>
          </div>

          <div className="h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-sm" id="reader-cover-img">
            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
          </div>

          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6 font-sans border-t border-slate-200 pt-8" id="reader-body">
            <p className="font-bold text-slate-900 italic text-lg leading-relaxed">{selectedArticle.summary}</p>
            {selectedArticle.content.split('\n\n').map((para, i) => (
              <p key={i} className="font-medium">{para}</p>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-8 flex items-center justify-between" id="reader-footer">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-800 animate-spin-slow" />
              <span className="text-xs text-slate-500 font-bold">Written by Certified Expedition Lead Experts</span>
            </div>
            <button
              onClick={() => setSelectedArticle(null)}
              className="bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-750 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer transition-all"
            >
              Finish Reading
            </button>
          </div>

        </article>

      ) : (

        /* BLOG LIST INDEX */
        <div className="space-y-12" id="blog-index-panel">
          
          {/* Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto" id="blog-header">
            <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">The Mountain Bulletin</span>
            <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight leading-tight text-slate-900">Wilderness & Alpinism Journals</h1>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Explore custom gear inspection guides, high-altitude photography checklists, ancient baltit mythology accounts, and community preservation ethics.
            </p>
          </div>

          {/* Category Tabs bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-white border border-slate-200 p-2 rounded-2xl shadow-sm" id="blog-category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTag(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTag === cat
                    ? 'bg-emerald-900 text-white font-black shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left" id="blog-articles-grid">
            {filteredBlogs.map((article) => (
              <div
                key={article.id}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-emerald-950/40 transition-all duration-300 shadow-sm flex flex-col justify-between group"
                id={`blog-card-${article.id}`}
              >
                <div className="space-y-4">
                  <div className="h-52 overflow-hidden relative">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300" />
                    <span className="absolute top-4 left-4 bg-emerald-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest">
                      {article.tags[0]}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 font-bold">
                      <span>By {article.author.name}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base group-hover:text-emerald-850 transition-colors line-clamp-2">{article.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-medium">{article.summary}</p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedArticle(article)}
                    className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900 py-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Read Journal Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      )}

    </div>
  );
};
