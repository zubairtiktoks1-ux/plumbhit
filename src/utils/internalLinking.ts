import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { BLOG_SUMMARIES } from '../data/blogSummaries';
import { ServiceItem, NeighborhoodItem, BlogPostSummary } from '../types';
import { DIAGNOSTIC_SCENARIOS, DiagnosticScenario } from '../components/InteractiveDiagnosticTool';

/**
 * Service to relevant blog posts mapping
 */
const SERVICE_BLOG_MAPPING: Record<string, string[]> = {
  'emergency-plumbing': [
    'sewage-backup-who-to-call-atlanta-ga',
    'fastest-plumbing-response-times-kennesaw-ga',
    'after-hours-and-weekend-plumber-atlanta-open-now-guide',
    'signs-you-need-emergency-plumbing-repair',
    'emergency-water-shutoff-valve-types-and-locations',
    'how-to-prevent-frozen-pipes-in-georgia'
  ],
  'plumbing-repair': [
    'georgia-plumbing-permits-when-required',
    'how-to-compare-free-plumbing-quotes-atlanta-written-estimates',
    'annual-plumbing-service-agreement-inspection-atlanta',
    'common-plumbing-problems-in-atlanta-homes',
    'how-much-does-a-plumber-cost-in-atlanta'
  ],
  'drain-cleaning': [
    'why-toilet-bubbles-when-shower-drains-atlanta',
    'sewer-odor-in-house-causes-atlanta',
    'best-ways-to-avoid-drain-clogs',
    'hydro-jetting-vs-snaking-sewer-lines',
    'smelly-drains-causes-and-odor-removal',
    'how-to-unclog-garbage-disposal-safely'
  ],
  'water-heater-repair': [
    'water-heater-makes-popping-knocking-noise-atlanta',
    'gas-water-heater-pilot-light-keeps-going-out',
    'how-to-descale-tankless-water-heater-atlanta',
    'water-heater-repair-vs-replacement',
    'tankless-vs-tank-water-heaters-atlanta',
    'water-heater-expansion-tank-guide',
    'hard-water-effects-in-metro-atlanta'
  ],
  'water-heater-installation': [
    'water-heater-repair-vs-replacement',
    'tankless-vs-tank-water-heaters-atlanta',
    'water-heater-expansion-tank-guide',
    'georgia-plumbing-permits-when-required'
  ],
  'tankless-water-heater-installation': [
    'tankless-vs-tank-water-heaters-atlanta',
    'how-to-descale-tankless-water-heater-atlanta',
    'tankless-water-heater-descaling-flushing-guide',
    'gas-tankless-vs-electric-hybrid-heat-pump-water-heater',
    'water-heater-expansion-tank-guide',
    'georgia-plumbing-permits-when-required'
  ],
  'sewer-repair': [
    'sewage-backup-who-to-call-atlanta-ga',
    'septic-tank-pumping-and-maintenance-stockbridge-ga',
    'hydro-jetting-vs-snaking-sewer-lines',
    'trenchless-pipe-lining-cipp-explained',
    'sewer-camera-inspection-when-needed',
    'what-to-do-when-sewer-backs-up-into-basement'
  ],
  'sewer-line-replacement': [
    'trenchless-pipe-lining-cipp-explained',
    'preventing-tree-root-damage-to-sewer-pipes',
    'sewer-camera-inspection-when-needed',
    'what-to-do-when-sewer-backs-up-into-basement'
  ],
  'leak-detection': [
    'book-under-slab-leak-detection-rental-home-atlanta',
    'high-water-bill-no-visible-leak-causes-diagnosis',
    'signs-of-slab-leak-atlanta-homes',
    'smart-leak-detectors-and-auto-shutoff-valves',
    'burst-washing-machine-hose-prevention',
    'outdoor-hose-bib-spigot-leak-repair'
  ],
  'pipe-repair': [
    'main-water-line-replacement-cost-atlanta',
    'water-pressure-reducing-valve-prv-failure-signs',
    'how-to-thaw-frozen-pipes-safely-georgia',
    'pex-vs-copper-pipes-pros-and-cons',
    'polybutylene-pipe-replacement-guide-atlanta',
    'how-to-prevent-frozen-pipes-in-georgia',
    'low-water-pressure-causes-and-fixes'
  ],
  'repiping': [
    'home-repiping-companies-pex-repipe-atlanta-ga-guide',
    'main-water-line-replacement-cost-atlanta',
    'cast-iron-sewer-pipe-deterioration-historic-homes',
    'polybutylene-pipe-replacement-guide-atlanta',
    'pex-vs-copper-pipes-pros-and-cons',
    'low-water-pressure-causes-and-fixes',
    'georgia-plumbing-permits-when-required'
  ],
  'faucet-repair': [
    'kitchen-sink-faucet-installation-guide',
    'outdoor-hose-bib-spigot-leak-repair',
    'low-water-pressure-causes-and-fixes'
  ],
  'toilet-repair': [
    'fix-running-toilet-buckhead-ga',
    'how-to-fix-running-toilet-diy-vs-pro',
    'how-to-choose-best-toilet-for-atlanta-home',
    'best-ways-to-avoid-drain-clogs'
  ],
  'garbage-disposal-repair': [
    'garbage-disposal-humming-jammed-fix-guide',
    'how-to-unclog-garbage-disposal-safely',
    'garbage-disposal-buying-guide-horsepower-and-noise',
    'best-ways-to-avoid-drain-clogs'
  ],
  'sump-pump-repair': [
    'sump-pump-vs-gravity-french-drain-atlanta-basements',
    'sump-pump-maintenance-and-basement-flood-protection',
    'what-to-do-when-sewer-backs-up-into-basement',
    'fall-plumbing-inspection-checklist-atlanta'
  ],
  'commercial-plumbing': [
    'who-installs-toilet-partitions-atlanta-commercial-restrooms',
    'annual-plumbing-service-agreement-inspection-atlanta',
    'commercial-grease-trap-cleaning-fog-regulations',
    'commercial-plumbing-maintenance-checklist',
    'backflow-preventer-testing-georgia-requirements',
    'georgia-plumbing-permits-when-required'
  ],
  'gas-line-repair': [
    'gas-line-leak-safety-and-repair-guide',
    'georgia-plumbing-permits-when-required',
    'tankless-vs-tank-water-heaters-atlanta',
    'emergency-water-shutoff-valve-types-and-locations'
  ],
  'bathroom-plumbing': [
    'how-to-choose-best-toilet-for-atlanta-home',
    'how-to-fix-running-toilet-diy-vs-pro',
    'low-water-pressure-causes-and-fixes',
    'pex-vs-copper-pipes-pros-and-cons'
  ],
  'kitchen-plumbing': [
    'kitchen-plumbing-services-repair-cost-guide-atlanta',
    'kitchen-sink-faucet-installation-guide',
    'how-to-unclog-garbage-disposal-safely',
    'garbage-disposal-buying-guide-horsepower-and-noise',
    'water-filtration-systems-ro-vs-whole-house'
  ]
};

