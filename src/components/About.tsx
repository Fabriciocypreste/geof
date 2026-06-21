import React from 'react';
import { motion } from 'motion/react';
import { Shield, CheckCircle2, Award, Calendar, FileCheck, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const highlights = [
    { title: t('Built on Quality'), desc: t('Highest standard timber, fasteners, framing, and masonry compounds.') },
    { title: t('Finished with Pride'), desc: t('Premium trim integration, clean bevels, flawless wood sands, and protective coatings.') },
    { title: t('Fully Licensed & Insured'), desc: t('General liability policies, comprehensive workman’s compensation, and bonds.') },
    { title: t('Clear Communication'), desc: t('Active planning schedules, milestone updates, and immediate contact channels.') },
    { title: t('Reliable Project Execution'), desc: t('Prompt daily work presence, professional crew supervisors, and zero waste.') },
    { title: t('Residential & Commercial'), desc: t('Sophisticated structures, custom patios, decks, flooring, trim packages, and retail interiors.') }
  ];

  return (
    <section id="about" className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden">
      {/* Dark background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />
      
      {/* subtle layout divide */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-gold to-brand-goldlight" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Certificate / Accreditation visual sidebar (4 Cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Leader Spotlight Card */}
              <motion.div
                whileHover={{ 
                  y: -8, 
                  scale: 1.015,
                  borderColor: 'rgba(201, 164, 92, 0.55)',
                  boxShadow: '0 24px 50px -12px rgba(201, 164, 92, 0.25), 0 0 20px 2px rgba(201, 164, 92, 0.12)' 
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="relative overflow-hidden rounded-xl border border-brand-gold/20 bg-brand-graphite/40 shadow-xl group cursor-pointer"
              >
                {/* Image rendering */}
                <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] overflow-hidden">
                  <img 
                    src="https://chatgpt.com/backend-api/estuary/content?id=file_00000000d920720ebbecd1cd2a688878&ts=495000&p=fs&cid=1&sig=c277346065140325bc135f0dc91474587bd53c631c03662f70f82e1d451ab09f&v=0" 
                    alt={t('Geoffeson Luiz Passos - Founder & Lead Superintendent, G-Giant')}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-90 group-hover:opacity-85 transition-opacity duration-500" />
                  
                  {/* Subtle hover pulse light */}
                  <div className="absolute top-4 left-4 bg-brand-gold/90 text-brand-charcoal text-[10px] font-mono font-bold tracking-widest px-3 py-1 rounded uppercase shadow-md flex items-center gap-1.5 backdrop-blur-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal animate-pulse" />
                    {t('Lead Director')}
                  </div>
                </div>

                {/* Glass Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-brand-charcoal/85 backdrop-blur-md border-t border-brand-gold/30 p-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-title text-brand-ice text-lg font-bold uppercase tracking-tight">
                        Geoffeson Luiz Passos
                      </h3>
                      <p className="font-sans text-brand-goldlight text-xs font-semibold uppercase tracking-wider mt-0.5">
                        {t('Founder & Director of Operations, G-Giant')}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-brand-gold/40 flex items-center justify-center text-brand-gold bg-brand-charcoal">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-brand-gold/10 flex justify-between items-center text-[10px] font-mono text-brand-metal">
                    <span>{t('REGID: G-GIANT_LEAD_FIELD')}</span>
                    <span className="text-brand-gold/80 font-bold uppercase tracking-widest">{t('Active Field Superintendent')}</span>
                  </div>
                </div>
              </motion.div>

              {/* Certificate Card */}
              <div className="vision-glass-gold p-6 sm:p-8 rounded-xl relative">
                {/* Certificate watermark-like design */}
                <div className="absolute top-4 right-4 text-brand-gold/10 pointer-events-none">
                  <Shield className="w-24 h-24 stroke-[0.5]" />
                </div>

                {/* Certificate Header */}
                <div className="text-center border-b border-brand-gold/30 pb-6 mb-6">
                  <span className="text-[10px] tracking-widest font-mono text-brand-gold font-bold block uppercase mb-1">
                    {t('OFFICIAL REGISTRATION FOR STATE OF MASSACHUSETTS')}
                  </span>
                  <h3 className="font-title text-brand-ice text-base font-extrabold uppercase tracking-tight">
                    {t('Certificate of Insurance & Contracting Qualification')}
                  </h3>
                </div>

                {/* Certificate Rows */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="text-brand-gold mt-1">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-brand-gold font-bold block uppercase leading-none">
                        {t('REGISTRATION LICENSES')}
                      </span>
                      <span className="font-heading font-medium text-xs text-brand-ice block mt-1">
                        {t('CS-113295 (Construction Supervisor)')}
                      </span>
                      <span className="font-heading font-medium text-xs text-brand-goldlight block mt-0.5">
                        {t('HIC 204918 (Home Improvement Contractor)')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="text-brand-gold mt-1">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-brand-gold font-bold block uppercase leading-none">
                        {t('INSURANCE COVERAGES')}
                      </span>
                      <span className="font-sans text-xs text-brand-metal block mt-1">
                        {t('● General Liability: $2,000,000 Aggregate')}
                      </span>
                      <span className="font-sans text-xs text-brand-metal block mt-0.5">
                        {t('● Workman’s Comp & Property Damage Bonded')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="text-brand-gold mt-1">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-brand-gold font-bold block uppercase leading-none">
                        {t('PRIMARY SERVICE AREA')}
                      </span>
                      <span className="font-sans text-xs text-brand-ice block mt-1">
                        {t('Massachusetts North Shore, Beverly, Salem, Marblehead, Andover, Greater Boston Metro Zone.')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Verification Code/Footer Stamp */}
                <div className="border-t border-brand-gold/30 mt-6 pt-5 flex items-center justify-between text-[9px] font-mono text-brand-metal/60">
                  <div className="flex flex-col">
                    <span>{t('AUDIT KEY: GA-BUILD-VERIFIED')}</span>
                    <span>{t('ISSUE DATE: ACTIVE CONTINUUM')}</span>
                  </div>
                  <div className="text-right flex items-center gap-1.5 text-brand-gold">
                    <Award className="w-4 h-4" />
                    <span className="font-bold">{t('VERIFIED CO.')}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* About Narrative Text and Merits (7 Cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 text-left">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
              <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
                {t('Elite Alignment')}
              </span>
            </div>
            <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice tracking-tight uppercase leading-tight">
              {t('A Partnership Built on Trust.')}<br />
              <span className="gold-text-gradient">{t('Finished with Pride.')}</span>
            </h2>
            <div className="w-16 h-1.5 bg-brand-gold mt-5 mb-8" />
            
            <p className="font-sans text-brand-metal text-sm sm:text-base leading-relaxed font-light mb-8 text-left md:text-justify text-justify">
              {t('Our partnership brings together G-Giant Construction Inc. and Arqevon Builders Contracting. We combine extensive field engineering, structured regulatory compliance management, and hands-on finishing mastery to serve residential and commercial property owners. Every stage—from heavy foundation loads, framing setups, custom cedar decks, to elegant trim wainscoting—is scheduled and executed with professional precision.')}
            </p>

            {/* Grid of 6 Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((hlt, idx) => (
                <div key={idx} className="flex gap-3 leading-snug">
                  <div className="text-brand-gold shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-title text-sm font-bold text-brand-ice uppercase tracking-wide">
                      {hlt.title}
                    </h4>
                    <p className="font-sans text-brand-metal/80 text-xs font-light mt-1">
                      {hlt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
