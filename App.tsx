
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Services from './pages/Services';
import Fleet from './pages/Fleet';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Packages />} />
            <Route path="/services" element={<Services />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/guides" element={<Services />} /> {/* Reusing services for guides in this mock */}
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Simple Footer */}
        <footer className="bg-charcoal text-white/50 py-12 px-6 lg:pb-12 pb-32">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald to-ocean bg-clip-text text-transparent block mb-2">
                LankaVoyage
              </span>
              <p className="text-sm max-w-xs">Connecting travelers with the heart and soul of Sri Lanka since 2012.</p>
            </div>
            <div className="flex gap-8 text-sm font-bold">
              <span className="hover:text-emerald cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-emerald cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-emerald cursor-pointer transition-colors">Cookies</span>
            </div>
            <div className="text-xs">
              © 2024 LankaVoyage Travels. All rights reserved.
            </div>
          </div>
        </footer>

        <FloatingWhatsApp />
      </div>
    </Router>
  );
};

export default App;
