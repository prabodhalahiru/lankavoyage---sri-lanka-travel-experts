
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Wind, ShieldCheck, Briefcase } from 'lucide-react';
import { VEHICLES } from '../constants';

const Fleet: React.FC = () => {
  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Our Fleet</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Modern, clean, and comfortable vehicles maintained to the highest safety standards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {VEHICLES.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row"
          >
            <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
              <img src={v.image} className="w-full h-full object-cover" alt={v.name} />
            </div>
            <div className="lg:w-1/2 p-10">
              <span className="text-xs font-black text-emerald uppercase tracking-widest mb-2 block">{v.type}</span>
              <h3 className="text-3xl font-bold mb-6">{v.name}</h3>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-charcoal">
                    <Users size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase">Max Capacity</p>
                    <p className="text-sm font-bold">{v.seats} Seats</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-emerald">
                    <Wind size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase">Climate</p>
                    <p className="text-sm font-bold">Dual AC</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {v.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <ShieldCheck size={16} className="text-emerald" />
                    {f}
                  </div>
                ))}
              </div>

              <button className="w-full py-4 bg-charcoal text-white rounded-2xl font-bold shadow-lg hover:bg-charcoal/90 transition-all active:scale-95">
                Book this Vehicle
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Fleet;
