import React from 'react';
import { Globe, Mail, Sparkles, Shield } from 'lucide-react';

export function Team() {
  const founders = [
    {
      name: "Sabeeshvar M",
      role: "Co-Founder & Executive Director",
      initials: "SM",
      bio: "Spearheading MPS GROUPS' circular vision, raw material supply chain acquisition, and strategic enterprise partnerships for sustainable packaging.",
      focus: "Strategy & Supply Chain",
      linkedin: "https://www.linkedin.com/in/m-sabeeshvar-09145a31b/",
      email: "sabeeshvarm@gmail.com",
    },
    {
      name: "Rubahan P",
      role: "Co-Founder & Technical Lead",
      initials: "RP",
      bio: "Leading material formulation, composite tensile testing, and patented seed-embedding thermal optimization for GrowPack™ & EcoSeed Pack™ production.",
      focus: "R&D & Bio-Materials",
      linkedin: "https://www.linkedin.com/in/rubahan/",
      email: "rubahanponraj@gmail.com",
    },
  ];

  return (
    <section id="team" className="py-20 bg-[#fcf9f8] border-b border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#061b0e] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#775a19]" />
            <span>Leadership & Founders</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Meet The Founders of MPS GROUPS
          </h2>
          <p className="text-base text-[#434843]">
            Driven by passion for circular innovation, engineering excellence, and environmental stewardship across India.
          </p>
        </div>

        {/* 2 Founder Cards with Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto reveal-init">
          {founders.map((founder, idx) => (
            <div
              key={idx}
              className="p-8 rounded-xl glass-card border border-[#061b0e]/15 shadow-lg flex flex-col justify-between card-hover-lift"
            >
              <div>
                <div className="flex items-center gap-5 mb-6">
                  {/* Circular Glass Avatar Placeholder */}
                  <div className="w-20 h-20 rounded-full bg-[#061b0e]/95 text-[#fed488] border-2 border-[#775a19] flex items-center justify-center font-heading font-extrabold text-2xl shadow-lg shrink-0 backdrop-blur-md">
                    {founder.initials}
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-2xl text-[#061b0e]">
                      {founder.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#775a19] mt-0.5">
                      {founder.role}
                    </p>
                    <span className="inline-block mt-2 text-[10px] font-extrabold uppercase tracking-widest text-[#061b0e] bg-[#fed488] px-2.5 py-1 rounded-md shadow-sm">
                      {founder.focus}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#434843] leading-relaxed mb-6">
                  {founder.bio}
                </p>
              </div>

              {/* Social / Contact Links */}
              <div className="pt-4 border-t border-[#c3c8c1]/40 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#061b0e] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#775a19]" />
                  MPS GROUPS Leadership
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${founder.email}`}
                    className="p-2 rounded-md bg-[#061b0e] text-[#fcf9f8] hover:bg-[#775a19] transition-colors shadow-sm"
                    aria-label={`Email ${founder.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md bg-[#061b0e] text-[#fcf9f8] hover:bg-[#775a19] transition-colors shadow-sm"
                    aria-label={`Website for ${founder.name}`}
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
