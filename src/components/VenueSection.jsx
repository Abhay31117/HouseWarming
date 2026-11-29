import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check } from 'lucide-react';

export default function VenueSection({ venue }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(venue.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#f6efe2] border border-[#e2c585]/50 mb-2">
            <MapPin className="w-6 h-6 text-[#8c6729]" />
          </div>
          <h2 className="font-hindiTitle text-xl sm:text-2xl font-bold text-[#2f1f14]">
            स्थान एवं पता
          </h2>
          <p className="font-hindi font-bold text-base sm:text-lg text-[#7e5718] mt-1">
            {venue.name}
          </p>
          <p className="font-hindi text-sm sm:text-base text-[#5c4a3b] font-semibold max-w-sm mx-auto mt-1 leading-relaxed">
            {venue.address}
          </p>
        </div>

        {/* Action Buttons: Copy Address, Google Maps & Apple Maps */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-5">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4eed9] hover:bg-[#eae1c5] text-[#6b4c1b] border border-[#e2c585]/70 text-xs sm:text-sm font-hindi font-bold tracking-wide transition-all shadow-xs cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">पता कॉपी हो गया!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#8c6729]" />
                <span>पता कॉपी करें</span>
              </>
            )}
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#616d48] hover:bg-[#525e3c] text-white text-xs sm:text-sm font-hindi font-bold tracking-wide transition-all shadow-xs"
          >
            <Navigation className="w-4 h-4" />
            <span>Google Maps पर देखें</span>
          </motion.a>

          {venue.appleMapsUrl && (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={venue.appleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4eed9] hover:bg-[#eae1c5] text-[#3d2b1f] border border-[#e2c585]/70 text-xs sm:text-sm font-hindi font-bold tracking-wide transition-all shadow-xs"
            >
              <MapPin className="w-4 h-4 text-[#8c6729]" />
              <span>Apple Maps</span>
            </motion.a>
          )}
        </div>

        {/* Embedded Google Map pointing to Phagwara */}
        <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-[#e8dfcb] shadow-inner">
          <iframe
            src={venue.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Venue Location Map"
          />
        </div>
      </div>
    </motion.section>
  );
}