/**
 * Service to complementary services mapping
 */
const SERVICE_COMPLEMENTARY_MAPPING: Record<string, string[]> = {
  'emergency-plumbing': ['leak-detection', 'water-heater-repair', 'drain-cleaning', 'pipe-repair'],
  'plumbing-repair': ['emergency-plumbing', 'faucet-repair', 'toilet-repair', 'pipe-repair'],
  'drain-cleaning': ['sewer-repair', 'sewer-line-replacement', 'garbage-disposal-repair', 'emergency-plumbing'],
  'water-heater-repair': ['water-heater-installation', 'tankless-water-heater-installation', 'gas-line-repair', 'emergency-plumbing'],
  'water-heater-installation': ['water-heater-repair', 'tankless-water-heater-installation', 'gas-line-repair', 'repiping'],
  'tankless-water-heater-installation': ['water-heater-installation', 'water-heater-repair', 'gas-line-repair', 'commercial-plumbing'],
  'sewer-repair': ['sewer-line-replacement', 'drain-cleaning', 'leak-detection', 'pipe-repair'],
  'sewer-line-replacement': ['sewer-repair', 'drain-cleaning', 'repiping', 'sump-pump-repair'],
  'leak-detection': ['pipe-repair', 'repiping', 'emergency-plumbing', 'faucet-repair'],
  'pipe-repair': ['repiping', 'leak-detection', 'emergency-plumbing', 'bathroom-plumbing'],
  'repiping': ['pipe-repair', 'leak-detection', 'water-heater-installation', 'bathroom-plumbing'],
  'faucet-repair': ['kitchen-plumbing', 'bathroom-plumbing', 'toilet-repair', 'pipe-repair'],
  'toilet-repair': ['bathroom-plumbing', 'drain-cleaning', 'faucet-repair', 'pipe-repair'],
  'garbage-disposal-repair': ['kitchen-plumbing', 'drain-cleaning', 'faucet-repair', 'plumbing-repair'],
  'sump-pump-repair': ['sewer-repair', 'drain-cleaning', 'emergency-plumbing', 'leak-detection'],
  'commercial-plumbing': ['drain-cleaning', 'sewer-repair', 'water-heater-installation', 'gas-line-repair'],
  'gas-line-repair': ['water-heater-repair', 'water-heater-installation', 'commercial-plumbing', 'emergency-plumbing'],
  'bathroom-plumbing': ['toilet-repair', 'faucet-repair', 'pipe-repair', 'drain-cleaning'],
  'kitchen-plumbing': ['garbage-disposal-repair', 'faucet-repair', 'drain-cleaning', 'leak-detection']
};

