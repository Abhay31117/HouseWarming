import React from 'react';
import { motion } from 'framer-motion';

export default function GallerySection({ gallery }) {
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
          <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.25em] text-[#8c6729] uppercase font-bold">
            MEMORIES & SANCTUARY
          </span>
          <h2 className="font-cinzel text-base sm:text-xl font-bold tracking-[0.14em] text-[#2f1f14] uppercase mt-0.5">
            GLIMPSE OF OUR NEW HOME
          </h2>
        </div>

        {/* 2x2 Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {gallery.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl overflow-hidden border border-[#ede3cf] bg-[#fbf9f4] shadow-xs transition-all"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#e8dfcb]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#3d2b1f]">
                  {item.title}
                </h3>
                <p className="font-sans text-[11px] sm:text-xs text-[#735e4e] mt-0.5 leading-snug">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
