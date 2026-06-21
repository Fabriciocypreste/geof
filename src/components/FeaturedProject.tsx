import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  User, 
  Hammer, 
  Clipboard, 
  MapPin, 
  ExternalLink, 
  Layers, 
  Eye, 
  Grid, 
  Info, 
  ShieldAlert, 
  Move
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SpecItem {
  label: string;
  value: string;
}

export default function FeaturedProject() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // States for interactive viewmodes
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');
  const [showFraming, setShowFraming] = useState(true);
  const [showFoundations, setShowFoundations] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  
  // Hover & selection states for drafting hotspots
  const [activeHotspot, setActiveHotspot] = useState<string>('decking');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, relX: 0, relY: 0 });
  const [isHoveringWorkspace, setIsHoveringWorkspace] = useState(false);

  // Specs List (Dossier Left panel)
  const specs: SpecItem[] = [
    { label: t('Platform Deck Size') || 'Platform Deck Size', value: '1,200 sq. ft. Multi-Tier' },
    { label: t('Composite Trim') || 'Composite Trim', value: 'Azek Vintage Mahogany' },
    { label: t('Understructure') || 'Understructure', value: 'Pressure-Treated Structural Pine' },
    { label: t('Structural Connectors') || 'Structural Connectors', value: 'Simpson Strong-Tie ZMAX' },
    { label: t('Value Injection') || 'Value Injection', value: '+14% Estimated Property Equity' },
    { label: t('Municipal Permitting') || 'Municipal Permitting', value: 'Beverly MA Approved' }
  ];

  // Hotspots info representing technical CAD elements
  const hotspots = {
    ledger: {
      title: 'Structural Ledger Board Connection',
      desc: 'Secured to the existing primary rim joist using 1/2" × 6" hot-dip galvanized structural screw anchors spaced at 12" on-center in an engineered offset pattern. Waterproofing implemented with high-durability Vycor ice/water flashing membrane layers.',
      code: 'IRC § R507.9 / MA Code Compliant',
      dim: 'Length: 24\' - 0"',
      category: 'framing',
      pos: { top: '8%', left: '15%' }
    },
    framing: {
      title: 'Heavy Lumber Cantilevers & Joists',
      desc: '2×10 Southern Yellow Pine structural frame kiln-dried with MC-19 preservation treatment. Laid out precisely on a 16" on-center interval to support heavy live loads. Mid-span solid blocking installed to prevent joist roll and maximize structural rigidity.',
      code: 'IRC § R507.5 / Span Deflection L/360',
      dim: 'Spacing: 16" O.C.',
      category: 'framing',
      pos: { top: '38%', left: '55%' }
    },
    piers: {
      title: 'Frost-Resistant Concrete Piers',
      desc: 'Sonotube-formed 12" diameter reinforced concrete columns extending a critical 48 inches below external ground level to completely bypass northern winter frost heave lines. Steel post brackets securely embedded at point of concrete pour.',
      code: '780 CMR MA State Building Code',
      dim: 'Depth: -48.00"',
      category: 'foundation',
      pos: { top: '78%', left: '42%' }
    },
    decking: {
      title: 'Premium Azek Engineered Decking',
      desc: 'Cellular PVC Azek Vintage Collection deck boards installed using Cortex hidden fastening plugs. High-performance cap polymer delivers outstanding UV resistance, prevents rot, and features a class "A" fire rating keeping barefoot comfort.',
      code: 'ASTM E119 / Class-A Fire Grade',
      dim: 'Reveal: 5.50" Width',
      category: 'skin',
      pos: { top: '24%', left: '78%' }
    }
  };

  // Handle cursor measurement tracking inside the CAD grid
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Scale coordinates into architectural measurements (e.g. 0 to 40 feet)
    const scaleX = ((x / rect.width) * 40).toFixed(1);
    const scaleY = (((rect.height - y) / rect.height) * 25).toFixed(1);

    setCursorPos({
      x,
      y,
      relX: parseFloat(scaleX),
      relY: parseFloat(scaleY)
    });
  };

  const activeSpec = hotspots[activeHotspot as keyof typeof hotspots] || hotspots.decking;

  return (
    <section className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden" id="case-study">
      {/* Dark background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      {/* Gold linear accents */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-brand-gold/20" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-2xl text-left mb-16">
          <span className="text-xs font-heading font-bold text-brand-gold tracking-widest uppercase block mb-3">
            {t('Elite Case Study & Showcase') || 'Elite Case Study & Showcase'}
          </span>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice uppercase tracking-tight leading-none">
            {t('Featured Project Overview') || 'Featured Project Overview'}
          </h2>
          <div className="w-16 h-1.5 bg-brand-gold mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Dossier Left Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-brand-graphite border-2 border-brand-gold p-6 sm:p-8 rounded-lg shadow-2xl relative">
            
            {/* Top Badge Folder Clip style */}
            <div className="absolute -top-3.5 left-8 bg-brand-gold hover:brightness-110 text-brand-charcoal font-mono text-[9px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm border border-brand-gold">
              {t('Active Executive Dossier') || 'Active Executive Dossier'}
            </div>

            <div>
              {/* Document Metadata block */}
              <div className="flex flex-wrap items-center gap-6 border-b border-brand-gold/20 pb-6 mb-6 mt-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-brand-gold" />
                  <div>
                    <span className="text-[9px] text-brand-metal font-mono block uppercase">{t('PREPARED FOR') || 'PREPARED FOR'}</span>
                    <span className="text-xs text-brand-ice font-bold font-heading">James Elliott</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                  <div>
                    <span className="text-[9px] text-brand-metal font-mono block uppercase">{t('COMMISSION DATE') || 'COMMISSION DATE'}</span>
                    <span className="text-xs text-brand-ice font-bold font-heading">May 21, 2025</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clipboard className="w-4 h-4 text-brand-gold" />
                  <div>
                    <span className="text-[9px] text-brand-metal font-mono block uppercase">{t('PARTNERS IN VOL') || 'PARTNERS IN VOL'}</span>
                    <span className="text-xs text-brand-ice font-bold font-heading uppercase">G-Giant & Arqevon</span>
                  </div>
                </div>
              </div>

              {/* Address Display - Inspired by report */}
              <div className="bg-brand-charcoal border border-brand-gold/20 p-5 rounded mb-6">
                <div className="flex items-center gap-2 text-brand-gold mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10px] font-mono tracking-wider uppercase font-bold">{t('PROJECT SITE ADDRESS') || 'PROJECT SITE ADDRESS'}</span>
                </div>
                <h3 className="font-title text-2xl sm:text-3xl font-extrabold text-brand-ice tracking-tight">
                  71 Conant St
                </h3>
                <p className="font-sans text-brand-goldlight text-sm font-semibold tracking-wide mt-0.5">
                  Beverly, MA 01915
                </p>
              </div>

              <p className="font-sans text-brand-metal text-sm leading-relaxed font-light mb-6 text-left md:text-justify text-justify">
                A masterpiece outdoor lifestyle expansion centered on a multi-tiered structural composite deck. The project required complete soil re-compaction, custom structural concrete footer pours, laser-leveled heavy timber framing, and luxurious hidden-fastener Azek deck board laying. Handcrafted custom railing with thin cable wire maintains a flawless line-of-sight across the estate lawn.
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-gold/20 pt-6">
                {specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex gap-2">
                    <span className="text-brand-gold font-bold">✓</span>
                    <div>
                      <span className="text-[9px] text-brand-metal font-mono block uppercase leading-none">{spec.label}</span>
                      <span className="text-xs text-brand-ice font-semibold mt-1 block">{spec.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Document Footer stamp */}
            <div className="border-t border-brand-gold/20 mt-8 pt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-metal/50 font-mono gap-4">
              <span>REPORT OVERVIEW: SEC-CO-05</span>
              <span>VERIFIED REAL ESTATE DELIVERABLE</span>
            </div>

          </div>

          {/* Interactive Photograph & Blueprint Visualizer Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Visualizer Frame */}
            <div className="bg-brand-charcoal rounded-lg border border-brand-gold/20 overflow-hidden flex flex-col shadow-2xl relative">
              
              {/* Header Toggles - Premium glassmorphic navigation design */}
              <div className="p-3 bg-brand-charcoal/80 backdrop-blur-md border-b border-brand-gold/15 flex items-center justify-between gap-2 z-20">
                <div className="flex items-center gap-1.5 text-brand-gold">
                  <Layers className="w-4 h-4" />
                  <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase">
                    {t('Interactive Blueprint') || 'Interactive Blueprint'}
                  </span>
                </div>

                {/* Main Selector Slider */}
                <div className="flex bg-brand-graphite border border-brand-gold/20 rounded p-0.5 relative">
                  <button
                    onClick={() => setViewMode('photo')}
                    className={`px-3 py-1 text-[10px] sm:text-xs font-sans rounded-sm transition-all focus:outline-none cursor-pointer select-none font-bold outline-none ${
                      viewMode === 'photo'
                        ? 'bg-brand-gold text-brand-charcoal'
                        : 'text-brand-metal hover:text-brand-ice'
                    }`}
                  >
                    {t('Completed Asset Photo') ? t('Completed Asset Photo').split(' ')[0] : 'Photograph'}
                  </button>
                  <button
                    onClick={() => setViewMode('blueprint')}
                    className={`px-3 py-1 text-[10px] sm:text-xs font-sans rounded-sm transition-all focus:outline-none cursor-pointer select-none font-bold outline-none ${
                      viewMode === 'blueprint'
                        ? 'bg-brand-gold text-brand-charcoal'
                        : 'text-brand-metal hover:text-brand-ice'
                    }`}
                  >
                    Blueprint
                  </button>
                </div>
              </div>

              {/* Viewport Area */}
              <div 
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHoveringWorkspace(true)}
                onMouseLeave={() => setIsHoveringWorkspace(false)}
                className="relative overflow-hidden w-full h-[360px] cursor-none bg-brand-charcoal/95 select-none text-brand-gold"
              >
                
                {/* 1. Photorealistic View */}
                {viewMode === 'photo' ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img
                      src="https://images.unsplash.com/photo-1595514534832-72365bb51dca?auto=format&fit=crop&q=80&w=800"
                      alt="Conant St Luxury Deck Remodeling"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/20 to-transparent flex flex-col justify-end p-5">
                      <span className="text-[10px] text-brand-gold font-mono uppercase tracking-widest font-bold">
                        {t('Completed Asset Photo') || 'Completed Asset Photo'}
                      </span>
                      <h4 className="font-heading text-white font-bold text-base mt-0.5 flex items-center justify-between">
                        <span>71 Conant St - Finished Structure</span>
                        <ExternalLink className="w-4 h-4 text-brand-gold opacity-85" />
                      </h4>
                    </div>
                  </div>
                ) : (
                  /* 2. Interactive CAD View Mode */
                  <div className="absolute inset-0 w-full h-full bg-[#0a0d13] flex flex-col justify-between p-4 font-mono select-none">
                    
                    {/* Fine Grid Pattern */}
                    <div className="absolute inset-0 opacity-[0.22] pointer-events-none" style={{
                      backgroundImage: 'radial-gradient(#ab8e54 1px, transparent 1px), linear-gradient(to right, rgba(171, 142, 84, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(171, 142, 84, 0.1) 1px, transparent 1px)',
                      backgroundSize: '4px 4px, 24px 24px, 24px 24px'
                    }} />

                    {/* Technical HUD header lines */}
                    <div className="relative flex justify-between items-start text-[8px] sm:text-[9px] text-brand-gold/60 border-b border-brand-gold/20 pb-1.5 select-none">
                      <span>PROJECT_REVISION: B-08</span>
                      <span>COORD: 42.5621° N, -70.8801° W</span>
                      <span>71 CONANT ST</span>
                    </div>

                    {/* Vector CAD SVG Drafting Layer */}
                    <div className="relative flex-1 w-full my-2">
                      <svg viewBox="0 0 400 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        
                        {/* House Wall baseline */}
                        <line x1="20" y1="20" x2="380" y2="20" stroke="#ff5555" strokeWidth="2" strokeDasharray="3,3" />
                        <text x="30" y="15" fill="#ff5555" fontSize="8" fontWeight="bold">EXISTING HOUSE BRICK WALL OUTLINE</text>

                        {/* FOUNDATIONS (Sonotubes) */}
                        {showFoundations && (
                          <g>
                            {/* Concrete beams support pier lines */}
                            <line x1="80" y1="20" x2="80" y2="210" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.4" />
                            <line x1="200" y1="20" x2="200" y2="210" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.4" />
                            <line x1="320" y1="20" x2="320" y2="210" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.4" />

                            {/* Frost-proof Sonotube Pillars */}
                            <circle cx="80" cy="180" r="11" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
                            <circle cx="80" cy="180" r="4" fill="#60a5fa" />
                            <text x="96" y="184" fill="#60a5fa" fontSize="8" fontWeight="bold">Pier P-01 (-48")</text>

                            <circle cx="200" cy="180" r="11" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
                            <circle cx="200" cy="180" r="4" fill="#60a5fa" />
                            <text x="216" y="184" fill="#60a5fa" fontSize="8" fontWeight="bold">Pier P-02 (-48")</text>

                            <circle cx="320" cy="180" r="11" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
                            <circle cx="320" cy="180" r="4" fill="#60a5fa" />
                            <text x="335" y="184" fill="#60a5fa" fontSize="8" fontWeight="bold">Pier P-03</text>
                            
                            {/* Lateral soil compaction limits */}
                            <line x1="40" y1="180" x2="360" y2="180" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,6" strokeOpacity="0.5" />
                          </g>
                        )}

                        {/* FRAMING (Joists) */}
                        {showFraming && (
                          <g>
                            {/* Outer ledger band */}
                            <rect x="40" y="22" width="320" height="6" fill="#ab8e54" stroke="#ab8e54" strokeWidth="1" fillOpacity="0.4" />
                            
                            {/* Joist spans laid out at 16in. O.C. */}
                            {[60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((x) => (
                              <line key={x} x1={x} y1="28" x2={x} y2="180" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.8" />
                            ))}

                            {/* Heavy Double Rim Beam */}
                            <line x1="40" y1="130" x2="360" y2="130" stroke="#eab308" strokeWidth="3" />
                            <line x1="40" y1="133" x2="360" y2="133" stroke="#eab308" strokeWidth="1" strokeDasharray="3,1" />
                            <text x="45" y="123" fill="#eab308" fontSize="8" fontWeight="bold">DOUBLE 2X10 CARRIER BEAM</text>
                          </g>
                        )}

                        {/* DECKING SKIN overlay */}
                        <g opacity="0.15">
                          {Array.from({ length: 15 }).map((_, i) => (
                            <line key={i} x1="40" y1={35 + i * 10} x2="360" y2={35 + i * 10} stroke="#ab8e54" strokeWidth="2.5" />
                          ))}
                        </g>

                        {/* DIMENSIONS */}
                        {showDimensions && (
                          <g>
                            {/* Primary dimension bounds horizontal */}
                            <line x1="40" y1="215" x2="360" y2="215" stroke="#10b981" strokeWidth="1.5" />
                            <line x1="40" y1="210" x2="40" y2="220" stroke="#10b981" strokeWidth="1.5" />
                            <line x1="360" y1="210" x2="360" y2="220" stroke="#10b981" strokeWidth="1.5" />
                            <text x="180" y="227" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle">W: 32\' - 0" NOMINAL</text>

                            {/* Vertical dimension left */}
                            <line x1="25" y1="20" x2="25" y2="180" stroke="#10b981" strokeWidth="1.5" />
                            <line x1="20" y1="20" x2="30" y2="20" stroke="#10b981" strokeWidth="1.5" />
                            <line x1="20" y1="180" x2="30" y2="180" stroke="#10b981" strokeWidth="1.5" />
                            <text x="12" y="105" fill="#10b981" fontSize="9" fontWeight="bold" transform="rotate(-90 12 105)" textAnchor="middle">D: 16\' - 0"</text>
                          </g>
                        )}

                        {/* Hotspots Indicator Tags (Beeping glowing nodes) */}
                        {Object.entries(hotspots).map(([key, item]) => {
                          const isActive = activeHotspot === key;
                          const isShowing = 
                            item.category === 'skin' ||
                            (item.category === 'framing' && showFraming) ||
                            (item.category === 'foundation' && showFoundations);

                          if (!isShowing) return null;

                          let nodeX = 0;
                          let nodeY = 0;

                          if (key === 'ledger') { nodeX = 180; nodeY = 24; }
                          else if (key === 'framing') { nodeX = 240; nodeY = 85; }
                          else if (key === 'piers') { nodeX = 200; nodeY = 180; }
                          else if (key === 'decking') { nodeX = 300; nodeY = 60; }

                          return (
                            <g key={key} className="cursor-pointer" onClick={() => setActiveHotspot(key)}>
                              {/* Pulsing visual halo */}
                              <circle 
                                cx={nodeX} 
                                cy={nodeY} 
                                r={isActive ? 16 : 10} 
                                fill={isActive ? '#eab308' : '#ab8e54'} 
                                fillOpacity={isActive ? "0.2" : "0.1"}
                                className={isActive ? "animate-pulse" : ""}
                              />
                              <circle 
                                cx={nodeX} 
                                cy={nodeY} 
                                r={isActive ? 7 : 4} 
                                fill={isActive ? '#eab308' : '#ab8e54'}
                                stroke="#0a0d13"
                                strokeWidth="1.5"
                                className="transition-all duration-300"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Cursor Measuring Reticle Display */}
                    {isHoveringWorkspace && (
                      <div 
                        className="absolute pointer-events-none hidden xs:block"
                        style={{ left: cursorPos.x + 12, top: cursorPos.y + 12 }}
                      >
                        <div className="bg-brand-charcoal/95 border border-brand-gold/40 px-2 py-1 text-[8px] rounded shadow-lg text-emerald-400 whitespace-nowrap">
                          {`X_CAD: ${cursorPos.relX}ft | Y_CAD: ${cursorPos.relY}ft`}
                        </div>
                      </div>
                    )}

                    {/* Real-time drafting status footer */}
                    <div className="flex justify-between items-center text-[8px] sm:text-[9px] border-t border-brand-gold/15 pt-1.5 text-brand-metal select-none">
                      <span className="flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        SYSTEMS ENG: ONLINE
                      </span>
                      <span>{t('Scale') || 'Scale'}: 1/4" = 1\'-0"</span>
                      <span className="text-brand-gold font-bold">ANSI GRADE-A</span>
                    </div>

                  </div>
                )}

                {/* Simulated blueprint coordinate crosshairs on hover for CAD look */}
                {viewMode === 'blueprint' && isHoveringWorkspace && (
                  <>
                    <div 
                      className="absolute left-0 right-0 h-[0.5px] border-t border-dashed border-brand-gold/25 pointer-events-none" 
                      style={{ top: cursorPos.y }}
                    />
                    <div 
                      className="absolute top-0 bottom-0 w-[0.5px] border-l border-dashed border-brand-gold/25 pointer-events-none" 
                      style={{ left: cursorPos.x }}
                    />
                  </>
                )}
              </div>

              {/* Layer toggles for CAD mode - elegant glass list */}
              {viewMode === 'blueprint' && (
                <div className="p-3 bg-[#0d121c] border-t border-brand-gold/15 flex flex-wrap gap-2 justify-center xs:justify-between items-center text-xs">
                  <span className="text-[10px] font-mono text-brand-metal tracking-wider uppercase block xs:inline">
                    Blueprint Layers:
                  </span>
                  
                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Framing Layer toggle */}
                    <button
                      onClick={() => setShowFraming(!showFraming)}
                      className={`px-2 py-1 rounded border font-mono text-[9px] transition-all cursor-pointer ${
                        showFraming 
                          ? 'bg-brand-gold/20 border-brand-gold text-brand-gold font-bold' 
                          : 'border-brand-metal/20 text-brand-metal/60 hover:border-brand-metal/40'
                      }`}
                    >
                      {t('Show Framing') || 'Show Framing'}
                    </button>
                    {/* Foundations Layer toggle */}
                    <button
                      onClick={() => setShowFoundations(!showFoundations)}
                      className={`px-2 py-1 rounded border font-mono text-[9px] transition-all cursor-pointer ${
                        showFoundations 
                          ? 'bg-brand-gold/20 border-brand-gold text-brand-gold font-bold' 
                          : 'border-brand-metal/20 text-brand-metal/60 hover:border-brand-metal/40'
                      }`}
                    >
                      {t('Show Foundations') || 'Show Foundations'}
                    </button>
                    {/* Dimensions Layer toggle */}
                    <button
                      onClick={() => setShowDimensions(!showDimensions)}
                      className={`px-2 py-1 rounded border font-mono text-[9px] transition-all cursor-pointer ${
                        showDimensions 
                          ? 'bg-brand-gold/20 border-brand-gold text-brand-gold font-bold' 
                          : 'border-brand-metal/20 text-brand-metal/60 hover:border-brand-metal/40'
                      }`}
                    >
                      {t('Show Dimensions') || 'Show Dimensions'}
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Dynamic Interactive Blueprint Spec Box */}
            <div className="bg-brand-graphite border border-brand-gold/30 p-5 rounded-lg flex flex-col justify-between relative shadow-lg min-h-[170px]">
              
              {/* Gold status stamp */}
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-brand-gold/10 px-2 py-0.5 border border-brand-gold/30 rounded text-[9px] text-brand-gold font-mono uppercase font-bold tracking-widest">
                <Grid className="w-3 h-3" />
                <span>SPEC_VERIFY</span>
              </div>

              <div>
                <span className="text-[10px] tracking-widest font-mono text-brand-gold font-bold uppercase block mb-1">
                  {viewMode === 'blueprint' ? 'Interactive Inspector' : 'Static Blueprint Excerpt'}
                </span>
                
                <h4 className="font-title text-brand-ice text-sm font-bold uppercase tracking-wide flex items-center gap-1.5 mt-1.5 text-brand-goldlight">
                  <span>{viewMode === 'blueprint' ? activeSpec.title : 'Elevation Plan & Drainage'}</span>
                </h4>
                
                <p className="font-sans text-brand-metal text-[12px] font-light mt-2 leading-relaxed text-left md:text-justify text-justify">
                  {viewMode === 'blueprint' 
                    ? activeSpec.desc 
                    : 'Sub-surface post anchoring set to 48" below grade for absolute frost protection compliant with Massachusetts Building Standards. Engineered structure protects the framing deck core against seasonal cycles.'
                  }
                </p>
              </div>

              {/* Specs metadata bar */}
              <div className="mt-4 pt-3 border-t border-brand-gold/10 flex flex-wrap justify-between items-center gap-2 text-[10px] font-mono text-brand-metal/80">
                <div className="flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{viewMode === 'blueprint' ? activeSpec.code : '780 CMR MA Prescriptive Standards'}</span>
                </div>
                <span>{viewMode === 'blueprint' ? `MEAS: ${activeSpec.dim}` : 'SHEET: A-102'}</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
