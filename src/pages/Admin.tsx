import React, { useState } from 'react';
import { ShieldCheck, Calendar, DollarSign, Users, FileText, Plus, Trash2, Ban } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { Tour, Vehicle, BlogPost, Booking } from '../types';

export const Admin: React.FC = () => {
  const {
    tours,
    setTours,
    vehicles,
    setVehicles,
    bookings,
    setBookings,
    subscribers,
    currency
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'tours-cms' | 'vehicles-cms' | 'subscribers'>('dashboard');
  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;

  // Real-time calculated statistics
  const totalBookingsCount = bookings.length;
  const rawRevenue = bookings.reduce((sum, b) => sum + (b.paymentInfo.amountPaid || 0), 0);
  const totalRevenueConverted = Math.round(rawRevenue * curr.rate);
  const activeToursCount = tours.length;
  const activeVehiclesCount = vehicles.length;
  const newsletterCount = subscribers.length;

  // New Tour CMS Form state
  const [newTourTitle, setNewTourTitle] = useState<string>('');
  const [newTourDest, setNewTourDest] = useState<string>('hunza');
  const [newTourPrice, setNewTourPrice] = useState<number>(1200);
  const [newTourDays, setNewTourDays] = useState<number>(5);
  const [newTourType, setNewTourType] = useState<string>('sightseeing');
  const [newTourDesc, setNewTourDesc] = useState<string>('');

  const handleAddTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTourTitle || !newTourDesc) return;

    const newTour: Tour = {
      id: 'tour_' + Date.now(),
      title: newTourTitle,
      slug: newTourTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newTourDesc,
      destinationId: newTourDest,
      destinationName: newTourDest.toUpperCase(),
      durationDays: newTourDays,
      priceUSD: newTourPrice,
      adventureType: newTourType as any,
      difficulty: 'moderate',
      featured: true,
      rating: 4.8,
      reviewCount: 1,
      maxGroupSize: 12,
      availableSpots: 12,
      season: 'summer',
      images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'],
      nextDepartures: ['Aug 15, 2026'],
      included: ['Wilderness Lead Guides', 'Full Board Homestays', 'SUV transport'],
      excluded: ['Flights', 'Altitude tips'],
      itinerary: [
        { day: 1, title: 'Arrival and Briefing', description: 'Meet with mountain designers at team base.' },
        { day: 2, title: 'Active Trails exploration', description: 'Acclimatize trekking near ancient fortresses.' }
      ],
      highlights: ['Scenic drive', 'Glacial lake walk']
    };

    setTours(prev => [...prev, newTour]);

    // Reset Form
    setNewTourTitle('');
    setNewTourDesc('');
    setNewTourPrice(1200);
    setNewTourDays(5);
  };

  const handleDeleteTour = (id: string) => {
    setTours(prev => prev.filter(t => t.id !== id));
  };

  // New Vehicle CMS Form state
  const [newCarName, setNewCarName] = useState<string>('');
  const [newCarType, setNewCarType] = useState<string>('suv');
  const [newCarPrice, setNewCarPrice] = useState<number>(150);
  const [newCarTrans, setNewCarTrans] = useState<string>('automatic');

  const handleAddVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCarName) return;

    const newCar: Vehicle = {
      id: 'veh_' + Date.now(),
      name: newCarName,
      type: newCarType as any,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      pricePerDayUSD: newCarPrice,
      transmission: newCarTrans as any,
      features: ['Full high clearance chassis', 'Roof baggage racks', 'Air conditioner cooling'],
      seats: 7,
      specs: {
        engine: '2.8L Turbo Diesel',
        clearance: '220mm',
        drivetrain: '4WD'
      },
      fuelType: 'diesel',
      available: true
    };

    setVehicles(prev => [...prev, newCar]);

    setNewCarName('');
    setNewCarPrice(150);
  };

  const handleDeleteVehicle = (id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const handleCancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-12 animate-fade-in font-sans" id="admin-view-wrapper">
      
      {/* Header with Admin Mode indicator */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 max-w-7xl mx-auto border-b border-slate-200 pb-6" id="admin-header">
        <div className="text-left space-y-1">
          <span className="text-[10px] bg-emerald-900 text-white font-display font-black uppercase tracking-widest px-2.5 py-1 rounded-lg">Administrative Terminal</span>
          <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight leading-none mt-1.5 text-slate-900">Zenith Horizon CMS</h1>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-emerald-850 text-xs font-bold">
          <ShieldCheck className="w-4.5 h-4.5 text-emerald-800" />
          <span>Simulated Backend Engine Active</span>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2 max-w-7xl mx-auto border-b border-slate-200 pb-1" id="admin-tabs">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-5 py-3 text-xs font-bold font-display uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
            activeTab === 'dashboard' ? 'border-emerald-900 text-emerald-900 font-black' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Operations Log
        </button>
        <button
          onClick={() => setActiveTab('tours-cms')}
          className={`px-5 py-3 text-xs font-bold font-display uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
            activeTab === 'tours-cms' ? 'border-emerald-900 text-emerald-900 font-black' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Tours CMS
        </button>
        <button
          onClick={() => setActiveTab('vehicles-cms')}
          className={`px-5 py-3 text-xs font-bold font-display uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
            activeTab === 'vehicles-cms' ? 'border-emerald-900 text-emerald-900 font-black' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Vehicles CMS
        </button>
        <button
          onClick={() => setActiveTab('subscribers')}
          className={`px-5 py-3 text-xs font-bold font-display uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
            activeTab === 'subscribers' ? 'border-emerald-900 text-emerald-900 font-black' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Subscribers ({newsletterCount})
        </button>
      </div>

      {/* Dynamic Tab Body */}
      <div className="max-w-7xl mx-auto text-left" id="admin-tab-body">
        
        {/* TAB 1: OPERATIONS LOG & STATS */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-fade-in" id="admin-dashboard-tab">
            
            {/* Stat tiles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" id="dashboard-tiles">
              
              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-2 shadow-sm">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Total Bookings</span>
                  <Calendar className="w-5 h-5 text-emerald-800" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900">{totalBookingsCount}</h3>
                <p className="text-[10px] text-emerald-700 font-bold">✓ Fully authorized payments</p>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-2 shadow-sm">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Total Sales ({currency})</span>
                  <DollarSign className="w-5 h-5 text-emerald-800" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900">{curr.symbol}{totalRevenueConverted}</h3>
                <p className="text-[10px] text-slate-500 font-bold">Based on realtime conversion</p>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-2 shadow-sm">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Active Inventory</span>
                  <Users className="w-5 h-5 text-emerald-800" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900">{activeToursCount + activeVehiclesCount}</h3>
                <p className="text-[10px] text-slate-500 font-bold">{activeToursCount} tours • {activeVehiclesCount} cars</p>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-2 shadow-sm">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Newsletter Subs</span>
                  <FileText className="w-5 h-5 text-emerald-800" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900">{newsletterCount}</h3>
                <p className="text-[10px] text-emerald-700 font-bold font-sans">Verified emails tracked</p>
              </div>

            </div>

            {/* Bookings Ledger table */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm space-y-4" id="bookings-ledger-box">
              <div className="p-6 border-b border-slate-150 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block font-sans">Operational Logs</span>
                  <h3 className="font-display font-bold text-slate-900 text-lg">Active Bookings Log Ledger</h3>
                </div>
                <span className="text-xs text-slate-500 font-mono font-bold">Live Sync Count: {bookings.length} Bookings</span>
              </div>

              {bookings.length === 0 ? (
                <div className="p-12 text-center text-slate-500 text-xs font-bold font-sans">No active bookings recorded in this session. Create a booking on any package or car rental detail page.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-wider font-sans">
                        <th className="py-3.5 px-6">ID / Code</th>
                        <th className="py-3.5 px-6">Traveler Legal Name</th>
                        <th className="py-3.5 px-6">Package Name</th>
                        <th className="py-3.5 px-6">StartDate</th>
                        <th className="py-3.5 px-6">Cost Paid ({currency})</th>
                        <th className="py-3.5 px-6 text-center font-mono">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {bookings.map((booking) => {
                        const amountPaidConverted = Math.round(booking.paymentInfo.amountPaid * curr.rate);
                        return (
                          <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-4 px-6 font-mono font-bold text-emerald-900">{booking.bookingCode}</td>
                            <td className="py-4 px-6 font-bold text-slate-900">{booking.travelerInfo.fullName}</td>
                            <td className="py-4 px-6 truncate max-w-[200px]">{booking.itemName}</td>
                            <td className="py-4 px-6 font-mono">{booking.startDate}</td>
                            <td className="py-4 px-6 font-bold text-emerald-800">{curr.symbol}{amountPaidConverted}</td>
                            <td className="py-4 px-6 text-center">
                              <button
                                onClick={() => handleCancelBooking(booking.id)}
                                className="bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 rounded-lg flex items-center gap-1 mx-auto transition-all cursor-pointer border border-rose-200"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                <span>Cancel Booking</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: TOURS CMS */}
        {activeTab === 'tours-cms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in" id="tours-cms-tab">
            
            {/* Create Tour Form (Column Span 5) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 text-left">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">Interactive Inventory</span>
                <h3 className="font-display font-bold text-slate-900 text-lg">Add New Expedition</h3>
              </div>

              <form onSubmit={handleAddTourSubmit} className="space-y-4" id="admin-add-tour-form">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">Tour Title / Package Name</label>
                  <input
                    type="text"
                    required
                    value={newTourTitle}
                    onChange={(e) => setNewTourTitle(e.target.value)}
                    placeholder="E.g. Fairy Meadows Luxury Wilderness Retreat"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Territory ID</label>
                    <select
                      value={newTourDest}
                      onChange={(e) => setNewTourDest(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white cursor-pointer font-bold"
                    >
                      <option value="hunza">Hunza Valley</option>
                      <option value="skardu">Skardu</option>
                      <option value="fairy-meadows">Fairy Meadows</option>
                      <option value="deosai">Deosai</option>
                      <option value="naran">Naran & Kaghan</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Adventure Style</label>
                    <select
                      value={newTourType}
                      onChange={(e) => setNewTourType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white cursor-pointer font-bold"
                    >
                      <option value="trekking">Trekking Expedition</option>
                      <option value="cultural">Cultural Safari</option>
                      <option value="jeep-safari">Jeep Safari</option>
                      <option value="sightseeing">Sightseeing</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Cost (USD)</label>
                    <input
                      type="number"
                      required
                      value={newTourPrice}
                      onChange={(e) => setNewTourPrice(parseInt(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white font-bold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Duration (Days)</label>
                    <input
                      type="number"
                      required
                      value={newTourDays}
                      onChange={(e) => setNewTourDays(parseInt(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">Description Narrative</label>
                  <textarea
                    required
                    value={newTourDesc}
                    onChange={(e) => setNewTourDesc(e.target.value)}
                    placeholder="Summarize landmarks, altitudes, and stays..."
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white resize-none text-left font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
                  id="admin-tour-submit"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Tour to Inventory</span>
                </button>
              </form>
            </div>

            {/* List and Delete of existing tours (Column Span 7) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm space-y-4">
              <div className="p-6 border-b border-slate-150 bg-slate-50">
                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block">Inventory Ledgers</span>
                <h3 className="font-display font-bold text-slate-900 text-lg">Active Tours Catalog</h3>
              </div>

              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto" id="admin-tours-list">
                {tours.map((t) => (
                  <div key={t.id} className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-all font-medium animate-none">
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-slate-900 text-sm line-clamp-1">{t.title}</h4>
                      <p className="text-[10px] text-slate-500">Territory: {t.destinationName} • Rate: <span className="font-bold text-emerald-800">${t.priceUSD}</span> • Duration: {t.durationDays} Days</p>
                    </div>
                    
                    <button
                      onClick={() => handleDeleteTour(t.id)}
                      className="p-2.5 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white rounded-xl transition-all cursor-pointer border border-rose-200"
                      title="Delete Tour"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: VEHICLES CMS */}
        {activeTab === 'vehicles-cms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in" id="vehicles-cms-tab">
            
            {/* Create Vehicle Form (Column Span 5) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 text-left font-medium">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block font-sans">Transit Fleet Managers</span>
                <h3 className="font-display font-bold text-slate-900 text-lg">Add New Vehicle</h3>
              </div>

              <form onSubmit={handleAddVehicleSubmit} className="space-y-4" id="admin-add-car-form">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">Model Name</label>
                  <input
                    type="text"
                    required
                    value={newCarName}
                    onChange={(e) => setNewCarName(e.target.value)}
                    placeholder="E.g. Mitsubishi Pajero Turbo 4x4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Vehicle Type</label>
                    <select
                      value={newCarType}
                      onChange={(e) => setNewCarType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white cursor-pointer font-bold"
                    >
                      <option value="suv">Expedition SUV</option>
                      <option value="luxury">Luxury Premium</option>
                      <option value="van">Group Van</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Transmission</label>
                    <select
                      value={newCarTrans}
                      onChange={(e) => setNewCarTrans(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white cursor-pointer font-bold"
                    >
                      <option value="automatic">Automatic</option>
                      <option value="manual">Manual 4x4 lock</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">Daily Rental Rate (USD)</label>
                  <input
                    type="number"
                    required
                    value={newCarPrice}
                    onChange={(e) => setNewCarPrice(parseInt(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-900 focus:bg-white font-bold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-display font-black text-xs uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 shadow-md"
                  id="admin-vehicle-submit"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Fleet Vehicle</span>
                </button>
              </form>
            </div>

            {/* List of existing vehicles (Column Span 7) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm space-y-4">
              <div className="p-6 border-b border-slate-150 bg-slate-50">
                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block font-sans">Fleet Ledgers</span>
                <h3 className="font-display font-bold text-slate-900 text-lg">Active Fleet Listings</h3>
              </div>

              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto" id="admin-vehicles-list">
                {vehicles.map((v) => (
                  <div key={v.id} className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-all font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-10 rounded overflow-hidden">
                        <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-display font-bold text-slate-900 text-sm">{v.name}</h4>
                        <p className="text-[10px] text-slate-500 font-bold">Class: {v.type.toUpperCase()} • Daily Rate: <span className="font-bold text-emerald-850">${v.pricePerDayUSD}</span> • Trans: {v.transmission}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleDeleteVehicle(v.id)}
                      className="p-2.5 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white rounded-xl transition-all cursor-pointer border border-rose-200"
                      title="Delete Car"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: SUBSCRIBERS LIST */}
        {activeTab === 'subscribers' && (
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm animate-fade-in" id="subscribers-tab">
            <div className="p-6 border-b border-slate-150 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block font-sans">Audience Logs</span>
                <h3 className="font-display font-bold text-slate-900 text-lg">Registered Newsletter Bulletin Emails</h3>
              </div>
              <span className="text-xs text-slate-500 font-mono font-bold">Count: {newsletterCount} Subscribers</span>
            </div>

            {subscribers.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-xs font-bold">No email subscribers logged. Subscribe to the newsletter in the footer of any page.</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {subscribers.map((email, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-all font-medium">
                    <span className="font-mono text-sm text-slate-700">{email}</span>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Active Subscriber
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
