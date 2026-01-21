
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Shield, Award, Clock, Star, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TOUR_PACKAGES } from '../constants';
import BookingForm from '../components/BookingForm';

const Home: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://cdn.pixabay.com/photo/2020/02/20/13/17/elephants-4864736_1280.jpg"
            className="w-full h-full object-cover scale-110"
            alt="Sri Lanka Scenery"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-coconut" />
        </div>

        <div className="relative z-10 px-6 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest mb-6 border border-white/30">
              Welcome to the Pearl of the Indian Ocean 🇱🇰
            </span>
            <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Discover Sri Lanka with <span className="text-emerald">Trusted Experts</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Fully trained guides, professional drivers, and customized tour packages tailored for your perfect getaway.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tours" className="bg-emerald text-white px-8 py-4 rounded-full font-bold shadow-2xl hover:bg-emerald/90 transition-all flex items-center justify-center gap-2">
                Explore Packages <ChevronRight size={20} />
              </Link>
              <button onClick={() => window.scrollTo({ top: document.getElementById('booking')?.offsetTop, behavior: 'smooth' })} className="bg-white text-charcoal px-8 py-4 rounded-full font-bold shadow-2xl hover:bg-gray-100 transition-all">
                Plan Your Trip
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlights */}
      <section className="px-6 -mt-12 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: <Shield className="text-emerald" />, label: 'Licensed Guides' },
            { icon: <Award className="text-ocean" />, label: 'Premium Fleet' },
            { icon: <Clock className="text-sunset" />, label: '24/7 Support' },
            { icon: <Star className="text-yellow-400" />, label: 'Top Rated' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl shadow-lg text-center flex flex-col items-center gap-2"
            >
              {stat.icon}
              <span className="font-bold text-sm text-charcoal">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Tours */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-xs font-black text-emerald uppercase tracking-[0.2em] mb-2">Our Best Deals</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Popular Experiences</h3>
          </div>
          <Link to="/tours" className="text-charcoal font-bold flex items-center gap-2 hover:text-emerald transition-colors">
            View All <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOUR_PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={pkg.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={pkg.title} />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-emerald">
                  {pkg.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-gray-400 text-xs font-bold mb-2">
                  <Clock size={14} /> {pkg.duration}
                </div>
                <h4 className="text-lg font-bold mb-4 line-clamp-1">{pkg.title}</h4>
                <div className="flex items-center justify-between">
                  <div className="text-charcoal">
                    <span className="text-xs block text-gray-400 font-bold uppercase">From</span>
                    <span className="text-xl font-black">${pkg.price}</span>
                  </div>
                  <Link to="/tours" className="bg-emerald/10 text-emerald p-3 rounded-2xl group-hover:bg-emerald group-hover:text-white transition-all">
                    <ChevronRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking CTA Section */}
      <section id="booking" className="py-20 px-6 bg-charcoal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-ocean/10 rounded-full blur-3xl -ml-32 -mb-32" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              Ready to Plan Your <span className="text-emerald">Dream Trip?</span>
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Fill out the form and our experts will get in touch via WhatsApp within minutes to customize your perfect Sri Lankan experience.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Custom Itineraries', text: 'Tailored exactly to your preferences and pace.' },
                { title: 'Local Insights', text: 'Visit hidden gems that common tourists miss.' },
                { title: 'Safe & Verified', text: 'Licensed drivers and fully insured vehicles.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Map className="text-emerald" size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg mb-1">{item.title}</h5>
                    <p className="text-white/50 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </div>
  );
};

export default Home;
