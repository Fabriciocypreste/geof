import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 600px (past the hero section)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="back-to-top-btn"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ 
            scale: 1.08, 
            backgroundColor: 'rgba(36, 41, 49, 0.85)',
            borderColor: 'rgba(229, 195, 132, 0.6)',
            boxShadow: '0 0 25px rgba(188, 149, 76, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
          }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 rounded-full border border-brand-gold/25 text-brand-gold bg-brand-charcoal/45 backdrop-blur-xl shadow-2xl transition-all duration-350 flex items-center justify-center cursor-pointer group"
          title="Scroll back to top"
          aria-label="Back to top"
        >
          {/* Subtle light reflection sheen */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
          
          <ArrowUp className="w-5 h-5 text-brand-gold group-hover:text-brand-goldlight group-hover:-translate-y-0.5 transition-all duration-300 pointer-events-none" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
