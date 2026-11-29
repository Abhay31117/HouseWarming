import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Home, Sun, Utensils, Sparkles } from 'lucide-react';

export default function ItinerarySection({ itinerary }) {
  const getIcon = (type) => {
    switch (type) {
      case 'flame':
        return <Flame className="w-5 h-5 text-[#b30f0f]" />;
      case 'home':
        return <Home className="w-5 h-5 text-[#8c6729]" />;
      case 'sun':
        return <Sun className="w-5 h-5 text-[#d97706]" />;
      case 'feast':
        return <Utensils className="w-5 h-5 text-[#616d48]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#8c6729]" />;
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
        <div className="flex flex-col items-center text-center mb-5">
          <img
            src="/decor/pot-1.png"
            alt="Traditional Kalash"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain mb-2 select-none"
          />
          <h2 className="font-hindiTitle text-xl sm:text-2xl font-bold text-[#2f1f14]">
            पूजा एवं कार्यक्रम विवरण
          </h2>
          <p className="font-hindi text-xs sm:text-sm text-[#9b6f1e] mt-0.5 font-bold">
            14 दिसंबर 2026 (सोमवार) • प्रातः 10:00 बजे से
          </p>
        </div>

        {/* Ceremonial Event Card */}
        {itinerary.length === 1 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl bg-[#fbf9f4] border border-[#ede3cf] shadow-xs"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f6efe2] border border-[#e2c585]/70 flex items-center justify-center mb-3 shadow-2xs">
              {getIcon(itinerary[0].icon)}
            </div>
            <span className="inline-block px-4 py-1 rounded-full bg-[#f4eed9] border border-[#e2c585]/70 text-[#8c6729] font-hindi font-bold text-xs sm:text-sm shadow-2xs mb-2">
              {itinerary[0].time}
            </span>
            <h3 className="font-hindi font-bold text-base sm:text-lg text-[#3d2b1f]">
              {itinerary[0].title}
            </h3>
            <p className="font-hindi text-xs sm:text-sm text-[#735e4e] mt-1.5 max-w-sm mx-auto leading-relaxed">
              {itinerary[0].desc}
            </p>
          </motion.div>
        ) : (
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
                <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#f6efe2] border-2 border-[#d4a956] flex items-center justify-center shadow-xs">
                  {getIcon(item.icon)}
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f4eed9] border border-[#e2c585]/60 text-[#8c6729] font-hindi font-bold text-[11px] sm:text-xs">
                    {item.time}
                  </span>
                  <h3 className="font-hindi font-bold text-sm sm:text-base text-[#3d2b1f] mt-1">
                    {item.title}
                  </h3>
                  <p className="font-hindi text-xs sm:text-sm text-[#735e4e] mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
