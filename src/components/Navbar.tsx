import React, { useState } from 'react';
import { Compass, Heart, BarChart3, User, LogOut, Menu, X, ChevronDown, ShieldCheck, Globe, Coins, Settings } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    wishlist,
    compareTours,
    currency,
    setCurrency,
    language,
    setLanguage,
    user,
    logout,
    login
  } = useAppState();

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState<boolean>(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState<boolean>(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState<boolean>(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState<boolean>(false);

  // Quick action to sign in as Admin for demo purposes
  const handleQuickAdmin = () => {
    login('admin@zenith.com', 'Administrator', true);
    setCurrentPage('admin');
  };

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'packages', label: 'Tours' },
    { id: 'trekking', label: 'Trekking' },
    { id: 'car-rental', label: 'Car Rental' },
    { id: 'calendar', label: 'Calendar' }
  ];

  const secondaryMenuItems = [
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Blog' },
    { id: 'reviews', label: 'Guest Reviews' },
    { id: 'faq', label: 'FAQs' },
    { id: 'contact', label: 'Contact Us' }
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 text-slate-800" id="main-navigation-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setCurrentPage('home')} id="navbar-brand-logo">
            <div className="w-10 h-10 bg-emerald-900 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform" id="logo-icon-box">
              <Compass className="w-5.5 h-5.5 text-emerald-50" />
            </div>
            <div>
              <span className="font-display font-black text-lg tracking-wider text-emerald-950 block uppercase leading-none">Zenith</span>
              <span className="font-display font-medium text-[9px] tracking-widest text-emerald-700 uppercase">Horizon Adventures</span>
            </div>
          </div>

          {/* Desktop Primary Nav */}
          <div className="hidden lg:flex items-center gap-6" id="navbar-desktop-menu">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`font-display text-xs font-bold uppercase tracking-widest transition-all py-2 cursor-pointer ${
                  currentPage === item.id ? 'text-emerald-900 border-b-2 border-emerald-900' : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* "Explore More" Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                className="font-display text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-emerald-900 flex items-center gap-1 cursor-pointer py-2"
                id="navbar-more-dropdown-trigger"
              >
                <span>More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200/80 rounded-2xl shadow-2xl py-2 z-50 animate-fade-in" id="navbar-more-dropdown">
                  {secondaryMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentPage(item.id);
                        setMoreDropdownOpen(false);
                      }}
                      className="w-full text-left font-display text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-emerald-900 hover:bg-slate-50 px-4 py-2.5 transition-all block cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="border-t border-slate-100 my-1" />
                  <button
                    onClick={() => {
                      setCurrentPage('privacy');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full text-left font-display text-[10px] text-slate-400 hover:text-emerald-900 px-4 py-1.5 transition-all block cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Utility Buttons (Currency, Lang, Wishlist, Compare, Auth) */}
          <div className="hidden lg:flex items-center gap-4" id="navbar-utilities">
            
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                onBlur={() => setTimeout(() => setCurrencyDropdownOpen(false), 200)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-900 flex items-center gap-1.5 cursor-pointer transition-colors"
                id="navbar-currency-selector"
              >
                <Coins className="w-3.5 h-3.5 text-emerald-700" />
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
                  {Object.keys(CURRENCY_RATES).map((code) => (
                    <button
                      key={code}
                      onClick={() => setCurrency(code as any)}
                      className="w-full text-left text-xs text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-3 py-1.5 transition-colors font-mono cursor-pointer font-semibold"
                    >
                      {code} ({CURRENCY_RATES[code as keyof typeof CURRENCY_RATES].symbol})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                onBlur={() => setTimeout(() => setLangDropdownOpen(false), 200)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-900 flex items-center gap-1.5 cursor-pointer transition-colors"
                id="navbar-lang-selector"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-700" />
                <span>{language.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
                  <button onClick={() => setLanguage('en')} className="w-full text-left text-xs text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-3 py-1.5 font-semibold cursor-pointer">English</button>
                  <button onClick={() => setLanguage('ur')} className="w-full text-left text-xs text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-3 py-1.5 font-semibold cursor-pointer">اردو (Urdu)</button>
                  <button onClick={() => setLanguage('zh')} className="w-full text-left text-xs text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-3 py-1.5 font-semibold cursor-pointer">中文 (Chinese)</button>
                </div>
              )}
            </div>

            {/* Wishlist Link */}
            <button
              onClick={() => setCurrentPage('packages', 'wishlist')}
              className="relative p-2 text-slate-500 hover:text-emerald-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              title="My Wishlist"
              id="navbar-wishlist-button"
            >
              <Heart className={`w-4.5 h-4.5 ${wishlist.length > 0 ? 'fill-emerald-700 text-emerald-700' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse" id="wishlist-badge">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Compare Link */}
            <button
              onClick={() => setCurrentPage('packages', 'compare')}
              className="relative p-2 text-slate-500 hover:text-emerald-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              title="Compare Packages"
              id="navbar-compare-button"
            >
              <BarChart3 className="w-4.5 h-4.5" />
              {compareTours.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center" id="compare-badge">
                  {compareTours.length}
                </span>
              )}
            </button>

            {/* User Auth Selector or Quick Admin Portal */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                    className="bg-emerald-50 border border-emerald-200 text-emerald-900 font-display text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer hover:bg-emerald-100/50 transition-colors"
                    id="navbar-user-dropdown-trigger"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>{user.fullName}</span>
                    {user.role === 'admin' && (
                      <span className="bg-emerald-900 text-emerald-50 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">Admin</span>
                    )}
                  </button>
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 text-slate-800">
                      {user.role === 'admin' && (
                        <button
                          onClick={() => setCurrentPage('admin')}
                          className="w-full text-left text-xs text-slate-700 hover:text-emerald-900 hover:bg-slate-50 px-3 py-2 flex items-center gap-1.5 cursor-pointer font-semibold"
                        >
                          <Settings className="w-4 h-4 text-emerald-700" />
                          <span>Admin Panel</span>
                        </button>
                      )}
                      <button
                        onClick={logout}
                        className="w-full text-left text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-3 py-2 flex items-center gap-1.5 cursor-pointer font-semibold"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => login('guest@gmail.com', 'Guest Voyager')}
                    className="text-xs text-slate-600 hover:text-emerald-900 px-2 py-1 cursor-pointer font-bold uppercase tracking-widest"
                    id="navbar-quick-login"
                  >
                    Guest In
                  </button>
                  <button
                    onClick={handleQuickAdmin}
                    className="bg-emerald-900 hover:bg-emerald-850 text-white font-display text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer hover:scale-103 active:scale-95 transition-all shadow-md border border-emerald-800/40"
                    id="navbar-admin-btn"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin Mode</span>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center gap-3" id="navbar-mobile-controls">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-emerald-900 p-2 rounded-xl hover:bg-slate-100 transition-all cursor-pointer"
              id="navbar-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-2 pb-6 space-y-4 shadow-xl" id="navbar-mobile-panel">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left font-display text-xs font-bold uppercase tracking-wider block py-2.5 px-3 rounded-lg hover:bg-slate-50 ${
                  currentPage === item.id ? 'text-emerald-900 bg-emerald-50/55' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            {secondaryMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left font-display text-xs font-bold uppercase tracking-wider block py-2.5 px-3 rounded-lg hover:bg-slate-50 ${
                  currentPage === item.id ? 'text-emerald-900 bg-emerald-50/55' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-150 pt-3 flex items-center justify-between gap-4" id="navbar-mobile-utility-row">
            {/* Currency switcher mobile */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as any)}
              className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none font-mono font-semibold"
            >
              {Object.keys(CURRENCY_RATES).map((code) => (
                <option key={code} value={code}>
                  {code} ({CURRENCY_RATES[code as keyof typeof CURRENCY_RATES].symbol})
                </option>
              ))}
            </select>

            {/* Language mobile */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none font-semibold"
            >
              <option value="en">EN (English)</option>
              <option value="ur">UR (اردو)</option>
              <option value="zh">ZH (中文)</option>
            </select>
          </div>

          <div className="border-t border-slate-150 pt-3" id="navbar-mobile-auth-row">
            {user ? (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600">Logged in as: <strong className="text-slate-900">{user.fullName}</strong></span>
                <button onClick={logout} className="text-rose-600 hover:text-rose-700 text-xs font-bold flex items-center gap-1">
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    login('guest@gmail.com', 'Guest Voyager');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 rounded-xl text-center"
                >
                  Quick Sign In
                </button>
                <button
                  onClick={() => {
                    handleQuickAdmin();
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 bg-emerald-900 hover:bg-emerald-850 text-white font-black text-[10px] uppercase py-2 rounded-xl text-center tracking-widest"
                >
                  Admin Mode
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
