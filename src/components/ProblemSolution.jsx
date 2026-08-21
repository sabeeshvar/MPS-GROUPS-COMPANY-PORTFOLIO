import React from 'react';
import { X, Check, AlertTriangle, ShieldCheck, Flame, Recycle, Sprout } from 'lucide-react';

export function ProblemSolution() {
  const problems = [
    {
      title: "Open Field Agro-Waste Burning",
      desc: "Millions of tonnes of crop residue (bagasse, rice husk, stalks) are incinerated annually in India, releasing heavy CO₂ and smog pollutants.",
    },
    {
      title: "Plastic & Expanded Polystyrene Crisis",
      desc: "Single-use packaging cushions persist in landfills for 500+ years, leaking microplastics into soil, waterways, and food chains.",
    },
    {
      title: "Soil Toxicity & Loss of Arable Land",
      desc: "Synthetic packaging degradation strips soil organic matter, inhibiting future agricultural yield and biodiversity.",
    },
  ];

  const solutions = [
    {
      title: "Valuable Agro-Waste Upcycling",
      desc: "MPS GROUPS diverts bagasse, banana fiber, and rice husk directly from farms, creating fair economic returns for Indian farmers.",
    },
    {
      title: "100% Compostable Bio-Packaging",
      desc: "GrowPack™ biodegrades naturally in home compost or soil within 90 days without releasing any toxic microplastics or chemicals.",
    },
    {
      title: "Seed-Embedding Soil Regeneration",
      desc: "Each packaging unit contains dormant non-invasive seeds that sprout flowers, herbs, or greenery when discarded into soil.",
    },
  ];

  return (
    <section id="problem" className="py-20 bg-[#fcf9f8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#775a19] bg-[#fed488]/30 px-3 py-1 rounded-full border border-[#775a19]/20">
            The Circular Challenge
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Transforming Agricultural Burden into Ecological Value
          </h2>
          <p className="text-base text-[#434843]">
            Conventional packaging accelerates environmental destruction. MPS GROUPS bridges the gap between linear agricultural waste and circular manufacturing.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch reveal-init">
          
          {/* Left Side: The Problem */}
          <div className="p-6 sm:p-8 rounded-md bg-[#f6f3f2] border border-[#c3c8c1] space-y-6 flex flex-col justify-between card-hover-lift">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#c3c8c1]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-red-100 border border-red-200 flex items-center justify-center text-red-700">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#061b0e]">
                      The Linear Crisis
                    </h3>
                    <p className="text-xs text-[#434843] font-medium">Environmental & Agricultural Impact</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-700 bg-red-50 px-2.5 py-1 rounded border border-red-200">
                  Current Status
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {problems.map((prob, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded bg-red-100 text-red-700 flex items-center justify-center shrink-0 mt-0.5 border border-red-200">
                      <X className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-base text-[#061b0e]">
                        {prob.title}
                      </h4>
                      <p className="text-xs text-[#434843] leading-relaxed mt-0.5">
                        {prob.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#c3c8c1] text-xs font-medium text-red-800 bg-red-50/50 p-3 rounded">
              ⚠️ Result: Over 30 million tonnes of agro-waste burned annually + persistent packaging land pollution.
            </div>
          </div>

          {/* Right Side: MPS GROUPS & GrowPack Solution (Card with dark container background) */}
          <div className="p-6 sm:p-8 rounded-md bg-[#1b3022] text-[#fcf9f8] border border-[#775a19]/40 space-y-6 flex flex-col justify-between shadow-xl card-hover-lift">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#775a19]/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#fed488] text-[#061b0e] flex items-center justify-center font-bold shadow">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#fed488]">
                      The GrowPack™ Solution
                    </h3>
                    <p className="text-xs text-[#c3c8c1]">MPS GROUPS Circular Innovation</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#061b0e] bg-[#fed488] px-2.5 py-1 rounded shadow-sm">
                  100% Circular
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {solutions.map((sol, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded bg-[#fed488] text-[#061b0e] flex items-center justify-center shrink-0 mt-0.5 font-bold shadow-sm">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-base text-[#fcf9f8]">
                        {sol.title}
                      </h4>
                      <p className="text-xs text-[#c3c8c1] leading-relaxed mt-0.5">
                        {sol.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#775a19]/40 text-xs font-semibold text-[#fed488] bg-[#061b0e]/80 p-3 rounded border border-[#fed488]/20 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#fed488] shrink-0" />
              <span>🌱 Zero plastic, zero toxic residue — only organic growth and regenerated soil.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
