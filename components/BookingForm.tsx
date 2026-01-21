
import React, { useState } from 'react';
import { Calendar, Users, MapPin, Send } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const BookingForm: React.FC<{ initialTour?: string }> = ({ initialTour = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    tour: initialTour,
    date: '',
    persons: '2',
    pickup: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Booking Request*%0A%0A*Name:* ${formData.name}%0A*Tour:* ${formData.tour}%0A*Date:* ${formData.date}%0A*Persons:* ${formData.persons}%0A*Pickup:* ${formData.pickup}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-xl space-y-4 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Full Name</label>
          <input
            required
            type="text"
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Tour Package</label>
          <input
            type="text"
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all"
            placeholder="e.g. Hill Country Tour"
            value={formData.tour}
            onChange={(e) => setFormData({ ...formData, tour: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              required
              type="date"
              className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Travelers</label>
          <div className="relative">
            <Users className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              required
              type="number"
              min="1"
              className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all"
              value={formData.persons}
              onChange={(e) => setFormData({ ...formData, persons: e.target.value })}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Pickup Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              required
              type="text"
              className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all"
              placeholder="Hotel or Airport Name"
              value={formData.pickup}
              onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase">Extra Notes</label>
          <textarea
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald outline-none transition-all resize-none h-24"
            placeholder="Any special requirements?"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-emerald text-white font-bold py-3 md:py-4 text-sm md:text-base rounded-xl flex items-center justify-center gap-2 hover:bg-emerald/90 transition-all shadow-lg active:scale-95"
      >
        <Send size={18} />
        Send WhatsApp Booking
      </button>
      <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
        Secure & Direct Communication
      </p>
    </form>
  );
};

export default BookingForm;
