import React from 'react';
import { Award, ShieldAlert, ArrowUpCircle, Linkedin, Instagram, Home } from 'lucide-react';
import { GGiantLogo, ArqevonLogo } from './BrandingLogos';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-charcoal border-t-2 border-brand-gold text-brand-ice pt-16 pb-8 relative overflow-hidden">
      {/* Dark background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-brand-metal/15 pb-12 mb-8">
          
          {/* Logo & Slogan block (5 Cols) */}
          <div className="md:col-span-12 lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4 select-none">
              <div className="flex items-center gap-1 bg-[#090d14]/80 p-1 rounded border border-brand-gold/25 shadow-md">
                <GGiantLogo className="w-10 h-10" />
                <div className="w-[1px] h-6 bg-brand-gold/20" />
                <ArqevonLogo className="w-10 h-10" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-heading font-black text-base tracking-tight text-brand-ice">G-GIANT</span>
                  <span className="text-xs text-brand-gold font-bold">•</span>
                  <span className="font-heading font-bold text-sm tracking-wider text-brand-gold">ARQEVON</span>
                </div>
                <span className="text-[10px] text-brand-metal tracking-widest font-sans font-medium uppercase mt-1">
                  Strategic Construction Partnership
                </span>
              </div>
            </div>
            
            <p className="font-sans text-brand-metal text-xs sm:text-sm leading-relaxed font-light max-w-md mb-6">
              A premium, comprehensive alignment of high-grade construction resources, hands-on master carpentry, and responsive project management serving Massachusetts homeowners with pride.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-graphite border border-brand-gold/35 rounded-sm">
              <Award className="w-3.5 h-3.5 text-brand-gold" />
              <span className="text-[10px] font-mono text-brand-gold tracking-wider uppercase font-bold">
                Licensed MA Supervisor cs-113295 & HIC 204918
              </span>
            </div>

            {/* Premium Social Media Icons */}
            <div className="mt-8">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold block mb-3">
                {t('Connect & Follow')}
              </span>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 rounded-full bg-brand-graphite border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight transition-all shadow-lg active:scale-95 cursor-pointer"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 rounded-full bg-brand-graphite border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight transition-all shadow-lg active:scale-95 cursor-pointer"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://houzz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 rounded-full bg-brand-graphite border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-goldlight transition-all shadow-lg active:scale-95 cursor-pointer"
                  title="Houzz"
                >
                  <Home className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Column (3 Cols) */}
          <div className="md:col-span-6 lg:col-span-3 text-left">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold block mb-4">
              COOPERATION DIRECTORY
            </span>
            <ul className="space-y-2.5 text-xs font-sans">
              {[
                { label: 'Home Base', href: '#home' },
                { label: 'About Partnership', href: '#about' },
                { label: 'Services Catalogue', href: '#services' },
                { label: 'Dossier Projects', href: '#projects' },
                { label: 'Construction Process', href: '#process' },
                { label: 'Client Testimonials', href: '#testimonials' },
                { label: 'Fidelity FAQ Answers', href: '#faq' },
                { label: 'Submit RFP Proposal', href: '#proposal' },
                { label: 'Connect With Board', href: '#contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-brand-metal hover:text-brand-gold transition-colors font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Slogan and Call metrics (3 Cols) */}
          <div className="md:col-span-6 lg:col-span-3 text-left">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider font-bold block mb-4">
              AUTHENTICITY VERIFICATION
            </span>
            <span className="text-sm font-title font-extrabold text-brand-goldlight block mb-2 uppercase tracking-wide">
              Built on Quality.<br />Finished with Pride.
            </span>
            <p className="font-sans text-[11px] text-brand-metal leading-normal font-light mb-4">
              Every framing joint, cedar plank, composite deck elevation, and chevron tile layout is certified strictly and stamped for code congruence.
            </p>
            <div className="flex gap-2 text-[10px] text-emerald-400 font-mono">
              <span>●</span>
              <span>Fully Bonded & Insured up to $2,000,000</span>
            </div>
          </div>

        </div>

        {/* Footer Sub-branding & Scroll Back Top */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-brand-metal/60 gap-4 mt-4">
          <div className="text-center sm:text-left">
            <p>© {currentYear} G-Giant Construction Inc. & Arqevon Builders Contracting. All rights reserved.</p>
            <p className="mt-1 text-[9px] text-brand-metal/40">Beverly, MA 01915 | Designed for Premium Structural Real Estate Upgrades</p>
          </div>
          
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 text-brand-gold hover:text-brand-ice font-bold text-xs uppercase tracking-widest transition-colors group cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUpCircle className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
