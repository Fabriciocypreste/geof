import { Service, Project, Testimonial, FaqItem } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'decks',
    title: 'Decks & Outdoor Living',
    description: 'Custom decks, premium repairs, modern upgrades, and structural outdoor living improvements built to endure.',
    iconName: 'Hammer',
    features: ['Custom Timber & Composite Decks', 'Structural Upgrades & Repairs', 'Premium Glass & Cable Railing', 'Outdoor Lounges & Patios']
  },
  {
    id: 'finish',
    title: 'Finish Work & Trim',
    description: 'Interior and exterior detailing with absolute geometric precision, upscale molding, and seamless finishes.',
    iconName: 'SquareDot',
    features: ['Crown Molding & Baseboards', 'Custom Wainscoting & Accent Walls', 'Door & Window casing', 'Premium Cabinetry Fitting']
  },
  {
    id: 'framing',
    title: 'Structural Framing',
    description: 'Heavy duty, laser-aligned framing engineered for residential additions and commercial developments.',
    iconName: 'Grid',
    features: ['Residential Wood Framing', 'Light Gauge Steel Framing', 'Structural Additions & Extensions', 'Engineered Truss Installation']
  },
  {
    id: 'floors',
    title: 'Premium Flooring',
    description: 'Bespoke floor installation, structural subfloor repairs, and high-quality refinishing services.',
    iconName: 'Layers',
    features: ['Luxury Engineered Hardwood', 'Custom Tile & Natural Stone', 'Refinishing & Luster Restoration', 'Subfloor Leveling & Weatherization']
  },
  {
    id: 'remodeling',
    title: 'High-End Remodeling',
    description: 'Full-scale luxury kitchen, bathroom, and master suite transformations that elevate lifestyle and property valuation.',
    iconName: 'Compass',
    features: ['Gourmet Kitchen Overhauls', 'Spa-like Master Bathrooms', 'Total Basement Conversions', 'Open-Concept Structural Remodels']
  },
  {
    id: 'contracting',
    title: 'General Contracting',
    description: 'A to Z construction management, permit compliance, sub-contractor supervision, and rigorous quality control.',
    iconName: 'Briefcase',
    features: ['Transparent Budget Alignment', 'Strict Timeline Management', 'Permitting & Engineering Coordination', 'Comprehensive Risk Mitigation']
  },
  {
    id: 'improvements',
    title: 'Property Improvements',
    description: 'Strategic structural and insulation upgrades engineered to maximize property equity and environmental resilience.',
    iconName: 'TrendingUp',
    features: ['High-Efficiency Insulation', 'Window & Door Thermal Replacement', 'Smart Home Structural Integration', 'Structural Reinforcements']
  },
  {
    id: 'structural-exterior',
    title: 'Structural & Exterior Work',
    description: 'Heavy-duty construction support, exterior weatherproofing envelopes, and durable facade improvements.',
    iconName: 'Shield',
    features: ['Premium Siding Installations', 'Roofing Envelope Integrity', 'Foundation Protection Systems', 'Load-Bearing Wall Modifications']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'The Conant Estate Deck & Gazebo',
    category: 'Decks',
    location: 'Beverly, MA',
    description: 'A multi-tiered high-grade composite deck with premium glass railing integration and integrated ambient LED landscaping illumination overlooking the garden.',
    client: 'James Elliott',
    date: 'May 2025',
    specs: [
      { label: 'Platform Size', value: '1,200 sq. ft.' },
      { label: 'Materials', value: 'Azek Mahogany + Steel' },
      { label: 'Warranty', value: '25-Year Structural' },
      { label: 'Injected Premium Value', value: '+14% Equity' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1595514534832-72365bb51dca?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj2',
    title: 'Salem Waterfront Frame Engineering',
    category: 'Framing',
    location: 'Salem, MA',
    description: 'Structural framing for a modern multi-family coastal residence, custom engineered with hurricane-tie reinforcement and steel beam framing spans.',
    client: 'Coastal Beacon Group',
    date: 'March 2025',
    specs: [
      { label: 'Framing System', value: 'Engineered Wood & Steel' },
      { label: 'Wind Load Rating', value: 'Up to 140 MPH' },
      { label: 'Footprint', value: '4,500 sq. ft.' },
      { label: 'Engineering Code', value: 'MA 9th Edition Compliant' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj3',
    title: 'Marblehead Elite Kitchen Transformation',
    category: 'Remodeling',
    location: 'Marblehead, MA',
    description: 'An open-concept kitchen overhaul featuring bespoke hand-milled walnut cabinetry, custom quartz countertops, and chef-grade appliance integration.',
    client: 'The Henderson Residence',
    date: 'December 2025',
    specs: [
      { label: 'Cabinetry Style', value: 'Craftsman Walnut Inset' },
      { label: 'Countertops', value: 'Calacatta Gold Quartz' },
      { label: 'Renovation Area', value: '480 sq. ft.' },
      { label: 'Completion Time', value: '6 Weeks' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj4',
    title: 'Andover Estate Custom Chevron Floors',
    category: 'Flooring',
    location: 'Andover, MA',
    description: 'Bespoke European White Oak floor installation in a majestic chevron matrix, with advanced acoustics insulation underlayment and satin UV curation.',
    client: 'Vance Capital Holdings',
    date: 'January 2026',
    specs: [
      { label: 'Timber Species', value: 'Select White Oak' },
      { label: 'Format Wood', value: '8-inch Chevron Planks' },
      { label: 'Insulation Index', value: 'IIC 62 (Sound Suppressed)' },
      { label: 'Finish', value: 'Satin Zero-VOC Poly' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj5',
    title: 'Historic Beverly Finish Refinement',
    category: 'Finish Work',
    location: 'Beverly, MA',
    description: 'Complete interior architectural trim package including custom triple-stack crown wood profile, floor-to-ceiling wainscoting paneling, and fireplace surrounds.',
    client: 'Conant St Historic Preservation',
    date: 'April 2025',
    specs: [
      { label: 'Trim Style', value: 'Late Federal Period Inspired' },
      { label: 'Wainscot Height', value: '52-inch Built-in Panel' },
      { label: 'Millwork', value: 'Dense Solid Poplar' },
      { label: 'Precision Rating', value: 'Laser Graded (0.5mm Tolerance)' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj6',
    title: 'Gloucester Shore Weatherproof Envelope',
    category: 'Exterior Work',
    location: 'Gloucester, MA',
    description: 'High-performance coastal envelope protection featuring premium HardiePlank fiber-cement cedar look siding and flashing optimization for storm defiance.',
    client: 'Patricia Miller',
    date: 'February 2026',
    specs: [
      { label: 'Cladding Material', value: 'Fibre Cement Plank' },
      { label: 'Underlayment', value: 'Tyvek CommercialWrap D' },
      { label: 'Fasteners', value: 'Hot-Dipped Stainless Steel' },
      { label: 'Salt Spray Rating', value: 'Corrosion Defiant A+' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    subtitle: 'Scope Alignment',
    description: 'We understand your goals, property needs, structural baseline, and long-term project vision.'
  },
  {
    step: '02',
    title: 'Site Review',
    subtitle: 'Engineering Assessment',
    description: 'We evaluate the space, load-bearing assets, structural foundation, and local code requirements.'
  },
  {
    step: '03',
    title: 'Proposal',
    subtitle: 'Transparent Feasibility',
    description: 'A completely clear scope breakdown, estimated timelines, detailed budget matching, and project roadmap.'
  },
  {
    step: '04',
    title: 'Preparation',
    subtitle: 'Pre-Construction Logistics',
    description: 'Securing quality materials, scheduling, staging crews, and synchronizing permit submittals.'
  },
  {
    step: '05',
    title: 'Construction',
    subtitle: 'Disciplined Execution',
    description: 'Skilled structural crews carry out execution with relentless rigor and active quality-control supervision.'
  },
  {
    step: '06',
    title: 'Final Walkthrough',
    subtitle: 'Exacting Handover',
    description: 'Rigorous inspection of final finishes, site cleaning, and secure handover of your refreshed property assets.'
  }
];

export const EXECUTIVE_CARDS = [
  {
    title: 'Project Planning',
    desc: 'Clear scope, absolute timeline benchmarks, and detailed budget alignment.',
    stat: '0% Budget Variance'
  },
  {
    title: 'Construction Execution',
    desc: 'Highly skilled crews, top-tier durable materials, and organized supervisor presence.',
    stat: 'Fully OSHA-Compliant'
  },
  {
    title: 'Premium Finishing',
    desc: 'Subtle high-end details that elevate the function, beauty, and premium equity of the asset.',
    stat: 'Millimeter Accuracy'
  },
  {
    title: 'Client Confidence',
    desc: 'Direct channels, professional milestone updates, and full licensing and insurance.',
    stat: '100% Licensed & Insured'
  }
];

export const WHY_CHOOSE_US_CARDS = [
  { title: 'Premium Craftsmanship', desc: 'No shortcuts. We use highest-standard materials and refined installation procedures.' },
  { title: 'Reliable Communication', desc: 'Direct, clear, professional client updates, active project portals, and transparent answers.' },
  { title: 'Organized Management', desc: 'Detailed schedules to guarantee on-time completion and rigorous checkpoint reporting.' },
  { title: 'Licensed & Insured', desc: 'Fully credentialed. General liability, workers compensation, and professional bonds.' },
  { title: 'Strong Attention to Detail', desc: 'Symmetrical trim, seamless miters, perfectly level subfloors, and clean paint overlaps.' },
  { title: 'Value-Focused Upgrades', desc: 'We align every dollar to ensure it optimizes the market equity of your residence.' },
  { title: 'Clean Job Sites', desc: 'Daily debris sweep, secure staging, and maximum respect for your living environments.' },
  { title: 'Professional Finish', desc: 'Our job is completed only when the final walkthrough checklist scores 100%.' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test1',
    author: 'James Elliott',
    role: 'Private Estate Owner',
    location: 'Beverly, MA',
    content: 'The 71 Conant St custom deck and outdoor expansion exceeded all my standards of luxury. G-Giant & Arqevon managed the timeline with precision, coordinating the structural steel supports and Azek composite materials cleanly. Absolute masterwork.',
    rating: 5,
    projectType: 'Multi-Tier Azek Composite Deck'
  },
  {
    id: 'test2',
    author: 'Eleanor Vance',
    role: 'Real Estate Developer',
    location: 'Andover, MA',
    content: 'We contracted this partnership for custom White Oak chevron flooring throughout the halls of our Andover project. Their millwork accuracy and dust-free sanding system was flawless. Highly structured communication was a breath of fresh air.',
    rating: 5,
    projectType: 'Bespoke Chevron Flooring'
  },
  {
    id: 'test3',
    author: 'Marcus Henderson',
    role: 'Residential Property Owner',
    location: 'Marblehead, MA',
    content: 'Our Marblehead kitchen transformation required removing two load-bearing walls and installing custom walnut cabinetry. This partnership calculated the structural spans perfectly and gave us a spectacular open-plan gourmet kitchen.',
    rating: 5,
    projectType: 'High-End Kitchen Remodel'
  },
  {
    id: 'test4',
    author: 'Patricia Miller',
    role: 'Coastal Estate Resident',
    location: 'Gloucester, MA',
    content: 'Working near the salt spray of Gloucester requires true weatherproofing expertise. The fiber-cement HardiePlank wrapping has held up perfectly. Precision flashing was installed without a single visual interruption. Truly premium work.',
    rating: 5,
    projectType: 'Structural Coastal Retrofit'
  },
  {
    id: 'test5',
    author: 'Robert Grayson',
    role: 'Managing Partner, Grayson & Co',
    location: 'Salem, MA',
    content: 'From permitting support through structural framing adjustments, they proved to be a fully qualified commercial contractor. They honored our tight schedules and kept budget deviations at exactly zero percent.',
    rating: 5,
    projectType: 'Historic Salem Timber Framing'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-licensing-1',
    category: 'Licensing & Credentials',
    question: 'Are G-Giant and Arqevon fully licensed for residential and commercial construction?',
    answer: 'Yes. Our integrated partnership holds all primary credentials required for high-risk, premium construction in Massachusetts. This includes the Construction Supervisor License (CSL) for structural work and Home Improvement Contractor (HIC) registration. All our team leaders and site foremen hold comprehensive OSHA certifications to ensure precise, hazard-free operations.'
  },
  {
    id: 'faq-insurance-2',
    category: 'Insurance & Coverage',
    question: 'What insurance protections do you carry for on-site operations?',
    answer: 'We secure client and community assets with an elite coverage package. This consists of a $2,000,000 General Liability policy, complete Workers\' Compensation coverage for all on-site personnel, and comprehensive builder\'s risk protection where applicable. Professional construction bonds are deployed for complex, large-scale structural endeavors.'
  },
  {
    id: 'faq-permitting-3',
    category: 'Contracting Process',
    question: 'Who manages the local building permits and architectural approvals?',
    answer: 'Our management team handles the entire regulatory roadmap. We generate and submit complete architectural submittals, orchestrate engineer-stamped structural drawings, and coordinate closely with local municipal building departments (e.g., in Beverly, Marblehead, Andover, or Gloucester). Construction begins only when a fully legal building permit has been secured and displayed.'
  },
  {
    id: 'faq-contracting-4',
    category: 'Contracting Process',
    question: 'How do you structure payments and manage project scope changes?',
    answer: 'All projects operate under clear, legally binding standard contracts outlining a fixed-price cost structure or detailed cost-plus formats. Payments are distributed across explicit milestone checkpoints (e.g., initial mobilize, structural frame, finishes, final checklist). Any client-requested expansion of scope is handled via transparent, formal written change orders to avoid price fluctuations.'
  },
  {
    id: 'faq-warranty-5',
    category: 'Warranty & Support',
    question: 'What warranties do you provide on completed structural work?',
    answer: 'Every structural project—including custom multi-tier decks, structural retrofits, and high-spec framing—is supported by a comprehensive 3-year craftsmanship warranty. Furthermore, we install premium materials (such as Azek composite decks or custom white oak milling) that feature their own extensive product-specific lifetime manufacturer warranties.'
  },
  {
    id: 'faq-timeline-6',
    category: 'Contracting Process',
    question: 'How do you verify timeline execution and minimize site delay?',
    answer: 'We construct dynamic project timelines with rigid structural critical path methodologies. Our digital scheduling engines lock in specific target dates for framing, inspections, and final finish work. Foremen provide structured status briefings, ensuring that multi-week timelines are executed with zero delays and that site staging operations remain organized.'
  }
];

