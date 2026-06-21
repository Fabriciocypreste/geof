import React from 'react';
import { motion } from 'motion/react';
import { Award, Hammer, Compass, Shield, ArrowRight, User, Calendar, FileText, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GGiantLogo, ArqevonLogo } from './BrandingLogos';

interface HeroProps {
  onQuoteClick: () => void;
}

export default function Hero({ onQuoteClick }: HeroProps) {
  const { t } = useLanguage();

  const floatingCredentials = [
    {
      icon: Shield,
      title: t('Fully Licensed & Insured'),
      desc: t('Complete liability and bonding')
    },
    {
      icon: Hammer,
      title: t('Premium Finish Work'),
      desc: t('Exacting standards of detail')
    },
    {
      icon: Compass,
      title: t('Residential & Commercial'),
      desc: t('Versatile engineering capabilities')
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-brand-charcoal flex flex-col justify-center pt-24 pb-16 overflow-hidden blueprint-grid-dark"
    >
      {/* Decorative Blueprint Lines and Accents */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {/* Horizontal engineering datum line */}
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-brand-gold/15" />
        <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-brand-gold/15" />
        {/* Vertical alignment line */}
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-brand-gold/15" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-brand-gold/15" />

        {/* Blueprint technical draft annotations */}
        <div className="absolute top-28 left-8 text-[9px] font-mono text-brand-gold/30 uppercase tracking-widest hidden md:block">
          DATUM ELEVATION: 104.6' | SCALE: 1/4" = 1'-0"
        </div>
        <div className="absolute bottom-12 right-12 text-[9px] font-mono text-brand-gold/30 uppercase tracking-widest hidden md:block">
          G-GIANT // ARQEVON CONTRACTING SPEC-04
        </div>

        {/* Top-right blueprint dimensions look */}
        <svg className="absolute right-10 top-24 w-48 h-48 text-brand-gold/10 hidden lg:block" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
          <text x="54" y="15" className="text-[5px] font-mono fill-brand-gold/30">N. 42° 33' E.</text>
        </svg>
      </div>

      {/* Decorative Gold Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main content pane */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Partnership banner tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-brand-graphite border border-brand-gold/35 rounded-sm mb-6"
            >
              <Award className="w-3.5 h-3.5 text-brand-gold" />
              <span className="text-[10px] sm:text-xs font-heading font-semibold text-brand-gold tracking-widest uppercase">
                {t('Strategic Construction Partnership')}
              </span>
            </motion.div>

            {/* Giant executive typography headings */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-title text-4xl sm:text-6xl lg:text-[70px] leading-none font-extrabold text-brand-ice tracking-tighter"
            >
              {t('Building Spaces.')}<br />
              <span className="gold-text-gradient">{t('Creating Value.')}</span>
            </motion.h1>

            {/* Structured description text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-brand-metal font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed mt-6 mb-8 max-w-xl text-left md:text-justify text-justify"
            >
              {t('Premium construction, remodeling, framing, flooring, and contracting services engineered for maximum durability, visual luxury, and real estate equity.')}
            </motion.p>

            {/* Elegant luxury buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onQuoteClick}
                className="vision-btn-gold text-center px-6 py-3.5 font-heading font-bold text-xs uppercase tracking-widest rounded-sm cursor-pointer"
              >
                {t('Request a Proposal')}
              </button>
              <a
                href="#services"
                className="px-6 py-3.5 border border-brand-gold/35 hover:border-brand-gold text-brand-ice text-center font-heading font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-brand-gold/5 transition-all flex items-center justify-center gap-2 bg-brand-charcoal/40 backdrop-blur-md"
              >
                <span>{t('View Our Services')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>

            {/* Footnote about coverage */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-6 flex items-center gap-2 text-brand-metal/60 text-xs font-mono"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t('Actively Serving Beverly, Salem, Andover, and the North Shore, MA')}</span>
            </motion.div>
          </div>

          {/* Right graphic presentation card - Executive Report Cover Recreation */}
          <div className="lg:col-span-5 w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative bg-[#0d1118]/95 border-2 border-brand-gold/60 rounded-lg p-5 sm:p-6 shadow-2xl overflow-hidden select-none"
            >
              {/* Subtle background technical mesh pattern */}
              <div className="absolute inset-0 blueprint-grid opacity-[0.06] pointer-events-none" />

              {/* Decorative engineering corner frames */}
              <div className="absolute top-0 right-0 w-12 h-[2px] bg-brand-gold" />
              <div className="absolute top-0 right-0 w-[2px] h-12 bg-brand-gold" />
              <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-brand-gold" />
              <div className="absolute bottom-0 left-0 w-[2px] h-12 bg-brand-gold" />

              {/* LOGOS TOP REGISTER */}
              <div className="grid grid-cols-2 gap-4 items-center pb-4 border-b border-brand-gold/15">
                {/* G-Giant Logo Panel */}
                <div className="flex flex-col items-center text-center">
                  <GGiantLogo className="w-16 h-16 hover:scale-105 transition-transform duration-300" />
                  <span className="text-[10px] font-heading font-black text-brand-ice tracking-tight mt-1">
                    G-GIANT CONSTRUCTION INC.
                  </span>
                  <span className="text-[6.5px] font-mono text-brand-gold/80 tracking-widest mt-0.5 leading-none">
                    BUILT ON QUALITY. FINISHED WITH PRIDE.
                  </span>
                </div>

                {/* Arqevon Logo Panel */}
                <div className="flex flex-col items-center text-center border-l border-brand-gold/15 pl-4">
                  <ArqevonLogo className="w-16 h-16 hover:scale-105 transition-transform duration-300" />
                  <span className="text-[10px] font-heading font-black text-brand-ice tracking-tight mt-1">
                    ARQEVON BUILDERS
                  </span>
                  <span className="text-[6.5px] font-mono text-brand-gold/80 tracking-widest mt-0.5 leading-none">
                    BUILDING SPACES. CREATING VALUE.
                  </span>
                </div>
              </div>

              {/* MAIN COVER REPORT TYPOGRAPHY */}
              <div className="py-6 text-center">
                {/* PART 1 Badge banner header */}
                <div className="flex justify-center items-center gap-3 mb-1.5">
                  <div className="w-8 h-[1px] bg-brand-gold/30" />
                  <span className="text-[9px] font-mono font-bold text-brand-gold tracking-[0.2em] uppercase">
                    PARTE 1 / PART 1
                  </span>
                  <div className="w-8 h-[1px] bg-brand-gold/30" />
                </div>

                <h3 className="font-title text-3xl sm:text-4xl font-extrabold text-brand-ice tracking-tight uppercase leading-none">
                  EXECUTIVE REPORT
                </h3>
                
                <p className="font-sans text-[10px] text-brand-metal font-medium uppercase tracking-[0.18em] mt-1.5">
                  PROJECT OVERVIEW AND PROPOSAL
                </p>

                {/* Golden minimalist house graphic frame anchor */}
                <div className="flex justify-center items-center gap-3 mt-4">
                  <div className="w-12 h-[1px] bg-brand-gold/20" />
                  <svg className="w-7 h-5 text-brand-gold/70" viewBox="0 0 30 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 2 L27 12 L24 12 L24 18 L18 18 L18 13 L12 13 L12 18 L6 18 L6 12 L3 12 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <rect x="13" y="7" width="4" height="4" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  <div className="w-12 h-[1px] bg-brand-gold/20" />
                </div>
              </div>

              {/* INTEGRATED DARK LOCATION STRAP */}
              <div className="bg-[#080b0f] border-y border-brand-gold/30 py-2.5 px-4 rounded mb-5 flex items-center gap-3">
                <div className="bg-brand-gold/10 p-1.5 rounded text-brand-gold border border-brand-gold/25 relative">
                  <MapPin className="w-4 h-4" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-brand-metal tracking-wider uppercase block leading-none">
                    PROPERTY SITE ADDRESS
                  </span>
                  <span className="text-[11px] sm:text-[12px] font-heading font-black text-brand-ice tracking-wide mt-0.5 block">
                    71 CONANT ST, BEVERLY, MA 01915
                  </span>
                </div>
              </div>

              {/* EXECUTIVE REPORT DOSSIER GRID */}
              <div className="grid grid-cols-3 gap-2 border-b border-brand-gold/15 pb-4 mb-4 select-none">
                {/* PREPARED FOR user info */}
                <div className="flex flex-col items-center text-center">
                  <div className="bg-brand-gold hover:brightness-110 p-1.5 rounded-full text-brand-charcoal mb-1 w-7 h-7 flex items-center justify-center shadow-md">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[7.5px] text-brand-metal font-mono block uppercase leading-none">PREPARED FOR:</span>
                  <span className="text-[10px] font-heading font-bold text-brand-ice mt-0.5 leading-tight block">
                    James Elliott
                  </span>
                  <span className="text-[7px] text-brand-metal/60 font-mono block mt-0.5 truncate max-w-full">
                    Property Owner
                  </span>
                </div>

                {/* COMMISSION DATE info */}
                <div className="flex flex-col items-center text-center border-x border-brand-gold/10 px-1">
                  <div className="bg-brand-gold hover:brightness-110 p-1.5 rounded-full text-brand-charcoal mb-1 w-7 h-7 flex items-center justify-center shadow-md">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[7.5px] text-brand-metal font-mono block uppercase leading-none">DATE:</span>
                  <span className="text-[10px] font-heading font-bold text-brand-ice mt-0.5 leading-tight block">
                    May 21, 2025
                  </span>
                  <span className="text-[7px] text-brand-metal/60 font-mono block mt-0.5">
                    Strategic Phase
                  </span>
                </div>

                {/* PREPARED BY partnership info */}
                <div className="flex flex-col items-center text-center">
                  <div className="bg-brand-gold hover:brightness-110 p-1.5 rounded-full text-brand-charcoal mb-1 w-7 h-7 flex items-center justify-center shadow-md">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[7.5px] text-brand-metal font-mono block uppercase leading-none">PREPARED BY:</span>
                  <span className="text-[8px] font-heading font-bold text-brand-ice mt-0.5 leading-tight block truncate max-w-full">
                    G-Giant & Arqevon
                  </span>
                  <span className="text-[7px] text-brand-metal/60 font-mono block mt-0.5">
                    Fully Insured
                  </span>
                </div>
              </div>

              {/* FOOTER METADATA LABEL STRAP */}
              <div className="bg-[#0a0d13] p-2 rounded flex items-center justify-center gap-1.5 border border-brand-gold/25">
                <Award className="w-3.5 h-3.5 text-brand-gold shrink-0 animate-pulse" />
                <span className="text-[8px] sm:text-[9.5px] font-mono text-brand-gold font-bold uppercase tracking-widest leading-none">
                  STRATEGIC CONSTRUCTION PARTNERSHIP
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
