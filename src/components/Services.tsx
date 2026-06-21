import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data/content';
import * as LucideIcons from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesProps {
  onQuoteWithService: (serviceTitle: string) => void;
}

export default function Services({ onQuoteWithService }: ServicesProps) {
  const { t } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Helper to dynamically render a Lucide component
  const getIcon = (iconName: string) => {
    // Treat SquareDot as SquareDot if available, else CircleDot or Hammer configuration
    const name = iconName === 'SquareDot' ? 'CircleHelp' : iconName;
    const IconComponent = (LucideIcons as any)[name] || LucideIcons.Hammer;
    return <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />;
  };

  return (
    <section id="services" className="py-24 bg-brand-ice text-brand-charcoal relative overflow-hidden">
      {/* Light subtle engineering blueprints grid */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              {t('Contracting Capabilities')}
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-charcoal uppercase tracking-tight">
            Our Elite Services
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-5" />
          <p className="font-sans text-brand-darkgray text-sm sm:text-base leading-relaxed font-light">
            Complete high-spec residential construction, framing, structural outdoor decking systems, finish trimming, and professional general contracting solutions built on quality materials and finished with pride.
          </p>
        </div>

        {/* 8-Card Grid with Staggered Entrance and Premium Hover Dynamics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {SERVICES.map((srv) => {
            const isHovered = hoveredCard === srv.id;
            return (
              <motion.div
                key={srv.id}
                onMouseEnter={() => setHoveredCard(srv.id)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ y: -6 }}
                className="bg-white border border-brand-metal/30 p-6 rounded-sm shadow-sm hover:shadow-xl transition-all relative flex flex-col justify-between group h-full"
              >
                {/* Thin gold accent line that lights up on hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-brand-gold transition-all duration-300 ${
                    isHovered ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                  }`}
                />

                {/* Card Header & Custom Icon */}
                <div>
                  <div className="flex justify-between items-center mb-5">
                    <div className="bg-brand-charcoal text-brand-gold p-3 rounded-sm border border-brand-gold/30 shadow-sm group-hover:bg-brand-gold group-hover:text-brand-charcoal group-hover:border-brand-gold transition-colors duration-300">
                      {getIcon(srv.iconName)}
                    </div>
                    <span className="text-[10px] font-mono text-brand-metal/60 uppercase tracking-widest font-bold">
                      #{srv.id.slice(0, 4)}
                    </span>
                  </div>

                  <h3 className="font-title text-brand-charcoal text-sm sm:text-base font-extrabold uppercase tracking-tight mb-2">
                    {srv.title}
                  </h3>
                  <p className="font-sans text-brand-darkgray text-xs leading-relaxed font-normal mb-5">
                    {srv.description}
                  </p>

                  {/* Highlight checklist bullet points */}
                  <div className="border-t border-brand-metal/20 pt-4 mt-2">
                    <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider font-bold block mb-2">
                      Engineering Focus
                    </span>
                    <ul className="space-y-1.5">
                      {srv.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-[11px] font-medium text-brand-charcoal/90">
                          <span className="w-1 h-1 bg-brand-gold rounded-full" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Instant Quote Call To Action */}
                <div className="mt-6 pt-4 border-t border-brand-metal/10">
                  <button
                    onClick={() => onQuoteWithService(srv.title)}
                    className="flex items-center gap-1.5 text-[10px] font-heading font-extrabold text-brand-gold hover:text-brand-charcoal hover:underline tracking-widest uppercase cursor-pointer"
                  >
                    <span>Request Proposal</span>
                    <LucideIcons.ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
