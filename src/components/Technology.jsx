import React from 'react';
import { Layers, ShieldCheck, Sprout, Sparkles } from 'lucide-react';

export function Technology() {
  const techPillars = [
    {
      title: "Core Composite",
      subtitle: "Multi-Agro-Waste Hot-Pressing",
      icon: Layers,
      desc: "45% bagasse, 30% banana fiber, 25% rice husk, hot-pressed with natural lignin acting as the binder (no synthetic adhesive).",
      highlight: "Zero Synthetic Binders",
      badgeColor: "bg-[#061b0e]/90 text-[#fed488]",
    },
    {
      title: "Outer Coating",
      subtitle: "Natural Hydrophobic Finish",
      icon: ShieldCheck,
      desc: "Areca sheath finish for added durability, drop resistance, and natural moisture resistance during transport.",
      highlight: "Areca Sheath Layer",
      badgeColor: "bg-[#775a19]/90 text-[#fcf9f8]",
    },
    {
      title: "Seed Integration",
      subtitle: "Post-Manufacture Seed Patching",
      icon: Sprout,
      desc: "A seed patch added post-manufacture (not blended into the pulp) so seeds survive processing and germinate after disposal.",
      highlight: "High Sprouting Rate",
      badgeColor: "bg-[#1b3022]/90 text-[#fed488]",
    },
  ];

  return (
    <section id="technology" className="py-20 bg-[#fcf9f8] relative overflow-hidden border-b border-[#c3c8c1]/30">
      
      {/* Background Glow Orb */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 glow-orb-green rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#775a19] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proprietary Innovation</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Our Technology
          </h2>
          <p className="text-base text-[#434843]">
            A proprietary two-layer composite process built entirely from agricultural residue.
          </p>
        </div>

        {/* 3 Tech Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-init">
          {techPillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl glass-card flex flex-col justify-between card-hover-lift"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl ${item.badgeColor} backdrop-blur-md flex items-center justify-center shadow-md border border-[#fed488]/30`}>
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#061b0e] bg-[#fed488] px-2.5 py-1 rounded-md shadow-sm">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-[#061b0e] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#775a19] uppercase tracking-wider mb-4">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-[#434843] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#c3c8c1]/40 flex items-center gap-2 text-xs font-semibold text-[#061b0e]">
                  <div className="w-2 h-2 rounded-full bg-[#775a19]" />
                  <span>Pillar {idx + 1} Technology</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
