import React from 'react';
import { Quote, HeartHandshake, Target, Sparkles } from 'lucide-react';

export function OurStory() {
  return (
    <section id="our-story" className="py-20 bg-[#1b3022]/90 backdrop-blur-xl text-[#fcf9f8] relative overflow-hidden border-y border-[#775a19]/40">
      
      {/* Background Glow Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#fed488]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#061b0e] rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8 reveal-init">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fed488]/20 border border-[#fed488]/40 text-[#fed488] text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Vision & Mission</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#fed488]">
              Driven by Purpose, Rooted in Indian Agriculture
            </h2>
          </div>

          {/* Glassmorphic Large Quote Container */}
          <div className="relative p-8 sm:p-12 rounded-xl glass-card-dark shadow-2xl space-y-6">
            <Quote className="w-12 h-12 text-[#fed488]/30 absolute top-6 left-6" />

            <div className="relative z-10 space-y-6 pt-4">
              <p className="font-heading font-medium text-lg sm:text-xl text-[#fcf9f8] leading-relaxed italic">
                “We started MPS GROUPS with a straightforward observation: every harvest season across India, millions of tonnes of crop residue are burned into smog while single-use plastic cushions pile up in landfill dumps. We knew nature had already provided the answer — bagasse, banana fiber, and rice husk possess incredible structural integrity when engineered correctly.”
              </p>
              
              <p className="text-sm sm:text-base text-[#c3c8c1] leading-relaxed">
                “GrowPack™ & EcoSeed Pack™ represent our promise to turn agricultural waste from a burning hazard into living plants. By empowering farmers with crop waste monetization and delivering zero-plastic packaging to enterprises, we are laying the foundation for a truly circular Indian bio-economy.”
              </p>
            </div>

            <div className="pt-6 border-t border-[#775a19]/40 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#fed488] text-[#061b0e] font-extrabold font-heading flex items-center justify-center text-sm shadow-md">
                  MPS
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-[#fed488]">
                    Sabeeshvar M & Rubahan P
                  </h4>
                  <p className="text-xs text-[#c3c8c1]">Co-Founders, MPS GROUPS</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs text-[#fed488] font-bold">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#fed488]" />
                  <span>Farmer-First Sourcing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#fed488]" />
                  <span>Zero-Plastic Goal</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
