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
            Nationwide Plumbing Authority & 24/7 Dispatch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted Emergency Plumbing Solutions Across All 50 States
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We provide prompt, state-certified plumbing repairs, installations, and drain clearing for homeowners and commercial facilities nationwide, with dedicated local response teams stationed across major metropolitan hubs.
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
              Atlanta Plumbing & Soil Challenges
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Metro Atlanta's heavy red clay soil expands and contracts significantly during seasonal moisture shifts. This ground movement puts tremendous pressure on subterranean cast iron and terra cotta sewer lines, causing offset joints, root intrusion, and sudden line ruptures.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Our technicians utilize high-definition fiber-optic sewer camera inspections and trenchless pipe lining to repair damaged lines without tearing up your landscaping or driveway.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <Link href="/service/sewer-line-replacement" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Learn About Sewer Line Replacement →
              </Link>
            </div>
          </div>

          {/* Card 2: 24/7 Emergency Dispatch */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Rapid 24/7 Emergency Response
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Plumbing emergencies don't wait for business hours. A midnight pipe burst or toilet backup can cause thousands of dollars in water damage within minutes. We maintain nationwide mobile rapid-response networks ready to dispatch in minutes.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Whether you are located in Atlanta, Chicago, Houston, Phoenix, or anywhere across the country, our 24/7 national dispatch team connects you immediately with a certified local technician equipped to isolate leaks and perform fast repairs.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <a href={`tel:${BUSINESS_INFO.formattedPhone}`} className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Call Emergency Dispatch Now →
              </a>
            </div>
          </div>

          {/* Card 3: Upfront Flat-Rate Guarantees */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Upfront Pricing & Standards
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We eliminate guesswork with guaranteed upfront flat-rate pricing. Before any repair or installation begins, our technicians evaluate your plumbing system and provide a complete, clear quote with no surprise fees.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              All work is executed to exact International Plumbing Code (IPC) and Uniform Plumbing Code (UPC) standards, using high-grade brass fittings, corrosion-resistant PEX piping, and commercial-grade replacement components.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <Link href="/about" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Our Workmanship Guarantee →
              </Link>
            </div>
          </div>

        </div>

        {/* Emergency Quick Action Callout */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
              <AlertCircle className="w-4 h-4" />
              <span>Immediate 24/7 Plumbing Assistance</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">
              Experiencing a Burst Pipe or Main Line Backup?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Shut off your main water control valve immediately and call our 24/7 national dispatch line. Our technicians arrive with fully equipped service trucks to protect your property.
            </p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.formattedPhone}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-8 rounded-2xl shadow-lg flex items-center gap-3 text-base sm:text-lg shrink-0 transition-transform active:scale-95"
          >
            <Phone className="w-5 h-5 text-white animate-pulse" />
            <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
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
