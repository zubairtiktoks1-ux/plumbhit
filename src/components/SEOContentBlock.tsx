import React from 'react';
import { Link } from 'wouter';
import { ShieldCheck, Phone, CheckCircle2, Wrench, Clock, MapPin, AlertCircle, Droplet, Flame, Zap } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';

export const SEOContentBlock: React.FC = () => {
  return (
    <section className="bg-white py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Informational Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
            24/7 Atlanta Plumbing Authority • Licensed & Insured
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            24-Hour Emergency Plumbing, Hydro-Jetting & CIPP Trenchless Sewer Repair in Atlanta GA
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From midnight pipe bursts and stubborn main line sewer clogs to water heater failures and slab leak detection, Atlanta Plumbing Services delivers rapid 25–35 minute emergency dispatch and same-day master plumbing repairs across Metro Atlanta.
          </p>
        </div>

        {/* 3-Column Topic Deep Dive */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Local Infrastructure & Red Clay Challenges */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Hydro-Jetting & Trenchless CIPP Sewer Lining
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Metro Atlanta's heavy red clay soils and mature tree canopies cause severe root intrusion, bellied pipes, and cracking in older cast iron and clay sewer lines. 
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Our 4,000 PSI hydro-jetting clears 100% of roots, grease, and scale. For cracked or deteriorating pipes, our Cured-in-Place Pipe (CIPP) epoxy lining restores sewer pipes without destroying your lawn, driveway, or historic hardwood floors.
            </p>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-1.5">
              <Link href="/service/drain-cleaning" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Hydro-Jetting & Sewer Camera Inspection →
              </Link>
              <Link href="/service/sewer-repair" className="text-xs font-bold text-blue-900 hover:text-blue-800 flex items-center gap-1">
                Trenchless CIPP Pipe Lining Guide →
              </Link>
            </div>
          </div>

          {/* Card 2: 24/7 Emergency Dispatch */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              24-Hour Emergency Plumber Near Me in Atlanta
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Plumbing catastrophes strike without warning. A ruptured water heater, burst freeze pipe, or raw sewage backing up into your basement requires immediate master plumber intervention to prevent structural rot and mold.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We station fully equipped mobile plumbing vans throughout Midtown, Buckhead, Decatur, Sandy Springs, Johns Creek, Dunwoody, and Downtown Atlanta for guaranteed 25–35 minute on-site emergency arrival.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <a href={`tel:${BUSINESS_INFO.formattedPhone}`} className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Call 24/7 Emergency Dispatch (877) 549-0728 →
              </a>
            </div>
          </div>

          {/* Card 3: Upfront Flat-Rate Guarantees */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Free Estimates & Upfront Flat-Rate Pricing
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              No hidden travel fees, no surprise overtime charges, and no guesswork. Before our certified Georgia master plumbers begin any repair or installation, we perform a thorough diagnosis and provide a guaranteed, itemized flat-rate quote.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              All plumbing repairs adhere strictly to the 2024 Georgia State Minimum Standard Plumbing Code (IPC) under License #MP209418, carry $2,000,000 liability coverage, and include an itemized written workmanship warranty.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <Link href="/quote" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Get a Free Online Plumbing Quote →
              </Link>
            </div>
          </div>

        </div>

        {/* Emergency Quick Action Callout */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
              <AlertCircle className="w-4 h-4" />
              <span>24/7 Atlanta Emergency Plumbing Dispatch</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">
              Burst Pipe, Sewer Backup or Water Heater Emergency?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Shut off your main water valve and call Atlanta Plumbing Services immediately. Our licensed master plumbers arrive in fully stocked mobile vans within 25–35 minutes across Fulton, DeKalb, Cobb &amp; Gwinnett counties.
            </p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.formattedPhone}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-8 rounded-2xl shadow-lg flex items-center gap-3 text-base sm:text-lg shrink-0 transition-transform active:scale-95"
          >
            <Phone className="w-5 h-5 text-white animate-pulse" />
            <span>Call 24/7: {BUSINESS_INFO.phone}</span>
          </a>
        </div>

        {/* Comprehensive Service Matrix Links (SEO Internal Links) */}
        <div className="space-y-6 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>Explore All Atlanta Plumbing Service Zones</span>
            </h3>
            <Link href="/service-area" className="text-xs font-bold text-emerald-700 hover:underline">
              View All Locations →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {NEIGHBORHOODS_DATA.slice(0, 15).map((nh) => (
              <Link
                key={nh.slug}
                href={`/locations/${nh.slug}`}
                className="bg-slate-100 hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200/80 rounded-xl p-3 text-xs font-semibold text-slate-800 hover:text-emerald-900 transition-colors flex items-center justify-between"
              >
                <span className="truncate">{nh.name}</span>
                <span className="text-[10px] text-slate-500 font-normal ml-1">{nh.zipCodes[0]}</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
