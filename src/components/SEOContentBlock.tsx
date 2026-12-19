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
            How Atlanta Homes Break &amp; How We Fix Them
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Built for Atlanta Water Pressure, Red Clay &amp; Older Neighborhood Piping
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Plumbing in Metro Atlanta behaves differently than it does in newer flat-land suburbs. Steep elevation changes push neighborhood water pressure past safe limits, while shifting Georgia red clay and mature oak roots put year-round stress on underground lines.
          </p>
        </div>

        {/* 3-Column Practical Plumbing Deep Dive */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1: Drains & Sewer Laterals */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Clearing Tree Roots &amp; Restoring Main Sewers
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              In older neighborhoods like Virginia-Highland, Decatur, and Inman Park, oak and pine roots work into clay and cast-iron sewer joints looking for moisture. Simply punching a hole with a basic cable often leaves roots behind to grow right back.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              After snaking a stoppage, we inspect the line by camera so you can see whether hydro-jetting will scour the pipe clean or if a cracked section needs trenchless lining under your lawn or driveway.
            </p>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-1.5">
              <Link href="/service/drain-cleaning" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Drain Cleaning &amp; Hydro-Jetting →
              </Link>
              <Link href="/service/sewer-repair" className="text-xs font-bold text-blue-900 hover:text-blue-800 flex items-center gap-1">
                Trenchless Sewer Repair Options →
              </Link>
            </div>
          </div>

          {/* Card 2: High Pressure & Hidden Leaks */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              High Water Pressure &amp; Hidden Slab Leaks
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Many Metro Atlanta homes sit on high-pressure mains pushing 85 to 110 PSI. When a pressure reducing valve wears out, you hear banging pipes behind walls and start seeing dripping relief valves, toilet fill leaks, and premature water heater wear.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              If your water bill jumps or a patch of floor feels unusually warm, we test static pressure and isolate under-slab or crawlspace leaks before tearing into finished drywall or tile.
            </p>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-1.5">
              <Link href="/service/leak-detection" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Slab &amp; Hidden Leak Detection →
              </Link>
              <Link href="/service/pipe-repair" className="text-xs font-bold text-blue-900 hover:text-blue-800 flex items-center gap-1">
                Pipe &amp; PRV Valve Repair →
              </Link>
            </div>
          </div>

          {/* Card 3: Water Heaters & Aging Supply Lines */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Repairing vs. Replacing Your Water Heater
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Not every cold shower calls for a brand-new tank. Failed heating elements, thermostats, gas control valves, and pressure relief valves can often be repaired the same day if the steel tank itself is still solid.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              When rust shows around the bottom seam or an older tank starts leaking, we walk you through standard tank and tankless replacement options along with thermal expansion tank requirements under Georgia code.
            </p>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-1.5">
              <Link href="/service/water-heater-repair" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                Water Heater Troubleshooting →
              </Link>
              <Link href="/service/water-heater-installation" className="text-xs font-bold text-blue-900 hover:text-blue-800 flex items-center gap-1">
                Tank &amp; Tankless Replacement →
              </Link>
            </div>
          </div>

        </div>

        {/* High-Priority Service & Estimate Links */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            Targeted Atlanta Repairs &amp; Free Written Quotes:
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <Link href="/service/gas-line-repair" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-blue-900 hover:border-emerald-400 hover:text-emerald-700 transition-colors">
              Gas Leak Repair
            </Link>
            <Link href="/service/toilet-repair" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-blue-900 hover:border-emerald-400 hover:text-emerald-700 transition-colors">
              Toilet Repair &amp; Unclogging
            </Link>
            <Link href="/service/kitchen-plumbing" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-blue-900 hover:border-emerald-400 hover:text-emerald-700 transition-colors">
              Kitchen Plumbing Services
            </Link>
            <Link href="/service/sump-pump-repair" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-blue-900 hover:border-emerald-400 hover:text-emerald-700 transition-colors">
              Emergency Sump Pump Service
            </Link>
            <Link href="/quote" className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors">
              Free Plumbing Quote →
            </Link>
          </div>
        </div>

        {/* Emergency Quick Action Callout */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
              <AlertCircle className="w-4 h-4" />
              <span>Active Leak or Backup?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">
              Talk Straight to an Atlanta Plumbing Dispatcher 24/7
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Not sure whether a problem can wait until morning or needs immediate shutoff help? Call us anytime—we will give you practical advice over the phone and get a licensed plumber headed your way.
            </p>
          </div>

          <a
            href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-8 rounded-2xl shadow-lg flex items-center gap-3 text-base sm:text-lg shrink-0 transition-transform active:scale-95"
          >
            <Phone className="w-5 h-5 text-white" />
            <span>Call {BUSINESS_INFO.phone}</span>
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
            {NEIGHBORHOODS_DATA.map((nh) => (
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
