import React, { useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { MapPin, Phone, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateLocationSchema, generateFAQSchema, generateBreadcrumbSchema } from '../utils/schemaGenerator';
import { FAQAccordion } from '../components/FAQAccordion';
import { NotFoundPage } from './NotFoundPage';

export const LocationDetailPage: React.FC = () => {
  const [match, params] = useRoute<{ slug: string }>('/locations/:slug');
  const slug = params ? params.slug : undefined;

  const neighborhood = NEIGHBORHOODS_DATA.find((n) => n.slug === slug);

  useEffect(() => {
    if (neighborhood) {
      updateSEOMetadata({
        title: neighborhood.metaTitle,
        description: neighborhood.metaDescription,
        canonicalUrl: `https://atlantaplumbings.com/locations/${neighborhood.slug}`,
        schemas: [
          generateLocalBusinessSchema(),
          generateLocationSchema(neighborhood),
          generateFAQSchema(neighborhood.faqs),
          generateBreadcrumbSchema([
            { name: 'Home', url: 'https://atlantaplumbings.com' },
            { name: 'Service Areas', url: 'https://atlantaplumbings.com/service-area' },
            { name: `Plumber ${neighborhood.name}`, url: `https://atlantaplumbings.com/locations/${neighborhood.slug}` }
          ])
        ].filter(Boolean) as object[]
      });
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
                {neighborhood.h1Header || `Emergency Plumber in ${neighborhood.name} Atlanta GA`}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                {neighborhood.intro}
              </p>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 space-y-1">
                <p><strong>Zip Codes Served:</strong> {neighborhood.zipCodes.join(', ')}</p>
                <p><strong>Key Local Landmarks:</strong> {landmarks.join(', ')}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-lg transition-all active:scale-95"
                >
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                  <span>Call {neighborhood.name} Dispatch: {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Local Dispatch Status Card (No Image) */}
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

                <div className="pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Dispatch {neighborhood.name} Technician</span>
                  </a>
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
              {/* Local Challenges */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
                <h2 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                  Local Plumbing Challenges in {neighborhood.name}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {challengesText}
                </p>

                {neighborhood.housingTypes && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-xs">
                    <p className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Dominant Architecture & Housing Stock:</p>
                    <p className="text-slate-600 leading-relaxed">{neighborhood.housingTypes}</p>
                  </div>
                )}

                {/* Municipal Water Infrastructure Specifications (Google 2026 E-E-A-T / Anti-Doorway Depth) */}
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
                    <h3 className="font-bold text-slate-900 text-sm">Most Common Plumbing Diagnoses in {neighborhood.name}:</h3>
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

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-3">
                  <h3 className="font-bold text-emerald-900 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Master Services Popular in {neighborhood.name}:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {SERVICES_DATA.slice(0, 6).map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/service/${srv.slug}`}
                        className="p-2.5 rounded-xl bg-white border border-emerald-100 text-slate-800 font-semibold hover:text-emerald-700 transition-colors flex items-center justify-between"
                      >
                        <span>{srv.title.replace(' Atlanta GA', '')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Neighborhood FAQs */}
              <FAQAccordion faqs={neighborhood.faqs} title={`Plumbing FAQs for ${neighborhood.name}`} />
            </div>

            {/* Sidebar Sticky Dispatch Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>{neighborhood.name} Plumber On Duty</span>
                </div>

                <h3 className="text-xl font-black text-slate-900">
                  Fast Dispatch in {neighborhood.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Our mobile plumbers are stationed near {landmarks[0] || neighborhood.name} for 25-minute emergency response.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
