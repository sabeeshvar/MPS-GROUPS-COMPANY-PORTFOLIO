import React, { useState, useEffect, useRef } from 'react';
import { Sprout, Wheat, Feather, Database, Sparkles, ArrowRight } from 'lucide-react';

export function GrowPackDetail() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const materials = [
    {
      name: "Sugarcane Bagasse",
      percentage: 45,
      icon: Database,
      role: "Primary Matrix & Structural Integrity",
      desc: "Upcycled fibrous byproduct of sugarcane crushing providing high compression strength, shock absorption, and rigid structural backing.",
      color: "bg-[#1b3022]",
      barColor: "bg-[#1b3022]",
    },
    {
      name: "Banana Agro-Fiber",
      percentage: 30,
      icon: Feather,
      role: "Tensile Strength & Drop Flexibility",
      desc: "Natural bast fibers extracted from pseudo-stems after harvest, delivering superior tensile strength and drop resistance under strain.",
      color: "bg-[#775a19]",
      barColor: "bg-[#775a19]",
    },
    {
      name: "Rice Husk Silica",
      percentage: 25,
      icon: Wheat,
      role: "Moisture Barrier & Natural Binding",
      desc: "Silica-rich hull of paddy rice providing natural hydrophobic properties, moisture resistance, and smooth surface finish.",
      color: "bg-[#061b0e]",
      barColor: "bg-[#061b0e]",
    },
  ];

  return (
    <section id="growpack" ref={sectionRef} className="py-20 bg-[#f6f3f2] border-y border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b3022]/10 border border-[#1b3022]/20 text-[#061b0e] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#775a19]" />
            <span>GrowPack™ Material Science</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            One pilot batch, three waste streams
          </h2>
          <p className="text-base text-[#434843]">
            By harmonizing three distinct regional agricultural residue streams, MPS GROUPS achieves optimal mechanical strength without synthetic polymers or chemical binders.
          </p>
        </div>

        {/* 3 Material Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 reveal-init">
          {materials.map((mat, idx) => {
            const IconComp = mat.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-md bg-[#fcf9f8] border border-[#c3c8c1] shadow-sm flex flex-col justify-between card-hover-lift"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-md bg-[#061b0e] text-[#fed488] flex items-center justify-center shadow-sm">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="font-heading font-extrabold text-3xl text-[#775a19]">
                      {mat.percentage}%
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#061b0e]">
                    {mat.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#775a19] uppercase tracking-wider mb-3">
                    {mat.role}
                  </p>
                  <p className="text-xs text-[#434843] leading-relaxed mb-6">
                    {mat.desc}
                  </p>
                </div>

                {/* Animated Progress Bar */}
                <div className="space-y-1.5 pt-4 border-t border-[#c3c8c1]/40">
                  <div className="flex justify-between text-xs font-semibold text-[#434843]">
                    <span>Batch Blend Ratio</span>
                    <span>{mat.percentage}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#f6f3f2] border border-[#c3c8c1]/60 overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full ${mat.barColor} transition-all duration-1000 ease-out`}
                      style={{
                        width: isVisible ? `${mat.percentage}%` : '0%',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Dark Green Callout Box for Seed-Embedding Technology */}
        <div className="reveal-init rounded-md bg-[#061b0e] text-[#fcf9f8] p-8 sm:p-10 border-2 border-[#fed488]/40 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Background Graphic Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#fed488]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Pulsing Seed Icon & Intro */}
            <div className="flex items-start gap-5">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-full bg-[#1b3022] border-2 border-[#fed488] flex items-center justify-center text-[#fed488] shadow-lg animate-pulse-subtle">
                  <Sprout className="w-8 h-8 text-[#fed488]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#775a19] text-[#fcf9f8] text-[10px] font-bold flex items-center justify-center">
                  🌱
                </div>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#fed488] text-[#061b0e]">
                  Patented Innovation
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#fed488]">
                  Seed-Embedding Technology
                </h3>
                <p className="text-sm sm:text-base text-[#c3c8c1] max-w-2xl leading-relaxed">
                  Every GrowPack™ box is infused with non-GMO native plant seeds (basil, marigold, wildflowers). When buried in soil and watered, the agro-waste matrix breaks down as organic mulch while the seeds germinate into vibrant green growth.
                </p>
              </div>
            </div>

            {/* Callout Button */}
            <div className="shrink-0 w-full md:w-auto">
              <a
                href="#how-it-works"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061b0e] bg-[#fed488] hover:bg-[#fed488]/90 rounded shadow-md transition-all transform hover:scale-105"
              >
                <span>See Growth Lifecycle</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
