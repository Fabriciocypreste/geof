import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data/content';
import { HelpCircle, ChevronDown, ShieldCheck, FileText, BadgeHelp, ArrowRight } from 'lucide-react';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>('faq-licensing-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden border-t border-brand-gold/15">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-15 pointer-events-none" />

      {/* Subtle background decorative gold flare */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Heading and Slogan Card (5 Cols) */}
          <div className="lg:col-span-5 text-left space-y-8 lg:sticky lg:top-28">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
                <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
                  Corporate Transparency
                </span>
              </div>
              <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice uppercase tracking-tight leading-none">
                Frequently Asked<br />
                <span className="gold-text-gradient">Client Inquiries</span>
              </h2>
              <div className="w-16 h-1.5 bg-brand-gold mt-6 mb-8" />
              <p className="font-sans text-brand-metal text-sm sm:text-base leading-relaxed font-light">
                We believe premium construction requires absolute clarity. Explore our credentials, safety protocols, and standard operating procedures to understand how we protect your real estate investments.
              </p>
            </div>

            {/* Verification highlights card */}
            <div className="vision-glass-gold p-6 rounded-lg space-y-4">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest block font-bold">
                GUARANTEE MATRIX
              </span>
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold/10 p-1.5 rounded text-brand-gold">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs text-brand-ice font-semibold">
                    CSL Licensed & HIC Registered
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold/10 p-1.5 rounded text-brand-gold">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs text-brand-ice font-semibold">
                    $2M General Liability + Full Workers' Comp
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold/10 p-1.5 rounded text-brand-gold">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs text-brand-ice font-semibold">
                    Standardized Milestone Contracts
                  </span>
                </div>
              </div>
            </div>

            {/* Custom RFP CTA link */}
            <div className="text-xs font-mono">
              <span className="text-brand-metal/60">Have a highly technical specifications document?</span>
              <a 
                href="#proposal" 
                className="group flex items-center gap-1.5 text-brand-gold hover:text-brand-goldlight transition-colors mt-2 font-bold uppercase tracking-wider"
              >
                Submit RFP Dossier <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Mini-Accordion (7 Cols) */}
          <div className="lg:col-span-7 space-y-4 w-full">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div 
                  key={faq.id}
                  id={faq.id}
                  className={`transition-all duration-350 rounded-lg relative overflow-hidden ${
                    isOpen 
                      ? 'vision-glass-gold border-brand-gold/50 shadow-lg' 
                      : 'vision-glass border-brand-metal/10 hover:border-brand-gold/35'
                  }`}
                >
                  {/* Visual Left accent indicators */}
                  <div className={`absolute top-0 left-0 w-1 h-full transition-all duration-300 ${
                    isOpen ? 'bg-brand-gold' : 'bg-transparent'
                  }`} />

                  {/* Header Button trigger */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full py-6 px-6 sm:px-8 text-left flex justify-between items-start gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-widest block">
                        {faq.category}
                      </span>
                      <h3 className="font-title text-brand-ice font-bold text-sm sm:text-base uppercase tracking-wide leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    
                    {/* Circle icon indicator */}
                    <div className={`mt-3.5 p-1 rounded-full border transition-all duration-300 shrink-0 ${
                      isOpen 
                        ? 'bg-brand-gold/15 border-brand-gold text-brand-gold rotate-180' 
                        : 'bg-brand-charcoal/40 border-brand-metal/15 text-brand-metal'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Animated Collapse panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 sm:px-8 pb-7 pt-1 border-t border-brand-metal/10">
                          <p className="font-sans text-brand-metal text-xs sm:text-sm leading-relaxed font-light">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
