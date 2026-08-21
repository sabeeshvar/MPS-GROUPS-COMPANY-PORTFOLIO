import React from 'react';
import { ArrowRight, Sparkles, Sprout, ShieldCheck, ChevronRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden bg-constellation">
      
      {/* Background Soft Glow Orbs for Glass Refraction */}
      <div className="absolute top-10 left-1/4 w-96 h-96 glow-orb-gold rounded-full pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-96 h-96 glow-orb-green rounded-full pointer-events-none" />

      {/* Faint Decorative SVG Curved Lines Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <svg className="absolute -top-24 -left-24 w-[600px] h-[600px] text-[#775a19]" viewBox="0 0 600 600" fill="none" stroke="currentColor">
          <path d="M0,300 C150,100 350,500 600,300" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M50,150 C200,450 400,150 550,450" strokeWidth="1.5" />
        </svg>
        <svg className="absolute -bottom-20 -right-20 w-[500px] h-[500px] text-[#061b0e]" viewBox="0 0 500 500" fill="none" stroke="currentColor">
          <circle cx="250" cy="250" r="200" strokeWidth="1" strokeDasharray="4 8" />
          <path d="M100,250 C150,100 350,400 400,250" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8 reveal-init">
          
          {/* Glassmorphic Uppercase Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-[#061b0e] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#775a19]" />
            <span>Sustainable Packaging · Circular Innovation · India</span>
          </div>

          {/* Large Bold Multi-line Headline with Gradient Text */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-[#061b0e]">
            Turning Waste Into Growth Through{' '}
            <span className="gradient-text-green-gold block mt-2">
              Sustainable Innovation
            </span>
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
