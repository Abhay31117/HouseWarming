import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ data }) {
  const { header, heroImage } = data;

  return (
    <section className="relative z-20 pt-4 pb-2 text-center flex flex-col items-center">
      {/* Sacred Om Symbol */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#f8f2e6] to-[#eee2cd] border border-[#d4a956]/60 flex items-center justify-center shadow-[0_4px_16px_rgba(179,133,43,0.15)] mb-3"
      >
        <img
          src="/decor/om.png"
          alt="Sacred Om Symbol"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain select-none"
        />
      </motion.div>

      {/* Divine Blessings Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-1 px-4 max-w-lg"
      >
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.2em] text-[#8c6729] uppercase font-semibold">
          {header.blessingText}
        </p>
        <p className="font-serif italic text-base sm:text-lg text-[#4a3525] font-medium">
          {header.deityAndFamily}
        </p>
        <p className="font-sans text-xs sm:text-sm text-[#735e4e] tracking-wide">
          {header.invitationLine}
        </p>
      </motion.div>

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-3 sm:mt-4"
      >
        <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold tracking-[0.18em] text-[#2f1f14] uppercase leading-tight drop-shadow-xs">
          {header.titleMain}
        </h1>
        <p className="font-script text-4xl sm:text-6xl text-[#9b6f1e] -mt-1 sm:-mt-2 font-normal tracking-wide">
          {header.titleScript}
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
