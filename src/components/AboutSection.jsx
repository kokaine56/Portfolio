import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Film, CheckCircle2, Terminal, ShieldCheck, Sparkles } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function AboutSection({ isReducedMotion }) {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: 'web-dev',
      eyebrow: '01 / WEB ARCHITECTURE',
      title: 'Full Website Design & Development',
      desc: 'I don\'t just design Figma wireframes that get lost in translation. I build interactive, ultra-responsive, performance-optimized websites using modern web standards (React, Tailwind, Framer Motion) that convert visitors into believers.',
      points: [
        'End-to-End Design to Live Production Code',
        'Fluid Micro-Animations & 60fps GPU Motion',
        'Sub-second TTFB, SEO & Lighthouse 90+ Score'
      ],
      icon: Globe,
      tag: 'PRODUCTION WEB'
    },
    {
      id: 'video-prod',
      eyebrow: '02 / CINEMATIC MEDIA',
      title: 'High-Impact Video Production & Editing',
      desc: 'Static pages are only half the battle. I direct, edit, and pace video content designed to command viewer attention, convey technical value, and drive intense brand retention across all platforms.',
      points: [
        'Rhythmic Storyboarding & Narrative Direction',
        'Kinetic Motion Design & Custom Soundscaping',
        'Multi-Platform Formats (Launch Videos, Social, YouTube)'
      ],
      icon: Film,
      tag: 'VISUAL RETENTION'
    }
  ];

  return (
    <section 
      id="about" 
      className="relative bg-bone text-bone-ink py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-grid-bone border-y border-bone-dark/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header with Eyebrow */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-bone-dark/40 gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cobalt tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              <span>SECTION // 01.THE_BUILDER_ETHOS</span>
            </div>
            <h2 className="font-display font-black tracking-tight text-3xl sm:text-5xl lg:text-6xl text-[#14141C]">
              ONE BUILDER.<br className="hidden sm:inline" /> COMPLETE OWNERSHIP.
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs sm:text-sm text-bone-muted leading-relaxed">
            I eliminate the gap between static web designs and video storytelling. When you work with me, the same brain architects the code and directs the visual narrative.
          </p>
        </div>

        {/* Narrative & Deep-dive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Main Story Narrative */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/75 border border-bone-dark/40 shadow-glass-bone">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-ink mb-4">
                No handoff friction. Just pure craft.
              </h3>
              
              <p className="font-sans text-base sm:text-lg text-ink/85 leading-relaxed mb-4">
                Most agencies give you three project managers, a designer who doesn't understand code constraints, and an editor who has never seen the product in action.
              </p>

              <p className="font-sans text-base sm:text-lg text-ink/85 leading-relaxed mb-6">
                I build differently. I take raw concepts and transform them into living web experiences and compelling cinematic video assets that elevate modern brands. Everything is built with intention, speed, and zero fluff.
              </p>

              {/* Code/Architecture Guarantee Pill */}
              <div className="p-4 rounded-xl bg-ink text-bone font-mono text-xs space-y-2 border border-ink/20">
                <div className="flex items-center justify-between text-chartreuse">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>KRITI_MANIFESTO.TXT</span>
                  </span>
                  <span className="text-[10px] text-ink-muted">IMMUTABLE</span>
                </div>
                <div className="text-bone/80 text-[11px] leading-relaxed">
                  &gt; Web engineering + cinematic motion = unforgettable presence.<br />
                  &gt; No generic templates, no sluggish load times.<br />
                  &gt; Shipped work speaks louder than presentations.
                </div>
              </div>
            </div>
          </div>

          {/* 2 Interactive Pillars */}
          <div className="lg:col-span-6 space-y-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activeTab === idx;

              return (
                <motion.div
                  key={pillar.id}
                  onClick={() => {
                    playClick();
                    setActiveTab(idx);
                  }}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-white shadow-xl border-cobalt ring-1 ring-cobalt/30 scale-[1.01]' 
                      : 'bg-white/50 hover:bg-white/80 border-bone-dark/30 hover:border-bone-dark/60'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl transition-colors ${
                        isSelected ? 'bg-cobalt text-white shadow-sm' : 'bg-bone-dark/30 text-ink'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block font-mono text-[10px] font-bold text-cobalt tracking-wider">
                          {pillar.eyebrow}
                        </span>
                        <h4 className="font-display font-bold text-lg sm:text-xl text-ink">
                          {pillar.title}
                        </h4>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-bone-dark/20 text-ink hidden xs:inline">
                      {pillar.tag}
                    </span>
                  </div>

                  <p className="font-sans text-sm text-bone-ink/80 leading-relaxed mb-4">
                    {pillar.desc}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-bone-dark/20">
                    {pillar.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 font-mono text-xs text-ink/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cobalt flex-shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
