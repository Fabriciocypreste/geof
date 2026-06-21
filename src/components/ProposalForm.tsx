import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  CheckCircle2, 
  DollarSign, 
  Upload, 
  MessageSquare, 
  Mail, 
  Phone, 
  Calculator, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Scale, 
  Clock, 
  Hammer, 
  ChevronRight, 
  Info,
  ShieldCheck,
  User,
  MapPin,
  Layers
} from 'lucide-react';
import { ProposalRequest } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ProposalFormProps {
  initialServiceType?: string;
}

export default function ProposalForm({ initialServiceType = '' }: ProposalFormProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Available project types
  const projectTypes = [
    'Decks & Outdoor Living',
    'Finish Work & Trim',
    'Structural Framing',
    'Premium Flooring',
    'High-End Remodeling',
    'General Contracting',
    'Property Improvements',
    'Structural & Exterior'
  ];

  // Budgets
  const budgets = [
    'Under $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000 - $250,000',
    '$250,000+'
  ];

  // Proposal Form State
  const [formData, setFormData] = useState<ProposalRequest>({
    fullName: '',
    phone: '',
    email: '',
    propertyAddress: '',
    projectType: 'Decks & Outdoor Living',
    estimatedBudget: '$25,000 - $50,000',
    projectDescription: '',
    preferredContact: 'any'
  });

  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Estimator States
  const [estService, setEstService] = useState('Decks & Outdoor Living');
  const [sqFootage, setSqFootage] = useState(450);
  const [materialTier, setMaterialTier] = useState<'Standard' | 'Premium' | 'Heirloom'>('Premium');
  const [siteComplexity, setSiteComplexity] = useState<'Standard Access' | 'Historic Restriction' | 'Coastal Overhaul' | 'Structural Alteration'>('Standard Access');
  const [timelineSpeed, setTimelineSpeed] = useState<'Balanced Development' | 'Accelerated Schedule' | 'Staged Phasing'>('Balanced Development');
  const [estimateApplied, setEstimateApplied] = useState(false);

  // Sync prop changes (e.g. from service grids clicking)
  useEffect(() => {
    if (initialServiceType) {
      // Find matching standard type
      const matched = projectTypes.find(
        t => t.toLowerCase().includes(initialServiceType.toLowerCase()) || 
             initialServiceType.toLowerCase().includes(t.toLowerCase())
      );
      const computedValue = matched || initialServiceType;
      
      setFormData((prev) => ({ ...prev, projectType: computedValue }));
      setEstService(computedValue);
    }
  }, [initialServiceType]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactMethodSelect = (method: 'phone' | 'email' | 'any') => {
    setFormData((prev) => ({ ...prev, preferredContact: method }));
  };

  // Drag and drop mechanics
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...droppedFiles]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API pipeline transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  // Estimator Calculations
  const getBaseSpecs = (service: string) => {
    switch (service) {
      case 'Decks & Outdoor Living':
        return { rate: 65, hours: 0.3, label: 'Custom multi-tier wood/composite structures' };
      case 'Finish Work & Trim':
        return { rate: 45, hours: 0.45, label: 'Precision hardwood crown moldings & detailed paneling' };
      case 'Structural Framing':
        return { rate: 85, hours: 0.28, label: 'Engineered beams, load trusses & primary framing' };
      case 'Premium Flooring':
        return { rate: 38, hours: 0.22, label: 'Chevron/herringbone White Oak with premium sealant' };
      case 'High-End Remodeling':
        return { rate: 165, hours: 0.72, label: 'Structural surgery, custom kitchens & custom casings' };
      case 'General Contracting':
        return { rate: 195, hours: 0.65, label: 'Partnership construction administration and local permits' };
      case 'Property Improvements':
        return { rate: 42, hours: 0.18, label: 'Facade refits, thermal barrier enhancements' };
      case 'Structural & Exterior':
        return { rate: 95, hours: 0.38, label: 'Flashing junctions, coastal backing & HardiePlank wrap' };
      default:
        return { rate: 55, hours: 0.32, label: 'Professional premium structural installation specs' };
    }
  };

  const getTierDetails = (tier: string) => {
    switch (tier) {
      case 'Standard':
        return {
          mult: 0.85,
          desc: 'Selected Contractor Standard: Premium base woods and standard commercial warrantied materials.',
        };
      case 'Premium':
        return {
          mult: 1.3,
          desc: 'Architectural Refit Grade: Multi-layer Azek composite or White Oak, custom coatings & advanced fasteners.',
        };
      case 'Heirloom':
        return {
          mult: 2.1,
          desc: 'Elite Bespoke Heirloom Craft: Custom-milled exotic timbers, stainless architectural trims & lifetime joinery joints.',
        };
      default:
        return { mult: 1.0, desc: '' };
    }
  };

  const getComplexityDetails = (complexity: string) => {
    switch (complexity) {
      case 'Standard Access':
        return { mult: 1.0, desc: 'Standard straightforward access conditions with regular site footprints.' };
      case 'Historic Restriction':
        return { mult: 1.25, desc: 'Strict municipal zoning & historic landmarks commission guidelines compliance.' };
      case 'Coastal Overhaul':
        return { mult: 1.35, desc: 'Corrosive wind/salt barrier shielding, triple galvanized fasteners & composite support wraps.' };
      case 'Structural Alteration':
        return { mult: 1.5, desc: 'Complex surgical interventions involving load-bearing beams or reinforced concrete spans.' };
      default:
        return { mult: 1.0, desc: '' };
    }
  };

  const getTimelineDetails = (speed: string) => {
    switch (speed) {
      case 'Balanced Development':
        return { costMult: 1.0, hourMult: 1.0, desc: 'Orderly progressive scheduling conforming to primary design timelines.' };
      case 'Accelerated Schedule':
        return { costMult: 1.22, hourMult: 0.9, desc: 'Expedited sequencing with overlapping trade coordination & overtime priority.' };
      case 'Staged Phasing':
        return { costMult: 1.08, hourMult: 1.15, desc: 'Constructed in discrete sequential stages to minimize local property disruptions.' };
      default:
        return { costMult: 1.0, hourMult: 1.0, desc: '' };
    }
  };

  const currentTier = getTierDetails(materialTier);
  const currentComplexity = getComplexityDetails(siteComplexity);
  const currentTimeline = getTimelineDetails(timelineSpeed);
  const { rate: baseRate, hours: baseHoursSqft } = getBaseSpecs(estService);

  const baseCostCalculated = sqFootage * baseRate * currentTier.mult * currentComplexity.mult * currentTimeline.costMult;
  const baseHoursCalculated = sqFootage * baseHoursSqft * currentTier.mult * currentComplexity.mult * currentTimeline.hourMult;

  const lowCost = Math.round((baseCostCalculated * 0.92) / 100) * 100;
  const highCost = Math.round((baseCostCalculated * 1.15) / 100) * 100;

  const lowHours = Math.round(baseHoursCalculated * 0.9);
  const highHours = Math.round(baseHoursCalculated * 1.22);

  // Calculate the Estimated Project Scale Indicator metrics
  const scaleScore = baseCostCalculated;
  let projectScaleLabel = 'Micro-Repair';
  let projectScalePercent = 15;
  let projectScaleColor = 'bg-emerald-500';
  let projectScaleTextClass = 'text-emerald-400';
  let projectScaleDescription = 'Faceted repairs, custom trim-outs, or localized surface updates.';
  
  if (scaleScore >= 250000) {
    projectScaleLabel = 'Monumental Estate / Commercial';
    projectScalePercent = 100;
    projectScaleColor = 'bg-[#e5c158]';
    projectScaleTextClass = 'text-[#e5c158]';
    projectScaleDescription = 'Heavy full-site architectural overhauls, high-spec historical framing & multiple custom structures.';
  } else if (scaleScore >= 100000) {
    projectScaleLabel = 'High-Spec Luxury Build';
    projectScalePercent = 75;
    projectScaleColor = 'bg-brand-goldlight';
    projectScaleTextClass = 'text-brand-goldlight';
    projectScaleDescription = 'Complete kitchen/bath transformations, multi-tier premium outdoor decks & master millwork integrations.';
  } else if (scaleScore >= 45000) {
    projectScaleLabel = 'Deluxe Executive Custom';
    projectScalePercent = 50;
    projectScaleColor = 'bg-brand-gold';
    projectScaleTextClass = 'text-brand-gold';
    projectScaleDescription = 'Complex layouts, extensive carpentry expansions or customized room redesigns using premium materials.';
  } else if (scaleScore >= 15000) {
    projectScaleLabel = 'Standard Residential / Custom';
    projectScalePercent = 30;
    projectScaleColor = 'bg-brand-metal';
    projectScaleTextClass = 'text-brand-metal';
    projectScaleDescription = 'Standard residential decks, localized trim or flooring renovations with regular compliance.';
  }

  let calculatedTimeline = '1 - 2 Weeks';
  if (highHours > 500) {
    calculatedTimeline = '10 - 14 Weeks (Phase Staged)';
  } else if (highHours > 250) {
    calculatedTimeline = '6 - 9 Weeks';
  } else if (highHours > 100) {
    calculatedTimeline = '3 - 5 Weeks';
  } else if (highHours > 40) {
    calculatedTimeline = '2 - 3 Weeks';
  }

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const mapCostToBudgetRange = (cost: number): string => {
    if (cost < 10000) return 'Under $10,000';
    if (cost < 25000) return '$10,000 - $25,000';
    if (cost < 50000) return '$25,000 - $50,000';
    if (cost < 100000) return '$50,000 - $100,000';
    if (cost < 250000) return '$100,000 - $250,000';
    return '$250,000+';
  };

  const getMilestones = (service: string) => {
    switch (service) {
      case 'Decks & Outdoor Living':
        return [
          { phase: 'Phase 1', task: 'Excavation & concrete pier installation' },
          { phase: 'Phase 2', task: 'Pressure timber joist framing & ledger wrap' },
          { phase: 'Phase 3', task: 'Premium Azek composite deck laying' },
          { phase: 'Phase 4', task: 'Double board border & glass baluster setting' }
        ];
      case 'Premium Flooring':
        return [
          { phase: 'Phase 1', task: 'Premium subfloor leveling & wood moisture seals' },
          { phase: 'Phase 2', task: 'Laser alignment & chevron border framing' },
          { phase: 'Phase 3', task: 'Plank joint layout & hand nailing adjustments' },
          { phase: 'Phase 4', task: 'Dustless sanding & multiple clinical eco-seal coats' }
        ];
      case 'High-End Remodeling':
      case 'Structural Framing':
        return [
          { phase: 'Phase 1', task: 'Temporary beam headers & wall surgery' },
          { phase: 'Phase 2', task: 'Engineered LVL beams & steel post setting' },
          { phase: 'Phase 3', task: 'Casework integration & local structural permit audits' },
          { phase: 'Phase 4', task: 'Pristine plaster finishing & panel installation' }
        ];
      default:
        return [
          { phase: 'Phase 1', task: 'Laser mapping elevations & plan validation' },
          { phase: 'Phase 2', task: 'Dust barrier wall staging & secure logistics setup' },
          { phase: 'Phase 3', task: 'Substructure prep & master artisan placement' },
          { phase: 'Phase 4', task: '100% Quality Audit handover & cleanup walkthrough' }
        ];
    }
  };

  // Sync calculations directly to proposal form inputs
  const applyEstimateToForm = () => {
    const formattedCostRange = `${formatCurrency(lowCost)} - ${formatCurrency(highCost)}`;
    const costAvg = (lowCost + highCost) / 2;
    const syncedBudgetRange = mapCostToBudgetRange(costAvg);

    setFormData((prev) => {
      const generatedSpec = `[AUTO-ESTIMATED SCOPE PARAMETERS]
• Category: ${estService}
• Site Scale: Approx. ${sqFootage} sq. ft.
• Specification Quality: ${materialTier === 'Standard' ? 'Selected Contractor Standard' : materialTier === 'Premium' ? 'Ultra-Premium Architectural Refit' : 'Elite Bespoke Heirloom Craft'}
• Site Complexity Conditions: ${siteComplexity}
• Operational Priority Velocity: ${timelineSpeed}
• Anticipated Commit: ${lowHours}-${highHours} Direct Master Artisan Hours
• Expected Construction Duration: ${calculatedTimeline}
• Projected Scale Classification: ${projectScaleLabel}
• Initial Invest Bracket Target: ${formattedCostRange}
---------------------------------
[ADDITIONAL RESIDENTIAL SPECIFICATIONS & CUSTOM WISHES]:
${prev.projectDescription.includes('[AUTO-ESTIMATED SCOPE') 
  ? prev.projectDescription.substring(prev.projectDescription.indexOf('\n[ADDITIONAL') + 1) 
  : prev.projectDescription}`;

      return {
        ...prev,
        projectType: estService,
        estimatedBudget: syncedBudgetRange,
        projectDescription: generatedSpec
      };
    });

    setEstimateApplied(true);
    setTimeout(() => {
      setEstimateApplied(false);
    }, 2000);

    // Scroll to the instruction list inside the form to help the user complete their request
    const descriptionElement = document.getElementById('projectDescription');
    if (descriptionElement) {
      descriptionElement.focus();
      descriptionElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="proposal" className="py-24 bg-brand-charcoal text-brand-ice relative overflow-hidden border-t border-brand-gold/15">
      {/* Dark blueprint grid backdrop */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      {/* Luxury gold glow spot */}
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-gold/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-4 bg-brand-gold inline-block rounded-xs" />
            <span className="text-xs font-heading font-black text-brand-gold tracking-widest uppercase">
              Interactive Project Designer
            </span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-brand-ice uppercase tracking-tight leading-none">
            Budget & Scope <span className="gold-text-gradient">Estimator Tool</span>
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-5" />
          <p className="font-sans text-brand-metal text-sm sm:text-base leading-relaxed font-light">
            Model your project parameters in real-time below. Calculate required artisan hours, phase timelines, and approximate investment ranges instantly, then syndicate your design brief directly into the RFP submittal panel.
          </p>
        </div>

        {/* Dynamic Workspace Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: The Glassmorphic Estimator Interface */}
          <div className="lg:col-span-5 space-y-6">
            <div className="vision-glass p-6 sm:p-8 rounded-xl relative overflow-hidden">
              {/* Subtle tech border header */}
              <div className="border-b border-brand-gold/20 pb-4 mb-6 flex justify-between items-center">
                <div className="flex items-center gap-2 text-brand-gold">
                  <Calculator className="w-4 h-4" />
                  <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                    ESTIMATION MODEL WORKSHOP v2.4
                  </span>
                </div>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
              </div>

              {/* Service Type Selection */}
              <div className="space-y-5">
                <div className="flex flex-col">
                  <label htmlFor="estService" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-brand-gold/60" />
                      <span>{t('Service Alignment')}</span>
                    </span>
                    <span className="text-brand-metal/60 font-light lowercase">click to change</span>
                  </label>
                  <div className="relative group">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                      <Calculator className="w-4 h-4" />
                    </span>
                    <select
                      id="estService"
                      value={estService}
                      onChange={(e) => setEstService(e.target.value)}
                      className="premium-input w-full pl-10 pr-4 py-3 rounded text-xs text-brand-ice bg-[#0f1115] border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none cursor-pointer"
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-[#0f1115] text-brand-ice">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Square Footage Range Slider */}
                <div className="flex flex-col">
                  <div className="flex justify-between items-center mb-1.5">
                    <label htmlFor="sqFootage" className="text-[10px] font-mono text-brand-gold uppercase font-bold flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-brand-gold/60" />
                      <span>{t('Project Area Scale')}</span>
                    </label>
                    <span className="text-sm font-heading font-black text-brand-ice tracking-wide bg-brand-charcoal/80 border border-brand-gold/30 px-2 py-0.5 rounded flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{sqFootage} SQ. FT.</span>
                    </span>
                  </div>
                  <input
                    id="sqFootage"
                    type="range"
                    min="50"
                    max="2000"
                    step="25"
                    value={sqFootage}
                    onChange={(e) => setSqFootage(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-brand-charcoal rounded-lg appearance-none cursor-pointer accent-brand-gold"
                  />
                  <div className="flex justify-between text-[9px] text-brand-metal/50 font-mono mt-1">
                    <span>50 SQFT</span>
                    <span>1,000 SQFT</span>
                    <span>2,000 SQFT</span>
                  </div>
                </div>

                {/* Material Tier Segmented Buttons */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-2">
                    3. Craftsmanship & Material Grade
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Standard', 'Premium', 'Heirloom'] as const).map((tier) => {
                      const active = materialTier === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setMaterialTier(tier)}
                          className={`py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                            active 
                              ? 'bg-brand-gold text-brand-charcoal border-brand-gold' 
                              : 'bg-brand-charcoal/60 text-brand-metal border-brand-metal/10 hover:border-brand-gold/30'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-brand-metal/70 mt-2 font-light leading-snug">
                    {currentTier.desc}
                  </p>
                </div>

                {/* Site Complexity Option Dropdown */}
                <div className="flex flex-col">
                  <label htmlFor="siteComplexity" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold/60" />
                      <span>{t('Site Complexity & Conditions')}</span>
                    </span>
                    <span className="text-brand-metal/60 font-light lowercase">click to customize</span>
                  </label>
                  <div className="relative group">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <select
                      id="siteComplexity"
                      value={siteComplexity}
                      onChange={(e) => setSiteComplexity(e.target.value as any)}
                      className="premium-input w-full pl-10 pr-4 py-3 rounded text-xs text-brand-ice bg-[#0f1115] border border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none cursor-pointer"
                    >
                      <option value="Standard Access" className="bg-[#0f1115] text-brand-ice">Standard Access</option>
                      <option value="Historic Restriction" className="bg-[#0f1115] text-brand-ice">Historic Restriction</option>
                      <option value="Coastal Overhaul" className="bg-[#0f1115] text-brand-ice">Coastal Overhaul</option>
                      <option value="Structural Alteration" className="bg-[#0f1115] text-brand-ice">Structural Alteration</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-brand-metal/70 mt-1.5 font-light leading-snug">
                    {currentComplexity.desc}
                  </p>
                </div>

                {/* Operational priority selection dropdown */}
                <div className="flex flex-col">
                  <label htmlFor="timelineSpeed" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-gold/60" />
                      <span>{t('Deployment Priority Window')}</span>
                    </span>
                    <span className="text-brand-metal/60 font-light lowercase">impacts layout sequencing</span>
                  </label>
                  <div className="relative group">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                      <Clock className="w-4 h-4" />
                    </span>
                    <select
                      id="timelineSpeed"
                      value={timelineSpeed}
                      onChange={(e) => setTimelineSpeed(e.target.value as any)}
                      className="premium-input w-full pl-10 pr-4 py-3 rounded text-xs text-brand-ice bg-[#0f1115] border border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none cursor-pointer"
                    >
                      <option value="Balanced Development" className="bg-[#0f1115] text-brand-ice">Balanced Development</option>
                      <option value="Accelerated Schedule" className="bg-[#0f1115] text-brand-ice">Accelerated Schedule</option>
                      <option value="Staged Phasing" className="bg-[#0f1115] text-brand-ice">Staged Phasing</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-brand-metal/70 mt-1.5 font-light leading-snug">
                    {currentTimeline.desc}
                  </p>
                </div>
              </div>

              {/* Dynamic Instant Projection Visualizer */}
              <div className="mt-8 bg-brand-charcoal/80 border border-brand-gold/25 p-5 rounded-lg space-y-4">
                <div className="border-b border-brand-gold/15 pb-3 space-y-2">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-brand-metal uppercase font-bold tracking-wider">PROJECT SCALE INDICATOR</span>
                    <span className={`font-black uppercase tracking-wider ${projectScaleTextClass}`}>
                      {projectScaleLabel}
                    </span>
                  </div>
                  
                  {/* Visually polished visionOS progress scale meter bar */}
                  <div className="h-1.5 bg-[#0a0c0f] rounded-full overflow-hidden relative shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${projectScalePercent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className={`h-full rounded-full ${projectScaleColor} opacity-90 shadow-[0_0_8px_rgba(201,164,92,0.4)]`}
                    />
                  </div>
                  <p className="text-[10px] text-brand-metal/70 font-light leading-relaxed">
                    {projectScaleDescription}
                  </p>
                </div>

                <span className="text-[9px] font-mono text-brand-metal uppercase tracking-widest block font-bold">
                  PROJECT SPECIFICATION REPORT
                </span>

                <div className="grid grid-cols-2 gap-4">
                  {/* Financial projections */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-brand-metal/60 block uppercase">
                      Est. Investment
                    </span>
                    <span className="font-heading font-black text-lg md:text-xl text-brand-goldlight block">
                      {formatCurrency(lowCost)} - {formatCurrency(highCost)}
                    </span>
                  </div>

                  {/* Required Master Hours */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-brand-metal/60 block uppercase">
                      Artisan Labor Hours
                    </span>
                    <span className="font-sans font-extrabold text-sm text-brand-ice flex items-center gap-1.5 mt-1">
                      <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      {lowHours} - {highHours} Hrs
                    </span>
                  </div>

                  {/* Expected Timeline duration */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-brand-metal/60 block uppercase">
                      Construction Span
                    </span>
                    <span className="font-sans font-extrabold text-xs text-brand-ice flex items-center gap-1.5 mt-1">
                      <Hammer className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      {calculatedTimeline}
                    </span>
                  </div>

                  {/* Feasibility target */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-brand-metal/60 block uppercase">
                      Contract Format
                    </span>
                    <span className="font-sans text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1.5 mt-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Fixed-Price Milestones
                    </span>
                  </div>
                </div>

                {/* Vertical roadmap visualizer */}
                <div className="border-t border-brand-gold/15 pt-3.5 space-y-2">
                  <span className="text-[8px] font-mono text-brand-metal/60 block uppercase">
                    Proposed Construction Sequence
                  </span>
                  <div className="space-y-2 mt-1 max-h-[140px] overflow-y-auto pr-1">
                    {getMilestones(estService).map((item, id) => (
                      <div key={id} className="flex gap-2 items-center">
                        <span className="text-[8px] font-mono text-brand-gold bg-brand-gold/10 px-1 py-0.5 rounded shrink-0">
                          {item.phase}
                        </span>
                        <span className="text-[10px] text-brand-metal truncate font-light">
                          {item.task}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button: Syndication */}
              <button
                type="button"
                onClick={applyEstimateToForm}
                className={`w-full mt-6 py-3.5 rounded-sm font-heading font-extrabold text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                  estimateApplied 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40' 
                    : 'vision-btn-gold'
                }`}
              >
                {estimateApplied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Estimate Synced to Form Below</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    <span>Import Specs to RFP Sheet Below</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: The Interactive Submission Form */}
          <div className="lg:col-span-7">
            <div className="vision-glass-gold p-6 sm:p-10 rounded-xl relative text-left shadow-2xl shadow-brand-gold/10">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="rfp-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Form header */}
                    <div className="border-b border-brand-gold/20 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <span className="text-[10px] text-brand-gold font-mono block uppercase">CONTRACT BID INTAKE</span>
                        <h3 className="font-title text-sm font-bold uppercase text-brand-ice">
                          Interactive Project Scope Sheet
                        </h3>
                      </div>
                      <span className="text-[9px] text-brand-metal font-mono uppercase bg-brand-charcoal px-2 py-1 rounded border border-brand-metal/10">
                        ESTIMATED REVIEW TIME: &lt;24 HOURS
                      </span>
                    </div>

                    {/* Main input slots */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Full Name */}
                      <div className="flex flex-col">
                        <label htmlFor="fullName" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Full Name *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <User className="w-4 h-4" />
                          </span>
                          <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. James Elliott"
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-brand-charcoal/70 border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col">
                        <label htmlFor="phone" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Phone Number *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <Phone className="w-4 h-4" />
                          </span>
                          <input
                            id="phone"
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. (978) 555-0195"
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-brand-charcoal/70 border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex flex-col">
                        <label htmlFor="email" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Email Address *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <Mail className="w-4 h-4" />
                          </span>
                          <input
                            id="email"
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g. james@elliott-estate.com"
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-brand-charcoal/70 border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none"
                          />
                        </div>
                      </div>

                      {/* Property Address */}
                      <div className="flex flex-col">
                        <label htmlFor="propertyAddress" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Property Site Address *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <MapPin className="w-4 h-4" />
                          </span>
                          <input
                            id="propertyAddress"
                            type="text"
                            name="propertyAddress"
                            required
                            value={formData.propertyAddress}
                            onChange={handleInputChange}
                            placeholder="e.g. 71 Conant St, Beverly MA 01915"
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-brand-charcoal/70 border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none"
                          />
                        </div>
                      </div>

                      {/* Project Type Dropdown */}
                      <div className="flex flex-col">
                        <label htmlFor="projectType" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <Hammer className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Project Classification *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <Hammer className="w-4 h-4" />
                          </span>
                          <select
                            id="projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleInputChange}
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-[#0f1115] border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none cursor-pointer"
                          >
                            {projectTypes.map((type) => (
                              <option key={type} value={type} className="bg-[#0f1115] text-brand-ice">
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Budget Classification Dropdown */}
                      <div className="flex flex-col">
                        <label htmlFor="estimatedBudget" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-brand-gold/60" />
                          <span>{t('Estimated Investment Budget *')}</span>
                        </label>
                        <div className="relative group">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                            <DollarSign className="w-4 h-4" />
                          </span>
                          <select
                            id="estimatedBudget"
                            name="estimatedBudget"
                            value={formData.estimatedBudget}
                            onChange={handleInputChange}
                            className="premium-input w-full pl-10 pr-4 py-3 rounded text-sm text-brand-ice bg-[#0f1115] border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none cursor-pointer"
                          >
                            {budgets.map((b) => (
                              <option key={b} value={b} className="bg-[#0f1115] text-brand-ice">
                                {b}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                    </div>

                    {/* Description slot */}
                    <div className="flex flex-col">
                      <label htmlFor="projectDescription" className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-1.5 flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-brand-gold/60" />
                          {t('Critical Project Scope Details *')}
                        </span>
                        {formData.projectDescription.includes('[AUTO-ESTIMATED SCOPE') && (
                          <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold animate-pulse">
                            <Check className="w-3 h-3" /> ESTIMATOR SPEC APPLIED
                          </span>
                        )}
                      </label>
                      <div className="relative group">
                        <span className="absolute left-3.5 top-3.5 text-brand-gold/40 group-focus-within:text-brand-goldlight transition-colors duration-200 pointer-events-none z-10">
                          <FileText className="w-4 h-4" />
                        </span>
                        <textarea
                          id="projectDescription"
                          name="projectDescription"
                          required
                          rows={10}
                          value={formData.projectDescription}
                          onChange={handleInputChange}
                          placeholder="Describe your design specifications, dimensions, specific material tastes or structural constraints (e.g. 15x20 custom deck with glass rails, structural framing for new double-door pantry, white oak chevron floor refit...)"
                          className="premium-input w-full pl-10 pr-4 py-3 rounded text-xs sm:text-sm text-brand-ice resize-none font-sans leading-relaxed bg-brand-charcoal/70 border-brand-gold/25 hover:border-brand-gold/50 focus:border-brand-goldlight focus:bg-[#07080a] focus:ring-2 focus:ring-brand-gold/30 focus:shadow-[0_0_18px_rgba(188,149,76,0.25)] transition-all duration-300 outline-none"
                        />
                      </div>
                    </div>

                    {/* Drag and Drop Upload */}
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-brand-gold uppercase font-bold mb-2">
                        Property Blueprints, Sketches, or Current Site Photos (Optional)
                      </span>
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-colors ${
                          dragActive
                            ? 'border-brand-gold bg-brand-gold/10'
                            : 'border-brand-metal/20 bg-brand-charcoal/30 hover:border-brand-gold/60'
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          onChange={handleFileSelect}
                          className="hidden"
                          accept="image/*,.pdf"
                        />
                        <Upload className="w-6 h-6 text-brand-gold mx-auto mb-2" />
                        <span className="text-xs text-brand-ice font-semibold block">
                          Drag & Drop files here, or <span className="text-brand-gold underline font-bold">Browse</span>
                        </span>
                        <span className="text-[10px] text-brand-metal block mt-1">
                          Supports PNG, JPG, PDF up to 15MB aggregate.
                        </span>
                      </div>

                      {/* File Previews */}
                      {files.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider block">
                            Files Stage Queue ({files.length})
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {files.map((file, fIdx) => (
                              <div key={fIdx} className="bg-brand-charcoal text-[11px] text-brand-ice border border-brand-gold/20 px-2 py-1.5 rounded flex items-center gap-2">
                                <span className="font-mono truncate max-w-[120px]">{file.name}</span>
                                <span className="text-brand-metal font-mono text-[9px]">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveFile(fIdx);
                                  }}
                                  className="text-red-400 hover:text-red-500 font-bold ml-1 cursor-pointer"
                                  aria-label="Remove file"
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Contact Choice nodes */}
                    <div className="border-t border-brand-gold/10 pt-5">
                      <span className="text-[10px] font-mono text-brand-gold uppercase font-bold block mb-3">
                        Preferred Consultation Contact Method
                      </span>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: 'phone', label: 'Phone Call', icon: Phone },
                          { id: 'email', label: 'Detailed Email', icon: Mail },
                          { id: 'any', label: 'Easiest Method', icon: MessageSquare }
                        ].map((m) => {
                          const Icon = m.icon;
                          const active = formData.preferredContact === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => handleContactMethodSelect(m.id as any)}
                              className={`flex items-center gap-2 justify-center p-3 rounded text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                                active
                                  ? 'bg-brand-gold text-brand-charcoal border-brand-gold font-bold shadow-lg shadow-brand-gold/20'
                                  : 'bg-brand-charcoal text-brand-metal border-brand-metal/10 hover:border-brand-gold/40'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" />
                              <span className="hidden sm:inline">{m.label}</span>
                              <span className="sm:hidden">{m.id}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* RFP Submission Button */}
                    <div className="pt-4 border-t border-brand-gold/20 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <span className="text-[10px] text-brand-metal/70 font-mono text-left max-w-sm leading-relaxed">
                        By submitting, you certify that you own or are authorized to carry improvement works on the specified property address.
                      </span>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="vision-btn-gold font-heading font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-sm shadow-xl active:scale-95 transition-all w-full sm:w-auto cursor-pointer flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? 'Transmitting Proposals...' : 'Submit Project Request'}
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  // Success Screen with pristine visual details
                  <motion.div
                    key="rfp-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 px-4 max-w-lg mx-auto flex flex-col items-center"
                  >
                    <div className="bg-brand-gold/10 border-2 border-brand-gold p-4 rounded-full text-brand-gold mb-6 animate-bounce">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>

                    <span className="text-xs font-mono text-brand-gold uppercase tracking-widest block font-bold mb-2">
                      TRANSMISSION COMPLETED SUCCESSFULLY
                    </span>
                    
                    <h3 className="font-title text-brand-ice text-2xl font-black uppercase tracking-tight mb-4">
                      Proposal Ingested
                    </h3>

                    <p className="font-sans text-brand-metal text-sm leading-relaxed font-light mb-8">
                      Thank you. Our partnership project optimization desk has received your request regarding the <strong className="text-brand-ice">{formData.projectType}</strong> project at <strong className="text-brand-ice">{formData.propertyAddress}</strong>. 
                    </p>

                    <div className="bg-brand-charcoal border border-brand-metal/10 p-4 rounded text-left w-full space-y-2 mb-8 text-xs font-mono">
                      <div className="flex justify-between border-b border-brand-metal/5 pb-1">
                        <span className="text-brand-metal">TICKET KEY:</span>
                        <span className="text-brand-gold font-bold">#REQ-{Math.floor(100000 + Math.random() * 900000)}</span>
                      </div>
                      <div className="flex justify-between border-b border-brand-metal/5 pb-1">
                        <span className="text-brand-metal">ASSIGNED DESK:</span>
                        <span className="text-brand-ice">Joint Board Coordinator</span>
                      </div>
                      <div className="flex justify-between flex-wrap gap-2">
                        <span className="text-brand-metal">EXPECTED CONTACT:</span>
                        <span className="text-emerald-400 font-bold">Within 1 Business Day</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          propertyAddress: '',
                          projectType: 'Decks & Outdoor Living',
                          estimatedBudget: '$25,000 - $50,000',
                          projectDescription: '',
                          preferredContact: 'any'
                        });
                        setFiles([]);
                        setIsSubmitted(false);
                      }}
                      className="px-6 py-3 border border-brand-metal/20 text-brand-ice text-xs uppercase tracking-widest hover:border-brand-gold hover:bg-brand-ice/5 transition-all font-heading font-bold"
                    >
                      Submit Another Scope
                    </button>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