/**
 * Blog to primary service mapping
 */
const BLOG_PRIMARY_SERVICE_MAPPING: Record<string, { primary: string; secondary?: string }> = {
  'how-much-does-a-plumber-cost-in-atlanta': { primary: 'plumbing-repair', secondary: 'emergency-plumbing' },
  'signs-you-need-emergency-plumbing-repair': { primary: 'emergency-plumbing', secondary: 'leak-detection' },
  'common-plumbing-problems-in-atlanta-homes': { primary: 'plumbing-repair', secondary: 'drain-cleaning' },
  'how-to-prevent-frozen-pipes-in-georgia': { primary: 'emergency-plumbing', secondary: 'pipe-repair' },
  'water-heater-repair-vs-replacement': { primary: 'water-heater-repair', secondary: 'water-heater-installation' },
  'best-ways-to-avoid-drain-clogs': { primary: 'drain-cleaning', secondary: 'sewer-repair' },
  'tankless-vs-tank-water-heaters-atlanta': { primary: 'tankless-water-heater-installation', secondary: 'water-heater-installation' },
  'hydro-jetting-vs-snaking-sewer-lines': { primary: 'drain-cleaning', secondary: 'sewer-repair' },
  'signs-of-slab-leak-atlanta-homes': { primary: 'leak-detection', secondary: 'pipe-repair' },
  'polybutylene-pipe-replacement-guide-atlanta': { primary: 'repiping', secondary: 'pipe-repair' },
  'how-to-unclog-garbage-disposal-safely': { primary: 'garbage-disposal-repair', secondary: 'kitchen-plumbing' },
  'low-water-pressure-causes-and-fixes': { primary: 'pipe-repair', secondary: 'leak-detection' },
  'sewer-camera-inspection-when-needed': { primary: 'sewer-repair', secondary: 'drain-cleaning' },
  'gas-line-leak-safety-and-repair-guide': { primary: 'gas-line-repair', secondary: 'emergency-plumbing' },
  'commercial-plumbing-maintenance-checklist': { primary: 'commercial-plumbing', secondary: 'drain-cleaning' },
  'how-to-choose-best-toilet-for-atlanta-home': { primary: 'toilet-repair', secondary: 'bathroom-plumbing' },
  'hard-water-effects-in-metro-atlanta': { primary: 'water-heater-repair', secondary: 'repiping' },
  'trenchless-pipe-lining-cipp-explained': { primary: 'sewer-line-replacement', secondary: 'sewer-repair' },
  'preventing-tree-root-damage-to-sewer-pipes': { primary: 'sewer-repair', secondary: 'drain-cleaning' },
  'sump-pump-maintenance-and-basement-flood-protection': { primary: 'sump-pump-repair', secondary: 'emergency-plumbing' },
  'water-heater-expansion-tank-guide': { primary: 'water-heater-repair', secondary: 'water-heater-installation' },
  'how-to-fix-running-toilet-diy-vs-pro': { primary: 'toilet-repair', secondary: 'bathroom-plumbing' },
  'emergency-water-shutoff-valve-types-and-locations': { primary: 'emergency-plumbing', secondary: 'pipe-repair' },
  'backflow-preventer-testing-georgia-requirements': { primary: 'commercial-plumbing', secondary: 'plumbing-repair' },
  'summer-plumbing-tips-heavy-water-usage-atlanta': { primary: 'plumbing-repair', secondary: 'drain-cleaning' },
  'pex-vs-copper-pipes-pros-and-cons': { primary: 'repiping', secondary: 'pipe-repair' },
  'burst-washing-machine-hose-prevention': { primary: 'emergency-plumbing', secondary: 'leak-detection' },
  'outdoor-hose-bib-spigot-leak-repair': { primary: 'faucet-repair', secondary: 'pipe-repair' },
  'kitchen-sink-faucet-installation-guide': { primary: 'faucet-repair', secondary: 'kitchen-plumbing' },
  'smelly-drains-causes-and-odor-removal': { primary: 'drain-cleaning', secondary: 'sewer-repair' },
  'smart-leak-detectors-and-auto-shutoff-valves': { primary: 'leak-detection', secondary: 'emergency-plumbing' },
  'what-to-do-when-sewer-backs-up-into-basement': { primary: 'sewer-repair', secondary: 'emergency-plumbing' },
  'fall-plumbing-inspection-checklist-atlanta': { primary: 'plumbing-repair', secondary: 'water-heater-repair' },
  'water-filtration-systems-ro-vs-whole-house': { primary: 'kitchen-plumbing', secondary: 'repiping' },
  'garbage-disposal-buying-guide-horsepower-and-noise': { primary: 'garbage-disposal-repair', secondary: 'kitchen-plumbing' },
  'georgia-plumbing-permits-when-required': { primary: 'plumbing-repair', secondary: 'water-heater-installation' },
  'high-water-bill-no-visible-leak-causes-diagnosis': { primary: 'leak-detection', secondary: 'pipe-repair' },
  'septic-tank-pumping-and-maintenance-stockbridge-ga': { primary: 'sewer-repair', secondary: 'drain-cleaning' },
  'main-water-line-replacement-cost-atlanta': { primary: 'pipe-repair', secondary: 'repiping' },
  'water-pressure-reducing-valve-prv-failure-signs': { primary: 'pipe-repair', secondary: 'plumbing-repair' },
  'cast-iron-sewer-pipe-deterioration-historic-homes': { primary: 'repiping', secondary: 'sewer-repair' },
  'tankless-water-heater-descaling-flushing-guide': { primary: 'water-heater-repair', secondary: 'water-heater-installation' },
  'commercial-grease-trap-cleaning-fog-regulations': { primary: 'commercial-plumbing', secondary: 'drain-cleaning' },
  'how-to-thaw-frozen-pipes-safely-georgia': { primary: 'emergency-plumbing', secondary: 'pipe-repair' },
  'sump-pump-vs-gravity-french-drain-atlanta-basements': { primary: 'sump-pump-repair', secondary: 'emergency-plumbing' },
  'garbage-disposal-humming-jammed-fix-guide': { primary: 'garbage-disposal-repair', secondary: 'kitchen-plumbing' },
  'why-toilet-bubbles-when-shower-drains-atlanta': { primary: 'drain-cleaning', secondary: 'sewer-repair' },
  'water-meter-spinning-when-water-off-atlanta': { primary: 'leak-detection', secondary: 'pipe-repair' },
  'how-to-descale-tankless-water-heater-atlanta': { primary: 'water-heater-repair', secondary: 'tankless-water-heater-installation' },
  'sewer-odor-in-house-causes-atlanta': { primary: 'drain-cleaning', secondary: 'toilet-repair' },
  'water-heater-makes-popping-knocking-noise-atlanta': { primary: 'water-heater-repair', secondary: 'water-heater-installation' },
  'burst-pipe-insurance-claim-georgia-homeowners': { primary: 'emergency-plumbing', secondary: 'leak-detection' },
  'gas-water-heater-pilot-light-keeps-going-out': { primary: 'water-heater-repair', secondary: 'gas-line-repair' },
  'crawlspace-standing-water-plumbing-leak-atlanta': { primary: 'leak-detection', secondary: 'pipe-repair' },
  'bidet-seat-installation-plumbing-electrical-atlanta': { primary: 'toilet-repair', secondary: 'bathroom-plumbing' },
  'how-to-compare-free-plumbing-quotes-atlanta-written-estimates': { primary: 'plumbing-repair', secondary: 'water-heater-installation' },
  'after-hours-and-weekend-plumber-atlanta-open-now-guide': { primary: 'emergency-plumbing', secondary: 'drain-cleaning' },
  'kitchen-plumbing-services-repair-cost-guide-atlanta': { primary: 'kitchen-plumbing', secondary: 'garbage-disposal-repair' },
  'annual-plumbing-service-agreement-inspection-atlanta': { primary: 'plumbing-repair', secondary: 'water-heater-repair' },
  'home-repiping-companies-pex-repipe-atlanta-ga-guide': { primary: 'repiping', secondary: 'pipe-repair' },
  'book-under-slab-leak-detection-rental-home-atlanta': { primary: 'leak-detection', secondary: 'repiping' },
  'who-installs-toilet-partitions-atlanta-commercial-restrooms': { primary: 'commercial-plumbing', secondary: 'toilet-repair' },
  'sewage-backup-who-to-call-atlanta-ga': { primary: 'emergency-plumbing', secondary: 'sewer-repair' },
  'fix-running-toilet-buckhead-ga': { primary: 'toilet-repair', secondary: 'bathroom-plumbing' },
  'fastest-plumbing-response-times-kennesaw-ga': { primary: 'emergency-plumbing', secondary: 'plumbing-repair' }
};

