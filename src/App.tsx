/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Droplet, 
  ShieldCheck, 
  Layers, 
  MapPin, 
  Phone, 
  Calendar, 
  TrendingUp, 
  Award, 
  HardHat, 
  ExternalLink, 
  CheckCircle2, 
  Building2, 
  Wrench, 
  AlertCircle, 
  Briefcase, 
  DollarSign, 
  ArrowRight,
  Flame,
  Search,
  Check,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';

interface ClientProject {
  client: string;
  project: string;
  value: string;
  type: string;
  valueRaw: number; // in lakhs for sorting
}

interface ServiceDetail {
  id: string;
  name: string;
  icon: React.ReactNode;
  tagline: string;
  bgGradient: string;
  description: string;
  subtypes: {
    title: string;
    description: string;
    features: string[];
  }[];
  specSequence: string[];
}

interface LogoProps {
  className?: string;
  size?: number;
}

export function HydroTechLogo({ className = "w-12 h-12", size = 100 }: LogoProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} id="official-logo-wrapper">
      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-full transform transition-all duration-300 group-hover:scale-110"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="htc-rim-mask-unique">
            {/* Base white keep-all */}
            <rect x="0" y="0" width="200" height="200" fill="#ffffff" />
            {/* 4 Diagonal Slits to separate the characters (transparency cuts) */}
            {/* Slit 1: Top-Left (10 o'clock) */}
            <line x1="100" y1="100" x2="20" y2="20" stroke="#000000" strokeWidth="8" strokeLinecap="square" />
            {/* Slit 2: Top-Right (2 o'clock) */}
            <line x1="100" y1="100" x2="180" y2="20" stroke="#000000" strokeWidth="8" strokeLinecap="square" />
            {/* Slit 3: Bottom-Left (7 o'clock) */}
            <line x1="100" y1="100" x2="20" y2="180" stroke="#000000" strokeWidth="8" strokeLinecap="square" />
            {/* Slit 4: Bottom-Right (5 o'clock) */}
            <line x1="100" y1="100" x2="180" y2="180" stroke="#000000" strokeWidth="8" strokeLinecap="square" />
          </mask>
        </defs>

        {/* Outer Circular Rim with Slits Mask */}
        <circle 
          cx="100" 
          cy="100" 
          r="84" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="14" 
          mask="url(#htc-rim-mask-unique)" 
        />

        {/* --- LETTER H (Left Side) --- */}
        {/* Right straight vertical leg of H */}
        <rect x="54" y="44" width="14" height="112" rx="1" />
        {/* Horizontal crossbar of H */}
        <rect x="25" y="92" width="30" height="16" />
        {/* Arrow pointer pointing right towards center T */}
        <path d="M68,82 L86,100 L68,118 Z" />

        {/* --- LETTER T (Center) --- */}
        {/* Center straight vertical stem of T */}
        <rect x="93" y="16" width="14" height="168" />

        {/* --- LETTER C (Right Side) --- */}
        {/* Inner geometric chevron pointing left */}
        <path d="M140,52 L154,52 L128,100 L154,148 L140,148 L114,100 Z" />
      </svg>
    </div>
  );
}

