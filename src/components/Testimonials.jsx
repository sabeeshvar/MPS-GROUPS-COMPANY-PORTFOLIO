import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export function Testimonials() {
  return (
    <section className="py-20 bg-[#fcf9f8] border-b border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto reveal-init">
          
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#775a19] bg-[#fed488]/30 px-3 py-1 rounded-full border border-[#775a19]/20">
              INDUSTRY ENDORSEMENT
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-[#061b0e]">
              What Sustainability Experts Say
            </h2>
          </div>

          <div className="relative p-8 sm:p-12 rounded-md bg-[#f6f3f2] border-2 border-[#775a19]/30 shadow-md card-hover-lift">
            <Quote className="w-10 h-10 text-[#775a19]/20 absolute top-6 right-6" />

            <div className="flex items-center gap-1 text-[#775a19] mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <p className="font-heading font-medium text-lg sm:text-xl text-[#061b0e] leading-relaxed mb-8">
              “MPS GROUPS' approach to combining sugarcane bagasse, banana fiber, and rice husk solves two of India's biggest environmental challenges simultaneously — crop residue burning and plastic packaging waste. GrowPack™ stands out for its high structural integrity and genuine seed-sprouting circularity.”
            </p>

            <div className="flex items-center justify-between border-t border-[#c3c8c1] pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#061b0e] text-[#fed488] font-heading font-extrabold flex items-center justify-center text-sm shadow-sm">
                  DR
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-[#061b0e]">
                    Dr. Arunkumar K.
                  </h4>
                  <p className="text-xs font-medium text-[#775a19]">
                    Sustainability & Bio-Materials Jury Member, MSME Innovation Network
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#061b0e] bg-[#fed488]/40 px-3 py-1.5 rounded border border-[#775a19]/30">
                <CheckCircle2 className="w-4 h-4 text-[#775a19]" />
                <span>Verified Mentor Review</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
