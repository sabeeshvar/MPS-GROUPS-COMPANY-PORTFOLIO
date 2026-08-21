import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Mail, User, MessageSquare, PhoneCall, MapPin, Globe } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'GrowPack Packaging Order',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        inquiryType: 'GrowPack Packaging Order',
        message: '',
      });
    }, 6000);
  };

  return (
    <section id="contact" className="py-20 bg-[#f6f3f2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-init">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/40 border border-[#775a19]/30 text-[#775a19] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect With MPS GROUPS</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Let's talk waste, and what grows from it
          </h2>
          <p className="text-base text-[#434843]">
            Whether you are an enterprise looking for bio-packaging samples, an agricultural supplier, or an investor — we’d love to hear from you.
          </p>
        </div>

        {/* Contact Container Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start reveal-init">
          
          {/* Left Info Box */}
          <div className="lg:col-span-2 p-8 rounded-md bg-[#061b0e] text-[#fcf9f8] space-y-6 shadow-xl">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[#fed488] mb-2">
                MPS GROUPS
              </h3>
              <p className="text-xs uppercase tracking-wider text-[#c3c8c1] font-semibold">
                Founders & Leadership
              </p>
            </div>

            <div className="space-y-6 text-sm text-[#c3c8c1]">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded bg-[#1b3022] text-[#fed488] flex items-center justify-center shrink-0 border border-[#fed488]/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#fed488]">HQ & R&D Facility</h4>
                  <p className="text-xs mt-0.5">Tamil Nadu, India</p>
                </div>
              </div>

              {[
                {
                  name: 'Sabeeshvar M',
                  role: 'Co-Founder',
                  email: 'sabeeshvarm@gmail.com',
                  phone: '+91 81109 92120',
                  linkedin: 'https://www.linkedin.com/in/m-sabeeshvar-09145a31b/'
                },
                {
                  name: 'Rubahan P',
                  role: 'Co-Founder',
                  email: 'rubahanponraj@gmail.com',
                  phone: null,
                  linkedin: 'https://www.linkedin.com/in/rubahan/'
                }
              ].map((person, index) => (
                <div key={person.email} className={index > 0 ? 'pt-5 border-t border-[#775a19]/40' : ''}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-sm text-[#fed488]">{person.name}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-[#c3c8c1] mt-1">{person.role}</p>
                    </div>
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} LinkedIn profile`}
                      className="w-8 h-8 rounded-full bg-[#1b3022] text-[#fed488] flex items-center justify-center border border-[#fed488]/30 transition hover:bg-[#203a2b]"
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 space-y-3 text-xs text-[#c3c8c1]">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded bg-[#1b3022] text-[#fed488] flex items-center justify-center shrink-0 border border-[#fed488]/30">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <a href={`mailto:${person.email}`} className="mt-0.5 text-[#f9f5f2] hover:text-[#fed488] transition-colors break-all">
                        {person.email}
                      </a>
                    </div>

                    {person.phone && (
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded bg-[#1b3022] text-[#fed488] flex items-center justify-center shrink-0 border border-[#fed488]/30">
                          <PhoneCall className="w-3.5 h-3.5" />
                        </div>
                        <p className="mt-0.5 text-[#f9f5f2]">{person.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#775a19]/40 text-xs text-[#c3c8c1] leading-relaxed">
              🌱 Fast response guaranteed within 24 business hours for sample kits and commercial R&D inquiries.
            </div>
          </div>

          {/* Right Form Box */}
          <div className="lg:col-span-3 p-8 rounded-md bg-[#fcf9f8] border border-[#c3c8c1] shadow-md">
            
            {submitted ? (
              <div className="p-8 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#1b3022] text-[#fed488] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-[#061b0e]">
                  Message Received!
                </h3>
                <p className="text-sm text-[#434843] max-w-md mx-auto">
                  Thank you for reaching out to <strong className="text-[#061b0e]">MPS GROUPS</strong>. Our team will review your inquiry regarding <strong>{formData.inquiryType}</strong> and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#061b0e] mb-2">
                    Your Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#775a19]">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Sharma"
                      className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#c3c8c1] rounded text-sm text-[#061b0e] focus:outline-none focus:ring-2 focus:ring-[#061b0e]"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#061b0e] mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#775a19]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. anand@company.com"
                      className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#c3c8c1] rounded text-sm text-[#061b0e] focus:outline-none focus:ring-2 focus:ring-[#061b0e]"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label htmlFor="inquiryType" className="block text-xs font-bold uppercase tracking-wider text-[#061b0e] mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f6f3f2] border border-[#c3c8c1] rounded text-sm text-[#061b0e] focus:outline-none focus:ring-2 focus:ring-[#061b0e]"
                  >
                    <option value="GrowPack Packaging Order">GrowPack™ Commercial Packaging Orders</option>
                    <option value="Agro Waste Supply Partnership">Agro-Waste Sourcing & Farmer Partnership</option>
                    <option value="Investor & Media Inquiries">Investor & Press Relations</option>
                    <option value="General Question">General Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#061b0e] mb-2">
                    Message *
                  </label>
                  <div className="relative">
                    <div className="absolute top-3.5 left-3.5 pointer-events-none text-[#775a19]">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <textarea
                      id="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your packaging requirements or partnership ideas..."
                      className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#c3c8c1] rounded text-sm text-[#061b0e] focus:outline-none focus:ring-2 focus:ring-[#061b0e]"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 font-semibold uppercase tracking-wider text-xs text-[#fcf9f8] bg-[#061b0e] hover:bg-[#1b3022] rounded shadow-md transition-all transform active:scale-95"
                >
                  <Send className="w-4 h-4 text-[#fed488]" />
                  Send Inquiry
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
