import React, { useState } from 'react';
import { Leaf, Send, CheckCircle2, ArrowUp } from 'lucide-react';

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#061b0e]/95 backdrop-blur-2xl text-[#fcf9f8] pt-16 pb-12 border-t border-[#775a19]/40 relative overflow-hidden">
      
      {/* Background Constellation Pattern */}
      <div className="absolute inset-0 bg-constellation-dark opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Logo, Info, Links, Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#1b3022]">
          
          {/* Brand Info (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1b3022] border border-[#fed488]/40 flex items-center justify-center text-[#fed488] shadow-md backdrop-blur-md">
                <Leaf className="w-5 h-5 text-[#fed488]" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-2xl tracking-tight text-[#fcf9f8]">
                  MPS GROUPS
                </span>
                <p className="text-[10px] uppercase font-bold text-[#fed488] tracking-widest -mt-1">
                  Sustainable Innovation Ventures
                </p>
              </div>
            </div>

            <p className="text-xs text-[#c3c8c1] leading-relaxed max-w-sm">
              Pioneering circular bio-materials, GrowPack™, and EcoSeed Pack™ from Indian agricultural waste streams. Turning environmental burden into ecological growth.
            </p>

            <div className="pt-2 text-xs text-[#fed488] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#fed488] animate-pulse" />
              <span>Udyam Registered MSME Enterprise</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#fed488] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium text-[#c3c8c1]">
              <li><a href="#home" className="hover:text-[#fed488] transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-[#fed488] transition-colors">Product Portfolio</a></li>
              <li><a href="#growpack" className="hover:text-[#fed488] transition-colors">GrowPack™ Flagship</a></li>
              <li><a href="#problem" className="hover:text-[#fed488] transition-colors">Problem & Solution</a></li>
              <li><a href="#how-it-works" className="hover:text-[#fed488] transition-colors">How It Works</a></li>
              <li><a href="#team" className="hover:text-[#fed488] transition-colors">Leadership Team</a></li>
            </ul>
          </div>

          {/* Innovations */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#fed488] uppercase tracking-wider">
              Innovations
            </h4>
            <ul className="space-y-2 text-xs font-medium text-[#c3c8c1]">
              <li><a href="#products" className="hover:text-[#fed488] transition-colors">EcoSeed Pack™ Cups</a></li>
              <li><a href="#products" className="hover:text-[#fed488] transition-colors">EcoSeed Pack™ Bags</a></li>
              <li><a href="#products" className="hover:text-[#fed488] transition-colors">EcoSeed Pack™ Containers</a></li>
              <li><a href="#our-story" className="hover:text-[#fed488] transition-colors">Our Circular Story</a></li>
              <li><a href="#contact" className="hover:text-[#fed488] transition-colors">Founder Contacts</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm text-[#fed488] uppercase tracking-wider">
              Stay Updated
            </h4>
            <p className="text-xs text-[#c3c8c1]">
              Subscribe to receive progress updates, bio-material R&D logs, and product availability.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-md bg-[#1b3022] border border-[#fed488] text-xs font-bold text-[#fed488] flex items-center gap-2 shadow-inner">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed! Thank you for following our journey.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter business email..."
                    className="w-full px-3 py-2.5 bg-[#1b3022]/80 border border-[#775a19] rounded-md text-xs text-[#fcf9f8] placeholder-[#c3c8c1]/60 focus:outline-none focus:ring-1 focus:ring-[#fed488] backdrop-blur-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#fed488] text-[#061b0e] font-extrabold uppercase text-xs rounded-md hover:bg-[#fed488]/90 transition-colors shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  Stay Updated
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c3c8c1]">
          <div>
            © {new Date().getFullYear()} <strong className="text-[#fcf9f8]">MPS GROUPS</strong> (Co-Founded by Sabeeshvar M & Rubahan P). All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-[#fed488] transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-[#fed488] transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-md bg-[#1b3022] border border-[#775a19]/50 text-[#fed488] hover:bg-[#775a19] hover:text-[#fcf9f8] transition-colors shadow-sm"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
