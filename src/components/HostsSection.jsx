import React from 'react';
import { motion } from 'framer-motion';

export default function HostsSection({ hosts }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative z-20 px-3 sm:px-4 py-2 w-full max-w-md sm:max-w-xl mx-auto"
    >
      <div className="relative bg-[#fffefb] rounded-3xl p-5 sm:p-7 border border-[#e8e2d4] shadow-[0_12px_35px_rgba(74,53,37,0.06)] text-center overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#e2c585]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#e2c585]/20 rounded-full blur-2xl pointer-events-none" />

        {/* Greeting Banner */}
        <div className="inline-block px-4 py-1 rounded-full bg-[#f6efe2] border border-[#e2c585]/50 text-[#8c6729] font-cinzel text-[11px] sm:text-xs tracking-[0.25em] font-semibold uppercase mb-3">
          {hosts.greeting}
        </div>

        {/* Subheadings */}
        <h2 className="font-cinzel text-lg sm:text-2xl font-bold tracking-[0.1em] text-[#3d2b1f] uppercase">
          {hosts.subHeading}
        </h2>
        <p className="font-script text-2xl sm:text-4xl text-[#9b6f1e] -mt-1 font-normal tracking-wide">
          {hosts.scriptTagline}
        </p>

        {/* Family Names */}
        <div className="my-4 py-2 border-y border-[#f0e8d8]">
          <span className="font-cinzel text-sm sm:text-lg font-bold tracking-wider text-[#7e5718]">
            {hosts.familyNames}
          </span>
        </div>

        {/* Cordial Message */}
        <p className="font-cormorant italic text-sm sm:text-base text-[#5c4a3b] leading-relaxed max-w-md mx-auto">
          "{hosts.message}"
        </p>
      </div>
    </motion.section>
  );
}
