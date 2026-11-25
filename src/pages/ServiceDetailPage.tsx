import React, { useEffect, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, CheckCircle2, AlertTriangle, ArrowRight, Wrench, MapPin, Calculator, FileText, Sparkles, Activity, Check, X, HelpCircle, DollarSign } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema, generateServiceHowToSchema, generateLocalBusinessSchema } from '../utils/schemaGenerator';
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
      updateSEOMetadata({
        title: service.metaTitle,
        description: service.metaDescription,
        canonicalUrl: `https://atlantaplumbings.com/service/${service.slug}`,
        ogType: 'website',
        ogImage: service.imageUrl,
        ogImageAlt: `${service.title} in Atlanta GA`,
        noIndex: false,
        schemas: [
          generateLocalBusinessSchema(),
          generateServiceSchema(service),
          generateServiceHowToSchema(service),
          generateFAQSchema(service.faqs, `https://atlantaplumbings.com/service/${service.slug}`),
          generateBreadcrumbSchema([
            { name: 'Home', url: 'https://atlantaplumbings.com' },
            { name: 'Services', url: 'https://atlantaplumbings.com/services' },
            { name: service.title, url: `https://atlantaplumbings.com/service/${service.slug}` }
          ])
        ].filter(Boolean) as object[]
      });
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
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>2026 Est: {service.estimatedPriceRange}</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {service.h1Header || service.title}
              </h1>

              <p className="service-overview text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                {service.fullContent?.overview || service.overview}
              </p>

              {/* Guarantee Pill */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2 text-xs flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>GA Master Plumber #MP209418 • $0 Overtime • Guaranteed Workmanship</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-base sm:text-lg transition-all active:scale-95"
                >
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                  <span>Call Emergency Dispatch: {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/quote"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-4 px-6 rounded-2xl transition-all text-center text-sm flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <span>Get Upfront Quote</span>
                </Link>
              </div>
            </div>

            {/* Service Dispatch Metrics Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service Guarantee</span>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> GA License #MP209418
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
                      <p className="text-sm font-bold text-white">Upfront Flat-Rate Pricing</p>
                      <p className="text-xs text-slate-400 mt-0.5">Written estimate before any work starts</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Speak to Master Plumber Now</span>
                  </a>
                  <Link
                    href="/editorial-standards"
                    className="text-center text-[11px] text-slate-400 hover:text-emerald-400 transition-colors pt-1"
                  >
                    Georgia Code & Technical Editorial Standards →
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
            {/* Main Text & Technical Content */}
            <div className="lg:col-span-8 space-y-10">
              {/* Featured Service Action Photo */}
              {service.imageUrl && (
                <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9] bg-slate-100">
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt || `${service.title} in Atlanta GA`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Direct AEO / GEO Answer Snippet for Search & AI Overviews */}
              <AEOQuickAnswerBox
                question={`What is ${service.title.replace(' Atlanta GA', '')} and when is it required?`}
                directAnswer={`${service.shortDescription} Performed in strict compliance with the 2024 International Plumbing Code (IPC) and Georgia Rule 120-3-3, professional repair prevents secondary structural rot, subfloor erosion, and sewer gas migration across Metro Atlanta residential and commercial buildings.`}
                costRange={service.estimatedPriceRange}
                responseTime={service.avgResponseTime}
                codeReference="2024 International Plumbing Code (IPC) & Georgia Rule 120-3-3"
                diyRating={service.category === 'emergency' ? 'High (Emergency / Professional Required)' : 'Moderate'}
                permitRequired={service.title.toLowerCase().includes('water heater') || service.title.toLowerCase().includes('sewer') || service.title.toLowerCase().includes('repipe') ? 'Yes (City / County)' : 'Depends on Scope'}
                expertTip={service.causes && service.causes.length > 0 ? `Metro Atlanta root cause insight: ${service.causes[0]}. Always ensure your plumber is licensed with the State of Georgia to avoid voiding homeowner insurance policies.` : 'Always shut off the main water valve immediately if experiencing uncontained water flow to minimize drywall and flooring damage.'}
              />

              {/* Detailed Process & Symptoms */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Comprehensive Technical Scope
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    Why Professional {service.title} Is Essential in Atlanta
                  </h2>
                </div>
                
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {service.fullContent?.whyUs || service.overview || service.shortDescription}
                </p>

                {/* Causes & Symptoms Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-3">
                    <h3 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Recognized Problem Symptoms:</span>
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
                      <span>Atlanta Subsurface Root Causes:</span>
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
                      <span>Standard Operating Protocol</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900">
                      Step-by-Step {service.title.replace(' Atlanta GA', '')} Execution Process
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      All diagnostic and repair workflows are executed by Georgia Master Plumber #MP209418 adhering to 2024 International Plumbing Code (IPC) standards.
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

              {/* 2026 Metro Atlanta Pricing Factors & Transparency */}
              {service.pricingFactors && service.pricingFactors.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                        Cost Transparency • 2026 Benchmark
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 mt-1">
                        What Factors Influence {service.title.replace(' Atlanta GA', '')} Costs?
                      </h2>
                    </div>
                    <div className="bg-slate-900 text-white rounded-xl px-3.5 py-2 text-xs font-bold shrink-0">
                      Est: {service.estimatedPriceRange}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    At Atlanta Plumbing Services, we operate on 100% upfront flat-rate pricing. You receive an itemized, written quote before work starts. Here is what dictates repair and installation estimates in Metro Atlanta:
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
                      <strong className="font-bold block">Free Estimate Guarantee:</strong>
                      <span>With any authorized repair or installation, our diagnostic dispatch fee is 100% waived. No hidden travel fees or weekend surcharges.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2026 Metro Atlanta Long-Tail Repair Scenarios & Price Benchmarks */}
              {service.repairScenarios && service.repairScenarios.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <DollarSign className="w-4 h-4 text-emerald-600" />
                      <span>2026 Repair Scenarios &amp; Flat-Rate Benchmarks</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900">
                      Typical {service.title.replace(' Atlanta GA', '')} Costs by Problem Type
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Transparent cost estimates calibrated to real 2026 plumbing calls across Fulton, DeKalb, Cobb, and Gwinnett counties.
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                          <th className="py-3 px-3">Repair Scenario / Scope</th>
                          <th className="py-3 px-3">Primary Symptoms</th>
                          <th className="py-3 px-3 text-emerald-800 font-bold bg-emerald-50/50 rounded-t-lg">2026 Cost Range</th>
                          <th className="py-3 px-3">Est. Time</th>
                          <th className="py-3 px-3">Georgia Code Mandate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {service.repairScenarios.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3.5 px-3 font-bold text-slate-900">{item.scenario}</td>
                            <td className="py-3.5 px-3 text-slate-600">{item.symptoms}</td>
                            <td className="py-3.5 px-3 font-black text-emerald-700 bg-emerald-50/30 font-mono text-xs">{item.typicalCost2026}</td>
                            <td className="py-3.5 px-3 font-medium text-slate-600">{item.turnaroundTime}</td>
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
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">State of Georgia Master Plumber Class II (#MP209418)</td>
                        <td className="py-3 px-3 text-slate-500">Unlicensed / Limited Handyman exemption (&lt;$2,500)</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Georgia Code Compliance</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">Guaranteed compliance with 2024 IPC &amp; GA Rule 120-3-3</td>
                        <td className="py-3 px-3 text-slate-500">High risk of non-compliant fittings failing municipal inspection</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Insurance &amp; Liability</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">$2,000,000 General Liability + Full Workers’ Comp</td>
                        <td className="py-3 px-3 text-red-600 font-medium">Zero coverage — Homeowner assumes 100% financial liability</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900">Equipment Grade</td>
                        <td className="py-3 px-3 bg-emerald-50/50 font-semibold text-emerald-900">Spartan 4,000 PSI hydro-jetters, Ridgid HD digital cameras, ProPress crimpers</td>
                        <td className="py-3 px-3 text-slate-500">Consumer-grade hand augers &amp; hardware store rental snakes</td>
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

              {/* Materials & Diagnostic Equipment Standard (E-E-A-T Quality Section) */}
              <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
                <div className="space-y-1 border-b border-slate-800 pb-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Commercial Equipment &amp; Material Standards</span>
                  </div>
                  <h2 className="text-2xl font-black text-white">
                    Industrial Materials &amp; Diagnostic Fleet Deployed for {service.title.replace(' Atlanta GA', '')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    We never install builder-grade plastics or uncertified overseas fittings. All installations feature ASTM-certified commercial materials backed by our 100% written warranty.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-emerald-400" />
                      Diagnostic &amp; Tooling Fleet
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      Spartan 4,000 PSI commercial hydro-jetters with root-cutting warthog nozzles, Ridgid SeeSnake HD self-leveling color cameras with 512Hz sonde locators, and SubSurface acoustic leak detection sensors.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Approved Pipe &amp; Fitting Alloys
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      Uponor ProPEX expansion PEX-a (ASTM F1960), heavy-gauge Type-L seamless copper (ASTM B88), Charlotte Pipe Schedule 40 DWV PVC, and lead-free dezincification-resistant brass ball valves.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                      Governing Georgia Codes
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      2024 International Plumbing Code (IPC) with Georgia State Amendments (Rule 120-3-3), City of Atlanta Watershed Management Sanitary Standards, and Georgia Water Conservation Act flow ratings.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider block flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Written Warranty &amp; Insurance
                    </strong>
                    <p className="text-slate-300 leading-relaxed">
                      Every installation includes an itemized written warranty covering parts and labor. We carry full $2,000,000 commercial liability coverage and Georgia Workers' Compensation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Internal Linking: Local Metro Atlanta Service Area Coverage Grid */}
              <ServiceLocationsCoverage service={service} locations={topLocations} />

              {/* Related Diagnostic Troubleshooting Check */}
              <ServiceDiagnosticCheckWidget serviceSlug={service.slug} serviceTitle={service.title} />

              {/* Internal Linking: Technical Blog Guides & Cost Breakdowns (6 Guides) */}
              <ServiceGuidesWidget service={service} guides={relatedGuides} />

              {/* Related Symptoms & Problem to Solution Cross-Linking */}
              <RelatedSolutionsBySymptom 
                title={`Related Atlanta Plumbing Malfunctions & Diagnostics`}
                subtitle={`Explore other common emergency symptoms frequently diagnosed alongside ${service.title.replace(' Atlanta GA', '')}.`}
              />

              {/* Service FAQs */}
              <FAQAccordion faqs={service.faqs} title={`${service.title} FAQs`} />
            </div>

            {/* Sidebar CTA & Contextual Link Boxes */}
            <div className="lg:col-span-4 space-y-6">
              {/* Sticky Dispatch Box */}
              <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>On Duty • Dispatching in 30 Mins</span>
                </div>

                <h2 className="text-xl font-black text-slate-900">
                  Call For Service Now
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Need a licensed master plumber right away? Call our local dispatch line directly for immediate response.
                </p>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>

                  <Link
                    href="/quote"
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Calculator className="w-3.5 h-3.5 text-slate-600" />
                    <span>Request Free Written Quote</span>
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
