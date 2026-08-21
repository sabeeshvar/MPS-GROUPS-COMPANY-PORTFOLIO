import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Trophy, Landmark } from 'lucide-react';

export function Recognition() {
  const Badges = [
    {
      title: "MSME Hackathon 3.0",
      subtitle: "National Finalist & Innovation Grantee",
      icon: Trophy,
    },
    {
      title: "Udyam MSME Enterprise",
      subtitle: "Govt of India Recognized Business",
      icon: Landmark,
    },
    {
      title: "Green Tech Challenge",
      subtitle: "Top Sustainable Packaging Venture",
      icon: Award,
    },
    {
      title: "Academic Incubation",
      subtitle: "Supported by University R&D Cell",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-14 bg-[#f6f3f2] border-b border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8 reveal-init">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#775a19]">
            RECOGNIZED & SUPPORTED BY LEADING INSTITUTIONS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-init">
          {Badges.map((badge, idx) => {
            const IconComp = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-md bg-[#fcf9f8] border border-[#c3c8c1] shadow-sm card-hover-lift"
              >
                <div className="w-10 h-10 rounded bg-[#061b0e] text-[#fed488] flex items-center justify-center shrink-0 shadow-sm">
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#061b0e]">
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-[#434843] font-medium">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
