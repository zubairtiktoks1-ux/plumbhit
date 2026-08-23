import { NeighborhoodItem } from '../types';

export const NEIGHBORHOODS_DATA: NeighborhoodItem[] = [
  {
    id: 'downtown-atlanta',
    slug: 'downtown-atlanta',
    name: 'Downtown Atlanta',
    metaTitle: 'Plumber Downtown Atlanta GA | 24/7 Emergency Plumbing Service',
    metaDescription: 'Need a plumber in Downtown Atlanta? Fast emergency repairs for condos, high-rises, commercial offices & homes. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30303', '30308', '30312', '30313', '30314'],
    county: 'Fulton County',
    landmark: 'Centennial Olympic Park & Georgia State University',
    intro: 'Downtown Atlanta is the bustling urban core of Metro Atlanta, packed with high-rise residential condos, commercial office towers, historic loft conversions, and major sports arenas. Plumbing in Downtown Atlanta presents unique challenges—including high water pressure in multi-story buildings, complex commercial stack drainage, and strict HOA access guidelines. Atlanta Plumbing provides rapid 24/7 plumbing repair across Downtown Atlanta.',
    housingTypes: 'High-rise residential condos, loft conversions, historic mid-rises, commercial office spaces, and student housing.',
    commonPlumbingIssues: [
      'High water pressure spikes causing pressure reducing valve (PRV) failures in high-rises',
      'Vertical drain stack clogs affecting multiple floor condo units',
      'Aging galvanized supply lines in converted industrial lofts',
      'Commercial flushometer leaks in high-traffic office restrooms'
    ],
    servicesOffered: [
      'Emergency High-Rise Plumbing Repair',
      'Condo Supply Line & Valve Replacement',
      'Commercial Backflow Testing & Jetting',
      'Tankless Water Heater Maintenance'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['Midtown Atlanta', 'Old Fourth Ward', 'Inman Park', 'Downtown Decatur'],
    waterInfrastructure: {
      waterSource: 'City of Atlanta Hemphill & Chattahoochee Water Treatment Plants',
      typicalWaterPressure: '80 - 115 PSI (High Pressure Zone - PRV mandatory)',
      predominantSoil: 'Dense Urban Backfill over Piedmont Mica-Schist Bedrock',
      predominantPipeAges: '1910s-1940s Cast Iron Stacks & Modern Type-L Copper / PEX-a',
      backflowMandates: 'Annual DCVA / RPZ Certified Testing Required (City of Atlanta Watershed)',
      buildingCodeStandard: '2024 International Plumbing Code (IPC) with GA Rule 120-3-3'
    },
    faqs: [
      {
        question: 'Do you work with Downtown Atlanta condo HOA insurance and parking rules?',
        answer: 'Yes! Our plumbers carry full $2M commercial liability insurance and are familiar with Downtown condo loading dock, elevator reservation, and HOA water shutoff requirements.'
      },
      {
        question: 'How fast can you respond to a water leak in a Downtown Atlanta loft?',
        answer: 'We maintain dedicated mobile units stationed in central Atlanta, allowing us to arrive at Downtown locations within 25 to 35 minutes.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'midtown-atlanta',
    slug: 'midtown-atlanta',
    name: 'Midtown Atlanta',
    metaTitle: 'Plumber Midtown Atlanta GA | 24/7 Local Plumbing Company',
    metaDescription: 'Top-rated plumbers in Midtown Atlanta GA. High-rise condo leaks, luxury water heater replacement, drain clearing. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30308', '30309', '30363'],
    county: 'Fulton County',
    landmark: 'Piedmont Park & High Museum of Art',
    intro: 'Midtown Atlanta is renowned for its vibrant arts district, luxury high-rise residential towers, tech campuses, and historic bungalows along Piedmont Park. Plumbing repairs in Midtown demand absolute precision—whether navigating delicate tile finishes in luxury condo bathrooms or servicing high-volume commercial kitchens along Peachtree Street. Atlanta Plumbing is Midtown\'s trusted 24/7 master plumbing partner.',
    housingTypes: 'Luxury high-rise residential towers, modern apartment complexes, mid-century homes near Piedmont Park, and commercial retail.',
    commonPlumbingIssues: [
      'Silent water leaks in luxury condo bathroom subfloors',
      'Tankless water heater error codes due to high hard mineral demand',
      'Garbage disposal jams in high-density residential kitchens',
      'Main sewer branch backups in historic homes near Piedmont Park'
    ],
    servicesOffered: [
      'Luxury Bathroom Faucet & Valve Repair',
      'High-Rise Water Heater Upgrades',
      'Drain Hydro-Jetting & Video Inspection',
      'Emergency Leak Detection'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['Downtown Atlanta', 'Buckhead', 'Virginia-Highland', 'Old Fourth Ward'],
    waterInfrastructure: {
      waterSource: 'Chattahoochee Water Treatment Plant & City of Atlanta Watershed',
      typicalWaterPressure: '75 - 110 PSI (PRV Recommended for High-Rise Levels 1-12)',
      predominantSoil: 'Piedmont Cecil Clay Loam with High Compaction Resistance',
      predominantPipeAges: '1920s Bungalow Galvanized/Cast Iron & 2000s High-Rise Copper/CPVC',
      backflowMandates: 'Annual RPZ Backflow Testing Required on Commercial Lines',
      buildingCodeStandard: '2024 International Plumbing Code (IPC) with GA State Amendments'
    },
    faqs: [
      {
        question: 'Can you repair tankless water heaters in Midtown Atlanta condos?',
        answer: 'Yes! We are certified technicians for Rheem, Rinnai, and Navien tankless units commonly installed in Midtown high-rise residences.'
      },
      {
        question: 'What causes low water pressure in Midtown apartment towers?',
        answer: 'Low water pressure in high-rises usually stems from a failing pressure reducing valve (PRV) on your unit\'s branch line or booster pump fluctuations.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'buckhead',
    slug: 'buckhead',
    name: 'Buckhead',
    metaTitle: 'Plumber Buckhead Atlanta GA | Luxury Home Plumbing Experts',
    metaDescription: 'Trusted plumber in Buckhead Atlanta GA. Master plumbing service for luxury estates, whole-home repiping, water heaters & sewer repairs. Call (877) 549-0728.',
    zipCodes: ['30305', '30319', '30326', '30327', '30342'],
    county: 'Fulton County',
    landmark: 'Lenox Square, Phipps Plaza & Governor\'s Mansion',
    intro: 'Buckhead is Atlanta\'s premier neighborhood, famous for sprawling luxury estates, high-end shopping districts, and historic architecture. Plumbing systems in Buckhead often feature multi-bathroom luxury setups, recirculating hot water loops, custom gas fire features, and extensive underground sewer laterally runs surrounded by mature oak trees. Atlanta Plumbing provides white-glove, master-licensed plumbing solutions across Buckhead.',
    housingTypes: 'Multi-million dollar luxury estates, historic Tudor homes, custom new builds, and upscale gated communities.',
    commonPlumbingIssues: [
      'Tree root intrusion in long sewer main laterals from mature oak trees',
      'Complex hot water recirculating pump failures causing long hot water waits',
      'Low pressure in multi-head custom thermostatic luxury showers',
      'Underground main water supply line leaks in long estate driveways'
    ],
    servicesOffered: [
      'Whole-House PEX & Copper Repiping',
      'Custom Thermostatic Shower Valve Repair',
      'Trenchless Sewer Line Replacement',
      'Outdoor Gas Line Installation for Fire Pits'
    ],
    averageResponseTime: '30 Mins',
    nearbyNeighborhoods: ['Midtown Atlanta', 'Sandy Springs', 'Brookhaven', 'Chastain Park'],
    waterInfrastructure: {
      waterSource: 'Fulton County Water System & North Atlanta Pressure Zone 3',
      typicalWaterPressure: '65 - 90 PSI (Estate Multi-Head Booster Controls in Place)',
      predominantSoil: 'Deep Red Piedmont Clay with High Subsurface Tree Root Activity',
      predominantPipeAges: '1950s-1980s Copper/Cast Iron & 2010s Custom PEX-a Expansion Loops',
      backflowMandates: 'Annual Testing on Irrigation, Pool Fill & Fire Suppression Lines',
      buildingCodeStandard: '2024 IPC & Fulton County Health & Safety Building Codes'
    },
    faqs: [
      {
        question: 'Do you offer white-glove floor protection for Buckhead estate homes?',
        answer: 'Absolutely. Our plumbers wear shoe covers, lay padded floor runners, and use drop cloths on all surfaces to keep your Buckhead home spotless.'
      },
      {
        question: 'Why does it take so long to get hot water to my Buckhead master bath?',
        answer: 'Large homes often require a dedicated hot water recirculation pump. If your pump fails, water cools in long pipe runs. We repair and install smart instant hot water loops.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'virginia-highland',
    slug: 'virginia-highland',
    name: 'Virginia-Highland',
    metaTitle: 'Plumber Virginia-Highland Atlanta GA | Historic Home Plumbing',
    metaDescription: 'Expert plumber in Virginia-Highland Atlanta. Historic Craftsman plumbing repairs, polybutylene pipe replacement, drain cleaning. Call (877) 549-0728.',
    zipCodes: ['30306'],
    county: 'Fulton / DeKalb County',
    landmark: 'Virginia-Highland Shops & Orme Park',
    intro: 'Virginia-Highland ("VaHi") is famed for its walkable bungalow shopping streets, historic 1920s Craftsman homes, and vibrant community spirit. Many historic homes in Virginia-Highland still house legacy galvanized iron pipes, clay sewer lines, or uninsulated crawlspace water lines. Atlanta Plumbing specializes in preserving historic charm while upgrading plumbing infrastructure to modern reliability.',
    housingTypes: '1920s Craftsman bungalows, renovated historic homes, Tudor cottages, and boutique apartments.',
    commonPlumbingIssues: [
      'Galvanized water pipes restricted by internal rust scale',
      'Cracked clay sewer laterals infested with tree roots',
      'Frozen uninsulated water lines in narrow crawlspaces during cold snaps',
      'Corroded brass shower valves in original clawfoot tubs'
    ],
    servicesOffered: [
      'Historic Craftsman Pipe Upgrades',
      'Crawlspace Pipe Insulation & PEX Repiping',
      'Drain Cleaning & Hydro-Jetting',
      'Tankless Water Heater Conversion'
    ],
    averageResponseTime: '30 Mins',
    nearbyNeighborhoods: ['Midtown Atlanta', 'Inman Park', 'Candler Park', 'Morningside'],
    waterInfrastructure: {
      waterSource: 'City of Atlanta Hemphill Treatment Station',
      typicalWaterPressure: '60 - 80 PSI (Moderate Gravity Pressure Profile)',
      predominantSoil: 'Piedmont Fine Sandy Loam over Dense Clay Layer',
      predominantPipeAges: '1915-1935 Galvanized Steel Supply & Vitrified Clay Tile Sewer Laterals',
      backflowMandates: 'Residential Dual Check at Meter; Commercial RPZ for VaHi Retail',
      buildingCodeStandard: '2024 International Plumbing Code & Historic Preservation Guidelines'
    },
    faqs: [
      {
        question: 'Can you upgrade plumbing in a 1920s Virginia-Highland bungalow without tearing down plaster walls?',
        answer: 'Yes! We specialize in minimal-invasive PEX repiping that fishes flexible pipes through existing wall cavities, preserving original historic plaster and trim.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'inman-park',
    slug: 'inman-park',
    name: 'Inman Park',
    metaTitle: 'Plumber Inman Park Atlanta GA | Emergency Plumbing Company',
    metaDescription: 'Plumbing repair in Inman Park Atlanta GA. Victorian home plumbing specialists, sewer line camera inspection, water heaters. Call (877) 549-0728.',
    zipCodes: ['30307'],
    county: 'Fulton County',
    landmark: 'Krog Street Market & Atlanta BeltLine Eastside Trail',
    intro: 'Inman Park is Atlanta\'s first planned suburb, famous for grand Victorian mansions, lush parks, and proximity to the Atlanta BeltLine and Krog Street Market. Plumbing in Inman Park requires deep expertise in working with historic structures, clay sewer pipes, and modern commercial kitchen spaces along the BeltLine. Atlanta Plumbing is proud to be Inman Park\'s trusted local plumber.',
    housingTypes: 'Restored Victorian mansions, Craftsman homes, BeltLine modern lofts, and trendy dining venues.',
    commonPlumbingIssues: [
      'Cast iron stack pipe cracking inside historic Victorian walls',
      'Frequent root blockages in main sewer lines leading to street mains',
      'Dripping vintage brass bathroom fixtures',
      'Water heater breakdowns in tight basement cellars'
    ],
    servicesOffered: [
      'Victorian Home Plumbing Restoration',
      'HD Video Sewer Inspection',
      'Sump Pump & Basement Waterproofing',
      'Commercial Restaurant Plumbing'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['Old Fourth Ward', 'Virginia-Highland', 'Candler Park', 'Little Five Points'],
    waterInfrastructure: {
      waterSource: 'City of Atlanta Watershed Management - East Side Trunk',
      typicalWaterPressure: '65 - 85 PSI',
      predominantSoil: 'Piedmont Red Clay with Historic Backfill Sediments',
      predominantPipeAges: '1890s Victorian Cast Iron Bell-and-Spigot Stacks & Type-L Copper',
      backflowMandates: 'City of Atlanta Annual Cross-Connection Certification',
      buildingCodeStandard: '2024 IPC with State of Georgia Standard Plumbing Code'
    },
    faqs: [
      {
        question: 'Do you service commercial restaurants near Krog Street Market in Inman Park?',
        answer: 'Yes! We provide 24/7 commercial plumbing, grease trap jetting, and gas line repairs for Inman Park eateries and businesses.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'old-fourth-ward',
    slug: 'old-fourth-ward',
    name: 'Old Fourth Ward (O4W)',
    metaTitle: 'Plumber Old Fourth Ward Atlanta GA | 24/7 Local Plumber',
    metaDescription: 'Fast plumbing service in Old Fourth Ward (O4W) Atlanta. BeltLine lofts, commercial kitchens, emergency leaks & water heaters. Call (877) 549-0728.',
    zipCodes: ['30312', '30308'],
    county: 'Fulton County',
    landmark: 'Ponce City Market & Historic Fourth Ward Park',
    intro: 'Old Fourth Ward (O4W) is one of Atlanta\'s most dynamic neighborhoods, blending historic industrial brick lofts, new urban residential apartments, Ponce City Market, and the Atlanta BeltLine. Plumbing in O4W spans from historic cast iron lines to ultra-modern eco-friendly fixture setups. Atlanta Plumbing provides fast 24/7 plumbing dispatch throughout Old Fourth Ward.',
    housingTypes: 'Converted industrial brick lofts, modern mid-rise apartments, renovated urban bungalows, and Ponce City Market commercial spaces.',
    commonPlumbingIssues: [
      'High water usage strain on water heaters in multi-tenant lofts',
      'Kitchen sink disposal clogs in high-density loft apartments',
      'Slab leaks under concrete ground floors',
      'Commercial backflow prevention issues'
    ],
    servicesOffered: [
      'Loft Plumbing Repair & Upgrades',
      'Gas Line Repair for Ranges & Heaters',
      'Emergency Leak Location',
      'Commercial Backflow Certification'
    ],
    averageResponseTime: '20 - 30 Mins',
    nearbyNeighborhoods: ['Downtown Atlanta', 'Inman Park', 'Midtown Atlanta', 'Cabbagetown'],
    waterInfrastructure: {
      waterSource: 'Hemphill Water Treatment Grid via Boulevard Trunk Line',
      typicalWaterPressure: '75 - 100 PSI (Commercial Boosters in Multi-Family Lofts)',
      predominantSoil: 'Urban Fill over Piedmont Quartzite-Gneiss Bedrock',
      predominantPipeAges: '1920s Industrial Cast Iron, 1990s Polybutylene & 2020s PEX-a',
      backflowMandates: 'Commercial RPZ Testing for Ponce City Market & BeltLine Commercial Hubs',
      buildingCodeStandard: '2024 IPC with Georgia Environmental Protection Rule 120-3-3'
    },
    faqs: [
      {
        question: 'Where is your shop located in relation to Old Fourth Ward?',
        answer: 'Our main office is right in O4W at 701 John Wesley Dobbs Ave NE! We are literally minutes away from any emergency in Old Fourth Ward.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'decatur',
    slug: 'decatur',
    name: 'Decatur',
    metaTitle: 'Plumber Decatur GA | 24/7 Emergency Plumbing Services',
    metaDescription: 'Trusted plumbers in Decatur GA. Water heater repair, sewer line replacement, drain cleaning & emergency leaks. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30030', '30032', '30033'],
    county: 'DeKalb County',
    landmark: 'Decatur Square & Agnes Scott College',
    intro: 'Decatur is a historic city within Metro Atlanta known for top-rated schools, lively Decatur Square dining, and tree-lined neighborhoods of brick ranches and Craftsman homes. DeKalb County plumbing infrastructure faces challenges from mature tree root systems and aging municipal sewer connections. Atlanta Plumbing provides full-service plumbing repair across Decatur GA.',
    housingTypes: 'Mid-century brick ranches, historic Craftsman homes, new infill modern builds, and commercial Square storefronts.',
    commonPlumbingIssues: [
      'Severe tree root intrusion in DeKalb County sewer laterals',
      'Failed water pressure reducing valves (PRV) causing fixture leaks',
      'Corroded galvanized water pipes in 1950s Decatur ranches',
      'Tank water heater sediment buildup'
    ],
    servicesOffered: [
      'Trenchless Sewer Line Repair',
      'Water Pressure Regulator Replacement',
      'Drain Hydro-Jetting & Root Removal',
      'Water Heater Repair & Installation'
    ],
    averageResponseTime: '30 Mins',
    nearbyNeighborhoods: ['Avondale Estates', 'Candler Park', 'Druid Hills', 'East Lake'],
    faqs: [
      {
        question: 'Do you handle DeKalb County plumbing permits for Decatur homes?',
        answer: 'Yes! We obtain all required DeKalb County or City of Decatur building and plumbing permits for water heater replacements and sewer line repairs.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'sandy-springs',
    slug: 'sandy-springs',
    name: 'Sandy Springs',
    metaTitle: 'Plumber Sandy Springs GA | Top Local Plumbing Company',
    metaDescription: 'Top-rated plumbers in Sandy Springs GA. Emergency plumbing, slab leak detection, water heater replacement. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30328', '30338', '30350', '30342'],
    county: 'Fulton County',
    landmark: 'City Springs & Chattahoochee River National Recreation Area',
    intro: 'Sandy Springs borders the Chattahoochee River north of Buckhead, boasting expansive residential subdivisions, estate homes, corporate headquarters, and vibrant shopping centers. With homes built across various decades, Sandy Springs residents frequently encounter slab leaks, aging water heaters, and sewer lateral issues. Atlanta Plumbing delivers fast, reliable plumbing in Sandy Springs GA.',
    housingTypes: 'Suburban single-family subdivisions, riverfront estates, townhomes, and office parks.',
    commonPlumbingIssues: [
      'Under-slab copper pipe leaks in 1970s split-level homes',
      'Aging water heaters leaking in attics and garages',
      'Low water pressure from faulty main PRV valves',
      'Sump pump failures in crawlspaces near the Chattahoochee River'
    ],
    servicesOffered: [
      'Electronic Slab Leak Detection',
      'Emergency Water Heater Replacement',
      'Sump Pump & Battery Backup Installation',
      'Whole House PEX Repiping'
    ],
    averageResponseTime: '30 - 40 Mins',
    nearbyNeighborhoods: ['Buckhead', 'Dunwoody', 'Roswell', 'Brookhaven'],
    faqs: [
      {
        question: 'Why are slab leaks so common in Sandy Springs split-level homes?',
        answer: 'Many Sandy Springs homes built in the 1970s have copper water lines laid directly beneath concrete slabs. Soil friction and thermal expansion cause pinhole leaks in the copper.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'alpharetta',
    slug: 'alpharetta',
    name: 'Alpharetta',
    metaTitle: 'Plumber Alpharetta GA | 24/7 Emergency Plumbing Services',
    metaDescription: 'Expert plumbers in Alpharetta GA. Master plumbing service for Avalon, downtown Alpharetta homes & businesses. Call (877) 549-0728 for same-day repairs.',
    zipCodes: ['30004', '30005', '30009', '30022'],
    county: 'Fulton County',
    landmark: 'Avalon & Ameris Bank Amphitheatre',
    intro: 'Alpharetta is North Fulton\'s thriving tech hub, celebrated for master-planned neighborhoods, top schools, and premier shopping at Avalon. Homes in Alpharetta benefit from modern plumbing layouts, but still experience water heater breakdowns, garbage disposal jams, gas line extensions, and outdoor irrigation backflow issues. Atlanta Plumbing provides 24/7 master plumbing across Alpharetta.',
    housingTypes: 'Modern master-planned subdivisions, executive estates, luxury townhomes, and commercial retail.',
    commonPlumbingIssues: [
      '10-12 year old water heaters leaking in executive homes',
      'High water pressure damaging modern fixture cartridges',
      'Gas line runs for luxury outdoor kitchens and fire pits',
      'Garbage disposal jams in high-use family kitchens'
    ],
    servicesOffered: [
      'Tankless Water Heater Upgrades',
      'Outdoor Gas Line Installation',
      'Backflow Assembly Testing',
      'Garbage Disposal & Sink Repair'
    ],
    averageResponseTime: '35 - 45 Mins',
    nearbyNeighborhoods: ['Roswell', 'Johns Creek', 'Milton', 'Cumming'],
    faqs: [
      {
        question: 'Do you install natural gas lines for outdoor kitchens in Alpharetta?',
        answer: 'Yes! We run certified underground gas lines for outdoor grills, fire pits, and pool heaters in Alpharetta subdivisions.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'roswell',
    slug: 'roswell',
    name: 'Roswell',
    metaTitle: 'Plumber Roswell GA | Local 24/7 Plumbing Company',
    metaDescription: 'Trusted local plumber in Roswell GA. Emergency plumbing repairs, water heater replacements, drain cleaning & sewer fixes. Call (877) 549-0728.',
    zipCodes: ['30075', '30076'],
    county: 'Fulton County',
    landmark: 'Canton Street Historic District & Vickery Creek',
    intro: 'Roswell blends historic Southern charm along Canton Street with expansive family neighborhoods along the Chattahoochee River. Roswell plumbing systems range from historic mill village properties to mid-century ranches and modern riverfront estates. Atlanta Plumbing delivers reliable 24/7 plumbing repair throughout Roswell GA.',
    housingTypes: 'Historic Canton Street homes, mid-century brick ranches, riverfront estates, and commercial dining venues.',
    commonPlumbingIssues: [
      'Sewer line backups from mature pine and oak root systems',
      'Crawlspace moisture and pipe freeze during winter',
      'Corroded water supply lines in older Roswell ranches',
      'Commercial kitchen plumbing along Canton Street'
    ],
    servicesOffered: [
      'Sewer Camera Inspection & Jetting',
      'Crawlspace Pipe Insulation',
      'Water Heater Repair & Replacement',
      'Commercial Restaurant Plumbing'
    ],
    averageResponseTime: '35 - 45 Mins',
    nearbyNeighborhoods: ['Alpharetta', 'Sandy Springs', 'Dunwoody', 'East Cobb'],
    faqs: [
      {
        question: 'How do I prevent my crawlspace pipes from freezing in Roswell?',
        answer: 'We install heavy-duty foam pipe insulation, seal crawlspace foundation vents, and replace exposed lines with flexible freeze-resistant PEX.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'marietta',
    slug: 'marietta',
    name: 'Marietta',
    metaTitle: 'Plumber Marietta GA | 24/7 Emergency Plumbing Repair',
    metaDescription: 'Fast emergency plumbing in Marietta GA. Master plumbers for sewer leaks, water heaters, drain cleaning & pipe repairs. Call (877) 549-0728.',
    zipCodes: ['30060', '30062', '30064', '30066', '30067', '30068'],
    county: 'Cobb County',
    landmark: 'Marietta Square & Kennesaw Mountain',
    intro: 'Marietta is the county seat of Cobb County, famous for historic Marietta Square, Kennesaw Mountain Battlefield, and diverse suburban neighborhoods. Marietta homes built in the 1970s and 1980s often contain polybutylene piping or aging galvanized water mains that require professional replacement. Atlanta Plumbing provides 24/7 plumbing service across Marietta.',
    housingTypes: 'Historic Victorian homes near the Square, 1980s suburban subdivisions, East Cobb executive homes, and commercial retail.',
    commonPlumbingIssues: [
      'Burst polybutylene pipes in 1980s Marietta subdivisions',
      'Clogged main sewer lines in East Cobb homes',
      'Water heater tank corrosion in basements and garages',
      'Leaking pressure reducing valves'
    ],
    servicesOffered: [
      'Polybutylene Pipe Replacement',
      'Whole House Repiping with PEX',
      'Water Heater Installation & Repair',
      'Emergency Drain Snaking'
    ],
    averageResponseTime: '35 - 45 Mins',
    nearbyNeighborhoods: ['Smyrna', 'Kennesaw', 'Roswell', 'Sandy Springs'],
    faqs: [
      {
        question: 'Do you replace polybutylene pipes in Marietta 1980s homes?',
        answer: 'Yes! We are Cobb County\'s leading repipe specialists, replacing defective polybutylene with top-tier Uponor PEX-a piping.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'smyrna',
    slug: 'smyrna',
    name: 'Smyrna',
    metaTitle: 'Plumber Smyrna GA | Local Emergency Plumbing Company',
    metaDescription: 'Top-rated plumbers in Smyrna GA near The Battery Atlanta. Water heaters, drain clearing, toilet repairs & pipe leaks. Call (877) 549-0728.',
    zipCodes: ['30080', '30082'],
    county: 'Cobb County',
    landmark: 'The Battery Atlanta & Truist Park',
    intro: 'Smyrna ("Jonquil City") is located just northwest of Atlanta near Truist Park and The Battery. Smyrna features a blend of updated brick ranches, new craftsman subdivisions, and high-energy commercial spaces. Atlanta Plumbing delivers fast, reliable plumbing repairs across Smyrna GA.',
    housingTypes: 'Mid-century brick ranches, modern Craftsman subdivisions, townhomes near The Battery, and commercial spaces.',
    commonPlumbingIssues: [
      'Clogged main sewer drains from aging clay sewer lines',
      'Water heater breakdowns in brick ranch utility rooms',
      'Leaking kitchen and bathroom faucets',
      'Sump pump failures in finished basements'
    ],
    servicesOffered: [
      'Drain Hydro-Jetting',
      'Tankless Water Heater Upgrades',
      'Toilet & Faucet Repair',
      'Commercial Restaurant Plumbing'
    ],
    averageResponseTime: '30 - 40 Mins',
    nearbyNeighborhoods: ['Marietta', 'Vinings', 'Atlanta', 'Mableton'],
    faqs: [
      {
        question: 'How fast can a plumber arrive at my Smyrna home near Truist Park?',
        answer: 'We maintain service vans in Cobb County, allowing us to reach Smyrna locations within 30 to 40 minutes.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'east-point',
    slug: 'east-point',
    name: 'East Point',
    metaTitle: 'Plumber East Point GA | 24/7 Local Plumbing Service',
    metaDescription: 'Reliable plumbers in East Point GA near Hartsfield-Jackson Airport. Emergency plumbing, sewer repairs & water heaters. Call (877) 549-0728.',
    zipCodes: ['30344'],
    county: 'Fulton County',
    landmark: 'Historic Downtown East Point & Hartsfield-Jackson Airport',
    intro: 'East Point is a historic South Fulton city adjacent to Hartsfield-Jackson Atlanta International Airport. With charming historic bungalows and mid-century homes undergoing active renovation, East Point residents frequently rely on plumbing upgrades, sewer line camera checks, and emergency leak repairs. Atlanta Plumbing provides 24/7 service in East Point.',
    housingTypes: '1940s brick bungalows, Craftsman cottages, updated ranches, and airport commercial logistics spaces.',
    commonPlumbingIssues: [
      'Aging cast iron drain pipes developing cracks and scale',
      'Tree root infestation in main sewer lines',
      'Water heater leaks in crawlspace access closets',
      'Low water pressure from failing PRV valves'
    ],
    servicesOffered: [
      'Cast Iron Drain Pipe Replacement',
      'Sewer Camera Inspection & Jetting',
      'Water Heater Installation',
      'Emergency Leak Detection'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['College Park', 'Hapeville', 'Downtown Atlanta', 'West End'],
    faqs: [
      {
        question: 'Do you offer emergency 24/7 plumbing in East Point GA?',
        answer: 'Yes! We serve East Point 24 hours a day, 7 days a week with rapid emergency dispatch.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'college-park',
    slug: 'college-park',
    name: 'College Park',
    metaTitle: 'Plumber College Park GA | Emergency Plumbing Company',
    metaDescription: 'Trusted plumbing company in College Park GA. Historic home repairs, commercial airport facility plumbing, sewer lines. Call (877) 549-0728.',
    zipCodes: ['30337', '30349'],
    county: 'Fulton / Clayton County',
    landmark: 'Woodward Academy & Gateway Center Arena',
    intro: 'College Park is home to Georgia\'s fourth largest historic district, Woodward Academy, and key airport hospitality corridors. College Park homes require historic preservation expertise when updating plumbing lines. Atlanta Plumbing delivers top-tier residential and commercial plumbing across College Park.',
    housingTypes: 'Historic Victorian and Craftsman homes, mid-century residences, and hotel/commercial properties.',
    commonPlumbingIssues: [
      'Corroded galvanized water pipes in historic homes',
      'Commercial water heater failures in airport hotels',
      'Sewer main root blockages',
      'Toilet tank and flapper leaks'
    ],
    servicesOffered: [
      'Historic Home Repiping',
      'Commercial Hotel & Restaurant Plumbing',
      'Drain Snaking & Jetting',
      'Water Heater Maintenance'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['East Point', 'Hapeville', 'Union City', 'South Atlanta'],
    faqs: [
      {
        question: 'Can you handle commercial plumbing for hotels in College Park?',
        answer: 'Yes! We provide 24/7 commercial boiler, backflow, and drain jetting services for College Park hospitality venues.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'johns-creek',
    slug: 'johns-creek',
    name: 'Johns Creek',
    metaTitle: 'Plumber Johns Creek GA | Premier Local Plumbing Service',
    metaDescription: 'Top-rated plumbers in Johns Creek GA. Executive estate plumbing, tankless water heaters, gas line installs. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30005', '30022', '30097'],
    county: 'Fulton County',
    landmark: 'Autrey Mill Nature Preserve & Atlanta Athletic Club',
    intro: 'Johns Creek is an affluent North Fulton city known for pristine gated golf communities, top-ranking public schools, and luxury executive homes. Johns Creek plumbing systems require expert care for multi-bathroom water pressure management, tankless water heater flushing, and gas line additions. Atlanta Plumbing serves Johns Creek with distinction.',
    housingTypes: 'Luxury golf community estates, executive single-family subdivisions, and modern commercial hubs.',
    commonPlumbingIssues: [
      'Tankless water heater mineral scale buildup requiring descaling',
      'High pressure spikes damaging high-end bathroom fixtures',
      'Slab leaks in luxury finished basements',
      'Gas line extensions for outdoor kitchens'
    ],
    servicesOffered: [
      'Tankless Water Heater Descaling & Installation',
      'Water Pressure Regulator Upgrades',
      'Slab Leak Electronic Detection',
      'Gas Line Piping for Grills'
    ],
    averageResponseTime: '35 - 45 Mins',
    nearbyNeighborhoods: ['Alpharetta', 'Peachtree Corners', 'Duluth', 'Suwanee'],
    faqs: [
      {
        question: 'How often should a tankless water heater be flushed in Johns Creek?',
        answer: 'We recommend flushing and descaling tankless water heaters annually in Johns Creek to remove calcium buildup and keep heating heat exchangers running efficiently.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'peachtree-corners',
    slug: 'peachtree-corners',
    name: 'Peachtree Corners',
    metaTitle: 'Plumber Peachtree Corners GA | Local Emergency Plumbing',
    metaDescription: 'Fast plumbers in Peachtree Corners GA. Tech Park plumbing, water heater installation, sewer line repairs. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30092', '30071'],
    county: 'Gwinnett County',
    landmark: 'Town Center & Technology Park Atlanta',
    intro: 'Peachtree Corners is Gwinnett County\'s largest city, featuring Technology Park, master-planned residential communities along the Chattahoochee River, and vibrant Town Center retail. Atlanta Plumbing provides expert residential and commercial plumbing repair across Peachtree Corners.',
    housingTypes: 'Suburban single-family homes, riverfront subdivisions, townhomes, and tech campus office buildings.',
    commonPlumbingIssues: [
      'Polybutylene pipe leaks in 1980s riverfront homes',
      'Sewer line root blockages',
      'Commercial office restroom plumbing',
      'Water heater tank failures'
    ],
    servicesOffered: [
      'Polybutylene Pipe Replacement',
      'Drain Jetting & Root Removal',
      'Commercial Plumbing Repairs',
      'Tankless Water Heater Upgrades'
    ],
    averageResponseTime: '35 Mins',
    nearbyNeighborhoods: ['Dunwoody', 'Norcross', 'Johns Creek', 'Berkeley Lake'],
    faqs: [
      {
        question: 'Do you serve both Gwinnett and Fulton sides of Peachtree Corners?',
        answer: 'Yes! We cover all of Peachtree Corners including Tech Park and homes along the Chattahoochee River.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'dunwoody',
    slug: 'dunwoody',
    name: 'Dunwoody',
    metaTitle: 'Plumber Dunwoody GA | 24/7 Emergency Local Plumbing',
    metaDescription: 'Trusted plumbers in Dunwoody GA near Perimeter Mall. Water heater repair, sewer replacement, drain cleaning. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30338', '30346', '30360'],
    county: 'DeKalb County',
    landmark: 'Perimeter Mall & Dunwoody Nature Center',
    intro: 'Dunwoody is a premier DeKalb County community centered around Perimeter Mall and quiet residential subdivisions of mid-century swim/tennis homes. Homes built in Dunwoody during the 1960s and 1970s often encounter aging galvanized iron pipes, cast iron drain lines, and water heater breakdowns. Atlanta Plumbing provides 24/7 master plumbing across Dunwoody.',
    housingTypes: '1960s/70s swim/tennis subdivisions, traditional brick two-stories, luxury apartments near Perimeter, and retail.',
    commonPlumbingIssues: [
      'Internal rust buildup in galvanized water pipes causing low pressure',
      'Cast iron drain stack cracks',
      'Water heater leaks in utility basements',
      'Pressure reducing valve failures'
    ],
    servicesOffered: [
      'Whole House PEX Repiping',
      'Water Heater Repair & Replacement',
      'Main Line Water Pressure Regulator Repair',
      'Sewer Camera Diagnostics'
    ],
    averageResponseTime: '30 Mins',
    nearbyNeighborhoods: ['Sandy Springs', 'Brookhaven', 'Peachtree Corners', 'Chamblee'],
    faqs: [
      {
        question: 'Why is water pressure so low in my 1970s Dunwoody home?',
        answer: 'Low pressure in older Dunwoody homes is almost always caused by internal rust narrowing your galvanized iron supply pipes or a failing water pressure reducing valve.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'brookhaven',
    slug: 'brookhaven',
    name: 'Brookhaven',
    metaTitle: 'Plumber Brookhaven GA | Top Local Plumbing Experts',
    metaDescription: 'Top plumbers in Brookhaven GA. Master plumbing service for historic Oglethorpe homes & new modern builds. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30319', '30324', '30329'],
    county: 'DeKalb County',
    landmark: 'Oglethorpe University & Town Brookhaven',
    intro: 'Brookhaven is an upscale DeKalb County city featuring historic neighborhoods around Oglethorpe University alongside rapid modern luxury infill construction. Brookhaven homeowners trust Atlanta Plumbing for seamless plumbing repairs, sewer line replacements, and tankless water heater installations.',
    housingTypes: 'Historic stone homes, 1950s ranches, modern infill luxury builds, and Town Brookhaven mixed-use.',
    commonPlumbingIssues: [
      'Sewer lateral root blockages from mature trees',
      'Tankless water heater installation in new custom homes',
      'Slab leaks in original mid-century ranches',
      'Bathroom remodel plumbing additions'
    ],
    servicesOffered: [
      'Trenchless Sewer Line Repair',
      'Tankless Water Heater Installation',
      'Bathroom Remodel Plumbing',
      'Leak Location & Repair'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['Buckhead', 'Dunwoody', 'Sandy Springs', 'Chamblee'],
    faqs: [
      {
        question: 'Do you offer emergency weekend plumbing in Brookhaven GA?',
        answer: 'Yes! Atlanta Plumbing provides 24/7 live emergency dispatch across Brookhaven including Town Brookhaven and Historic Brookhaven.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'avondale-estates',
    slug: 'avondale-estates',
    name: 'Avondale Estates',
    metaTitle: 'Plumber Avondale Estates GA | Historic Plumbing Specialists',
    metaDescription: 'Plumber in Avondale Estates GA. Historic Tudor plumbing repairs, water heaters, sewer clearing. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30002'],
    county: 'DeKalb County',
    landmark: 'Historic Tudor Village & Lake Avondale',
    intro: 'Avondale Estates is a historic DeKalb County city famous for Tudor Revival architecture, Lake Avondale, and vibrant craft breweries. Historic homes in Avondale Estates demand specialized plumbing care to upgrade aging supply and sewer lines while preserving architectural integrity. Atlanta Plumbing is Avondale Estates\' local master plumber.',
    housingTypes: '1920s Tudor Revival homes, mid-century cottages, and local commercial shops.',
    commonPlumbingIssues: [
      'Corroded galvanized water pipes requiring repiping',
      'Clay sewer pipe root blockages near Lake Avondale',
      'Crawlspace pipe freezes during winter',
      'Cast iron drain pipe corrosion'
    ],
    servicesOffered: [
      'Historic Tudor Pipe Upgrades',
      'Drain Snaking & Hydro-Jetting',
      'Crawlspace Insulation & Freeze Defense',
      'Water Heater Installation'
    ],
    averageResponseTime: '30 Mins',
    nearbyNeighborhoods: ['Decatur', 'Candler Park', 'Pine Lake', 'East Lake'],
    faqs: [
      {
        question: 'Can you replace plumbing in an Avondale Estates Tudor home without ruining plaster walls?',
        answer: 'Yes! We use flexible PEX-a piping fished carefully through wall cavities to protect your historic plaster work.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  },
  {
    id: 'candler-park',
    slug: 'candler-park',
    name: 'Candler Park',
    metaTitle: 'Plumber Candler Park Atlanta GA | Local Plumbing Company',
    metaDescription: 'Plumber in Candler Park Atlanta. Craftsman bungalow plumbing, sewer repair, drain clearing & water heaters. Call Atlanta Plumbing at (877) 549-0728.',
    zipCodes: ['30307'],
    county: 'Fulton / DeKalb County',
    landmark: 'Candler Park Golf Course & Mulberry Fields',
    intro: 'Candler Park is a beloved Intown Atlanta neighborhood listed on the National Register of Historic Places. Known for Craftsman bungalows, tree-canopied streets, and community parks, Candler Park homes face typical historic plumbing issues like root-filled sewer laterals and aging water lines. Atlanta Plumbing provides expert plumbing service across Candler Park.',
    housingTypes: '1920s Craftsman bungalows, Victorian cottages, and modern infill residences.',
    commonPlumbingIssues: [
      'Root intrusion in clay sewer lateral lines from oak trees',
      'Aging galvanized water supply pipes',
      'Uninsulated crawlspace pipe freezes',
      'Water heater replacement in tight historic basements'
    ],
    servicesOffered: [
      'Historic Bungalow Repiping',
      'Trenchless Sewer Repair',
      'Drain Hydro-Jetting',
      'Tankless Water Heater Conversion'
    ],
    averageResponseTime: '25 - 35 Mins',
    nearbyNeighborhoods: ['Inman Park', 'Virginia-Highland', 'Decatur', 'Lake Claire'],
    faqs: [
      {
        question: 'How fast can a plumber arrive at my Candler Park home?',
        answer: 'We arrive at Candler Park locations within 25 to 35 minutes for emergency service.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Atlanta Plumbing service van dispatched for emergency plumbing repair in Georgia'
  }
];
