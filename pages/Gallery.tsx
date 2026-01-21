
import React from 'react';
import { motion } from 'framer-motion';

const Gallery: React.FC = () => {
  const images = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpzCJKR8BdLzaffz5GXzFMDiYfWoEDDSxfBQ&s', cat: 'Culture' },
    { url: 'https://i0.wp.com/fromsunrisetosunset.com/wp-content/uploads/2018/11/20180911_151859_1200px-min.jpg?ssl=1', cat: 'Beaches' },
    { url: 'https://lankatourdriver.com/wp-content/uploads/2024/06/The-Pros-and-Cons-of-Hiring-A-Tour-Guide-in-Sri-Lanka.webp', cat: 'Wildlife' },
    { url: 'https://overatours.com/wp-content/uploads/2020/02/2-1.jpg', cat: 'Mountains' },
    { url: 'https://bmkltsly13vb.compat.objectstorage.ap-mumbai-1.oraclecloud.com/cdn.dailymirror.lk/media/images/image_1456407546-a1f79585f6.jpg', cat: 'Culture' },
    { url: 'https://www.soulsrilanka.com/image/trip/05/01.jpg', cat: 'Food' },
    { url: 'https://cdn-v2.theculturetrip.com/1220x671/wp-content/uploads/2025/04/shutterstock_2432394461.webp?quality=1', cat: 'Wildlife' },
    { url: 'https://res.cloudinary.com/enchanting/q_70,f_auto,c_fill,g_face/enchanting-web/2023/08/sri-lanka-galle-beaches-3.jpg', cat: 'Beaches' },
  ];

  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Capturing Moments</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">A glimpse into the diverse beauty and vibrant life of Sri Lanka.</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-[2rem] shadow-lg"
          >
            <img
              src={`${img.url}?auto=format&fit=crop&q=80&w=600`}
              alt="Sri Lanka"
              className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <span className="text-white font-bold bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                {img.cat}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
