import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { Wrench, ArrowRight, Phone, CheckCircle2, Clock, MapPin, BookOpen, Calculator, DollarSign } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import {
  generateLocalBusinessSchema,
  generateServiceCatalogSchema,
  generateBreadcrumbSchema,
  generateCollectionPageSchema
} from '../utils/schemaGenerator';
import { getGroupedServices } from '../utils/internalLinking';
import { RelatedSolutionsBySymptom, GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';

export const ServicesIndexPage: React.FC = () => {
  const categoryGroups = getGroupedServices();

  useEffect(() => {
    updateSEOMetadata({
      title: 'Atlanta Plumbing Services | 19 Plumbing Solutions',
      description: 'Explore 19 professional plumbing services in Atlanta GA. Emergency plumbing, drain cleaning, water heaters & trenchless sewers. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/services',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Services 19 Master Plumbing Solutions',
      schemas: [
        generateLocalBusinessSchema(),
        generateServiceCatalogSchema(),
        generateCollectionPageSchema(
          'Atlanta Plumbing Services Directory',
          `Complete directory of ${SERVICES_DATA.length} professional residential and commercial plumbing services across Metro Atlanta.`,
          'https://atlantaplumbings.com/services',
          SERVICES_DATA.map((s) => ({
            name: s.title,
            url: `https://atlantaplumbings.com/service/${s.slug}`
          }))
        ),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Services', url: 'https://atlantaplumbings.com/services' }
        ])
      ].filter(Boolean) as object[]
    });
  }, []);

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            {SERVICES_DATA.length} Master Plumbing Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Comprehensive Plumbing Solutions in Atlanta GA
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            From midnight pipe burst emergencies to commercial backflow testing and whole-house PEX repiping, Atlanta Plumbing Services provides guaranteed 100% upfront flat-rate service under Georgia License #MP209418.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg flex items-center gap-2 text-base transition-all active:scale-95"
            >
              <Phone className="w-5 h-5 text-white animate-pulse" />
              <span>Call Dispatch Now: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-3.5 px-6 rounded-xl transition-all text-sm flex items-center gap-2"
            >
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>Get Free Estimate</span>
            </Link>
          </div>
        </div>

        {/* Categorized Services Groupings */}
        <div className="space-y-10">
          {categoryGroups.map((group, gIdx) => (
            <section key={gIdx} className="space-y-4">
              <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{group.categoryName}</h2>
                  <p className="text-xs text-slate-600">{group.categoryDescription}</p>
                </div>
                <span className="text-xs font-bold text-emerald-700">{group.services.length} Specialized Solutions</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.services.map((srv) => (
                  <article
                    key={srv.slug}
                    className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100">
                          <Wrench className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                          {srv.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 leading-snug">
                        <Link href={`/service/${srv.slug}`} className="hover:text-emerald-700 transition-colors">
                          {srv.title}
                        </Link>
                      </h3>

                      <dl className="grid grid-cols-2 gap-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-xs">
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                            <DollarSign className="w-3 h-3 text-emerald-600" />
                            <span>2026 Atlanta Price</span>
                          </dt>
                          <dd className="font-extrabold text-emerald-800 mt-0.5">{srv.estimatedPriceRange}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-blue-700" />
                            <span>Arrival Window</span>
                          </dt>
                          <dd className="font-bold text-slate-800 mt-0.5">{srv.avgResponseTime}</dd>
                        </div>
                      </dl>

                      <p className="text-slate-600 text-xs leading-relaxed">
                        <strong className="text-slate-800">When to call: </strong>
                        {srv.shortDescription}
                      </p>

                      <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                        <p className="font-semibold text-slate-800">Key Features &amp; Coverage:</p>
                        <ul className="space-y-1">
                          {(srv.features || srv.symptoms).slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span className="line-clamp-1">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6 mt-4 border-t border-slate-100 flex items-center gap-2">
                      <Link
                        href={`/service/${srv.slug}`}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl text-center flex items-center justify-center gap-1 transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={`tel:${BUSINESS_INFO.formattedPhone}`}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center shadow-md flex items-center gap-1 shrink-0 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-white" />
                        <span>Call</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Problem to Solution Diagnostic Cross-Linking */}
        <RelatedSolutionsBySymptom 
          title="Common Atlanta Plumbing Failures & Direct Repair Solutions"
          subtitle="Match your home's symptoms directly to flat-rate solutions, Georgia building codes, and diagnostic guides."
        />

        {/* Cross-linking to Service Area Neighborhoods */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>Geographic Coverage</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">
                All {SERVICES_DATA.length} Services Delivered Across Metro Atlanta
              </h2>
            </div>
            <Link
              href="/service-area"
              className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Explore All {NEIGHBORHOODS_DATA.length} Locations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
            {NEIGHBORHOODS_DATA.map((nh) => (
              <Link
                key={nh.slug}
                href={`/locations/${nh.slug}`}
                className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-200 rounded-2xl text-xs font-bold text-slate-800 hover:text-emerald-900 transition-all flex items-center justify-between group"
              >
                <span>{nh.name}</span>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </section>

        {/* Georgia Plumbing Code Compliance Box */}
        <GeorgiaCodeStandardsBox topic={`All ${SERVICES_DATA.length} Residential & Commercial Plumbing Services`} />

        {/* Cross-linking to Blog & Editorial Standards */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Plumbing Knowledge Base</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Need Cost Estimates & Technical Diagnostic Guides?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Browse our peer-reviewed Atlanta plumbing guides covering pricing benchmarks, permit requirements, and DIY vs Pro diagnosis.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/blog"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <span>Explore Knowledge Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
