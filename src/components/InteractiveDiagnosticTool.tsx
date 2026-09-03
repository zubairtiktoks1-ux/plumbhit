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
  iconType: 'burst' | 'sewer' | 'heater' | 'slab' | 'pressure' | 'drain';
  likelyDiagnosis: string;
  immediateAction: string;
  professionalSolution: string;
  costRange2026: string;
  urgencyLevel: 'Immediate Emergency (Shut Water Off)' | 'High Urgency (24-48 Hrs)' | 'Moderate Priority';
  codeStandard: string;
  targetServiceSlug: string;
}

export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    id: 'burst-pipe',
    symptomTitle: 'Active water spraying or leaking through ceiling, drywall, or crawlspace',
    shortTag: 'Burst Pipe / Active Leak',
    iconType: 'burst',
    likelyDiagnosis: 'Frozen/ruptured copper pipe, failing galvanized fitting, or split PEX connection due to extreme pressure.',
    immediateAction: 'Immediately shut off the main water valve (clockwise) located at the street curb meter or interior basement main shutoff. Open lowest cold faucet to relieve trapped pressure.',
    professionalSolution: 'Precision acoustic leak location, sectional PEX-a or Type-L copper pipe replacement, and hydrostatic pressure testing.',
    costRange2026: '$250 - $850 (Spot repair) | $3,500 - $8,500 (Full home repiping)',
    urgencyLevel: 'Immediate Emergency (Shut Water Off)',
    codeStandard: '2024 IPC Chapter 6 & Georgia Rule 120-3-3 (Water Supply & Distribution)',
    targetServiceSlug: 'emergency-plumbing'
  },
  {
    id: 'sewer-backup',
    symptomTitle: 'Raw sewage or dirty water bubbling up into bathtubs and toilets when draining',
    shortTag: 'Main Sewer Line Backup',
    iconType: 'sewer',
    likelyDiagnosis: 'Full main line blockage caused by invasive tree roots in aging clay/cast-iron pipe or grease belly in sewer lateral.',
    immediateAction: 'STOP running all water, washing machines, and dishwashers immediately. Running fixtures upstairs will force sewage up through lowest ground-floor drains.',
    professionalSolution: 'High-definition digital video camera inspection followed by 4,000 PSI hydro-jetting root scouring or trenchless CIPP epoxy lining.',
    costRange2026: '$350 - $750 (Hydro-jetting) | $2,200 - $6,500 (Trenchless CIPP lining)',
    urgencyLevel: 'Immediate Emergency (Shut Water Off)',
    codeStandard: '2024 IPC Chapter 7 & City of Atlanta Watershed Sanitary Standards',
    targetServiceSlug: 'drain-cleaning'
  },
  {
    id: 'water-heater',
    symptomTitle: 'Water pooling around water heater base, no hot water, or rusty brown water',
    shortTag: 'Water Heater Failure',
    iconType: 'heater',
    likelyDiagnosis: 'Internal tank galvanic corrosion, failed lower heating element, or blown temperature-and-pressure (T&P) relief valve.',
    immediateAction: 'Turn off the electric breaker or gas control valve on the unit. Shut off the cold water intake valve above the heater to stop tank filling.',
    professionalSolution: 'Thermal expansion tank installation, anode rod inspection, or complete replacement with high-efficiency 50-gal Rheem or Navien tankless system.',
    costRange2026: '$190 - $480 (Relief valve/element) | $1,650 - $4,200 (Complete replacement)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Chapter 5 & Georgia Energy Code (Mandatory Thermal Expansion Tank)',
    targetServiceSlug: 'water-heater-repair'
  },
  {
    id: 'slab-leak',
    symptomTitle: 'Warm spot on floor, sound of rushing water with all faucets off, or spiking water bill',
    shortTag: 'Foundation / Slab Leak',
    iconType: 'slab',
    likelyDiagnosis: 'Pinhole friction leak in underslab Type-M copper pipe corroded by acidic Georgia red clay or foundation settling.',
    immediateAction: 'Check your water meter dial. If the triangular leak detector is spinning while faucets are off, you have an active pressurized supply leak.',
    professionalSolution: 'Non-invasive acoustic & infrared electronic pinpointing, followed by non-destructive overhead PEX-a reroute bypassing the slab.',
    costRange2026: '$350 - $550 (Acoustic detection) | $1,200 - $3,200 (Overhead reroute)',
    urgencyLevel: 'High Urgency (24-48 Hrs)',
    codeStandard: '2024 IPC Section 603 & Structural Foundation Protection Standards',
    targetServiceSlug: 'leak-detection'
  },
  {
    id: 'high-pressure',
    symptomTitle: 'Loud pipe hammering (banging), running toilets, or leaking appliance valves',
    shortTag: 'High Water Pressure (PRV)',
    iconType: 'pressure',
    likelyDiagnosis: 'Failing municipal Pressure Reducing Valve (PRV). Metro Atlanta municipal mains regularly push 90 to 125 PSI, destroying fixtures.',
    immediateAction: 'Attach an inexpensive pressure gauge to your outdoor hose bibb. Normal safe residential pressure must not exceed 80 PSI (ideal: 55-65 PSI).',
    professionalSolution: 'Installation of heavy-duty Watts or Zurn Wilkins brass PRV valve with calibrated dual-gauge pressure testing.',
    costRange2026: '$380 - $680 (Complete PRV valve replacement & calibration)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Section 604.8 (Mandatory PRV required when main exceeds 80 PSI)',
    targetServiceSlug: 'plumbing-repair'
  },
  {
    id: 'slow-drains',
    symptomTitle: 'Kitchen sink or bathroom drains emptying slowly with foul sewer odor',
    shortTag: 'Chronic Slow Drains',
    iconType: 'drain',
    likelyDiagnosis: 'Solidified grease accumulation, hair/soap scum binding, or partial sewer vent stack obstruction.',
    immediateAction: 'Avoid harsh chemical drain cleaners (they eat away at older brass, copper, and cast iron pipes and generate toxic fumes). Try boiling water or mechanical plunging.',
    professionalSolution: 'Mechanical power-auger cable clearing or bio-enzymatic drain conditioning to safely restore 100% flow capacity.',
    costRange2026: '$140 - $280 (Standard drain snaking & flow testing)',
    urgencyLevel: 'Moderate Priority',
    codeStandard: '2024 IPC Chapter 10 (Traps & Interceptors)',
    targetServiceSlug: 'drain-cleaning'
  }
];

