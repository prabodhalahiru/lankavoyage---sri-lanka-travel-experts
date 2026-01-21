
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, MapPin, Search } from 'lucide-react';
import { TOUR_PACKAGES } from '../constants';
import BookingForm from '../components/BookingForm';

const Packages: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Cultural', 'Beach', 'Wildlife', 'Adventure'];

  const filtered = TOUR_PACKAGES.filter(p =>
    (filter === 'All' || p.category === filter) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Tour Packages</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Discover handpicked experiences across the island, from misty mountains to golden shores.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 no-scrollbar">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all ${filter === c ? 'bg-emerald text-white shadow-lg' : 'bg-white text-gray-400 hover:text-charcoal'
                }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search destinations..."
            className="w-full bg-white border border-gray-100 rounded-full py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-emerald outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {filtered.map((pkg, i) => (
          <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={pkg.id}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-50 flex flex-col"
          >
            <div className="relative h-64 overflow-hidden">
              <img src={pkg.image} className="w-full h-full object-cover" alt={pkg.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald bg-white/90 w-fit px-2 py-0.5 rounded mb-2">
                  <MapPin size={10} /> {pkg.duration}
                </div>
                <h3 className="text-2xl font-bold">{pkg.title}</h3>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed">
                {pkg.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {pkg.locations.map(loc => (
                  <span key={loc} className="text-[10px] font-bold bg-gray-50 px-3 py-1 rounded-full text-gray-500">
                    {loc}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-400 block">STARTING AT</span>
                  <span className="text-2xl font-black text-charcoal">${pkg.price}</span>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('booking-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-emerald text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-emerald/90 transition-all active:scale-95"
                >
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div id="booking-section" className="bg-ocean/5 rounded-[3rem] p-8 md:p-16">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black mb-4">Can't find the right package?</h2>
            <p className="text-gray-600 mb-8">Tell us your interests and we'll design a completely custom itinerary just for you.</p>
            <ul className="space-y-4">
              {['Choose your own dates', 'Pick your preferred vehicles', 'Select hand-picked hotels'].map(t => (
                <li key={t} className="flex items-center gap-3 font-bold text-sm text-charcoal">
                  <div className="w-6 h-6 rounded-full bg-emerald flex items-center justify-center text-white">✓</div>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <BookingForm />
        </div>
      </div>
    </div>
  );
};

export default Packages;
