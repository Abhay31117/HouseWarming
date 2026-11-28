import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative z-20 px-3 sm:px-4 py-2 w-full max-w-md sm:max-w-xl mx-auto"
    >
      <div
        className="relative rounded-3xl p-5 sm:p-7 border border-[#e2c585]/70 shadow-[0_12px_35px_rgba(74,53,37,0.1)] text-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url('/backgrounds/countdown-bg.jpg')` }}
      >
        {/* Soft Warm Overlay */}
        <div className="absolute inset-0 bg-[#2f1f14]/55 backdrop-blur-[2px] pointer-events-none" />

        <div className="relative z-10 text-white">
          <p className="font-cinzel text-[10px] sm:text-xs tracking-[0.25em] text-[#fad77b] uppercase font-bold mb-3">
            COUNTDOWN TO OUR NEW HOME
          </p>

          <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center p-2 sm:p-3 rounded-2xl bg-[#fffefb]/15 border border-[#e2c585]/40 backdrop-blur-md"
              >
                <span className="font-serif font-bold text-xl sm:text-3xl text-[#fffdfa] leading-none">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-sans text-[8px] sm:text-[10px] tracking-wider text-[#fad77b] font-medium mt-1">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
