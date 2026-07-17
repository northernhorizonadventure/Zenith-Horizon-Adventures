import React, { useEffect } from 'react';
import { StateProvider, useAppState } from './context/StateContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIChatBot } from './components/AIChatBot';

// Page imports
import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { Packages } from './pages/Packages';
import { SingleTour } from './pages/SingleTour';
import { CarRental } from './pages/CarRental';
import { Trekking } from './pages/Trekking';
import { Departures } from './pages/Departures';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { FAQ } from './pages/FAQ';
import { Policies } from './pages/Policies';
import { Contact } from './pages/Contact';
import { Reviews } from './pages/Reviews';
import { Admin } from './pages/Admin';

const AppContent: React.FC = () => {
  const { currentPage, currentSlug } = useAppState();

  // Automatically scroll to top of window on page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, currentSlug]);

  const renderActivePage = () => {
    // If we have a current slug AND are on packages page, we look up if it matches a tour.
    // If it is 'wishlist' or 'compare', we show the standard Packages catalog (which handles wishlist and compare filters)
    if (currentPage === 'packages' && currentSlug && currentSlug !== 'wishlist' && currentSlug !== 'compare') {
      return <SingleTour />;
    }

    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'destinations':
        return <Destinations />;
      case 'packages':
        return <Packages />;
      case 'car-rental':
        return <CarRental />;
      case 'trekking':
        return <Trekking />;
      case 'calendar':
        return <Departures />;
      case 'blog':
        return <Blog />;
      case 'about':
        return <About />;
      case 'faq':
        return <FAQ />;
      case 'privacy':
      case 'policies':
        return <Policies />;
      case 'contact':
        return <Contact />;
      case 'reviews':
        return <Reviews />;
      case 'admin':
        return <Admin />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 min-h-screen flex flex-col justify-between font-sans selection:bg-emerald-900 selection:text-white" id="zenith-app-root">
      
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Visual Content Area */}
      <main className="flex-1" id="main-content-area">
        {renderActivePage()}
      </main>

      {/* 3. Site Footer */}
      <Footer />

      {/* 4. Floating AI Concierge Chatbot */}
      <AIChatBot />

    </div>
  );
};

export default function App() {
  return (
    <StateProvider>
      <AppContent />
    </StateProvider>
  );
}
