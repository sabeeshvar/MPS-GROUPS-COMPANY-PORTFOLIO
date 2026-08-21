import React from 'react';
import { Sparkles, Mail, PhoneCall, MapPin, Globe } from 'lucide-react';

export function Contact() {
  const founders = [
    {
      name: 'Sabeeshvar M',
      role: 'Co-Founder & Executive Director',
      email: 'sabeeshvarm@gmail.com',
      phone: '+91 81109 92120',
      linkedin: 'https://www.linkedin.com/in/m-sabeeshvar-09145a31b/'
    },
    {
      name: 'Rubahan P',
      role: 'Co-Founder & Technical Lead',
      email: 'rubahanponraj@gmail.com',
      phone: null,
      linkedin: 'https://www.linkedin.com/in/rubahan/'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-[#f6f3f2]/60 backdrop-blur-md relative overflow-hidden border-t border-[#c3c8c1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-init">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[#775a19] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect With MPS GROUPS</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#061b0e]">
            Get In Touch With Our Team
          </h2>
          <p className="text-base text-[#434843]">
            Reach out directly to the founders for commercial packaging inquiries, R&D sample kits, or strategic bio-material partnerships.
          </p>
        </div>

        {/* Founder Contact Cards with Dark Glassmorphism */}
        <div className="max-w-4xl mx-auto reveal-init">
          
          <div className="p-8 sm:p-10 rounded-xl glass-card-dark shadow-2xl space-y-8">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#775a19]/40 gap-4">
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-[#fed488]">
                  MPS GROUPS
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#c3c8c1] font-bold mt-0.5">
                  Sustainable Innovation Ventures
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#c3c8c1] bg-[#1b3022]/90 backdrop-blur-md px-4 py-2 rounded-md border border-[#fed488]/30 shadow-inner">
                <MapPin className="w-4 h-4 text-[#fed488] shrink-0" />
                <div>
                  <span className="font-bold text-[#fed488]">HQ & R&D Facility:</span> Tamil Nadu, India
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {founders.map((person) => (
                <div key={person.email} className="p-6 rounded-lg bg-[#1b3022]/80 backdrop-blur-md border border-[#fed488]/30 flex flex-col justify-between space-y-4 shadow-md">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-heading font-extrabold text-lg text-[#fed488]">
                          {person.name}
                        </h4>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#c3c8c1]">
                          {person.role}
                        </p>
                      </div>
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} profile`}
                        className="w-8 h-8 rounded-full bg-[#061b0e] text-[#fed488] flex items-center justify-center border border-[#fed488]/40 hover:bg-[#775a19] hover:text-[#fcf9f8] transition-colors shadow-sm"
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="space-y-2.5 text-xs text-[#c3c8c1] pt-2">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-md bg-[#061b0e] text-[#fed488] flex items-center justify-center shrink-0 border border-[#fed488]/30">
                          <Mail className="w-3.5 h-3.5" />
                        </div>
                        <a href={`mailto:${person.email}`} className="text-[#fcf9f8] hover:text-[#fed488] transition-colors font-medium break-all">
                          {person.email}
                        </a>
                      </div>

                      {person.phone && (
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-md bg-[#061b0e] text-[#fed488] flex items-center justify-center shrink-0 border border-[#fed488]/30">
                            <PhoneCall className="w-3.5 h-3.5" />
                          </div>
                          <p className="text-[#fcf9f8] font-medium">{person.phone}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#775a19]/40 text-xs text-center text-[#c3c8c1]">
              🌱 Fast response guaranteed within 24 business hours for sample kits and commercial R&D inquiries.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
