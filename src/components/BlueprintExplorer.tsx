import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  CornerDownRight, 
  HelpCircle, 
  Cpu, 
  Compass, 
  Ruler, 
  Activity, 
  Eye, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

type ViewMode = 'framing' | 'finishing';

interface TechnicalPin {
  id: string;
  x: number; // percentage width
  y: number; // percentage height
  title: string;
  category: 'framing' | 'finishing' | 'both';
  description: string;
  spec: string;
}

export default function BlueprintExplorer() {
  const [activeView, setActiveView] = useState<ViewMode>('framing');
  const [hoveredPin, setHoveredPin] = useState<TechnicalPin | null>(null);
  const [dimensionsVisible, setDimensionsVisible] = useState(true);

  // Precision detailed pins database for interactive blueprint exploration
  const technicalPins: TechnicalPin[] = [
    {
      id: 'pin-1',
      x: 18,
      y: 25,
      category: 'framing',
      title: 'Cantilevered Header Joinery',
      description: 'Double-engineered LVL beams stitched with structural epoxy and heavy-duty structural hex screws to secure wind shear resistance.',
      spec: 'Load Rating: 4,800 lbs/ft'
    },
    {
      id: 'pin-2',
      x: 35,
      y: 42,
      category: 'framing',
      title: 'Lateral Wind Bracing',
      description: 'Diagonal cross-bracing framing layout reinforced with galvanized tension plates, preventing cross-axis sway on high elevations.',
      spec: 'Shear Force Limit: 8.5kN/m'
    },
    {
      id: 'pin-3',
      x: 72,
      y: 30,
      category: 'framing',
      title: 'Ledger Board Barrier',
      description: 'Engineered lag bolts staggered every 12" on center, fully wrapped in ice-water bituminous membrane flashing for lifetime rot protection.',
      spec: 'Embed depth: 4.5 inches'
    },
    {
      id: 'pin-4',
      x: 50,
      y: 78,
      category: 'framing',
      title: 'Substructure Footing Node',
      description: 'Double reinforcement rebar cage inside 12" diameter helical frost tubes, integrated to withstand extreme New England coastal freeze cycles.',
      spec: 'Pour Grade: 4,000 PSI concrete'
    },
    {
      id: 'pin-5',
      x: 22,
      y: 28,
      category: 'finishing',
      title: 'Chevron White Oak Inlay',
      description: 'Artisan-grade European White Oak installed at high-tolerance 45-degree angles, fixed using premium vapor barriers and sound-dampening underlayment.',
      spec: 'Hardness rating: 1,360 lbf'
    },
    {
      id: 'pin-6',
      x: 42,
      y: 65,
      category: 'finishing',
      title: 'Premium Decking Gaps',
      description: 'Precision-spaced decking gaps for continuous air drafting and dual thermal contraction tolerance. Completely hidden steel mechanical clips.',
      spec: 'Gap distance: 3/16" uniform'
    },
    {
      id: 'pin-7',
      x: 75,
      y: 22,
      category: 'finishing',
      title: 'High-Contrast HardiePlank',
      description: 'Luxury pre-finished siding with layered moisture barriers, flashed with black anodized aluminum profiles for clean transitional shadows.',
      spec: 'Wind Deflection: up to 130mph'
    },
    {
      id: 'pin-8',
      x: 82,
      y: 70,
      category: 'finishing',
      title: 'Flush Sill Portal Threshold',
      description: 'Minimalist step threshold with internal drop-drains and absolute weather rubber gaskets to ensure visual continuum from indoor to outdoor.',
      spec: 'Water Resistance: Grade E1050'
    }
  ];

  const filteredPins = technicalPins.filter(
    pin => pin.category === activeView || pin.category === 'both'
  );

  return (
    <div className="mt-20 border border-brand-charcoal/10 rounded-2xl bg-white/70 backdrop-blur-xl overflow-hidden shadow-xl text-left">
      
      {/* Interactive Hub Title Bar */}
      <div className="bg-brand-charcoal text-brand-ice px-6 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-gold/25 relative overflow-hidden">
        {/* Fine background tech lattice */}
        <div className="absolute inset-0 blueprint-grid-dark opacity-15 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-gold animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-brand-gold font-bold">
              ARTISAN LABS • INTERACTIVE WORKSTATION
            </span>
          </div>
          <h3 className="font-title text-base sm:text-lg font-black text-brand-ice uppercase tracking-wide">
            Model-03: <span className="gold-text-gradient">Architectural Glasshouse Sandbox</span>
          </h3>
          <p className="font-sans text-brand-metal text-[11px] font-light max-w-xl">
            Toggle layers below to explore our internal structural engineering standards, concealed fastening systems, and final luxury finish specifications.
          </p>
        </div>

        {/* View Mode Toggle Controls */}
        <div className="flex items-center gap-3 shrink-0 relative z-10 w-full md:w-auto">
          <div className="bg-brand-charcoal border border-brand-gold/30 p-1 rounded-lg flex w-full md:w-auto">
            <button
              onClick={() => setActiveView('framing')}
              className={`flex-1 md:flex-none px-4 py-2 font-heading font-bold text-[10px] uppercase tracking-wider rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeView === 'framing'
                  ? 'bg-brand-gold text-brand-charcoal font-black shadow'
                  : 'text-brand-metal hover:text-brand-ice hover:bg-brand-gold/5'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Structural Framing</span>
            </button>
            <button
              onClick={() => setActiveView('finishing')}
              className={`flex-1 md:flex-none px-4 py-2 font-heading font-bold text-[10px] uppercase tracking-wider rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeView === 'finishing'
                  ? 'bg-brand-gold text-brand-charcoal font-black shadow'
                  : 'text-brand-metal hover:text-brand-ice hover:bg-brand-gold/5'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Final Finishes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas + Description Detail Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* LEFT COMPARTMENT: The Visual blueprint grid */}
        <div className="lg:col-span-8 p-6 bg-[#0f1115] relative min-h-[420px] sm:min-h-[480px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-brand-charcoal/10 overflow-hidden">
          
          {/* Engineering Blueprint Blueprint Grid Backdrop */}
          <div className="absolute inset-0 blueprint-grid-dark opacity-20 pointer-events-none" />
          
          {/* Compass Rose Accent */}
          <div className="absolute top-4 left-4 text-brand-gold/15 pointer-events-none flex flex-col items-center gap-1">
            <Compass className="w-12 h-12 stroke-[1]" />
            <span className="font-mono text-[8px] tracking-widest text-brand-gold/40">N 42° 33'</span>
          </div>

          <div className="absolute top-4 right-4 flex items-center gap-3">
            {/* Dimension Display Toggle Button */}
            <button 
              onClick={() => setDimensionsVisible(!dimensionsVisible)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded border font-mono text-[9px] uppercase transition-all tracking-wider ${
                dimensionsVisible 
                  ? 'border-brand-gold/40 bg-brand-gold/10 text-brand-gold' 
                  : 'border-brand-metal/15 text-brand-metal/60 hover:border-brand-gold/30'
              }`}
            >
              <Ruler className="w-3 h-3" />
              <span>Tape Guide</span>
            </button>
          </div>

          {/* Core Interactive Blueprint Layout Frame */}
          <div className="w-full max-w-2xl aspect-[1.45] relative bg-[#13161c] border border-brand-gold/15 p-4 rounded-lg shadow-inner overflow-hidden select-none">
            
            {/* Visual CAD Coordinate tickers */}
            <div className="absolute top-1 left-2 font-mono text-[8px] text-brand-metal/30">X: 194.2Y</div>
            <div className="absolute top-1 right-2 font-mono text-[8px] text-brand-metal/30">C-SYS: S-D-G</div>
            <div className="absolute bottom-1.5 left-2 font-mono text-[8px] text-brand-metal/30">SCALE: 1/4" = 1'-0"</div>

            {/* The Blueprint SVG Canvas */}
            <svg viewBox="0 0 800 550" className="w-full h-full text-brand-metal/40">
              
              {/* Plot Outlines */}
              <rect x="50" y="50" width="700" height="450" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,6" />
              
              {/* Dynamic Dimensions overlay vector lines */}
              <AnimatePresence>
                {dimensionsVisible && (
                  <motion.g 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 0.65 }} 
                    exit={{ opacity: 0 }}
                    className="text-brand-gold font-mono text-[10px]"
                  >
                    {/* Width dimension line */}
                    <line x1="120" y1="40" x2="680" y2="40" stroke="currentColor" strokeWidth="1" />
                    <line x1="120" y1="35" x2="120" y2="45" stroke="currentColor" strokeWidth="1" />
                    <line x1="680" y1="35" x2="680" y2="45" stroke="currentColor" strokeWidth="1" />
                    <rect x="365" y="30" width="70" height="20" fill="#13161c" rx="2" />
                    <text x="400" y="44" textAnchor="middle" fill="currentColor">32'-0" WIDE</text>

                    {/* Height dimension line */}
                    <line x1="770" y1="80" x2="770" y2="470" stroke="currentColor" strokeWidth="1" />
                    <line x1="765" y1="80" x2="775" y2="80" stroke="currentColor" strokeWidth="1" />
                    <line x1="765" y1="470" x2="775" y2="470" stroke="currentColor" strokeWidth="1" />
                    <text x="765" y="275" textAnchor="middle" fill="currentColor" transform="rotate(90 765 275)" dy="-5">18'-0" DEPTH</text>
                  </motion.g>
                )}
              </AnimatePresence>

              {/* Floor Layout Outer Walls blueprint */}
              <rect x="120" y="80" width="560" height="390" fill="none" stroke="currentColor" strokeWidth="2.5" />
              
              {/* Internal Compartment Dividers */}
              <line x1="120" y1="280" x2="380" y2="280" stroke="currentColor" strokeWidth="1.5" />
              <line x1="380" y1="80" x2="380" y2="470" stroke="currentColor" strokeWidth="2" />
              
              {/* Stair / step outlines */}
              <g className="opacity-40">
                <rect x="230" y="440" width="100" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
                <rect x="230" y="450" width="100" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
                <rect x="230" y="460" width="100" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
              </g>

              {/* Door Swing Arcs */}
              <path d="M 380 200 A 120 120 0 0 1 500 320" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="380" y1="200" x2="500" y2="200" stroke="currentColor" strokeWidth="1" />

              {/* ---------------------------------------------------- */}
              {/* INTERACTIVE LAYER A: STRUCTURAL FRAMING LAYOUT MODEL */}
              {/* ---------------------------------------------------- */}
              {activeView === 'framing' && (
                <motion.g 
                  key="layer-framing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Heavy timber framing deck ledger outlines */}
                  <g className="text-amber-500/30">
                    <rect x="390" y="90" width="280" height="370" fill="none" stroke="currentColor" strokeWidth="5" />
                  </g>

                  {/* Primary floor rafters joists on spacing (16" O.C. layout lines) */}
                  <g className="text-brand-gold/25" stroke="currentColor" strokeWidth="1">
                    <line x1="140" y1="80" x2="140" y2="470" />
                    <line x1="170" y1="80" x2="170" y2="470" />
                    <line x1="200" y1="80" x2="200" y2="470" />
                    <line x1="230" y1="80" x2="230" y2="470" />
                    <line x1="260" y1="80" x2="260" y2="470" />
                    <line x1="290" y1="80" x2="290" y2="470" />
                    <line x1="320" y1="80" x2="320" y2="470" />
                    <line x1="350" y1="80" x2="350" y2="470" />
                    
                    {/* Joists cross-spacing bridge blocks */}
                    <line x1="390" y1="120" x2="670" y2="120" strokeWidth="1.5" />
                    <line x1="390" y1="160" x2="670" y2="160" />
                    <line x1="390" y1="200" x2="670" y2="200" />
                    <line x1="390" y1="240" x2="670" y2="240" strokeWidth="1.5" />
                    <line x1="390" y1="280" x2="670" y2="280" />
                    <line x1="390" y1="320" x2="670" y2="320" />
                    <line x1="390" y1="360" x2="670" y2="360" strokeWidth="1.5" />
                    <line x1="390" y1="400" x2="670" y2="400" />
                    <line x1="390" y1="440" x2="670" y2="440" />
                  </g>

                  {/* Structural Load Bearing points highlighted */}
                  <g className="text-rose-500/80">
                    <circle cx="120" cy="80" r="6" fill="currentColor" />
                    <circle cx="380" cy="80" r="6" fill="currentColor" />
                    <circle cx="680" cy="80" r="6" fill="currentColor" />
                    <circle cx="120" cy="470" r="6" fill="currentColor" />
                    <circle cx="380" cy="470" r="6" fill="currentColor" />
                    <circle cx="680" cy="470" r="6" fill="currentColor" />
                    
                    <circle cx="230" cy="280" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="380" cy="280" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </g>

                  {/* Structural header brackets */}
                  <g className="text-amber-400" stroke="currentColor" strokeWidth="2.5" fill="none">
                    <path d="M 110,140 L 130,140 M 110,135 L 110,145 M 130,135 L 130,145" />
                    <path d="M 280,410 L 310,410 M 280,405 L 280,415 M 310,405 L 310,415" />
                  </g>
                </motion.g>
              )}

              {/* ---------------------------------------------------- */}
              {/* INTERACTIVE LAYER B: FINAL PREMIUM FINISHES MODEL   */}
              {/* ---------------------------------------------------- */}
              {activeView === 'finishing' && (
                <motion.g 
                  key="layer-finishes"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Luxury Herringbone/Chevron floor texture mockup overlay */}
                  <g className="text-cyan-600/10" fill="currentColor">
                    <rect x="125" y="85" width="250" height="190" />
                  </g>
                  <g className="text-cyan-500/25 animate-pulse" stroke="currentColor" strokeWidth="0.5" fill="none">
                    <path d="M 125,85 L 175,135 M 175,135 L 125,185 M 125,185 L 175,235 M 175,235 L 125,275" />
                    <path d="M 175,85 L 225,135 M 225,135 L 175,185 M 175,185 L 225,235 M 225,235 L 175,275" />
                    <path d="M 225,85 L 275,135 M 275,135 L 225,185 M 225,185 L 275,235 M 275,235 L 225,275" />
                    <path d="M 275,85 L 325,135 M 325,135 L 275,185 M 275,185 L 325,235 M 325,235 L 275,275" />
                  </g>

                  {/* Built-in furniture casework drawings (kitchen island/bar/deck sets) */}
                  <g className="text-brand-gold/45" stroke="currentColor" strokeWidth="1.5" fill="none">
                    {/* Dynamic center island layout */}
                    <rect x="460" y="160" width="140" height="70" rx="3" />
                    {/* Circle burners/stoves details */}
                    <circle cx="500" cy="195" r="12" />
                    <circle cx="560" cy="195" r="12" />
                    
                    {/* Corner luxury sofa shape in lounge deck */}
                    <path d="M 405,330 L 405,445 L 530,445" strokeWidth="2" />
                    <rect x="415" y="415" width="100" height="20" strokeWidth="1" strokeDasharray="2,2" />
                  </g>

                  {/* Windows / glass railings indicator cyan segments */}
                  <g className="text-cyan-400" stroke="currentColor" strokeWidth="3">
                    <line x1="520" y1="80" x2="620" y2="80" />
                    <line x1="120" y1="120" x2="120" y2="200" />
                    <line x1="680" y1="280" x2="680" y2="400" />
                  </g>
                </motion.g>
              )}

            </svg>

            {/* PLOT TECHNICAL DOT PINS */}
            {filteredPins.map((pin) => {
              const isActive = hoveredPin?.id === pin.id;
              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredPin(pin)}
                    onMouseLeave={() => setHoveredPin(null)}
                    className="relative cursor-pointer focus:outline-none"
                    aria-label={`Inspect detail: ${pin.title}`}
                  >
                    {/* Soft pulsating indicator bubble */}
                    <span className={`absolute -inset-2.5 rounded-full animate-ping duration-1000 opacity-35 ${
                      activeView === 'framing' ? 'bg-brand-gold' : 'bg-cyan-400'
                    }`} />
                    
                    {/* Solid core pinpoint node */}
                    <span className={`relative flex h-5 w-5 items-center justify-center rounded-full border border-white/60 shadow-md transition-all duration-300 ${
                      isActive 
                        ? 'bg-white scale-115' 
                        : activeView === 'framing'
                          ? 'bg-brand-gold text-brand-charcoal'
                          : 'bg-cyan-400 text-[#0f1115]'
                    }`}>
                      <Info className="w-2.5 h-2.5 stroke-[3.5]" />
                    </span>
                  </button>
                </div>
              );
            })}

          </div>
        </div>

        {/* RIGHT COMPARTMENT: Live telemetry descriptive side-card */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-brand-charcoal text-white relative">
          {/* Subtle gold grid segment wrapper */}
          <div className="absolute top-0 right-0 w-2 h-2 bg-brand-gold/30 rounded-bl" />
          
          <div className="space-y-6">
            
            {/* Current Telemetry details */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-black block">
                METRICS CONSOLE
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-brand-charcoal border border-brand-metal/10 p-2.5 rounded">
                  <span className="text-[8px] font-mono text-brand-metal block uppercase">LUMBER LEVEL</span>
                  <span className="text-xs font-semibold text-brand-ice font-heading">SELECT GRADE</span>
                </div>
                <div className="bg-brand-charcoal border border-brand-metal/10 p-2.5 rounded">
                  <span className="text-[8px] font-mono text-brand-metal block uppercase">HARDWARE SET</span>
                  <span className="text-xs font-semibold text-brand-ice font-heading">HEAVY STRUCT</span>
                </div>
                <div className="bg-brand-charcoal border border-brand-metal/10 p-2.5 rounded">
                  <span className="text-[8px] font-mono text-brand-metal block uppercase">CAD COMPLIANCE</span>
                  <span className="text-[10px] font-semibold text-emerald-400 font-mono">100% CONFIRMED</span>
                </div>
                <div className="bg-brand-charcoal border border-brand-metal/10 p-2.5 rounded">
                  <span className="text-[8px] font-mono text-brand-metal block uppercase">QUALITY ENGINE</span>
                  <span className="text-[10px] font-semibold text-brand-gold font-mono">ARTISAN PRO</span>
                </div>
              </div>
            </div>

            {/* Contextual PIN breakdown area */}
            <div className="border-t border-brand-gold/15 pt-5 relative">
              <AnimatePresence mode="wait">
                {hoveredPin ? (
                  <motion.div
                    key={hoveredPin.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-brand-gold uppercase tracking-wider font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeView === 'framing' ? 'STRUCTURAL SPECIFIER' : 'FINISHING SPECIFIER'}</span>
                    </div>

                    <h4 className="font-title text-sm sm:text-base font-extrabold uppercase text-white leading-tight">
                      {hoveredPin.title}
                    </h4>

                    <p className="font-sans text-[11px] sm:text-xs text-brand-metal font-light leading-relaxed">
                      {hoveredPin.description}
                    </p>

                    <div className="bg-[#13161c] border border-brand-gold/20 p-2.5 rounded-sm flex items-center justify-between text-[10px] font-mono">
                      <span className="text-brand-metal uppercase">METRIC DATA:</span>
                      <span className="text-white font-bold">{hoveredPin.spec}</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-pin-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-left py-6 space-y-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <h4 className="font-title text-sm font-bold uppercase text-white leading-tight">
                      Blueprint Telemetry Feed
                    </h4>
                    <p className="font-sans text-xs text-brand-metal font-light leading-relaxed">
                      Hover cursor over any circular pulsating nodes on the blueprint to view engineering tolerances, structural load limits, and exquisite material finish formulations.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Verification banner footnote */}
          <div className="mt-8 border-t border-brand-gold/15 pt-4 text-[9px] font-mono text-brand-metal/60 flex items-center justify-between">
            <span>TRANSPARENCY ENG-03</span>
            <span className="text-brand-gold flex items-center gap-1 font-bold">
              <Compass className="w-3 h-3" /> FULL SPECS ASSURED
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
