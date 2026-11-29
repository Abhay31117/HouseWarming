import React from 'react';
import { motion } from 'framer-motion';
import { Phone, PhoneCall } from 'lucide-react';

export default function ContactCard({ contacts }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative z-20 px-3 sm:px-4 py-2 w-full max-w-md sm:max-w-xl mx-auto"
    >
      {/* Auspicious Tagline from the card */}
      <div className="text-center mb-4">
        <p className="font-hindi text-sm sm:text-base text-[#8c6729] font-bold tracking-wide">
          ❖ आपकी उपस्थिति ही हमारा सौभाग्य है। ❖
        </p>
      </div>

      {/* Contact Box from the Card */}
      <div className="relative bg-[#fffefb] rounded-3xl pt-6 pb-5 px-4 sm:px-6 border-2 border-[#d4a956]/90 shadow-[0_8px_30px_rgba(179,133,43,0.12)]">
        {/* Phone Badge at Top Center */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#f4eed9] border-2 border-[#d4a956] flex items-center justify-center shadow-xs">
          <PhoneCall className="w-5 h-5 text-[#8c6729]" />
        </div>

        {/* 2 Contact Columns */}
        <div className="grid grid-cols-2 divide-x divide-[#e8e2d4] pt-1">
          {contacts.map((contact, idx) => (
            <div
              key={contact.phone}
              className={`flex flex-col items-center text-center ${
                idx === 0 ? 'pr-2 sm:pr-4' : 'pl-2 sm:pl-4'
              }`}
            >
              <span className="font-hindi font-bold text-sm sm:text-base text-[#3d2b1f]">
                {contact.name}
              </span>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={contact.telUrl}
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-hindi font-bold text-[#8c6729] hover:text-[#5c4214] transition-colors"
                title={`Call ${contact.name}`}
              >
                <Phone className="w-3.5 h-3.5 fill-[#8c6729] text-[#8c6729]" />
                <span className="tracking-wider">{contact.phone}</span>
              </motion.a>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