/**
 * Get related blog posts for a given service slug (up to 6 guides)
 */
export function getRelatedBlogPostsForService(serviceSlug: string): BlogPostSummary[] {
  const blogSlugs = SERVICE_BLOG_MAPPING[serviceSlug] || [
    'how-much-does-a-plumber-cost-in-atlanta',
    'signs-you-need-emergency-plumbing-repair',
    'common-plumbing-problems-in-atlanta-homes'
  ];

  const matched = blogSlugs
    .map((slug) => BLOG_SUMMARIES.find((p) => p.slug === slug))
    .filter((post): post is BlogPostSummary => Boolean(post));

  if (matched.length < 6) {
    const tokens = serviceSlug.split('-').filter((t) => t.length > 3 && t !== 'repair' && t !== 'installation');
    const topical = BLOG_SUMMARIES.filter(
      (p) =>
        !matched.some((m) => m.slug === p.slug) &&
        tokens.some((tok) => p.slug.includes(tok) || p.title.toLowerCase().includes(tok))
    );
    const extra = BLOG_SUMMARIES.filter(
      (p) => !matched.some((m) => m.slug === p.slug) && !topical.some((t) => t.slug === p.slug)
    );
    return [...matched, ...topical, ...extra].slice(0, 6);
  }

  return matched.slice(0, 6);
}

