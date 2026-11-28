import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function AudioPlayer({ isPlaying, onToggle }) {
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Fallback ambient synthesizer using Web Audio API
  const playSynthesizer = useCallback(() => {
    try {
      if (synthRef.current) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // Warm calming frequencies (Indian classical drone scale / tanpura like harmonics)
      const freqs = [146.83, 220.0, 293.66, 440.0];
      const oscillators = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(masterGain);
        osc.start();
        return osc;
      });

      synthRef.current = {
        ctx,
        stop: () => {
          oscillators.forEach(osc => {
            try { osc.stop(); } catch (e) { }
          });
          try { ctx.close(); } catch (e) { }
          synthRef.current = null;
        }
      };
    } catch (e) {
      console.warn('Synth ambience error:', e);
    }
  }, []);

  const stopSynthesizer = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.stop();
    }
  }, []);

  // Initialize Audio
  useEffect(() => {
    const audio = new Audio('/audio/music.mp3');
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  // Handle play / pause toggle
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log('Audio file play fallback to synthesizer:', err);
          playSynthesizer();
        });
      }
    } else {
      audioRef.current.pause();
      stopSynthesizer();
    }
  }, [isPlaying, playSynthesizer, stopSynthesizer]);

  return (
    <motion.button
      id="btn-music-toggle"
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isPlaying ? 'Mute Background Music' : 'Play Background Music'}
      title={isPlaying ? 'Mute traditional music' : 'Play traditional music'}
      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors shadow-[0_4px_14px_rgba(74,53,37,0.22)] cursor-pointer border border-[#e2c585]/60 backdrop-blur-md ${
        isPlaying
          ? 'bg-[#616d48] text-white ring-2 ring-[#b8860b]/40'
          : 'bg-[#616d48]/90 hover:bg-[#525e3c] text-white/95'
      }`}
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 4, repeat: Infinity, ease: 'linear' }
              : { duration: 0.3 }
          }
          className="flex items-center justify-center"
        >
          <Music className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </motion.div>

        {isPlaying && (
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          </span>
        )}
      </div>
    </motion.button>
  );
}
