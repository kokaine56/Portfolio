import React, { useState, useEffect } from 'react';
import { Terminal, Volume2, VolumeX, Menu, X, ArrowUpRight, Activity } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function Navbar({ isAudioActive, onToggleAudio, isReducedMotion, onToggleReducedMotion }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Live system clock in UTC
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toTimeString().split(' ')[0] + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { label: '01.ABOUT', href: '#about' },
    { label: '02.CAPABILITIES', href: '#capabilities' },
    { label: '03.PROCESS', href: '#process' },
    { label: '04.CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-2.5 sm:py-3 transition-all duration-300">
      <div 
        className={`max-w-7xl mx-auto rounded-xl transition-all duration-300 border ${
          isScrolled 
            ? 'glass-ink bg-ink/90 border-white/10 shadow-2xl py-2 px-3 sm:px-6' 
            : 'bg-ink/40 border-white/5 backdrop-blur-md py-2.5 px-3 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand & System Kernel Badge */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer focus-visible:ring-2 focus-visible:ring-chartreuse rounded-md p-1 min-h-[44px]"
          >
            <div className="w-8 h-8 rounded-lg bg-ink-surface border border-white/15 flex items-center justify-center text-chartreuse group-hover:border-chartreuse/60 transition-colors shadow-sm flex-shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-display font-bold tracking-tight text-bone text-sm sm:text-base group-hover:text-chartreuse transition-colors">
                  KRITI
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-mono font-medium bg-chartreuse/10 text-chartreuse border border-chartreuse/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-chartreuse animate-pulse" />
                  LIVE
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] font-mono text-ink-muted tracking-wider uppercase">
                BUILDER // WEB & VIDEO
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-xs text-bone/80">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-1.5 rounded-lg hover:text-chartreuse hover:bg-white/5 transition-all focus-visible:text-chartreuse focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls & Actions */}
          <div className="hidden sm:flex items-center gap-3 font-mono text-xs">
            {/* Live Clock */}
            <div className="hidden lg:flex items-center gap-1.5 text-ink-muted bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
              <Activity className="w-3 h-3 text-cobalt" />
              <span>{timeString}</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={() => {
                onToggleAudio();
                playClick();
              }}
              title={isAudioActive ? "Mute interface audio" : "Enable interface sound effects"}
              className={`p-2 rounded-lg border min-w-[36px] min-h-[36px] flex items-center justify-center transition-all ${
                isAudioActive 
                  ? 'bg-chartreuse/10 border-chartreuse/40 text-chartreuse' 
                  : 'bg-white/5 border-white/10 text-ink-muted hover:text-bone hover:border-white/20'
              }`}
              aria-label="Toggle interface audio feedback"
            >
              {isAudioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Let's Build CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 bg-cobalt hover:bg-cobalt-hover text-white font-mono font-medium px-3.5 py-1.5 rounded-lg text-xs transition-all shadow-glow-cobalt hover:scale-[1.02] active:scale-[0.98] min-h-[36px]"
            >
              <span>INITIALIZE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              onClick={() => {
                onToggleAudio();
                playClick();
              }}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-bone text-xs min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle audio"
            >
              {isAudioActive ? <Volume2 className="w-4 h-4 text-chartreuse" /> : <VolumeX className="w-4 h-4 text-ink-muted" />}
            </button>
            <button
              onClick={() => {
                playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-bone min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-chartreuse" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Touch-First with 44px targets) */}
        {mobileMenuOpen && (
          <div className="sm:hidden pt-3 pb-2 border-t border-white/10 mt-2.5 space-y-1.5 font-mono text-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center px-3 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-bone hover:text-chartreuse transition-colors min-h-[44px]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-ink-muted">{timeString}</span>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center gap-1 bg-cobalt text-white px-4 py-2.5 rounded-lg text-xs font-semibold min-h-[44px]"
              >
                LET'S BUILD <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
