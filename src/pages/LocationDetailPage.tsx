import React, { useEffect, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { MapPin, Phone, Clock, ShieldCheck, CheckCircle2, ArrowRight, BookOpen, FileText, AlertTriangle, Sparkles, Home, Activity, Wrench } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { buildLocationSeo } from '../utils/routeSeo';
import { linkifyPhone } from '../utils/linkifyPhone';
import { FAQAccordion } from '../components/FAQAccordion';
import { AEOQuickAnswerBox } from '../components/AEOQuickAnswerBox';
import { NotFoundPage } from './NotFoundPage';
import { resolveNeighborhoods, getLocalGuidesForNeighborhood } from '../utils/internalLinking';
import { 
  LocationAdjacentNeighborhoods, 
  LocationCategorizedServices,
  RelatedSolutionsBySymptom,
  GeorgiaCodeStandardsBox
} from '../components/InternalLinkingWidgets';
import { NeighborhoodItem } from '../types';

export const findNeighborhoodBySlug = (rawSlug?: string): NeighborhoodItem | undefined => {
  if (!rawSlug) return undefined;
  const slug = rawSlug.trim().toLowerCase();

  // 1. Direct match on slug
  let match = NEIGHBORHOODS_DATA.find((n) => n.slug.toLowerCase() === slug);
  if (match) return match;

  // 2. Direct match on id
  match = NEIGHBORHOODS_DATA.find((n) => n.id.toLowerCase() === slug);
  if (match) return match;

  // 3. Strip trailing '-ga' or '-georgia' (e.g., 'smyrna-ga' -> 'smyrna')
  const strippedSlug = slug.replace(/-(ga|georgia)$/i, '');
  match = NEIGHBORHOODS_DATA.find((n) => n.slug.toLowerCase() === strippedSlug || n.id.toLowerCase() === strippedSlug);
  if (match) return match;

  // 4. Match against slug with '-ga' appended
  match = NEIGHBORHOODS_DATA.find((n) => `${n.slug.toLowerCase()}-ga` === slug);
  if (match) return match;

  // 5. Match against name (slugified)
  const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  match = NEIGHBORHOODS_DATA.find((n) => slugify(n.name) === strippedSlug || slugify(n.name) === slug);
  if (match) return match;

  // 6. Match against zip codes
  match = NEIGHBORHOODS_DATA.find((n) => n.zipCodes?.includes(slug));
  if (match) return match;

  return undefined;
};

export const LocationDetailPage: React.FC = () => {
  const [, params1] = useRoute<{ slug: string }>('/locations/:slug');
  const [, params2] = useRoute<{ slug: string }>('/location/:slug');
  const [, params3] = useRoute<{ slug: string }>('/service-area/:slug');
  const rawSlug = params1?.slug || params2?.slug || params3?.slug || (typeof window !== 'undefined' ? window.location.pathname.split('/').filter(Boolean).pop() : undefined);

  const neighborhood = findNeighborhoodBySlug(rawSlug);

  const adjacentNeighborhoods = useMemo(() => {
    return neighborhood ? resolveNeighborhoods(neighborhood.nearbyNeighborhoods || []) : [];
  }, [neighborhood]);

  const localGuides = useMemo(() => {
    if (!neighborhood) return [];
    return getLocalGuidesForNeighborhood(neighborhood.slug, neighborhood.name);
  }, [neighborhood]);

  const cleanH1 = useMemo(() => {
    if (!neighborhood) return '';
    if (neighborhood.h1Header) return neighborhood.h1Header;
    const name = neighborhood.name;
    if (name.toLowerCase().includes('atlanta')) {
      return `Emergency Plumber in ${name}, GA`;
    }
    return `Emergency Plumber in ${name}, Atlanta GA`;
  }, [neighborhood]);

  useEffect(() => {
    if (neighborhood) {
      const seo = buildLocationSeo(neighborhood.slug);
      if (seo) updateSEOMetadata(seo);
    }
  }, [neighborhood]);

  if (!neighborhood) {
    return <NotFoundPage />;
  }

  const landmarks = neighborhood.keyLandmarks || [neighborhood.landmark];
  const challengesText = neighborhood.localPlumbingChallenges || neighborhood.intro;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Location Hero */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav className="text-xs text-slate-400 flex items-center gap-2">
                <Link href="/" className="hover:text-white">Home</Link>
                <span>/</span>
                <Link href="/service-area" className="hover:text-white">Service Areas</Link>
                <span>/</span>
                <span className="text-emerald-400 font-semibold">{neighborhood.name}</span>
              </nav>

              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1 text-xs text-emerald-400 font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>{neighborhood.county} • Avg Arrival: {neighborhood.averageResponseTime}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {cleanH1}
              </h1>

              <p className="location-intro text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                {linkifyPhone(neighborhood.intro, 'text-emerald-400 font-bold underline hover:text-emerald-300')}
              </p>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 space-y-1">
                <p><strong>Zip Codes Served:</strong> {neighborhood.zipCodes.join(', ')}</p>
                <p><strong>Key Local Landmarks:</strong> {landmarks.join(', ')}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
                <a
                  href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-base sm:text-lg transition-all active:scale-95"
                >
                  <Phone className="w-5 h-5 text-white" />
                  <span>Book {neighborhood.name} Plumber: {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/quote"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-4 px-6 rounded-2xl transition-all text-center text-sm flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Free Written Quote</span>
                </Link>
              </div>
              <p className="text-xs text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Need immediate dispatch?</span>
                <Link href="/plumber-atlanta-open-now" className="text-emerald-400 font-bold underline hover:text-emerald-300">
                  Plumber Atlanta Open Now
                </Link>
                <span className="text-slate-600">•</span>
                <Link href="/service/emergency-plumbing" className="text-emerald-400 font-bold underline hover:text-emerald-300">
                  24/7 Emergency Plumbing
                </Link>
              </p>
            </div>

            {/* Local Dispatch Status Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Local Service Zone</span>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {neighborhood.name} Unit
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs space-y-1.5 text-slate-300">
                    <p className="font-bold text-white flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-400" /> Response Commitment
                    </p>
                    <p>Average local dispatch time in {neighborhood.name} is <strong>{neighborhood.averageResponseTime}</strong>.</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs space-y-1.5 text-slate-300">
                    <p className="font-bold text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" /> Local Coverage
                    </p>
                    <p>Serving all resident homes and commercial facilities across {neighborhood.county}.</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Dispatch {neighborhood.name} Technician</span>
                  </a>
                  <Link
                    href="/editorial-standards"
                    className="text-center text-[11px] text-slate-400 hover:text-emerald-400 transition-colors pt-1"
                  >
                    Licensed Master Plumber Quality Standard →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {/* 1. Local Transactional AEO / GEO Direct Answer Box Above the Fold */}
              <AEOQuickAnswerBox
                question={`Need a licensed plumber in ${neighborhood.name}, GA today?`}
                directAnswer={`Our ${neighborhood.county} plumbing crews arrive in ${neighborhood.name} in ${neighborhood.averageResponseTime} on average with stocked trucks for burst pipes, clogged drains, water heaters, and sewer backups—and always hand you a clear written estimate before work begins.`}
                estimateScope="Written On-Site Quote"
                responseTime={neighborhood.averageResponseTime}
                codeReference={neighborhood.waterInfrastructure?.buildingCodeStandard || '2024 International Plumbing Code (IPC) & GA Rule 120-3-3'}
                diyRating="High (Emergency / Professional Required)"
                permitRequired="Depends on Scope"
                expertTip={`In ${neighborhood.name}, static water pressure frequently reads ${neighborhood.waterInfrastructure?.typicalWaterPressure || '70-95 PSI'}. Pressures above 80 PSI strain water heaters and supply lines unless a calibrated Pressure Reducing Valve (PRV) is installed.`}
              />

              {/* 2. Local Plumbing Challenges & Hyper-Local Solutions */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Local Plumbing Conditions &amp; Dispatch</span>
                  <h2 className="text-2xl font-black text-slate-900">
                    Common Plumbing &amp; Soil Challenges in {neighborhood.name}
                  </h2>
                </div>
                
                <p className="text-slate-600 text-sm leading-relaxed">
                  {linkifyPhone(challengesText)}
                </p>

                {neighborhood.housingTypes && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-xs">
                    <p className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                      <Home className="w-4 h-4 text-slate-700" />
                      <span>Dominant Architecture & Housing Stock:</span>
                    </p>
                    <p className="text-slate-600 leading-relaxed">{linkifyPhone(neighborhood.housingTypes)}</p>
                  </div>
                )}

                {/* Municipal Water Infrastructure Specifications */}
                {neighborhood.waterInfrastructure && (
                  <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                      <ShieldCheck className="w-5 h-5 text-blue-600" />
                      <span>{neighborhood.name} Municipal Water & Code Infrastructure Specifications</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Water Treatment Source:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.waterSource}</p>
                      </div>
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Typical Static Pressure:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.typicalWaterPressure}</p>
                      </div>
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Subsurface Soil Dynamics:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.predominantSoil}</p>
                      </div>
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Historical Pipe Substrates:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.predominantPipeAges}</p>
                      </div>
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Backflow Mandates:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.backflowMandates}</p>
                      </div>
                      <div className="p-3 bg-white border border-blue-100 rounded-xl space-y-1">
                        <strong className="text-slate-900 block font-bold text-[11px] uppercase tracking-wider text-blue-800">Applicable Code Standard:</strong>
                        <p className="text-slate-600">{neighborhood.waterInfrastructure.buildingCodeStandard}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Common Local Issues */}
                {neighborhood.commonPlumbingIssues && neighborhood.commonPlumbingIssues.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="font-bold text-slate-900 text-sm">Frequent Plumbing Calls in {neighborhood.name}:</h3>
                    <ul className="space-y-2">
                      {neighborhood.commonPlumbingIssues.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Specific Local Long-Tail Scenarios & Solutions */}
                {neighborhood.longTailScenarios && neighborhood.longTailScenarios.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                        Neighborhood Repair Examples
                      </span>
                      <h3 className="text-base font-black text-slate-900">
                        Typical {neighborhood.name} Service Scenarios
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5">
                      {neighborhood.longTailScenarios.map((sc, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-bold text-slate-900 text-sm">{sc.issue}</h4>
                            <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[11px]">
                              {neighborhood.name} Verified
                            </span>
                          </div>
                          <p className="text-slate-600 leading-relaxed">
                            <strong className="text-slate-800">Neighborhood Context:</strong> {sc.neighborhoodContext}
                          </p>
                          <p className="text-slate-600 leading-relaxed">
                            <strong className="text-emerald-800">Master Plumber Solution:</strong> {sc.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Bookable 19 Plumbing Services in this Neighborhood (Placed High for Transactional Discovery) */}
              <LocationCategorizedServices neighborhoodName={neighborhood.name} />

              {/* Local Dispatch Photo (Placed After Core Solutions & Bookable Services) */}
              {neighborhood.imageUrl && (
                <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9] bg-slate-100">
                  <img
                    src={neighborhood.imageUrl}
                    alt={neighborhood.imageAlt || `Emergency plumbing service van dispatched to ${neighborhood.name} Atlanta GA`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Emergency Main Water Shutoff Guide by Housing Architecture (High-Value Search & Voice Intent) */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Emergency Preparedness Guide</span>
                  </span>
                  <h2 className="text-2xl font-black text-slate-900">
                    How to Locate Your Main Water Shutoff in {neighborhood.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Before our emergency technician arrives, turning off your main valve halts active flooding and prevents thousands of dollars in hardwood subfloor damage.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <strong className="text-slate-900 font-bold block text-sm">Slab-on-Grade Ranches:</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Check inside the water heater closet or near the front exterior hose bibb. In many mid-century Atlanta ranches, the main shutoff is located inside the underground city meter box near the street curb (requires a 5-sided curb key).
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <strong className="text-slate-900 font-bold block text-sm">Basement &amp; Split-Levels:</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Look along the front foundation wall facing the street where the copper or PEX supply line punches through the concrete. Look for a brass ball valve with a lever handle (turn 90° clockwise).
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <strong className="text-slate-900 font-bold block text-sm">Modern Townhomes:</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Typically located in the ground-floor mechanical utility closet next to the tankless or electric water heater, or beneath the master bathroom crawlspace trap door.
                    </p>
                  </div>
                </div>
              </div>

              {/* Local Plumbing Dispatch & Code Benchmark Table */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Local Service Standards</span>
                  <h2 className="text-2xl font-black text-slate-900">
                    Plumbing Dispatch &amp; Service Guide for {neighborhood.name}
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-3">Service Category</th>
                        <th className="py-3 px-3">Average Arrival</th>
                        <th className="py-3 px-3">Estimate Policy</th>
                        <th className="py-3 px-3">Warranty &amp; Code Guarantee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">24/7 Emergency Dispatch</td>
                        <td className="py-3 px-3 text-emerald-700 font-semibold">{neighborhood.averageResponseTime}</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">Written On-Site Quote</td>
                        <td className="py-3 px-3">24/7 Rapid Response • Workmanship Warranty</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Hydro-Jetting Drain Cleaning</td>
                        <td className="py-3 px-3 text-slate-600">Same Day</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">Written On-Site Quote</td>
                        <td className="py-3 px-3">Includes High-Definition Video Camera Inspection</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Water Heater Replacement</td>
                        <td className="py-3 px-3 text-slate-600">Same Day</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">Written On-Site Quote</td>
                        <td className="py-3 px-3">Permit Filed + Georgia Energy Code Compliant</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Trenchless CIPP Sewer Lining</td>
                        <td className="py-3 px-3 text-slate-600">Scheduled (1-2 Days)</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">Written On-Site Quote</td>
                        <td className="py-3 px-3">50-Year Material Lifespan • No Lawn Excavation</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">PRV Valve Installation</td>
                        <td className="py-3 px-3 text-slate-600">Same Day</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">Written On-Site Quote</td>
                        <td className="py-3 px-3">Guaranteed PSI Calibration below 80 PSI</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Internal Linking: Adjacent Neighborhoods Grid */}
              <LocationAdjacentNeighborhoods 
                currentNeighborhood={neighborhood} 
                adjacentNeighborhoods={adjacentNeighborhoods} 
              />

              {/* Common Plumbing Diagnostics in this Zone */}
              <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Local Water &amp; Pipe Profile</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      What Affects Plumbing Lines Most in {neighborhood.name}
                    </h2>
                  </div>
                  <Link
                    href="/diagnostics"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-md"
                  >
                    <span>Run Diagnostic Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Water Pressure ({neighborhood.waterInfrastructure?.typicalWaterPressure || 'High PSI'})</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Homes supplied by {neighborhood.waterInfrastructure?.waterSource || `${neighborhood.county} municipal mains`} commonly test around {neighborhood.waterInfrastructure?.typicalWaterPressure || '80+ PSI'}. A calibrated PRV keeps indoor pressure below the 80 PSI code ceiling.
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                      <Wrench className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Local Ground &amp; Soil</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {neighborhood.waterInfrastructure?.predominantSoil || `Seasonal shifting in ${neighborhood.county} red clay puts uneven stress on underground sewer laterals and creates low spots where debris collects.`}
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Typical Neighborhood Piping</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {neighborhood.waterInfrastructure?.predominantPipeAges || `Older ${neighborhood.name} properties often combine legacy galvanized, copper, or cast-iron lines that benefit from acoustic leak checks or PEX-a upgrades.`}
                    </p>
                  </div>
                </div>
              </section>

              {/* Internal Linking: Local Atlanta Guides & Resources (6 Curated Guides) */}
              {localGuides.length > 0 && (
                <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="space-y-0.5">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Atlanta Plumbing Knowledge</span>
                      </div>
                      <h2 className="text-lg sm:text-2xl font-black text-slate-900">
                        Plumbing Guides Relevant to {neighborhood.name} Residents
                      </h2>
                    </div>
                    <Link href="/blog" className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1">
                      <span>Explore All Technical Guides</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {localGuides.map((g) => (
                      <Link
                        key={g.slug}
                        href={`/blog/${g.slug}`}
                        className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200/80 hover:border-emerald-200 transition-all group flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                            {g.category}
                          </span>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-900 leading-snug line-clamp-2">
                            {g.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                            {g.excerpt}
                          </p>
                        </div>
                        <div className="text-[11px] text-emerald-700 font-bold flex items-center justify-between pt-2 border-t border-slate-200/60">
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Related Symptoms & Problem to Solution Cross-Linking */}
              <RelatedSolutionsBySymptom 
                title={`Common Plumbing Problems & Solutions in ${neighborhood.name}`}
                subtitle={`Check active symptoms below to jump straight to the right repair for ${neighborhood.county} homes.`}
              />

              {/* Georgia Code Standards and Permitting Box */}
              <GeorgiaCodeStandardsBox topic={`Plumbing in ${neighborhood.name}, GA (${neighborhood.county})`} />

              {/* Neighborhood FAQs */}
              <FAQAccordion faqs={neighborhood.faqs} title={`Plumbing FAQs for ${neighborhood.name}`} />
            </div>

            {/* Sidebar Sticky Dispatch Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>{neighborhood.name} Dispatch • {neighborhood.averageResponseTime}</span>
                </div>

                <h2 className="text-xl font-black text-slate-900">
                  Hire a {neighborhood.name} Plumber Today
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Local trucks stationed near {landmarks[0] || neighborhood.name} deliver same-day solutions and clear written on-site estimates.
                </p>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Book Now: {BUSINESS_INFO.phone}</span>
                  </a>

                  <Link
                    href="/quote"
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-600" />
                    <span>Request Free Written Quote</span>
                  </Link>
                  <div className="flex items-center justify-center gap-2 pt-1 text-[11px] font-semibold">
                    <Link href="/plumber-atlanta-open-now" className="text-emerald-700 hover:underline">
                      Open Now Dispatch
                    </Link>
                    <span className="text-slate-300">•</span>
                    <Link href="/service/emergency-plumbing" className="text-blue-900 hover:underline">
                      Emergency Plumbing
                    </Link>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{BUSINESS_INFO.licensingStatus}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Clear Written On-Site Estimates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
