import React from 'react';

/**
 * Mathematically accurate circular saw blade logo for G-Giant Construction:
 * Features 28 teeth, circular text path tracking, and a premium golden structural plate.
 */
export function GGiantLogo({ className = "w-16 h-16" }: { className?: string }) {
  const drawSawBlade = () => {
    const innerR = 40;
    const outerR = 46;
    let path = `M ${60 + innerR} 60`;
    for (let i = 0; i < 28; i++) {
      const angle1 = (i * 360) / 28;
      const angle2 = ((i + 0.5) * 360) / 28;
      const angle3 = ((i + 1) * 360) / 28;
      
      const rad1 = (angle1 * Math.PI) / 180;
      const rad2 = (angle2 * Math.PI) / 180;
      const rad3 = (angle3 * Math.PI) / 180;
      
      const xTip = 60 + outerR * Math.cos(rad2);
      const yTip = 60 + outerR * Math.sin(rad2);
      
      const xBase = 60 + innerR * Math.cos(rad3);
      const yBase = 60 + innerR * Math.sin(rad3);
      
      path += ` L ${xTip} ${yTip} L ${xBase} ${yBase}`;
    }
    return path + ' Z';
  };

  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Saw teeth backing ring */}
      <circle cx="60" cy="60" r="41.5" fill="#0d1015" />
      
      {/* Saw blade teeth loop */}
      <path d={drawSawBlade()} fill="#1b222f" stroke="#ab8e54" strokeWidth="1.2" strokeLinejoin="round" />
      
      {/* Golden accents */}
      <circle cx="60" cy="60" r="40" stroke="#eab308" strokeWidth="1" strokeOpacity="0.8" />
      <circle cx="60" cy="60" r="38" stroke="#ab8e54" strokeWidth="0.5" strokeDasharray="3 2" strokeOpacity="0.6" />
      
      {/* Circular text path for Decks, Finish, Framing, Floors */}
      {/* We use a path with standard orientation for text tracking */}
      <path id="sawTextPath" d="M 18,60 A 42,42 0 1,1 102,60" fill="none" />
      <text className="font-mono text-[5.8px] font-bold fill-brand-gold tracking-[0.16em] uppercase">
        <textPath href="#sawTextPath" startOffset="50%" textAnchor="middle">
          Decks • Finish • Framing • Floors
        </textPath>
      </text>

      {/* Reverse path for the lower text arc: CONSTRUCTION INC. */}
      {/* Path starts on bottom-right, arcs down to bottom-left */}
      <path id="sawBottomTextPath" d="M 102,60 A 42,42 0 0,1 18,60" fill="none" />
      <text className="font-mono text-[5.5px] font-bold fill-brand-metal tracking-[0.12em] uppercase">
        <textPath href="#sawBottomTextPath" startOffset="50%" textAnchor="middle">
          CONSTRUCTION INC.
        </textPath>
      </text>

      {/* Center heavy plate bar with branding name */}
      <g filter="url(#dropShadow)">
        <rect x="14" y="48" width="92" height="24" rx="1.5" fill="#141a24" stroke="#eab308" strokeWidth="1.8" />
        <line x1="14" y1="49.5" x2="106" y2="49.5" stroke="#ab8e54" strokeWidth="0.5" strokeOpacity="0.5" />
      </g>
      
      {/* Rivets on sides of plate */}
      <circle cx="18" cy="60" r="1.2" fill="#ab8e54" />
      <circle cx="102" cy="60" r="1.2" fill="#ab8e54" />
      
      {/* "G-GIANT" label */}
      <text x="60" y="64" textAnchor="middle" className="font-heading font-black text-xs sm:text-[13px] tracking-wider fill-white select-none">
        G-GIANT
      </text>

      {/* Filter for subtle shadow effects */}
      <defs>
        <filter id="dropShadow" x="0" y="0" width="120" height="120" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Modern isometric framing skeleton logo representing Arqevon Builders:
 * Reflects structural steel columns, beams, and premium structural engineering standards.
 */
export function ArqevonLogo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Structural guidelines behind */}
      <g stroke="#ab8e54" strokeWidth="0.4" strokeDasharray="3 3" opacity="0.4">
        <line x1="20" y1="36" x2="100" y2="92" />
        <line x1="100" y1="36" x2="20" y2="92" />
        <line x1="60" y1="18" x2="60" y2="95" />
        <circle cx="60" cy="58" r="40" />
      </g>

      {/* Architectural framing posts (Pillars & rafter lines) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Foundation mudsill */}
        <path d="M 15,95 L 105,95" stroke="#eab308" strokeWidth="3.2" />
        <path d="M 15,96.5 L 105,96.5" stroke="#ab8e54" strokeWidth="0.8" strokeOpacity="0.6" />

        {/* Left Side Post / Rafter Frame */}
        {/* We use double-thick lines to represent heavy 3D wooden posts */}
        <path d="M 22,95 L 22,42 L 60,18" stroke="#ab8e54" strokeWidth="2.5" />
        <path d="M 32,95 L 32,48 L 60,29" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.85" />
        
        {/* Right Side Post / Rafter Frame */}
        <path d="M 98,95 L 98,42 L 60,18" stroke="#eab308" strokeWidth="2.5" />
        <path d="M 88,95 L 88,48 L 60,29" stroke="#ab8e54" strokeWidth="1.5" strokeOpacity="0.85" />

        {/* Interior vertical studs (The classic G&A skeletal structure look) */}
        <line x1="46" y1="56" x2="46" y2="95" stroke="#ab8e54" strokeWidth="1.5" />
        <line x1="60" y1="29" x2="60" y2="95" stroke="#eab308" strokeWidth="2.5" />
        <line x1="74" y1="56" x2="74" y2="95" stroke="#ab8e54" strokeWidth="1.5" />

        {/* Triangular cross braces for stability (Engineering Look) */}
        <line x1="22" y1="70" x2="46" y2="56" stroke="#ab8e54" strokeWidth="0.8" strokeDasharray="3 1" />
        <line x1="74" y1="56" x2="98" y2="70" stroke="#ab8e54" strokeWidth="0.8" strokeDasharray="3 1" />
        <line x1="46" y1="75" x2="60" y2="65" stroke="#eab308" strokeWidth="0.8" strokeDasharray="3 1" />
        <line x1="60" y1="65" x2="74" y2="75" stroke="#eab308" strokeWidth="0.8" strokeDasharray="3 1" />
      </g>

      {/* Floating coordinates indicator */}
      <text x="60" y="108" textAnchor="middle" className="font-mono text-[6px] fill-brand-metal tracking-widest uppercase">
        High-Tolerance Frame B-1
      </text>
    </svg>
  );
}

/**
 * Joint Partnership Badge rendering the two logos side by side with elegant vertical separator rule.
 */
export function PartnershipLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <GGiantLogo className="w-12 h-12 hover:scale-105 transition-transform duration-300" />
      <div className="w-[1px] h-10 bg-brand-gold/30" />
      <ArqevonLogo className="w-12 h-12 hover:scale-105 transition-transform duration-300" />
    </div>
  );
}
