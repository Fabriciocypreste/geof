import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/content';
import { Dot } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLanguage();
  return (
    <section id="process" className="py-24 bg-brand-ice text-brand-charcoal relative overflow-hidden">
      {/* Blueprint grid on white */}
      <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
         {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              {t('Execution Standards')}
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-charcoal uppercase tracking-tight">
            Our Construction Process
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-5" />
          <p className="font-sans text-brand-darkgray text-sm sm:text-base leading-relaxed font-light">
            We operate with clear military-spec phases to eliminate guesswork. From immediate consultation bounds to our exhaustive final finish review, your contract is built under complete executive control.
          </p>
        </div>

        {/* Large Stepped Grid Lineage Layout */}
        <div className="relative">
          
          {/* Middle Connecting Line for Larger Viewports */}
          <div className="absolute left-[16px] md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-gold via-brand-metal/40 to-brand-gold/60 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12 sm:space-y-16">
            {PROCESS_STEPS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className={`flex flex-col sm:flex-row items-stretch relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-[16px] sm:left-1/2 top-0 sm:top-5 -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-brand-charcoal border-2 border-brand-gold text-brand-gold font-mono text-xs font-bold flex items-center justify-center shadow-lg">
                      {item.step}
                    </div>
                  </div>

                  {/* Left Column Content Block */}
                  <div className={`pl-12 sm:pl-0 sm:w-1/2 flex ${
                    isEven ? 'sm:justify-end sm:pr-12' : 'sm:justify-start sm:pl-12'
                  }`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6 }}
                      className="bg-white border border-brand-metal/35 p-6 rounded-sm shadow-sm hover:shadow-md transition-all w-full max-w-lg relative group overflow-hidden"
                    >
                      {/* Technical side indicator */}
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-gold hover:w-2 transition-all" />

                      <div className="flex justify-between items-start mb-2 pl-3">
                        <div>
                          <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-wider block">
                            PHASE {item.step}
                          </span>
                          <h3 className="font-title text-brand-charcoal text-base font-extrabold uppercase tracking-tight mt-0.5">
                            {item.title}
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono text-brand-metal bg-brand-charcoal/5 px-2 py-0.5 rounded-sm uppercase font-semibold">
                          {item.subtitle}
                        </span>
                      </div>

                      <p className="font-sans text-brand-darkgray text-xs sm:text-sm font-light leading-relaxed pl-3 mt-3 text-left md:text-justify text-justify">
                        {item.description}
                      </p>

                    </motion.div>
                  </div>

                  {/* Right Blank Spacer Column representing balance */}
                  <div className="hidden sm:block sm:w-1/2" />

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
