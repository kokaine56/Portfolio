import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function FooterSection({ isReducedMotion }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-bone text-bone-ink py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-bone-dark/40 font-mono text-xs">
      <div className="max-w-7xl mx-auto w-full space-y-8 sm:space-y-12">
        
        {/* Top Footer Strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 sm:pb-8 border-b border-bone-dark/30">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-display font-black text-xl text-ink tracking-tight">KRITI</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-cobalt/10 text-cobalt font-bold">SYS_v2.5</span>
            </div>
            <p className="text-bone-muted text-xs max-w-sm">
              Engineering high-performance web systems and directing high-retention video productions end-to-end.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-ink/80 font-medium">
            <a href="#about" onClick={() => playClick()} className="hover:text-cobalt transition-colors min-h-[36px] flex items-center">01.ABOUT</a>
            <a href="#capabilities" onClick={() => playClick()} className="hover:text-cobalt transition-colors min-h-[36px] flex items-center">02.CAPABILITIES</a>
            <a href="#process" onClick={() => playClick()} className="hover:text-cobalt transition-colors min-h-[36px] flex items-center">03.PROCESS</a>
            <a href="#contact" onClick={() => playClick()} className="hover:text-cobalt transition-colors min-h-[36px] flex items-center">04.CONTACT</a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-bone-dark/30 hover:bg-bone-dark/60 text-ink font-semibold transition-all min-h-[36px]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Signature & Metadata */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-bone-muted text-[11px]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cobalt" />
            <span>DESIGNED & ENGINEERED WITH "LIVE BUILD" DISCIPLINE</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span>UPTIME: 99.98%</span>
            <span>•</span>
            <span>ALL SYSTEMS OPERATIONAL</span>
            <span>•</span>
            <span>© {currentYear} KRITI</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
