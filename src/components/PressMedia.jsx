import React from 'react';
import { Newspaper, Share2, Video, ArrowUpRight, Sparkles } from 'lucide-react';

export function PressMedia() {
  const mediaItems = [
    {
      type: "MSME Innovation Showcase",
      title: "MPS GROUPS Selected Among Top Bio-Waste Innovators at MSME Hackathon 3.0",
      source: "Official Press Release",
      date: "2026 Milestone",
      icon: Newspaper,
      link: "#contact",
      tag: "Grant & Finalist",
    },
    {
      type: "LinkedIn Founder Update",
      title: "Overcoming Bagasse & Banana Fiber Binding Challenges: Our R&D Journey",
      source: "Post by Sabeeshvar M",
      date: "Founder Insights",
      icon: Share2,
      link: "#contact",
      tag: "Founder Log",
    },
    {
      type: "Product Demo Highlight",
      title: "GrowPack™ Soil Germination Test: Watching Packaging Bloom into Basil in 14 Days",
      source: "MPS GROUPS Video Channel",
      date: "Live Demo",
      icon: Video,
      link: "#contact",
      tag: "Video Showcase",
    },
  ];

  return (
    <section className="py-20 bg-[#f6f3f2] border-b border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-init">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/40 border border-[#775a19]/30 text-[#775a19] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Media & Updates</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Press, Video Demos & Journey Highlights
          </h2>
          <p className="text-base text-[#434843]">
            Follow MPS GROUPS' progress as we test, refine, and deploy seed-embedded sustainable packaging across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-init">
          {mediaItems.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-md bg-[#fcf9f8] border border-[#c3c8c1] shadow-sm flex flex-col justify-between card-hover-lift"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded bg-[#1b3022] text-[#fed488] flex items-center justify-center shadow-sm">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#775a19] bg-[#fed488]/30 px-2.5 py-1 rounded border border-[#775a19]/20">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#061b0e] leading-snug mb-3">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-[#434843] font-medium mb-6">
                    <span>{item.source}</span>
                    <span>{item.date}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#c3c8c1]/40">
                  <a
                    href={item.link}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-[#061b0e] hover:text-[#775a19] transition-colors"
                  >
                    <span>Read / Watch Story</span>
                    <ArrowUpRight className="w-4 h-4 text-[#775a19]" />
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
