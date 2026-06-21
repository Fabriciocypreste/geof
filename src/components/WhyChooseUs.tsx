import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US_CARDS } from '../data/content';
import { Check, ShieldCheck, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhyChooseUs() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden">
      {/* Blueprint grid backplane */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      {/* Decorative center gold seal block */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Slogan and Text Sidebar (5 Cols) */}
          <div className="lg:col-span-5 text-left">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
              <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
                {t('Partnership Philosophy')}
              </span>
            </div>
            <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice uppercase tracking-tight leading-none">
              Why Property<br />
              <span className="gold-text-gradient">Owners Trust Us</span>
            </h2>
            <div className="w-16 h-1.5 bg-brand-gold mt-6 mb-8" />
            
            <div className="vision-glass-gold p-6 rounded-lg mb-8">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest block font-bold mb-2">
                Our core promise
              </span>
              <p className="font-sans text-brand-ice text-base italic leading-relaxed font-light text-left md:text-justify text-justify">
                "We believe every construction project should be handled with respect, absolute transparency, and genuine vocational pride. Our goal is to deliver beautiful results that look better, last longer, and add real tangible value to your property."
              </p>
            </div>

            {/* Credential summary text */}
            <p className="font-sans text-brand-metal text-sm leading-relaxed font-light text-left md:text-justify text-justify">
              We understand that contracting is more than just stacking timber or pouring foundations—it is about managing client assets with rigorous corporate governance, respecting project budgets, and crafting architectural details with pride.
            </p>
          </div>

          {/* 8 Quality Merit Cards Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
            {WHY_CHOOSE_US_CARDS.map((card, idx) => (
              <motion.div
                key={idx}
                className="vision-glass vision-glass-interactive p-5 rounded-lg flex gap-4 items-start relative overflow-hidden group"
              >
                {/* Thin top accent gold bar */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-brand-gold/20 group-hover:bg-brand-gold transition-colors" />

                <div className="bg-brand-gold/10 p-2 rounded text-brand-gold shrink-0 border border-brand-gold/20">
                  <Check className="w-4 h-4" />
                </div>
                
                <div>
                  <h3 className="font-title text-brand-ice font-bold text-xs uppercase tracking-wide">
                    {card.title}
                  </h3>
                  <p className="font-sans text-brand-metal text-xs mt-1.5 font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
