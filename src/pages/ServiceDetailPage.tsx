import React, { useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, CheckCircle2, AlertTriangle, ArrowRight, Wrench, MapPin } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '../utils/schemaGenerator';
import { FAQAccordion } from '../components/FAQAccordion';
import { NotFoundPage } from './NotFoundPage';

export const ServiceDetailPage: React.FC = () => {
  const [match, params] = useRoute<{ slug: string }>('/service/:slug');
  const slug = params ? params.slug : undefined;

  const service = SERVICES_DATA.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      updateSEOMetadata({
        title: service.metaTitle,
        description: service.metaDescription,
        canonicalUrl: `https://atlantaplumbings.com/service/${service.slug}`,
        schemas: [
          generateServiceSchema(service),
          generateFAQSchema(service.faqs),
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

  const relatedServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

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
                <span className="text-emerald-400 font-semibold">{service.title}</span>
              </nav>

              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1 text-xs text-emerald-400 font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Avg Response: {service.avgResponseTime}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {service.h1Header || service.title}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                {service.fullContent?.overview || service.overview}
              </p>

              {/* Guarantee Pill */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2 text-xs flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Certified & Insured Plumbers • 100% Guaranteed Workmanship</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-lg transition-all active:scale-95"
                >
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                  <span>Call Emergency Dispatch: {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Service Dispatch Metrics Card (No Image) */}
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
                      <h4 className="text-sm font-bold text-white">Average Arrival Time</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{service.avgResponseTime} for emergency dispatch</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Upfront Flat-Rate Pricing</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Written estimate before any work starts</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Speak to Master Plumber Now</span>
                  </a>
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
            <div className="lg:col-span-8 space-y-12">
              {/* Detailed Process & Symptoms */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                  Why Professional {service.title} Is Essential in Atlanta
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.fullContent?.whyUs || service.shortDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-2">
                    <h3 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      Common Problem Symptoms:
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {service.commonProblems.map((prob, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 space-y-2">
                    <h3 className="font-bold text-emerald-900 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Our Solution Steps:
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {(service.features || service.symptoms).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Local Atlanta Area Specifics */}
              <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Local Atlanta Municipal Coverage</span>
                </div>
                <h3 className="text-2xl font-bold">Serving Fulton, DeKalb & Cobb Counties</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Our emergency trucks are equipped with specialized camera diagnostic units, hydro-jetters, and replacement pipe inventory. We comply fully with City of Atlanta Watershed Management, Fulton County Code Enforcement, and DeKalb County Watershed standards.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {['Buckhead', 'Midtown', 'Decatur', 'Sandy Springs', 'Alpharetta', 'Roswell', 'Marietta', 'Virginia-Highland'].map((nh) => (
                    <span key={nh} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-xl border border-slate-700">
                      {nh}
                    </span>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              <FAQAccordion faqs={service.faqs} title={`${service.title} FAQs`} />
            </div>

            {/* Sidebar CTA & Contact Box */}
            <div className="lg:col-span-4 space-y-6">
              {/* Sticky Dispatch Box */}
              <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>On Duty • Dispatching in 30 Mins</span>
                </div>

                <h3 className="text-xl font-black text-slate-900">
                  Call For Service Now
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Need a licensed plumber right away? Call our local dispatch line directly for immediate assistance.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wide"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>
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

              {/* Related Services Links */}
              <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-6 space-y-4">
                <h4 className="font-bold text-sm text-emerald-400 uppercase tracking-wider">
                  Related Services
                </h4>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/service/${rel.slug}`}
                      className="block p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-emerald-400 transition-colors"
                    >
                      {rel.title.replace(' Atlanta GA', '')} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
