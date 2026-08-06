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
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              {/* Card Work Image Header */}
              <div className="relative h-48 bg-slate-800 overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.imageAlt || `Master plumbing technician providing ${service.title} in Metro Atlanta`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-900/90 text-emerald-400 backdrop-blur-md border border-slate-700/80 shadow-md">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-md border border-slate-200 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    {service.avgResponseTime}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {service.title.replace(' Atlanta GA', '')}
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
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center flex items-center justify-center gap-1"
                  >
                    <span>Service Info</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>

                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center shadow-md flex items-center justify-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-white" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
