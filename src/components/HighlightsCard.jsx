import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Home, CalendarPlus } from 'lucide-react';

export default function HighlightsCard({ details, calendarUrl }) {
  const getIcon = (type) => {
    switch (type) {
      case 'calendar':
        return <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
      case 'clock':
        return <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
      case 'home':
        return <Home className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
      default:
        return <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#8c6729]" />;
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative z-20 px-3 sm:px-4 py-2 w-full max-w-md sm:max-w-xl mx-auto"
    >
      <div className="bg-[#fffefb] rounded-3xl p-4 sm:p-6 border border-[#e8e2d4] shadow-[0_10px_35px_rgba(74,53,37,0.06)]">
        {/* 3 Columns */}
        <div className="grid grid-cols-3 divide-x divide-[#e8e2d4]">
          {details.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col items-center text-center px-1 sm:px-3 ${
                idx === 0 ? 'pr-1.5 sm:pr-3' : idx === 2 ? 'pl-1.5 sm:pl-3' : 'px-1.5 sm:px-3'
              }`}
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#f6efe2] border border-[#e2c585]/40 flex items-center justify-center mb-1.5 sm:mb-2 shadow-xs">
                {getIcon(item.icon)}
              </div>
              <span className="text-[9px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#7c6c5a]">
                {item.label}
              </span>
              <p className="font-serif font-semibold text-xs sm:text-base md:text-lg text-[#3d2b1f] mt-0.5 sm:mt-1 leading-snug">
                {item.value}
              </p>
              <p className="font-sans text-[10px] sm:text-xs text-[#7c6c5a] mt-0.5 leading-snug">
                {item.subValue}
              </p>
            </div>
          ))}
        </div>

        {/* Add to Google Calendar Button */}
        {calendarUrl && (
          <div className="mt-4 pt-3.5 border-t border-[#f0e8d8] flex justify-center">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#f4eed9] hover:bg-[#eae1c5] text-[#6b4c1b] border border-[#e2c585]/60 text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-xs"
            >
              <CalendarPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8c6729]" />
              <span>Add to Google Calendar</span>
            </motion.a>
          </div>
        )}
      </div>
    </motion.section>
  );
}