/**
 * Get matching diagnostic scenarios for a given service slug
 */
export function getDiagnosticScenariosForService(serviceSlug: string): DiagnosticScenario[] {
  const exact = DIAGNOSTIC_SCENARIOS.filter((s) => s.targetServiceSlug === serviceSlug);
  if (exact.length > 0) return exact;

  const fallback = DIAGNOSTIC_SCENARIOS.filter((s) => 
    s.symptomTitle.toLowerCase().includes(serviceSlug.replace(/-/g, ' ')) ||
    s.likelyDiagnosis.toLowerCase().includes(serviceSlug.replace(/-/g, ' '))
  );

  return fallback.length > 0 ? fallback : DIAGNOSTIC_SCENARIOS.slice(0, 2);
}

/**
 * Get matching diagnostic scenario for a blog post
 */
export function getDiagnosticScenarioForBlog(blogSlug: string, category?: string): DiagnosticScenario {
  // Check exact relatedBlogSlug match
  const exact = DIAGNOSTIC_SCENARIOS.find((s) => s.relatedBlogSlug === blogSlug);
  if (exact) return exact;

  // Category match
  if (category) {
    const catLower = category.toLowerCase();
    if (catLower.includes('water heater')) {
      const match = DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'water-heater' || s.id === 'gas-smell');
      if (match) return match;
    }
    if (catLower.includes('drain') || catLower.includes('sewer')) {
      const match = DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'sewer-backup' || s.id === 'gurgling-drain');
      if (match) return match;
    }
    if (catLower.includes('leak') || catLower.includes('pipe')) {
      const match = DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'slab-leak' || s.id === 'burst-pipe');
      if (match) return match;
    }
  }

  // Keyword match on blog slug
  if (blogSlug.includes('water-heater') || blogSlug.includes('tankless')) {
    return DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'water-heater') || DIAGNOSTIC_SCENARIOS[2];
  }
  if (blogSlug.includes('sewer') || blogSlug.includes('drain') || blogSlug.includes('clog')) {
    return DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'sewer-backup') || DIAGNOSTIC_SCENARIOS[1];
  }
  if (blogSlug.includes('slab') || blogSlug.includes('leak') || blogSlug.includes('meter')) {
    return DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'slab-leak') || DIAGNOSTIC_SCENARIOS[3];
  }
  if (blogSlug.includes('pressure') || blogSlug.includes('prv')) {
    return DIAGNOSTIC_SCENARIOS.find((s) => s.id === 'high-pressure') || DIAGNOSTIC_SCENARIOS[4];
  }

  return DIAGNOSTIC_SCENARIOS[0];
}

