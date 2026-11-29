import React, { useState, useEffect } from 'react';
import { invitationData } from './data/invitationData';
import RibbonDoorIntro from './components/RibbonDoorIntro';
import AudioPlayer from './components/AudioPlayer';
import FloatingPetals from './components/FloatingPetals';
import BotanicalAccents from './components/BotanicalAccents';
import HeroSection from './components/HeroSection';
import HostsSection from './components/HostsSection';
import HighlightsCard from './components/HighlightsCard';
import CountdownTimer from './components/CountdownTimer';
import ItinerarySection from './components/ItinerarySection';
import VenueSection from './components/VenueSection';
import GallerySection from './components/GallerySection';
import ContactCard from './components/ContactCard';
import FooterSection from './components/FooterSection';
import ShareModal from './components/ShareModal';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleCompleteIntro = () => {
    setIntroComplete(true);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleStartMusic = () => {
    setIsMusicPlaying(true);
  };

  const toggleMusic = () => {
    setIsMusicPlaying(prev => !prev);
  };

  return (
    <div className="relative min-h-screen bg-[#ede6d9] text-[#2f1f14] selection:bg-[#e2c585] selection:text-[#2f1f14] font-sans overflow-x-hidden">
      {/* Interactive Grand Ribbon Cutting Gatekeeper */}
      {!introComplete && (
        <RibbonDoorIntro
          onComplete={handleCompleteIntro}
          onStartMusic={handleStartMusic}
        />
      )}

      {/* Textured Plaster Wall Background Layer */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat opacity-85"
        style={{ backgroundImage: `url('/backgrounds/offwhite-wall-bg.jpg')` }}
      />

      {/* Ambient Floating Marigold Petals & Sacred Leaves */}
      <FloatingPetals />

      {/* Botanical Corner Accents */}
      <BotanicalAccents />

      {/* Pinned Audio Controls */}
      <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-40">
        <AudioPlayer
          isPlaying={isMusicPlaying}
          onToggle={toggleMusic}
        />
      </div>

      {/* Main Single-Column Invitation Container */}
      <main className="relative z-10 w-full max-w-xl mx-auto pt-2 sm:pt-4 pb-4 px-2 sm:px-4 space-y-4">
        {/* Divine Blessings & Title */}
        <HeroSection data={invitationData} />

        {/* Hosts & Greeting Card */}
        <HostsSection hosts={invitationData.hosts} />

        {/* Date, Time, Ceremony Highlights */}
        <HighlightsCard
          details={invitationData.eventDetails}
          calendarUrl={invitationData.calendarUrl}
        />

        {/* Live Countdown Timer */}
        <CountdownTimer targetDate={invitationData.eventDateISO} />

        {/* Rituals & Timeline Itinerary */}
        <ItinerarySection itinerary={invitationData.itinerary} />

        {/* Venue, Maps, and Directions */}
        <VenueSection venue={invitationData.venueDetails} />

        {/* Glimpse of Our New Home Gallery */}
        <GallerySection gallery={invitationData.gallery} />

        {/* Hosts & Contact Details from Card */}
        <ContactCard contacts={invitationData.contacts} />

        {/* Footer & Share CTA */}
        <FooterSection
          footer={invitationData.footer}
          onOpenShare={() => setIsShareOpen(true)}
        />
      </main>

      {/* Share Drawer / Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}
