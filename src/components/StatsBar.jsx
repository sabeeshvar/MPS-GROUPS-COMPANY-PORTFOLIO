import React from 'react';
import { Leaf, Award, Recycle, CheckCircle2 } from 'lucide-react';

export function StatsBar() {
  const stats = [
    {
      number: "100%",
      label: "Biodegradable & Compostable",
      subtext: "Decomposes naturally within 90 days",
      icon: Leaf,
    },
    {
      number: "3 Streams",
      label: "Agro-Waste Upcycled",
      subtext: "Bagasse, Banana Fiber, Rice Husk",
      icon: Recycle,
    },
    {
      number: "Udyam",
      label: "Registered MSME",
      subtext: "Government Recognized Enterprise",
      icon: CheckCircle2,
    },
    {
      number: "Top 3.0",
      label: "MSME Hackathon Finalist",
      subtext: "National Sustainable Tech Challenge",
      icon: Award,
    },
  ];

  return (
    <section className="bg-[#1b3022]/90 backdrop-blur-xl text-[#fcf9f8] py-10 border-y border-[#775a19]/40 relative z-10 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 reveal-init">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={idx} 
                className="flex items-start gap-4 p-5 rounded-lg glass-card-dark card-hover-lift"
              >
                <div className="w-10 h-10 rounded-md bg-[#fed488]/20 border border-[#fed488]/40 flex items-center justify-center text-[#fed488] shrink-0 backdrop-blur-sm">
                  <IconComponent className="w-5 h-5 text-[#fed488]" />
                </div>
                <div className="space-y-0.5">
                  <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#fed488] tracking-tight">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-sm text-[#fcf9f8]">
                    {stat.label}
                  </div>
                  <div className="text-xs text-[#c3c8c1]">
                    {stat.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
