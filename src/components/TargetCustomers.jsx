import React from 'react';
import { UtensilsCrossed, ShoppingBag, Store, Sprout, Sparkles } from 'lucide-react';

export function TargetCustomers() {
  const segments = [
    {
      name: "Food & Beverage Brands",
      subtitle: "Cafes, Cloud Kitchens & QSRs",
      icon: UtensilsCrossed,
      desc: "Cafes, cloud kitchens, and quick-service restaurants replacing single-use plastic cups, bags, and containers.",
    },
    {
      name: "E-commerce & D2C Sellers",
      subtitle: "Direct-to-Consumer Brands",
      icon: ShoppingBag,
      desc: "Brands needing sustainable shipping and product packaging that reflects eco-conscious values.",
    },
    {
      name: "Retail & FMCG",
      subtitle: "Consumer Goods & Bulk Packaging",
      icon: Store,
      desc: "Businesses looking to switch bulk packaging to compostable, brand-safe alternatives.",
    },
    {
      name: "Agricultural & Nursery Suppliers",
      subtitle: "Plantable Value-Added Packaging",
      icon: Sprout,
      desc: "Businesses that can use seed-embedded packaging as a value-added, plantable product.",
    },
  ];

  return (
    <section id="customers" className="py-20 bg-[#f6f3f2]/60 backdrop-blur-md border-b border-[#c3c8c1]/30 relative overflow-hidden">
      
      {/* Background Glow Orb */}
      <div className="absolute top-1/3 left-10 w-96 h-96 glow-orb-gold rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#775a19] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Target Industries</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Who We Serve
          </h2>
          <p className="text-base text-[#434843]">
            GrowPack™ is built for businesses that need packaging without the environmental cost.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-init">
          {segments.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl glass-card flex flex-col justify-between card-hover-lift"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#061b0e]/90 text-[#fed488] border border-[#fed488]/30 flex items-center justify-center mb-5 shadow-md backdrop-blur-md">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#061b0e] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-bold text-[#775a19] uppercase tracking-wider mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-[#434843] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#c3c8c1]/40 flex items-center gap-2 text-xs font-semibold text-[#061b0e]">
                  <div className="w-2 h-2 rounded-full bg-[#775a19]" />
                  <span>Tailored Packaging Solution</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
