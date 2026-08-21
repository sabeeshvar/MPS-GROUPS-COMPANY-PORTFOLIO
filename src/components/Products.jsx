import React from 'react';
import { Coffee, ShoppingBag, PackageCheck, ArrowUpRight, Sparkles, CheckCircle } from 'lucide-react';

export function Products() {
  const products = [
    {
      id: "ecoseed-cups",
      name: "EcoSeed Pack™ — Cups",
      tagline: "SEED-EMBEDDED BIODEGRADABLE DRINKWARE",
      status: "Flagship Product",
      statusColor: "bg-[#061b0e] text-[#fed488] border-[#fed488]/40",
      isFlagship: true,
      icon: Coffee,
      description: "Custom-moulded cups engineered from upcycled bagasse, banana fiber, and rice husk, finished with an areca sheath outer coating and a post-manufacture seed patch that sprouts after disposal.",
      highlights: [
        "100% Plantable & Biodegradable",
        "Core mix: 45% bagasse, 30% banana fiber, 25% rice husk",
        "Zero synthetic binder — natural lignin acts as the bonding agent during hot-pressing",
      ],
      ctaText: "Explore Material Breakdown",
      ctaLink: "#growpack",
    },
    {
      id: "ecoseed-bags",
      name: "EcoSeed Pack™ — Bags",
      tagline: "SEED-EMBEDDED BIODEGRADABLE FOOD BAGS",
      status: "Flagship Product",
      statusColor: "bg-[#061b0e] text-[#fed488] border-[#fed488]/40",
      isFlagship: true,
      icon: ShoppingBag,
      description: "Same core agro-waste composite as our cups, formed into food-service bags with an areca sheath finish and an embedded seed patch for post-use plantability.",
      highlights: [
        "Food-safe & compostable",
        "Areca sheath outer coating for durability",
        "No synthetic adhesive needed",
      ],
      ctaText: "Explore Material Breakdown",
      ctaLink: "#growpack",
    },
    {
      id: "ecoseed-containers",
      name: "EcoSeed Pack™ — Containers",
      tagline: "SEED-EMBEDDED BIODEGRADABLE FOOD DELIVERY CONTAINERS",
      status: "Flagship Product",
      statusColor: "bg-[#061b0e] text-[#fed488] border-[#fed488]/40",
      isFlagship: true,
      icon: PackageCheck,
      description: "Structural food delivery containers built from the same bagasse-banana fiber-rice husk composite, designed to hold shape and moisture during transit, then sprout after disposal.",
      highlights: [
        "High drop & shock absorption",
        "Two-layer build — fiber core + areca finish",
        "First multi-agro-waste + seed-embedding combination in this format",
      ],
      ctaText: "Explore Material Breakdown",
      ctaLink: "#growpack",
    },
  ];

  return (
    <section id="products" className="py-20 bg-[#f6f3f2] border-b border-[#c3c8c1]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-init">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/40 border border-[#775a19]/30 text-[#775a19] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EcoSeed Pack™ Product Formats</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Our EcoSeed Pack™ Lineup
          </h2>
          <p className="text-base text-[#434843]">
            MPS GROUPS offers three distinct commercial packaging formats under the EcoSeed Pack™ product line, all utilizing our multi-stream agro-waste composite and seed-embedding technology.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-init">
          {products.map((product) => {
            const IconComp = product.icon;
            return (
              <div
                key={product.id}
                className="relative flex flex-col justify-between p-6 sm:p-8 rounded-md bg-[#fcf9f8] border-2 border-[#061b0e] shadow-md ring-1 ring-[#061b0e]/10 transition-all duration-300 card-hover-lift"
              >
                <div>
                  {/* Status Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border ${product.statusColor}`}>
                      <CheckCircle className="w-3.5 h-3.5 text-[#fed488]" />
                      <span>{product.status}</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-[#775a19] tracking-wider">
                      FLAGSHIP
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="w-12 h-12 rounded-md bg-[#1b3022] text-[#fed488] flex items-center justify-center mb-4 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#061b0e]">
                    {product.name}
                  </h3>
                  <p className="text-[11px] font-bold text-[#775a19] uppercase tracking-wider mb-3 leading-tight">
                    {product.tagline}
                  </p>

                  <p className="text-xs text-[#434843] leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Highlight List */}
                  <ul className="space-y-2.5 mb-8 text-xs font-medium text-[#434843]">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#775a19] shrink-0 mt-1.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Link */}
                <div className="pt-4 border-t border-[#c3c8c1]/40">
                  <a
                    href={product.ctaLink}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded bg-[#061b0e] text-[#fcf9f8] hover:bg-[#1b3022] transition-colors"
                  >
                    <span>{product.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#fed488]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