/**
 * Get complementary services for a given service slug
 */
export function getComplementaryServices(serviceSlug: string): ServiceItem[] {
  const slugs = SERVICE_COMPLEMENTARY_MAPPING[serviceSlug] || [];
  return slugs
    .map((slug) => SERVICES_DATA.find((s) => s.slug === slug))
    .filter((s): s is ServiceItem => Boolean(s));
}

/**
 * Resolve a list of string neighborhood names or slugs into full NeighborhoodItem objects
 */
export function resolveNeighborhoods(neighborhoodNamesOrSlugs: string[]): NeighborhoodItem[] {
  const resolved: NeighborhoodItem[] = [];

  for (const item of neighborhoodNamesOrSlugs) {
    const clean = item.toLowerCase().trim();
    // Match by slug
    let found = NEIGHBORHOODS_DATA.find((nh) => nh.slug.toLowerCase() === clean);
    if (!found) {
      // Match by name
      found = NEIGHBORHOODS_DATA.find((nh) => nh.name.toLowerCase() === clean);
    }
    if (!found) {
      // Fuzzy match (e.g. "Downtown Decatur" -> "decatur", "Midtown" -> "midtown-atlanta")
      found = NEIGHBORHOODS_DATA.find((nh) => 
        nh.name.toLowerCase().includes(clean) || 
        clean.includes(nh.name.toLowerCase()) ||
        nh.slug.toLowerCase().includes(clean)
      );
    }
    if (found && !resolved.some((r) => r.slug === found!.slug)) {
      resolved.push(found);
    }
  }

  // If none or few found, backfill with premier hubs
  if (resolved.length < 3) {
    const defaultHubs = ['buckhead', 'midtown-atlanta', 'decatur', 'sandy-springs', 'virginia-highland'];
    for (const slug of defaultHubs) {
      const hub = NEIGHBORHOODS_DATA.find((nh) => nh.slug === slug);
      if (hub && !resolved.some((r) => r.slug === hub.slug)) {
        resolved.push(hub);
      }
    }
  }

  return resolved;
}

/**
 * Get all service areas for a service page
 */
export function getTopLocationsForService(): NeighborhoodItem[] {
  return NEIGHBORHOODS_DATA;
}

