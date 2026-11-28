import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Home, Sun, Utensils } from 'lucide-react';

export default function ItinerarySection({ itinerary }) {
  const getIcon = (type) => {
    switch (type) {
      case 'flame':
        return <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-[#b30f0f]" />;
      case 'home':
        return <Home className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
      case 'sun':
        return <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-[#d97706]" />;
      case 'feast':
        return <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-[#616d48]" />;
      default:
        return <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="relative z-20 px-3 sm:px-4 py-3 w-full max-w-md sm:max-w-xl mx-auto"
    >
      <div className="bg-[#fffefb] rounded-3xl p-5 sm:p-7 border border-[#e8e2d4] shadow-[0_12px_35px_rgba(74,53,37,0.06)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <img
            src="/decor/pot-1.png"
            alt="Traditional Kalash"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain mb-2 select-none"
          />
          <h2 className="font-cinzel text-base sm:text-xl font-bold tracking-[0.14em] text-[#2f1f14] uppercase">
            Rituals & Itinerary
          </h2>
          <p className="font-script text-2xl sm:text-3xl text-[#9b6f1e] -mt-1">
            Ceremonial Order of Events
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-[#e8dfcb] ml-4 sm:ml-6 pl-4 sm:pl-6 space-y-6">
          {itinerary.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#f6efe2] border-2 border-[#d4a956] flex items-center justify-center shadow-xs">
                {getIcon(item.icon)}
              </div>

              {/* Event Content */}
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f4eed9] border border-[#e2c585]/50 text-[#8c6729] font-sans font-bold text-[10px] sm:text-xs tracking-wide">
                  {item.time}
                </span>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#3d2b1f] mt-1">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#735e4e] mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
