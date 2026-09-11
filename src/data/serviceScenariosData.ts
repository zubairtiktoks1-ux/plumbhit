export interface RepairScenarioItem {
  scenario: string;
  symptoms: string;
  typicalCost2026: string;
  turnaroundTime: string;
  codeCompliance: string;
}

export interface LongTailFAQItem {
  question: string;
  answer: string;
}

export const SERVICE_REPAIR_SCENARIOS: Record<string, RepairScenarioItem[]> = {
  'emergency-plumbing': [
    {
      scenario: 'Emergency Frozen or Burst Copper Water Pipe Repair',
      symptoms: 'Water pouring through drywall/ceiling, sudden total loss of household water pressure',
      typicalCost2026: '$250 - $680',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Chapter 6 & GA Rule 120-3-3 (Approved solder/ProPress fittings)'
    },
    {
      scenario: 'Main Underground Service Line Rupture (Yard Leak)',
      symptoms: 'Spongy mud geyser in lawn between street meter and foundation, water meter spinning fast',
      typicalCost2026: '$1,800 - $3,800',
      turnaroundTime: '4 - 8 hours',
      codeCompliance: '2024 IPC Table 605.4 & Municipal Water Authority Property Owner Mandate'
    },
    {
      scenario: 'Late-Night Main Sewer Lateral Overflow Triage',
      symptoms: 'Raw black water bubbling up through ground-floor shower and toilets after flushing',
      typicalCost2026: '$350 - $750',
      turnaroundTime: '1.5 - 3 hours',
      codeCompliance: '2024 IPC Section 703 & Biohazard Sanitary Disinfection Standards'
    },
    {
      scenario: 'Catastrophic Water Heater Rupture Emergency Containment',
      symptoms: '40–50 gallons of scalding water flooding basement or utility room floor',
      typicalCost2026: '$380 - $850 (Emergency containment) | $1,800+ (Full replacement)',
      turnaroundTime: '2 - 4 hours',
      codeCompliance: '2024 IPC Chapter 5 & Georgia Energy Code (Thermal expansion & shutoff compliance)'
    },
    {
      scenario: 'Burst Pipe Emergency Insurance Damage Report & Containment',
      symptoms: 'Sudden ceiling collapse or flooded floorboards from pressurized pipe freeze or joint rupture',
      typicalCost2026: '$280 - $680 (Containment & full insurance adjuster documentation packet)',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Chapter 6 & Georgia Insurance Commissioner Property Claims Standards'
    }
  ],
  'plumbing-repair': [
    {
      scenario: 'High Water Pressure PRV Valve Replacement & Pressure Calibration',
      symptoms: 'Loud pipe banging (water hammer), running toilets, street pressure over 90 PSI',
      typicalCost2026: '$380 - $680',
      turnaroundTime: '1.5 - 2.5 hours',
      codeCompliance: '2024 IPC Section 604.8 (Mandatory PRV when municipal main exceeds 80 PSI)'
    },
    {
      scenario: 'Water Hammer Arrestor Installation for Banging Laundry Pipes',
      symptoms: 'Severe metal hammering shockwaves in walls when washing machine valves snap shut',
      typicalCost2026: '$180 - $340',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Section 604.9 & ASSE 1010 Certified Water Hammer Arrestors'
    },
    {
      scenario: 'Corroded Main Quarter-Turn Brass Ball Valve Replacement',
      symptoms: 'Old gate valve handle spins freely without shutting off water during emergencies',
      typicalCost2026: '$240 - $460',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Section 606.1 (Full-way main shutoff valve accessibility)'
    },
    {
      scenario: 'Under-Sink Angle Stop Valve & Stainless Braided Supply Line Renewal',
      symptoms: 'Corrosion crust around chrome oval handles, dripping supply lines under vanity',
      typicalCost2026: '$140 - $280',
      turnaroundTime: '45 - 90 mins',
      codeCompliance: '2024 IPC Section 606.5 (Individual fixture shutoff valves required)'
    }
  ],
  'drain-cleaning': [
    {
      scenario: '4,000 PSI High-Pressure Hydro-Jetting with Root-Cutting Nozzle',
      symptoms: 'Full main sewer line backing up with invasive tree roots and heavy grease accumulation',
      typicalCost2026: '$450 - $750',
      turnaroundTime: '2 - 3 hours',
      codeCompliance: '2024 IPC Chapter 7 & City of Atlanta Sanitary Sewer Flow Standards'
    },
    {
      scenario: 'Main 4-Inch Sewer Lateral Heavy-Duty Mechanical Snake Clearing',
      symptoms: 'Slow drains throughout the entire ground floor accompanied by gurgling toilets',
      typicalCost2026: '$220 - $380',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Chapter 7 (Sanitary Drainage Pipe Clearing Standards)'
    },
    {
      scenario: 'Kitchen Sink Branch Drain Grease & Biofilm Clearing',
      symptoms: 'Kitchen sink filling with greasy water and emptying at less than 1 gallon per minute',
      typicalCost2026: '$140 - $260',
      turnaroundTime: '45 - 75 mins',
      codeCompliance: '2024 IPC Chapter 10 (Traps, Interceptors & Cleanout Access)'
    },
    {
      scenario: 'Bathroom Shower & Tub Hair Clog Extraction & P-Trap Sanitization',
      symptoms: 'Standing water around ankles during 5-minute shower, foul decaying sulfur odor',
      typicalCost2026: '$130 - $220',
      turnaroundTime: '45 mins',
      codeCompliance: '2024 IPC Section 1002 (Fixture Trap Seal Depth Standards)'
    },
    {
      scenario: 'Sewer Gas Odor Diagnostic Smoke Testing & Dry Trap Restoration',
      symptoms: 'Persistent sewage gas smell in bathroom, hallway, or laundry room with no visible leak',
      typicalCost2026: '$175 - $380',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: '2024 IPC Section 1002 (Fixture Trap Seal Depth & Sewer Gas Ingress Standards)'
    }
  ],
  'water-heater-repair': [
    {
      scenario: 'Gas Water Heater Thermocouple & Pilot Assembly Replacement',
      symptoms: 'Pilot light refuses to stay lit when releasing the knob; zero hot water in home',
      typicalCost2026: '$160 - $320',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 International Fuel Gas Code (IFGC) Section 614 & ANSI Z21.10.1'
    },
    {
      scenario: 'Electric Water Heater Dual Incoloy Heating Elements & Thermostats',
      symptoms: 'Water is lukewarm or runs cold after 3 minutes; circuit breaker trips periodically',
      typicalCost2026: '$190 - $380',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Chapter 5 & National Electrical Code (NEC) Article 422'
    },
    {
      scenario: 'Temperature & Pressure (T&P) Relief Valve Replacement & Copper Run',
      symptoms: 'Relief valve dripping scalding water continuously into drain pan or basement floor',
      typicalCost2026: '$180 - $340',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Section 504.6 (Relief valve discharge piping specifications)'
    },
    {
      scenario: 'Corroded Magnesium Sacrificial Anode Rod Extraction & Replacement',
      symptoms: 'Rotten egg sulfur odor in hot water taps, rusty orange tint in morning shower',
      typicalCost2026: '$175 - $320',
      turnaroundTime: '1 hour',
      codeCompliance: 'Manufacturer Cathodic Protection Guidelines & IPC Standards'
    },
    {
      scenario: 'Water Heater Kettling Popping Noise (Bottom Sediment Agitation Flush)',
      symptoms: 'Loud popping, knocking, or rumbling noises during heating cycle from hard mineral calcification',
      typicalCost2026: '$175 - $295',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: '2024 IPC Section 504.7 & Manufacturer Annual Descaling Protocol'
    }
  ],
  'water-heater-installation': [
    {
      scenario: '50-Gallon Atmospheric Gas Water Heater Replacement (Rheem Performance)',
      symptoms: 'Existing tank over 10 years old leaking from tank seam or severe interior rust decay',
      typicalCost2026: '$1,650 - $2,850',
      turnaroundTime: '3 - 5 hours',
      codeCompliance: '2024 IPC Chapter 5, Georgia Energy Code & Municipal Gas Permit'
    },
    {
      scenario: '50-Gallon High-Efficiency Electric Water Heater Installation',
      symptoms: 'Complete loss of heating capability, internal tank rupture in electric home',
      typicalCost2026: '$1,450 - $2,400',
      turnaroundTime: '3 - 4 hours',
      codeCompliance: '2024 IPC Chapter 5 & Georgia Energy Code Uniform Energy Factor (UEF)'
    },
    {
      scenario: 'Thermal Expansion Tank & Brass Ball Valve Code Retrofit',
      symptoms: 'Closed loop plumbing system with backflow preventer causing thermal pressure spikes',
      typicalCost2026: '$280 - $480',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Section 607.3 (Mandatory thermal expansion control in closed systems)'
    },
    {
      scenario: 'Gas Sediment Trap (Drip Leg) & Dielectric Union Retrofit',
      symptoms: 'Missing sediment leg allowing pipe debris into gas control valve, galvanic copper joints',
      typicalCost2026: '$140 - $280',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IFGC Section 408.4 (Sediment trap mandatory before burner)'
    }
  ],
  'tankless-water-heater-installation': [
    {
      scenario: 'Navien NPE-240A2 Condensing Tankless System Installation (199,000 BTU)',
      symptoms: 'High hot water demand home wanting endless hot water and 0.95+ UEF energy rating',
      typicalCost2026: '$3,200 - $5,400',
      turnaroundTime: '5 - 8 hours',
      codeCompliance: '2024 IPC Chapter 5 & IFGC (Direct-vent sealed combustion requirements)'
    },
    {
      scenario: 'Gas Supply Line Upsizing from 1/2-Inch to 3/4-Inch Black Iron',
      symptoms: 'Existing gas supply pipe too narrow to feed 199k BTU burner without flame starvation',
      typicalCost2026: '$650 - $1,450',
      turnaroundTime: '2 - 4 hours',
      codeCompliance: '2024 IFGC Table 402.4 (Gas pipe sizing for high-demand tankless appliances)'
    },
    {
      scenario: 'Direct-Vent Polypropylene (PVC/CPVC) Dual-Pipe Flue Penetration',
      symptoms: 'Condensing exhaust venting run through exterior wall or roof with acid condensate trap',
      typicalCost2026: '$380 - $850',
      turnaroundTime: '2 - 3 hours',
      codeCompliance: '2024 IFGC Section 503 & Georgia Mechanical Ventilation Code'
    },
    {
      scenario: 'Annual Recirculating Pump Vinegar Descaling & Heat Exchanger Flush',
      symptoms: 'Tankless heater displaying error codes (E11, 12) or cycling cold in shower',
      typicalCost2026: '$195 - $320',
      turnaroundTime: '1.5 hours',
      codeCompliance: 'Manufacturer Maintenance Protocols (Navien, Rinnai, Noritz) & Warranty Protection'
    }
  ],
  'sewer-repair': [
    {
      scenario: 'Trenchless CIPP Epoxy Sewer Pipe Lining (Structural Sleeve)',
      symptoms: 'Cracked, root-infested, or channeling cast-iron / clay sewer lateral under landscaping',
      typicalCost2026: '$160 - $240 per linear ft ($3,200 - $6,800 avg)',
      turnaroundTime: '1 day',
      codeCompliance: 'ASTM F1216 (Standard Practice for Rehabilitation of Pipelines via Inverted CIPP)'
    },
    {
      scenario: 'Exterior Two-Way Cleanout Installation to Finished Ground Grade',
      symptoms: 'No exterior sewer cleanout exists; plumbers forced to pull indoor toilets to snake',
      typicalCost2026: '$850 - $1,650',
      turnaroundTime: '3 - 5 hours',
      codeCompliance: '2024 IPC Section 708 (Cleanout access requirements for building sewers)'
    },
    {
      scenario: 'Sectional Excavation & Schedule 40 PVC Sewer Spot Repair',
      symptoms: 'Isolated root penetration or crushed bell joint in a 6-to-10-foot sewer section',
      typicalCost2026: '$1,200 - $2,600',
      turnaroundTime: '4 - 6 hours',
      codeCompliance: '2024 IPC Chapter 7 & Fernco Shielded Transition Coupling Mandate'
    },
    {
      scenario: 'High-Definition Digital Color Camera Inspection with USB Video Report',
      symptoms: 'Recurring monthly backups without clear diagnosis; pre-purchase home inspection',
      typicalCost2026: '$250 - $395',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: 'National Association of Sewer Service Companies (NASSCO) PACP Standards'
    }
  ],
  'sewer-line-replacement': [
    {
      scenario: 'Trenchless Hydraulic Pipe Bursting with Seamless HDPE 4-Inch Pipe',
      symptoms: 'Completely collapsed clay or rotted cast iron line under driveway, trees, or patio',
      typicalCost2026: '$4,200 - $8,900',
      turnaroundTime: '1 - 2 days',
      codeCompliance: 'ASTM F585 & City of Atlanta Watershed Sewer Replacement Regulations'
    },
    {
      scenario: 'Traditional Open-Trench Sewer Line Excavation & Bedding',
      symptoms: 'Shallow sewer lines in open yard with reverse slope (back-pitch) requiring grade releveling',
      typicalCost2026: '$3,800 - $7,500',
      turnaroundTime: '1 - 2 days',
      codeCompliance: '2024 IPC Section 704 (Minimum 1/4-inch per foot drainage slope standards)'
    },
    {
      scenario: 'Cast Iron to Schedule 40 PVC Transition at Foundation Footing',
      symptoms: 'Old cast iron rotted through where sewer exits concrete basement wall or crawl space',
      typicalCost2026: '$1,400 - $2,800',
      turnaroundTime: '4 - 6 hours',
      codeCompliance: '2024 IPC Section 705 (Approved mechanical sleeve transitions)'
    },
    {
      scenario: 'Municipal City Sewer Main Tie-In & Tap Verification',
      symptoms: 'Connecting new residential lateral to City of Atlanta or DeKalb County sewer main',
      typicalCost2026: '$1,800 - $3,500',
      turnaroundTime: '1 day',
      codeCompliance: 'Municipal Utility Department Tap Permit & Video Inspection Verification'
    }
  ],
  'leak-detection': [
    {
      scenario: 'Acoustic Electronic Underslab Leak Pinpointing',
      symptoms: 'Warm floor spots, hissing sound in floorboards, spinning water meter dial',
      typicalCost2026: '$350 - $550',
      turnaroundTime: '1.5 - 2.5 hours',
      codeCompliance: '2024 IPC Section 603 & Non-Destructive Structural Foundation Protocols'
    },
    {
      scenario: 'Thermal Infrared Imaging & Moisture Mapping for Hidden Wall Leaks',
      symptoms: 'Peeling paint, musty mildew odor, damp drywall with no visible pipe origin',
      typicalCost2026: '$275 - $450',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: 'FLIR Certified Thermal Thermography & IICRC S500 Water Damage Standards'
    },
    {
      scenario: 'Tracer Gas (Nitrogen / Hydrogen) Pressure Decay Leak Isolation',
      symptoms: 'Extremely tiny micro-pinhole leaks dropping 2–5 PSI overnight inside deep concrete',
      typicalCost2026: '$450 - $750',
      turnaroundTime: '2 - 3 hours',
      codeCompliance: 'EPA Safe Drinking Water Testing & Non-Toxic Diagnostic Gas Standards'
    },
    {
      scenario: 'Municipal Water Meter Low-Flow Registration & Static Pressure Test',
      symptoms: 'City water bill doubled or tripled with no running toilets or visible leaks',
      typicalCost2026: '$120 - $220',
      turnaroundTime: '45 mins',
      codeCompliance: 'City of Atlanta Watershed Management Leak Adjustment Form Certification'
    },
    {
      scenario: 'Crawl Space Standing Water Differential Diagnostic (Supply Leak vs Red Clay Seepage)',
      symptoms: 'Water pooling beneath house, wet floor joists, musty crawlspace odor, spinning water meter dial',
      typicalCost2026: '$250 - $480',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Section 305.4 (Crawl Space Plumbing Protection Standards)'
    }
  ],
  'pipe-repair': [
    {
      scenario: 'Pinhole Copper Pipe Leak Repair with ProPress Brass Couplings',
      symptoms: 'Spray of water or steady drip from overhead crawlspace or basement ceiling copper pipe',
      typicalCost2026: '$220 - $420',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Section 605.14 & Viega ProPress Flame-Free Certification'
    },
    {
      scenario: 'Frost-Proof Outdoor Hose Bibb (Woodford Model 19) Replacement',
      symptoms: 'Outdoor spigot sprays water inside basement wall or crawlspace when turned on',
      typicalCost2026: '$240 - $480',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Section 608.16.4.2 (Anti-siphon freeze-proof outdoor hydrants)'
    },
    {
      scenario: 'Corroded Galvanized Nipple Replacement with Lead-Free Brass',
      symptoms: 'Rust encrustation where galvanized nipple connects copper lines, rusty hot water',
      typicalCost2026: '$180 - $340',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Section 605.24 (Dielectric fittings between dissimilar metals)'
    },
    {
      scenario: 'Overhead Attic PEX-a Pipe Reroute Bypassing Failed Underslab Line',
      symptoms: 'Copper line under concrete slab leaking, rerouted overhead through attic insulation',
      typicalCost2026: '$1,200 - $2,800',
      turnaroundTime: '4 - 6 hours',
      codeCompliance: '2024 IPC Chapter 6 & Uponor ProPEX Expansion Pipe Standards'
    }
  ],
  'repiping': [
    {
      scenario: 'Complete Polybutylene ("Quest") Whole-Home Repiping with Uponor PEX-a',
      symptoms: 'Blue yard pipes or gray interior PB pipes flaking, micro-fracturing, insurance cancellation risk',
      typicalCost2026: '$3,800 - $8,200',
      turnaroundTime: '2 - 4 days',
      codeCompliance: '2024 IPC Chapter 6, ASTM F1960 Expansion & Georgia Municipal Repiping Permit'
    },
    {
      scenario: 'Historic Home Galvanized Steel Pipe Whole-House Repiping',
      symptoms: 'Pre-1970 Atlanta home with severely restricted flow, yellow rust water, corroding pipes',
      typicalCost2026: '$4,500 - $9,800',
      turnaroundTime: '3 - 5 days',
      codeCompliance: '2024 IPC Table 605.4 (Lead-free potable water distribution systems)'
    },
    {
      scenario: 'Centralized Manifold Plumbing System Installation (Home Run)',
      symptoms: 'Installing home-run PEX distribution manifold with individual fixture shutoff levers',
      typicalCost2026: '$950 - $1,850',
      turnaroundTime: '4 - 6 hours',
      codeCompliance: '2024 IPC Section 604.10 (Manifold plumbing distribution system standards)'
    },
    {
      scenario: 'Post-Repipe Drywall Patching & Finish Painting Allowance',
      symptoms: 'Precision drywall repair, taping, texturing, and paint matching after whole-house repipe',
      typicalCost2026: '$800 - $1,800',
      turnaroundTime: '2 days',
      codeCompliance: 'Georgia Building Code Wall Fire-Rating & Vapor Retarder Restoration'
    }
  ],
  'toilet-repair': [
    {
      scenario: 'Wax Ring Replacement & Closet Flange Reinforcement',
      symptoms: 'Water leaking onto bathroom tile floor around toilet base, rocking bowl, sewer odor',
      typicalCost2026: '$180 - $340',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: '2024 IPC Section 405.4.1 (Floor flanges and watertight gas-tight seals)'
    },
    {
      scenario: 'Fluidmaster High-Performance Fill Valve & Korky Flapper Overhaul',
      symptoms: 'Toilet continuously hissing/running water, high water bill, slow tank refill',
      typicalCost2026: '$120 - $220',
      turnaroundTime: '45 mins',
      codeCompliance: '2024 IPC Section 425.3 (Anti-siphon ballcock fill valve standards)'
    },
    {
      scenario: 'Toilet Gurgling & Bubbling Rooftop Vent Stack Augering',
      symptoms: 'Toilet bubbles or belches sewer gas when shower drains or washing machine empties',
      typicalCost2026: '$175 - $350',
      turnaroundTime: '1 - 2 hours',
      codeCompliance: '2024 IPC Chapter 9 (Vent sizing and atmospheric trap seal protection)'
    },
    {
      scenario: 'ADA Compliant Chair-Height 1.28 GPF WaterSense Toilet Replacement',
      symptoms: 'Cracked porcelain bowl, outdated 3.5 GPF water-wasting toilet from 1980s',
      typicalCost2026: '$380 - $680 (Including new Kohler/Toto toilet fixture and haul-away)',
      turnaroundTime: '1.5 - 2 hours',
      codeCompliance: 'Georgia Water Stewardship Act (Mandatory ≤1.28 GPF high-efficiency toilets)'
    },
    {
      scenario: 'Bidet Toilet Seat Installation with Metal T-Valve & Backflow Prevention',
      symptoms: 'Upgrading toilet with electronic heated bidet seat; requires leak-free brass tee supply hookup and backflow compliance',
      typicalCost2026: '$175 - $320',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Section 424.1 & ASSE 1006 (Backflow Prevention for Bidet Fixtures)'
    }
  ],
  'garbage-disposal-repair': [
    {
      scenario: 'Jammed Impeller Flywheel Manual De-Jamming & Object Extraction',
      symptoms: 'Disposal hums when turned on but flywheel will not rotate; red reset button trips',
      typicalCost2026: '$110 - $185',
      turnaroundTime: '30 - 45 mins',
      codeCompliance: '2024 IPC Section 413 & Manufacturer Flywheel Clearance Guidelines'
    },
    {
      scenario: 'InSinkErator 3/4 HP Evolution Compact Disposal Installation',
      symptoms: 'Motor burned out, internal water leak rotting bottom of kitchen sink cabinet',
      typicalCost2026: '$320 - $550 (Includes heavy-duty disposal unit, mounting & plumbing)',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: '2024 IPC Section 413.1 & National Electrical Code Appliance Disconnect'
    },
    {
      scenario: 'Dishwasher Drain Hose Connection & Knockout Plug Extraction',
      symptoms: 'New disposal installed by homeowner; dishwasher now backing up with dirty water',
      typicalCost2026: '$120 - $195',
      turnaroundTime: '30 mins',
      codeCompliance: '2024 IPC Section 802.1.6 (Dishwasher waste discharge and air gaps)'
    },
    {
      scenario: 'Sink Flange Rebedding with Plumber\'s Putty & New Rubber Splash Guard',
      symptoms: 'Water leaking around sink rim opening into lower wooden cabinet shelf',
      typicalCost2026: '$130 - $210',
      turnaroundTime: '45 mins',
      codeCompliance: '2024 IPC Chapter 4 (Fixtures, Faucets & Fixture Fittings)'
    }
  ],
  'sump-pump-repair': [
    {
      scenario: 'Zoeller M53 Cast-Iron 1/2 HP Submersible Sump Pump Installation',
      symptoms: 'Pump failing to turn on, burning motor smell, rainwater pooling on basement floor',
      typicalCost2026: '$450 - $850',
      turnaroundTime: '1.5 - 2.5 hours',
      codeCompliance: '2024 IPC Chapter 11 (Storm Drainage & Sump Pump Lift Stations)'
    },
    {
      scenario: 'Dual-Pump Auxiliary Battery-Backup Sump Pump System Installation',
      symptoms: 'Frequent Atlanta thunderstorm power outages causing basement flooding risks',
      typicalCost2026: '$1,250 - $2,400',
      turnaroundTime: '3 - 4 hours',
      codeCompliance: '2024 IPC Chapter 11 & NFPA Electrical Secondary Emergency Pumping'
    },
    {
      scenario: 'Silent Dual-Check Valve & 1.5-Inch PVC Discharge Line Upgrade',
      symptoms: 'Loud loud thumping clunk whenever sump pump shuts off (water hammer backflow)',
      typicalCost2026: '$180 - $340',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Section 1101.5.1 (Check valves required on all pump discharges)'
    },
    {
      scenario: 'Basement Sewage Ejector Pump & Heavy-Duty Grinder Basin Replacement',
      symptoms: 'Basement bathroom toilet and shower unable to drain; ejector pit alarm beeping',
      typicalCost2026: '$950 - $1,850',
      turnaroundTime: '3 - 5 hours',
      codeCompliance: '2024 IPC Section 712 (Sewage pumps and ejectors sealed gas-tight requirements)'
    }
  ],
  'commercial-plumbing': [
    {
      scenario: 'Annual Commercial Backflow Preventer Testing & EPD Certification',
      symptoms: 'Annual municipal testing notice from City of Atlanta Watershed or DeKalb County',
      typicalCost2026: '$150 - $275 (Test & report submission)',
      turnaroundTime: '1 hour',
      codeCompliance: 'Georgia EPD Rule 391-3-5 & City of Atlanta Cross-Connection Control Mandate'
    },
    {
      scenario: 'Restaurant Commercial Grease Trap (FOG) Hydro-Jetting & Inflow Sanitization',
      symptoms: 'Kitchen line backing up during peak dinner service; foul odor in dining room',
      typicalCost2026: '$450 - $950',
      turnaroundTime: '2 - 3 hours',
      codeCompliance: 'City of Atlanta Fats, Oils, and Grease (FOG) Ordinance & 2024 IPC Section 1003'
    },
    {
      scenario: 'Commercial High-Rise Vertical Drainage Stack Mechanical Descaling',
      symptoms: 'Multi-story office or condo building experiencing sluggish drains on lower floors',
      typicalCost2026: '$850 - $2,200',
      turnaroundTime: '4 - 8 hours',
      codeCompliance: '2024 IPC Chapter 7 (Sanitary Drainage Stacks and Building Drains)'
    },
    {
      scenario: 'Commercial Flushometer Diaphragm Rebuild (Sloan Royal / Zurn)',
      symptoms: 'Commercial urinal or water closet continuously flushing without shutting off',
      typicalCost2026: '$160 - $290 per fixture',
      turnaroundTime: '45 mins',
      codeCompliance: '2024 IPC Section 425.2 (Flushometer valve vacuum breaker standards)'
    }
  ],
  'gas-line-repair': [
    {
      scenario: 'Electronic Gas Sniffer Leak Pinpointing & Soap Bubble Decay Test',
      symptoms: 'Rotten egg sulfur smell near furnace or water heater; gas meter shut off by utility',
      typicalCost2026: '$220 - $480',
      turnaroundTime: '1.5 - 2.5 hours',
      codeCompliance: '2024 IFGC Section 406 (Gas piping pressure testing & inspection criteria)'
    },
    {
      scenario: 'Threaded Black Iron Gas Pipe Section Replacement & Gas Permitting',
      symptoms: 'Corroded gas line fitting leaking in crawlspace or basement; failing 15 PSI test',
      typicalCost2026: '$350 - $850',
      turnaroundTime: '2 - 4 hours',
      codeCompliance: '2024 IFGC Section 403 (Approved steel, iron, and CSST gas piping materials)'
    },
    {
      scenario: 'Dedicated 3/4-Inch Gas Supply Run for High-BTU Tankless Water Heater',
      symptoms: 'Upgrading from tank to tankless heater; extending new gas line from meter to unit',
      typicalCost2026: '$750 - $1,650',
      turnaroundTime: '3 - 5 hours',
      codeCompliance: '2024 IFGC Table 402.4 & Georgia Gas Authority Sizing Standards'
    },
    {
      scenario: 'Gas Appliance Safety Shutoff Valve & Flexible Stainless Connector',
      symptoms: 'Old rigid gas pipe attached to range or dryer without accessible emergency shutoff',
      typicalCost2026: '$175 - $320',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IFGC Section 411.1 (Appliance shutoff valve and connector length rules)'
    }
  ],
  'bathroom-plumbing': [
    {
      scenario: 'Shower Pressure-Balancing Anti-Scald Rough-In Valve Replacement',
      symptoms: 'Shower water goes scalding hot when toilet flushes; handle drips continuously',
      typicalCost2026: '$380 - $750',
      turnaroundTime: '2 - 3 hours',
      codeCompliance: '2024 IPC Section 424.3 & ASSE 1016 (Anti-scald shower valve temperature limits)'
    },
    {
      scenario: 'Bathroom Vanity Double-Sink Rough-In & Dual P-Trap Assembly',
      symptoms: 'Remodeling single vanity to double sink; extending water supply and drain rough-ins',
      typicalCost2026: '$450 - $950',
      turnaroundTime: '3 - 4 hours',
      codeCompliance: '2024 IPC Chapter 9 (Individual fixture venting and trap-to-vent distances)'
    },
    {
      scenario: 'Freestanding Soaker Tub Floor Rough-In with Island Tub Drain Kit',
      symptoms: 'Installing modern freestanding soaking tub over tile or slab without visible piping',
      typicalCost2026: '$550 - $1,150',
      turnaroundTime: '3 - 4 hours',
      codeCompliance: '2024 IPC Section 407 (Bathtubs, overflows, and trap connections)'
    },
    {
      scenario: 'Tile Surround Moisture Barrier Leak Isolation & Shower Pan Test',
      symptoms: 'Water leaking through downstairs ceiling only when upstairs shower is running',
      typicalCost2026: '$250 - $480',
      turnaroundTime: '1.5 - 2 hours',
      codeCompliance: '2024 IPC Section 417.5.2 (Shower liner watertight flood testing standards)'
    }
  ],
  'kitchen-plumbing': [
    {
      scenario: 'Dual-Bowl Kitchen Sink Heavy-Duty Brass Strainer Basket Renewal',
      symptoms: 'Water dripping under sink whenever sink is filled with dishwater; rusted locknut',
      typicalCost2026: '$140 - $260',
      turnaroundTime: '1 hour',
      codeCompliance: '2024 IPC Chapter 4 & Certified Food-Grade Plumber\'s Putty Sealing'
    },
    {
      scenario: 'Braided Stainless Steel Refrigerator Ice Maker Supply Line Run',
      symptoms: 'Old plastic 1/4-inch tubing brittle and leaking behind refrigerator onto hardwood',
      typicalCost2026: '$160 - $310',
      turnaroundTime: '1 - 1.5 hours',
      codeCompliance: '2024 IPC Section 605 (Approved water supply materials & brass ball shutoff)'
    },
    {
      scenario: 'Dishwasher Air Gap or High-Loop Drain Hose Code Installation',
      symptoms: 'Dirty sink water siphoning back into clean dishwasher tub; foul standing water',
      typicalCost2026: '$120 - $220',
      turnaroundTime: '45 mins',
      codeCompliance: '2024 IPC Section 802.1.6 (Anti-siphon high loop requirement in Georgia)'
    },
    {
      scenario: 'Pot Filler Faucet Wall Rough-In with Dedicated Brass Shutoff',
      symptoms: 'Running cold water line inside backsplash wall above stove for luxury pot filler',
      typicalCost2026: '$480 - $950',
      turnaroundTime: '2 - 4 hours',
      codeCompliance: '2024 IPC Chapter 6 & Secure Wall Block Anchoring Standards'
    }
  ]
};

