import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, ArrowUpRight, Zap, Terminal, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClick, playSuccessChime } from '../utils/sound';

export default function CtaSection({ isReducedMotion }) {
  const [copied, setCopied] = useState(false);
  const contactEmail = "kriti.builds@gmail.com";

  const handleCopy = () => {
    playClick();
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    playSuccessChime();

    if (!isReducedMotion) {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.8 },
        colors: ['#FF5A36', '#2F5DFF', '#C6FF3D']
      });
    }

    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <section 
      id="contact" 
      className="relative bg-ink text-bone py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-grid-ink overflow-hidden border-b border-white/10"
    >
      {/* Background Glows for Signal Coral CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-coral/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 scanline-overlay pointer-events-none opacity-20" />

      <div className="max-w-5xl mx-auto w-full relative z-10 text-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coral/10 border border-coral/30 text-coral font-mono text-xs font-semibold mb-6">
          <Zap className="w-3.5 h-3.5" />
          <span>STATUS: OPEN FOR NEW WEB BUILDS & VIDEO COLLABORATIONS</span>
        </div>

        {/* High-Stakes Headline */}
        <h2 className="font-display font-black tracking-tighter text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-bone mb-6 leading-[0.98] sm:leading-[0.95]">
          LET'S BUILD<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral via-coral to-white">
            SOMETHING REAL.
          </span>
        </h2>

        <p className="max-w-2xl mx-auto font-sans text-base sm:text-xl text-bone/80 leading-relaxed mb-8 sm:mb-10 px-2">
          Need a website that commands attention or high-impact video content that tells your story with cinematic power? Let's initialize your build.
        </p>

        {/* Primary Action Card */}
        <div className="max-w-xl mx-auto glass-ink rounded-2xl border border-white/15 p-5 sm:p-8 shadow-2xl space-y-5 sm:space-y-6 text-left">
          
          <div className="flex items-center justify-between font-mono text-xs text-ink-muted border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-coral" />
              <span>DIRECT_COMMUNICATION_LINK</span>
            </div>
            <span className="text-coral font-bold text-[11px]">HIGH_PRIORITY</span>
          </div>

          {/* Email Copy Trigger */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <div className="flex-1 bg-ink-darker/90 border border-white/10 rounded-xl px-4 py-3.5 font-mono text-xs sm:text-sm text-bone flex items-center justify-between overflow-hidden min-h-[48px]">
              <span className="truncate">{contactEmail}</span>
              <span className="text-[10px] text-ink-muted hidden sm:inline">DIRECT</span>
            </div>

            <button
              onClick={handleCopy}
              className={`px-5 py-3.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-glow-coral min-h-[48px] ${
                copied 
                  ? 'bg-chartreuse text-ink' 
                  : 'bg-coral hover:bg-coral-hover text-white active:scale-95'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>EMAIL COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Mailto Fallback & Schedule Action */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={`mailto:${contactEmail}?subject=Project%20Build%20Inquiry%20-%20Kriti`}
              onClick={() => playClick()}
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-bone text-xs font-mono transition-colors min-h-[44px]"
            >
              <Mail className="w-4 h-4 text-coral" />
              <span>Open in Mail Client</span>
              <ArrowUpRight className="w-3 h-3 text-ink-muted" />
            </a>

            <a
              href="https://cal.com" 
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-bone text-xs font-mono transition-colors min-h-[44px]"
            >
              <Calendar className="w-4 h-4 text-cobalt" />
              <span>Book Strategy Call</span>
              <ArrowUpRight className="w-3 h-3 text-ink-muted" />
            </a>
          </div>

          {/* Direct Channels */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
            <span>CHANNELS:</span>
            <div className="flex items-center gap-4 text-bone">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => playClick()}
                className="hover:text-coral transition-colors flex items-center gap-1.5 p-1 min-h-[36px]"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => playClick()}
                className="hover:text-coral transition-colors flex items-center gap-1.5 p-1 min-h-[36px]"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>X / Twitter</span>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => playClick()}
                className="hover:text-coral transition-colors flex items-center gap-1.5 p-1 min-h-[36px]"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
