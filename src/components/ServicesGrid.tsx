import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Wrench, AlertTriangle, CheckCircle2, Phone, Clock, FileText } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { linkifyPhone } from '../utils/linkifyPhone';

export const ServicesGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'emergency' | 'residential' | 'commercial'>('all');

  return (
    <section aria-label="Atlanta Plumbing Services Catalog" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Book Same-Day Plumbing Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {SERVICES_DATA.length} Proven Plumbing Solutions in Atlanta, GA
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Hire Georgia State-Licensed Master Plumbers to fix emergency leaks, clear main sewer backups, restore hot water, or repipe your home—with clear written on-site estimates and same-day dispatch.
          </p>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Solutions ({SERVICES_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('emergency')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeCategory === 'emergency'
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              24/7 Emergency Fixes
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('residential')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'residential'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Home Repairs &amp; Installs
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('commercial')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'commercial'
                  ? 'bg-slate-800 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Commercial Services
            </button>
          </div>
        </div>

        {/* Semantic Services Grid — all 19 articles stay in initial HTML DOM */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const isVisible = activeCategory === 'all' || service.category === activeCategory;
            return (
              <article
                key={service.slug}
                className={`bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex-col justify-between group hover:-translate-y-1 ${
                  isVisible ? 'flex' : 'hidden'
                }`}
              >
                <div className="space-y-4">
                  {/* Header Icon & Category */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors border border-emerald-100 shadow-sm">
                      <Wrench className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                      {service.category}
                    </span>
                  </div>

                  {/* Semantic H3 Service Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    <Link href={`/service/${service.slug}`} className="hover:underline">
                      {service.title}
                    </Link>
                  </h3>

                  {/* Extractable Answer Block: Estimate Policy & Typical Arrival Window */}
                  <dl className="grid grid-cols-2 gap-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-xs">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                        <FileText className="w-3 h-3 text-emerald-600" />
                        <span>Quote Policy</span>
                      </dt>
                      <dd className="font-extrabold text-emerald-800 mt-0.5">Written On-Site Quote</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-blue-700" />
                        <span>Dispatch Window</span>
                      </dt>
                      <dd className="font-bold text-slate-800 mt-0.5">{service.avgResponseTime}</dd>
                    </div>
                  </dl>

                  {/* Solution Summary */}
                  <p className="text-slate-600 text-xs leading-relaxed">
                    <strong className="text-slate-800">How we fix it: </strong>
                    {linkifyPhone(service.shortDescription)}
                  </p>

                  {/* Top Problems Fixed */}
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Problems Fixed Immediately:</p>
                    <ul className="space-y-1.5">
                      {service.commonProblems.slice(0, 2).map((prob, idx) => (
                        <li key={idx} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Transactional Action Buttons */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
                  <Link
                    href={`/service/${service.slug}`}
                    className="flex-1 bg-slate-100 hover:bg-blue-900 hover:text-white text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center flex items-center justify-center gap-1 group/btn"
                  >
                    <span>Book Service &amp; Fix</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
                  </Link>

                  <a
                    href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center shadow-md flex items-center justify-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-white" />
                    <span>Call Now</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Open Now After-Hours Callout */}
        <div className="mt-10 bg-white border border-emerald-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-sm font-black text-slate-900">
              Searching for a Plumber in Atlanta Open Now (Evenings, Nights &amp; Weekends)?
            </p>
            <p className="text-xs text-slate-600">
              Check live 24-hour technician availability across Metro Atlanta for burst pipes, leaking water heaters, overflowing toilets, and urgent drain backups.
            </p>
          </div>
          <Link
            href="/plumber-atlanta-open-now"
            className="shrink-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-colors"
          >
            <span>Plumber Atlanta Open Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
