import React from 'react';
import { motion } from 'motion/react';
import { Award, Hammer, Compass, Shield, ArrowRight, User, Calendar, FileText, MapPin, ChevronRight, ChevronLeft, Minimize2 } from 'lucide-react';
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

          {/* Right graphic presentation card - Rebuilders Luxury Showcase Slider */}
          <div className="lg:col-span-5 w-full relative">
            <HeroShowcaseSlider t={t} />
          </div>

        </div>
      </div>

      {/* Rebuilders-Style Bottom High-Density Corporate Stats Banner */}
      <div className="relative z-20 mt-16 border-y border-brand-gold/15 bg-brand-charcoal/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-brand-gold/15">
            <div className="pt-4 md:pt-0">
              <span className="font-title text-3xl sm:text-4xl font-black text-brand-gold block antialiased">
                450+
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-brand-metal uppercase tracking-widest block mt-1.5">
                {t('Projects Completed')}
              </span>
            </div>
            <div className="pt-4 md:pt-0 pl-1">
              <span className="font-title text-3xl sm:text-4xl font-black text-brand-gold block antialiased">
                25+
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-brand-metal uppercase tracking-widest block mt-1.5">
                {t('Years Experience')}
              </span>
            </div>
            <div className="pt-4 md:pt-0 pl-1">
              <span className="font-title text-3xl sm:text-4xl font-black text-brand-gold block antialiased">
                100%
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-brand-metal uppercase tracking-widest block mt-1.5">
                {t('Insured & Licensed')}
              </span>
            </div>
            <div className="pt-4 md:pt-0 pl-1">
              <span className="font-title text-3xl sm:text-4xl font-black text-brand-gold block antialiased">
                0.5mm
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-brand-metal uppercase tracking-widest block mt-1.5">
                {t('Precision Guarantee')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sub-component: High-end project slideshow
import { useState, useEffect } from 'react';

interface ShowcaseSlide {
  id: number;
  title: Record<string, string>;
  category: Record<string, string>;
  location: string;
  specs: Array<{ label: Record<string, string>; value: string }>;
  imageUrl: string;
}

const HERO_SLIDES: ShowcaseSlide[] = [
  {
    id: 1,
    title: {
      en: 'The Conant Estate Luxury Deck',
      es: 'Terraza de Lujo Finca Conant',
      pt: 'Deck de Luxo do Conant Estate'
    },
    category: {
      en: 'Luxury Residential',
      es: 'Residencial de Lujo',
      pt: 'Residencial de Luxo'
    },
    location: 'Beverly, MA',
    specs: [
      { label: { en: 'Area', es: 'Área', pt: 'Área' }, value: '1,200 sq. ft.' },
      { label: { en: 'Materials', es: 'Materiales', pt: 'Materiais' }, value: 'Hardwood Azek' },
      { label: { en: 'Structure', es: 'Estructura', pt: 'Estruturação' }, value: 'Grade-9 Treated Steel' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 2,
    title: {
      en: 'Waterfront Framing Engineering',
      es: 'Ingeniería Estructural Salem',
      pt: 'Engenharia de Estrutura Salem'
    },
    category: {
      en: 'Structural Engineering',
      es: 'Ingeniería Estructural',
      pt: 'Engenharia Estrutural'
    },
    location: 'Salem, MA',
    specs: [
      { label: { en: 'Framing System', es: 'Marco Estructural', pt: 'Sistemas Frame' }, value: 'Heavy Wood & Alloy' },
      { label: { en: 'Wind Capacity', es: 'Carga Máx', pt: 'Resistência Vento' }, value: 'Up to 140 MPH' },
      { label: { en: 'Standard', es: 'Norma Técnica', pt: 'Padrão Rigoroso' }, value: 'MA 9th Ed Compliant' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 3,
    title: {
      en: 'Andover Chevron Masterwork',
      es: 'Chevron de Lujo Andover',
      pt: 'Obra Prisma Chevron Andover'
    },
    category: {
      en: 'Commercial Contracting',
      es: 'Contratacción Comercial',
      pt: 'Contratos Comerciais'
    },
    location: 'Andover, MA',
    specs: [
      { label: { en: 'Wood Specie', es: 'Tipo de Madera', pt: 'Madeira Nobre' }, value: 'European White Oak' },
      { label: { en: 'Plank Size', es: 'Dimensiones', pt: 'Tamanho Prancha' }, value: '8-inch Select Grade' },
      { label: { en: 'Acoustics', es: 'Índice Acústico', pt: 'Classif. Acústica' }, value: 'IIC 62 Suppressed' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=1000'
  }
];

function HeroShowcaseSlider({ t }: { t: (key: string) => string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const currentLang = localStorage.getItem('language') || 'en';

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 50); // 5 seconds duration (50ms * 100)

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const slide = HERO_SLIDES[currentIndex];
  const activeTitle = slide.title[currentLang] || slide.title['en'];
  const activeCategory = slide.category[currentLang] || slide.category['en'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/3] lg:aspect-[4/5] xl:aspect-[4/5.2] border-2 border-brand-gold/45 rounded-lg overflow-hidden glass-premium shadow-2xl"
    >
      {/* Slide Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.imageUrl}
          alt={activeTitle}
          className="w-full h-full object-cover transition-all duration-1000 scale-[1.03] select-none filter brightness-[0.6] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle glass blueprint lines overlapping the image */}
        <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-charcoal/20" />
      </div>

      {/* Engineering Accent Corner Frames */}
      <div className="absolute top-0 right-0 w-12 h-[2px] bg-brand-gold z-10" />
      <div className="absolute top-0 right-0 w-[2px] h-12 bg-brand-gold z-10" />
      <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-brand-gold z-10" />
      <div className="absolute bottom-0 left-0 w-[2px] h-12 bg-brand-gold z-10" />

      {/* Slide Index Badge Top Right */}
      <div className="absolute top-4 left-4 z-10 bg-brand-charcoal/80 backdrop-blur-md border border-brand-gold/30 px-3 py-1 font-mono text-[9px] font-bold text-brand-gold tracking-widest rounded-sm">
        0{currentIndex + 1} / 0{HERO_SLIDES.length}
      </div>

      {/* Slide Floating Tech Categories Badge */}
      <div className="absolute top-4 right-4 z-10 flex gap-1.5">
        <div className="bg-[#0B1F2A]/90 backdrop-blur-md border border-emerald-500/30 text-emerald-400 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider rounded-sm flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>LIVE SPEC</span>
        </div>
      </div>

      {/* Main Glassmorphic Slide Information Box */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-3">
        {/* Glass Box */}
        <div className="bg-brand-charcoal/85 backdrop-blur-xl border border-brand-gold/25 p-4 sm:p-5 rounded-md shadow-2xl relative overflow-hidden">
          {/* Metallic gloss */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20" />
          
          <span className="text-[9px] font-mono font-bold text-brand-gold uppercase tracking-[0.2em] block mb-1">
            {activeCategory}
          </span>
          <h3 className="font-title text-base sm:text-lg md:text-xl font-black text-brand-ice uppercase tracking-normal leading-tight mb-2.5">
            {activeTitle}
          </h3>

          {/* Specs List */}
          <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-brand-gold/15 text-left mb-1">
            {slide.specs.map((spec, sIdx) => {
              const activeLabel = spec.label[currentLang] || spec.label['en'];
              return (
                <div key={sIdx} className="flex flex-col">
                  <span className="text-[7.5px] sm:text-[8px] text-brand-metal font-mono uppercase tracking-wider leading-none">
                    {activeLabel}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-heading font-black text-brand-ice tracking-tight mt-1 truncate">
                    {spec.value}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Location Badge */}
          <div className="mt-3 pt-2 border-t border-brand-gold/10 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[9px] font-mono text-brand-metal">
              <MapPin className="w-3 h-3 text-brand-gold shrink-0" />
              <span>{slide.location}</span>
            </span>
            <span className="text-[8px] sm:text-[9px] font-mono text-brand-gold font-bold uppercase tracking-widest">
              G-GIANT // ARQEVON
            </span>
          </div>
        </div>

        {/* Action controls row */}
        <div className="flex items-center justify-between gap-4 bg-brand-charcoal/80 backdrop-blur-md border border-brand-gold/20 p-2 rounded">
          {/* Previous Slide Button */}
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold/10 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Slider duration progress visualizer bar */}
          <div className="flex-1 bg-brand-gold/10 h-1 rounded-full relative overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-gold to-brand-goldlight h-full transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Next Slide Button */}
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold/10 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

