import { ServiceItem } from '../types';
import { SERVICE_REPAIR_SCENARIOS, SERVICE_LONG_TAIL_FAQS } from './serviceScenariosData';

const RAW_SERVICES_DATA: ServiceItem[] = [
  {
    id: 'emergency-plumbing',
    slug: 'emergency-plumbing',
    title: 'Emergency Plumbing Service Atlanta GA',
    h1Header: 'Emergency Plumbing Services & Same-Day Crisis Dispatch in Atlanta, GA',
    metaTitle: 'Emergency Plumber in Atlanta | 24/7 Plumbing, Free Quote',
    metaDescription: 'Urgent 24/7 emergency plumbing services in Atlanta: 25–35 min dispatch for burst pipes, sewage backups & active leaks. Free written quote: (877) 549-0728.',
    shortDescription: 'Rapid 24/7 emergency plumbing dispatch across Metro Atlanta. On-site in 25–35 minutes for burst pipes, sewage backups, and major leaks.',
    category: 'emergency',
    iconName: 'AlertTriangle',
    avgResponseTime: '25–35 mins',
    overview: `When a plumbing disaster strikes in your Atlanta home or business, every minute counts. Water from a burst pipe or sewage backing up into your bathroom can cause thousands of dollars in structural damage and health hazards in less than an hour. Atlanta Plumbing Services provides 24-hour emergency plumbing service across Fulton, DeKalb, and surrounding Metro Atlanta counties.

Our fleet of mobile service vans is stationed throughout Atlanta—from Buckhead and Midtown to Decatur and Sandy Springs. Each vehicle is equipped as a warehouse on wheels with heavy-duty drain augers, hydro-jetting machinery, digital pipe cameras, and high-grade copper and PEX pipe inventory. When you call (877) 549-0728, a master licensed plumber is immediately dispatched to protect your property.`,
    commonProblems: [
      'Burst or frozen water pipes leaking under floors or inside walls',
      'Severe main sewer line backups causing toilet and drain overflows',
      'Gas pipe leaks or strong natural gas odors near appliances',
      'Water heater tank rupture pouring hot water into basements',
      'Uncontrollable commercial building water leaks shutting down operations'
    ],
    symptoms: [
      'Sudden loss of water pressure accompanied by gushing water sounds',
      'Water pooling quickly on hardwood floors, ceilings, or crawlspaces',
      'Sewage bubbling up into bathtubs or shower drains when toilets flush',
      'Continuous running water sound when all faucets and appliances are turned off',
      'Strong sulfur or rotten egg odor near gas water heaters or gas lines'
    ],
    causes: [
      'Rapid temperature drops in Metro Atlanta causing uninsulated pipes to freeze and burst',
      'Tree root intrusion from Atlanta\'s dense oak and pine canopy penetrating aging sewer pipes',
      'Corrosion and mineral scale buildup in legacy galvanized steel or cast iron plumbing',
      'Excessive municipal water pressure spikes over 80 PSI bursting weak fittings',
      'Catastrophic tank corrosion in water heaters over 10-12 years old'
    ],
    repairProcess: [
      { step: 1, title: 'Immediate Phone Triage & Main Water Shutoff', description: 'Our emergency dispatcher guides you step-by-step to shut off your main water valve or gas line while our mobile plumber speeds to your location.' },
      { step: 2, title: 'On-Site Diagnostic & Safety Isolation', description: 'Upon arrival within 25–35 minutes, we perform immediate pressure checks, containment, and camera inspection to identify the exact origin of the disaster.' },
      { step: 3, title: 'Clear Written Estimate', description: 'We present a clear, itemized written scope of work before starting any emergency repair.' },
      { step: 4, title: 'Precision Emergency Repair', description: 'Our licensed technicians perform complete repair, pipe replacement, or line clearing using commercial grade equipment.' },
      { step: 5, title: 'Cleanup, Testing & Prevention Guidance', description: 'We pressure-test the entire system, ensure zero leaks, sanitize affected areas, and provide insurance claims documentation.' }
    ],
    pricingFactors: [
      'Severity and physical accessibility of the burst pipe or backup',
      'Need for heavy specialized equipment (e.g. hydro-jetter or trenchless sewer pull)',
      'Volume of replacement pipe, valves, or fixtures required',
      'Water damage mitigation or electrical isolation safety protocols'
    ],
    whyChooseUs: [
      'True 24/7/365 live dispatcher line answered by local Atlanta staff',
      'Average arrival time under 30-45 minutes throughout Metro Atlanta',
      'Georgia State-Licensed Master Plumbers with full commercial liability insurance',
      'Clear itemized written estimates provided before work begins'
    ],
    faqs: [
      {
        question: 'How fast can an emergency plumber arrive at my Atlanta home?',
        answer: 'Our average emergency dispatch arrival time is 30 to 45 minutes across Atlanta including Midtown, Buckhead, Decatur, Sandy Springs, and Roswell.'
      },
      {
        question: 'What should I do first if my pipe bursts in Atlanta?',
        answer: 'Locate your main water shutoff valve immediately—usually located near your water meter at the front curb or where the main line enters your home/basement—and turn it clockwise to stop incoming water. Then call us immediately at (877) 549-0728.'
      },
      {
        question: 'Do you charge extra for late-night or weekend emergency calls?',
        answer: 'At Atlanta Plumbing Services, every visit starts with an on-site diagnostic assessment and a clear, itemized written scope of work before any repair begins.'
      },
      {
        question: 'Sewage backup: who should I call first in Atlanta, GA?',
        answer: 'If raw sewage is backing up into your drains, call a Georgia State-Licensed 24/7 emergency plumber at (877) 549-0728 first to clear your private sewer lateral and inspect with an HD camera. If multiple neighboring homes are backing up or street manholes are overflowing, also report a municipal main blockage to City of Atlanta Watershed Management (404-546-0311 / ATL311) or your county water/sewer authority, and call a certified cleanup team for biohazard sanitization.'
      }
    ],
    relatedServiceSlugs: ['leak-detection', 'pipe-repair', 'sewer-repair', 'water-heater-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Emergency 24/7 Atlanta plumber repairing a burst water pipe under a sink with professional tools'
  },
  {
    id: 'plumbing-repair',
    slug: 'plumbing-repair',
    title: 'General Plumbing Repair Atlanta GA',
    h1Header: 'Licensed General Plumbing Repair in Atlanta, GA',
    metaTitle: 'Plumbing Repair Atlanta GA | Same-Day Leak & Pipe Fixes',
    metaDescription: 'Need same-day plumbing repair in Atlanta for leaking valves, low water pressure & banging pipes? Written on-site quotes before work starts: (877) 549-0728.',
    shortDescription: 'Comprehensive residential and commercial plumbing repairs in Atlanta. Experienced master plumbers for fixture leaks, pipe noise, pressure issues, and upgrades.',
    category: 'residential',
    iconName: 'Wrench',
    avgResponseTime: 'Same Day Service',
    overview: `Atlanta Plumbing Services is your trusted local source for high-quality residential and commercial plumbing repairs. Whether you are dealing with low water pressure in Buckhead, a noisy pipe in Virginia-Highland, or leaking valves in a Downtown commercial space, our Georgia licensed master plumbers deliver permanent solutions.

We don't do temporary patches. We diagnose root causes using advanced acoustic leak detectors, digital video camera scopes, and water quality analyzers. Every repair is executed according to current Georgia State Plumbing Code standards, ensuring your home remains safe, efficient, and up to code.`,
    commonProblems: [
      'Leaking supply lines under kitchen sinks and bathroom vanities',
      'Low municipal or home water pressure causing weak shower flow',
      'Banging or clanging pipes (water hammer) during appliance cycles',
      'Faulty pressure reducing valves (PRV) causing fixture strain',
      'Corroded shutoff valves frozen in the open position'
    ],
    symptoms: [
      'Unexplained increases in your monthly City of Atlanta water bill',
      'Damp spots, discolored drywall, or peeling paint near plumbing runs',
      'Whistling, humming, or knocking sounds inside walls when taps turn on',
      'Discolored, rust-tinted, or foul-smelling tap water',
      'Fixtures continuously dripping despite handles being tightly shut'
    ],
    causes: [
      'Wear and tear on rubber washers, O-rings, and ceramic cartridges inside valves',
      'High water pressure exceeding 80 PSI degrading pipe joints and seals',
      'Hard mineral water deposits forming scale inside galvanized or copper lines',
      'Subterranean soil shift around aging supply pipes'
    ],
    repairProcess: [
      { step: 1, title: 'Comprehensive Inspection', description: 'We inspect the affected plumbing fixture, test line pressure, and trace leaks back to their exact point of origin.' },
      { step: 2, title: 'Diagnosis & Option Review', description: 'We explain the issue and present repair vs. replacement options with an itemized written estimate.' },
      { step: 3, title: 'Precision Workmanship', description: 'Our certified plumbers perform repairs using premium commercial materials including lead-free brass and high-density PEX.' },
      { step: 4, title: 'System Validation & Clean Up', description: 'We test for leaks under full operational pressure, inspect surrounding fixtures, and leave your home spotless.' }
    ],
    pricingFactors: [
      'Accessibility of the plumbing run (open wall vs concealed slab/crawlspace)',
      'Type and diameter of pipe material (copper, PEX, galvanized steel, CPVC)',
      'Need for pressure regulator or expansion tank installation',
      'Labor duration and specialized replacement parts required'
    ],
    whyChooseUs: [
      'Over 15 years serving Metro Atlanta homeowners and businesses',
      '100% satisfaction guarantee on all labor and parts',
      'Licensed, background-checked, and drug-tested technicians',
      'Same-day service availability across all 20 Atlanta service zones'
    ],
    faqs: [
      {
        question: 'Why is my Atlanta water bill suddenly so high?',
        answer: 'A sudden jump in your City of Atlanta watershed bill is usually caused by a hidden toilet flapper leak, a running pressure relief valve, or a slab leak in your main underground water supply line.'
      },
      {
        question: 'How do I know if my water pressure is too high?',
        answer: 'Standard residential water pressure in Atlanta should sit between 45 and 65 PSI. If your pressure gauge reads above 80 PSI, your Pressure Reducing Valve (PRV) may have failed, putting your appliances and pipes at risk of bursting.'
      },
      {
        question: 'How do I know if a plumbing repair needs a permit in Georgia?',
        answer: 'Under Georgia’s 2024 IPC amendments, routine like-for-like repairs—clearing drains, rebuilding toilets, replacing faucets, or patching minor accessible leaks—do not require a permit. You DO need a Georgia State-Licensed Master Plumber to pull a permit for water heater replacements, gas line work, whole-home repiping, under-slab reroutes, or main water and sewer lateral replacements.'
      }
    ],
    relatedServiceSlugs: ['emergency-plumbing', 'leak-detection', 'pipe-repair', 'faucet-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Licensed master plumber using a wrench to repair residential pipe fittings in Atlanta GA'
  },
  {
    id: 'drain-cleaning',
    slug: 'drain-cleaning',
    title: 'Professional Drain Cleaning Atlanta GA',
    h1Header: 'Drain Cleaning & Hydro-Jetting Services in Atlanta, GA',
    metaTitle: 'Drain Cleaning in Atlanta | Same-Day Service, Free Quote',
    metaDescription: 'Clogged drain or sewer backup in Atlanta? Same-day 24/7 hydro-jetting, snaking & HD camera scope with free written quote: (877) 549-0728.',
    shortDescription: 'High-pressure hydro-jetting and motorized auger drain clearing in Atlanta. We clear stubborn grease, hair, scale, and root blockages fast.',
    category: 'residential',
    iconName: 'Droplet',
    avgResponseTime: 'Same Day Service',
    overview: `Slow drains, recurring backups, and gurgling sinks are more than just an inconvenience—they indicate grease buildup, mineral scale, or root intrusion deep within your drainage system. Chemical store-bought drain cleaners often contain harsh acids that etch and weaken pipes without removing the actual clog core.

Atlanta Plumbing Services utilizes heavy-duty professional drain cleaning equipment, including high-definition HD camera inspections, motorized drain snakes, and industrial hydro-jetting machines capable of blasting 4,000 PSI water streams through lines. We scrub your pipes completely clean, restoring maximum flow capacity to your kitchen, bathroom, and laundry lines.`,
    commonProblems: [
      'Kitchen sinks backed up with grease, coffee grounds, and food debris',
      'Shower drains clogged with hair, soap scum, and mineral scale',
      'Main sewer line backups causing multiple fixtures to drain slowly at once',
      'Foul sewage odors rising from bathroom or basement floor drains',
      'Recurring clogs that return every few weeks despite plunging'
    ],
    symptoms: [
      'Water pooling around your feet during a shower',
      'Gurgling or bubbling noises coming from toilets when washing machine drains',
      'Slow water drainage in kitchen or vanity sinks',
      'Flies or damp foul smells near drain openings',
      'Water backing up into the bathtub when you run the bathroom sink'
    ],
    causes: [
      'Accumulation of fats, oils, and grease (FOG) flushed down kitchen sinks',
      'Hair entanglement mixed with soap fats in shower waste lines',
      'Flushing "flushable" wipes, paper towels, or hygiene products',
      'Tree roots entering aging clay or cast iron sewer pipe joints in Atlanta yards'
    ],
    repairProcess: [
      { step: 1, title: 'Video Pipe Camera Inspection', description: 'We insert a high-definition fiber optic camera into your cleanout to locate the exact nature and depth of the clog.' },
      { step: 2, title: 'Method Selection', description: 'Depending on whether the blockage is soft sludge or tough tree roots, we select motorized snaking or 4,000 PSI hydro-jetting.' },
      { step: 3, title: 'Thorough Pipe Scouring', description: 'Our high-pressure hydro-jetter scours pipe walls 360 degrees, clearing grease, scale, and intruding root systems.' },
      { step: 4, title: 'Verification Camera Pass', description: 'We perform a second video camera inspection to confirm the pipe is restored to full clear diameter.' }
    ],
    pricingFactors: [
      'Location of the clog (branch line vs main sewer stack)',
      'Severity and material of blockage (hair/grease vs solid tree root mass)',
      'Need for hydro-jetting vs standard motorized drain auger',
      'Accessibility of drain cleanout access port'
    ],
    whyChooseUs: [
      'Direct ground-level cleanout access for fast mechanical clearing',
      'Camera video proof before and after cleaning',
      'Safe, chemical-free mechanical clearing that protects pipe walls',
      'Itemized written workmanship warranty on qualifying drain clearings'
    ],
    faqs: [
      {
        question: 'Are chemical drain cleaners safe for my Atlanta plumbing?',
        answer: 'No. Caustic chemical drain cleaners release intense heat that can warp PVC pipes, corrode metal joints, and worsen root clogs. Professional mechanical snaking or hydro-jetting is far safer and much more effective.'
      },
      {
        question: 'What is hydro-jetting and when is it needed?',
        answer: 'Hydro-jetting uses high-pressure water (up to 4,000 PSI) to scrub the inner walls of your drain pipes clean of grease, mineral buildup, and tree roots. It is ideal for severe or recurring drain backups.'
      }
    ],
    relatedServiceSlugs: ['sewer-repair', 'kitchen-plumbing', 'bathroom-plumbing', 'emergency-plumbing'],
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Professional plumber operating high-pressure hydro-jetting equipment for drain clearing in Atlanta'
  },
  {
    id: 'water-heater-repair',
    slug: 'water-heater-repair',
    title: 'Water Heater Repair Atlanta GA',
    h1Header: 'Water Heater Repair & Troubleshooting in Atlanta, GA',
    metaTitle: 'Water Heater Repair in Atlanta | Same-Day, Free Quote',
    metaDescription: 'No hot water or leaking tank in Atlanta? Same-day 24/7 gas, electric & tankless repair with a free written quote—call (877) 549-0728.',
    shortDescription: 'Expert repair for gas, electric, and tankless water heaters in Atlanta. Fast diagnostic and repair for heating elements, thermocouples, thermostats, and leaks.',
    category: 'residential',
    iconName: 'Flame',
    avgResponseTime: 'Same Day Service',
    overview: `When your gas water heater pilot light won't stay lit, an electric heating element fails, or a tankless unit triggers an error code, Atlanta Plumbing Services provides same-day water heater repair across Metro Atlanta.

Our technicians service all major brands including Rheem, Rinnai, Bradford White, AO Smith, Navien, and State. We stock factory replacement thermostats, heating elements, pressure relief valves, gas control valves, and igniters on our service trucks so most repairs finish in a single visit.`,
    commonProblems: [
      'Water heater producing only lukewarm water or running out of hot water rapidly',
      'Complete lack of hot water throughout the home',
      'Popping, rumbling, or banging noises coming from inside the water heater tank',
      'Water leaking from the temperature and pressure (T&P) relief valve or tank bottom',
      'Rusty or discolored hot water coming from taps'
    ],
    symptoms: [
      'Pilot light repeatedly going out on gas units',
      'Circuit breaker tripping whenever the electric water heater turns on',
      'Water pooling in the drain pan beneath your water heater',
      'Foul metallic or rotten egg smell coming exclusively from hot water lines',
      'Fluctuating water temperatures during showers'
    ],
    causes: [
      'Sediment and mineral buildup covering lower heating elements or tank bottom',
      'Failed heating elements or burnt-out thermostats in electric water heaters',
      'Faulty thermocouples or clogged pilot burners in gas water heaters',
      'Thermal expansion damage blowing out the T&P relief valve',
      'Internal sacrificial anode rod depletion causing tank corrosion'
    ],
    repairProcess: [
      { step: 1, title: 'Diagnostic Inspection', description: 'We test electrical resistance on elements, inspect gas pressures, check thermocouples, and test safety valves.' },
      { step: 2, title: 'Sediment Flush & Inspection', description: 'If scale buildup is present, we flush heavy sediment accumulation from the bottom of the tank.' },
      { step: 3, title: 'Component Replacement', description: 'We replace faulty thermostats, elements, gas valves, or igniters using heavy-duty OEM replacement parts.' },
      { step: 4, title: 'Operational Testing', description: 'We fill, purge air, test heating cycle timing, and verify water temperature output meets safe 120°F standards.' }
    ],
    pricingFactors: [
      'Fuel source type (gas vs electric vs tankless unit)',
      'Specific component needing replacement (thermocouple vs digital control board)',
      'Age and overall condition of the water heater',
      'Accessibility in attic, tight closet, or basement space'
    ],
    whyChooseUs: [
      'Factory trained on Rheem, Rinnai, Navien, and AO Smith models',
      'Same-day emergency hot water repair available 7 days a week',
      'Honest assessment: We repair if possible and never push unnecessary replacements',
      'Fully stocking service vehicles for instant turn-around'
    ],
    faqs: [
      {
        question: 'Why is my water heater making a loud popping sound?',
        answer: 'Loud popping or rumbling sounds indicate heavy mineral sediment at the bottom of the tank. Water trapped underneath the sediment boils and bursts through, creating a popping noise. A professional flush and tune-up usually resolves this.'
      },
      {
        question: 'Should I repair or replace my water heater in Atlanta?',
        answer: 'If your unit is under 8-10 years old and needs a standard component replacement such as a thermostat, element, or thermocouple, repair is usually recommended. If the tank itself is leaking from internal corrosion, replacement is required.'
      }
    ],
    relatedServiceSlugs: ['water-heater-installation', 'emergency-plumbing', 'leak-detection'],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Master plumber servicing a residential Rheem water heater heating element in Atlanta home'
  },
  {
    id: 'water-heater-installation',
    slug: 'water-heater-installation',
    title: 'Water Heater Installation Atlanta GA',
    h1Header: 'Water Heater Installation & Replacement in Atlanta, GA',
    metaTitle: 'Water Heater Replacement & Install Atlanta GA | Same-Day',
    metaDescription: 'Need a hot water tank replaced in Atlanta? Same-day Rheem & Bradford White install with expansion tank, GA permit & written quote: (877) 549-0728.',
    shortDescription: 'Professional replacement & installation of high-efficiency gas, electric, and tankless water heaters in Atlanta. Fully permitted with code compliance guaranteed.',
    category: 'residential',
    iconName: 'Zap',
    avgResponseTime: 'Next Day / Emergency Same-Day',
    overview: `Is your water heater past its 10-year lifespan, leaking from the tank, or failing to meet your family's hot water demands? Upgrading to a modern high-efficiency tank water heater or an endless-supply tankless water heater significantly lowers monthly energy bills and eliminates cold shower worries.

Atlanta Plumbing Services provides complete water heater replacement and installation services across Atlanta. We handle everything from pulling municipal building permits in City of Atlanta, Fulton County, or DeKalb County to installing expansion tanks, code-compliant pan drains, pressure reducing valves, and electrical/gas safety disconnects.`,
    commonProblems: [
      'Aging water heater past 10 years displaying rust and frequent breakdowns',
      'Structural leak from rusty inner tank bottom',
      'Outgrown tank capacity unable to support modern multi-shower households',
      'High monthly electric or gas utility bills due to inefficient heating standby losses'
    ],
    symptoms: [
      'Water pooling around tank base',
      'Rusty hot water at all faucets',
      'Hot water runs out in under 5 minutes',
      'Repeated expensive repair bills on an old unit'
    ],
    causes: [
      'Incurable corrosion of inner steel lining after anode rod depletion',
      'Extreme sediment accumulation causing localized tank overheating and metal fatigue',
      'Lack of thermal expansion tank causing pressure spike cracks'
    ],
    repairProcess: [
      { step: 1, title: 'In-Home Sizing & Tech Selection', description: 'We calculate your household peak hot water flow (GPM) and recommend the optimal tank or tankless unit.' },
      { step: 2, title: 'Safe Removal & Recycling', description: 'We drain, disconnect, haul away, and responsibly recycle your old water heater unit.' },
      { step: 3, title: 'Precision Installation', description: 'We install the new unit along with an expansion tank, drip pan, copper flex lines, gas shutoff valve, and safety T&P discharge pipe.' },
      { step: 4, title: 'Permits, Inspection & Demonstration', description: 'We handle municipal code compliance and demonstrate how to set temperatures and controls for max energy savings.' }
    ],
    pricingFactors: [
      'Unit type: Traditional tank vs high-efficiency Tankless system',
      'Fuel conversion (converting electric to gas or adding dedicated gas line)',
      'Venting requirements (direct vent PVC vs metal chimney flue)',
      'Installation location accessibility (attic, crawlspace, basement)'
    ],
    whyChooseUs: [
      'Authorized dealer for Rheem, Rinnai, Navien, and AO Smith',
      'Up to 12-year manufacturer warranty + 2-year labor guarantee',
      'Includes thermal expansion tank, drain pan, and municipal permit coordination',
      'Clean installation with zero mess left behind'
    ],
    faqs: [
      {
        question: 'Are tankless water heaters worth it in Atlanta homes?',
        answer: 'Yes! Tankless water heaters provide unlimited continuous hot water, take up 80% less space, last 20+ years (vs 10 for tanks), and reduce hot water heating energy bills by up to 34%.'
      },
      {
        question: 'Do I need an expansion tank with my new water heater in Atlanta?',
        answer: 'Yes. Georgia Plumbing Code requires a thermal expansion tank on closed water systems to absorb pressure surges created when water heats up, protecting your pipes and new heater from bursting.'
      },
      {
        question: 'Does replacing a water heater in Atlanta require a city or county permit?',
        answer: 'Yes. Under Georgia Rule 120-3-3 and 2024 IPC Section 504, full gas, electric, and tankless water heater replacements require a municipal plumbing permit and code inspection verifying flue draft, pan drainage, and thermal expansion control.'
      },
      {
        question: 'How long does a standard residential water heater installation take?',
        answer: 'Most like-for-like 40-to-50 gallon gas or electric water heater replacements are completed in 2 to 4 hours same day, including draining and hauling away the old tank and testing safety valves.'
      }
    ],
    relatedServiceSlugs: ['water-heater-repair', 'gas-line-repair', 'plumbing-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Installation of energy-efficient wall-mounted tankless water heater with copper pipe valves in Atlanta GA'
  },
  {
    id: 'tankless-water-heater-installation',
    slug: 'tankless-water-heater-installation',
    title: 'Tankless Water Heater Installation Atlanta GA',
    h1Header: 'Tankless Water Heater Installation & Upgrades in Atlanta, GA',
    metaTitle: 'Tankless Water Heater Install & Repair | Atlanta GA Pros',
    metaDescription: 'Need tankless water heater installation, descaling, or Navien/Rinnai repair in Atlanta? Winter GPM sizing & written quotes: (877) 549-0728.',
    shortDescription: 'Expert installation and conversion of high-efficiency Navien, Rinnai, Rheem, and Noritz gas/electric tankless water heaters in Atlanta with municipal permitting and brass isolation valves.',
    category: 'residential',
    iconName: 'Flame',
    avgResponseTime: 'Same-Day / Next-Day',
    overview: `Upgrading to a condensing tankless water heater delivers continuous on-demand hot water for multi-bath Atlanta homes without paying to keep a 50-gallon storage tank heated 24 hours a day.

Our Georgia State-Licensed Master Plumbers handle full conversions from aging 40-to-80 gallon storage tanks to wall-mounted Navien, Rinnai, Rheem, and Bradford White tankless units. We handle every engineering step: sizing peak simultaneous flow rates (Gallons Per Minute / GPM) for Atlanta's winter groundwater temperatures (45°F–50°F), upsizing gas supply lines to 3/4-inch to support 199,000 BTU burner demand, routing code-compliant direct-vent exhaust lines, and installing brass isolation service valves for straightforward annual descaling.`,
    commonProblems: [
      'Running out of hot water rapidly during concurrent showers and laundry loads',
      'Old 50-80 gallon tank hogging valuable basement, closet, or garage floor space',
      'High monthly natural gas or electric bills from continuous 24/7 standby tank heating',
      'Rusty tank water risk and catastrophic flood hazards from 10+ year old tanks',
      'Inconsistent water temperatures in multi-story Atlanta homes'
    ],
    symptoms: [
      'Hot water runs out in under 10 minutes when multiple fixtures are in use',
      'Water temperature fluctuates sharply when a toilet is flushed or dishwasher starts',
      'Visible rust streaks and moisture around an aging tank base',
      'Rising utility bills despite normal household water consumption'
    ],
    causes: [
      'Undersized conventional tank failing to match modern multi-bathroom household demands',
      'Standby heat loss radiating constantly from storage tank walls 24 hours a day',
      'Heavy sediment buildup in old tank reducing effective heating capacity by up to 50%',
      'Corrosion eating through conventional tank steel after sacrificial anode failure'
    ],
    repairProcess: [
      { step: 1, title: 'Comprehensive Sizing & Flow Rate Calculation', description: 'We calculate peak simultaneous fixture demand (GPM) and temperature rise requirements for your Atlanta home to select the ideal BTU capacity.' },
      { step: 2, title: 'Gas Line & Venting Infrastructure Audit', description: 'We inspect gas supply lines (ensuring 3/4" feed for 199k BTU units) and plan optimal zero-clearance concentric PVC/polypropylene direct venting.' },
      { step: 3, title: 'Old Unit Removal & Wall Mount Placement', description: 'We safely drain, extract, and recycle your old water tank, freeing up over 12 square feet of floor space by mounting the new compact unit to the wall.' },
      { step: 4, title: 'Plumbing, Isolation Valves & Condensate Drain', description: 'We install premium brass service valves (for easy descaling), a thermal expansion tank, sediment pre-filter, and neutralizer condensate drain.' },
      { step: 5, title: 'Commissioning, Permit Compliance & Demo', description: 'We pull municipal building permits (City of Atlanta / Fulton / DeKalb / Cobb), calibrate digital temperature controllers, and verify flame safety.' }
    ],
    pricingFactors: [
      'Unit capacity (5.0 GPM up to 11.0+ GPM condensing commercial/residential models)',
      'Fuel source type (Natural Gas, Propane, or 240V Multi-Chamber Electric)',
      'Gas supply line upsizing distance from gas meter',
      'Direct-vent wall penetration length and roof flue routing'
    ],
    whyChooseUs: [
      'Factory Certified Master Installers for Navien NPE-A2, Rinnai SENSEI, and Rheem Ikonic',
      'Up to 15-Year Manufacturer Heat Exchanger Warranty + 2-Year Full Labor Guarantee',
      'Turnkey service including municipal permits, inspection, and old tank recycling',
      'Includes brass isolation service valves and expansion tank in every installation quote'
    ],
    faqs: [
      {
        question: 'How much does tankless water heater installation cost in Atlanta?',
        answer: 'A turnkey tankless water heater installation scope depends on unit capacity (GPM/BTU), gas line sizing, and concentric venting routing. Turnkey installations include the high-efficiency unit, brass isolation valves, thermal expansion protection, municipal permits, and old tank removal.'
      },
      {
        question: 'Will a tankless water heater keep up with cold Atlanta winters?',
        answer: 'Yes! When properly sized by a Master Plumber, a 180,000 to 199,000 BTU condensing tankless unit handles Atlanta winter groundwater temperatures (which drop to 45°F-50°F) easily, providing 5.0 to 6.5+ GPM of continuous 120°F water—enough to run two hot showers and a dishwasher simultaneously.'
      },
      {
        question: 'How much space do I save with a tankless water heater?',
        answer: 'A wall-mounted tankless unit is about the size of a carry-on suitcase (approx. 28" H x 18" W x 10" D), freeing up over 12 to 16 square feet of floor space compared to bulky 50-gallon conventional tanks.'
      },
      {
        question: 'Do tankless water heaters qualify for energy tax credits in Georgia?',
        answer: 'Yes. High-efficiency condensing tankless models with a Uniform Energy Factor (UEF) of 0.95 or higher may qualify for federal energy-efficiency tax incentives and local utility rebates from Atlanta Gas Light.'
      }
    ],
    relatedServiceSlugs: ['water-heater-installation', 'water-heater-repair', 'gas-line-repair', 'repiping'],
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Master plumber installing a wall-mounted Navien tankless water heater with copper pipe valves in Atlanta home'
  },
  {
    id: 'sewer-repair',
    slug: 'sewer-repair',
    title: 'Sewer Repair Atlanta GA',
    h1Header: 'Main Sewer Line Repair, CIPP Lining & Camera Diagnostics in Atlanta, GA',
    metaTitle: 'Sewer Line Repair & CIPP Lining Atlanta GA | HD Camera',
    metaDescription: 'Sewer backup or tree roots in Atlanta? HD camera inspection, spot repairs & trenchless CIPP lining with free written quote: (877) 549-0728.',
    shortDescription: 'Main sewer line camera diagnostics, root clearing, cleanout installation, and spot repair in Atlanta for sagging pipes and cracked clay joints.',
    category: 'residential',
    iconName: 'Activity',
    avgResponseTime: 'Same Day Emergency Dispatch',
    overview: `Your main sewer line carries all wastewater away from your toilets, sinks, and showers to the City of Atlanta municipal sewer main. When this line cracks, collapses, or fills with invasive tree roots, sewage backs up into your home's lowest drains, creating serious health hazards and property damage.

Atlanta Plumbing Services specializes in modern sewer repair throughout Fulton and DeKalb counties. Using high-definition HD camera diagnostics and trenchless pipe restoration technology, we can often repair damaged sewer pipes underneath yards, driveways, and landscaping without digging wide, destructive trenches.`,
    commonProblems: [
      'Tree root invasion breaking into clay or cast iron sewer pipe joints',
      'Bellied or sagging sewer pipes holding water and standing waste',
      'Cracked or collapsed sewer line sections due to soil settling',
      'Corroded iron sewer main pipes with missing bottom channels'
    ],
    symptoms: [
      'Multiple drains in your house clogging or backing up simultaneously',
      'Sewage smell in your yard or lush, unusually green patches of grass',
      'Indents, soggy spots, or sinkholes appearing in your lawn or driveway',
      'Toilet water level rising or falling dramatically when appliances drain'
    ],
    causes: [
      'Mature Atlanta trees (oaks, maples, pines) seeking moisture inside pipe joints',
      'Aging terra cotta clay or cast iron pipes installed before 1980',
      'Ground shifting during heavy Georgia rainfall events'
    ],
    repairProcess: [
      { step: 1, title: 'HD Camera Sewer Video Inspection', description: 'We feed a self-leveling HD optic camera through your cleanout to locate exact depth, distance, and cause of sewer damage.' },
      { step: 2, title: 'Trenchless vs Open Trench Assessment', description: 'We evaluate whether epoxy CIPP pipe lining or targeted spot repair is best for your property.' },
      { step: 3, title: 'Precision Line Repair', description: 'We clear roots via hydro-jetting and install an epoxy saturated liner or replace pipe sections with solid-wall SDR-35 or Schedule 40 PVC.' },
      { step: 4, title: 'Flow Test & Camera Sign-Off', description: 'We re-inspect with the camera on video to verify flawless flow and provide a recorded copy for your records.' }
    ],
    pricingFactors: [
      'Depth and length of the sewer pipe run requiring repair',
      'Method of repair (trenchless CIPP lining vs excavating)',
      'Surface obstacles (paved driveway, concrete porch, mature landscaping)',
      'City permit and inspection requirements'
    ],
    whyChooseUs: [
      'Non-invasive trenchless technology saves landscaping and concrete',
      'HD video recording included with every sewer diagnostic',
      '50-year material rating on ASTM F1216 trenchless CIPP sewer pipe lining',
      'Fully equipped heavy machinery crew for complex excavations'
    ],
    faqs: [
      {
        question: 'What is trenchless sewer repair and how does it work?',
        answer: 'Trenchless sewer repair allows us to fix or reline your damaged underground sewer pipe through small access points without digging up your lawn, driveway, or trees. An epoxy-infused liner is inserted into the existing pipe and cured in place to form a smooth, brand-new pipe inside the old one.'
      },
      {
        question: 'Who is responsible for sewer line repair in Atlanta?',
        answer: 'In Metro Atlanta, the homeowner is responsible for the entire private sewer lateral running from the home to the municipal street sewer tap. Call a licensed Atlanta sewer plumber at (877) 549-0728 to clear and scope your lateral first—and contact City of Atlanta Watershed (404-546-0311) if camera inspection confirms the blockage sits in the public street main.'
      }
    ],
    relatedServiceSlugs: ['sewer-line-replacement', 'drain-cleaning', 'leak-detection'],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Plumber performing HD video camera pipe inspection to locate underground sewer line clogs'
  },
  {
    id: 'sewer-line-replacement',
    slug: 'sewer-line-replacement',
    title: 'Sewer Line Replacement Atlanta GA',
    h1Header: 'Full Sewer Line Replacement & Trenchless CIPP in Atlanta, GA',
    metaTitle: 'Sewer Line Replacement Atlanta GA | Trenchless Pipe Burst',
    metaDescription: 'Replace collapsed Atlanta sewer lines fast with trenchless CIPP lining & pipe bursting that saves mature trees & driveways. Call (877) 549-0728.',
    shortDescription: 'Complete sewer main line replacement across Metro Atlanta. Trenchless pipe bursting and open-trench excavation with lifetime durability SDR PVC.',
    category: 'residential',
    iconName: 'Disc',
    avgResponseTime: 'Same Day Inspection / Scheduled',
    overview: `When an old sewer line is severely collapsed, crushed, or riddled with tree roots from end to end, spot repairs are no longer cost-effective. Replacing the main sewer lateral restores reliable, unobstructed drainage for decades.

Atlanta Plumbing Services provides trenchless and open-trench sewer line replacement across Atlanta. We use hydraulic pipe bursting—pulling continuous fused HDPE pipe through the old line while fracturing the damaged clay or cast iron—as well as controlled excavation for deep or back-pitched runs.`,
    commonProblems: [
      'Completely collapsed orangeburg or cracked clay sewer mains',
      'Irreparable root damage across 50+ feet of lateral pipe',
      'Extremely offset joints preventing snaking or jetting equipment',
      'Repeated monthly sewer line backups costing thousands in emergency calls'
    ],
    symptoms: [
      'Continuous raw sewage flooding in basement drains',
      'Persistent sewage odor around home exterior',
      'Depression or hole forming over sewer line path',
      'Raw sewage leaking into yard during heavy rain'
    ],
    causes: [
      'Orangeburg pipe material disintegrating under soil pressure',
      'Decades of root infiltration expanding joint fractures',
      'Subterranean erosion causing severe pipe offset'
    ],
    repairProcess: [
      { step: 1, title: 'Comprehensive Diagnostic & Utility Locate', description: 'We map out underground gas, power, and water lines using 811 Call Before You Dig protocols and HD camera inspection.' },
      { step: 2, title: 'Method Selection', description: 'We present pipe bursting (trenchless) vs trench excavation options depending on ground soil conditions.' },
      { step: 3, title: 'Installation of New HDPE / PVC Line', description: 'We install continuous fused heavy-duty HDPE pipe or heavy-wall Schedule 40 PVC with dual cleanouts.' },
      { step: 4, title: 'Backfill, Grade & Municipal Inspection', description: 'We complete official municipal inspections, backfill trenching cleanly, and restore site grade.' }
    ],
    pricingFactors: [
      'Total distance from house foundation to city main connection',
      'Depth of sewer line (shallow 3-foot line vs deep 12-foot line)',
      'Soil composition and presence of rock formations common in Georgia red clay',
      'Pavement / concrete cutting and restoration requirements'
    ],
    whyChooseUs: [
      'Trenchless options minimize damage to Atlanta landscaping',
      '50-year material rating on fused HDPE sewer pipe installations',
      'Turnkey service: handles permitting, locates, excavation, and backfill',
      'Written itemized estimates provided before replacement work starts'
    ],
    faqs: [
      {
        question: 'How long does a sewer line replacement take in Atlanta?',
        answer: 'Most trenchless sewer replacements take only 1 to 2 days to complete, allowing you to resume normal water usage quickly.'
      },
      {
        question: 'How do I know if I need a full replacement instead of a repair?',
        answer: 'If your sewer line has multiple fractures, widespread root infestation, or structural collapses along more than 30% of its length, full replacement is more economical long-term than endless spot repairs.'
      },
      {
        question: 'Will trenchless pipe bursting destroy my driveway or mature Atlanta trees?',
        answer: 'No. Pipe bursting uses two small access pits at the foundation and curb tap to fracture the old clay or cast-iron pipe while pulling continuous fused HDPE pipe through the same underground path, preserving driveways and mature oak roots.'
      },
      {
        question: 'What sewer pipe materials meet Georgia plumbing code for replacements?',
        answer: 'Under 2024 IPC Chapter 7 and local watershed rules, approved replacements use Schedule 40 PVC, SDR-35 sewer pipe with elastomeric gasket joints, or ASTM-rated fused HDPE pipe sloped at a minimum 1/8 to 1/4 inch per foot.'
      }
    ],
    relatedServiceSlugs: ['sewer-repair', 'drain-cleaning', 'repiping'],
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Trenchless sewer line replacement installation using high-density polyethylene pipe in Atlanta'
  },
  {
    id: 'leak-detection',
    slug: 'leak-detection',
    title: 'Water Leak Detection Atlanta GA',
    h1Header: 'Non-Invasive Water Leak Detection in Atlanta, GA',
    metaTitle: 'Water Leak Detection Atlanta GA | Acoustic & Slab Pinpoint',
    metaDescription: 'Hidden slab leak or high water bill in Atlanta? Non-invasive acoustic & thermal leak detection with free written quote—call (877) 549-0728.',
    shortDescription: 'Non-invasive acoustic and thermal imaging water leak detection in Atlanta. Pinpoint hidden wall, subterranean, and concrete slab leaks without destruction.',
    category: 'residential',
    iconName: 'Search',
    avgResponseTime: 'Same Day Service',
    overview: `Water leaks aren't always obvious. A pinhole leak inside drywall, underneath a concrete slab foundation, or underground between your water meter and house can silently waste thousands of gallons of water while causing massive structural wood rot, mold growth, and foundation damage.

Atlanta Plumbing Services uses non-invasive electronic leak detection technology across Metro Atlanta for both owner-occupied homes and rental properties. Our technicians utilize ultrasonic acoustic listening devices, thermal imaging infrared cameras, electromagnetic pipe locators, and helium tracer gas testing to pinpoint under-slab leaks within inches—and provide landlords and property managers with written findings and repair quotes before concrete is opened.`,
    commonProblems: [
      'Hidden slab leaks under home concrete foundation',
      'Pinhole copper pipe corrosion leaks inside interior walls',
      'Underground main water supply line leaks in front lawn',
      'Silent toilet tank leaks dripping hundreds of gallons per day'
    ],
    symptoms: [
      'Unexplained spike in your municipal Atlanta water bill',
      'Sound of running water when all taps and appliances are shut off',
      'Warm or hot spots on your hardwood or tile flooring (indicates hot water line slab leak)',
      'Musty smells, damp drywall, or warped baseboards',
      'Water meter triangle dial spinning continuously when water is off'
    ],
    causes: [
      'Formocoral corrosion inside thin-wall copper pipes',
      'Concrete slab rubbing against uninsulated copper pipes during thermal expansion',
      'High municipal water pressure exceeding 80 PSI bursting pipe joints',
      'Shifting soil in Georgia red clay straining underground fittings'
    ],
    repairProcess: [
      { step: 1, title: 'Isolation & Pressure Testing', description: 'We attach precision pressure gauges to isolate whether the leak is on the hot line, cold line, or main supply line.' },
      { step: 2, title: 'Acoustic & Infrared Scan', description: 'We use digital acoustic microphones and FLIR thermal cameras to map temperature anomalies and high-frequency sound waves.' },
      { step: 3, title: 'Exact Pinpoint Marking', description: 'We mark the exact position on drywall, slab, or lawn where the pipe is leaking.' },
      { step: 4, title: 'Targeted Repair Quote', description: 'We present a clear repair plan—such as direct spot repair, slab line reroute, or main line pull.' }
    ],
    pricingFactors: [
      'Type and location of leak (interior wall vs underground main supply vs concrete slab)',
      'Techniques required (acoustic scanning vs tracer gas testing)',
      'Accessibility of the pipe run'
    ],
    whyChooseUs: [
      'Non-destructive electronic detection protects your home finishes',
      'Pinpoint accuracy saves thousands in guesswork demolition',
      'Detailed diagnostic report provided for home insurance claims',
      'Master Plumbers equipped to repair the leak immediately after detection'
    ],
    faqs: [
      {
        question: 'What are the signs of a slab leak under my Atlanta home?',
        answer: 'Common signs include hot spots on tile or carpet floors, high water bills, damp carpet, cracking in foundation walls, and hearing running water beneath the floor when no taps are on.'
      },
      {
        question: 'Can leak detection be submitted to homeowners insurance in Georgia?',
        answer: 'Yes! Most insurance policies cover the cost of locating and exposing hidden water leaks. We provide itemized reports and thermal photos to submit directly to your adjuster.'
      },
      {
        question: 'How do I book under-slab leak detection for my rental home in Atlanta?',
        answer: 'Landlords and property managers can call (877) 549-0728 or submit the rental address and tenant contact through our online quote form. We coordinate arrival directly with your tenant, run non-invasive acoustic and pressure testing without breaking floors, and send the property owner an itemized diagnostic report and written repair or reroute quote before any work begins.'
      }
    ],
    relatedServiceSlugs: ['pipe-repair', 'repiping', 'plumbing-repair', 'emergency-plumbing'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Technician using acoustic water leak detection equipment to locate hidden slab leaks in Atlanta home'
  },
  {
    id: 'pipe-repair',
    slug: 'pipe-repair',
    title: 'Pipe Repair Services Atlanta GA',
    h1Header: 'Burst & Leaking Pipe Repair in Atlanta, GA',
    metaTitle: 'Burst & Leaking Pipe Repair Atlanta GA | Same-Day Service',
    metaDescription: 'Fast leaking or burst pipe repair in Atlanta for copper, PEX-a & older supply lines. 24/7 shutoff help & written on-site quotes: (877) 549-0728.',
    shortDescription: 'Fast, durable pipe repair for water supply, drain, and gas lines in Atlanta. Skilled soldering, crimping, and replacement of leaking or damaged pipe sections.',
    category: 'residential',
    iconName: 'Shield',
    avgResponseTime: 'Same Day Service',
    overview: `Pipes in Metro Atlanta homes face harsh conditions—from freezing winter temperature drops that freeze exposed pipes in crawlspaces to aggressive mineral corrosion inside older copper and galvanized steel lines. A pinhole leak or fractured joint left unchecked can lead to catastrophic structural wood rot, electrical short circuits, and dangerous mold infestation.

Atlanta Plumbing Services provides reliable pipe repair services for all materials, including copper, PEX, CPVC, cast iron, and Schedule 40 PVC. Our plumbers are experts in copper pipe soldering, mechanical press fitting technology (ProPress), and PEX expansion joint repairs, delivering leak-free piping built to last.`,
    commonProblems: [
      'Burst pipes due to winter freeze in unconditioned crawlspaces',
      'Pinhole leaks in copper water supply lines',
      'Cracked drain pipes under bathroom vanities and kitchen sinks',
      'Corroded threaded joints on legacy galvanized pipe runs'
    ],
    symptoms: [
      'Water droplets or ceiling water stains appearing under bathrooms',
      'Hissing sounds inside walls or under floorboards',
      'Flaking green or white corrosion crust on copper pipe joints',
      'Low water pressure at individual taps'
    ],
    causes: [
      'Thermal expansion and contraction freezing cycles',
      'Internal pitting corrosion caused by turbulent water flow or high chlorine',
      'Mechanical vibration from water hammer shaking loose pipe clamps'
    ],
    repairProcess: [
      { step: 1, title: 'Locate & Expose Leak', description: 'We locate the damaged pipe section and cleanly open access with minimal wall/floor disruption.' },
      { step: 2, title: 'Section Isolation & Drain', description: 'We shut off local isolation valves and safely drain residual water from the line.' },
      { step: 3, title: 'Precision Pipe Replacement', description: 'We cut away damaged pipe section and install high-grade copper or flexible PEX using lead-free solder or ProPress fittings.' },
      { step: 4, title: 'Pressure Test & Insulate', description: 'We pressurize the system, check for leaks, install pipe insulation sleeves, and clean up the work area.' }
    ],
    pricingFactors: [
      'Pipe material being repaired (copper vs PEX vs iron)',
      'Location accessibility (crawlspace, ceiling, wall cavity)',
      'Length of pipe requiring replacement'
    ],
    whyChooseUs: [
      'ProPress flame-free pipe repair technology for safe, fast repairs',
      'Complimentary pipe insulation added to exposed freeze-prone sections',
      'Master Plumber guaranteed leak-free connections',
      '100% code compliant with Georgia State Plumbing regulations'
    ],
    faqs: [
      {
        question: 'Is PEX pipe better than copper for Atlanta plumbing repairs?',
        answer: 'PEX is highly flexible, expansion-resistant (won\'t burst easily when frozen), less expensive, and immune to corrosion. Copper is rigid and long-lasting. We often use PEX for repairs due to its high reliability and durability in crawlspaces.'
      },
      {
        question: 'How do I prevent my crawlspace pipes from freezing in winter?',
        answer: 'Insulate exposed water lines with high-density foam pipe insulation sleeves, seal crawlspace vents before cold snaps, and keep home heat set to at least 55°F.'
      },
      {
        question: 'Should I repair a single pinhole copper leak or consider repiping?',
        answer: 'A single localized leak from mechanical abrasion or a bad solder joint can be repaired cleanly with a ProPress copper coupling or PEX bridge. However, if two or more pinhole leaks appear across separate runs within 12 months, internal pitting corrosion means whole-home repiping is usually smarter.'
      },
      {
        question: 'Can high Atlanta water pressure cause pipes to leak or burst?',
        answer: 'Yes. Hilly Metro Atlanta neighborhoods frequently receive 90–115 PSI street pressure. When a Pressure Reducing Valve fails above the 2024 IPC 80 PSI limit, water hammer and pressure spikes fatigue copper joints, supply hoses, and shutoff valves.'
      }
    ],
    relatedServiceSlugs: ['repiping', 'leak-detection', 'emergency-plumbing'],
    imageUrl: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Soldering copper pipe joints during emergency residential pipe repair service in Atlanta GA'
  },
  {
    id: 'repiping',
    slug: 'repiping',
    title: 'Whole House Repiping Atlanta GA',
    h1Header: 'Whole-Home Repiping Specialists in Atlanta, GA',
    metaTitle: 'Home Repiping & PEX Repipe Atlanta GA | Written Quotes',
    metaDescription: 'Comparing home repiping companies in Atlanta? Licensed PEX-a & copper repipe pros—2-day installs, new shutoffs & written quotes: (877) 549-0728.',
    shortDescription: 'Complete whole-home water line repiping in Atlanta. Replace defective polybutylene or rusty galvanized pipes with premium PEX-a or Type L copper.',
    category: 'residential',
    iconName: 'RefreshCw',
    avgResponseTime: 'Scheduled On-Site Assessment',
    overview: `Many homes built in Metro Atlanta between 1970 and 1995 still contain defective Polybutylene ("Quest") piping or heavily corroded galvanized iron pipes. Polybutylene is notorious for sudden flaking and catastrophic burst leaks, while galvanized steel rusts from the inside out, restricting water flow to a trickle and discoloring tap water.

Among licensed home repiping companies in Atlanta, GA, Atlanta Plumbing Services specializes in whole-house PEX repipe upgrades using ASTM F1960 Uponor PEX-a expansion tubing or Type-L copper. Our dedicated repipe crews complete most single-family homes in 1 to 3 days with minimal wall access, new quarter-turn brass shutoff valves at every fixture, county permit sign-off, and water restored each evening.`,
    commonProblems: [
      'Defective polybutylene pipes triggering insurance cancellation or home sale failure',
      'Galvanized steel pipes choked with internal rust scale causing dismal water pressure',
      'Frequent pinhole leaks popping up across different sections of home plumbing',
      'Discolored brown water ruining laundry and water fixtures'
    ],
    symptoms: [
      'Rusty tap water when turning on faucets after hours of disuse',
      'Unable to run shower and dishwasher at the same time without pressure loss',
      'Home built with grey plastic polybutylene pipes stamped "PB2110"',
      'Repeated expensive pipe repairs over past 12 months'
    ],
    causes: [
      'Chlorine disinfectant in municipal water breaking down polybutylene acetal fittings',
      'Galvanized zinc coating wearing away, exposing iron core to aggressive oxidation'
    ],
    repairProcess: [
      { step: 1, title: 'In-Home Engineering & Planning', description: 'We map line paths through attics, crawlspaces, and interior walls to minimize wall cuts.' },
      { step: 2, title: 'System Isolation & New Line Pull', description: 'We run new clean water lines while keeping your existing water running for minimal disruption.' },
      { step: 3, title: 'Fixture Transfer & Valve Upgrade', description: 'We switch connections over to new lines, installing brand-new quarter-turn ball shutoff valves and stainless steel supply lines at every fixture.' },
      { step: 4, title: 'Pressure Testing, Drywall Patch & Code Inspection', description: 'We test lines at 100+ PSI, patch wall cuts neatly, and pass municipal plumbing inspection.' }
    ],
    pricingFactors: [
      'Home square footage, number of bathrooms, and plumbing fixtures',
      'Number of stories (single-story crawlspace vs 2-story on concrete slab)',
      'Choice of pipe material (PEX-a vs Type L rigid copper)',
      'Inclusion of drywall repair and paint touchup'
    ],
    whyChooseUs: [
      'Over 500 successful whole-house repipes completed in Metro Atlanta',
      '25-year manufacturer warranty on Uponor PEX-a piping systems',
      'Includes new shutoff valves, flex lines, and drywall patching',
      'Flexible low-interest financing options available'
    ],
    faqs: [
      {
        question: 'Will I have to move out of my house during repiping in Atlanta?',
        answer: 'No! Our repipe process is designed so you never have to leave your home. We turn your main water back on at the end of every work day so your family has water overnight.'
      },
      {
        question: 'Why do insurance companies mandate replacing polybutylene pipes in Georgia?',
        answer: 'Polybutylene pipes degrade unexpectedly due to chlorine in municipal water, leading to sudden high-volume flood leaks. Most home insurance carriers require polybutylene replacement before issuing or renewing policies.'
      },
      {
        question: 'What should I compare when choosing between home repiping companies in Atlanta, GA?',
        answer: 'Verify Georgia State Master Plumber licensing, whether the quote specifies Uponor PEX-a expansion tubing vs. narrower PEX-b crimp fittings, inclusion of new quarter-turn brass shutoff valves and PRV checks (<80 PSI), county plumbing permit sign-off, and documented workmanship warranty terms.'
      },
      {
        question: 'Why choose a PEX-a repipe over copper in Atlanta homes?',
        answer: 'ASTM F1960 Uponor PEX-a cold-expansion tubing expands up to 3x during Georgia winter freezes without splitting, eliminates copper pinhole corrosion, requires fewer wall cuts during installation, and carries a 25-year manufacturer system warranty.'
      }
    ],
    relatedServiceSlugs: ['pipe-repair', 'leak-detection', 'plumbing-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Whole-home PEX pipe repiping installation in progress behind opened drywall in Atlanta house'
  },
  {
    id: 'faucet-repair',
    slug: 'faucet-repair',
    title: 'Faucet Repair & Replacement Atlanta GA',
    h1Header: 'Faucet Repair & Fixture Installation in Atlanta, GA',
    metaTitle: 'Faucet Repair & Install Atlanta GA | Stop Leaks Today',
    metaDescription: 'Fix dripping kitchen, bath & shower faucets or install new Moen, Delta & Kohler fixtures in Atlanta today. Call licensed pros: (877) 549-0728.',
    shortDescription: 'Expert repair and installation of dripping kitchen, bathroom, shower, and outdoor hose bib faucets in Atlanta. All major brands serviced.',
    category: 'residential',
    iconName: 'Tool',
    avgResponseTime: 'Same Day Service',
    overview: `A single dripping faucet wastes thousands of gallons of water each year and raises your monthly City of Atlanta watershed bill. Beyond wasted water, leaking faucet bases cause hard water staining, wood swelling inside vanity cabinets, and hidden mold growth.

Atlanta Plumbing Services repairs and installs all kitchen, bathroom, tub, and outdoor hose bib faucets across Atlanta. We stock genuine replacement cartridges, O-rings, sprayers, and stem assemblies for Moen, Delta, Kohler, Grohe, Hansgrohe, and Pfister fixtures.`,
    commonProblems: [
      'Continuous dripping from faucet spout even when turned off tightly',
      'Water leaking around the base of kitchen or vanity faucet handles',
      'Low water pressure coming from faucet aerator',
      'Outdoor hose bib leaking inside crawlspace or foundation wall'
    ],
    symptoms: [
      'Steady drip-drip sound in sinks or tubs',
      'Hard water white scale or rust buildup around faucet joints',
      'Squeaking, hard-to-turn faucet handles',
      'Pull-out kitchen sprayer leaking water inside lower cabinet'
    ],
    causes: [
      'Worn out rubber O-rings, stem packing, or ceramic disc cartridges',
      'Clogged mesh aerator screen filled with mineral sediment',
      'Corrosion inside faucet housing over 10+ years of use'
    ],
    repairProcess: [
      { step: 1, title: 'Disassembly & Valve Inspection', description: 'We isolate supply shutoffs, disassemble handle housing, and extract internal cartridge assembly.' },
      { step: 2, title: 'Clean & Replace Components', description: 'We clear mineral scale from valve body and install fresh OEM cartridges, seats, and seals.' },
      { step: 3, title: 'Reassembly & Aerator Flush', description: 'We reassemble, flush aerator screens, and adjust water flow balance.' },
      { step: 4, title: 'Leak Validation', description: 'We check supply shutoff valves under high pressure to ensure zero leaks under cabinet.' }
    ],
    pricingFactors: [
      'Faucet type (single handle ceramic disc vs double-handle valve vs touchless electronic)',
      'Repair cartridge replacement vs brand-new fixture installation',
      'Under-cabinet access and rusted shutoff valve replacement'
    ],
    whyChooseUs: [
      'Stocked with cartridges for Moen, Delta, Kohler, and major brands',
      'Option to supply your own fixture or choose from our designer catalog',
      'Includes new stainless flex lines and brass shutoffs with installations',
      'Fast 1-hour turn-around service'
    ],
    faqs: [
      {
        question: 'Should I repair or replace my leaking kitchen faucet in Atlanta?',
        answer: 'If your faucet is high quality (Moen, Kohler, Delta) and under 7 years old, replacing the internal cartridge is quick and affordable. If the metal finish is corroded or the faucet is outdated, installing a modern fixture is recommended.'
      },
      {
        question: 'Why is my outdoor hose spigot leaking inside my wall?',
        answer: 'Outdoor hose bibs can freeze and split during Atlanta winters if a garden hose is left attached in freezing weather. When turned on in spring, water leaks directly into the wall cavity. Installing a frost-free hose bib prevents this.'
      },
      {
        question: 'Why do faucet washers and seals wear out faster in Atlanta tap water?',
        answer: 'Metro Atlanta municipal utilities treat water with chloramines and chlorine disinfectants that swell and brittle-crack standard black-rubber washers. Replacing them with chloramine-resistant silicone seals and OEM ceramic cartridges prevents recurring drips.'
      },
      {
        question: 'Should I upgrade old multi-turn shutoff valves when replacing a faucet?',
        answer: 'Yes. Older multi-turn gate-style angle stops frequently seize or drip at the packing nut once disturbed. Installing solid brass 1/4-turn ball valves with braided stainless steel supply lines protects under-sink cabinets from hidden leaks.'
      }
    ],
    relatedServiceSlugs: ['bathroom-plumbing', 'kitchen-plumbing', 'plumbing-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Licensed Atlanta plumber repairing kitchen faucet ceramic cartridge and installing brass quarter-turn shutoff valves'
  },
  {
    id: 'toilet-repair',
    slug: 'toilet-repair',
    title: 'Toilet Repair & Replacement Atlanta GA',
    h1Header: 'Toilet Repair, Unclogging & Installation in Atlanta, GA',
    metaTitle: 'Toilet Repair, Unclogging & Install | Atlanta GA Plumbers',
    metaDescription: 'Need a plumber for a clogged, running, or leaking toilet in Atlanta? Same-day unclogging, wax ring repair & Toto/Kohler installs: (877) 549-0728.',
    shortDescription: 'Fast repair for running, phantom-flushing, leaking, or backed-up toilets in Atlanta. High-efficiency toilet installations and flange reconstruction.',
    category: 'residential',
    iconName: 'CheckCircle',
    avgResponseTime: 'Same Day Service',
    overview: `A running toilet can waste up to 200 gallons of water a day, while a failed wax ring or cracked closet flange lets wastewater seep silently into your bathroom subfloor and rot floor joists or loosen tile.

Atlanta Plumbing Services handles all toilet repairs, flange rebuilds, and high-efficiency WaterSense 1.28 GPF replacements throughout Metro Atlanta. Whether clearing compacted trap obstructions with protective porcelain-safe closet augers, setting reinforced silicone-wax seals flush with finished tile per 2024 IPC standards, or installing chloramine-resistant silicone flappers, fill valves, and Kohler, Toto, or American Standard fixtures, we restore reliable flushing on the first visit.`,
    commonProblems: [
      'Toilet running continuously or "phantom flushing" every few minutes',
      'Water leaking onto bathroom tile floor around the toilet base',
      'Weak flush that fails to clear bowl contents',
      'Wobbly or loose toilet rocking on bathroom floor'
    ],
    symptoms: [
      'Constant sound of running water in toilet tank',
      'Subfloor soft or tile popping near toilet base',
      'Foul sewage odor rising around toilet bottom',
      'Water level in tank overflowing into overflow tube'
    ],
    causes: [
      'Worn out flapper valve decomposed by toilet tank chemical tablets',
      'Failed wax ring seal between toilet horn and floor flange',
      'Rusted or broken floor flange collar',
      'Defective fill valve failing to shut off incoming water'
    ],
    repairProcess: [
      { step: 1, title: 'Diagnostic Assessment', description: 'We inspect fill valve, flapper, flush tower, flush lever, and check bowl stability.' },
      { step: 2, title: 'Component Replacement or Pull', description: 'If leaking at base, we pull toilet, replace wax ring, install new stainless flange bolts, and rebuild tank internals.' },
      { step: 3, title: 'Leveling & Caulk Seal', description: 'We level toilet, secure mounting bolts, and apply anti-microbial silicone caulk around base.' },
      { step: 4, title: 'Flush Test', description: 'We perform multiple test flushes to verify rapid fill, strong syphon flush, and zero base leaks.' }
    ],
    pricingFactors: [
      'Standard tank rebuild vs pulling toilet to replace wax ring and flange',
      'Floor subfloor repair requirement if wood is rotted',
      'Installation of basic high-efficiency toilet vs luxury bidet toilet'
    ],
    whyChooseUs: [
      'Stocked with Fluidmaster and OEM Toto/Kohler replacement parts',
      'Specialists in high-efficiency 1.28 GPF toilets that cut water waste',
      'Floor protection runners and boot covers on every visit',
      'Same-day service across all Atlanta neighborhoods'
    ],
    faqs: [
      {
        question: 'Why does my toilet turn on and run for a few seconds by itself?',
        answer: 'This is called a "phantom flush." It occurs when water is slowly leaking from the tank into the bowl past a worn-out flapper valve. Once the water level drops enough, the fill valve turns on automatically to refill it.'
      },
      {
        question: 'Is a leaking toilet base dangerous?',
        answer: 'Yes. Water leaking around the base of a toilet means sewage-tainted water is seeping into your subfloor every time you flush. Over time, this rots floor joists and causes major ceiling damage below.'
      },
      {
        question: 'Do you repair running luxury Toto, Kohler, and wall-hung toilets in Buckhead?',
        answer: 'Yes. We provide same-day running toilet repair across Buckhead (30305, 30319, 30326, 30327, 30342) and all Metro Atlanta—replacing chloramine-swollen flappers, Toto and Kohler canister seals, Fluidmaster PRO45 fill valves, and booster-strained shutoffs with full floor protection.'
      }
    ],
    relatedServiceSlugs: ['bathroom-plumbing', 'drain-cleaning', 'plumbing-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Master plumber rebuilding residential toilet tank fill valve, silicone flapper, and closet flange wax seal in Atlanta'
  },
  {
    id: 'garbage-disposal-repair',
    slug: 'garbage-disposal-repair',
    title: 'Garbage Disposal Repair Atlanta GA',
    h1Header: 'Garbage Disposal Repair & Installation in Atlanta, GA',
    metaTitle: 'Garbage Disposal Repair & Swap Atlanta GA | Same-Day Fix',
    metaDescription: 'Unjam, repair, or replace leaking garbage disposals in Atlanta today. Certified InSinkErator 1HP installs with written quotes: (877) 549-0728.',
    shortDescription: 'Quick unjamming, repair, and replacement of kitchen garbage disposals in Atlanta. Quiet, powerful InSinkErator units installed with leak-free plumbing.',
    category: 'residential',
    iconName: 'Settings',
    avgResponseTime: 'Same Day Service',
    overview: `A broken garbage disposal causes kitchen chaos—leading to clogged sinks, foul odors, and standing dirty water. Whether your unit is making a humming sound without spinning, leaking under the sink cabinet, or completely unresponsive, Atlanta Plumbing Services delivers fast, reliable garbage disposal repair and installation across Atlanta.

We carry 1/2 HP, 3/4 HP, and 1 HP heavy-duty stainless steel InSinkErator and Moen disposal units on our vans. We ensure proper electrical connections, anti-vibration mounts, and secure dishwasher drain hookups.`,
    commonProblems: [
      'Garbage disposal humming loudly when turned on but blades won\'t spin',
      'Water dripping from bottom housing of disposal unit underneath sink',
      'Garbage disposal completely dead with no sound or power',
      'Water draining slowly or backing up into adjacent sink bowl'
    ],
    symptoms: [
      'Foul food rot odor coming from kitchen sink',
      'Puddle of water inside kitchen sink lower cabinet',
      'Reset button on bottom of unit repeatedly tripping'
    ],
    causes: [
      'Foreign objects (bones, fruit pits, utensil, fibrous celery) jamming flywheel',
      'Internal motor water seal breakdown causing electrical shorting and bottom leak',
      'Tripped internal overload circuit breaker'
    ],
    repairProcess: [
      { step: 1, title: 'Power Isolation & Unjamming', description: 'We disconnect power and mechanically clear flywheel jams using specialized disposal wrench tools.' },
      { step: 2, title: 'Seal & Leak Check', description: 'We test for internal motor seal leaks vs sink flange seal leaks.' },
      { step: 3, title: 'Replacement Installation (if needed)', description: 'If motor seal is blown, we replace unit with a high-torque quiet InSinkErator Badger or Evolution model.' },
      { step: 4, title: 'Vibration & Drain Flow Test', description: 'We test electrical ground, check dishwasher drain knock-out, and verify leak-free operation.' }
    ],
    pricingFactors: [
      'Unjamming & electrical reset vs full unit replacement',
      'Horsepower rating of new unit (1/2 HP vs 1 HP quiet series)',
      'Electrical outlet installation requirement'
    ],
    whyChooseUs: [
      'Expert unjamming service saving you the cost of a new unit when possible',
      'Authorized installer for InSinkErator and Moen garbage disposals',
      'Includes new sink flange and plumber\'s putty seal with new units',
      'Same-day service for kitchen emergencies'
    ],
    faqs: [
      {
        question: 'Why is my garbage disposal humming but not spinning?',
        answer: 'A humming disposal means electrical power is reaching the motor, but the grinding blades are mechanically jammed by a hard object (like a bone, fruit pit, or bottle cap). Turn off power immediately and call us to unjam it safely.'
      },
      {
        question: 'Can you put coffee grounds or rice down a garbage disposal?',
        answer: 'No! Coffee grounds form a dense, paste-like sediment that clogs trap pipes, while uncooked or expanded rice swells in water and creates stubborn gelatinous clogs.'
      },
      {
        question: 'What horsepower garbage disposal is best for a family kitchen in Atlanta?',
        answer: 'For busy households, a 3/4 HP or 1.0 HP stainless-steel unit such as an InSinkErator Evolution model provides stronger anti-jam torque, quieter sound insulation, and resists chamber corrosion far better than builder-grade 1/3 HP galvanized models.'
      },
      {
        question: 'Can a leaking garbage disposal be repaired, or does it need replacement?',
        answer: 'If water leaks from the top sink flange or dishwasher hose clamp, tightening or resealing the connection solves the leak cleanly. If water drips from the bottom motor housing or reset switch, the internal shaft seal has failed and the unit requires replacement.'
      }
    ],
    relatedServiceSlugs: ['kitchen-plumbing', 'drain-cleaning', 'faucet-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Under-sink installation of stainless steel residential kitchen garbage disposal and P-trap drain assembly'
  },
  {
    id: 'sump-pump-repair',
    slug: 'sump-pump-repair',
    title: 'Sump Pump Repair & Installation Atlanta GA',
    h1Header: 'Sump Pump Repair & Installation in Atlanta, GA',
    metaTitle: 'Emergency Sump Pump Repair & Backup Install | Atlanta GA',
    metaDescription: 'Need emergency sump pump service in Atlanta? Same-day cast-iron Zoeller repair & battery-backup installs keep basements dry: (877) 549-0728.',
    shortDescription: 'Heavy-duty submersible sump pump and battery backup system installation in Atlanta. Prevent basement flooding and crawlspace moisture damage.',
    category: 'residential',
    iconName: 'ShieldAlert',
    avgResponseTime: 'Same Day / Emergency Dispatch',
    overview: `Heavy rainstorms in Metro Atlanta can quickly flood basements and crawlspaces if your sump pump fails or loses power. Standing water in basements ruins foundation structures, destroys belongings, and breeds dangerous toxic black mold in under 24 hours.

Atlanta Plumbing Services installs, repairs, and tests submersible sump pumps, dual-pump systems, and emergency battery-backup sump pumps across Atlanta. We feature heavy cast-iron Zoeller and Liberty pumps designed to move thousands of gallons per hour during Georgia downpours.`,
    commonProblems: [
      'Sump pump failing to turn on during rainstorm, causing basement water pooling',
      'Sump pump running continuously without shutting off',
      'Power outage deactivating primary pump during severe storms',
      'Check valve failure allowing water to flow backward into sump pit'
    ],
    symptoms: [
      'Loud grinding or rattling noises coming from sump basin',
      'Musty damp odors in basement or crawlspace',
      'Sump pit overflowing with water'
    ],
    causes: [
      'Stuck vertical float switch jammed against basin wall',
      'Burnt-out electric motor due to age or continuous running',
      'Debris or gravel clogging pump intake screen',
      'Frozen or clogged exterior discharge pipe line'
    ],
    repairProcess: [
      { step: 1, title: 'Basin & Electrical Diagnostic', description: 'We check power supply, test float switch, and inspect check valve functionality.' },
      { step: 2, title: 'Intake Cleaning & Impeller Test', description: 'We clear sediment debris from basin floor and inspect pump impeller assembly.' },
      { step: 3, title: 'Battery Backup System Addition', description: 'We test or install secondary battery backup pump to protect against power grid failures.' },
      { step: 4, title: 'High-Volume Water Testing', description: 'We fill pit with water to test auto-activation, check valve seal, and discharge line velocity.' }
    ],
    pricingFactors: [
      'Primary pump horsepower (1/3 HP vs 1/2 HP vs 3/4 HP cast iron unit)',
      'Addition of dual-battery backup pump and smart WiFi alert system',
      'Discharge pipe line excavation requirements'
    ],
    whyChooseUs: [
      'Commercial-grade Zoeller cast iron pumps built to last 10+ years',
      'Dual-battery backup systems ensuring protection during storm blackouts',
      'Comprehensive basement flood prevention inspections',
      'Emergency 24/7 dispatch during major rain events'
    ],
    faqs: [
      {
        question: 'Why do I need a battery backup sump pump in Atlanta?',
        answer: 'Severe storms in Atlanta often knock out power grids right when your sump pump is needed most. A battery backup system automatically takes over when power dies, keeping your basement dry for up to 48 hours.'
      },
      {
        question: 'How often should a sump pump be inspected or replaced?',
        answer: 'We recommend testing your sump pump every spring before storm season. Submersible pumps should generally be replaced every 7 to 10 years.'
      }
    ],
    relatedServiceSlugs: ['emergency-plumbing', 'drain-cleaning', 'leak-detection'],
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Cast-iron submersible primary sump pump and marine battery backup pit installation in Atlanta basement'
  },
  {
    id: 'commercial-plumbing',
    slug: 'commercial-plumbing',
    title: 'Commercial Plumbing Atlanta GA',
    h1Header: 'Commercial Plumbing Contractor Services in Atlanta, GA',
    metaTitle: 'Commercial Plumber Atlanta GA | 24/7 Priority Service',
    metaDescription: 'Licensed commercial plumbers in Atlanta for restaurants, offices & retail. Backflow testing, grease traps, drain jetting & urgent fixes: (877) 549-0728.',
    shortDescription: 'Full-service commercial plumbing for Atlanta restaurants, office parks, retail spaces, and multi-family properties. Grease traps, commercial water heaters, and code maintenance.',
    category: 'commercial',
    iconName: 'Building',
    avgResponseTime: 'Priority 30-Min Dispatch',
    overview: `A commercial plumbing breakdown can force your business to shut its doors, resulting in lost revenue, health department violations, and damaged customer trust. Atlanta Plumbing Services provides dedicated 24/7 commercial plumbing services for restaurants, hotels, corporate office towers, medical facilities, and retail centers throughout Metro Atlanta.

Our commercial master plumbers understand complex municipal commercial plumbing codes, heavy-duty grease trap regulations, backflow preventer certification, high-capacity commercial boilers, and multi-story drainage systems. We work discreetly with minimal disruption to your operations.`,
    commonProblems: [
      'Commercial kitchen grease trap backups and drain line grease blockages',
      'Commercial flushometer valve leaks in multi-stall restrooms',
      'Backflow preventer assembly test failures or annual certification needs',
      'Commercial gas water heater or boiler shutdowns in hotels and apartments'
    ],
    symptoms: [
      'Multiple commercial restrooms out of service',
      'Strong grease or sewage odors near kitchen floor sinks',
      'Low water pressure across upper floors of multi-story buildings',
      'City of Atlanta Backflow Prevention Notice of Violation'
    ],
    causes: [
      'Heavy commercial grease, oil, and food waste entering drain stack',
      'Constant high-volume usage wearing out commercial diaphragm valves',
      'Lack of routine backflow assembly and commercial water heater maintenance'
    ],
    repairProcess: [
      { step: 1, title: 'Priority Dispatch & Site Manager Triage', description: 'Our commercial team arrives promptly, reviews blueprints or mechanical layouts, and isolates the issue.' },
      { step: 2, title: 'Heavy Commercial Diagnostics', description: 'We use commercial camera scopes, high-volume hydro-jetters, and backflow differential gauges.' },
      { step: 3, title: 'Code-Compliant Execution', description: 'We complete repairs using commercial-grade heavy brass, cast iron, and high-temp components.' },
      { step: 4, title: 'Compliance Documentation', description: 'We file official backflow assembly test results and municipal health safety permits directly with City authorities.' }
    ],
    pricingFactors: [
      'Facility size and commercial equipment capacity required',
      'After-hours work schedule to avoid business downtime',
      'Annual maintenance contract vs emergency service call'
    ],
    whyChooseUs: [
      'Certified Georgia Backflow Prevention Testers on staff',
      'Priority emergency response for commercial account clients',
      'State-licensed, bonded, and covered by full commercial liability insurance',
      'Discreet service during off-peak or night hours'
    ],
    faqs: [
      {
        question: 'How often must commercial backflow preventers be tested in Atlanta?',
        answer: 'The City of Atlanta Watershed Management requires all commercial backflow preventer assemblies to be tested and certified annually by a state-licensed tester.'
      },
      {
        question: 'Do you offer preventative commercial plumbing contracts?',
        answer: 'Yes! We provide custom preventative maintenance plans including scheduled hydro-jetting, grease trap maintenance, water heater flushes, and backflow testing.'
      },
      {
        question: 'How often do Atlanta restaurants need grease interceptor service under FOG rules?',
        answer: 'Under City of Atlanta Watershed FOG regulations, commercial grease traps must be pumped whenever floating grease and settled solids reach 25% of total tank capacity, with signed waste manifests kept on-site for 3 years.'
      },
      {
        question: 'Can you perform commercial repairs after business hours to avoid downtime?',
        answer: 'Yes. We schedule non-emergency pipe tie-ins, commercial booster pump swaps, hydro-jetting, and backflow testing overnight or outside peak dining and office hours.'
      },
      {
        question: 'Who installs toilet partitions in Atlanta vs. commercial stall plumbing?',
        answer: 'Commercial toilet partitions (steel, HDPE, or phenolic stall dividers and pilasters) are installed by Division 10 restroom partition specialty contractors or commercial general contractors—while licensed commercial plumbers like Atlanta Plumbing Services handle all rough-in drainage, wall-hung toilet carriers, ADA stall toilet spacing (16–18 inch centerline, 60-inch wheelchair stall clearances), and Sloan/Zurn flushometer valves inside those stalls.'
      }
    ],
    relatedServiceSlugs: ['drain-cleaning', 'water-heater-installation', 'gas-line-repair', 'emergency-plumbing'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Commercial building plumbing infrastructure inspection and backflow valve testing in Downtown Atlanta'
  },
  {
    id: 'gas-line-repair',
    slug: 'gas-line-repair',
    title: 'Gas Leak & Gas Line Repair Atlanta GA',
    h1Header: 'Gas Leak Detection & Gas Line Repair in Atlanta, GA',
    metaTitle: 'Gas Leak Repair in Atlanta | 24/7 Emergency Gas Plumber',
    metaDescription: '24/7 gas leak repair in Atlanta: licensed detection, IFGC pressure tests & meter turn-on coordination. Free written quote: (877) 549-0728.',
    shortDescription: '24/7 licensed gas line plumbers for natural gas leak repair, electronic leak detection, pressure testing, and gas pipe installation in Atlanta, GA.',
    category: 'residential',
    iconName: 'Flame',
    avgResponseTime: 'Immediate Emergency Dispatch',
    overview: `If you smell natural gas or suspect a leak, evacuate occupants immediately without flipping electrical switches and call 911 and Atlanta Gas Light from a safe outdoor location before calling a licensed plumber. Natural gas powers Atlanta water heaters, furnaces, ranges, and outdoor kitchens, so any pressure drop or corroded fitting demands a Georgia-licensed fuel gas contractor.

Atlanta Plumbing Services provides 24/7 emergency gas leak repair, electronic gas line leak detection, manometer pressure decay testing, and new black-iron or bonded CSST gas line installations across Metro Atlanta. We isolate leaking unions, complete municipal inspections for Atlanta Gas Light red-tag service turn-ons, and size 3/4-inch trunks for 199,000 BTU tankless water heaters under Georgia Fuel Gas Code.`,
    commonProblems: [
      'Gas pipe leak caused by loose fittings or corroded gas line section',
      'Atlanta Gas Light red-tagging gas service due to pressure drop',
      'Need dedicated gas line for new outdoor kitchen, grill, or fire pit',
      'Installing gas supply for new tankless water heater upgrade'
    ],
    symptoms: [
      'Distinct rotten egg or sulfur smell near gas appliances or walls',
      'Hissing or whistling sound coming from gas lines',
      'Dead or yellow grass patch over underground gas line path',
      'Dizziness, nausea, or headache when inside home'
    ],
    causes: [
      'Vibration loosening threaded gas pipe joints',
      'Corrosion on underground flexible gas appliance connectors',
      'Accidental puncture during home renovation or excavation'
    ],
    repairProcess: [
      { step: 1, title: 'Safety Evacuation & Pressure Drop Test', description: 'We isolate gas meter shutoff and perform high-sensitivity digital air pressure testing.' },
      { step: 2, title: 'Electronic Leak Location', description: 'We use sniffer gas detectors and bubble solutions to pinpoint the exact leaking joint.' },
      { step: 3, title: 'Pipe Replacement & Threading', description: 'We cut black iron or CSST gas pipe, apply gas-rated pipe dope, and torque fittings.' },
      { step: 4, title: 'City Inspection & Gas Relight', description: 'We coordinate gas utility inspection and safely relight all gas appliance pilots.' }
    ],
    pricingFactors: [
      'Pipe length and material (black iron vs Gastite CSST tubing)',
      'Underground trenching requirements for outdoor lines',
      'City inspection and gas utility turn-on coordination'
    ],
    whyChooseUs: [
      'Georgia-licensed Master Plumbers certified in fuel gas piping',
      'Immediate 24/7 emergency gas leak response',
      'Pressure testing compliance for Atlanta Gas Light service turn-on',
      'Safe gas line extensions for indoor and outdoor appliances'
    ],
    faqs: [
      {
        question: 'What should I do immediately if I smell gas in my Atlanta home?',
        answer: 'Evacuate all occupants and pets from the building immediately. Do NOT flip light switches, use phones inside, or light flames. Call 911 and Atlanta Gas Light from outside, then call Atlanta Plumbing Services at (877) 549-0728.'
      },
      {
        question: 'Can Atlanta Plumbing Services install a gas line for my outdoor grill?',
        answer: 'Yes! We run underground yellow PE gas pipe to install convenient natural gas quick-connect outlets for outdoor grills, fire pits, and pool heaters so you never need propane tanks again.'
      },
      {
        question: 'What should I do if I smell gas?',
        answer: 'Leave the area, avoid switches/flames, call 911 or your gas utility from outside, then call (877) 549-0728 for gas line repair.'
      }
    ],
    relatedServiceSlugs: ['water-heater-installation', 'emergency-plumbing', 'kitchen-plumbing'],
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Licensed Atlanta master plumber testing residential natural gas line pressure and shutoff valves'
  },
  {
    id: 'bathroom-plumbing',
    slug: 'bathroom-plumbing',
    title: 'Bathroom Plumbing Services Atlanta GA',
    h1Header: 'Bathroom Plumbing & Remodeling in Atlanta, GA',
    metaTitle: 'Bathroom Plumbing & Remodel Atlanta GA | Tubs & Showers',
    metaDescription: 'Fix leaking shower valves, replace tub drains, or schedule bathroom remodel rough-ins in Atlanta with licensed master plumbers: (877) 549-0728.',
    shortDescription: 'Comprehensive bathroom plumbing repair, remodel rough-in, tub/shower valve replacement, vanity installation, and tile shower pan leak fixes in Atlanta.',
    category: 'residential',
    iconName: 'Home',
    avgResponseTime: 'Same Day Service',
    overview: `Bathrooms carry the highest concentration of supply lines, mixing valves, and waste traps in a home. Even a minor cartridge leak, slow shower drain, or failing temperature-balance valve can quickly disrupt daily routines or stain ceilings below.

Atlanta Plumbing Services provides full-service bathroom plumbing repairs and remodeling across Atlanta. Whether you need an anti-scald pressure-balance shower valve installed, a clawfoot bathtub plumbed in Buckhead, a leaky vanity fixture replaced in Inman Park, or drain rough-ins for a basement bathroom addition, our master plumbers deliver code-compliant installation.`,
    commonProblems: [
      'Shower leaking water through ceiling into lower floor living space',
      'Shower valve fluctuating between freezing cold and scalding hot water',
      'Bathroom vanity sink draining slowly or backing up',
      'Tub drain stopper jammed open or stuck closed'
    ],
    symptoms: [
      'Water stains under shower base',
      'Hard water scaling around showerhead nozzles',
      'Low shower water pressure'
    ],
    causes: [
      'Failed shower pan liner allowing water through tile grout',
      'Worn out pressure-balance cartridge inside shower valve',
      'Hair and soap scum accumulation in shower trap'
    ],
    repairProcess: [
      { step: 1, title: 'Diagnostic Inspection', description: 'We test valve pressure, trace ceiling leaks, and check shower pan integrity.' },
      { step: 2, title: 'Valve & Trim Upgrade', description: 'We replace outdated shower valves with modern anti-scald Kohler or Moen thermostatic valves.' },
      { step: 3, title: 'Fixture & Drain Setup', description: 'We connect vanities, vessels, toilets, and freestanding tubs with code-compliant traps.' },
      { step: 4, title: 'Watertight Seal & Test', description: 'We pressure-test supply lines and silicone-seal fixture bases.' }
    ],
    pricingFactors: [
      'Minor cartridge repair vs behind-tile shower valve replacement',
      'Freestanding tub installation requiring floor drain relocation',
      'Rough-in plumbing for new bathroom addition'
    ],
    whyChooseUs: [
      'Master Plumber craftsmanship for luxury bathroom remodels',
      'Specialists in historic home bathroom plumbing (Buckhead, Virginia-Highland)',
      'Anti-scald safety shower valve installations protecting children and seniors',
      'Clean work areas with floor protection runners'
    ],
    faqs: [
      {
        question: 'Why does my shower temperature drop whenever someone flushes a toilet?',
        answer: 'This happens in older plumbing systems lacking pressure-balanced shower valves. Installing a modern thermostatic or pressure-balanced shower cartridge keeps water temperature steady regardless of other household water usage.'
      },
      {
        question: 'How do I know if my shower pan liner is leaking?',
        answer: 'If water stains appear on the ceiling directly beneath your shower only while someone is taking a shower (and not when running water into a bucket), your under-tile shower pan liner has likely deteriorated.'
      },
      {
        question: 'Do bathroom remodels and new basement bathrooms require plumbing permits in Atlanta?',
        answer: 'Yes. Adding a new toilet, moving drain stacks, or roughing in a basement wet bar or shower requires municipal permitting and rough-in pressure/DWV testing under 2024 IPC and Georgia Rule 120-3-3; like-for-like faucet trim or toilet swaps do not.'
      },
      {
        question: 'What causes slow-draining bathroom sinks and foul odors?',
        answer: 'Hair and soap buildup trapped around pop-up stoppers or dried-out P-trap seals are the primary causes. If multiple bathroom fixtures drain slowly together or gurgle, a roof vent blockage or main sewer restriction may be present.'
      }
    ],
    relatedServiceSlugs: ['toilet-repair', 'faucet-repair', 'drain-cleaning', 'plumbing-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Custom walk-in shower drain plumbing and pressure balanced thermostatic mixing valve installation'
  },
  {
    id: 'kitchen-plumbing',
    slug: 'kitchen-plumbing',
    title: 'Kitchen Plumbing Services Atlanta GA',
    h1Header: 'Kitchen Plumbing Services, Repair & Installations in Atlanta, GA',
    metaTitle: 'Kitchen Plumbing Services & Sink Repair | Atlanta GA 24/7',
    metaDescription: 'Need kitchen plumbing services in Atlanta? Same-day fixes for under-sink leaks, drain traps, disposals, pot fillers & ice maker lines: (877) 549-0728.',
    shortDescription: 'Full kitchen plumbing repair and installation in Atlanta. Ice maker water lines, kitchen sink installation, garbage disposals, and gas range hookups.',
    category: 'residential',
    iconName: 'Coffee',
    avgResponseTime: 'Same Day Service',
    overview: `Kitchen plumbing handles heavy daily demand across sinks, dishwashers, disposals, and refrigerator water lines, so even a slow leak under a cabinet can warp cabinetry and hardwood floors.

Atlanta Plumbing Services offers complete kitchen plumbing repairs and fixture installations across Atlanta. We install stainless steel and granite composite kitchen sinks, hook up dishwashers with proper high loops or air gaps, run copper or braided ice maker lines, replace jammed garbage disposals, and install gas lines for kitchen ranges.`,
    commonProblems: [
      'Kitchen sink strainer basket leaking water into lower cabinets',
      'Refrigerator ice maker water line leaking or clogged with scale',
      'Dishwasher failing to drain, leaving standing dirty water inside tub',
      'Pot filler faucet leaking over stove top'
    ],
    symptoms: [
      'Swollen wood or water warping in lower kitchen cabinets',
      'Water pooling behind refrigerator',
      'Kitchen drain emitting rotten food odor'
    ],
    causes: [
      'Plastic saddle valves on ice maker lines cracking over time',
      'Dishwasher high drain loop missing, causing sink backflow',
      'Plumber\'s putty seal eroding around sink strainer rim'
    ],
    repairProcess: [
      { step: 1, title: 'Cabinet Inspection', description: 'We inspect sink strainers, P-traps, angle stop valves, and appliance supply lines.' },
      { step: 2, title: 'Upgrade Supply Lines', description: 'We replace outdated plastic saddle valves with solid brass quarter-turn tee valves and stainless braided hoses.' },
      { step: 3, title: 'Fixture / Appliance Hookup', description: 'We mount sink, set up high-loop dishwasher drain, and connect gas lines or ice maker feeds.' },
      { step: 4, title: 'Full Capacity Water Test', description: 'We fill sink to overflow rim, drain rapidly, and check every joint under high flow.' }
    ],
    pricingFactors: [
      'Replacing ice maker line vs full kitchen sink relocation',
      'Installation of luxury undermount sink in granite countertops',
      'Gas range conversion requiring dedicated line'
    ],
    whyChooseUs: [
      'Solid copper & stainless braided lines—never cheap plastic tubing',
      'Specialists in kitchen remodel plumbing rough-ins',
      'Proper dishwasher air gap / high drain loop code setup',
      'Same-day service for kitchen leak emergencies'
    ],
    faqs: [
      {
        question: 'Why is dirty sink water backing up into my dishwasher?',
        answer: 'This happens when the dishwasher drain hose is installed without a "high drain loop" or air gap. Without this high loop, dirty water from your kitchen sink drain flows backward into your dishwasher tub.'
      },
      {
        question: 'Are saddle valves for refrigerator ice makers safe?',
        answer: 'No. Needle saddle valves puncture small holes in copper pipe and are prone to sudden leaks. We always replace them with solid brass quarter-turn shutoff valves for reliable leak protection.'
      },
      {
        question: 'Can you install a pot filler faucet or dedicated Reverse Osmosis drinking line?',
        answer: 'Yes. We rough in behind-range pot filler cold supply lines with dual shutoff control and install ASSE-compliant under-sink Reverse Osmosis systems connected to your refrigerator ice maker.'
      },
      {
        question: 'What is the proper way to fix a chronically slow kitchen sink drain?',
        answer: 'Avoid harsh liquid drain openers that pool against PVC seals. Mechanical snake clearing or 3,500–4,000 PSI hydro-jetting removes solidified cooking fats and food sludge along horizontal 1.5-inch and 2-inch branch lines cleanly.'
      }
    ],
    relatedServiceSlugs: ['garbage-disposal-repair', 'faucet-repair', 'drain-cleaning', 'gas-line-repair'],
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Under-sink kitchen plumbing setup with double bowl stainless sink, P-trap, and dishwasher hookup'
  }
];

export const SERVICES_DATA: ServiceItem[] = RAW_SERVICES_DATA.map((service) => {
  const extraFaqs = SERVICE_LONG_TAIL_FAQS[service.slug] || [];
  const repairScenarios = SERVICE_REPAIR_SCENARIOS[service.slug] || [];
  return {
    ...service,
    repairScenarios,
    faqs: [...service.faqs, ...extraFaqs]
  };
});
