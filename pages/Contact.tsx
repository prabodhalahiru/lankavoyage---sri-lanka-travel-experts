
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import BookingForm from '../components/BookingForm';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-black mb-8">Get In Touch</h1>
          <p className="text-gray-500 text-lg mb-12">Have questions? We're here to help you plan your perfect Sri Lankan journey. Contact us via any channel below.</p>
          
          <div className="space-y-8 mb-12">
            {[
              { icon: <Phone className="text-emerald" />, title: 'Call / WhatsApp', content: '+94 77 123 4567' },
              { icon: <Mail className="text-ocean" />, title: 'Email Address', content: 'hello@lankavoyage.com' },
              { icon: <MapPin className="text-sunset" />, title: 'Our Office', content: '123 Beach Road, Mirissa, Sri Lanka' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-400 text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-xl font-bold text-charcoal">{item.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h4 className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-6">Follow Our Journeys</h4>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button key={i} className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-charcoal hover:bg-emerald hover:text-white transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <BookingForm />
          
          <div className="mt-12 rounded-[2.5rem] overflow-hidden shadow-xl h-64 border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.423719056263!2d80.45070281476774!3d5.936551895699313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae113f848520265%3A0x633630f9a2e8c28!2sMirissa%20Beach!5e0!3m2!1sen!2slk!4v1652175043254!5m2!1sen!2slk" 
              className="w-full h-full border-0" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
