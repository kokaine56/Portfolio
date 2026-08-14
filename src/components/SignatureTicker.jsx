import React, { useState, useEffect } from 'react';
import { Terminal, ChevronUp, ChevronDown, Zap } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function SignatureTicker({ isReducedMotion }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  
  // Default to collapsed on phone/mobile screens (< 640px)
  const [isMinimized, setIsMinimized] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 640;
    }
    return false;
  });

  const statusLines = [
    { label: 'STATUS', text: 'AVAILABLE FOR HIGH-IMPACT WEB & VIDEO BUILDS', highlight: 'text-chartreuse' },
    { label: 'DISCIPLINE', text: 'END-TO-END OWNERSHIP: WEB DESIGN • REACT • VIDEO DIRECTION', highlight: 'text-cobalt' },
    { label: 'LIVE_CADENCE', text: 'SHIPPING CONTINUOUS PRODUCTION EXPERIENCES', highlight: 'text-white' },
    { label: 'UPTIME', text: '99.98% SYSTEM RELIABILITY // ZERO SLOWDOWN', highlight: 'text-chartreuse' },
    { label: 'PHILOSOPHY', text: 'LOUD AND CONTROLLED // NO TEMPLATES', highlight: 'text-coral' }
  ];

  useEffect(() => {
    const handleResize = () => {
      // If user hasn't explicitly toggled on mobile, sync with breakpoint
      if (window.innerWidth < 640) {
        setIsMinimized(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isReducedMotion) return;
    const interval = setInterval(() => {
      setCurrentLineIndex((prev) => (prev + 1) % statusLines.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isReducedMotion, statusLines.length]);

  const current = statusLines[currentLineIndex];

  return (
    <aside 
      aria-label="Live system status telemetry"
      className="fixed bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 z-40 max-w-[calc(100vw-20px)] sm:max-w-md pointer-events-auto"
    >
      <div className="glass-ink rounded-xl border border-white/20 shadow-2xl overflow-hidden font-mono text-xs transition-all duration-300">
        
        {/* Top Mini Header — Tappable / Clickable to Toggle */}
        <div 
          onClick={() => {
            playClick();
            setIsMinimized(!isMinimized);
          }}
          className="px-3 py-2 sm:py-1.5 bg-ink-darker/95 border-b border-white/10 flex items-center justify-between cursor-pointer hover:bg-ink-surface transition-colors select-none min-h-[36px] sm:min-h-[32px]"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2 h-2 rounded-full bg-chartreuse animate-pulse flex-shrink-0" />
            <span className="font-bold text-[10px] text-chartreuse tracking-wider uppercase">
              KRITI.TELEMETRY_HUD
            </span>
            <span className="text-[9px] text-ink-muted hidden xs:inline">[LIVE]</span>
          </div>

          <div className="flex items-center gap-1 text-ink-muted text-[10px]">
            <span className="text-[10px] font-medium text-bone/70">
              {isMinimized ? 'EXPAND' : 'COLLAPSE'}
            </span>
            {isMinimized ? <ChevronUp className="w-3.5 h-3.5 text-chartreuse" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </div>
        </div>

        {/* Dynamic Status Content (Expanded View) */}
        {!isMinimized && (
          <div className="p-2.5 sm:p-3 bg-[#0A0A0F]/95 flex items-center sm:items-start gap-2 sm:gap-2.5">
            <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-chartreuse flex-shrink-0" />
            <div className="flex-1 overflow-hidden min-h-[30px] sm:min-h-[36px] flex flex-col justify-center">
              <div className="hidden sm:flex items-center gap-1 text-[9px] text-ink-muted mb-0.5">
                <span>&gt; telemetry://{current.label.toLowerCase()}</span>
              </div>
              <div className={`text-[11px] sm:text-xs font-mono font-medium truncate ${current.highlight}`}>
                {current.text}
              </div>
            </div>
            
            {/* Quick manual cycle button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                playClick();
                setCurrentLineIndex((prev) => (prev + 1) % statusLines.length);
              }}
              title="Next telemetry state"
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-ink-muted hover:text-bone transition-colors min-w-[28px] min-h-[28px] flex items-center justify-center flex-shrink-0"
              aria-label="Cycle next status line"
            >
              <Zap className="w-3 h-3" />
            </button>
          </div>
        )}

      </div>
    </aside>
  );
}
