import React from 'react';
import { Eye, Target, Sparkles, Heart } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-[#fcf9f8] relative overflow-hidden border-b border-[#c3c8c1]/30">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 glow-orb-gold rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#775a19] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Us</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Who We Are
          </h2>
          <p className="text-base sm:text-lg text-[#434843] leading-relaxed font-normal">
            <strong className="text-[#061b0e] font-semibold">MPS Groups</strong> is a sustainability-focused venture building agro-waste-derived, seed-embedded biodegradable packaging under our flagship brand <strong className="text-[#061b0e] font-semibold">GrowPack™</strong>. Founded by Sabeeshvar M and Rubahan P, the company is named after our fathers — <strong className="text-[#775a19] font-semibold">Muthukumar and Ponraj</strong> — carrying forward their values of resourcefulness and respect for the land into a modern, research-driven business.
          </p>
        </div>

        {/* Two Side-by-Side Cards: Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto reveal-init">
          
          {/* Card 1 — Our Vision */}
          <div className="p-8 sm:p-10 rounded-2xl glass-card flex flex-col justify-between card-hover-lift">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#061b0e]/90 text-[#fed488] border border-[#fed488]/30 flex items-center justify-center shadow-md backdrop-blur-md shrink-0">
                  <Eye className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-[#061b0e]">
                    Vision
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#775a19]">
                    Our Long-Term Goal
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#434843] leading-relaxed">
                To eliminate single-use plastic packaging waste across India by making biodegradable, plantable alternatives as affordable and accessible as conventional packaging.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#c3c8c1]/40 flex items-center gap-2 text-xs font-semibold text-[#061b0e]">
              <div className="w-2 h-2 rounded-full bg-[#775a19]" />
              <span>Zero-Plastic Future</span>
            </div>
          </div>

          {/* Card 2 — Our Mission */}
          <div className="p-8 sm:p-10 rounded-2xl glass-card-container text-[#fcf9f8] flex flex-col justify-between card-hover-lift">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#fed488] text-[#061b0e] flex items-center justify-center shadow-md shrink-0">
                  <Target className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-[#fed488]">
                    Mission
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#c3c8c1]">
                    Our Commitment
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#c3c8c1] leading-relaxed">
                To convert agricultural residue that would otherwise be burned or discarded into functional, seed-embedded packaging — turning an environmental liability into economic and ecological value for farmers, businesses, and communities.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#775a19]/40 flex items-center gap-2 text-xs font-semibold text-[#fed488]">
              <Heart className="w-4 h-4 text-[#fed488]" />
              <span>Farmer & Planet Centric</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
