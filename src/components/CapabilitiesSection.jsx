import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Video, Terminal, ShieldCheck, Film, Code, Sparkles, Layers, Cpu } from 'lucide-react';
import { playClick, playCompileBeep } from '../utils/sound';

export default function CapabilitiesSection({ isReducedMotion }) {
  const [selectedNode, setSelectedNode] = useState(0);

  const capabilities = [
    {
      id: 'web-design-dev',
      code: 'NODE_01',
      title: 'Website Design & Development',
      subtitle: 'Modern Web Architecture & End-to-End Shipping',
      color: 'cobalt',
      accentHex: '#2F5DFF',
      proof: 'Engineered high-performance, responsive websites with sub-second page loads, 60fps micro-animations, and complete design-to-code fidelity.',
      description: 'I design and code web experiences that feel alive. From interactive layouts and bespoke design systems to performant SPA architectures and responsive mobile polish, every build is crafted without generic templates.',
      telemetry: {
        frontendCore: 'React 18 / Vite / Next.js',
        stylingSystem: 'Tailwind CSS / Custom Token Pipelines',
        motionEngine: 'Framer Motion / GPU-Accelerated CSS',
        perfTarget: 'Lighthouse 95+ / Sub-second TTFB',
        accessibility: 'WCAG AA Compliant Focus & Contrast'
      },
      skills: ['React / Vite', 'Tailwind CSS', 'Framer Motion', 'Modern Web Standards', 'Responsive Architecture', 'SEO & Meta Strategy', 'Interactive Prototyping']
    },
    {
      id: 'video-production',
      code: 'NODE_02',
      title: 'High-Impact Video Production & Editing',
      subtitle: 'Cinematic Visuals & High-Retention Narrative',
      color: 'chartreuse',
      accentHex: '#C6FF3D',
      proof: 'Directed and edited high-retention video content, product launch films, and technical breakdowns with precision kinetic typography and sound design.',
      description: 'Video is the most powerful medium for brand impact. I handle the complete post-production and motion design pipeline — delivering videos that hook attention within the first 3 seconds and hold it to the last frame.',
      telemetry: {
        editingSuite: 'Adobe Premiere Pro / DaVinci Resolve',
        motionGraphics: 'After Effects / Kinetic Typography',
        soundPipeline: 'Multi-layer SFX & Audio Mastering',
        colorGrading: 'Custom Color Science & Cinematic LUTs',
        deliveryRatios: '16:9 Desktop & 9:16 Mobile Formats'
      },
      skills: ['Narrative Pacing', 'Kinetic Typography', 'Color Grading', 'Sound Design & Mastering', 'Product Launch Videos', 'Short-form & Long-form Retention', 'Visual Storytelling']
    }
  ];

  const active = capabilities[selectedNode];

  return (
    <section 
      id="capabilities" 
      className="relative bg-ink text-bone py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-grid-ink overflow-hidden border-b border-white/10"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -left-48 w-80 h-80 bg-cobalt/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-48 w-80 h-80 bg-chartreuse/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 scanline-overlay pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-chartreuse tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-chartreuse animate-pulse" />
              <span>SECTION // 02.SYSTEM_CAPABILITIES</span>
            </div>
            <h2 className="font-display font-black tracking-tight text-3xl sm:text-5xl lg:text-6xl text-bone">
              TWO NODES.<br className="hidden sm:inline" /> MAXIMUM VELOCITY.
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs sm:text-sm text-ink-muted leading-relaxed">
            Not a generic service catalog. An interactive inspection of active disciplines and verified execution proof.
          </p>
        </div>

        {/* 2 Interactive Node Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {capabilities.map((cap, idx) => {
            const isSelected = selectedNode === idx;
            const isChartreuse = cap.color === 'chartreuse';

            return (
              <button
                key={cap.id}
                onClick={() => {
                  playClick();
                  playCompileBeep(900 + idx * 120);
                  setSelectedNode(idx);
                }}
                className={`text-left p-5 sm:p-6 rounded-2xl border transition-all relative overflow-hidden group min-h-[140px] ${
                  isSelected
                    ? isChartreuse
                      ? 'bg-chartreuse/10 border-chartreuse text-white shadow-glow-chartreuse ring-1 ring-chartreuse/40'
                      : 'bg-cobalt/15 border-cobalt text-white shadow-glow-cobalt ring-1 ring-cobalt/40'
                    : 'bg-ink-surface/70 hover:bg-ink-subtle border-white/10 hover:border-white/20 text-bone/80'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs mb-3">
                  <span className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                    isSelected 
                      ? isChartreuse ? 'bg-chartreuse text-ink' : 'bg-cobalt text-white' 
                      : 'bg-white/5 text-ink-muted group-hover:text-bone'
                  }`}>
                    {cap.code}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted">
                    {isSelected ? '● ACTIVE INSPECTION' : 'TAP TO INSPECT'}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-bone mb-1">
                  {cap.title}
                </h3>
                
                <p className="font-mono text-xs text-ink-muted">
                  {cap.subtitle}
                </p>

                {/* Indicator bar */}
                <div className={`h-1 w-full mt-4 rounded-full transition-all ${
                  isSelected 
                    ? isChartreuse ? 'bg-chartreuse' : 'bg-cobalt'
                    : 'bg-white/5 group-hover:bg-white/20'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Selected Node Detailed Inspection Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: isReducedMotion ? 0 : 0.3 }}
            className="glass-ink rounded-2xl border border-white/15 p-5 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              
              {/* Left Column: Proof Point & Description */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="flex items-center gap-2 font-mono text-xs text-chartreuse">
                  <Terminal className="w-4 h-4" />
                  <span>INSPECTING_{active.code} // {active.title.toUpperCase()}</span>
                </div>

                {/* Verified Proof Point */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#09090D] border border-white/10 font-mono text-xs sm:text-sm">
                  <div className="text-ink-muted text-[10px] sm:text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-chartreuse" />
                    <span>VERIFIED PROOF POINT</span>
                  </div>
                  <div className="text-bone font-medium leading-relaxed">
                    "{active.proof}"
                  </div>
                </div>

                <p className="font-sans text-base sm:text-lg text-bone/90 leading-relaxed">
                  {active.description}
                </p>

                {/* Skill Chips */}
                <div>
                  <div className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-2.5">
                    // CORE TOOLCHAIN & PROTOCOLS
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    {active.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-bone hover:border-chartreuse/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Live Telemetry Metrics */}
              <div className="lg:col-span-5 bg-ink-darker/90 rounded-xl border border-white/10 p-4 sm:p-6 font-mono text-xs space-y-3.5 sm:space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-ink-muted text-[11px]">
                  <span>NODE_TELEMETRY</span>
                  <span className="text-chartreuse font-semibold">ONLINE (0 LATENCY)</span>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  {Object.entries(active.telemetry).map(([k, v]) => (
                    <div key={k} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/5 pb-2 text-xs">
                      <span className="text-ink-muted uppercase text-[11px]">{k.replace(/([A-Z])/g, '_$1')}</span>
                      <span className="text-bone font-semibold text-left sm:text-right">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 text-ink-muted text-[10px] sm:text-[11px] leading-relaxed">
                  // ALL BUILDS TESTED FOR WCAG AA ACCESSIBILITY AND MULTI-VIEWPORT RESPONSIVENESS.
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
