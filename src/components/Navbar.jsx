import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'GrowPack™', href: '#growpack' },
    { name: 'Problem & Solution', href: '#problem' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Our Story', href: '#our-story' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#fcf9f8]/95 backdrop-blur-md shadow-sm border-b border-[#c3c8c1]/40 py-3' 
        : 'bg-[#fcf9f8]/80 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Slogan */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#775a19] rounded-md p-1">
            <div className="w-10 h-10 rounded-md bg-[#061b0e] flex items-center justify-center text-[#fed488] shadow-md group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5 text-[#fed488]" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-xl tracking-tight text-[#061b0e] group-hover:text-[#775a19] transition-colors">
                MPS GROUPS
              </span>
              <span className="text-[10px] uppercase font-semibold text-[#775a19] tracking-wider -mt-1">
                Sustainable Innovation Ventures
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#434843] hover:text-[#061b0e] nav-link-hover py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#061b0e] border-2 border-[#061b0e] rounded-md hover:bg-[#061b0e] hover:text-[#fcf9f8] transition-all shadow-sm active:scale-95"
            >
              Get In Touch
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-md text-[#061b0e] hover:bg-[#f6f3f2] focus:outline-none focus:ring-2 focus:ring-[#775a19]"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Toggle Main Menu</span>
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#fcf9f8] border-b border-[#c3c8c1] shadow-xl px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-semibold text-[#434843] hover:text-[#061b0e] hover:bg-[#f6f3f2] rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-[#c3c8c1]/40">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold uppercase tracking-wider text-[#fcf9f8] bg-[#061b0e] rounded-md hover:bg-[#1b3022] transition-colors"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4 text-[#fed488]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
