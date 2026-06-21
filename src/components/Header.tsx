import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, FileText, Award, Globe, ChevronDown, Mail, Clock } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';
import { GGiantLogo, ArqevonLogo } from './BrandingLogos';

interface HeaderProps {
  onQuoteClick: () => void;
}

export default function Header({ onQuoteClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  
  // Track desktop active submenu index
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  // Track mobile expanded submenu indexes
  const [mobileDropdownStates, setMobileDropdownStates] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'pt', label: 'Português', flag: '🇧🇷' }
  ];

  const currentLangObj = languages.find(l => l.code === language) || languages[0];

  const navMenu = [
    {
      label: t('Home'),
      href: '#home',
      type: 'link' as const,
    },
    {
      label: t('Company'),
      type: 'dropdown' as const,
      items: [
        { name: t('About'), href: '#about', desc: t('Strategic Partnership & History') },
        { name: t('Process'), href: '#process', desc: t('6-Step Execution Standard') },
        { name: t('Reviews'), href: '#testimonials', desc: t('Client Success & Testimonials') }
      ]
    },
    {
      label: t('Solutions'),
      type: 'dropdown' as const,
      items: [
        { name: t('Services'), href: '#services', desc: t('Framing, Flooring & Decks') },
        { name: t('Projects'), href: '#projects', desc: t('Engineering & Construction Portfolio') },
        { name: t('FAQ'), href: '#faq', desc: t('Tolerances, Licences & Cost Answers') }
      ]
    },
    {
      label: t('Connect'),
      type: 'dropdown' as const,
      items: [
        { name: t('Proposal'), href: '#proposal', desc: t('Instant Strategic Formulation') },
        { name: t('Contact'), href: '#contact', desc: t('Official Project Inquiries') }
      ]
    }
  ];

  const renderLanguageSwitcher = (placement: 'desktop' | 'mobile-toggle' | 'mobile-drawer') => {
    const isMobileDrawer = placement === 'mobile-drawer';
    return (
      <div className="relative">
        <button
          onClick={() => setLangMenuOpen(!langMenuOpen)}
          className={`flex items-center gap-1.5 rounded-sm border transition-all backdrop-blur-md cursor-pointer select-none ${
            isMobileDrawer 
              ? 'px-4 py-2.5 border-brand-gold/30 hover:border-brand-gold/60 text-brand-ice text-xs bg-brand-charcoal/40 w-full justify-between'
              : 'px-2.5 py-1.5 border-brand-gold/25 hover:border-brand-gold/60 text-brand-ice font-mono text-[10px] tracking-wider uppercase bg-brand-charcoal/30 hover:bg-brand-charcoal/50'
          }`}
          aria-label="Select Language"
        >
          <span className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-brand-gold" />
            <span>{isMobileDrawer ? `${currentLangObj.flag} ${currentLangObj.label}` : currentLangObj.code}</span>
          </span>
          <ChevronDown className={`w-3 h-3 text-brand-gold/60 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {langMenuOpen && (
            <>
              {/* Backdrop layer to close cleanly */}
              <div className="fixed inset-0 z-40 cursor-default" onClick={() => setLangMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
                className={`absolute bg-[#0d1015]/95 backdrop-blur-xl border border-brand-gold/30 rounded shadow-2xl p-1 z-50 overflow-hidden ${
                  isMobileDrawer ? 'left-0 right-0 mt-1 w-full' : 'right-0 mt-2 w-32'
                }`}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-sm font-sans text-xs tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                      language === lang.code
                        ? 'bg-brand-gold text-brand-charcoal font-bold'
                        : 'text-brand-metal hover:text-white hover:bg-brand-gold/15'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-charcoal/95 backdrop-blur-2xl border-b border-brand-gold/20 shadow-2xl py-2'
            : 'bg-brand-charcoal border-b border-brand-gold/15 py-0'
        }`}
      >
        {/* Rebuilders-style high-density Topbar */}
        <div 
          className={`border-b border-brand-gold/10 bg-[#07090b]/80 text-brand-metal/85 text-[10px] uppercase font-mono tracking-wider transition-all duration-300 overflow-hidden ${
            scrolled ? 'h-0 opacity-0 pointer-events-none' : 'h-8 py-1.5 hidden md:block'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 hover:text-brand-goldlight transition-colors cursor-pointer">
                <Phone className="w-3 h-3 text-brand-gold" />
                <span>(978) 555-0199</span>
              </span>
              <span className="flex items-center gap-1.5 hover:text-brand-goldlight transition-colors cursor-pointer lowercase">
                <Mail className="w-3 h-3 text-brand-gold" />
                <span>office@ggiant-arqevon.com</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-brand-gold" />
                <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
              </span>
              <div className="w-[1px] h-3 bg-brand-gold/20" />
              <span className="font-bold text-brand-gold text-[9px] tracking-widest leading-none">
                MA cs-113295 & HIC 204918
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo Partnership Badge */}
            <div className="flex items-center gap-3 select-none">
              <div className="flex items-center gap-1 bg-[#090d14]/80 p-1 rounded border border-brand-gold/25 shadow-md">
                <GGiantLogo className="w-9 h-9" />
                <div className="w-[1px] h-6 bg-brand-gold/20" />
                <ArqevonLogo className="w-9 h-9" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-heading font-black text-sm tracking-tight text-brand-ice">G-GIANT</span>
                  <span className="text-[10px] text-brand-gold font-bold">•</span>
                  <span className="font-heading font-bold text-xs tracking-wider text-brand-gold">ARQEVON</span>
                </div>
                <span className="text-[9px] text-brand-metal tracking-widest font-sans font-medium uppercase mt-0.5">
                  {t('Strategic Construction Partnership')}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 relative select-none">
              {navMenu.map((item, idx) => {
                if (item.type === 'link') {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="font-sans font-semibold text-[11px] text-brand-metal/90 hover:text-brand-goldlight uppercase tracking-wider transition-colors py-2"
                    >
                      {item.label}
                    </a>
                  );
                }

                const isOpen = activeDropdown === idx;

                return (
                  <div
                    key={item.label}
                    className="relative py-2"
                    onMouseEnter={() => setActiveDropdown(idx)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className="flex items-center gap-1 font-sans font-semibold text-[11px] text-brand-metal/95 hover:text-brand-goldlight uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3 h-3 text-brand-gold/60 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-64 bg-brand-charcoal/95 backdrop-blur-2xl border border-brand-gold/25 rounded-md shadow-2xl p-2 z-50 flex flex-col gap-1"
                        >
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[6px] w-3 h-3 rotate-45 border-t border-l border-brand-gold/20 bg-brand-charcoal/95" />
                          
                          {item.items.map((sub) => (
                            <a
                              key={sub.name}
                              href={sub.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex flex-col px-3 py-2 rounded-sm hover:bg-brand-gold/10 transition-colors"
                            >
                              <span className="font-heading font-bold text-xs text-brand-ice group-hover:text-brand-goldlight transition-colors">
                                {sub.name}
                              </span>
                              <span className="font-sans text-[10px] text-brand-metal/70 mt-0.5 leading-tight font-light group-hover:text-brand-metal transition-colors">
                                {sub.desc}
                              </span>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTAs and Language Switcher */}
            <div className="hidden sm:flex items-center gap-4">
              {renderLanguageSwitcher('desktop')}

              <a
                href="tel:+19785550195"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-brand-gold/20 hover:border-brand-gold/60 text-brand-ice font-sans font-semibold text-xs tracking-wide transition-all bg-brand-charcoal/40 backdrop-blur-md"
              >
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                <span>(978) 555-0195</span>
              </a>
              <button
                onClick={onQuoteClick}
                className="vision-btn-gold px-4 py-2 font-heading font-bold text-xs uppercase tracking-wider rounded-sm cursor-pointer"
              >
                {t('Request a Quote')}
              </button>
            </div>

            {/* Mobile Actions with Switcher */}
            <div className="flex lg:hidden items-center gap-3">
              <div className="hidden xs:block sm:hidden">
                {renderLanguageSwitcher('desktop')}
              </div>
              <a
                href="tel:+19785550195"
                className="sm:hidden p-2 rounded-sm border border-brand-metal/10 text-brand-gold"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-brand-metal hover:text-brand-gold p-1"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-brand-charcoal/95 backdrop-blur-2xl pt-24 pb-6 px-6 lg:hidden flex flex-col justify-between border-b border-brand-gold/20 overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              <div className="border-b border-brand-gold/10 pb-4 mb-2">
                <span className="text-[10px] text-brand-gold uppercase tracking-widest block font-bold mb-1">
                  {t('Corporate Partnership')}
                </span>
                <h3 className="font-heading text-brand-ice text-lg font-bold">
                  G-Giant & Arqevon Builders
                </h3>
              </div>
              
              {/* Mobile Drawer Language Toggle */}
              <div className="mb-2">
                <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider block font-bold mb-2">
                  Select Language / Selección de Idioma / Seleção de Idioma
                </span>
                {renderLanguageSwitcher('mobile-drawer')}
              </div>

              <div className="flex flex-col gap-3">
                {navMenu.map((item, idx) => {
                  if (item.type === 'link') {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-title font-bold text-lg text-brand-ice hover:text-brand-goldlight tracking-wide py-1 border-b border-brand-gold/5"
                      >
                        {item.label}
                      </a>
                    );
                  }

                  const isExpanded = !!mobileDropdownStates[idx];

                  return (
                    <div key={item.label} className="flex flex-col border-b border-brand-gold/5 pb-2">
                      <button
                        onClick={() => setMobileDropdownStates(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className="flex items-center justify-between w-full font-title font-bold text-lg text-brand-ice hover:text-brand-goldlight tracking-wide py-1.5 focus:outline-none"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className={`w-4 h-4 text-brand-gold transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden flex flex-col gap-2 pl-4 mt-1 bg-brand-charcoal/20 border-l-2 border-brand-gold/30 py-1"
                          >
                            {item.items.map((sub) => (
                              <a
                                key={sub.name}
                                href={sub.href}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  setMobileDropdownStates({});
                                }}
                                className="flex flex-col py-1.5"
                              >
                                <span className="font-sans font-semibold text-[14px] text-brand-ice hover:text-brand-goldlight">
                                  {sub.name}
                                </span>
                                <span className="font-sans text-[11px] text-brand-metal/60 font-light mt-0.5">
                                  {sub.desc}
                                </span>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-brand-gold/10 pt-6 mt-6">
              <a
                href="tel:+19785550195"
                className="flex items-center justify-center gap-2 w-full py-3 border border-brand-gold/30 text-brand-ice font-sans font-bold tracking-wider uppercase text-xs"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                <span>Call (978) 555-0195</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="vision-btn-gold w-full py-3 font-heading font-bold uppercase tracking-widest text-xs rounded-sm animate-pulse"
              >
                {t('Request a Proposal')}
              </button>
              <div className="flex items-center justify-center gap-2 text-brand-metal text-[10px] uppercase tracking-wider mt-2 text-center">
                <Award className="w-3.5 h-3.5 text-brand-gold" />
                <span>{t('Massachusetts Licensed & Insured Contractor')}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
