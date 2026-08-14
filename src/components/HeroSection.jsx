import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowDown, Cpu, Zap, Code2, Film, Sparkles, ShieldCheck } from 'lucide-react';
import { playClick, playCompileBeep } from '../utils/sound';

const HEADLINE_TARGET = "I BUILD SITES & DIRECT MEDIA THAT SHIPS.";
const CHAR_SET = "ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789!<>_#/@&";

export default function HeroSection({ isReducedMotion }) {
  const [scrambledText, setScrambledText] = useState(isReducedMotion ? HEADLINE_TARGET : "");
  const [isCompiled, setIsCompiled] = useState(isReducedMotion);

  // Kinetic Scramble / Compile Effect
  useEffect(() => {
    if (isReducedMotion) {
      setScrambledText(HEADLINE_TARGET);
      setIsCompiled(true);
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setScrambledText(() => {
        return HEADLINE_TARGET.split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return HEADLINE_TARGET[index];
            }
            return CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)];
          })
          .join("");
      });

      if (iteration % 3 === 0) {
        playCompileBeep(820 + iteration * 22);
      }

      if (iteration >= HEADLINE_TARGET.length) {
        clearInterval(interval);
        setIsCompiled(true);
      }

      iteration += 1 / 2;
    }, 40);

    return () => clearInterval(interval);
  }, [isReducedMotion]);

  const bootLogs = [
    { tag: 'INIT', msg: 'Core runtime mounted (React 18 + Vite)', status: 'OK', color: 'text-chartreuse' },
    { tag: 'WEB_SYS', msg: 'Full-stack web architecture initialized (Edge / Headless)', status: 'ONLINE', color: 'text-cobalt' },
    { tag: 'VIDEO', msg: 'Cinematic video render pipeline active (High-retention)', status: 'READY', color: 'text-chartreuse' },
    { tag: 'MOTION', msg: 'GPU transform acceleration locked (60fps target)', status: 'ACTIVE', color: 'text-chartreuse' },
    { tag: 'DISCIPLINE', msg: 'End-to-end execution: Conception to live deployment', status: 'LOCKED', color: 'text-coral' }
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] sm:min-h-screen bg-ink text-bone flex flex-col justify-between pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-grid-ink overflow-hidden"
    >
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/4 -left-48 w-80 sm:w-96 h-80 sm:h-96 bg-cobalt/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-80 sm:w-96 h-80 sm:h-96 bg-chartreuse/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 scanline-overlay pointer-events-none opacity-20" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center my-auto z-10">
        
        {/* Eyebrow / System status */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5 sm:mb-8 font-mono text-xs"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-chartreuse shadow-sm">
            <Cpu className="w-3.5 h-3.5" />
            <span>ARCHITECTURE // LIVE_BUILD</span>
          </span>
          <span className="hidden sm:inline-block text-ink-muted">|</span>
          <span className="text-ink-muted text-[11px] sm:text-xs">ZERO TEMPLATES • PURE EXECUTION</span>
        </motion.div>

        {/* Kinetic Headline */}
        <div className="mb-6 sm:mb-8">
          <h1 
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.02] sm:leading-[0.95] max-w-5xl text-bone break-words"
            aria-label={HEADLINE_TARGET}
          >
            <span className="block text-bone">{scrambledText || HEADLINE_TARGET}</span>
          </h1>
        </div>

        {/* Positioning Statement & Narrative Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: isReducedMotion ? 0 : 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start"
        >
          {/* Left Column: Sharp Bio Statement & CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <p className="text-base sm:text-xl lg:text-2xl text-bone/90 font-sans font-light leading-relaxed">
              I am <span className="font-semibold text-white">Kriti</span> — an independent builder who bridges high-performance web development and high-impact cinematic video production. I design, code, and direct everything end-to-end so brands command attention and ship without friction.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <a
                href="#contact"
                onClick={() => playClick()}
                className="inline-flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-hover text-white font-mono font-semibold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-glow-cobalt hover:scale-[1.02] active:scale-[0.98] min-h-[48px]"
              >
                <Zap className="w-4 h-4 text-chartreuse" />
                <span>LET'S BUILD SOMETHING</span>
              </a>

              <a
                href="#capabilities"
                onClick={() => playClick()}
                className="inline-flex items-center justify-center gap-2 bg-ink-surface hover:bg-ink-subtle text-bone font-mono font-medium px-5 py-3.5 rounded-xl text-xs sm:text-sm border border-white/15 transition-all hover:border-chartreuse/50 min-h-[48px]"
              >
                <Code2 className="w-4 h-4 text-ink-muted" />
                <span>EXPLORE CAPABILITIES</span>
              </a>
            </div>

            {/* Quick Stat Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-white/10 font-mono text-xs">
              <div className="p-2.5 sm:p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="text-chartreuse font-bold text-sm sm:text-base lg:text-lg">WEB DEV</div>
                <div className="text-ink-muted text-[10px] sm:text-[11px]">End-to-End Build</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="text-cobalt font-bold text-sm sm:text-base lg:text-lg">VIDEO</div>
                <div className="text-ink-muted text-[10px] sm:text-[11px]">High-Impact Pacing</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white font-bold text-sm sm:text-base lg:text-lg">100%</div>
                <div className="text-ink-muted text-[10px] sm:text-[11px]">Single Builder Flow</div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Build Terminal Window */}
          <div className="lg:col-span-5 w-full mt-2 lg:mt-0">
            <div className="glass-ink rounded-xl border border-white/15 overflow-hidden shadow-2xl">
              {/* Terminal Title Bar */}
              <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-ink-darker/90 border-b border-white/10 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-coral/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-chartreuse/80" />
                  <span className="ml-1.5 sm:ml-2 text-ink-muted font-semibold text-[11px] sm:text-xs">kriti_live_build.sh</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-chartreuse">
                  <span className="w-1.5 h-1.5 rounded-full bg-chartreuse animate-pulse" />
                  <span>COMPILING</span>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="p-3.5 sm:p-5 font-mono text-xs space-y-2.5 sm:space-y-3 bg-[#0C0C12]/95 min-h-[190px] sm:min-h-[220px]">
                <div className="text-ink-muted text-[10px] sm:text-[11px]">
                  # SYSTEM_BOOT_SEQUENCE: KRITI_ENVIRONMENT
                </div>

                {bootLogs.map((log, index) => (
                  <motion.div
                    key={log.tag}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: isReducedMotion ? 0 : 0.3 + index * 0.1 }}
                    className="flex items-start gap-2 text-[11px] sm:text-xs"
                  >
                    <span className={`px-1 py-0.5 rounded text-[9px] sm:text-[10px] font-bold bg-white/5 border border-white/10 ${log.color}`}>
                      [{log.tag}]
                    </span>
                    <span className="text-bone/80 flex-1">{log.msg}</span>
                    <span className="text-[9px] sm:text-[10px] text-ink-muted hidden xs:inline">{log.status}</span>
                  </motion.div>
                ))}

                <div className="pt-1.5 flex items-center text-chartreuse terminal-cursor text-[11px] sm:text-xs">
                  <span>&gt; ready: awaiting next high-impact build</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-6 sm:pt-8 text-xs font-mono text-ink-muted border-t border-white/5 z-10">
        <span className="flex items-center gap-2 text-[11px] sm:text-xs">
          <span className="text-chartreuse font-bold">00</span> // SCROLL TO INITIALIZE REVEAL
        </span>
        <a 
          href="#about"
          onClick={() => playClick()}
          className="flex items-center gap-1.5 hover:text-chartreuse transition-colors min-h-[36px]"
          aria-label="Scroll down to About section"
        >
          <span>PROCEED</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
