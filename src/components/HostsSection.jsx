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
        {/* Decorative background blurs */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#e2c585]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#e2c585]/20 rounded-full blur-2xl pointer-events-none" />

        {/* Greeting Banner */}
        <div className="inline-block px-5 py-1.5 rounded-full bg-[#f6efe2] border border-[#e2c585]/70 text-[#8c6729] font-hindi text-xs sm:text-sm tracking-wider font-bold mb-3 shadow-2xs">
          {hosts.greeting}
        </div>

        {/* Subheading */}
        <h2 className="font-hindiTitle text-xl sm:text-2xl font-bold tracking-normal text-[#3d2b1f]">
          {hosts.subHeading}
        </h2>

        {/* Three Invitation Paragraphs directly from the card */}
        <div className="mt-4 space-y-3.5 text-center px-1 sm:px-2">
          {/* Paragraph 1 */}
          <p className="font-hindi text-sm sm:text-base text-[#4a3525] font-semibold leading-relaxed">
            {hosts.para1}
          </p>

          <div className="w-12 h-[1px] bg-[#e2c585] mx-auto opacity-75" />

          {/* Paragraph 2 */}
          <p className="font-hindi text-xs sm:text-sm text-[#5c4a3b] leading-relaxed">
            {hosts.para2}
          </p>

          <div className="w-12 h-[1px] bg-[#e2c585] mx-auto opacity-75" />

          {/* Paragraph 3 */}
          <p className="font-hindi text-sm sm:text-base text-[#7e5718] font-bold leading-relaxed pt-1">
            {hosts.para3}
          </p>
        </div>

        {/* Family Names */}
        {hosts.familyNames && (
          <div className="mt-4 pt-3 border-t border-[#f0e8d8] flex justify-center">
            <span className="font-hindi text-base sm:text-lg font-bold text-[#8c6729] tracking-wider">
              — {hosts.familyNames} —
            </span>
          </div>
        )}
      </div>
    </motion.section>
  );
}
