
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Car, Plane, Users, Briefcase, Heart } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Licensed Tour Guides',
      desc: 'Expert guides fluent in multiple languages with deep knowledge of history and culture.',
      icon: <Users size={32} className="text-emerald" />,
      color: 'bg-emerald/10'
    },
    {
      title: 'Airport Transfers',
      desc: 'Hassle-free pickups and drops to and from Colombo International Airport (BIA).',
      icon: <Plane size={32} className="text-ocean" />,
      color: 'bg-ocean/10'
    },
    {
      title: 'Professional Drivers',
      desc: 'Safe, punctual, and friendly drivers with years of experience navigating SL roads.',
      icon: <Car size={32} className="text-sunset" />,
      color: 'bg-sunset/10'
    },
    {
      title: 'Customized Tours',
      desc: 'Tailor-made itineraries based on your interests, budget, and travel style.',
      icon: <MapPin size={32} className="text-emerald" />,
      color: 'bg-emerald/10'
    },
    {
      title: 'Hotel Assistance',
      desc: 'We help you find and book the best stays, from luxury resorts to cozy boutique villas.',
      icon: <Briefcase size={32} className="text-ocean" />,
      color: 'bg-ocean/10'
    },
    {
      title: 'Honeymoon Specials',
      desc: 'Romantic getaways with private dinners, flower decor, and scenic surprises.',
      icon: <Heart size={32} className="text-sunset" />,
      color: 'bg-sunset/10'
    }
  ];

  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Our Services</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Comprehensive travel solutions for a seamless and memorable Sri Lankan adventure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all group"
          >
            <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
              {s.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
            <p className="text-gray-500 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 bg-charcoal rounded-[3rem] p-12 text-white overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <h2 className="text-3xl font-black mb-4 italic">"We make travel simple."</h2>
            <p className="text-white/60">From the moment you land until you say goodbye, our team ensures every detail is perfect. Experience Sri Lanka like a local with the comfort of a VIP.</p>
          </div>
          <button className="bg-emerald text-white px-10 py-4 rounded-full font-bold shadow-2xl shrink-0 hover:bg-emerald/90 transition-all">
            Get a Free Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
