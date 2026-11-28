import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share2, Copy, Check, MessageSquare } from 'lucide-react';

export default function ShareModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://shubh-nivas-housewarming.goinvity.com/';

  const shareText = "We cordially invite you and your family to our House Warming Ceremony (Gruhapravesham Pooja) at Green Valley Homes, Mangalore. Please join us in our happiness: ";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + currentUrl)}`;
    window.open(url, '_blank');
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(currentUrl)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2b1f14]/60 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-sm rounded-3xl bg-[#fffefb] p-6 border border-[#e8dfcb] shadow-2xl z-10 text-center"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#735e4e] hover:bg-[#f6efe2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f6efe2] border border-[#e2c585]/40 mb-3 text-[#8c6729]">
              <Share2 className="w-6 h-6" />
            </div>

            <h3 className="font-cinzel text-lg font-bold text-[#2f1f14] uppercase">
              Share Invitation
            </h3>
            <p className="font-sans text-xs text-[#735e4e] mt-1 mb-4">
              Invite friends & family to our House Warming Ceremony
            </p>

            {/* QR Code Container */}
            <div className="p-3 bg-[#fbf9f4] border border-[#ede3cf] rounded-2xl inline-block shadow-inner mb-4">
              <img
                src={qrUrl}
                alt="Invitation QR Code"
                className="w-36 h-36 rounded-lg object-contain mx-auto"
              />
              <p className="font-sans text-[10px] text-[#8c6729] font-medium mt-1">
                Scan to open on mobile
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsAppShare}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-sm font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Share via WhatsApp</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyLink}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#f4eed9] hover:bg-[#eae1c5] text-[#6b4c1b] border border-[#e2c585]/60 font-sans text-sm font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#8c6729]" />
                    <span>Copy Invitation Link</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
