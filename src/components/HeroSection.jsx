import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ data }) {
  const { header } = data;

  return (
    <section className="relative z-20 pt-4 pb-2 text-center flex flex-col items-center">
      {/* Sacred Om / Ganesha Inscription */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#f8f2e6] to-[#eee2cd] border border-[#d4a956]/70 flex items-center justify-center shadow-[0_4px_16px_rgba(179,133,43,0.18)] mb-3"
      >
        <img
          src="/decor/om.png"
          alt="Lord Ganesha Inscription"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain select-none"
        />
      </motion.div>

      {/* Shri Ganesh Inscription */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-2"
      >
        <p className="font-hindi text-sm sm:text-base tracking-[0.2em] text-[#8c6729] font-bold">
          {header.symbol}
        </p>
      </motion.div>

      {/* Main Title: शुभ गृह प्रवेश */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-1"
      >
        <h2 className="font-hindiTitle text-2xl sm:text-3xl text-[#9b6f1e] tracking-wide font-normal">
          {header.titleMain}
        </h2>
        <h1 className="font-hindiTitle text-4xl sm:text-6xl text-[#2f1f14] font-bold tracking-tight -mt-1 drop-shadow-xs">
          {header.titleScript}
        </h1>
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.25em] text-[#8c6729] uppercase mt-1">
          {header.titleSub}
        </p>
      </motion.div>

      {/* Sacred Ganesha Shloka Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-4 px-5 py-3.5 rounded-2xl bg-[#fffefb]/90 border border-[#e2c585]/70 shadow-xs max-w-md mx-auto backdrop-blur-xs"
      >
        <p className="font-hindi text-base sm:text-lg text-[#3d2b1f] font-bold leading-relaxed tracking-wide">
          {header.shayariLine1}
        </p>
        <p className="font-hindi text-base sm:text-lg text-[#7e5718] font-bold leading-relaxed tracking-wide">
          {header.shayariLine2}
        </p>
      </motion.div>

      {/* Ornamental Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.5 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="my-3 flex justify-center w-full max-w-xs"
      >
        <img
          src="/decor/line.png"
          alt="Ornamental Divider"
          className="w-48 sm:w-64 h-auto object-contain opacity-85 select-none"
        />
      </motion.div>
    </section>
  );
}
