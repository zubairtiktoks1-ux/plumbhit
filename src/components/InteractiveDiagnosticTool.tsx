import React, { useState } from 'react';
import { Link } from 'wouter';
import { 
  AlertTriangle, 
  Wrench, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  HelpCircle,
  Activity,
  Flame,
  Droplets,
  Search
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export interface DiagnosticScenario {
  id: string;
  symptomTitle: string;
  shortTag: string;
  category: 'emergency' | 'leaks' | 'water-heater' | 'sewer' | 'gas-pumps';
  iconType: 'burst' | 'sewer' | 'heater' | 'slab' | 'pressure' | 'drain' | 'poly' | 'gas' | 'toilet' | 'spigot' | 'disposal' | 'pump' | 'cast' | 'meter' | 'tankless' | 'backflow';
  likelyDiagnosis: string;
  immediateAction: string;
  professionalSolution: string;
  costRange2026: string;
  urgencyLevel: 'Immediate Emergency (Shut Water Off)' | 'Immediate Hazard (Evacuate / Shut Gas)' | 'High Urgency (24-48 Hrs)' | 'Moderate Priority';
  codeStandard: string;
  targetServiceSlug: string;
  keywords: string[];
}

export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    id: 'burst-pipe',
    symptomTitle: 'Active water spraying or leaking through ceiling, drywall, or crawlspace',
    shortTag: 'Burst Pipe / Active Leak',
    category: 'emergency',
    iconType: 'burst',
    likelyDiagnosis: 'Frozen or ruptured copper pipe, failing galvanized threaded fitting, or blown PEX crimp ring due to pressure spikes.',
    immediateAction: 'Immediately shut off the main water valve (turn clockwise 90° for quarter-turn ball valve or multiple turns for gate valve) at street curb meter or interior basement shutoff. Open lowest faucet to relieve trapped pressure.',
    professionalSolution: 'Acoustic leak pinpointing, surgical wall access, replacement with Type-L copper or expansion PEX-a, and whole-house hydrostatic pressure testing.',
    costRange2026: '$250 - $850 (Spot repair) | $3,500 - $8,500 (Whole-home repiping)',
    urgencyLevel: 'Immediate Emergency (Shut Water Off)',
    codeStandard: '2024 IPC Chapter 6 & Georgia Rule 120-3-3 (Water Supply & Distribution)',
    targetServiceSlug: 'emergency-plumbing',
    keywords: ['burst pipe', 'water leak ceiling', 'pipe spraying drywall', 'broken pipe crawl space', 'emergency pipe repair atlanta']
  },
  {
    id: 'sewer-backup',
    symptomTitle: 'Raw sewage or dirty water bubbling up into bathtubs, showers, and toilets',
    shortTag: 'Main Sewer Line Backup',
    category: 'sewer',
    iconType: 'sewer',
    likelyDiagnosis: 'Complete blockage in main 4-inch sewer lateral caused by oak/pine tree root intrusion, heavy grease belly, or collapsed clay pipe.',
    immediateAction: 'STOP using all water, washing machines, and dishwashers immediately. Any water used on upper floors will gravity-drain down and overflow through the lowest fixtures.',
    professionalSolution: 'High-definition digital color camera inspection, 4,000 PSI high-pressure hydro-jetting with root-cutting warthog nozzle, or trenchless CIPP epoxy lining.',
    costRange2026: '$350 - $750 (Hydro-jetting) | $2,200 - $6,500 (Trenchless CIPP lining)',
    urgencyLevel: 'Immediate Emergency (Shut Water Off)',
    codeStandard: '2024 IPC Chapter 7 & City of Atlanta Department of Watershed Management Sanitary Standards',
    targetServiceSlug: 'drain-cleaning',
    keywords: ['sewage backup bathtub', 'toilet overflowing shower', 'main sewer clog', 'tree roots in sewer line', 'hydro jetting sewer atlanta']
  },
  {
    id: 'water-heater',
    symptomTitle: 'Water pooling around water heater base, no hot water, or loud popping rumbling sounds',
    shortTag: 'Water Heater Failure',
    category: 'water-heater',
    iconType: 'heater',
    likelyDiagnosis: 'Internal glass lining failure with galvanic tank corrosion, burned lower heating element, or blown temperature-and-pressure (T&P) relief valve.',
    immediateAction: 'Turn off the electric breaker or switch gas thermostat to "OFF". Shut off the cold water shutoff valve directly above the tank to prevent basement flooding.',
    professionalSolution: 'Replacement with high-efficiency 50-gal Rheem/Bradford White tank, new thermal expansion tank, brass ball shutoff, and Georgia code compliant sediment trap.',
    costRange2026: '$190 - $480 (Relief valve/thermostat) | $1,650 - $3,400 (Complete 50-gal replacement)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Chapter 5 & Georgia Energy Code (Mandatory Thermal Expansion Tank)',
    targetServiceSlug: 'water-heater-repair',
    keywords: ['water heater leaking base', 'popping noise water heater', 'no hot water atlanta', 'replace water heater 50 gallon', 'gas water heater repair']
  },
  {
    id: 'slab-leak',
    symptomTitle: 'Warm spot on hardwood or tile floor, hissing water sound, or unexplained water bill spike',
    shortTag: 'Foundation / Slab Leak',
    category: 'leaks',
    iconType: 'slab',
    likelyDiagnosis: 'Pinhole friction leak in underslab Type-M copper pipe caused by long-term electrolysis and abrasive contact with acidic Georgia red clay.',
    immediateAction: 'Inspect your street water meter dial. If the red or blue low-flow indicator triangle is spinning while all indoor fixtures are off, you have a pressurized supply leak.',
    professionalSolution: 'Non-invasive electromagnetic acoustic & thermal imaging detection, followed by an overhead PEX-a ceiling reroute bypassing the concrete slab completely.',
    costRange2026: '$350 - $550 (Electronic acoustic detection) | $1,200 - $3,200 (Overhead PEX reroute)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Section 603 & Georgia State Residential Foundation Protection Standards',
    targetServiceSlug: 'leak-detection',
    keywords: ['slab leak warm floor', 'water leak under concrete foundation', 'water meter spinning all faucets off', 'slab leak repair cost atlanta', 'acoustic leak detection']
  },
  {
    id: 'high-pressure',
    symptomTitle: 'Loud pipe banging (water hammer), running toilets, and failing washing machine hoses',
    shortTag: 'High Water Pressure (PRV)',
    category: 'leaks',
    iconType: 'pressure',
    likelyDiagnosis: 'Failing municipal Pressure Reducing Valve (PRV). Metro Atlanta street mains regularly exceed 95–130 PSI, blowing out appliance solenoids and toilet fill valves.',
    immediateAction: 'Attach an inexpensive pressure gauge to your outdoor hose spigot. If static pressure exceeds 80 PSI, limit appliance usage and schedule immediate PRV replacement.',
    professionalSolution: 'Installation of commercial-grade Watts or Zurn Wilkins brass PRV valve with calibrated dual-gauge pressure dial tuned to safe 55–65 PSI.',
    costRange2026: '$380 - $680 (Complete PRV valve replacement, calibration & testing)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Section 604.8 (Mandatory PRV required whenever street main static pressure exceeds 80 PSI)',
    targetServiceSlug: 'plumbing-repair',
    keywords: ['water hammer loud banging pipes', 'prv valve replacement cost atlanta', 'high water pressure fix', 'pressure reducing valve leaking', 'toilet running high pressure']
  },
  {
    id: 'slow-drains',
    symptomTitle: 'Kitchen sink or shower drains emptying slowly with foul sewer gas odor',
    shortTag: 'Chronic Slow Drains',
    category: 'sewer',
    iconType: 'drain',
    likelyDiagnosis: 'Solidified cooking grease accumulation, soap scum binding hair in P-traps, or partial biofilm obstruction in horizontal branch drains.',
    immediateAction: 'Avoid pouring corrosive chemical store-bought drain cleaners (Drano/Liquid-Plumr), which corrode vintage brass, cast iron, and pipe glue while creating toxic fumes. Use boiling water or manual plunging.',
    professionalSolution: 'Motorized mechanical snake auger with drop-head cutters or bio-enzymatic drain conditioning to completely restore 100% pipe lumen diameter.',
    costRange2026: '$140 - $280 (Standard sink/shower drain snaking & flow testing)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Chapter 10 (Traps, Interceptors & Cleanouts)',
    targetServiceSlug: 'drain-cleaning',
    keywords: ['slow draining sink', 'smelly kitchen drain', 'clogged shower drain atlanta', 'drain snake cost', 'clearing hair clog bathroom']
  },
  {
    id: 'polybutylene-pipes',
    symptomTitle: 'Blue yard pipe or gray interior pipes flaking, micro-fracturing, or causing unexplained leaks',
    shortTag: 'Polybutylene Pipe Failure',
    category: 'leaks',
    iconType: 'poly',
    likelyDiagnosis: 'Polybutylene ("Quest" or blue poly) plumbing installed between 1978 and 1995 across Metro Atlanta. Municipal chlorine degrades acetal fittings and pipe walls from the inside out.',
    immediateAction: 'Inspect pipe stampings in your basement, crawlspace, or water heater inlet. If marked "PB2110" or made of blue/gray plastic, avoid high water pressure and prepare for replacement before spontaneous rupture.',
    professionalSolution: 'Complete whole-home repiping with Uponor PEX-a expansion system or Type-L copper, minimal drywall incisions, and full municipal permit certification.',
    costRange2026: '$3,800 - $8,200 (Complete residential whole-home repiping)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC & Georgia Class Action Insurance Mandates (PB pipes ineligible for many home policies)',
    targetServiceSlug: 'repiping',
    keywords: ['polybutylene pipe replacement atlanta cost', 'gray plumbing pipe leak', 'blue pipe water leak yard', 'repipe polybutylene home georgia', 'uponor pex repipe']
  },
  {
    id: 'gas-leak-odor',
    symptomTitle: 'Rotten egg sulfur smell near water heater, furnace, or stove, or audible hissing near gas pipe',
    shortTag: 'Natural Gas Line Leak',
    category: 'emergency',
    iconType: 'gas',
    likelyDiagnosis: 'Leaking threaded black iron gas fitting, cracked corrugated stainless steel tubing (CSST), or deteriorated gas appliance shutoff cock.',
    immediateAction: 'EVACUATE IMMEDIATELY. Do not turn on light switches, use phones, or ignite open flames. Call Atlanta Gas Light (877-427-4321) from outside, then call our licensed master plumbers.',
    professionalSolution: 'Digital gas detector sniffing, electronic manometer pressure decay testing, fitting rebuilding with gas-rated thread sealant, and municipal mechanical permit signoff.',
    costRange2026: '$220 - $650 (Gas leak pinpointing & section repair) | $1,200 - $2,800 (New gas line run)',
    urgencyLevel: 'Immediate Hazard (Evacuate / Shut Gas)',
    codeStandard: '2024 International Fuel Gas Code (IFGC) & NFPA 54 National Fuel Gas Code',
    targetServiceSlug: 'gas-line-repair',
    keywords: ['smell gas water heater', 'gas pipe leak repair atlanta', 'rotten egg odor house', 'natural gas plumber emergency', 'gas line pressure test']
  },
  {
    id: 'toilet-bubbling',
    symptomTitle: 'Toilet bubbles, gurgles, or belches sewer gas when the shower drains or washing machine empties',
    shortTag: 'Toilet Gurgling / Vent Clog',
    category: 'sewer',
    iconType: 'toilet',
    likelyDiagnosis: 'Negative pressure created by a clogged rooftop plumbing vent stack (leaves, bird nests) or a partial main sewer obstruction siphoning toilet P-traps dry.',
    immediateAction: 'Do not flush repeatedly if water rises high in the bowl. Check if other toilets or ground-floor tubs are also gurgling, which confirms a main lateral restriction.',
    professionalSolution: 'Rooftop vent stack mechanical augering, cleanout camera verification, and clearing branch sewer lines to equalize atmospheric drainage pressure.',
    costRange2026: '$175 - $380 (Vent stack clearing & trap pressure balancing)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Chapter 9 (Vents & Venting Systems)',
    targetServiceSlug: 'toilet-repair',
    keywords: ['toilet bubbling when shower drains', 'toilet gurgling washing machine', 'clogged plumbing vent roof', 'sewer smell toilet bubbling', 'gurgling toilet fix atlanta']
  },
  {
    id: 'frozen-hose-bib',
    symptomTitle: 'Outdoor spigot leaking inside basement or crawl space wall when turned on in spring',
    shortTag: 'Burst Frost-Free Hose Spigot',
    category: 'leaks',
    iconType: 'spigot',
    likelyDiagnosis: 'The internal brass tube of a frost-free sillcock ruptured during winter because a garden hose was left attached, trapping water inside the valve body.',
    immediateAction: 'Turn off the outdoor spigot immediately. Check the interior basement rim joist or crawl space wall behind the spigot for active water spraying or damp insulation.',
    professionalSolution: 'Removal of ruptured sillcock, sweating or ProPress installation of a 10-to-12-inch anti-siphon frost-proof Woodford Model 19 valve with interior isolation ball valve.',
    costRange2026: '$240 - $480 (Frost-free hose bibb replacement & interior isolation valve)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Section 608.16.4.2 (Frost-Proof Outdoor Faucets & Backflow Prevention)',
    targetServiceSlug: 'pipe-repair',
    keywords: ['outdoor spigot leaking inside wall', 'burst hose bibb crawl space', 'frost free sillcock replacement atlanta', 'frozen outside faucet repair', 'woodford hose bib repair']
  },
  {
    id: 'garbage-disposal-humming',
    symptomTitle: 'Garbage disposal hums when powered on but will not spin, or drips water under the sink',
    shortTag: 'Jammed Garbage Disposal',
    category: 'gas-pumps',
    iconType: 'disposal',
    likelyDiagnosis: 'Foreign object (fibrous celery, bones, bottle cap) wedging the impeller flywheel, tripped thermal overload switch, or internal motor shaft seal decay.',
    immediateAction: 'Switch off the wall switch immediately (prolonged humming burns out the electric motor windings). Do not stick your hand into the grind chamber.',
    professionalSolution: 'Bottom-socket hex key manual flywheel de-jamming, foreign object extraction, or replacement with a heavy-duty 3/4 HP InSinkErator Evolution quiet-grind unit.',
    costRange2026: '$110 - $185 (De-jamming & clearing) | $320 - $550 (New InSinkErator replacement & plumbing hookup)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Section 413 (Food Waste Disposer Units & Electrical Disconnects)',
    targetServiceSlug: 'garbage-disposal-repair',
    keywords: ['garbage disposal hums but wont spin', 'unclog disposal allen wrench', 'replace garbage disposal cost atlanta', 'leaking garbage disposal bottom', 'insinkerator installation']
  },
  {
    id: 'sump-ejector-pump',
    symptomTitle: 'Basement sump pump running non-stop without shutting off, or sewage ejector pit overflowing',
    shortTag: 'Sump / Ejector Pump Failure',
    category: 'gas-pumps',
    iconType: 'pump',
    likelyDiagnosis: 'Mechanical float switch hung up on pit wall, failing check valve allowing pumped water to backflow, or dead motor during heavy Georgia thunderstorms.',
    immediateAction: 'If sewage ejector is overflowing, immediately stop running any basement bathroom fixtures or laundry machines. Unplug pump briefly to check if float drops freely.',
    professionalSolution: 'Installation of cast-iron 1/2 HP Zoeller M53 submersible pump, silent dual-check valve, and auxiliary battery-backup pump system for power outages.',
    costRange2026: '$450 - $950 (Standard sump pump replacement) | $1,250 - $2,600 (Battery backup dual-pump system)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Chapter 11 (Storm Drainage & Sump Pump Effluent Lift)',
    targetServiceSlug: 'sump-pump-repair',
    keywords: ['basement sump pump running continuously', 'sewage ejector pump failure', 'zoeller sump pump installation atlanta', 'battery backup sump pump cost', 'basement flooding pump repair']
  },
  {
    id: 'cast-iron-collapse',
    symptomTitle: 'Frequent recurring sewer backups, black rust flakes in cleanouts, and persistent sewer odor',
    shortTag: 'Cast Iron Pipe Deterioration',
    category: 'sewer',
    iconType: 'cast',
    likelyDiagnosis: 'Bottom-channel erosion and tuberculation in 50+ year old cast iron drain pipes beneath Atlanta historic homes (pre-1975 build dates).',
    immediateAction: 'Schedule a high-definition fiber-optic camera inspection before snaking aggressively, as heavy mechanical blades can punch through paper-thin rusted pipe walls.',
    professionalSolution: 'High-definition digital video recording, mechanical descaling, and trenchless CIPP structural epoxy sleeve relining or sectional excavation replacement with Schedule 40 PVC.',
    costRange2026: '$295 (Camera inspection with video report) | $160 - $240 per linear ft (Trenchless CIPP relining)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Table 702.1 & ASTM F1216 Standard for Inverted CIPP Epoxy Liners',
    targetServiceSlug: 'sewer-repair',
    keywords: ['cast iron sewer pipe replacement cost atlanta', 'rotted cast iron drain pipe', 'trenchless epoxy lining cast iron', 'sewer camera inspection historic home', 'cast iron to pvc conversion']
  },
  {
    id: 'yard-water-leak',
    symptomTitle: 'Spongy, soggy wet patch of grass between the street water meter and foundation with no rain',
    shortTag: 'Underground Main Line Leak',
    category: 'emergency',
    iconType: 'meter',
    likelyDiagnosis: 'Ruptured main underground water service line (often older blue polybutylene, thin-wall galvanized steel, or PVC joint failure) from meter to foundation.',
    immediateAction: 'Turn off the water meter valve with a curb key to verify if the leak stops bubbling. Contact Georgia 811 before any digging is attempted.',
    professionalSolution: 'Trenchless horizontal directional boring or pipe pulling of continuous, seamless 1-inch 200 PSI CTS polyethylene pipe, minimizing lawn and driveway destruction.',
    costRange2026: '$1,800 - $4,200 (Complete trenchless main water service line replacement)',
    urgencyLevel: 'Immediate Emergency (Shut Water Off)',
    codeStandard: '2024 IPC Section 603 & Georgia Municipal Water Authority Regulations (Property owner responsibility from meter outlet to house)',
    targetServiceSlug: 'emergency-plumbing',
    keywords: ['water line leak front yard', 'main water line replacement cost atlanta', 'trenchless water line boring', 'who pays for water leak from meter to house', 'underground pipe leak wet grass']
  },
  {
    id: 'tankless-scale-error',
    symptomTitle: 'Tankless water heater displaying error codes (E11, 12, or 99) or cycling cold water during shower',
    shortTag: 'Tankless Heater Scale Error',
    category: 'water-heater',
    iconType: 'tankless',
    likelyDiagnosis: 'Severe mineral scale and calcium carbonate accumulation inside the copper heat exchanger coils restricting water flow and overheating combustion sensors.',
    immediateAction: 'Check the front digital controller screen for error codes. If displaying an ignition or heat exchanger error, do not continuously reset as this damages flame sensors.',
    professionalSolution: 'Professional recirculating pump descaling flush using food-grade virgin descaler solution, intake screen cleansing, flame sensor polishing, and manifold gas pressure tuning.',
    costRange2026: '$195 - $320 (Comprehensive tankless flush, descaling & diagnostic maintenance)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: 'Manufacturer Certified Maintenance Protocols (Rinnai, Navien, Noritz) & Georgia Energy Code',
    targetServiceSlug: 'tankless-water-heater-installation',
    keywords: ['tankless water heater error code', 'descaling tankless water heater atlanta', 'tankless water heater going cold in shower', 'navien error code repair', 'rinnai tankless flush service']
  },
  {
    id: 'backflow-pressure-failure',
    symptomTitle: 'Commercial backflow preventer spitting water from relief valve or failed annual inspection',
    shortTag: 'Commercial Backflow Assembly',
    category: 'gas-pumps',
    iconType: 'backflow',
    likelyDiagnosis: 'Debris lodged in check valve disc, fatigued internal spring, or torn rubber diaphragm causing reduced pressure zone (RPZ) valve spitting.',
    immediateAction: 'Do not plug or cap the relief valve opening (this defeats the backflow protection and creates cross-connection contamination risk). Turn isolation valves if catastrophic flooding.',
    professionalSolution: 'Certified Georgia Backflow Tester testing with 5-valve differential pressure gauge, internal check kit rebuild with genuine Watts/Apollo rubber kits, and municipal compliance submission.',
    costRange2026: '$150 - $275 (Annual certification test) | $350 - $780 (Internal check kit rebuild & retest)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: 'Georgia Environmental Protection Division (EPD) Rule 391-3-5 & City of Atlanta Cross-Connection Control Mandate',
    targetServiceSlug: 'commercial-plumbing',
    keywords: ['backflow preventer testing atlanta', 'rpz valve spitting water', 'certified backflow inspection fulton county', 'commercial plumbing backflow test', 'backflow repair kit installation']
  }
];

