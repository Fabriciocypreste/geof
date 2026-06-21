import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ShieldAlert, Award, ExternalLink, Linkedin, Instagram, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ContactProps {
  onQuoteClick: () => void;
}

export default function Contact({ onQuoteClick }: ContactProps) {
  const { t } = useLanguage();
  const contactDetails = [
    {
      icon: Phone,
      label: 'PROPOSAL HOTLINE',
      value: '(978) 555-0195',
      href: 'tel:+19785550195'
    },
    {
      icon: Mail,
      label: 'RFPS & ESTIMATES',
      value: 'bids@ga-construction.com',
      href: 'mailto:bids@ga-construction.com'
    },
    {
      icon: Clock,
      label: 'BUSINESS OPERATIONS',
      value: 'Mon - Fri: 7am - 6pm | Sat: 8am - 1pm',
      description: 'Sundays Closed for Field Inspections'
    },
    {
      icon: MapPin,
      label: 'REGIONAL COVERAGE',
      value: 'Essex & Middlesex Counties, MA',
      description: 'Corporate HQ near Beverly, MA 01915'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-brand-ice text-brand-charcoal relative overflow-hidden">
      {/* Light blueprint grid backdrop */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              Secure Consultation
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-charcoal uppercase tracking-tight leading-none">
            Let's Build With<br />
            <span className="text-brand-darkgray font-light">Absolute Confidence</span>
          </h2>
          <div className="w-16 h-1.5 bg-brand-gold mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Tactical Connect Details (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="font-sans text-brand-darkgray text-sm sm:text-base leading-relaxed font-light mb-8">
                Ready to coordinate with G-Giant and Arqevon Builders? Contact our joint bid coordinators directly for telephone consultations, or send over your architectural blueprints via the RFP submittal portal above.
              </p>

              {/* Detail Blocks */}
              <div className="space-y-6 text-left">
                {contactDetails.map((det, idx) => (
                  <div key={idx} className="flex gap-4 items-start pb-4 border-b border-brand-metal/15">
                    <div className="bg-brand-charcoal text-brand-gold p-2.5 rounded shadow">
                      <det.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-brand-metal font-mono uppercase tracking-widest font-bold block">
                        {det.label}
                      </span>
                      {det.href ? (
                        <a
                          href={det.href}
                          className="font-title text-sm font-extrabold text-brand-charcoal hover:text-brand-gold transition-colors mt-0.5 block"
                        >
                          {det.value}
                        </a>
                      ) : (
                        <span className="font-title text-sm font-bold text-brand-charcoal mt-0.5 block">
                          {det.value}
                        </span>
                      )}
                      {(det as any).description && (
                        <span className="text-[11px] font-sans text-brand-darkgray/70 block mt-0.5 font-medium">
                          {(det as any).description}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick action buttons block */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:+19785550195"
                className="bg-brand-charcoal hover:bg-brand-darkgray text-brand-ice text-xs font-heading font-extrabold uppercase tracking-widest px-5 py-3 rounded shadow-lg transition-all"
              >
                Call (978) 555-0195
              </a>
              <button
                onClick={onQuoteClick}
                className="gold-gradient text-brand-charcoal text-xs font-heading font-extrabold uppercase tracking-widest px-5 py-3 rounded shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Request Proposal
              </button>
            </div>

            {/* Premium Social Media Links */}
            <div className="mt-10 pt-8 border-t border-brand-metal/15">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold block mb-4">
                {t('Connect & Follow')}
              </span>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2 bg-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight text-brand-gold text-xs font-mono font-bold tracking-wider uppercase border border-brand-gold/30 rounded shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2 bg-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight text-brand-gold text-xs font-mono font-bold tracking-wider uppercase border border-brand-gold/30 rounded shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://houzz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2 bg-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight text-brand-gold text-xs font-mono font-bold tracking-wider uppercase border border-brand-gold/30 rounded shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Houzz</span>
                </a>
              </div>
            </div>
          </div>

          {/* Blueprint map vector projection (7 Cols) */}
          <div className="lg:col-span-7 flex">
            <div className="bg-brand-charcoal border-2 border-brand-gold p-6 sm:p-8 rounded-lg shadow-2xl relative overflow-hidden flex flex-col justify-between w-full min-h-[350px]">
              
              {/* Backing blueprint grid coordinate metrics */}
              <div className="absolute inset-0 blueprint-grid-dark opacity-15 pointer-events-none" />
              
              {/* Technical blueprint map design with custom SVG */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                <svg className="w-[80%] h-[80%] text-brand-gold/20" viewBox="0 0 200 200">
                  {/* Outer coordinate ring */}
                  <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  
                  {/* Grid quadrants */}
                  <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.5" />
                  
                  {/* Topographic line strokes */}
                  <path d="M 0,20 Q 50,40 100,50 T 200,90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
                  <path d="M 0,110 Q 70,120 120,150 T 200,180" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
                  
                  {/* Angle indicators */}
                  <text x="105" y="15" className="text-[4px] font-mono fill-brand-gold/60">0.00° GRID NORTH</text>
                  <text x="105" y="185" className="text-[4px] font-mono fill-brand-gold/60">DATUM ELEVATION: SEA LEVEL</text>
                </svg>
              </div>

              {/* Glowing center targeted pin layout */}
              <div className="absolute left-[54%] top-[42%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                <span className="absolute w-12 h-12 rounded-full bg-brand-gold/20 animate-ping" />
                <span className="absolute w-5 h-5 rounded-full bg-brand-gold/45" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gold border border-brand-charcoal" />
                
                {/* Pointer Label tags */}
                <div className="absolute top-6 left-6 bg-brand-graphite border border-brand-gold px-2.5 py-1 text-[9px] font-mono text-brand-gold font-bold whitespace-nowrap rounded shadow-lg">
                  BEVERLY MA SEC-01915
                </div>
              </div>

              {/* Corporate Card Header */}
              <div className="relative z-10 text-left border-b border-brand-gold/20 pb-4">
                <span className="text-[9px] tracking-widest font-mono text-brand-gold font-bold block uppercase mb-1">
                  TACTICAL CONTRACTING RADAR
                </span>
                <h3 className="font-title text-sm font-extrabold uppercase text-brand-ice leading-none">
                  Massachusetts Operations HQ
                </h3>
              </div>

              {/* Coordinates and info box */}
              <div className="relative z-10 self-start bg-brand-graphite/90 border border-brand-metal/10 p-4 rounded text-left w-full sm:max-w-xs text-xs font-mono mb-2">
                <span className="text-[9px] text-brand-gold uppercase tracking-wider block font-bold mb-1.5">
                  MAP COORDINATION MARKS
                </span>
                <div className="space-y-1 text-[11px] text-brand-metal">
                  <p>LAT: 42.5584° N</p>
                  <p>LON: 70.8800° W</p>
                  <p>RAD: 50-Mile North Shore Radius</p>
                  <p className="text-emerald-400 font-bold">● HQ Active Readiness</p>
                </div>
              </div>

              {/* Bottom licensing stamp line */}
              <div className="relative z-10 border-t border-brand-gold/20 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] text-brand-metal/60 font-mono gap-2 text-left">
                <span>CONANT ST HQ // PLANNED COORD</span>
                <span className="flex items-center gap-1 text-brand-gold">
                  Licensed State Contractor <ExternalLink className="w-3 h-3" />
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
