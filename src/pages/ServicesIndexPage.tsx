import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { Wrench, ArrowRight, Phone, CheckCircle2, Clock } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const ServicesIndexPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Plumbing Services Atlanta GA | 18 Plumbing Solutions',
      description: 'Explore all 18 professional plumbing services offered by Atlanta Plumbing. Emergency plumbing, drain cleaning, water heater repair, trenchless sewer replacement & repiping. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/services',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            18 Plumbing Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Comprehensive Plumbing Solutions in Atlanta GA
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            From midnight pipe burst emergencies to commercial backflow testing and whole-house PEX repiping, Atlanta Plumbing provides guaranteed 100% upfront service.
          </p>

          <div className="pt-4 flex items-center justify-center">
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg flex items-center gap-2 text-base"
            >
              <Phone className="w-5 h-5 text-white animate-pulse" />
              <span>Call Dispatch Now: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Services Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.slug}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    {srv.avgResponseTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 leading-snug">
                  {srv.title.replace(' Atlanta GA', '')}
                </h2>

                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {srv.shortDescription}
                </p>

                <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-800">Key Features & Coverage:</p>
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
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl text-center flex items-center justify-center gap-1"
                >
                  <span>Service Info</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center shadow-md flex items-center gap-1 shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