export const InteractiveDiagnosticTool: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DIAGNOSTIC_SCENARIOS[0].id);

  const currentScenario = DIAGNOSTIC_SCENARIOS.find((s) => s.id === selectedId) || DIAGNOSTIC_SCENARIOS[0];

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
            <span>Interactive Diagnostic & Cost Estimator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Diagnose Your Atlanta Plumbing Issue in 30 Seconds
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Select what you are experiencing in your home below to view the verified root cause, immediate safety actions, 2026 Metro Atlanta cost range, and Georgia code requirements.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Georgia Master Plumber Verified Algorithm</span>
        </div>
      </div>

      {/* Symptom Selection Tabs */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          Select What You Are Seeing or Hearing in Your Property:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {DIAGNOSTIC_SCENARIOS.map((scenario) => {
            const isSelected = scenario.id === selectedId;
            return (
              <button
                key={scenario.id}
                onClick={() => setSelectedId(scenario.id)}
                type="button"
                className={`p-3.5 rounded-2xl text-left transition-all border text-xs flex flex-col justify-between gap-2 h-full ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-emerald-500/50'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                  <span className="text-[10px] font-bold opacity-80 uppercase">
                    {scenario.urgencyLevel.split(' ')[0]}
                  </span>
                </div>
                <span className="font-bold leading-snug line-clamp-2">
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