function inferServiceSlugsForBlog(blogSlug: string, category?: string, title?: string): { primary: string; secondary?: string } {
  const slugLower = blogSlug.toLowerCase();
  const titleLower = (title || '').toLowerCase();
  const catLower = (category || '').toLowerCase();
  const text = `${slugLower} ${titleLower} ${catLower}`;

  if (text.includes('tankless')) {
    if (text.includes('install') || text.includes('size') || text.includes('convert') || text.includes('hybrid') || text.includes('vs-tank')) {
      return { primary: 'tankless-water-heater-installation', secondary: 'water-heater-repair' };
    }
    return { primary: 'water-heater-repair', secondary: 'tankless-water-heater-installation' };
  }
  if (text.includes('water-heater') || text.includes('water heater') || text.includes('anode') || text.includes('thermocouple') || text.includes('pilot') || text.includes('expansion-tank') || text.includes('expansion tank') || text.includes('t&p') || text.includes('recirculating') || catLower.includes('water heater')) {
    if (text.includes('replac') || text.includes('install') || text.includes('new') || text.includes('gallon') || text.includes('sizing')) {
      return { primary: 'water-heater-installation', secondary: 'water-heater-repair' };
    }
    return { primary: 'water-heater-repair', secondary: 'water-heater-installation' };
  }
  if (text.includes('gas') || text.includes('ifgc') || text.includes('manometer')) {
    return { primary: 'gas-line-repair', secondary: 'emergency-plumbing' };
  }
  if (text.includes('sump') || text.includes('french-drain') || text.includes('basement-flood')) {
    return { primary: 'sump-pump-repair', secondary: 'emergency-plumbing' };
  }
  if (text.includes('trenchless') || text.includes('cipp') || text.includes('sewer-line-replace') || text.includes('clay-sewer') || text.includes('orangeburg') || text.includes('cast-iron-sewer') || text.includes('belly')) {
    return { primary: 'sewer-line-replacement', secondary: 'sewer-repair' };
  }
  if (text.includes('sewer') || text.includes('septic') || text.includes('cleanout') || text.includes('root-intrusion') || text.includes('tree-root') || text.includes('backwater')) {
    return { primary: 'sewer-repair', secondary: 'drain-cleaning' };
  }
  if (text.includes('hydro-jet') || text.includes('drain') || text.includes('clog') || text.includes('grease-trap') || text.includes('gurgling') || text.includes('bubble') || text.includes('vent-stack') || text.includes('p-trap') || text.includes('odor') || catLower.includes('drain')) {
    return { primary: 'drain-cleaning', secondary: 'sewer-repair' };
  }
  if (text.includes('repipe') || text.includes('polybutylene') || text.includes('pex') || text.includes('galvanized') || text.includes('copper-pipe') || text.includes('main-water-line') || catLower.includes('repiping')) {
    return { primary: 'repiping', secondary: 'pipe-repair' };
  }
  if (text.includes('slab-leak') || text.includes('slab leak') || text.includes('leak-detect') || text.includes('acoustic') || text.includes('water-meter') || text.includes('high-water-bill') || text.includes('thermal-imaging') || text.includes('smart-leak') || catLower.includes('leak')) {
    return { primary: 'leak-detection', secondary: 'pipe-repair' };
  }
  if (text.includes('prv') || text.includes('pressure') || text.includes('water-hammer') || text.includes('shutoff') || text.includes('freeze') || text.includes('frozen') || text.includes('burst-pipe') || text.includes('pipe-')) {
    return { primary: 'pipe-repair', secondary: 'emergency-plumbing' };
  }
  if (text.includes('garbage-disposal') || text.includes('disposal')) {
    return { primary: 'garbage-disposal-repair', secondary: 'kitchen-plumbing' };
  }
  if (text.includes('toilet') || text.includes('bidet') || text.includes('wax-ring') || text.includes('flapper')) {
    return { primary: 'toilet-repair', secondary: 'bathroom-plumbing' };
  }
  if (text.includes('faucet') || text.includes('hose-bib') || text.includes('spigot') || text.includes('pot-filler') || text.includes('shower-valve') || text.includes('mixing-valve')) {
    return { primary: 'faucet-repair', secondary: 'plumbing-repair' };
  }
  if (text.includes('kitchen') || text.includes('dishwasher') || text.includes('reverse-osmosis') || text.includes('filtration')) {
    return { primary: 'kitchen-plumbing', secondary: 'faucet-repair' };
  }
  if (text.includes('bathroom') || text.includes('shower') || text.includes('bathtub') || text.includes('tub')) {
    return { primary: 'bathroom-plumbing', secondary: 'toilet-repair' };
  }
  if (text.includes('commercial') || text.includes('backflow') || text.includes('osha') || text.includes('fog') || text.includes('permit') || text.includes('code') || text.includes('stewardship') || catLower.includes('commercial')) {
    return { primary: 'commercial-plumbing', secondary: 'plumbing-repair' };
  }
  if (text.includes('emergency') || text.includes('flood')) {
    return { primary: 'emergency-plumbing', secondary: 'leak-detection' };
  }

  return { primary: 'plumbing-repair', secondary: 'emergency-plumbing' };
}

/**
 * Get primary and secondary service objects for a blog post
 */
export function getServicesForBlogPost(
  blogSlug: string,
  category?: string,
  title?: string
): { primaryService: ServiceItem | undefined; secondaryService: ServiceItem | undefined } {
  const explicit = BLOG_PRIMARY_SERVICE_MAPPING[blogSlug];
  const summary = !category || !title ? BLOG_SUMMARIES.find((p) => p.slug === blogSlug) : undefined;
  const mapping = explicit || inferServiceSlugsForBlog(blogSlug, category || summary?.category, title || summary?.title);

  const primary = SERVICES_DATA.find((s) => s.slug === mapping.primary);
  const secondary = mapping.secondary ? SERVICES_DATA.find((s) => s.slug === mapping.secondary) : undefined;

  return {
    primaryService: primary || SERVICES_DATA.find((s) => s.slug === 'plumbing-repair'),
    secondaryService: secondary
  };
}

