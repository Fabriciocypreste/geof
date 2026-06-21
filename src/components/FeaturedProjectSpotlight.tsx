import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  MapPin, 
  CheckCircle, 
  Cpu, 
  Sparkles, 
  Ruler, 
  Layers, 
  HardHat, 
  Layout, 
  Bookmark, 
  Settings,
  X,
  Compass,
  FileText
} from 'lucide-react';
import { Project } from '../types';

interface FeaturedProjectSpotlightProps {
  project: Project;
  onOpenSpecs: (project: Project) => void;
}

interface BlueprintCallout {
  id: string;
  x: number; // percentage alignment
  y: number;
  label: string;
  detail: string;
  codeRef: string;
}

export default function FeaturedProjectSpotlight({ project, onOpenSpecs }: FeaturedProjectSpotlightProps) {
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');
  const [hoveredNode, setHoveredNode] = useState<BlueprintCallout | null>(null);

  // Technical blueprint layout callout spots for Conant Estate
  const blueprintNodes: BlueprintCallout[] = [
    {
      id: 'node-pt-1',
      x: 35,
      y: 65,
      label: 'Main 2x10 joists at 16" O.C.',
      detail: 'Pressure treated Southern Yellow Pine joists installed with double face-mount hangers on engineered header spans.',
      codeRef: 'IRC R507.6'
    },
    {
      id: 'node-pt-2',
      x: 75,
      y: 35,
      label: 'Octagonal 12ft Gazebo Hub',
      detail: 'Radial structural rafters connected to a heavy steel welded central column connector to prevent wind-lift.',
      codeRef: 'ASCE 7 Wind Uplift'
    },
    {
      id: 'node-pt-3',
      x: 20,
      y: 25,
      label: 'Staggered Double-Girder Ledger',
      detail: 'Ledger connected with staggered structural screws (8" offset), fully moisture-sealed with continuous membrane flashing.',
      codeRef: 'MA State Code 9th Ed.'
    },
    {
      id: 'node-pt-4',
      x: 48,
      y: 84,
      label: 'Helical Frost Pile Footings',
      detail: 'Steel helical piles screwed down to bedrock level (below 48" frost line) with heavy galvanized cap connectors.',
      codeRef: 'IRC R403.1.4'
    },
    {
      id: 'node-pt-5',
      x: 52,
      y: 48,
      label: 'Azek Hidden Fastener Grid',
      detail: 'Claw-grip hidden mechanical clips fitted inside lateral grooves, maintaining a pristine joinery aesthetic.',
      codeRef: 'MFG SPEC v4.2'
    }
  ];

  return (
    <div className="border border-brand-metal/15 rounded-2xl bg-white shadow-xl overflow-hidden mb-20 text-left">
      
      {/* Dynamic Header Wrapper */}
      <div className="bg-brand-charcoal text-brand-ice px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-brand-gold/15">
        <div>
          <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-black block">
            PARTNERSHIP BLUEPRINT VERIFICATION
          </span>
          <h3 className="font-title text-sm sm:text-base font-bold uppercase tracking-tight text-white flex items-center gap-2 mt-0.5">
            <Sparkles className="w-4 h-4 text-brand-gold animate-spin-slow shrink-0" />
            Spotlight Spotlight: Design-to-Build Verification
          </h3>
        </div>
        <div className="bg-brand-gold/15 border border-brand-gold/30 px-3 py-1 rounded text-[9px] text-brand-gold font-mono uppercase tracking-wider font-bold">
          High-End Specification Audit
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* LEFT WORKSPACE PANEL: Interactive Viewport Frame */}
        <div className="lg:col-span-7 bg-brand-charcoal relative p-4 flex flex-col justify-between overflow-hidden min-h-[380px] sm:min-h-[460px] border-b lg:border-b-0 lg:border-r border-brand-metal/15">
          
          {/* Subtle overlay coordinates ticker */}
          <div className="absolute top-3 left-4 text-[9px] font-mono text-brand-metal/30 z-10 pointer-events-none select-none">
            SYS REG: MA-NORTHEAST-71C
          </div>

          {/* Dynamic Interactive Frame Content */}
          <div className="relative w-full flex-1 flex items-center justify-center rounded-lg overflow-hidden border border-brand-metal/15 aspect-video sm:aspect-auto">
            
            <AnimatePresence mode="wait">
              {viewMode === 'photo' ? (
                // MODE A: True Premium Real Photo
                <motion.div
                  key="real-estate-photo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-brand-charcoal/30 pointer-events-none" />
                  
                  {/* Photo Title Overlay */}
                  <div className="absolute bottom-5 left-5 text-left text-white max-w-md pointer-events-none">
                    <span className="bg-brand-charcoal/80 border border-brand-gold/40 text-brand-gold font-mono text-[8px] font-bold uppercase px-2 py-0.5 rounded tracking-widest block w-fit mb-1">
                      REAL PHOTOGRAPH
                    </span>
                    <h4 className="font-title text-base sm:text-lg font-black uppercase tracking-tight text-brand-ice">
                      {project.title}
                    </h4>
                    <p className="font-sans text-brand-metal text-[11px] font-light truncate">
                      Pristine finished composite structures at Beverly ocean ridges.
                    </p>
                  </div>
                </motion.div>
              ) : (
                // MODE B: Hand-milled Vector Blueprint Schematic
                <motion.div
                  key="architectural-blueprint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full bg-[#051121] flex items-center justify-center p-4 overflow-hidden"
                >
                  {/* Blueprint Grid Lines Backdrop */}
                  <div className="absolute inset-0 blueprint-grid-dark opacity-15 pointer-events-none select-none" />
                  
                  {/* Outer Technical CAD Frame Borders */}
                  <div className="absolute inset-4 border border-cyan-500/20 rounded pointer-events-none select-none">
                    {/* Tickers */}
                    <div className="absolute -top-1 left-4 font-mono text-[8px] text-cyan-400 bg-[#051121] px-1">Grid System B-7</div>
                    <div className="absolute -bottom-1 right-4 font-mono text-[8px] text-cyan-400 bg-[#051121] px-1">Scale: 3/16" = 1'-0"</div>
                  </div>

                  {/* Compass Accent */}
                  <div className="absolute bottom-6 right-6 text-cyan-500/20 pointer-events-none select-none flex flex-col items-center gap-0.5">
                    <Compass className="w-10 h-10 stroke-[1]" />
                    <span className="font-mono text-[7px] tracking-wide">TRUE NORTH</span>
                  </div>

                  {/* SVG Blueprint Layer */}
                  <svg viewBox="0 0 800 500" className="w-full h-full text-cyan-400/40 select-none">
                    {/* Measurement borders */}
                    <rect x="30" y="30" width="740" height="440" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4,6" />
                    
                    {/* Core Deck Blueprint shapes */}
                    {/* Main deck platform rectangle */}
                    <rect x="80" y="100" width="460" height="300" fill="none" stroke="currentColor" strokeWidth="2" />
                    {/* Floor Chevron orientation indication stripes */}
                    <g className="opacity-30 text-cyan-400" stroke="currentColor" strokeWidth="0.5">
                      <line x1="80" y1="130" x2="380" y2="400" />
                      <line x1="130" y1="100" x2="430" y2="400" />
                      <line x1="180" y1="100" x2="480" y2="400" />
                      <line x1="230" y1="100" x2="530" y2="400" />
                      <line x1="280" y1="100" x2="540" y2="360" />
                      <line x1="330" y1="100" x2="540" y2="310" />
                    </g>

                    {/* Joists cross-framing underlay layout (dashed) */}
                    <g stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="opacity-45 text-amber-500">
                      <line x1="120" y1="100" x2="120" y2="400" />
                      <line x1="160" y1="100" x2="160" y2="400" />
                      <line x1="200" y1="100" x2="200" y2="400" />
                      <line x1="240" y1="100" x2="240" y2="400" />
                      <line x1="280" y1="100" x2="280" y2="400" />
                      <line x1="320" y1="100" x2="320" y2="400" />
                      <line x1="360" y1="100" x2="360" y2="400" />
                      <line x1="400" y1="100" x2="400" y2="400" />
                      <line x1="440" y1="100" x2="440" y2="400" />
                      <line x1="480" y1="100" x2="480" y2="400" />
                      <line x1="520" y1="100" x2="520" y2="400" />
                    </g>

                    {/* Ledger connector block */}
                    <rect x="80" y="93" width="460" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rose-500/80" />

                    {/* Octagon Gazebo Structure drawing */}
                    <g className="text-cyan-400" stroke="currentColor" strokeWidth="2" fill="none">
                      {/* 12ft Octagon */}
                      <polygon points="560,250 620,190 700,190 760,250 760,330 700,390 620,390 560,330" />
                      
                      {/* Concentric roof hip-framing lines */}
                      <line x1="560" y1="250" x2="660" y2="290" strokeWidth="1" />
                      <line x1="620" y1="190" x2="660" y2="290" strokeWidth="1" />
                      <line x1="700" y1="190" x2="660" y2="290" strokeWidth="1" />
                      <line x1="760" y1="250" x2="660" y2="290" strokeWidth="1" />
                      <line x1="760" y1="330" x2="660" y2="290" strokeWidth="1" />
                      <line x1="700" y1="390" x2="660" y2="290" strokeWidth="1" />
                      <line x1="620" y1="390" x2="660" y2="290" strokeWidth="1" />
                      <line x1="560" y1="330" x2="660" y2="290" strokeWidth="1" />
                      
                      {/* Center Hub heavy plate circle */}
                      <circle cx="660" cy="290" r="10" strokeWidth="1.5" className="text-amber-400" />
                    </g>

                    {/* Connecting stairs outlines */}
                    <g className="opacity-50">
                      <rect x="180" y="400" width="120" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
                      <rect x="180" y="410" width="120" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
                      <rect x="180" y="420" width="120" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
                    </g>

                    {/* Primary Dimension arrow overlay vectors */}
                    <g stroke="currentColor" strokeWidth="0.75" className="text-cyan-400/80 font-mono text-[9px]">
                      {/* Deck width dimension */}
                      <line x1="80" y1="70" x2="540" y2="70" />
                      <line x1="80" y1="65" x2="80" y2="75" />
                      <line x1="540" y1="65" x2="540" y2="75" />
                      <text x="310" y="63" textAnchor="middle" fill="currentColor">32'-0" DECK HEADER WIDTH</text>

                      {/* Gazebo span dimension */}
                      <line x1="560" y1="165" x2="760" y2="165" />
                      <line x1="560" y1="160" x2="560" y2="170" />
                      <line x1="760" y1="160" x2="760" y2="170" />
                      <text x="660" y="158" textAnchor="middle" fill="currentColor">Ø 12'-0" OCTAGON</text>
                    </g>

                    {/* Official Sign-off block Stamp */}
                    <g transform="translate(480, 410)" className="text-cyan-500/75">
                      <rect x="0" y="0" width="160" height="45" fill="none" stroke="currentColor" strokeWidth="1" />
                      <text x="80" y="12" textAnchor="middle" fontSize="6px" fontFamily="monospace">APPROVED SCHEMATIC</text>
                      <text x="80" y="22" textAnchor="middle" fontSize="6px" fontFamily="monospace" fill="#ae8c53">ARQEVON STRUCTURAL ENG</text>
                      <text x="80" y="32" textAnchor="middle" fontSize="6px" fontFamily="monospace">VERIFIED: MAY 12, 2025</text>
                      <line x1="5" y1="38" x2="155" y2="38" stroke="currentColor" strokeWidth="0.5" />
                    </g>

                  </svg>

                  {/* Plot interactable node markers */}
                  {blueprintNodes.map((node) => {
                    const isHovered = hoveredNode?.id === node.id;
                    return (
                      <div
                        key={node.id}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredNode(node)}
                          onMouseLeave={() => setHoveredNode(null)}
                          className="relative cursor-pointer focus:outline-none"
                          aria-label={`Inspect ${node.label}`}
                        >
                          {/* Pulsating glow */}
                          <span className="absolute -inset-2.5 rounded-full bg-cyan-400 animate-ping duration-1000 opacity-20 pointer-events-none" />
                          {/* Inner circle anchor */}
                          <div className={`h-4.5 w-4.5 rounded-full border border-white flex items-center justify-center font-mono text-[9px] font-black transition-all ${
                            isHovered ? 'bg-[#ae8c53] text-white scale-110' : 'bg-[#0f2a4e] text-cyan-400'
                          }`}>
                            +
                          </div>
                        </button>
                      </div>
                    );
                  })}

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Dynamic Interactive visionOS-style Control Bar Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 bg-brand-charcoal/80 backdrop-blur-xl border border-brand-gold/30 p-1.5 rounded-xl flex items-center gap-1 shadow-2xl">
            <button
              onClick={() => setViewMode('photo')}
              className={`px-3.5 py-1.5 font-heading font-black text-[9px] uppercase tracking-widest rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'photo'
                  ? 'bg-brand-gold text-brand-charcoal shadow-md'
                  : 'text-brand-metal hover:text-white hover:bg-white/5'
              }`}
            >
              <Layout className="w-3.5 h-3.5" />
              <span>Real Photograph</span>
            </button>
            <button
              onClick={() => setViewMode('blueprint')}
              className={`px-3.5 py-1.5 font-heading font-black text-[9px] uppercase tracking-widest rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'blueprint'
                  ? 'bg-brand-gold text-brand-charcoal shadow-md'
                  : 'text-brand-metal hover:text-white hover:bg-white/5'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>Architectural Blueprint</span>
            </button>
          </div>

        </div>

        {/* RIGHT PROPERTY DESCRIPTION DETAIL PANEL: Blueprint Telemetry Specifications */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#191d24] text-white relative">
          
          {/* Subtle tech border accent */}
          <div className="absolute top-0 right-0 w-2 h-2 bg-brand-gold/30 rounded-bl" />
          
          <div className="space-y-6">
            
            {/* Spotlight Brand Header */}
            <div>
              <div className="flex items-center gap-1.5 mb-1 text-brand-gold">
                <Bookmark className="w-3.5 h-3.5 animate-pulse" />
                <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold">
                  PREMIUM PORTFOLIO SPOTLIGHT
                </span>
              </div>
              <h4 className="font-title text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-none mb-2">
                Conant Estate
              </h4>
              <div className="flex items-center gap-1 text-[10px] text-brand-metal font-semibold">
                <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>Historic District Shore, Beverly MA</span>
              </div>
            </div>

            {/* Structured Specifications Grid */}
            <div className="grid grid-cols-2 gap-3.5 text-[11px] font-mono">
              <div className="bg-brand-charcoal/60 border border-brand-metal/10 p-3 rounded">
                <span className="text-[8px] text-brand-metal block uppercase">Deck Platform Area</span>
                <span className="text-white font-bold font-heading mt-0.5 block text-xs">1,200 SQ. FT.</span>
              </div>
              <div className="bg-brand-charcoal/60 border border-brand-metal/10 p-3 rounded">
                <span className="text-[8px] text-brand-metal block uppercase">Lumber Grade</span>
                <span className="text-white font-bold font-heading mt-0.5 block text-xs">Marine Shore Azek</span>
              </div>
              <div className="bg-brand-charcoal/60 border border-brand-metal/10 p-3 rounded">
                <span className="text-[8px] text-brand-metal block uppercase">Engineering Class</span>
                <span className="text-[#a4cca2] font-black mt-0.5 block text-xs">Hurricane-Grade</span>
              </div>
              <div className="bg-brand-charcoal/60 border border-brand-metal/10 p-3 rounded">
                <span className="text-[8px] text-brand-metal block uppercase">Equity Refit Increment</span>
                <span className="text-brand-gold font-black mt-0.5 block text-xs">+14% Market Valuation</span>
              </div>
            </div>

            {/* Interactive Blueprint Node Info Display Box */}
            <div className="border-t border-brand-metal/10 pt-5 relative">
              <AnimatePresence mode="wait">
                {hoveredNode ? (
                  <motion.div
                    key={hoveredNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3 bg-brand-charcoal/30 border border-brand-gold/25 p-4 rounded-xl relative"
                  >
                    <div className="flex items-center justify-between text-[8px] font-mono text-brand-gold font-bold">
                      <span className="uppercase tracking-widest">LIVE INSPECTOR FEED</span>
                      <span className="bg-brand-gold/10 px-1 py-0.5 rounded text-white">{hoveredNode.codeRef}</span>
                    </div>

                    <h5 className="font-title text-sm font-extrabold uppercase text-white leading-tight">
                      {hoveredNode.label}
                    </h5>

                    <p className="font-sans text-xs text-brand-metal font-light leading-relaxed text-left md:text-justify text-justify">
                      {hoveredNode.detail}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-hover-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 bg-brand-charcoal/10 border border-brand-metal/10 rounded-xl flex gap-3 text-left"
                  >
                    <div className="h-8 w-8 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                      <Ruler className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="font-title text-xs font-bold uppercase text-white">
                        Structural Diagnostic Panel
                      </h5>
                      <p className="font-sans text-[11px] text-brand-metal font-light leading-relaxed mt-1 text-left md:text-justify text-justify">
                        Swap the view mode to <strong className="text-brand-gold font-black">Blueprint</strong>, then hover over the pulsating nodes directly inside the schematic frame to inspect exact load tolerances and building techniques.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Action button triggers view spec sheets modal directly */}
          <div className="pt-6 border-t border-brand-metal/10 mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <span className="text-[9px] text-brand-metal font-mono uppercase tracking-wider block">
              COMPLETED CERTIFICATION: MAY 2025
            </span>
            <button
              onClick={() => onOpenSpecs(project)}
              className="vision-btn-gold font-heading font-black text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-sm shadow-xl flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Full Specifications Sheet</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