export const SERVICE_LONG_TAIL_FAQS: Record<string, LongTailFAQItem[]> = {
  'emergency-plumbing': [
    {
      question: 'Who is responsible for fixing a water line leak between the street meter and my house in Atlanta?',
      answer: 'Under City of Atlanta Department of Watershed Management and DeKalb County Watershed rules, the property owner is 100% legally and financially responsible for all underground piping running from the outlet side of the municipal street meter box all the way into the home foundation. The city is only responsible for the water main under the roadway and the meter itself.'
    },
    {
      question: 'Can a licensed plumber legally turn off water at the City of Atlanta street curb meter box?',
      answer: 'Yes. State of Georgia licensed Master Plumbers are authorized to operate the municipal curb stop valve using a specialized T-handle curb key during active flooding emergencies to prevent severe structural damage. We also inspect the meter for continuous registration to confirm whether underground supply lines are leaking.'
    },
    {
      question: 'Will Georgia homeowners insurance cover emergency plumbing repairs and water damage?',
      answer: 'Most standard HO-3 homeowner insurance policies in Georgia cover secondary water damage resulting from sudden and accidental pipe ruptures (such as ruined drywall, subfloors, and ceilings). However, insurance typically does not pay for the plumbing pipe itself if failure was caused by long-term wear, rust, or lack of maintenance. We provide detailed photographic reports and itemized invoices for your insurance adjuster.'
    }
  ],
  'plumbing-repair': [
    {
      question: 'Why does my Atlanta municipal water pressure spike over 90 to 120 PSI?',
      answer: 'Metro Atlanta features hilly topography and high municipal pumping pressures required to supply fire hydrants and multi-story commercial zones. Without a calibrated, functioning Pressure Reducing Valve (PRV) on your main supply line, street pressure will degrade appliance solenoids, rupture toilet fill valves, and cause premature water heater failure.'
    },
    {
      question: 'What is the humming or vibrating noise in my pipes when taps run?',
      answer: 'A humming, singing, or vibrating sound is almost always caused by a loose internal washer or failing rubber diaphragm inside a Pressure Reducing Valve (PRV) or fixture stop valve. As high-velocity water passes through the restricted opening, it creates high-frequency harmonic flutter that echoes through copper and PEX piping.'
    }
  ],
  'drain-cleaning': [
    {
      question: 'Is chemical Drano or Liquid-Plumr safe for older Atlanta cast iron or PVC pipes?',
      answer: 'No. Licensed Georgia Master Plumbers strongly advise against chemical drain openers. Drano and similar caustic lye or acid products create exothermic chemical reactions exceeding 140°F that soften PVC glue joints, crack porcelain toilet bowls, and accelerate corrosion in vintage cast-iron pipes. Mechanical snaking or hydro-jetting physically removes the clog without destroying your pipes.'
    },
    {
      question: 'What is the difference between clearing a cleanout and snaking through an indoor toilet?',
      answer: 'An outdoor cleanout provides direct ground-level access into the full 4-inch diameter main sewer lateral, allowing our plumbers to run heavy commercial cutter blades and hydro-jetters. Snaking through an indoor toilet or shower drain restricts cable size to 1.5–2 inches, which can only clear minor localized fixture clogs.'
    },
    {
      question: 'Why does my house smell like sewage even when there is no visible plumbing leak?',
      answer: 'A persistent sewer smell inside the home without visible moisture is almost always caused by a dry fixture P-trap (allowing sewer gas to bypass the water seal), a cracked or deteriorated wax ring beneath a rocking toilet, or an unvented / cracked cast-iron vent stack inside wall framing. Professional smoke testing introduces harmless artificial fog into the drainage system to instantly pinpoint microscopic air leaks.'
    }
  ],
  'water-heater-repair': [
    {
      question: 'Why is my hot water heater making a loud popping or boiling kettle sound?',
      answer: 'Popping, knocking, or rumbling sounds indicate heavy calcium and lime mineral sediment accumulation at the bottom of the tank. Water trapped beneath the dense sediment layer overheats, boils into steam bubbles, and violent pop explosions occur against the steel tank floor. An immediate professional flush and chemical descaling is required to prevent tank cracking.'
    },
    {
      question: 'What size thermal expansion tank do I need for a 50-gallon water heater in Georgia?',
      answer: 'For a standard 50-gallon residential water heater with incoming water pressure calibrated between 50 and 60 PSI, a 2-gallon or 4.5-gallon thermal expansion tank (such as an Amtrol Extrol or Watts DET) is required by Section 607.3 of the 2024 International Plumbing Code (IPC).'
    },
    {
      question: 'What causes a gas water heater pilot light to keep going out in Atlanta homes?',
      answer: 'The most common culprits are a heavily soot-coated or failing thermocouple generating less than the required 20 millivolts DC, a clogged pilot burner orifice restricting gas flow, an obstructed air intake screen at the tank base, or negative house pressure creating a chimney downdraft through the flue. Master plumbers test thermocouple voltage with a multimeter before replacing the assembly.'
    }
  ],
  'tankless-water-heater-installation': [
    {
      question: 'What size gas line is required for a 199,000 BTU tankless water heater in Atlanta?',
      answer: 'Most high-capacity condensing tankless water heaters (like Navien NPE-240A or Rinnai RU199i) demand up to 199,000 BTU/hr at peak demand. Under the 2024 International Fuel Gas Code, this typically requires a dedicated 3/4-inch or 1-inch black iron gas supply line directly from the gas meter, rather than the 1/2-inch line used by older tank heaters.'
    },
    {
      question: 'How does Atlanta winter ground water temperature affect tankless GPM output?',
      answer: 'In Metro Atlanta, incoming municipal ground water drops to approximately 45°F to 48°F between December and February. To heat 48°F water up to a comfortable 120°F shower temperature requires a massive 72°F temperature rise (ΔT). A 199k BTU unit produces approximately 4.5 to 5.2 gallons per minute (GPM) during winter—enough to run two simultaneous hot showers.'
    }
  ],
  'sewer-repair': [
    {
      question: 'How does trenchless CIPP pipe lining work without tearing up my driveway or lawn?',
      answer: 'Cured-in-Place Pipe (CIPP) is a trenchless rehabilitation method where an epoxy-saturated felt tube is inverted into your existing damaged sewer pipe through a small exterior cleanout. Once inflated and cured using steam or ambient heat, it forms a rock-hard, jointless, root-proof structural "pipe within a pipe" with an ASTM-rated 50+ year lifespan.'
    },
    {
      question: 'Are sewer line tree root blockages covered under Georgia homeowners insurance?',
      answer: 'Standard Georgia homeowners insurance policies almost universally exclude gradual tree root infiltration and pipe deterioration because they consider it deferred home maintenance. However, if you have added an optional "Water and Sewer Line Backup Endorsement" or "Service Line Coverage" rider, lateral repairs and cleanup may be covered.'
    }
  ],
  'leak-detection': [
    {
      question: 'How do acoustic electronic sensors find pinhole copper leaks under concrete slabs?',
      answer: 'When pressurized water (typically 50–75 PSI) escapes through a microscopic pinhole in an underslab pipe, it generates a distinctive high-frequency friction hiss. Our master plumbers use ground microphones and frequency-filtered acoustic amplifiers to map sound intensity across the floor surface, pinpointing the leak location within inches without drilling exploratory holes.'
    },
    {
      question: 'Why is my water meter dial spinning when all faucets and toilets are shut off?',
      answer: 'If the low-flow indicator triangle or digital dial on your street meter is continuously registering flow while every indoor fixture, toilet valve, and irrigation zone is shut, pressurized water is actively escaping somewhere between the meter and your home. This is the classic indicator of an underground service line break or concrete slab foundation leak.'
    },
    {
      question: 'How do I tell if standing water in my crawl space is a plumbing leak or groundwater runoff?',
      answer: 'First, test the puddle water using a municipal chlorine test strip. Treated tap water contains measurable chlorine residual, whereas groundwater from Georgia red clay soil contains zero chlorine. Second, check your street water meter while all faucets and toilets are shut off; if the flow indicator dial or triangle is spinning, you have an active pressurized supply line leak.'
    }
  ],
  'repiping': [
    {
      question: 'Why are Georgia insurance companies refusing to insure homes with polybutylene pipes?',
      answer: 'Polybutylene (PB) plumbing was widely installed across Metro Atlanta subdivisions between 1978 and 1995. Municipal chlorine disinfectants cause the plastic pipe walls and acetal fittings to become brittle, resulting in catastrophic spontaneous ruptures. Due to billions in class-action claims, most insurance underwriters now refuse coverage or charge exorbitant surcharges until PB pipes are completely replaced with PEX-a or copper.'
    },
    {
      question: 'What is the difference between PEX-A (expansion) and PEX-B (crimp) for Georgia repiping?',
      answer: 'PEX-A (Uponor ProPEX) is manufactured using the Engel method, creating high thermal and pressure memory. Fittings expand and contract over cold water, offering maximum flow capacity and superior freeze resistance. PEX-B uses mechanical metal crimp rings that slightly restrict internal pipe diameter at every joint. At Atlanta Plumbing, we exclusively install commercial-grade Uponor PEX-a for whole-home repipes.'
    }
  ],
  'toilet-repair': [
    {
      question: 'Why does my toilet bubble or gurgle when the bathtub or shower drains?',
      answer: 'Toilet bubbling during shower drainage is a textbook sign of atmospheric venting failure. Either your rooftop plumbing vent stack is blocked (by leaves, twigs, or bird nests), or your main sewer line has a partial obstruction downline. As water drains, trapped air cannot escape through the vent, so it forces its way backward through your toilet\'s P-trap seal.'
    },
    {
      question: 'What causes ghost flushing where the toilet refills randomly in the middle of the night?',
      answer: 'Ghost flushing is caused by a slow, silent water leak past the rubber flapper or flush valve seal at the bottom of the tank into the bowl. As the tank water level drops below the fill line, the float drops, triggering the fill valve to run for 10–15 seconds to replenish the tank. Replacing the worn flapper with a chlorine-resistant silicone seal resolves the issue.'
    },
    {
      question: 'What plumbing and electrical codes apply to installing an electronic bidet toilet seat in Georgia?',
      answer: 'Under Section 424.1 of the 2024 International Plumbing Code (IPC), bidet attachments must feature an ASSE 1006 approved backflow prevention device or integral vacuum breaker to prevent toilet bowl water from siphoning into the potable water supply. Furthermore, National Electrical Code (NEC) Article 210 requires a dedicated 120V 15A or 20A GFCI-protected electrical receptacle installed within 3 to 4 feet of the toilet.'
    }
  ],
  'sump-pump-repair': [
    {
      question: 'Why does my basement sump pump run continuously even when it is not raining in Atlanta?',
      answer: 'Continuous sump pump operation is typically caused by a stuck mechanical float switch pinned against the basin wall, a failing check valve allowing pumped water to fall back into the pit, or a high local underground water table in Georgia red clay soil. Running non-stop will overheat the motor windings within 24–48 hours, causing pump burnout.'
    }
  ],
  'gas-line-repair': [
    {
      question: 'What should I do immediately if I smell rotten eggs near my gas water heater or furnace?',
      answer: 'Natural gas is odorless, so utility companies add Mercaptan (a harmless chemical smelling like rotten eggs or sulfur) to alert you to leaks. If you smell gas: 1) Do not touch any light switches, electrical appliances, or landline phones. 2) Evacuate all occupants and pets immediately. 3) Call Atlanta Gas Light (AGL) at 877-427-4321 from outside, then call our licensed master plumbers for emergency repair.'
    }
  ]
};
