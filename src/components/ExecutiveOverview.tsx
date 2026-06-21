import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { EXECUTIVE_CARDS } from '../data/content';
import { Check, ClipboardList, Zap, Sparkles, Building, Hash, Activity, Compass, Ruler } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Standard high-performance counter with requestAnimationFrame for smooth UI rendering
function AnimatedCounter({ to, suffix = "", isFloat = false, duration = 1.8 }: { to: number; suffix?: string; isFloat?: boolean; duration?: number }) {
  const [count, setCount] = useState(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      const currentVal = progress * to;
      setCount(currentVal);
      
      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(step);
      } else {
        setCount(to);
      }
    };
    animationRef.current = window.requestAnimationFrame(step);

    return () => {
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [to, duration]);

  // Display value with consistent decimals if float
  const displayVal = isFloat ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span>
      {displayVal}
      {suffix}
    </span>
  );
}

interface StatCardProps {
  key?: React.Key;
  target: number;
  suffix?: string;
  isFloat?: boolean;
  labelKey: string;
  descKey: string;
  coord: string;
  icon: any;
}

// visionOS-styled Single Stat Card component with cursor tracking radial backlight
function StatCard({ 
  target, 
  suffix = "", 
  isFloat = false, 
  labelKey, 
  descKey, 
  coord, 
  icon: Icon 
}: StatCardProps) {
  const { t } = useLanguage();
  const [hoverCoords, setHoverCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        borderColor: 'rgba(201, 164, 92, 0.5)',
        boxShadow: '0 24px 50px -12px rgba(201, 164, 92, 0.22), 0 0 20px 2px rgba(201, 164, 92, 0.12)' 
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
      className="group relative overflow-hidden bg-white/50 backdrop-blur-md border border-white/85 p-6 rounded-lg shadow-[0_8px_32px_0_rgba(171,142,84,0.03)] flex flex-col justify-between min-h-[175px] cursor-pointer transition-colors duration-300"
    >
      {/* Specular fluid visionOS backlighting */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(130px circle at ${hoverCoords.x}px ${hoverCoords.y}px, rgba(234, 179, 8, 0.08), transparent 80%)`
        }}
      />

      {/* Decorative Blueprint Corner Crosshair Markings */}
      <div className="absolute top-3 right-3 text-brand-gold/20 group-hover:text-brand-gold/50 font-mono text-[9px] transition-colors pointer-events-none select-none">
        [ + ]
      </div>

      <div className="relative z-10">
        {/* Top Header Row with Icon and Register Code */}
        <div className="flex justify-between items-center mb-4">
          <div className="p-1.5 rounded bg-brand-charcoal/5 group-hover:bg-brand-gold/10 text-brand-charcoal/60 group-hover:text-brand-gold transition-colors duration-300">
            <Icon className="w-4 h-4" />
          </div>
          <span className="font-mono text-[8px] text-brand-metal/60 tracking-wider">
            {coord}
          </span>
        </div>

        {/* Counter Value */}
        <div className="font-title text-4xl sm:text-5xl font-black text-brand-charcoal tracking-tight leading-none">
          <AnimatedCounter to={target} suffix={suffix} isFloat={isFloat} />
        </div>

        {/* Dynamic Translated Labels */}
        <h4 className="font-heading font-bold text-xs sm:text-sm text-brand-charcoal/90 mt-3 uppercase tracking-wide leading-tight">
          {t(labelKey)}
        </h4>
        <p className="font-sans text-[11px] text-brand-metal/90 font-light mt-1">
          {t(descKey)}
        </p>
      </div>

      {/* Micro-scale technical ruler drawing at bottom margin */}
      <div className="relative z-10 flex justify-between items-end h-2 mt-4 opacity-30 group-hover:opacity-75 transition-opacity duration-500">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i} 
            className={`w-[1px] bg-brand-gold/60 ${
              i % 5 === 0 ? 'h-2' : i % 2 === 0 ? 'h-1.5' : 'h-1'
            }`} 
          />
        ))}
      </div>
    </motion.div>
  );
}

interface StatItem {
  target: number;
  suffix?: string;
  isFloat?: boolean;
  labelKey: string;
  descKey: string;
  coord: string;
  icon: any;
}

export default function ExecutiveOverview() {
  const { t } = useLanguage();
  const iconList = [ClipboardList, Zap, Sparkles, Building];

  const stats: StatItem[] = [
    {
      target: 340,
      suffix: "+",
      labelKey: "Projects Completed",
      descKey: "Verified Premium Projects",
      coord: "VAL_REG: A-12",
      icon: Hash,
    },
    {
      target: 35,
      suffix: "+",
      labelKey: "Years Combined Experience",
      descKey: "Crafted to Perfection",
      coord: "MC_EXP: 1991",
      icon: Compass,
    },
    {
      target: 280,
      suffix: "+",
      labelKey: "Satisfied Clients",
      descKey: "Azek Certified Masters",
      coord: "CS_SCORE: 10/10",
      icon: Activity,
    },
    {
      target: 0.5,
      suffix: "mm",
      isFloat: true,
      labelKey: "Tolerance Standard",
      descKey: "Total Precision Guarantee",
      coord: "CAD_DEV: TOL-16",
      icon: Ruler,
    },
  ];

  return (
    <section className="py-24 bg-brand-ice text-brand-charcoal relative overflow-hidden" id="about-us">
      {/* Light subtle grid texture overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text/Header portion (Left 5 Cols) */}
          <div className="lg:col-span-5 text-left">
            <span className="text-xs font-heading font-bold text-brand-gold tracking-widest uppercase block mb-3">
              {t('Strategic Blueprint') || 'Strategic Blueprint'}
            </span>
            <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-charcoal tracking-tight uppercase leading-none">
              {t('Executive Overview') ? t('Executive Overview').split(' ')[0] : 'Executive'}<br />
              <span className="text-brand-darkgray font-light">
                {t('Executive Overview') ? t('Executive Overview').split(' ').slice(1).join(' ') : 'Overview'}
              </span>
            </h2>
            <div className="w-16 h-1.5 bg-brand-gold mt-6 mb-8" />
            
            <p className="font-sans text-brand-darkgray text-sm sm:text-base leading-relaxed font-normal text-left md:text-justify text-justify">
              G-Giant Construction Inc. and Arqevon Builders Contracting combine field experience, sophisticated project organization, and structural craftsmanship to deliver construction solutions with absolute precision, complete financial transparency, and maximum long-term property valuation.
            </p>
            
            {/* Fine print list for corporate backing */}
            <div className="mt-8 space-y-3.5">
              {[
                t('Exacting structural and structural-finishing scope guidelines.') || 'Exacting structural and structural-finishing scope guidelines.',
                t('Rigorous material verification and quality inspections.') || 'Rigorous material verification and quality inspections.',
                t('Organized schedule milestones for strict deadline accountability.') || 'Organized schedule milestones for strict deadline accountability.'
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="bg-brand-gold/15 p-1 rounded-full text-brand-gold shrink-0 border border-brand-gold/25">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs sm:text-sm font-semibold text-brand-charcoal/90">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Bento Executive Cards Grid (Right 7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {EXECUTIVE_CARDS.map((card, idx) => {
              const Icon = iconList[idx] || Check;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.025,
                    borderColor: 'rgba(201, 164, 92, 0.65)',
                    boxShadow: '0 24px 50px -12px rgba(201, 164, 92, 0.25), 0 0 20px 2px rgba(201, 164, 92, 0.18)'
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="bg-white/95 border border-brand-metal/35 p-6 rounded-md shadow-sm relative flex flex-col justify-between group overflow-hidden cursor-pointer transition-colors duration-300"
                >
                  {/* Subtle hover accent corner line */}
                  <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                  
                  <div>
                    {/* Header and dynamic icon */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-brand-charcoal/5 p-2 rounded text-brand-charcoal/70 group-hover:bg-brand-gold/10 group-hover:text-brand-gold transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] text-brand-gold font-bold bg-brand-gold/10 px-2 py-0.5 rounded-sm">
                        {card.stat}
                      </span>
                    </div>
                    
                    <h3 className="font-title text-brand-charcoal font-bold text-sm tracking-wide uppercase mb-2">
                      {t(card.title) || card.title}
                    </h3>
                    <p className="font-sans text-brand-darkgray text-xs leading-relaxed font-light">
                      {t(card.desc) || card.desc}
                    </p>
                  </div>
                  
                  {/* Fine structural grid footer decoration */}
                  <div className="mt-4 pt-3 border-t border-brand-metal/10 text-[9px] font-mono text-brand-metal tracking-widest text-right uppercase">
                    PRODUCIBLE SPECS // SEC_{idx + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* visionOS-styled Animated Statistics Section (Full Width Bottom Shelf) */}
        <div className="mt-20 pt-16 border-t border-brand-metal/20">
          <div className="text-center mb-10">
            <span className="text-[10px] font-mono text-brand-gold font-black uppercase tracking-[0.25em] block mb-2">
              Corporate Trust Indicators
            </span>
            <h3 className="font-title text-lg sm:text-xl font-bold text-brand-charcoal uppercase tracking-wider">
              {t('High-Efficiency Audits & Active Benchmarks') || 'High-Efficiency Audits & Active Benchmarks'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <StatCard
                key={idx}
                target={stat.target}
                suffix={stat.suffix || ""}
                isFloat={!!stat.isFloat}
                labelKey={stat.labelKey}
                descKey={stat.descKey}
                coord={stat.coord}
                icon={stat.icon}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
