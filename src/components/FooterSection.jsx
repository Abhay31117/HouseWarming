import React from 'react';
import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';

export default function FooterSection({ footer, onOpenShare }) {
  return (
    <footer className="relative z-20 pt-6 pb-8 text-center flex flex-col items-center">
      {/* Warm Gratitude Note directly from the card */}
      <div className="mb-6 px-4">
        <p className="font-hindi text-base sm:text-xl text-[#8c6729] font-bold tracking-wide">
          {footer.closingHeading}
        </p>
        <p className="font-hindi text-xs sm:text-sm text-[#9b6f1e] mt-1 font-semibold">
          {footer.closingScript}
        </p>
      </div>

      {/* Share Invitation Button */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onOpenShare}
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f4eed9] hover:bg-[#eae1c5] text-[#6b4c1b] border-2 border-[#d4a956] font-hindi text-xs sm:text-sm font-bold tracking-wide shadow-[0_4px_16px_rgba(179,133,43,0.15)] transition-all cursor-pointer mb-8"
      >
        <Share2 className="w-4 h-4 text-[#8c6729]" />
        <span>आमंत्रण शेयर करें (Share Invitation)</span>
      </motion.button>

      {/* Branding */}
      <div className="pt-4 border-t border-[#e8dfcb]/80 w-full max-w-xs">
        <p className="text-[10px] tracking-[0.2em] text-[#8c6729]/80 uppercase font-sans">
          Powered By{' '}
          <a
            href={footer.brandUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline hover:text-[#5c4214] transition-colors"
          >
            {footer.brand}
          </a>
        </p>
      </div>
    </footer>
  );
}
