import React, { useState, useEffect } from 'react';
import { Filter, Star, Heart, BarChart3, Compass, ArrowRight, ShieldAlert, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { Tour } from '../types';

export const Packages: React.FC = () => {
  const {
    currentPage,
    currentSlug,
    setCurrentPage,
    tours,
    wishlist,
    toggleWishlist,
    compareTours,
    toggleCompare,
    currency,
    searchQuery,
    setSearchQuery
  } = useAppState();

  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  // Local states for filtering
  const [durationFilter, setDurationFilter] = useState<string>('');
  const [budgetFilter, setBudgetFilter] = useState<number>(5000);
  const [typeFilter, setTypeFilter] = useState<string>(searchQuery.type || '');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('');
  const [seasonFilter, setSeasonFilter] = useState<string>(searchQuery.season || '');
  const [destFilter, setDestFilter] = useState<string>(searchQuery.destination || '');

  // Synchronize global search queries if set
  useEffect(() => {
    if (searchQuery.destination) setDestFilter(searchQuery.destination);
    if (searchQuery.type) setTypeFilter(searchQuery.type);
    if (searchQuery.season) setSeasonFilter(searchQuery.season);
  }, [searchQuery]);

  const handleResetFilters = () => {
    setDurationFilter('');
    setBudgetFilter(5000);
    setTypeFilter('');
    setDifficultyFilter('');
    setSeasonFilter('');
    setDestFilter('');
    setSearchQuery({ destination: '', type: '', season: '' });
  };

  // Determine which subset of tours to list
  let listedTours = [...tours];

  // If currentSlug is 'wishlist', display only wishlisted items
  if (currentSlug === 'wishlist') {
    listedTours = listedTours.filter(t => wishlist.includes(t.id));
  } else {
    // Apply filters
    listedTours = listedTours.filter(tour => {
      // Destination filter
      if (destFilter && tour.destinationId !== destFilter) return false;
      // Budget filter
      if (tour.priceUSD > budgetFilter) return false;
      // Type filter
      if (typeFilter && tour.adventureType !== typeFilter) return false;
      // Difficulty filter
      if (difficultyFilter && tour.difficulty !== difficultyFilter) return false;
      // Season filter
      if (seasonFilter && tour.season !== seasonFilter) return false;
      // Duration filter
      if (durationFilter) {
        if (durationFilter === 'short' && tour.durationDays > 6) return false;
        if (durationFilter === 'medium' && (tour.durationDays < 7 || tour.durationDays > 10)) return false;
        if (durationFilter === 'long' && tour.durationDays < 11) return false;
      }
      return true;
    });
  }

  // State to toggle comparison sheet overlay
  const [showComparisonSheet, setShowComparisonSheet] = useState<boolean>(false);
  const selectedCompareList = tours.filter(t => compareTours.includes(t.id));

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-12 font-sans" id="packages-view-wrapper">
      
      {/* Page header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto" id="packages-header">
        <span className="text-xs font-black uppercase text-emerald-700 tracking-widest">Horizon Departures</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-slate-900">
          {currentSlug === 'wishlist' ? 'My Saved Expeditions' : 'Bespoke Tour Packages'}
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed font-medium">
          {currentSlug === 'wishlist'
            ? 'Your handpicked selection of extreme trekking trails and high-comfort cultural safaris.'
            : 'Uncover the world\'s most monumental alpine trails. Fully guided with safety backups, premium meals, and luxury stays.'}
        </p>
      </div>

      {/* COMPARISON SHEET POPUP BAR (FLOATING IN CORNER) */}
      {compareTours.length > 0 && (
        <div className="fixed bottom-6 left-6 z-50 bg-white border border-slate-200 p-4 rounded-2xl shadow-2xl flex items-center gap-4 text-left animate-slide-in-left" id="comparison-floater">
          <div>
            <span className="text-[10px] text-emerald-850 font-black uppercase tracking-wider block">Compare Engine</span>
            <p className="text-xs text-slate-800 font-bold">{compareTours.length} of 3 Packages Selected</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowComparisonSheet(true)}
              className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase px-3.5 py-2 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Compare Now
            </button>
            <button
              onClick={() => toggleCompare(compareTours[0])}
              className="p-2 bg-slate-100 text-slate-600 hover:text-slate-950 rounded-xl transition-colors cursor-pointer border border-slate-200"
              title="Clear First"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main filter-list grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="packages-main-grid">
        
        {/* Left Side: Filter Console (Column Span 3) - Skip if showing Wishlist only */}
        {currentSlug !== 'wishlist' && (
          <div className="lg:col-span-3 bg-white border border-slate-200 p-6 rounded-3xl space-y-6 shadow-sm text-left" id="packages-filters-panel">
            <div className="flex items-center justify-between" id="filters-panel-header">
              <span className="text-xs font-black uppercase text-emerald-800 tracking-wider flex items-center gap-1.5">
                <Filter className="w-4 h-4" /> Filter Console
              </span>
              <button
                onClick={handleResetFilters}
                className="text-[10px] text-slate-500 hover:text-emerald-900 flex items-center gap-1 cursor-pointer font-bold"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Price Filter */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <label className="block text-xs font-black uppercase text-slate-500 tracking-widest">Max Budget (USD)</label>
              <div className="flex justify-between text-xs font-mono text-slate-500">
                <span>$500</span>
                <span>${budgetFilter}</span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={budgetFilter}
                onChange={e => setBudgetFilter(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-950"
              />
            </div>

            {/* Adventure Style */}
            <div className="space-y-1.5 border-t border-slate-100 pt-4">
              <label className="block text-xs font-black uppercase text-slate-500 tracking-widest">Adventure Type</label>
              <select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">All Categories</option>
                <option value="cultural">Cultural</option>
                <option value="trekking">Trekking</option>
                <option value="jeep-safari">Jeep Safari</option>
                <option value="sightseeing">Sightseeing</option>
                <option value="expedition">Peak Expedition</option>
              </select>
            </div>

            {/* Trekking Difficulty */}
            <div className="space-y-1.5 border-t border-slate-100 pt-4">
              <label className="block text-xs font-black uppercase text-slate-500 tracking-widest">Difficulty</label>
              <select
                value={difficultyFilter}
                onChange={e => setDifficultyFilter(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">All Levels</option>
                <option value="easy">Easy (Family Road Trips)</option>
                <option value="moderate">Moderate (Day Treks)</option>
                <option value="challenging">Challenging (Alpine Treks)</option>
                <option value="extreme">Extreme Mountaineering</option>
              </select>
            </div>

            {/* Duration Filter */}
            <div className="space-y-1.5 border-t border-slate-100 pt-4">
              <label className="block text-xs font-black uppercase text-slate-500 tracking-widest">Duration</label>
              <select
                value={durationFilter}
                onChange={e => setDurationFilter(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">Any Duration</option>
                <option value="short">Short (1-6 Days)</option>
                <option value="medium">Medium (7-10 Days)</option>
                <option value="long">Expeditions (11+ Days)</option>
              </select>
            </div>

            {/* Season Filter */}
            <div className="space-y-1.5 border-t border-slate-100 pt-4">
              <label className="block text-xs font-black uppercase text-slate-500 tracking-widest">Season</label>
              <select
                value={seasonFilter}
                onChange={e => setSeasonFilter(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-emerald-900 cursor-pointer font-semibold"
              >
                <option value="">Any Season</option>
                <option value="spring">Spring Bloom</option>
                <option value="summer">Summer Alpine</option>
                <option value="autumn">Autumn Foliage</option>
                <option value="winter">Winter Snow</option>
              </select>
            </div>

          </div>
        )}

        {/* Right Side: Packages Grid (Column Span 9) */}
        <div className={`space-y-6 ${currentSlug === 'wishlist' ? 'lg:col-span-12' : 'lg:col-span-9'}`} id="packages-listing-panel">
          
          {listedTours.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-sm" id="tours-empty-state">
              <div className="flex justify-center"><ShieldAlert className="w-12 h-12 text-amber-500 animate-pulse" /></div>
              <h3 className="text-xl font-display font-bold text-slate-900">No Matching Routes Located</h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto font-medium">We couldn't find any active expeditions matching your select filters. Try sliding the budget bar higher or clearing criteria filters.</p>
              <button
                onClick={handleResetFilters}
                className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="packages-cards-grid">
              {listedTours.map((tour) => {
                const isWishlisted = wishlist.includes(tour.id);
                const isCompareSelected = compareTours.includes(tour.id);

                return (
                  <div
                    key={tour.id}
                    className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-emerald-900 hover:shadow-xl transition-all duration-350 shadow-sm flex flex-col group text-left"
                    id={`package-card-${tour.id}`}
                  >
                    {/* Visual Card Top */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={tour.images[0]}
                        alt={tour.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-lg text-emerald-900 text-[10px] font-bold uppercase tracking-widest border border-slate-200">
                        {tour.durationDays} Days / {tour.adventureType}
                      </div>

                      {/* Floating actions */}
                      <div className="absolute top-4 right-4 flex gap-2">
                        {/* Compare checkbox button */}
                        <button
                          onClick={() => toggleCompare(tour.id)}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            isCompareSelected
                              ? 'bg-emerald-900 border-emerald-900 text-white'
                              : 'bg-white/90 border-slate-200 text-slate-700 hover:text-emerald-900'
                          }`}
                          title={isCompareSelected ? "Selected for Compare" : "Select for Compare"}
                        >
                          <BarChart3 className="w-4 h-4" />
                        </button>

                        {/* Wishlist button */}
                        <button
                          onClick={() => toggleWishlist(tour.id)}
                          className="p-2 bg-white/90 border border-slate-200 rounded-xl text-slate-600 hover:text-emerald-900 transition-all cursor-pointer"
                          title="Save to Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-emerald-950 text-emerald-900' : ''}`} />
                        </button>
                      </div>

                      {/* Difficulty Tag */}
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide border border-slate-200 flex items-center gap-1.5 text-slate-800">
                        <span className={`w-2 h-2 rounded-full ${
                          tour.difficulty === 'easy' ? 'bg-emerald-500' :
                          tour.difficulty === 'moderate' ? 'bg-sky-500' :
                          tour.difficulty === 'challenging' ? 'bg-amber-500' : 'bg-rose-500 animate-ping'
                        }`} />
                        <span>{tour.difficulty}</span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest block">{tour.destinationName}</span>
                        <h3 className="font-display font-bold text-slate-900 text-base group-hover:text-emerald-800 transition-colors line-clamp-2">{tour.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-medium">{tour.description}</p>
                      </div>

                      <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-slate-400 uppercase block font-medium">All-Inclusive</span>
                          <span className="text-lg font-display font-black text-slate-900">
                            {curr.symbol}{Math.round(tour.priceUSD * curr.rate)}
                          </span>
                        </div>
                        <button
                          onClick={() => setCurrentPage('packages', tour.slug)}
                          className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer hover:scale-102 transition-all shadow-md"
                        >
                          <span>Explore Route</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* FULL TOUR COMPARISON OVERLAY SHEET */}
      {showComparisonSheet && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" id="comparison-modal-sheet">
          <div className="bg-white border border-slate-200 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-emerald-850 uppercase tracking-widest">Compare Packages Engine</span>
                <h3 className="font-display font-bold text-slate-900 text-lg mt-0.5">Side-by-Side Expedition Matrix</h3>
              </div>
              <button
                onClick={() => setShowComparisonSheet(false)}
                className="text-slate-500 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comparison Matrix Table */}
            <div className="overflow-x-auto p-6" id="comparison-table-container">
              <table className="w-full text-left text-xs text-slate-700" id="compare-table">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 font-black text-slate-900 uppercase tracking-wider">Features Matrix</th>
                    {selectedCompareList.map(t => (
                      <th key={t.id} className="py-4 px-4 font-display font-bold text-slate-900 text-sm max-w-[200px] truncate">{t.title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Territory</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 font-semibold text-emerald-800">{t.destinationName}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">All-Inclusive Price</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 font-black text-emerald-950 text-sm">{curr.symbol}{Math.round(t.priceUSD * curr.rate)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Duration</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 font-semibold">{t.durationDays} Days / {t.durationDays - 1} Nights</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Trekking Difficulty</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 uppercase text-[10px] font-bold">
                        <span className={`px-2.5 py-1 rounded-full ${
                          t.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-700' :
                          t.difficulty === 'moderate' ? 'bg-sky-50 text-sky-700' :
                          t.difficulty === 'challenging' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                        }`}>{t.difficulty}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Max Team Size</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 font-medium">{t.maxGroupSize} spots / group</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Included Inclusions</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4 text-slate-600 text-[11px] leading-relaxed max-w-[200px]">
                        <ul className="space-y-1">
                          {t.included.slice(0, 3).map((inc, index) => (
                            <li key={index} className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /> <span className="truncate font-medium">{inc}</span></li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 font-bold text-slate-500 uppercase tracking-wider">Action</td>
                    {selectedCompareList.map(t => (
                      <td key={t.id} className="py-4 px-4">
                        <button
                          onClick={() => {
                            setCurrentPage('packages', t.slug);
                            setShowComparisonSheet(false);
                          }}
                          className="bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-[10px] uppercase py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-sm"
                        >
                          View package
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
