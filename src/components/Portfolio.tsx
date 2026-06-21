import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/content';
import { Project } from '../types';
import { Eye, MapPin, Calendar, User, FileText, X, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BlueprintExplorer from './BlueprintExplorer';
import FeaturedProjectSpotlight from './FeaturedProjectSpotlight';

export default function Portfolio() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProject = PROJECTS.find(p => p.id === 'proj1') || PROJECTS[0];

  const categories = ['All', 'Luxury Residential', 'Commercial Contracting', 'Structural Engineering'];

  const getProjectSuperCategory = (p: Project): string => {
    switch (p.id) {
      case 'proj1': // The Conant Estate Deck & Gazebo
      case 'proj3': // Marblehead Elite Kitchen Transformation
      case 'proj5': // Historic Beverly Finish Refinement
        return 'Luxury Residential';
      case 'proj4': // Andover Estate Custom Chevron Floors
        return 'Commercial Contracting';
      case 'proj2': // Salem Waterfront Frame Engineering
      case 'proj6': // Gloucester Shore Weatherproof Envelope
        return 'Structural Engineering';
      default:
        return 'Luxury Residential';
    }
  };

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => getProjectSuperCategory(p) === activeCategory);

  return (
    <section id="projects" className="py-24 bg-brand-ice text-brand-charcoal relative overflow-hidden">
      {/* Light blueprint lines */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              {t('Constructed Legacy')}
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-charcoal uppercase tracking-tight leading-none">
            Our Project Gallery
          </h2>
          <div className="w-16 h-1.5 bg-brand-gold mt-6" />
        </div>

        {/* Featured Project Showcase with blueprint rendering switch */}
        <FeaturedProjectSpotlight project={featuredProject} onOpenSpecs={setSelectedProject} />

        {/* Dynamic Category Filtering Tabs */}
        <div className="flex justify-center mb-16 px-4">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 p-1.5 bg-white/45 backdrop-blur-xl border border-white/60 rounded-full shadow-[0_8px_32px_0_rgba(31,38,135,0.06)] max-w-fit">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="relative px-5 py-2.5 font-heading font-black text-[10px] sm:text-xs uppercase tracking-widest cursor-pointer transition-all duration-300 rounded-full focus:outline-none"
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white' : 'text-brand-darkgray/80 hover:text-brand-charcoal'}`}>
                    {t(cat)}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activePortfolioTab"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      className="absolute inset-0 bg-brand-charcoal rounded-full -z-10 shadow-md"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-brand-metal/30 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                
                {/* Image and Overlay container */}
                <div className="relative aspect-video overflow-hidden bg-brand-charcoal">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/40 group-hover:bg-brand-charcoal/65 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="bg-brand-gold hover:bg-brand-goldlight text-brand-charcoal p-3 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      <Eye className="w-5 h-5 font-bold" />
                    </button>
                  </div>
                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 bg-brand-charcoal border border-brand-gold/30 text-brand-gold px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase rounded-sm tracking-wider">
                    {project.category}
                  </div>
                </div>

                {/* Card Info details */}
                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] text-brand-metal font-semibold uppercase tracking-wider mb-1">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      <span>{project.location}</span>
                    </div>
                    
                    <h3 className="font-title text-brand-charcoal text-base font-extrabold uppercase tracking-tight group-hover:text-brand-gold transition-colors block mb-2 leading-tight">
                      {project.title}
                    </h3>
                    
                    <p className="font-sans text-brand-darkgray text-xs font-light leading-relaxed text-left md:text-justify text-justify">
                      {project.description}
                    </p>
                  </div>

                  <div className="border-t border-brand-metal/15 pt-5 mt-6 flex justify-between items-center">
                    <span className="font-mono text-[10px] text-brand-metal/70 uppercase">
                      DATE: {project.date || 'MAY 2025'}
                    </span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="font-heading font-bold text-[10px] text-brand-charcoal hover:text-brand-gold uppercase tracking-widest flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Specs</span>
                      <Eye className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic 3D Framing & Finishing Blueprint Explorer */}
        <BlueprintExplorer />

        {/* Technical Specification Sheet pop-up modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-brand-charcoal/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-brand-graphite border-2 border-brand-gold text-brand-ice w-full max-w-2xl rounded-lg shadow-2xl relative overflow-hidden"
              >
                {/* Close Button Top Right */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 text-brand-metal hover:text-brand-gold bg-brand-charcoal p-1.5 rounded border border-brand-metal/10 z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Image backdrop strip */}
                <div className="relative h-48 sm:h-56 bg-brand-charcoal">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite to-transparent" />
                  <div className="absolute bottom-5 left-6 text-left">
                    <span className="bg-brand-gold text-brand-charcoal font-sans text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-sm tracking-widest">
                      {selectedProject.category}
                    </span>
                    <h2 className="font-title text-lg sm:text-2xl font-black text-brand-ice uppercase tracking-tight mt-1">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                {/* Spec details sheet */}
                <div className="p-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-brand-metal/10 pb-5 mb-5 text-sm">
                    <div>
                      <span className="text-[9px] text-brand-metal font-mono block uppercase">LOCATION</span>
                      <span className="font-semibold text-brand-ice">{selectedProject.location}</span>
                    </div>
                    {selectedProject.client && (
                      <div>
                        <span className="text-[9px] text-brand-metal font-mono block uppercase">CLIENT PROFILE</span>
                        <span className="font-semibold text-brand-ice">{selectedProject.client}</span>
                      </div>
                    )}
                    {selectedProject.date && (
                      <div>
                        <span className="text-[9px] text-brand-metal font-mono block uppercase">COMPLETION</span>
                        <span className="font-semibold text-brand-ice">{selectedProject.date}</span>
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-brand-gold font-mono block uppercase tracking-wider font-bold mb-2">
                    EXECUTIVE SCOPE DESCRIPTION
                  </span>
                  <p className="font-sans text-brand-metal text-xs sm:text-sm leading-relaxed font-light mb-6 text-left md:text-justify text-justify">
                    {selectedProject.description}
                  </p>

                  <span className="text-[10px] text-brand-gold font-mono block uppercase tracking-wider font-bold mb-3">
                    TECHNICAL PARAMETERS & METRICS
                  </span>
                  <div className="grid grid-cols-2 gap-3 bg-brand-charcoal/60 p-4 rounded border border-brand-metal/10">
                    {selectedProject.specs.map((item, idx) => (
                      <div key={idx} className="border-b border-brand-metal/5 pb-2">
                        <span className="text-[9px] text-brand-metal font-mono uppercase block">{item.label}</span>
                        <span className="text-xs text-brand-ice font-semibold font-heading mt-0.5 block">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Certified Footnote */}
                  <div className="mt-6 flex items-center justify-between text-[10px] text-brand-metal/50 font-mono border-t border-brand-metal/10 pt-4">
                    <span>RECORD ID: PROJ-{selectedProject.id}</span>
                    <span className="flex items-center gap-1 text-brand-gold">
                      <Sparkles className="w-3 h-3" /> Certified High-End Build
                    </span>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
