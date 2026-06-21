import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/content';
import { ChevronLeft, ChevronRight, Star, Quote, Award, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlider = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const prevSlider = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const setSliderIndex = (index: number) => {
    setCurrentIndex(index);
  };

  // Autoplay functionality with active guard
  useEffect(() => {
    if (isPlaying) {
      timeoutRef.current = setTimeout(nextSlider, 6500);
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex, isPlaying]);

  const activeTest = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden">
      {/* Blueprint grid backplane */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      {/* Decorative center radial gold flare for elite status */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              {t('Corporate Integrity & Social Proof')}
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice uppercase tracking-tight leading-none">
            Partnership Achievements &<br />
            <span className="gold-text-gradient">{t('Certified Client Testimonials')}</span>
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-5" />
          <p className="font-sans text-brand-metal text-sm sm:text-base leading-relaxed font-light">
            {t('Read direct reports and letters of appreciation from high-spec residential estate owners and commercial property developers. Our dedication to premium construction and strict budget alignment is detailed below.')}
          </p>
        </div>

        {/* Master Slider Showcase Frame */}
        <div 
          className="max-w-4xl mx-auto align-stretch relative"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Main Card with Glassmorphic Accent */}
          <div className="vision-glass-gold p-8 sm:p-12 md:p-16 rounded-xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
            {/* Background design accents */}
            <div className="absolute -top-12 -left-12 text-brand-gold/5 pointer-events-none">
              <Quote className="w-56 h-56 transform rotate-180" />
            </div>
            
            <div className="absolute top-4 right-6 text-brand-gold/15 pointer-events-none">
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                {t('VERIFIED SOCIAL REPORT // T5_REF')}
              </span>
            </div>

            {/* Micro Details Title Header */}
            <div className="flex justify-between items-center border-b border-brand-gold/10 pb-5 mb-8 relative z-10">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] text-brand-gold tracking-widest uppercase font-bold">
                  {t('TRANSPARENT FIDELITY SCORE: 100%')}
                </span>
              </div>
              <div className="flex items-center gap-1 text-brand-gold">
                {[...Array(activeTest.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold stroke-brand-gold" />
                ))}
              </div>
            </div>

            {/* Testimonial Quote with Sliding Animation */}
            <div className="relative z-10 flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTest.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  <blockquote className="font-sans text-brand-ice text-base sm:text-lg md:text-xl font-normal leading-relaxed text-left md:text-justify text-justify">
                    "{t(activeTest.content)}"
                  </blockquote>

                  {/* Profile Layout Block */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-6 border-t border-brand-gold/10 gap-4 text-left">
                    <div>
                      <h4 className="font-title text-base font-extrabold text-brand-ice uppercase tracking-wide">
                        {activeTest.author}
                      </h4>
                      <p className="font-sans text-brand-goldlight text-xs font-semibold uppercase tracking-wider mt-0.5">
                        {t(activeTest.role)} • {activeTest.location}
                      </p>
                    </div>

                    <div className="bg-brand-charcoal/80 border border-brand-gold/30 px-3.5 py-2 rounded flex items-center gap-2 max-w-fit">
                      <Award className="w-4 h-4 text-brand-gold" />
                      <div>
                        <span className="text-[8px] text-brand-metal font-mono block uppercase leading-none">{t('PROJECT COMMISSION')}</span>
                        <span className="text-xs text-brand-ice font-bold font-heading uppercase tracking-wide">
                          {t(activeTest.projectType)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Decorative bottom lines */}
            <div className="border-t border-brand-gold/10 mt-8 pt-4 flex justify-between items-center text-[10px] text-brand-metal/40 font-mono">
              <span>{t('ACTIVE MONITOR DESK: INTERACTIVE_SLIDE_v1.0')}</span>
              <span className="flex items-center gap-1 text-brand-gold/60">
                <Sparkles className="w-3.5 h-3.5" /> {t('High-Spec Quality Guarantee')}
              </span>
            </div>
          </div>

          {/* Navigation Controls Arrow elements */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-6 lg:-left-20 z-15">
            <button
              onClick={prevSlider}
              className="bg-brand-graphite hover:bg-brand-gold text-brand-ice hover:text-brand-charcoal p-3 rounded-full border-2 border-brand-gold shadow-lg transition-all active:scale-90 cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-6 lg:-right-20 z-15">
            <button
              onClick={nextSlider}
              className="bg-brand-graphite hover:bg-brand-gold text-brand-ice hover:text-brand-charcoal p-3 rounded-full border-2 border-brand-gold shadow-lg transition-all active:scale-90 cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dot Pagination Selector */}
          <div className="flex justify-center items-center gap-3 mt-8 relative z-20">
            {TESTIMONIALS.map((test, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={test.id}
                  onClick={() => setSliderIndex(index)}
                  className={`relative h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-8 bg-brand-gold' : 'w-2 bg-brand-metal/30 hover:bg-brand-gold/60'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              );
            })}
          </div>

        </div>

        {/* Floating statistics below for extra social proof */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20 border-t border-brand-gold/20 pt-12">
          {[
            { stat: '100%', label: 'Budget Compliance' },
            { stat: '40+', label: 'North Shore Decks Built' },
            { stat: '0%', label: 'Construction Incidents' },
            { stat: '15+', label: 'Years Combined Lead Ex' }
          ].map((item, idx) => (
            <div key={idx} className="vision-glass p-5 rounded-lg text-center relative overflow-hidden hover:border-brand-gold/40 transition-all duration-300">
              <div className="absolute top-0 left-0 w-2 h-2 bg-brand-gold/30 rounded-br" />
              <span className="font-title text-2xl sm:text-3xl font-black gold-text-gradient block uppercase">
                {item.stat}
              </span>
              <span className="font-sans text-[11px] text-brand-metal tracking-wider uppercase font-semibold block mt-1.5">
                {t(item.label)}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