export default function App() {
  // Navigation active anchors tracker
  const [activeTab, setActiveTab] = useState<'all' | 'terrace' | 'basement' | 'bathroom' | 'civil'>('all');
  
  // Client/Project Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [projectFilter, setFilterType] = useState<'all' | 'l&t' | 'high-value' | 'infrastructure'>('all');

  // Layer Explorer interactive index
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [explorerSystem, setExplorerSystem] = useState<'app_membrane' | 'wet_area'>('app_membrane');

  // Financial turnover dynamic highlight
  const [selectedYear, setSelectedYear] = useState<string>('2024-2025');

  // Phone list toggle
  const [showPhoneSelect, setShowPhoneSelect] = useState(false);

  // Core information extracted from official document
  const companyPhone1 = "9924098811";
  const companyPhone2 = "8000001235";
  const companyEmail = "amarhtc@gmail.com";
  const companyAddress = "D / 37, Shree Hari Tenament, Nr. Pratham Shrushti, Gorwa Road, Panchwati, Vadodara - 390016, Gujarat";
  const serviceArea = "PAN India";
  const gstNumber = "24BAJPS5521A1Z1";
  const panNumber = "BAJPS5521A";

  const clientsList = [
    "LARSEN & TOUBRO LIMITED CONSTRUCTION",
    "LARSEN & TOUBRO ENERGY-CARBON LITE SOLUTIONS",
    "LARSEN & TOUBRO ENERGY HYDROCARBON LIMITED",
    "NCC LIMITED.",
    "SOPAN O&M COMPANY PVT.LTD. (AHMEDABAD)",
    "SUN PHARMACEUTICAL INDUSTRIES LIMITED (MUMBAI)",
    "ADROIT STRUCTURAL ENGINEERS PVT.LTD. (VADODARA)",
    "S.K.B. BUILDERS INDIA LIMITED (DELHI)",
    "PRASHANT BUILDING TECH PRIVATE LIMITED (VADODARA)",
    "ATAL REALTECH LIMITED (NASHIK)",
    "SHYAMA ASSOCIATES (VADODARA)",
    "VISHVARAJ ENVIRONMENT LTD.(MUMBAI)",
    "SANDIP NANAVATI CONSTRUCTION LLP (GUJARAT)"
  ];

  const projectsExecuted: ClientProject[] = [
    { client: "LARSEN & TOUBRO LIMITED", project: "L&T (MMH) MALWA PROJECT –II", value: "96 Lakhs", type: "Heavy Industrial", valueRaw: 96 },
    { client: "SHYAMA ASSOCIATES", project: "MALWA PROJECT–II (L&T POWER IC Subcontract)", value: "1.27 Crores", type: "Power Plant", valueRaw: 127 },
    { client: "LARSEN & TOUBRO LIMITED", project: "L&T (MMH) PROJECT NTPC KHARGONE", value: "14 Lakhs", type: "Thermal Power", valueRaw: 14 },
    { client: "L&T ENERGY HYDROCARBON", project: "L&T ENERGY HYDROCARBON (HURL SINDRI)", value: "21 Lakhs", type: "Hydrocarbon / Gas", valueRaw: 21 },
    { client: "NCC LIMITED", project: "NCC LIMITED (HURL SINDRI)", value: "25 Lakhs", type: "Infrastructure", valueRaw: 25 },
    { client: "L&T ENERGY-CARBON LITE", project: "L&T ENERGY-CARBON LITE SOLUTIONS BUXAR", value: "4.00 Crores", type: "Energy & Power", valueRaw: 400 },
    { client: "LARSEN & TOUBRO LIMITED", project: "L&T LIMITED CONSTRUCTION IOCL BEGUSARAI", value: "89 Lakhs", type: "Refinery / Industrial", valueRaw: 89 },
    { client: "LARSEN & TOUBRO LIMITED", project: "L&T LIMITED CONSTRUCTION TALCHAR FERTILIZER", value: "70 Lakhs", type: "Chemical / Fertilizer", valueRaw: 70 }
  ];

  const turnoverHistory = [
    { year: "2021-2022", amount: "93,42,196.00", label: "₹93.42 Lakhs", heightPct: 27 },
    { year: "2022-2023", amount: "84,88,679.00", label: "₹84.88 Lakhs", heightPct: 24 },
    { year: "2023-2024", amount: "1,92,72,091.00", label: "₹1.92 Crores", heightPct: 55 },
    { year: "2024-2025", amount: "3,50,00,000.00", label: "₹3.50 Crores", heightPct: 100 }
  ];

  // Waterproofing system layers explorer
  const appMembraneLayers = [
    { title: "Concrete Substrate Base", description: "The underlying structural concrete slab. Must be thoroughly cleaned, structurally sound, and cured properly with gradient slopes to prevent water ponding." },
    { title: "Bituminous Penetrative Primer", description: "An adhesive liquid primer layer applied directly over the prepared concrete. It seals concrete pores and ensures a high-strength chemical bond with the thermal membrane." },
    { title: "Atactic Polypropylene (APP) Membrane", description: "A high-performance plastomeric waterproofing membrane reinforced with non-woven polyester, applied meticulously via torch-on fusion to form an impenetrable layer." },
    { title: "Protection Board / Screed Layer", description: "A physical protection layer (cementitious screed or protection board) that guards the engineered waterproofing membrane from mechanical damage and ultraviolet exposure." }
  ];

  const wetAreaLayers = [
    { title: "Prepared Structural Bed", description: "The concrete floor slab, thoroughly grinded and hollow blocks treated with high-strength non-shrink pressure grouting." },
    { title: "Liquid Elastomeric Sealant (Under-Tile)", description: "High-flexibility, multi-coat polymer liquid applied membrane. Forms a seamless elastomeric shield that accommodates building micro-movements." },
    { title: "SmartTape Wall-to-Floor Reinforcement", description: "Specialized flexible structural joint bands embedded along all right-angle wall corners and pipe penetration cuffs to prevent stress rupture." },
    { title: "Chemical Tile Adhesive & Epoxy Grout", description: "Waterproof polymer-modified tile laying bed followed by high-chemical resistant epoxy tile grout detailing for ultimate visual and functional longevity." }
  ];

  const servicesDetails: ServiceDetail[] = [
    {
      id: "terrace",
      name: "Terrace Waterproofing",
      icon: <Layers className="w-6 h-6 text-sky-600" id="icon-terrace" />,
      tagline: "Heavy-duty structural protection against continuous exposure, water ponding, and thermal stress.",
      bgGradient: "from-sky-50 to-blue-50/20",
      description: "Terraces face intense climate variations, UV radiation, and heavy rainfall. We deploy premium materials engineered to last and resist water logging completely.",
      subtypes: [
        { 
          title: "APP Membrane Application", 
          description: "Premium torch-on bituminous membranes with non-woven polyester reinforcement.", 
          features: ["Excellent high-temperature resistance", "Perfect thickness control (3mm / 4mm)", "Exceptional tensile strength & elasticity"]
        },
        { 
          title: "Liquid Membrane Systems", 
          description: "High-solids elastomeric liquid-applied waterproofing polyurethane composites.", 
          features: ["Creates a 100% seamless flexible skin", "Easy application over intricate layouts", "Superb dynamic crack bridging capacity"]
        },
        { 
          title: "Spray Applied Coatings", 
          description: "Rapid curing, high durability specialized polyurea or customized acrylic polymer sprays.", 
          features: ["Ultra-fast turnaround time", "Robust protection with zero joints", "Ideal for massive industrial warehouse decks"]
        }
      ],
      specSequence: [
        "High-pressure mechanical grinding of concrete terrace substrate to open pores.",
        "Deep cracks treatment with professional high-polymer flexible structural sealants.",
        "Application of multi-coat technical waterproofing system (APP or Liquid Elastomeric).",
        "Strict 48-hour continuous water flood testing to certify absolute integrity.",
        "Casting of protective concrete screed with standard structural gradients."
      ]
    },
    {
      id: "basement",
      name: "Basement Waterproofing",
      icon: <Droplet className="w-6 h-6 text-cyan-600" id="icon-basement" />,
      tagline: "Subterranean hydrostatic pressure management for retaining walls and foundation slabs.",
      bgGradient: "from-cyan-50 to-emerald-50/20",
      description: "Sub-grade structures bear severe hydrostatic water pressure from high underground tables. Our solutions withstand constant contact and chemical exposure.",
      subtypes: [
        { 
          title: "Coal Tar Epoxy Coatings", 
          description: "Ultra-heavy-duty high-build coal tar epoxy chemical defense shields.", 
          features: ["Incredible water resistance", "Impenetrable by soil bacteria & salts", "Excellent chemical-subsoil barrier properties"]
        },
        { 
          title: "Pressure Injection Grouting", 
          description: "High strength polyurethane / cementitious grout pumped directly into honeycombs.", 
          features: ["Seals micro-cavities deep inside concrete", "Stops active structural leakages instantly", "Restores full load-carrying integrity"]
        },
        { 
          title: "High-reflectivity White Liquid Membranes", 
          description: "Smart solar-reflective elastomeric polymer coatings for exposed retaining segments.", 
          features: ["Reduces thermal stresses on sub-walls", "Superb elongation properties up to 400%", "Completely waterproof & dirt repellent"]
        }
      ],
      specSequence: [
        "Identification of active capillary leaks, honeycombs, and cold joints.",
        "Installation of pressure nozzles and dynamic injection of premium water-reactive PU foam.",
        "Application of negative/positive side technical waterproofing barrier coat.",
        "Fibre-mesh reinforced transition coating over construction joints for extreme safety."
      ]
    },
    {
      id: "bathroom",
      name: "Bathroom & Wet Areas",
      icon: <Wrench className="w-6 h-6 text-indigo-600" id="icon-bathroom" />,
      tagline: "Precision inner wet-zone sealing targeting joint interfaces and plumbing shafts.",
      bgGradient: "from-indigo-50 to-violet-50/20",
      description: "Internal bathrooms suffer frequent tile joint erosion and vibration near plumbing conduits. We carry out precision internal line sealing before tile placement.",
      subtypes: [
        { 
          title: "Under-Tile Seamless Membrane", 
          description: "Cementitious/Acrylic rich polymer modified flexible dynamic waterproof coat.", 
          features: ["High bonding compatibility with tile adhesives", "Non-toxic & solvent-free compound", "Excellent dynamic water vapor barrier"]
        },
        { 
          title: "Targeted Conduit Sealing", 
          description: "Specialized swelling organic collar gaskets and epoxy structural grouts around pipe inserts.", 
          features: ["Halts critical bypass leaks at drain inlets", "Flexible buffer to counter pipe vibrations", "Long-term mold & fungus deterrence"]
        }
      ],
      specSequence: [
        "Chipping down wall-floor corners and plumbing entries to concrete level.",
        "Applying organic non-shrink technical mortar to form smooth radius coves (gola).",
        "Layering flexible heavy-polymer elastomeric system over floors and extending up walls.",
        "Meticulous pressure testing around sanitary hubs to guarantee continuous leak blockage."
      ]
    },
    {
      id: "civil",
      name: "General Civil & Building",
      icon: <Building2 className="w-6 h-6 text-slate-600" id="icon-civil" />,
      tagline: "Comprehensive turn-key civil contracting and structural reinforcement works.",
      bgGradient: "from-slate-50 to-zinc-50/20",
      description: "Leveraging our founding heritage (established since 2017) to provide outstanding residential and commercial building construction, repair, and engineering solutions.",
      subtypes: [
        { 
          title: "Residential Structures", 
          description: "From custom designer premium bungalows to large high-rise residential apartment complexes.", 
          features: ["Meticulous project scheduling", "Uncompromising quality of materials used", "Premium visual finishes & structures"]
        },
        { 
          title: "Commercial Complexes", 
          description: "Sleek modern business hubs, corporate office blocks, and retail plazas built with robust durability.", 
          features: ["Pre-engineered structural efficiency", "Incorporating advanced thermal & water shields", "Compliance with Indian National Building Codes"]
        },
        { 
          title: "Industrial & Plant Upgrades", 
          description: "Concrete repairs, structural jackets, industrial foundations, and specialized floorings.", 
          features: ["High chemicals/abrasion resistance", "Minimal project downtime schedules", "Engineered to tolerate severe load demands"]
        }
      ],
      specSequence: [
        "Incepting complete architectural blueprints, loading analyses, and statutory compliances.",
        "Deep structural foundations, casting of dense reinforced concrete frames.",
        "Advanced concrete chemical treatment integration within masonry constructs.",
        "Final technical handover with full warranty document certifications."
      ]
    }
  ];

  // Helper WhatsApp text builder
  const getWhatsAppLink = (text: string) => {
    return `https://wa.me/91${companyPhone1}?text=${encodeURIComponent(text)}`;
  };

  // Filter projects helper
  const filteredProjects = projectsExecuted.filter(p => {
    const matchesSearch = p.client.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.project.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.value.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (projectFilter === 'l&t') {
      return p.client.toLowerCase().includes('larsen') || p.client.toLowerCase().includes('l&t');
    }
    if (projectFilter === 'high-value') {
      return p.valueRaw >= 50; // 50 Lakhs or above
    }
    if (projectFilter === 'infrastructure') {
      return p.type.toLowerCase().includes('infrastructure') || 
             p.type.toLowerCase().includes('power') || 
             p.type.toLowerCase().includes('refinery');
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-sky-500 selection:text-white" id="main-container">
      
      {/* TOP META-HEADER */}
      <div className="bg-slate-900 text-slate-300 py-2.5 px-4 sm:px-6 lg:px-8 text-xs border-b border-slate-800" id="meta-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-1">
            <span className="flex items-center gap-1.5 font-medium text-slate-200">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ESTABLISHED IN 2017
            </span>
            <span>GSTIN: <strong className="text-sky-400 font-mono">{gstNumber}</strong></span>
            <span>PAN: <strong className="text-sky-400 font-mono">{panNumber}</strong></span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-sky-400" /> Active Area: <strong className="text-white">{serviceArea}</strong></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline text-slate-400 font-medium">Have a project? Reach us directly:</span>
            <div className="flex items-center gap-3">
              <a href={`tel:${companyPhone1}`} className="hover:text-white transition-colors flex items-center gap-1 font-mono hover:underline">
                <Phone className="w-3 h-3 text-sky-400" /> +91 {companyPhone1}
              </a>
              <span className="text-slate-700">|</span>
              <a href={`tel:${companyPhone2}`} className="hover:text-white transition-colors flex items-center gap-1 font-mono hover:underline">
                +91 {companyPhone2}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY MAIN HEADER & NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          {/* Logo Brand Block */}
          <a href="#hero" className="flex items-center gap-4 group transition-transform duration-150 active:scale-95" id="brand-logo">
            <HydroTechLogo className="w-12 h-12 text-slate-900 group-hover:text-sky-600 transition-colors" />
            
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-sky-700 transition-colors">
                  HYDRO TECH CIVIL
                </span>
              </div>
              <p className="text-[10px] sm:text-xs font-semibold tracking-wider text-slate-500 uppercase">
                ONE STOP BUILDING SOLUTIONS • ALL TYPE OF WATERPROOFING
              </p>
            </div>
          </a>

          {/* Nav Actions / Quick dials */}
          <nav className="hidden xl:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-sky-600 transition-colors">Our Specializations</a>
            <a href="#dynamic-explorer" className="hover:text-sky-600 transition-colors">Technical Systems</a>
            <a href="#turnover" className="hover:text-sky-600 transition-colors">Turnover & Growth</a>
            <a href="#projects" className="hover:text-sky-600 transition-colors">Project Portfolio</a>
            <a href="#why-choose-us" className="hover:text-sky-600 transition-colors">Quality Standards</a>
            <a href="#contact" className="hover:text-sky-600 transition-colors">Location & Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Quick-Dial Trigger (Combines both phones to prevent confusion) */}
            <div className="relative">
              <button 
                onClick={() => setShowPhoneSelect(!showPhoneSelect)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border border-slate-200"
                id="btn-header-call"
              >
                <Phone className="w-4 h-4 text-slate-600" />
                <span className="hidden sm:inline">Call Representative</span>
                <span className="inline-block border-l border-slate-300 pl-1.5 text-sky-600">▾</span>
              </button>

              {showPhoneSelect && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150" id="phone-dropdown">
                  <p className="text-xs font-bold text-slate-500 mb-2 px-1 uppercase tracking-wider">Select Contact Number</p>
                  <div className="flex flex-col gap-1">
                    <a 
                      href={`tel:${companyPhone1}`} 
                      className="flex items-center justify-between p-2.5 rounded-lg hover:bg-sky-50 text-slate-800 hover:text-sky-950 font-mono text-sm font-semibold transition-colors"
                      onClick={() => setShowPhoneSelect(false)}
                    >
                      <span>+91 {companyPhone1}</span>
                      <span className="text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded font-sans">Primary</span>
                    </a>
                    <a 
                      href={`tel:${companyPhone2}`} 
                      className="flex items-center justify-between p-2.5 rounded-lg hover:bg-emerald-50 text-slate-800 hover:text-emerald-950 font-mono text-sm font-semibold transition-colors"
                      onClick={() => setShowPhoneSelect(false)}
                    >
                      <span>+91 {companyPhone2}</span>
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-sans">Alternative</span>
                    </a>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 text-center">Available 24/7 for emergency leaks & inquiries</p>
                </div>
              )}
            </div>

            {/* Direct Instant WhatsApp Header button */}
            <a 
              href={getWhatsAppLink("Hello Hydro Tech Civil, I am contacting you from your website. I want to inquire about a waterproofing project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 shadow-md shadow-emerald-100 transition-all cursor-pointer"
              id="btn-header-whatsapp"
            >
              {/* WhatsApp custom inline vector */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M2.001 22l1.352-4.938c-1.112-1.926-1.698-4.123-1.698-6.386C1.655 3.565 8.12 1 12.013 1c3.892 0 7.545 1.517 10.288 4.269 2.742 2.75 4.254 6.41 4.249 10.297-.01 7.747-6.438 14.15-14.185 14.15a14.07 14.07 0 0 1-6.732-1.719L2.001 22zm5.405-3.003l.322.191a11.666 11.666 0 0 0 6.012 1.674c6.438 0 11.681-5.23 11.689-11.658.004-3.111-1.201-6.04-3.399-8.243C20.218 3.395 17.294 2.186 14.19 2.186a11.697 11.697 0 0 0-11.68 11.682c0 2.155.56 4.258 1.624 6.109l.21.365-.826 3.017 3.088-.813zM16.48 13.06c-.234-.117-1.385-.683-1.6-.761-.215-.078-.372-.117-.528.117-.156.234-.606.761-.743.918-.137.157-.274.176-.508.059-.234-.117-.989-.364-1.884-1.162-.696-.621-1.167-1.388-1.303-1.622-.137-.234-.015-.361.103-.478.106-.106.234-.274.351-.41.117-.137.157-.234.234-.391.078-.156.039-.293-.02-.41-.058-.117-.528-1.27-.723-1.74-.19-.457-.38-.395-.528-.403a3.52 3.52 0 0 0-.38-.007c-.131 0-.343.049-.523.244-.18.196-.684.669-.684 1.63 0 .962.7 1.888.798 2.018.098.13 1.378 2.106 3.34 2.953.467.201.83.322 1.113.412.469.149.896.128 1.233.078.375-.056 1.385-.566 1.58-1.113.196-.547.196-1.016.137-1.113-.058-.098-.215-.156-.449-.273z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-36" id="hero">
        
        {/* Abstract decorative grid & lighting */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-900/45 via-slate-950 to-slate-950" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse duration-[6000ms]" />

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center" id="hero-layout">
            
            {/* Direct Copy Info Block */}
            <div className="lg:col-span-8 space-y-6 sm:space-y-8" id="hero-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-950/80 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm shadow-inner">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Waterproofing & Specialty Coating Experts</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                One-Stop Building Solutions
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">
                  That Weather Every Storm
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
                Hydro Tech Civil is a premier heavy-duty, professional waterproofing and protective coating agency based in Vadodara, offering certified residential, commercial, and industrial subsoil & roof barriers <strong className="text-sky-400 font-semibold">PAN India</strong> since 2017.
              </p>

              {/* Direct Link Options Section (No forms, as requested) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a 
                  href={`tel:${companyPhone1}`}
                  className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-8 py-4 rounded-xl text-md font-bold tracking-wide flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-lg shadow-sky-500/15 cursor-pointer"
                  id="hero-call-primary"
                >
                  <Phone className="w-5 h-5 text-slate-950 fill-current" />
                  Call Owner Directly
                </a>
                
                <a 
                  href={getWhatsAppLink("Hello, I am interested in Hydro Tech Civil waterproofing services. Please share price estimates/consultation.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl text-md font-bold tracking-wide flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-lg shadow-emerald-500/15 cursor-pointer"
                  id="hero-whatsapp-direct"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.012 1c-5.562 0-10.1 4.538-10.1 10.1 0 1.944.549 3.764 1.503 5.322l-1.415 5.178 5.308-1.392a10.05 10.05 0 0 0 4.704 1.192c5.563 0 10.1-4.538 10.1-10.1S17.575 1 12.012 1zm-.008 1.831c4.567 0 8.28 3.714 8.28 8.28-.002 4.566-3.717 8.281-8.283 8.281a8.212 8.212 0 0 1-4.226-1.163l-.303-.18-3.14.823.837-3.063-.198-.316a8.23 8.23 0 0 1-1.246-4.382c0-4.567 3.711-8.28 8.279-8.28zm3.568 5.641c-.161-.082-.954-.471-1.101-.525-.147-.054-.255-.082-.363.082-.108.162-.416.525-.51 6.33-.094.108-.188.121-.349.041-.161-.082-.68-.251-1.295-.8-.479-.427-.803-.954-.897-1.116-.094-.162-.01-.25.072-.33l.241-.282.161-.27.108-.18a.4.4 0 0 0-.02-.351c-.027-.054-.255-.615-.35-.845-.092-.224-.184-.194-.255-.198-.065-.003-.14-.005-.215-.005-.075 0-.197.028-.301.141-.104.113-.397.388-.397.947a1.9 1.9 0 0 0 .397 1.002c.081.108 1.258 1.919 3.048 2.69.426.184.758.293 1.017.375.43.136.821.117 1.13.072.344-.051 1.1-.472 1.254-.925.154-.454.154-.843.108-.925-.046-.081-.176-.13-.337-.212z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Verified Badge Items */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-slate-900/60 text-slate-400 text-sm">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Professional Grade Only</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Fully Insured Team</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Leak Mitigation Warranty</span>
              </div>
            </div>

            {/* Quick Pitch Board & Stats */}
            <div className="lg:col-span-4" id="hero-right">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative">
                {/* Visual Water Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl" />
                
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-400" />
                  Hydro Tech Legacy
                </h3>

                <div className="space-y-6">
                  
                  <div className="flex gap-4 items-start pb-4 border-b border-slate-800">
                    <div className="p-2.5 bg-slate-800 rounded-lg text-sky-400 shrink-0 font-mono text-sm">2017</div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Founded History</h4>
                      <p className="text-xs text-slate-400">8+ Years of specialized contracting for premium projects</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start pb-4 border-b border-slate-800">
                    <div className="p-2.5 bg-slate-800 rounded-lg text-sky-400 shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Major Clients</h4>
                      <p className="text-xs text-slate-400">Trusted repeatedly by L&T Construction, Sun Pharma, and NCC</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 bg-slate-800 rounded-lg text-sky-400 shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Massive Scale</h4>
                      <p className="text-xs text-slate-400">₹3.50 Crore Annual turnover proof of solid operations & capacity</p>
                    </div>
                  </div>

                </div>

                <div className="mt-8 pt-4 border-t border-slate-800 text-center bg-slate-950/60 p-3 rounded-xl">
                  <span className="text-[11px] uppercase tracking-widest text-sky-400 font-extrabold block mb-0.5">Contact Line Details</span>
                  <p className="text-md font-bold font-mono text-white">+91 9924098811</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US & CORE VALUES */}
      <section className="py-16 sm:py-24 bg-white" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-sky-600 tracking-widest uppercase mb-2">Engineered Cleanliness & Integrity</h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Why Corporate Giants Trust Hydro Tech Civil
            </p>
            <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 mb-6">
                <HardHat className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Skilled & Trained Workforce</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our applicators have decades of technical experience in advanced thermal torch-on application, polyurethane chemistry, and high pressure structural injection.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Branded & Certified Materials</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We strictly deploy engineered, certified chemicals and membranes from top-tier global manufacturers ensuring long term stability and zero material fatigue.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Technical Site Supervision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every client site receives strict QA monitoring from qualified structural supervisors. We measure atmospheric humidity, surface moisture levels, and film thickness diligently.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Timely Project Completion</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Having completed fast-paced multi-crore public sector contracts for L&T and local refineries, we maintain a flawless execution speed without delaying milestones.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Competitive Pricing Matrix</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We offer the industry's most high-performance engineering specifications optimized to meet local structures' budgets directly through efficient, large-scale direct sourcing.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Strong Commitment to Safety</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Zero accidents policy. Our workers wear complete protective gears, use secure torch harnesses, and maintain high clean air standards adjacent to industrial setups.
              </p>
            </div>

          </div>

          {/* About us quote extract */}
          <div className="mt-16 bg-slate-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl" id="about-us-box">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-4xl">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-4">Our History & Journey</span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6">"The journey of a million miles began with the establishment of Hydro Tech Civil..."</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p>
                  Established in <strong className="text-white">2017</strong>, we initiated high-precision operations as a professional contracting and specialty application waterproofing group in Vadodara, Gujarat. We ensure long-lasting structural defense against intense hydrological pressures and ambient moisture ingress across homes, malls, and refinery grounds.
                </p>
                <p>
                  Today, we deliver certified installations PAN India. From major sub-base concrete structures to specialized chemical applications for refineries, our mission remains centered around strict quality, structural preservation, safety, and customer satisfaction.
                </p>
              </div>

              {/* Company Vision & Mission Callouts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 pt-8 border-t border-slate-800">
                <div>
                  <h4 className="text-md font-bold text-white flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400"></span> Our Vision
                  </h4>
                  <p className="text-xs text-slate-400">To become a trusted and leading waterproofing solution provider known for quality, integrity, and technical excellence across India.</p>
                </div>
                <div>
                  <h4 className="text-md font-bold text-white flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Our Mission Statement
                  </h4>
                  <p className="text-xs text-slate-400">Maintain high safety structures, ensure customer satisfaction through timely completion, provide premium eco-safe materials, and educate developers on materials.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* DETAILED SERVICES SPECIALIZATIONS */}
      <section className="py-16 sm:py-24 bg-slate-100" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-sky-600 tracking-widest uppercase mb-2">Our Engineered Solutions</h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Professional Specialties Engineered to Protect
            </p>
            <p className="text-sm text-slate-600 mt-2">Explore our detailed waterproofing techniques and building services</p>
            <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-4 rounded-full" />
          </div>

          {/* Interactive Navigation Tabs to browse details */}
          <div className="flex flex-wrap justify-center gap-2 mb-10" id="services-tabs">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${activeTab === 'all' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'}`}
            >
              All Specialities
            </button>
            {servicesDetails.map(service => (
              <button 
                key={service.id}
                onClick={() => setActiveTab(service.id as any)}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${activeTab === service.id ? 'bg-sky-600 text-white shadow-md shadow-sky-100' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'}`}
              >
                <span>{service.name}</span>
              </button>
            ))}
          </div>

          {/* Services Display Grid */}
          <div className="grid grid-cols-1 gap-8 text-left" id="services-display-zone">
            {servicesDetails
              .filter(s => activeTab === 'all' || activeTab === s.id)
              .map(service => (
                <div 
                  key={service.id} 
                  className={`bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden`}
                  id={`service-${service.id}`}
                >
                  
                  {/* Subtle Background Water Accents */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full translate-x-12 -translate-y-12 -z-10" />

                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-between">
                    
                    {/* Service Summary Column */}
                    <div className="space-y-6 lg:max-w-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-3.5 bg-sky-50 rounded-2xl shadow-inner text-sky-600 shrink-0">
                          {service.icon}
                        </div>
                        <div>
                          <span className="text-[11px] font-black tracking-widest text-sky-600 uppercase">TECHNOLOGY SYSTEM</span>
                          <h3 className="text-2xl font-extrabold text-slate-900">{service.name}</h3>
                        </div>
                      </div>

                      <p className="text-slate-900 font-medium text-md tracking-tight">
                        {service.tagline}
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Technical Sequence Guide */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                        <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          Certified Application Sequence
                        </h4>
                        <ol className="text-xs text-slate-600 space-y-2.5 list-decimal list-inside pl-1">
                          {service.specSequence.map((step, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <span className="font-semibold text-slate-900">{step.split(' ')[0]}</span> {step.substring(step.indexOf(' ') + 1)}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Subtypes & Systems Detail Column */}
                    <div className="w-full lg:max-w-xl space-y-6">
                      <h4 className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Systems & Compounds Deployed</h4>
                      <div className="grid grid-cols-1 gap-6">
                        {service.subtypes.map((sub, idx) => (
                          <div key={idx} className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
                            <h5 className="text-base font-bold text-slate-900 mb-2 flex items-center justify-between">
                              <span>{sub.title}</span>
                              <span className="text-xs bg-sky-100 text-sky-700 px-2.5 py-0.5 rounded-full font-mono font-bold">L-0{idx + 1}</span>
                            </h5>
                            <p className="text-xs text-slate-600 mb-4 leading-relaxed">{sub.description}</p>
                            
                            {/* Feature list */}
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                              {sub.features.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0"></span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* CTA Panel for this specific service */}
                      <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                        <div>
                          <p className="text-xs text-sky-400 font-bold uppercase tracking-widest">Consult On This</p>
                          <h5 className="text-sm sm:text-base font-bold">Request site inspection for {service.name}</h5>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                          <a 
                            href={getWhatsAppLink(`Hello Hydro Tech Civil, I am looking for a professional site inspection regarding *${service.name}*. Please advise.`)}
                            target="_blank"
                            rel="noopener"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs tracking-wide flex items-center justify-center gap-1.5 w-full sm:w-auto"
                          >
                            WhatsApp Msg
                          </a>
                          <a 
                            href={`tel:${companyPhone1}`}
                            className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-2.5 px-4 rounded-lg text-xs tracking-wide flex items-center justify-center gap-1.5 w-full sm:w-auto"
                          >
                            Call Direct
                          </a>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              ))}
          </div>

        </div>
      </section>

      {/* DYNAMIC WATERPROOFING LAYER EXPLORER (Blueprint Demonstration) */}
      <section className="py-16 sm:py-24 bg-white" id="dynamic-explorer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-sky-600 tracking-widest uppercase mb-2">Technical Blueprint Demonstration</h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Interactive Layer-by-Layer Sealant Explorer
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Waterproofing is an exact science. Click the layers below to inspect how we engineer the barrier from concrete core to exterior finish.
            </p>
            <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-4 rounded-full" />
          </div>

          {/* Explorer System Selection Buttons */}
          <div className="flex justify-center gap-4 mb-10" id="explorer-system-toggle">
            <button 
              onClick={() => { setExplorerSystem('app_membrane'); setActiveLayer(0); }}
              className={`px-5 py-3 rounded-xl text-sm font-black flex items-center gap-2 transition-all cursor-pointer ${explorerSystem === 'app_membrane' ? 'bg-sky-900 text-white shadow-lg shadow-sky-900/10' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'}`}
            >
              <Layers className="w-4 h-4" />
              APP Membrane (Terrace Standard)
            </button>
            <button 
              onClick={() => { setExplorerSystem('wet_area'); setActiveLayer(0); }}
              className={`px-5 py-3 rounded-xl text-sm font-black flex items-center gap-2 transition-all cursor-pointer ${explorerSystem === 'wet_area' ? 'bg-sky-900 text-white shadow-lg shadow-sky-900/10' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'}`}
            >
              <Droplet className="w-4 h-4" />
              Wet Area & Bathroom Layout
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="explorer-layout">
            
            {/* Left Column: Vertical Layer Stack */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4" id="explorer-stack-display">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">INTERACTIVE STACK LAYER</span>
              
              <div className="space-y-3.5 flex-1 flex flex-col justify-center">
                {(explorerSystem === 'app_membrane' ? appMembraneLayers : wetAreaLayers).map((layer, index) => {
                  const isSelected = activeLayer === index;
                  // Reverse index for structural display (base concrete block is bottom, screed is top)
                  const displayIndex = (explorerSystem === 'app_membrane' ? appMembraneLayers : wetAreaLayers).length - 1 - index;
                  
                  return (
                    <button 
                      key={index}
                      onClick={() => setActiveLayer(index)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer relative overflow-hidden group ${
                        isSelected 
                          ? 'bg-gradient-to-r from-sky-950 to-slate-900 text-white border-sky-400 shadow-lg shadow-sky-900/15 scale-[1.01]' 
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Layer Number Tag circles */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-colors ${
                          isSelected ? 'bg-sky-400 text-slate-950' : 'bg-slate-200 text-slate-600'
                        }`}>
                          0{index + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm sm:text-base leading-tight">{layer.title}</h4>
                          <span className={`text-[10px] uppercase tracking-wider font-bold block mt-0.5 ${
                            isSelected ? 'text-sky-300' : 'text-slate-400'
                          }`}>
                            {index === 0 ? "Anchor Layer" : index === 3 ? "Surface Finisher" : "Membrane Layer"}
                          </span>
                        </div>
                      </div>

                      <ChevronRight className={`w-5 h-5 transition-transform shrink-0 ${
                        isSelected ? 'text-sky-400 translate-x-1' : 'text-slate-300 group-hover:text-slate-500'
                      }`} />

                      {/* Lateral structural divider line thickness visualization */}
                      <div className={`absolute bottom-0 left-0 right-0 h-[3px] ${
                        isSelected ? 'bg-sky-400' : 'bg-transparent'
                      }`} />
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-slate-400 italic">
                *Diagram layers show typical Indian standards of engineering code. Real-life application is customized under site assessment.
              </p>
            </div>

            {/* Right Column: Layer Specs description card */}
            <div className="lg:col-span-6" id="explorer-spec-panel">
              <div className="bg-slate-900/95 text-white rounded-3xl p-8 h-full flex flex-col justify-between border border-slate-800 relative overflow-hidden shadow-2xl">
                
                {/* Visual grid watermark inside detail block */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c4a6e_1px,transparent_1px),linear-gradient(to_bottom,#0c4a6e_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
                
                <div className="relative z-10 space-y-6">
                  
                  {/* Big visual tag */}
                  <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                    <span className="text-xs font-bold text-sky-400 tracking-widest uppercase">
                      LAYER SPECIFICATION DETAILS
                    </span>
                    <span className="text-3xl font-black font-mono text-slate-700">
                      /{explorerSystem === 'app_membrane' ? 'APP' : 'WET'}-0{activeLayer + 1}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="space-y-2">
                    <div className="inline-block p-3 bg-sky-950 rounded-xl text-sky-400">
                      {explorerSystem === 'app_membrane' ? <Layers className="w-6 h-6" /> : <Droplet className="w-6 h-6" />}
                    </div>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {(explorerSystem === 'app_membrane' ? appMembraneLayers : wetAreaLayers)[activeLayer].title}
                    </h3>
                  </div>

                  {/* Core description text */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {(explorerSystem === 'app_membrane' ? appMembraneLayers : wetAreaLayers)[activeLayer].description}
                  </p>

                  <div className="flex flex-col gap-3 pt-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Strict Quality standards observed by site engineer</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Water pressure resistant and structural integrity guaranteed</span>
                    </div>
                  </div>

                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 max-w-full">
                    <Info className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-[10px] text-slate-400 leading-snug">
                      Call our team to design dynamic blueprints for your building structure shape.
                    </span>
                  </div>

                  <a 
                    href={getWhatsAppLink(`Hello Hydro Tech Civil, I was looking at your interactive stack card explorer online. I have a waterproofing query about details of: *${(explorerSystem === 'app_membrane' ? appMembraneLayers : wetAreaLayers)[activeLayer].title}*. Please assist.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold py-3 px-5 rounded-lg tracking-wider uppercase transition-colors shrink-0 w-full sm:w-auto text-center cursor-pointer"
                  >
                    Discuss Specification
                  </a>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* DYNAMIC FINANCIAL TURNOVER & GROWTH TIMELINE PROGRESS */}
      <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden" id="turnover">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="turnover-layout">
            
            {/* Growth Copy Section */}
            <div className="lg:col-span-5 space-y-6" id="turnover-left">
              <span className="text-xs font-bold text-sky-400 tracking-widest uppercase">
                STRATEGIC CAPACITY PROOF
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Flawless Growth & Financial Stability
              </h2>
              <div className="w-12 h-1 bg-sky-500 rounded" />
              
              <p className="text-sm sm:text-md text-slate-300 leading-relaxed">
                Hydro Tech Civil doesn't just promise structural quality; our financials showcase concrete, undeniable growth. Tendering and executing major multi-crore public & corporate works demands superb capital flows and reliable work assurance bonds.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed">
                Over the past 4 financial cycles, our turnover surged from <strong className="text-white">₹93.42 Lakhs</strong> to a record <strong className="text-white">₹3.50 Crores</strong> - proving robust trust, extensive work capacity, and deep technical reliance on our services PAN India.
              </p>

              {/* Small Turnover Highlight Card */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] text-sky-400 font-extrabold uppercase tracking-widest block">Active Fiscal Standing</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-slate-400">Current FY 2024-2025:</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono">₹3,50,00,000.00</span>
                </div>
                <div className="flex justify-between items-baseline border-t border-slate-900 pt-2 text-[11px] text-slate-500">
                  <span>Audited Compliances:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> GST & PAN Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Bar Chart Representation */}
            <div className="lg:col-span-7 bg-slate-950/80 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-8" id="turnover-chart-block">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-sky-400" />
                    Annual Turnover (INR)
                  </h3>
                  <p className="text-xs text-slate-400">Click a year bar to view details & audit specifics</p>
                </div>
                <span className="text-[10px] bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-400 font-mono font-bold uppercase">
                  Verified Audit Statements
                </span>
              </div>

              {/* Dynamic Interactive Progress Bars Display */}
              <div className="flex justify-around items-end gap-3 h-64 pt-6" id="bars-track">
                {turnoverHistory.map((item) => {
                  const isSelected = selectedYear === item.year;
                  return (
                    <button 
                      key={item.year}
                      onClick={() => setSelectedYear(item.year)}
                      className="group flex flex-col items-center gap-3 w-1/4 h-full justify-end cursor-pointer"
                    >
                      {/* Amount above the bar */}
                      <span className={`text-[10px] sm:text-xs font-bold font-mono transition-colors ${
                        isSelected ? 'text-sky-400 scale-105' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {item.label}
                      </span>

                      {/* Visual Bar element with calculated heights */}
                      <div className="w-full max-w-[50px] bg-slate-900 rounded-t-xl overflow-hidden relative border border-slate-800 transition-all group-hover:border-slate-700 h-full flex flex-col justify-end">
                        
                        {/* Selected bar background highlight shimmer */}
                        {isSelected && (
                          <div className="absolute inset-0 bg-sky-500/10 animate-pulse" />
                        )}

                        <div 
                          style={{ height: `${item.heightPct}%` }}
                          className={`w-full rounded-t-lg transition-all duration-700 relative ${
                            isSelected 
                              ? 'bg-gradient-to-t from-sky-600 via-sky-500 to-cyan-400 shadow-lg shadow-sky-500/30' 
                              : 'bg-slate-800 group-hover:bg-slate-700'
                          }`}
                        >
                          {/* Inner growth indicator line on bar */}
                          <div className="absolute top-1 inset-x-1.5 h-0.5 bg-white/40 rounded-full" />
                        </div>
                      </div>

                      {/* Year label at bottom */}
                      <span className={`text-[10px] sm:text-xs font-extrabold tracking-wider transition-colors ${
                        isSelected ? 'text-slate-100' : 'text-slate-500 group-hover:text-slate-300'
                      }`}>
                        {item.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Bar Selected Detail breakdown */}
              <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 transition-all">
                {(() => {
                  const selectedData = turnoverHistory.find(h => h.year === selectedYear);
                  if (!selectedData) return null;
                  return (
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-500 block">SELECTED YEAR DATA SUMMARY</span>
                        <h4 className="text-md font-bold text-white">Financial Year <span className="font-mono text-cyan-400">{selectedData.year}</span></h4>
                      </div>
                      <div className="flex flex-col sm:items-end">
                        <span className="text-xs text-slate-400">Total Cleared Turn-Over</span>
                        <span className="text-xl font-bold font-mono text-emerald-400">₹{selectedData.amount}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* WORK CLIENTS & PROJECTS PORTFOLIO SEARCH ENGINE */}
      <section className="py-16 sm:py-24 bg-slate-50" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-sky-600 tracking-widest uppercase mb-2">Portfolio of Legacy Achievements</h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Major Executed Projects & Prime Client Directory
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Browse our verified subcontract details and prestigious client listings. Custom search and filters available below.
            </p>
            <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-4 rounded-full" />
          </div>

          {/* PRESITIGIOUS LOGO BRAND DIRECTORY SCROLLER */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm mb-12">
            <h3 className="text-center text-xs font-bold text-slate-500 tracking-widest uppercase mb-6">
              PART OF OUR ESTEEMED CLIENT NETWORK DIRECTORY
            </h3>
            
            {/* Scroll Container */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="clients-display-grid">
              {clientsList.map((clientName, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:bg-sky-50/50 hover:border-sky-100 transition-all text-center flex flex-col justify-center items-center h-24"
                >
                  <Building2 className="w-6 h-6 text-slate-400 mb-2" />
                  <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-tight leading-snug">
                    {clientName}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* DYNAMIC SEARCH & FILTER PANEL */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm mb-8">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              
              {/* Search input field */}
              <div className="relative flex-1" id="search-input-box">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project name, client, value (e.g., L&T, 96 Lakhs, Malwa)..." 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none rounded-xl text-sm transition-all text-slate-800 placeholder-slate-400 font-medium"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-3 text-xs bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-1 rounded cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Tag Filters */}
              <div className="flex flex-wrap items-center gap-2" id="filter-selection-box">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">Quick Filter:</span>
                
                <button 
                  onClick={() => setFilterType('all')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${projectFilter === 'all' ? 'bg-sky-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'}`}
                >
                  Show All ({projectsExecuted.length})
                </button>

                <button 
                  onClick={() => setFilterType('l&t')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${projectFilter === 'l&t' ? 'bg-sky-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'}`}
                >
                  L&T Major Contracts
                </button>

                <button 
                  onClick={() => setFilterType('high-value')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${projectFilter === 'high-value' ? 'bg-sky-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'}`}
                >
                  High Value (&gt;= 50 Lakhs)
                </button>

                <button 
                  onClick={() => setFilterType('infrastructure')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${projectFilter === 'infrastructure' ? 'bg-sky-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'}`}
                >
                  Industrial / Infrastructure
                </button>

              </div>

            </div>
          </div>

          {/* FILTERED PORTFOLIO DISPLAY */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="portfolio-grid-cards">
            {filteredProjects.length === 0 ? (
              <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-slate-200">
                <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-md font-bold text-slate-700">No Projects Match Selected Query</h4>
                <p className="text-xs text-slate-400 mt-1">Please try clearing your search keyword or changing the filters.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setFilterType('all'); }}
                  className="mt-4 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredProjects.map((p, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-sky-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-[230px]"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-100 px-2.5 py-0.5 rounded-full uppercase font-mono">
                        {p.type}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 font-mono flex items-center gap-1 shrink-0">
                        <DollarSign className="w-3.5 h-3.5" /> Value: {p.value}
                      </span>
                    </div>

                    <h4 className="text-base font-black text-slate-900 tracking-tight line-clamp-2">
                      {p.project}
                    </h4>

                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                      CLIENT / CONTRACTOR:
                    </p>
                    <p className="text-xs font-bold text-slate-700 line-clamp-1">
                      {p.client}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-[11px] text-slate-400 font-semibold font-mono">
                    <span>Audit Registry Ref: HTC-P0{idx+1}</span>
                    <a 
                      href={getWhatsAppLink(`Hello Hydro Tech Civil, I wanted to discuss references for your prior executed sub-contract project: *${p.project}* for client *${p.client}*.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 flex items-center gap-0.5 font-sans"
                    >
                      Inquire <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Note from PDF */}
          <p className="text-center text-xs text-slate-400 mt-8 italic">
            *This listing represents only a small subset of our projects executed since 2017. All values are direct contract or certified sub-contract receipts.
          </p>

        </div>
      </section>

      {/* TECHNICAL QUALITY PROCESS SEQUENCE */}
      <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden" id="process-sequence">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-sky-950/40 via-slate-950 to-slate-950 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-sky-400 tracking-widest uppercase mb-2">Our Standard Engineering Manual</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Quality & Safety Protocols
            </p>
            <p className="text-sm text-slate-400 mt-2">
              We follow proper surface preparation, approved application procedures, and strict manufacturer guidelines to ensure long-term waterproofing performance.
            </p>
            <div className="w-16 h-1.5 bg-sky-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Process Timeline */}
            <div className="lg:col-span-7 space-y-6" id="process-steps">
              <h3 className="text-xl font-bold mb-6 text-slate-200">The 4 Core Quality Milestones</h3>
              
              <div className="space-y-6 relative border-l border-slate-800 ml-4 pl-6" id="process-timeline">
                
                {/* Step 1 */}
                <div className="relative">
                  <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-sky-500 border-4 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-900 font-mono">1</div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">Proper Surface Preparation</h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      No waterproofing is ever applied on loose or dirty concrete. We execute high-pressure washing, mechanical grinding, and clean down to structurally deep sound concrete cores.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-sky-500 border-4 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-900 font-mono">2</div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">Approved Application Procedures</h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Whether applying torch-applied APP membraneous sheets or multi-layered liquid formulations, we strictly follow the specified cross-coat angles and cure timeline timings.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-sky-500 border-4 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-900 font-mono">3</div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">Strict Manufacturer Guidelines</h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      We never dilute polymers or skim on chemical thickness. We adhere strictly to product manuals, mixing speeds using high shear agitators, and continuous temperature parameters.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative">
                  <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-emerald-500 border-4 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-900 font-mono">4</div>
                  <div>
                    <h4 className="text-base font-bold text-slate-100">Site Safety Management</h4>
                    <p className="text-xs sm:text-sm text-slate-450 mt-1 text-slate-350">
                      Safety standards are strictly maintained at all project sites. We mandate total personal protection gears, safety harnesses, and fire prevention gear during thermal torch works.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quality Summary right block */}
            <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800" id="safety-box">
              <div className="space-y-4">
                <div className="inline-block p-3 bg-sky-950 text-sky-400 rounded-xl">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Our Quality Pledge</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  "At Hydro Tech Civil, we believe quality is our absolute signature. Since 2017, we have successfully waterproofing major power structures and fertilizer refineries with zero failure rate. We enforce maximum quality control at every square inch."
                </p>
                <div className="border-t border-slate-900 pt-4 text-xs space-y-2 text-slate-400">
                  <span className="font-extrabold uppercase text-slate-500 tracking-wider text-[10px] block">OUR DIRECT STANDARDS INCLUDE:</span>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span>100% moisture vapor testing before coatings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span>Exact DFT (Dry Film Thickness) certifications</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span>Minimum 48-Hour structural flood testing</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER & DIRECT CONTACT HUBS (With No Lead Collector Forms) */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-900" id="footer-top-grid">
            
            {/* Left brand column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <HydroTechLogo className="w-10 h-10 text-white" />
                <div>
                  <h4 className="text-lg font-bold text-white tracking-widest uppercase">HYDRO TECH CIVIL</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">SINCE 2017 • VADODARA, GUJARAT</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                Professional subsoil, bathroom, and Terrace waterproofing specialists. Providing certified high-durability barrier configurations PAN India.
              </p>

              {/* Verified Badges and Reg IDs */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900/60 text-xs text-slate-500 font-mono space-y-1">
                <p>GSTIN Reference: <strong className="text-slate-300 font-bold">{gstNumber}</strong></p>
                <p>PAN Database: <strong className="text-slate-300 font-bold">{panNumber}</strong></p>
                <p>Registration District: Vadodara Municipality, Gujarat</p>
              </div>
            </div>

            {/* Middle Quick Links */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-white text-xs font-black tracking-wider uppercase">QUICK ACTIONS</h4>
              <ul className="text-xs space-y-2.5 font-medium">
                <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
                <li><a href="#dynamic-explorer" className="hover:text-white transition-colors">Technical Stack Layer Explorer</a></li>
                <li><a href="#turnover" className="hover:text-white transition-colors">Turnover Statistics</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Client Portfolio</a></li>
                <li><a href="#process-sequence" className="hover:text-white transition-colors">Safety Standards & Protocols</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Information</a></li>
              </ul>
            </div>

            {/* Right Contact Info Columns (No forms) */}
            <div className="lg:col-span-4 space-y-6" id="direct-action-hub">
              <h4 className="text-white text-xs font-black tracking-wider uppercase">DIRECT CONTACT DETAILS</h4>
              
              <div className="space-y-4">
                
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed text-slate-300">
                    <p className="font-bold text-white mb-1">Corporate Address office:</p>
                    <p>{companyAddress}</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Phone className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-xs font-mono">
                    <p className="font-sans font-bold text-white mb-1">Consultation Hotlines:</p>
                    <p className="text-slate-300 font-extrabold text-sm hover:underline"><a href={`tel:${companyPhone1}`}>+91 {companyPhone1}</a> [Primary]</p>
                    <p className="text-slate-300 font-extrabold text-sm hover:underline mt-1"><a href={`tel:${companyPhone2}`}>+91 {companyPhone2}</a> [Alternative]</p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-xs font-bold text-white uppercase tracking-wider shrink-0">Direct Email:</span>
                  <a href={`mailto:${companyEmail}`} className="text-xs font-mono text-sky-400 hover:underline">{companyEmail}</a>
                </div>

              </div>

              {/* Highly Prominent Floating CTA Links */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
                <span className="text-[10px] text-sky-400 font-extrabold uppercase tracking-wide block mb-1">CONNECT DIRECTLY TO OWNER</span>
                
                <div className="grid grid-cols-2 gap-2">
                  <a 
                    href={`tel:${companyPhone1}`}
                    className="bg-sky-500 hover:bg-sky-400 text-slate-950 py-3 px-3 rounded-lg text-[11px] sm:text-xs font-mono font-black text-center transition-all cursor-pointer shadow-md"
                  >
                    Direct CALL
                  </a>
                  <a 
                    href={getWhatsAppLink("Hello, I am visiting your website. I want to schedule a physical or digital site inspection for a project. Please send pricing schema.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white py-3 px-3 rounded-lg text-[11px] sm:text-xs font-bold text-center transition-all cursor-pointer shadow-md flex items-center justify-center gap-1"
                  >
                    Direct WHATSAPP
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Copyright details */}
          <div className="flex flex-col md:flex-row justify-between items-center text-xs pt-8 text-slate-600 gap-4" id="footer-bottom">
            <p>© {new Date().getFullYear()} Hydro Tech Civil. All Rights Reserved. Established in 2017.</p>
            <p>Designed with absolute technical precision for Premium Indian Infrastructure projects.</p>
          </div>

        </div>
      </footer>

      {/* STICKY BOTTOM FLOATING MOBILE DOCK */}
      <div className="fixed bottom-4 left-4 right-4 sm:hidden z-50 animate-bounce duration-[3000ms] ease-in-out" id="mobile-floating-control">
        <div className="bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl p-2 flex justify-around items-center gap-2 backdrop-blur">
          
          <a 
            href={`tel:${companyPhone1}`}
            className="flex-1 bg-sky-500 hover:bg-sky-400 text-slate-950 py-3 rounded-xl text-xs font-extrabold font-mono flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            id="mobile-call-action"
          >
            <Phone className="w-4 h-4 text-slate-950 fill-current" />
            +91 {companyPhone1}
          </a>

          <a 
            href={getWhatsAppLink("Hello owner of Hydro Tech Civil, I viewed your mobile webite. We have an active waterproofing requirements in our premisis. Please contact me back.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            id="mobile-whatsapp-action"
          >
            {/* Direct WhatsApp custom mini vector */}
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M12.012 1c-5.562 0-10.1 4.538-10.1 10.1 0 1.944.549 3.764 1.503 5.322l-1.415 5.178 5.308-1.392a10.05 10.05 0 0 0 4.704 1.192c5.563 0 10.1-4.538 10.1-10.1S17.575 1 12.012 1zm-.008 1.831c4.567 0 8.28 3.714 8.28 8.28-.002 4.566-3.717 8.281-8.283 8.281a8.212 8.212 0 0 1-4.226-1.163l-.303-.18-3.14.823.837-3.063-.198-.316a8.23 8.23 0 0 1-1.246-4.382c0-4.567 3.711-8.28 8.279-8.28zm3.568 5.641c-.161-.082-.954-.471-1.101-.525-.147-.054-.255-.082-.363.082-.108.162-.416.525-.51 6.33-.094.108-.188.121-.349.041-.161-.082-.68-.251-1.295-.8-.479-.427-.803-.954-.897-1.116-.094-.162-.01-.25.072-.33l.241-.282.161-.27.108-.18a.4.4 0 0 0-.02-.351c-.027-.054-.255-.615-.35-.845-.092-.224-.184-.194-.255-.198-.065-.003-.14-.005-.215-.005-.075 0-.197.028-.301.141-.104.113-.397.388-.397.947a1.9 1.9 0 0 0 .397 1.002c.081.108 1.258 1.919 3.048 2.69.426.184.758.293 1.017.375.43.136.821.117 1.13.072.344-.051 1.1-.472 1.254-.925.154-.454.154-.843.108-.925-.046-.081-.176-.13-.337-.212z"/>
            </svg>
            WhatsApp Msg
          </a>

        </div>
      </div>

    </div>
  );
}

