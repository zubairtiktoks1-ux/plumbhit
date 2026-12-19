import React, { useEffect, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, CheckCircle2, AlertTriangle, ArrowRight, Wrench, MapPin, FileText, Sparkles, Activity, Check, X, HelpCircle } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { buildServiceSeo } from '../utils/routeSeo';
import { linkifyPhone } from '../utils/linkifyPhone';
import { FAQAccordion } from '../components/FAQAccordion';
import { AEOQuickAnswerBox } from '../components/AEOQuickAnswerBox';
import { NotFoundPage } from './NotFoundPage';
import { 
  getRelatedBlogPostsForService, 
  getComplementaryServices, 
  getTopLocationsForService 
} from '../utils/internalLinking';
import { 
  ServiceLocationsCoverage, 
  ServiceGuidesWidget, 
  ComplementaryServicesWidget,
  ServiceDiagnosticCheckWidget,
  RelatedSolutionsBySymptom
} from '../components/InternalLinkingWidgets';
import { ServiceItem } from '../types';

export const findServiceBySlug = (rawSlug?: string): ServiceItem | undefined => {
  if (!rawSlug) return undefined;
  const slug = rawSlug.trim().toLowerCase();

  // 1. Direct match on slug
  let match = SERVICES_DATA.find((s) => s.slug.toLowerCase() === slug);
  if (match) return match;

  // 2. Direct match on id
  match = SERVICES_DATA.find((s) => s.id.toLowerCase() === slug);
  if (match) return match;

  // 3. Known aliases & variations
  const aliasMap: Record<string, string> = {
    'tankless-water-heater-installation': 'tankless-water-heater-installation',
    'tankless-water-heater': 'tankless-water-heater-installation',
    'tankless-water-heaters': 'tankless-water-heater-installation',
    'tankless-installation': 'tankless-water-heater-installation',
    'tankless-water-heater-atlanta': 'tankless-water-heater-installation',
    'tankless-water-heater-repair': 'water-heater-repair',
    'water-heater-repair-atlanta': 'water-heater-repair',
    'water-heater-installation-atlanta': 'water-heater-installation',
    'water-heater': 'water-heater-repair',
    'water-heaters': 'water-heater-repair',
    'drain-cleaning-atlanta': 'drain-cleaning',
    'drain-clearing': 'drain-cleaning',
    'hydro-jetting': 'drain-cleaning',
    'hydrojetting': 'drain-cleaning',
    'sewer-cleaning': 'drain-cleaning',
    'sewer-camera-inspection': 'drain-cleaning',
    'emergency-plumber': 'emergency-plumbing',
    'emergency-plumbing-atlanta': 'emergency-plumbing',
    'trenchless-sewer-repair': 'sewer-repair',
    'trenchless-sewer': 'sewer-repair',
    'slab-leak-detection': 'leak-detection',
    'water-leak-detection': 'leak-detection',
    'leak-repair': 'leak-detection',
    'whole-house-repiping': 'repiping',
    'repipe': 'repiping',
    'pex-repiping': 'repiping',
    'toilet-repair-atlanta': 'toilet-repair',
    'clogged-toilet': 'toilet-repair',
    'faucet-installation': 'faucet-repair',
    'gas-line-installation': 'gas-line-repair',
    'gas-leak-repair': 'gas-line-repair',
    'backflow-testing': 'commercial-plumbing',
    'commercial-plumber': 'commercial-plumbing'
  };

  if (aliasMap[slug]) {
    match = SERVICES_DATA.find((s) => s.slug === aliasMap[slug]);
    if (match) return match;
  }

  // 4. Strip suffixes like '-atlanta', '-ga', '-service', '-services'
  const strippedSlug = slug.replace(/-(atlanta|ga|service|services)$/i, '');
  match = SERVICES_DATA.find((s) => s.slug.toLowerCase() === strippedSlug);
  if (match) return match;

  // 5. Partial/fuzzy match
  match = SERVICES_DATA.find((s) => s.slug.includes(strippedSlug) || strippedSlug.includes(s.slug));
  if (match) return match;

  return undefined;
};

