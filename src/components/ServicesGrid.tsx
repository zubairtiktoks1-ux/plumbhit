import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Wrench, AlertTriangle, CheckCircle2, Phone, Clock } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';

export const ServicesGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'emergency' | 'residential' | 'commercial'>('all');

  const filteredServices = SERVICES_DATA.filter((srv) => {
    if (activeCategory === 'all') return true;
    return srv.category === activeCategory;
  });

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Atlanta Plumbing Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Complete Residential & Commercial Plumbing in Atlanta
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            From emergency 24/7 water heater replacements and hydro-jetting drain clearing to whole-house repiping and commercial backflow testing, our licensed plumbers fix it right the first time.
          </p>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Services ({SERVICES_DATA.length})
            </button>
            <button
              onClick={() => setActiveCategory('emergency')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeCategory === 'emergency'
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              24/7 Emergency
            </button>
            <button
              onClick={() => setActiveCategory('residential')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'residential'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Residential Plumbing
            </button>
            <button
              onClick={() => setActiveCategory('commercial')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'commercial'
                  ? 'bg-slate-800 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Commercial Plumbing
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.slug}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Header Badge & Price / Response Time Tags */}
                <div className="flex items-center justify-between gap-2">
                  <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors border border-emerald-100 shadow-sm">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      {service.avgResponseTime}
                    </span>
                    <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      2026 Est: {service.estimatedPriceRange}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                  <Link href={`/service/${service.slug}`} className="hover:underline">
                    {service.title.replace(' Atlanta GA', '')}
                  </Link>
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {service.shortDescription}
                </p>

                {/* Top Features */}
                <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                  {service.commonProblems.slice(0, 2).map((prob, idx) => (
                    <li key={idx} className="text-[11px] text-slate-500 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>

                {/* Action Buttons */}
                <div className="pt-4 mt-2 border-t border-slate-100 flex items-center gap-2">
                  <Link
                    href={`/service/${service.slug}`}
                    className="flex-1 bg-slate-100 hover:bg-blue-900 hover:text-white text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center flex items-center justify-center gap-1 group/btn"
                  >
                    <span>2026 Costs &amp; Info</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
                  </Link>

                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center shadow-md flex items-center justify-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-white" />
                    <span>Call 24/7</span>
                  </a>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
