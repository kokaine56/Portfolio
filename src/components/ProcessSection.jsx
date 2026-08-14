import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Cpu, Gauge, Send, CheckCircle2 } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function ProcessSection({ isReducedMotion }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      phase: 'PHASE_01 // BLUEPRINT',
      title: 'Concept & Brand Architecture',
      desc: 'Before code or video timelines, we lock in your distinct positioning, content hooks, visual language, and user conversion paths. We eliminate guesswork upfront.',
      deliverable: 'Visual direction, narrative outline, technical stack roadmap.',
      icon: GitBranch
    },
    {
      num: '02',
      phase: 'PHASE_02 // RAPID SPRINT',
      title: 'Interactive Build & Rough Cuts',
      desc: 'I don’t hide behind static decks for weeks. You receive live staging URLs running real code and initial video rough cuts to validate real rhythm immediately.',
      deliverable: 'Live web staging link, early video edits with initial audio sync.',
      icon: Cpu
    },
    {
      num: '03',
      phase: 'PHASE_03 // SURGICAL POLISH',
      title: 'Motion Tuning & Sound Mastering',
      desc: 'Where good projects become unforgettable. I dial in 60fps micro-animations, mobile touch responsiveness, kinetic typography, multi-layer SFX, and Lighthouse performance.',
      deliverable: '90+ Lighthouse score, final color grade, mastered audio, responsive audit.',
      icon: Gauge
    },
    {
      num: '04',
      phase: 'PHASE_04 // DEPLOYMENT',
      title: 'Production Cutover & Launch',
      desc: 'Flawless launch execution. I manage domain routing, zero-downtime hosting deployment, social aspect ratio exports (16:9 & 9:16), and live performance monitoring.',
      deliverable: 'Live website deployment, full ProRes/H.264 video master files.',
      icon: Send
    }
  ];

  return (
    <section 
      id="process" 
      className="relative bg-bone text-bone-ink py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-grid-bone border-b border-bone-dark/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-bone-dark/40 gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cobalt tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              <span>SECTION // 03.EXECUTION_LIFECYCLE</span>
            </div>
            <h2 className="font-display font-black tracking-tight text-3xl sm:text-5xl lg:text-6xl text-[#14141C]">
              HOW REAL WORK<br className="hidden sm:inline" /> GETS SHIPPED.
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs sm:text-sm text-bone-muted leading-relaxed">
            Four disciplined steps from initial blueprint to live production cutover. Direct collaboration, rapid milestones, zero fluff.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isHovered = activeStep === idx;

            return (
              <motion.div
                key={step.num}
                onClick={() => {
                  playClick();
                  setActiveStep(idx);
                }}
                onMouseEnter={() => {
                  setActiveStep(idx);
                }}
                className={`p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative ${
                  isHovered 
                    ? 'bg-white shadow-xl border-cobalt ring-1 ring-cobalt/30 sm:-translate-y-1.5' 
                    : 'bg-white/60 hover:bg-white/80 border-bone-dark/40 hover:border-bone-dark/70'
                }`}
              >
                <div>
                  {/* Top Step Badge */}
                  <div className="flex items-center justify-between font-mono mb-4">
                    <span className="text-3xl font-display font-black text-cobalt">
                      {step.num}
                    </span>
                    <div className="p-2 rounded-lg bg-bone-dark/20 text-ink">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="font-mono text-[10px] font-bold text-cobalt uppercase tracking-wider mb-2">
                    {step.phase}
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-ink mb-2.5 leading-snug">
                    {step.title}
                  </h3>

                  <p className="font-sans text-sm text-bone-ink/80 leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                {/* Deliverable Box */}
                <div className="pt-4 border-t border-bone-dark/20 font-mono text-xs">
                  <div className="text-bone-muted text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-cobalt" />
                    <span>OUTPUT DELIVERABLE</span>
                  </div>
                  <div className="text-ink font-medium text-[11px] leading-snug">
                    {step.deliverable}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Process Guarantee Banner */}
        <div className="mt-10 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-ink text-bone font-mono text-xs flex flex-col sm:flex-row items-center justify-between gap-4 border border-ink/20 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-chartreuse animate-pulse flex-shrink-0" />
            <div>
              <span className="text-white font-bold">DIRECT COLLABORATION: </span>
              <span className="text-bone/80">Continuous async updates, direct staging links, and transparent milestones.</span>
            </div>
          </div>
          <a
            href="#contact"
            onClick={() => playClick()}
            className="px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobalt-hover text-white text-xs font-semibold whitespace-nowrap transition-colors min-h-[40px] flex items-center justify-center w-full sm:w-auto"
          >
            DISCUSS YOUR PROJECT →
          </a>
        </div>

      </div>
    </section>
  );
}
