import React from 'react';
import { Tractor, Factory, Truck, ArrowRight, Sparkles } from 'lucide-react';

export function BusinessModel() {
  const steps = [
    {
      stepNumber: "01",
      title: "Sourcing",
      subtitle: "Agro-Waste Collection",
      icon: Tractor,
      desc: "Agro-waste collected from local farmers and mills at low cost, reducing crop-residue burning while generating additional farm income.",
      badgeColor: "bg-[#061b0e]/90 text-[#fed488]",
    },
    {
      stepNumber: "02",
      title: "Manufacturing",
      subtitle: "In-House Processing",
      icon: Factory,
      desc: "In-house composite production, precision hot-pressing, and post-manufacture seed-patch integration at our specialized facility.",
      badgeColor: "bg-[#775a19]/90 text-[#fcf9f8]",
    },
    {
      stepNumber: "03",
      title: "Distribution",
      subtitle: "Direct B2B Supply",
      icon: Truck,
      desc: "Direct B2B supply to food-service, e-commerce, and retail customers, priced competitively against conventional biodegradable packaging.",
      badgeColor: "bg-[#1b3022]/90 text-[#fed488]",
    },
  ];

  return (
    <section id="business-model" className="py-20 bg-[#f6f3f2]/60 backdrop-blur-md border-b border-[#c3c8c1]/30 relative overflow-hidden">
      
      {/* Background Glow Orb */}
      <div className="absolute top-1/3 right-10 w-96 h-96 glow-orb-gold rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#775a19] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Value Creation Model</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            How We Operate
          </h2>
          <p className="text-base text-[#434843]">
            A B2B supply model connecting agricultural waste to sustainable packaging demand.
          </p>
        </div>

        {/* 3-Step Horizontal Process Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative reveal-init">
          
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div
                key={idx}
                className="relative p-6 sm:p-8 rounded-2xl glass-card flex flex-col justify-between card-hover-lift"
              >
                {/* Connecting Arrow for Desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#fed488] border-2 border-[#061b0e] flex items-center justify-center text-[#061b0e] shadow-md">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Circular Icon Badge */}
                    <div className={`w-14 h-14 rounded-xl ${step.badgeColor} backdrop-blur-md flex items-center justify-center shadow-md border border-[#fed488]/30`}>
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
                  <p className="text-xs font-bold text-[#775a19] uppercase tracking-wider mb-4">
                    {step.subtitle}
                  </p>
                  <p className="text-xs text-[#434843] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#c3c8c1]/40 flex items-center gap-2 text-xs font-semibold text-[#061b0e]">
                  <div className="w-2 h-2 rounded-full bg-[#775a19]" />
                  <span>Operation Phase {step.stepNumber}</span>
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
