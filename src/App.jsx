import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ProcessSection from './components/ProcessSection';
import CtaSection from './components/CtaSection';
import FooterSection from './components/FooterSection';
import SignatureTicker from './components/SignatureTicker';
import { setSoundEnabled } from './utils/sound';

export default function App() {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Detect prefers-reduced-motion preference automatically
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setIsReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  const handleToggleAudio = () => {
    const nextState = !isAudioActive;
    setIsAudioActive(nextState);
    setSoundEnabled(nextState);
  };

  const handleToggleReducedMotion = () => {
    setIsReducedMotion(!isReducedMotion);
  };

  return (
    <div className="min-h-screen bg-ink text-bone font-sans selection:bg-chartreuse selection:text-ink antialiased">
      {/* Navigation HUD */}
      <Navbar 
        isAudioActive={isAudioActive}
        onToggleAudio={handleToggleAudio}
        isReducedMotion={isReducedMotion}
        onToggleReducedMotion={handleToggleReducedMotion}
      />

      {/* Main Flow: Alternating Ink & Bone rhythm */}
      <main>
        {/* HERO: Ink Background (#14141C) */}
        <HeroSection isReducedMotion={isReducedMotion} />

        {/* ABOUT: Bone Background (#ECE7DD) */}
        <AboutSection isReducedMotion={isReducedMotion} />

        {/* CAPABILITIES: Ink Background (#14141C) */}
        <CapabilitiesSection isReducedMotion={isReducedMotion} />

        {/* PROCESS: Bone Background (#ECE7DD) */}
        <ProcessSection isReducedMotion={isReducedMotion} />

        {/* AVAILABILITY & CTA: Ink Background (#14141C) + Signal Coral */}
        <CtaSection isReducedMotion={isReducedMotion} />
      </main>

      {/* FOOTER: Bone Background (#ECE7DD) */}
      <FooterSection isReducedMotion={isReducedMotion} />

      {/* SIGNATURE ELEMENT: Persistent Live Status Terminal Strip */}
      <SignatureTicker isReducedMotion={isReducedMotion} />
    </div>
  );
}
