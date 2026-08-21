import React, { useState, useEffect } from 'react';
import { Sprout, ArrowRight, Sparkles } from 'lucide-react';

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear after scrolling 450px down
      if (window.scrollY > 450) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-bounce-short">
      <a
        href="#contact"
        className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#061b0e] text-[#fed488] border-2 border-[#fed488] shadow-2xl hover:bg-[#1b3022] hover:scale-105 transition-all group focus:outline-none focus:ring-2 focus:ring-[#775a19]"
      >
        <div className="w-7 h-7 rounded-full bg-[#fed488] text-[#061b0e] flex items-center justify-center font-bold shadow-sm">
          <Sprout className="w-4 h-4" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#fcf9f8] group-hover:text-[#fed488]">
            Get Early Access
          </span>
          <span className="text-[10px] text-[#fed488] font-medium">
            Request GrowPack™ Sample
          </span>
        </div>
        <ArrowRight className="w-4 h-4 text-[#fed488] group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
}