export const InteractiveDiagnosticTool: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DIAGNOSTIC_SCENARIOS[0].id);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredScenarios = DIAGNOSTIC_SCENARIOS.filter((s) => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.symptomTitle.toLowerCase().includes(q) ||
      s.shortTag.toLowerCase().includes(q) ||
      s.likelyDiagnosis.toLowerCase().includes(q) ||
      s.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const currentScenario =
    DIAGNOSTIC_SCENARIOS.find((s) => s.id === selectedId) ||
    filteredScenarios[0] ||
    DIAGNOSTIC_SCENARIOS[0];

  const categories = [
    { id: 'all', label: 'All Issues', count: DIAGNOSTIC_SCENARIOS.length },
    { id: 'emergency', label: 'Emergency / Burst', count: DIAGNOSTIC_SCENARIOS.filter((s) => s.category === 'emergency').length },
    { id: 'leaks', label: 'Leaks & Repiping', count: DIAGNOSTIC_SCENARIOS.filter((s) => s.category === 'leaks').length },
    { id: 'water-heater', label: 'Water Heaters', count: DIAGNOSTIC_SCENARIOS.filter((s) => s.category === 'water-heater').length },
    { id: 'sewer', label: 'Sewer & Drains', count: DIAGNOSTIC_SCENARIOS.filter((s) => s.category === 'sewer').length },
    { id: 'gas-pumps', label: 'Gas & Pumps', count: DIAGNOSTIC_SCENARIOS.filter((s) => s.category === 'gas-pumps').length }
  ];

  const popularLongTailTerms = [
    'Polybutylene',
    'Roots in Sewer',
    'Slab Leak',
    'High Water Pressure (PRV)',
    'Smell Gas',
    'Toilet Gurgling',
    'Burst Spigot',
    'Tankless Flush'
  ];

  return (
    <section 
      aria-label="Interactive Atlanta Plumbing Diagnostic and Cost Estimator"
      className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8"
      id="diagnostic-tool"
    >
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Diagnostic & Cost Estimator • 16 Problem Scenarios</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Diagnose Your Atlanta Plumbing Issue in 30 Seconds
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Search or select what you are experiencing in your home below to view verified root causes, immediate safety actions, 2026 Metro Atlanta cost benchmarks, and Georgia code requirements.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Georgia Master Plumber Verified Algorithm</span>
        </div>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search symptom (e.g. polybutylene, roots, gurgle, prv, pilot, meter, odor)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === cat.id ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Long-Tail Quick Search Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 font-medium mr-1 text-[11px]">Popular Searches:</span>
          {popularLongTailTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setSearchQuery(term);
                setActiveCategory('all');
              }}
              className="bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Symptom Selection Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Select Symptom Scenario ({filteredScenarios.length} available):
          </label>
          {filteredScenarios.length === 0 && (
            <span className="text-xs text-amber-600 font-medium">No direct match. Showing all scenarios below.</span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-2.5">
          {(filteredScenarios.length > 0 ? filteredScenarios : DIAGNOSTIC_SCENARIOS).map((scenario) => {
            const isSelected = scenario.id === currentScenario.id;
            return (
              <button
                key={scenario.id}
                onClick={() => setSelectedId(scenario.id)}
                type="button"
                className={`p-3 rounded-2xl text-left transition-all border text-xs flex flex-col justify-between gap-2 h-full ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-emerald-500/50'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                  <span className="text-[9px] font-bold opacity-80 uppercase truncate max-w-[70px]">
                    {scenario.urgencyLevel.split(' ')[0]}
                  </span>
                </div>
                <span className="font-bold leading-snug line-clamp-2 text-[11px]">
                  {scenario.shortTag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagnostic Result Card (High Information Density / AEO Bait) */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        
        {/* Top Status & Urgency */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs text-slate-400 font-medium">Selected Symptom Scenario</span>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              "{currentScenario.symptomTitle}"
            </h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
            currentScenario.urgencyLevel.includes('Immediate')
              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{currentScenario.urgencyLevel}</span>
          </span>
        </div>

        {/* 3-Column Diagnostic Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Immediate Homeowner Action */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              <span>Step 1: Immediate Safety Action</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              {currentScenario.immediateAction}
            </p>
          </div>

          {/* Card 2: Likely Root Cause */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Search className="w-4 h-4" />
              <span>Step 2: Root Cause Diagnosis</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentScenario.likelyDiagnosis}
            </p>
          </div>

          {/* Card 3: Master Plumber Permanent Solution */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
              <Wrench className="w-4 h-4" />
              <span>Step 3: Professional Solution</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentScenario.professionalSolution}
            </p>
          </div>

        </div>

        {/* Cost, Code & Action Bar */}
        <div className="pt-2 border-t border-slate-800 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/60">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase text-[11px]">
                <DollarSign className="w-4 h-4" />
                <span>2026 Metro Atlanta Cost Range</span>
              </div>
              <p className="text-base font-black text-white mt-0.5">
                {currentScenario.costRange2026}
              </p>
            </div>

            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/60">
              <div className="flex items-center gap-1.5 text-blue-400 font-bold uppercase text-[11px]">
                <ShieldCheck className="w-4 h-4" />
                <span>Applicable Georgia Code Standard</span>
              </div>
              <p className="text-xs font-semibold text-slate-300 mt-0.5">
                {currentScenario.codeStandard}
              </p>
            </div>
          </div>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 text-white animate-pulse" />
              <span>Dispatch Plumber: {BUSINESS_INFO.phone}</span>
            </a>

            <Link
              href={`/service/${currentScenario.targetServiceSlug}`}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3.5 px-5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
            >
              <span>View Full Service Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