/**
 * Match a blog post to a specific Metro Atlanta neighborhood hub when mentioned in slug or title
 */
export function getMatchedNeighborhoodForBlog(blogSlug: string, title?: string): NeighborhoodItem | undefined {
  const haystack = `${blogSlug} ${title || ''}`.toLowerCase();
  return NEIGHBORHOODS_DATA.find(
    (nh) => haystack.includes(nh.slug.toLowerCase()) || haystack.includes(nh.name.toLowerCase())
  );
}

/**
 * Get neighborhood-relevant local guides for a LocationDetailPage (including its dedicated hub guide when available)
 */
export function getLocalGuidesForNeighborhood(neighborhoodSlug: string, neighborhoodName: string): BlogPostSummary[] {
  const nhLower = neighborhoodSlug.toLowerCase();
  const nameLower = neighborhoodName.toLowerCase();

  const localExact = BLOG_SUMMARIES.filter(
    (p) => p.slug.toLowerCase().includes(nhLower) || p.title.toLowerCase().includes(nameLower)
  );

  const evergreenSlugs = [
    'burst-pipe-insurance-claim-georgia-homeowners',
    'crawlspace-standing-water-plumbing-leak-atlanta',
    'sewer-odor-in-house-causes-atlanta',
    'signs-of-slab-leak-atlanta-homes',
    'why-toilet-bubbles-when-shower-drains-atlanta',
    'water-heater-makes-popping-knocking-noise-atlanta',
    'water-pressure-reducing-valve-prv-failure-signs',
    'polybutylene-pipe-replacement-guide-atlanta'
  ];

  const offset = NEIGHBORHOODS_DATA.findIndex((n) => n.slug === neighborhoodSlug);
  const rotated = offset > 0
    ? [...evergreenSlugs.slice(offset % evergreenSlugs.length), ...evergreenSlugs.slice(0, offset % evergreenSlugs.length)]
    : evergreenSlugs;

  const evergreen = rotated
    .map((s) => BLOG_SUMMARIES.find((p) => p.slug === s))
    .filter((p): p is BlogPostSummary => Boolean(p) && !localExact.some((e) => e.slug === p.slug));

  return [...localExact, ...evergreen].slice(0, 6);
}

/**
 * Service categorization for location pages and service index
 */
export interface ServiceCategoryGroup {
  categoryName: string;
  categoryDescription: string;
  services: ServiceItem[];
}

export function getGroupedServices(): ServiceCategoryGroup[] {
  return [
    {
      categoryName: 'Emergency & Urgent Repairs',
      categoryDescription: '24/7 rapid dispatch for burst pipes, sudden leaks, and complete water shutoffs.',
      services: SERVICES_DATA.filter((s) =>
        ['emergency-plumbing', 'plumbing-repair', 'leak-detection', 'gas-line-repair'].includes(s.slug)
      )
    },
    {
      categoryName: 'Drains & Sewer Infrastructure',
      categoryDescription: 'High-pressure hydro-jetting, trenchless pipe lining, and video camera inspections.',
      services: SERVICES_DATA.filter((s) =>
        ['drain-cleaning', 'sewer-repair', 'sewer-line-replacement', 'sump-pump-repair'].includes(s.slug)
      )
    },
    {
      categoryName: 'Water Heating Solutions',
      categoryDescription: 'Tankless on-demand conversion, gas & electric tank repairs, and expansion tanks.',
      services: SERVICES_DATA.filter((s) =>
        ['water-heater-repair', 'water-heater-installation', 'tankless-water-heater-installation'].includes(s.slug)
      )
    },
    {
      categoryName: 'Whole-Home Piping & Repiping',
      categoryDescription: 'Eliminate polybutylene and aging galvanized pipes with Uponor PEX-a and Type-L copper.',
      services: SERVICES_DATA.filter((s) =>
        ['pipe-repair', 'repiping'].includes(s.slug)
      )
    },
    {
      categoryName: 'Kitchen, Bath & Commercial',
      categoryDescription: 'Fixture upgrades, commercial backflow prevention, garbage disposals, and toilets.',
      services: SERVICES_DATA.filter((s) =>
        ['kitchen-plumbing', 'bathroom-plumbing', 'faucet-repair', 'toilet-repair', 'garbage-disposal-repair', 'commercial-plumbing'].includes(s.slug)
      )
    }
  ];
}
