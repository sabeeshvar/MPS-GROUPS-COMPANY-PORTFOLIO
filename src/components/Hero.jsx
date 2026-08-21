import React from 'react';
import { ArrowRight, Sparkles, Sprout, ShieldCheck, ChevronRight, Leaf, Circle } from 'lucide-react';

export function Hero() {
  // Scattered decorative dots configuration
  const dots = [
    { top: '12%', left: '15%', size: 'w-1.5 h-1.5', color: 'bg-[#fed488]/50', anim: 'animate-particle-1' },
    { top: '18%', left: '82%', size: 'w-2.5 h-2.5', color: 'bg-[#775a19]/35', anim: 'animate-particle-2' },
    { top: '28%', left: '8%', size: 'w-2 h-2', color: 'bg-[#1b3022]/35', anim: 'animate-particle-3' },
    { top: '35%', left: '92%', size: 'w-1.5 h-1.5', color: 'bg-[#fed488]/60', anim: 'animate-particle-1' },
    { top: '48%', left: '12%', size: 'w-2.5 h-2.5', color: 'bg-[#b4cdb8]/45', anim: 'animate-particle-2' },
    { top: '58%', left: '88%', size: 'w-2 h-2', color: 'bg-[#775a19]/40', anim: 'animate-particle-3' },
    { top: '68%', left: '18%', size: 'w-1.5 h-1.5', color: 'bg-[#fed488]/50', anim: 'animate-particle-1' },
    { top: '75%', left: '80%', size: 'w-2.5 h-2.5', color: 'bg-[#1b3022]/30', anim: 'animate-particle-2' },
    { top: '22%', left: '48%', size: 'w-1 h-1', color: 'bg-[#fed488]/40', anim: 'animate-particle-3' },
    { top: '64%', left: '52%', size: 'w-1.5 h-1.5', color: 'bg-[#775a19]/30', anim: 'animate-particle-1' },
  ];

  return (
    <section id="home" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden bg-constellation">
      
      {/* Background Soft Glow Orbs for Glass Refraction */}
      <div className="absolute top-10 left-1/4 w-96 h-96 glow-orb-gold rounded-full pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-96 h-96 glow-orb-green rounded-full pointer-events-none" />

      {/* Floating Particles Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {dots.map((dot, idx) => (
          <div
            key={idx}
            className={`absolute rounded-full ${dot.size} ${dot.color} ${dot.anim}`}
            style={{ top: dot.top, left: dot.left }}
          />
        ))}

        {/* Scattered Eco Icon Accents */}
        <div className="absolute top-[20%] left-[6%] text-[#775a19]/25 animate-particle-1">
          <Leaf className="w-5 h-5" />
        </div>
        <div className="absolute top-[30%] right-[8%] text-[#1b3022]/25 animate-particle-2">
          <Sprout className="w-6 h-6" />
        </div>
        <div className="absolute top-[65%] left-[9%] text-[#fed488]/30 animate-particle-3">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="absolute top-[72%] right-[12%] text-[#775a19]/20 animate-particle-1">
          <Circle className="w-4 h-4" />
        </div>
      </div>

      {/* Faint Circular Orbit Line behind Headline */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
        <svg className="w-[700px] h-[700px] opacity-25" viewBox="0 0 700 700" fill="none">
          <circle cx="350" cy="350" r="320" stroke="#775a19" strokeWidth="0.75" strokeDasharray="6 10" />
          <circle cx="350" cy="350" r="260" stroke="#061b0e" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.4" />
        </svg>
      </div>

      {/* Existing Faint Curved Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 z-0">
        <svg className="absolute -top-24 -left-24 w-[600px] h-[600px] text-[#775a19]" viewBox="0 0 600 600" fill="none" stroke="currentColor">
          <path d="M0,300 C150,100 350,500 600,300" strokeWidth="2" strokeDasharray="6 6" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8 reveal-init">
          
          {/* Glassmorphic Uppercase Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-[#061b0e] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#775a19]" />
            <span>Sustainable Packaging · Circular Innovation · India</span>
          </div>

          {/* Multi-line Headline with Top-to-Bottom Green to Gold Gradient */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.15] gradient-text-hero">
            Turning Waste Into Growth<br />
            Through Sustainable Innovation
          </h1>

          {/* Subtext Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-[#434843] max-w-3xl mx-auto leading-relaxed font-normal">
            <strong className="text-[#061b0e] font-semibold">MPS GROUPS</strong> upcycles India’s agricultural waste streams into high-performance circular materials. Introducing <span className="underline decoration-[#fed488] decoration-4 underline-offset-4 font-semibold text-[#061b0e]">GrowPack™</span> & <span className="underline decoration-[#fed488] decoration-4 underline-offset-4 font-semibold text-[#061b0e]">EcoSeed Pack™</span> — seed-embedded biodegradable packaging engineered from bagasse, banana fiber, and rice husk.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#growpack"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#fcf9f8] bg-[#061b0e] hover:bg-[#1b3022] rounded-md shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 border border-[#fed488]/30"
            >
              <Sprout className="w-4 h-4 text-[#fed488]" />
              Explore GrowPack™
              <ArrowRight className="w-4 h-4 text-[#fed488]" />
            </a>

            <a
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#775a19] bg-[#fed488]/20 backdrop-blur-md hover:bg-[#fed488]/40 border border-[#775a19]/30 rounded-md shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <span>View Product Lineup</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Highlight Pills */}
          <div className="pt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-[#434843] font-semibold border-t border-[#c3c8c1]/30 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-[#c3c8c1]/40">
              <ShieldCheck className="w-4 h-4 text-[#775a19]" />
              <span>100% Bio-degradable & Plastic-Free</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-[#c3c8c1]/40">
              <Sprout className="w-4 h-4 text-[#775a19]" />
              <span>Native Seed Sprouting Technology</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-[#c3c8c1]/40">
              <div className="w-2 h-2 rounded-full bg-[#775a19]" />
              <span>MSME Registered Enterprise</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