export const ServiceDetailPage: React.FC = () => {
  const [, params1] = useRoute<{ slug: string }>('/service/:slug');
  const [, params2] = useRoute<{ slug: string }>('/services/:slug');
  const rawSlug = params1?.slug || params2?.slug || (typeof window !== 'undefined' ? window.location.pathname.split('/').filter(Boolean).pop() : undefined);

  const service = findServiceBySlug(rawSlug);

  const relatedGuides = useMemo(() => {
    return service ? getRelatedBlogPostsForService(service.slug) : [];
  }, [service]);

  const complementaryServices = useMemo(() => {
    return service ? getComplementaryServices(service.slug) : [];
  }, [service]);

  const topLocations = useMemo(() => {
    return getTopLocationsForService();
  }, []);

  useEffect(() => {
    if (service) {
      const seo = buildServiceSeo(service.slug);
      if (seo) updateSEOMetadata(seo);
    }
  }, [service]);

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Service Hero Banner */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumb */}
              <nav className="text-xs text-slate-400 flex items-center gap-2">
                <Link href="/" className="hover:text-white">Home</Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white">Services</Link>
                <span>/</span>
                <span className="text-emerald-400 font-semibold">{service.title.replace(' Atlanta GA', '')}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1 text-xs text-emerald-400 font-bold uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Avg Response: {service.avgResponseTime}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-blue-500/15 border border-blue-400/30 rounded-full px-3.5 py-1 text-xs text-blue-200 font-bold">
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Written On-Site Estimate</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {service.h1Header || service.title}
              </h1>

              <p className="service-overview text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                {linkifyPhone(
                  service.fullContent?.overview || service.overview,
                  'text-emerald-400 font-bold underline hover:text-emerald-300'
                )}
              </p>

              {/* Guarantee Pill */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2 text-xs flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>GA Licensed Master Plumbers • 24/7 Dispatch • Guaranteed Workmanship</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
                <a
                  href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-base sm:text-lg transition-all active:scale-95"
                >
                  <Phone className="w-5 h-5 text-white" />
                  <span>Book Dispatch Now: {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/quote"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-4 px-6 rounded-2xl transition-all text-center text-sm flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Schedule Written Quote</span>
                </Link>
              </div>
            </div>

            {/* Service Dispatch Metrics Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service Guarantee</span>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> GA Licensed
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Average Arrival Time</p>
                      <p className="text-xs text-slate-400 mt-0.5">{service.avgResponseTime} for emergency dispatch</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Clear Written Estimates</p>
                      <p className="text-xs text-slate-400 mt-0.5">Itemized written quote before any work starts</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Call Atlanta Dispatch Now</span>
                  </a>
                  <Link
                    href="/editorial-standards"
                    className="text-center text-[11px] text-slate-400 hover:text-emerald-400 transition-colors pt-1"
                  >
                    Georgia Code &amp; Editorial Standards →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Text & Technical Content — Solution-First Placement */}
            <div className="lg:col-span-8 space-y-10">
              {/* 1. Direct Solution-Oriented AEO Answer Block Above the Fold */}
              <AEOQuickAnswerBox
                question={`How does Atlanta Plumbing Services solve ${service.title.replace(' Atlanta GA', '')} fast?`}
                directAnswer={`${service.shortDescription} Our Georgia State-Licensed Master Plumbers diagnose the root cause on-site, present an itemized written quote before work begins, and complete lasting repairs under the 2024 International Plumbing Code (IPC) and Georgia Rule 120-3-3.`}
                estimateScope="Written On-Site Quote"
                responseTime={service.avgResponseTime}
                codeReference="2024 International Plumbing Code (IPC) & Georgia Rule 120-3-3"
                diyRating={service.category === 'emergency' ? 'High (Emergency / Professional Required)' : 'Moderate'}
                permitRequired={service.title.toLowerCase().includes('water heater') || service.title.toLowerCase().includes('sewer') || service.title.toLowerCase().includes('repipe') ? 'Yes (City / County)' : 'Depends on Scope'}
                expertTip={service.causes && service.causes.length > 0 ? `Metro Atlanta root cause insight: ${service.causes[0]}. Always hire a Georgia-licensed master plumber so repairs pass inspection and protect home insurance coverage.` : 'Shut off the main water valve immediately if experiencing uncontained water flow to protect drywall and subfloors.'}
              />

              {/* 2. Immediate Problem Symptoms & Root-Cause Solutions */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    What Causes It &amp; How We Fix It
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    Fixing {service.title.replace(' Atlanta GA', '')} in Atlanta Homes
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {linkifyPhone(
                    service.fullContent?.whyUs ||
                      `${service.shortDescription}${service.whyChooseUs && service.whyChooseUs.length > 0 ? ` Homeowners count on our team for ${service.whyChooseUs.slice(0, 2).join(', ').toLowerCase()}, plus a clear written quote before work begins.` : ''}`
                  )}
                </p>

                {/* Causes & Symptoms Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-3">
                    <h3 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Warning Signs to Watch For</span>
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {(service.symptoms && service.symptoms.length > 0 ? service.symptoms : service.commonProblems).map((prob, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold mt-0.5">•</span>
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-5 space-y-3">
                    <h3 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Common Causes Behind This Issue</span>
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {(service.causes && service.causes.length > 0 ? service.causes : service.features).map((cause, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold mt-0.5">•</span>
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Master Plumber Execution Protocol (HowTo Schema & AEO Entity) */}
              {service.repairProcess && service.repairProcess.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>What Happens on the Service Call</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900">
                      How Our Plumbers Handle {service.title.replace(' Atlanta GA', '')} Step by Step
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Every repair follows 2024 International Plumbing Code (IPC) standards under {BUSINESS_INFO.licensingStatus} oversight.
                    </p>
                  </div>

                  <ol className="space-y-4">
                    {service.repairProcess.map((stepItem) => (
                      <li 
                        key={stepItem.step}
                        className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4 transition-all hover:border-emerald-300"
                      >
                        <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                          {stepItem.step}
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-sm font-bold text-slate-900">
                            {stepItem.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {stepItem.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Featured Service Field Photo (Placed After Immediate Solution & Execution Plan) */}
              {service.imageUrl && (
                <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9] bg-slate-100">
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt || `${service.title} in Atlanta GA`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Metro Atlanta Scope Factors & Estimate Transparency */}
              {service.pricingFactors && service.pricingFactors.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                        Written Estimate Factors
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 mt-1">
                        What Affects Your {service.title.replace(' Atlanta GA', '')} Estimate?
                      </h2>
                    </div>
                    <div className="bg-slate-900 text-white rounded-xl px-3.5 py-2 text-xs font-bold shrink-0">
                      Written On-Site Estimate
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    At Atlanta Plumbing Services, you receive an itemized, written estimate on-site before work starts. Here is what determines the repair or installation scope in Metro Atlanta:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.pricingFactors.map((factor, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 leading-snug">{factor}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-2xl text-xs text-blue-900 flex items-start gap-3">
                    <FileText className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold block">Written Estimate Standard:</strong>
                      <span>Your technician inspects the full piping layout, verifies Georgia code requirements, and presents a clear written scope for approval before work begins.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Metro Atlanta Repair Scenarios & Code Standards */}
              {service.repairScenarios && service.repairScenarios.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span>Repair Scenarios &amp; Turnaround</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900">
                      Common {service.title.replace(' Atlanta GA', '')} Repairs &amp; Typical Turnaround
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Typical turnaround times and Georgia code requirements for homes across Fulton, DeKalb, Cobb, and Gwinnett counties.
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                          <th className="py-3 px-3">Repair Scenario / Scope</th>
                          <th className="py-3 px-3">Primary Symptoms</th>
                          <th className="py-3 px-3">Est. Time</th>
                          <th className="py-3 px-3">Georgia Code Mandate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {service.repairScenarios.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3.5 px-3 font-bold text-slate-900">{item.scenario}</td>
                            <td className="py-3.5 px-3 text-slate-600">{item.symptoms}</td>
                            <td className="py-3.5 px-3 font-medium text-emerald-700">{item.turnaroundTime}</td>
                            <td className="py-3.5 px-3 text-[11px] text-slate-500">{item.codeCompliance}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Master Plumber vs DIY / Unlicensed Handyman Comparison Matrix (GEO / AEO Table) */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Decision Comparison Matrix</span>
                  <h2 className="text-2xl font-black text-slate-900">
                    Atlanta Master Plumber vs. DIY / Unlicensed Handyman
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-3">Evaluation Factor</th>
                        <th className="py-3 px-3 text-emerald-800 bg-emerald-50 font-bold rounded-t-lg">Atlanta Plumbing Services (Licensed)</th>
                        <th className="py-3 px-3 text-slate-600">DIY / Unlicensed Handyman</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">State Licensing</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">Georgia State-Licensed Master Plumbers</td>
                        <td className="py-3 px-3 text-slate-500">Unlicensed / Limited Handyman exemption</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Georgia Code Compliance</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">Guaranteed compliance with 2024 IPC &amp; GA Rule 120-3-3</td>
                        <td className="py-3 px-3 text-slate-500">High risk of non-compliant fittings failing municipal inspection</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Insurance &amp; Liability</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">Full Commercial General Liability + Workers’ Comp</td>
                        <td className="py-3 px-3 text-red-600 font-medium">Zero coverage — Homeowner assumes full financial liability</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Equipment Grade</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">
                          {service.slug.includes('drain') || service.slug.includes('sewer')
                            ? 'Spartan 4,000 PSI hydro-jetters & Ridgid HD sewer cameras'
                            : service.slug.includes('water-heater') || service.slug.includes('gas')
                            ? 'Digital gas manometers, combustion analyzers & expansion-tank gauges'
                            : 'Acoustic leak sensors, thermal cameras, ProPress & PEX-a tools'}
                        </td>
                        <td className="py-3 px-3 text-slate-500">Consumer-grade hand tools &amp; hardware store rental equipment</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Written Warranty</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">100% Parts &amp; Workmanship written warranty guarantee</td>
                        <td className="py-3 px-3 text-slate-500">No warranty or follow-up recourse</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Materials & Diagnostic Equipment Standard (Tailored by Service Domain) */}
              <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
                <div className="space-y-1 border-b border-slate-800 pb-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Tools, Parts &amp; Georgia Code Compliance</span>
                  </div>
                  <h2 className="text-2xl font-black text-white">
                    Commercial Tools &amp; Materials Used for {service.title.replace(' Atlanta GA', '')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Our trucks stock commercial-grade parts and code-approved fittings so repairs hold up long after the service call is complete.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-emerald-400" />
                      Diagnostic &amp; Service Equipment
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      {service.slug.includes('drain') || service.slug.includes('sewer')
                        ? 'Spartan 4,000 PSI hydro-jetters with root-cutting nozzles, Ridgid SeeSnake HD self-leveling sewer cameras, and 512Hz underground locators.'
                        : service.slug.includes('water-heater') || service.slug.includes('gas')
                        ? 'Digital gas manometers, combustible gas leak detectors, combustion analyzers, and calibrated water pressure gauges.'
                        : service.slug.includes('leak') || service.slug.includes('pipe') || service.slug.includes('repipe')
                        ? 'SubSurface ultrasonic acoustic leak detectors, thermal infrared cameras, ProPress copper crimpers, and Uponor PEX-a expansion tools.'
                        : 'Ridgid diagnostic cameras, calibrated water pressure gauges, ProPress crimpers, and specialized fixture pullers stocked on every van.'}
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Stocked Parts &amp; Piping
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      {service.slug.includes('water-heater')
                        ? 'Rheem, Navien, and Bradford White replacement components, thermal expansion tanks, full-port brass shutoff valves, and copper flex connectors.'
                        : service.slug.includes('drain') || service.slug.includes('sewer')
                        ? 'Schedule 40 PVC, SDR-35 sewer pipe, Fernco shielded couplings, epoxy CIPP structural liners, and heavy-duty cleanout assemblies.'
                        : 'Uponor ProPEX PEX-a (ASTM F1960), heavy-gauge Type-L copper (ASTM B88), lead-free brass quarter-turn ball valves, and OEM fixture cartridges.'}
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                      Governing Georgia Codes
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      2024 International Plumbing Code (IPC) with Georgia State Amendments (Rule 120-3-3), City of Atlanta Watershed standards, and local county permitting rules.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Written Warranty &amp; Insurance
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      Every completed job includes an itemized written workmanship warranty on your work order, backed by commercial general liability and Workers&apos; Compensation coverage.
                    </p>
                  </div>
                </div>
              </div>

              {/* Internal Linking: Local Metro Atlanta Service Area Coverage Grid */}
              <ServiceLocationsCoverage service={service} locations={topLocations} />

              {/* Related Diagnostic Troubleshooting Check */}
              <ServiceDiagnosticCheckWidget serviceSlug={service.slug} serviceTitle={service.title} />

              {/* Internal Linking: Technical Blog Guides & Standards (6 Guides) */}
              <ServiceGuidesWidget service={service} guides={relatedGuides} />

              {/* Related Symptoms & Problem to Solution Cross-Linking */}
              <RelatedSolutionsBySymptom 
                title={`Other Common Atlanta Plumbing Problems & Fixes`}
                subtitle={`See related repair guides often booked alongside ${service.title.replace(' Atlanta GA', '')}.`}
              />

              {/* Service FAQs */}
              <FAQAccordion faqs={service.faqs} title={`${service.title} FAQs`} />
            </div>

            {/* Sidebar CTA & Contextual Link Boxes */}
            <div className="lg:col-span-4 space-y-6">
              {/* Sticky Dispatch Box */}
              <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Same-Day Dispatch • {service.avgResponseTime}</span>
                </div>

                <h2 className="text-xl font-black text-slate-900">
                  Book {service.title.replace(' Atlanta GA', '')} Today
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Speak directly with our Atlanta dispatch desk for rapid arrival, an itemized written quote on-site, and guaranteed master plumber repairs.
                </p>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Call Now: {BUSINESS_INFO.phone}</span>
                  </a>

                  <Link
                    href="/quote"
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-600" />
                    <span>Schedule Written On-Site Quote</span>
                  </Link>

                  <Link
                    href="/plumber-atlanta-open-now"
                    className="w-full text-center text-[11px] font-bold text-emerald-700 hover:text-emerald-800 hover:underline pt-1 block"
                  >
                    Need After-Hours Help? Plumber Atlanta Open Now →
                  </Link>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Workmanship Warranty</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Certified & Insured Technicians</span>
                  </div>
                </div>
              </div>

              {/* Internal Linking: Complementary Services Box */}
              <ComplementaryServicesWidget currentSlug={service.slug} services={complementaryServices} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
