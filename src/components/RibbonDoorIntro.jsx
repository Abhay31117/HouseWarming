import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function RibbonDoorIntro({ onComplete, onStartMusic }) {
  const [isCut, setIsCut] = useState(false);

  const handleCut = () => {
    if (isCut) return;
    setIsCut(true);

    // Audio chime effect using Web Audio API
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3); // A5 note
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      }
    } catch (e) { }

    // Festive Confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e2c585', '#d4a956', '#b30f0f', '#ff4242', '#ffffff']
      });
    } catch (e) { }

    onStartMusic();

    setTimeout(() => {
      onComplete();
    }, 900);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ede6d9] px-4 overflow-hidden select-none"
      >
        {/* Subtle Textured Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-85 pointer-events-none"
          style={{ backgroundImage: `url('/backgrounds/offwhite-wall-bg.jpg')` }}
        />

        {/* Ambient Gold Halo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8cf96]/40 via-transparent to-[#e8cf96]/30 pointer-events-none" />

        {/* Header Text Above Door */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center mb-4 sm:mb-6"
        >
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <span className="h-[1px] w-6 sm:w-10 bg-[#b3852b]/60" />
            <span className="font-cinzel text-xs sm:text-sm tracking-[0.25em] text-[#7e5718] uppercase">
              Auspicious Beginning
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-[#b3852b]/60" />
          </div>
          <h1 className="font-cinzel text-xl sm:text-3xl font-bold tracking-[0.14em] text-[#2f1f14] uppercase leading-tight">
            House Warming Ceremony
          </h1>
          <p className="font-script text-3xl sm:text-5xl text-[#9b6f1e] -mt-1 font-normal tracking-wide">
            Grand Ribbon Cutting
          </p>
        </motion.div>

        {/* Interactive Door & Ribbon Container */}
        <div
          className="relative w-full max-w-md sm:max-w-lg flex items-center justify-center z-20 cursor-pointer group"
          onClick={handleCut}
        >
          {/* Golden glow behind the door */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#e8cf96]/60 via-[#eddcb3]/40 to-transparent rounded-full blur-3xl scale-125 pointer-events-none" />

          {/* Door image with subtle zoom on cut */}
          <motion.div
            animate={
              isCut
                ? { scale: 1.03, filter: 'brightness(1.12)', transition: { duration: 0.8, ease: 'easeOut' } }
                : { scale: 1 }
            }
            className="relative w-full flex items-center justify-center"
          >
            <img
              src="/decor/door-img.png"
              alt="Traditional House Warming Entrance"
              loading="eager"
              fetchpriority="high"
              className="w-full h-auto max-h-[50dvh] sm:max-h-[56dvh] object-contain drop-shadow-[0_24px_50px_rgba(43,31,20,0.35)] select-none pointer-events-none"
            />

            {/* Ceremonial Ribbon across the center */}
            <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-30 pointer-events-none w-screen overflow-visible h-44 sm:h-56">
              {/* Left Ribbon Piece */}
              <motion.div
                initial={{ x: 0, rotate: 0, opacity: 1 }}
                animate={
                  isCut
                    ? {
                        x: '-125%',
                        rotate: -22,
                        scale: 0.95,
                        opacity: 0,
                        transition: { duration: 0.75, ease: [0.32, 0, 0.67, 0] }
                      }
                    : { x: 0, rotate: 0, opacity: 1 }
                }
                className="absolute inset-0 flex items-center justify-center w-full h-full"
              >
                {/* Red Silk Ribbon Band Left */}
                <div
                  className="absolute right-1/2 left-[-100vw] top-1/2 -translate-y-1/2 h-7 sm:h-9 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                  style={{
                    background:
                      'linear-gradient(180deg, #b30f0f 0%, #e61919 28%, #ff4242 48%, #d91414 70%, #990a0a 100%)',
                    borderTop: '2.5px solid #fad77b',
                    borderBottom: '2.5px solid #fad77b'
                  }}
                />
                {/* Ribbon Bow Left */}
                <div
                  className="relative w-full h-full flex items-center justify-center translate-y-[6px]"
                  style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}
                >
                  <img
                    src="/decor/reban.png"
                    alt="Ceremonial Ribbon Left"
                    className="w-full h-full object-contain object-center drop-shadow-[0_14px_35px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </motion.div>

              {/* Right Ribbon Piece */}
              <motion.div
                initial={{ x: 0, rotate: 0, opacity: 1 }}
                animate={
                  isCut
                    ? {
                        x: '125%',
                        rotate: 22,
                        scale: 0.95,
                        opacity: 0,
                        transition: { duration: 0.75, ease: [0.32, 0, 0.67, 0] }
                      }
                    : { x: 0, rotate: 0, opacity: 1 }
                }
                className="absolute inset-0 flex items-center justify-center w-full h-full"
              >
                {/* Red Silk Ribbon Band Right */}
                <div
                  className="absolute left-1/2 right-[-100vw] top-1/2 -translate-y-1/2 h-7 sm:h-9 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                  style={{
                    background:
                      'linear-gradient(180deg, #b30f0f 0%, #e61919 28%, #ff4242 48%, #d91414 70%, #990a0a 100%)',
                    borderTop: '2.5px solid #fad77b',
                    borderBottom: '2.5px solid #fad77b'
                  }}
                />
                {/* Ribbon Bow Right */}
                <div
                  className="relative w-full h-full flex items-center justify-center translate-y-[6px]"
                  style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}
                >
                  <img
                    src="/decor/reban.png"
                    alt="Ceremonial Ribbon Right"
                    className="w-full h-full object-contain object-center drop-shadow-[0_14px_35px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Pulsing "Tap to Cut & Enter" Call to Action */}
        {!isCut && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative z-20 mt-6 sm:mt-8 flex flex-col items-center gap-2 cursor-pointer"
            onClick={handleCut}
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f4eed9]/90 border border-[#e2c585] shadow-[0_4px_16px_rgba(74,53,37,0.12)] backdrop-blur-xs group-hover:bg-[#eae1c5] transition-all">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#b3852b]"></span>
              </span>
              <span className="font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase text-[#3d2b1f]">
                Tap Ribbon to Cut & Enter
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
