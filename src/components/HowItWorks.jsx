import React from 'react';
import { PackageCheck, Trash2, Sprout, ArrowRight, Sparkles } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      stepNumber: "01",
      title: "Use & Protect",
      subtitle: "Commercial & Transit Packaging",
      icon: PackageCheck,
      desc: "GrowPack™ serves as high-durability, shock-resistant protective packaging for products, electronics, and goods.",
      badgeColor: "bg-[#061b0e] text-[#fed488]",
    },
    {
      stepNumber: "02",
      title: "Dispose in Soil",
      subtitle: "100% Home Compostable",
      icon: Trash2,
      desc: "After unboxing, discard GrowPack™ in garden soil, potted plants, or compost bins — zero industrial facilities required.",
      badgeColor: "bg-[#775a19] text-[#fcf9f8]",
    },
    {
      stepNumber: "03",
      title: "Nurture & Grow",
      subtitle: "Seed Germination & Mulch",
      icon: Sprout,
      desc: "Within days, water activates dormant native seeds. The organic agro-fiber matrix decomposes into bio-nutrient plant soil.",
      badgeColor: "bg-[#1b3022] text-[#fed488]",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#fcf9f8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/40 border border-[#775a19]/30 text-[#775a19] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Zero-Waste Circular Journey</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            How It Works: Use → Dispose → Grow
          </h2>
          <p className="text-base text-[#434843]">
            Transforming the end-of-life experience from garbage disposal into plant regeneration in three seamless steps.
          </p>
        </div>

        {/* 3-Step Horizontal Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative reveal-init">
          
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div
                key={idx}
                className="relative p-6 sm:p-8 rounded-md bg-[#f6f3f2] border border-[#c3c8c1] shadow-sm flex flex-col justify-between card-hover-lift"
              >
                {/* Connecting Arrow for Desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#fed488] border-2 border-[#061b0e] flex items-center justify-center text-[#061b0e] shadow">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Circular Icon Badge */}
                    <div className={`w-14 h-14 rounded-full ${step.badgeColor} flex items-center justify-center shadow-md`}>
                      <IconComp className="w-7 h-7" />
                    </div>
                    {/* Step Number */}
                    <span className="font-heading font-extrabold text-4xl text-[#c3c8c1] tracking-tight">
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl text-[#061b0e] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#775a19] uppercase tracking-wider mb-4">
                    {step.subtitle}
                  </p>
                  <p className="text-sm text-[#434843] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#c3c8c1]/40 flex items-center gap-2 text-xs font-semibold text-[#061b0e]">
                  <div className="w-2 h-2 rounded-full bg-[#775a19]" />
                  <span>Phase {step.stepNumber} Completed</span>
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
