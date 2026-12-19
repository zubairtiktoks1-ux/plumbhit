import React from 'react';
import { Link } from 'wouter';
import { Phone, ShieldCheck, Clock, CheckCircle2, Flame, Droplet, Zap, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const Hero: React.FC = () => {
  return (
    <section className="bg-white">
      {/* Upper Main Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Content Pane */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Dispatch Kicker */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold mb-6 w-max border border-emerald-200">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Open Now 24/7/365 • 25–35 Min Metro Atlanta Dispatch</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 leading-[1.05] tracking-tight mb-6">
              24-Hour Emergency Plumber <br />
              <span className="text-blue-900">in Atlanta, GA — Open Now.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mb-8 leading-relaxed">
              When a pipe bursts, a sewer backs up, or your water heater quits—day, night, or weekends—you need a licensed plumber in Atlanta open now. We dispatch experienced local technicians across Metro Atlanta with stocked trucks and clear written estimates before work begins.
            </p>

            {/* Trust Metrics Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">Typical Arrival</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  25–35 Mins
                </p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">Hours</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  Open 24/7
                </p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">Estimates</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  Written First
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <a
                href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-7 rounded-xl shadow-lg shadow-emerald-600/20 text-center transition-all flex items-center justify-center gap-2 text-lg whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-white" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>

              <Link
                href="/quote"
                className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl text-center transition-all flex items-center justify-center gap-2 text-base shadow-md whitespace-nowrap"
              >
                <Wrench className="w-5 h-5 text-emerald-400" />
                <span>Free Plumbing Quote</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-xs font-semibold">
              <Link href="/diagnostics" className="text-blue-900 hover:text-emerald-700 underline underline-offset-4 flex items-center gap-1">
                <span>Check What Is Wrong in 30 Seconds →</span>
              </Link>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <Link href="/plumber-atlanta-open-now" className="text-emerald-800 hover:text-emerald-600 underline underline-offset-4">
                Plumber Atlanta Open Now
              </Link>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <Link href="/service/gas-line-repair" className="text-slate-700 hover:text-blue-900 underline underline-offset-4">
                Gas Leak Repair
              </Link>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <Link href="/services" className="text-slate-600 hover:text-blue-900">
                View All 19 Services
              </Link>
            </div>

            <p className="text-[11px] text-slate-400 font-normal leading-normal">
              * {BUSINESS_INFO.name} • {BUSINESS_INFO.licensingStatus} • {BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.locality}, {BUSINESS_INFO.address.region} {BUSINESS_INFO.address.postalCode}. Local dispatch serving Fulton, DeKalb, Cobb &amp; Gwinnett counties. <Link href="/terms" className="underline hover:text-slate-600">Terms</Link> &amp; <Link href="/privacy" className="underline hover:text-slate-600">Privacy Policy</Link>.
            </p>
          </div>

          {/* Right Dark Call Dispatch Pane */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 p-8 sm:p-10 text-white flex flex-col justify-center relative rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Atlanta Dispatch Desk</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                    24/7 Help
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-2">Need a Plumber Right Now?</h2>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Call our dispatch desk day or night. If water is actively leaking, we will walk you through shutting off your main valve while we send the closest truck out.
                  </p>
                </div>

                <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Live answer day, night, and weekends</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Clear written estimate before repair starts</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Workmanship warranty noted on every work order</span>
                  </div>
                </div>

                <a
                  href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold py-4 rounded-xl shadow-xl shadow-emerald-500/20 text-base transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 text-slate-900" />
                  <span>Call Dispatch: ({BUSINESS_INFO.formattedPhone.slice(0,3)}) {BUSINESS_INFO.formattedPhone.slice(3,6)}-{BUSINESS_INFO.formattedPhone.slice(6)}</span>
                </a>

                {/* Quick Neighborhood Tags */}
                <div className="pt-2 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-2">
                    Select Your Local Dispatch Hub:
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {[
                      { name: 'Buckhead', slug: 'buckhead' },
                      { name: 'Midtown', slug: 'midtown-atlanta' },
                      { name: 'Decatur', slug: 'decatur' },
                      { name: 'Sandy Springs', slug: 'sandy-springs' },
                      { name: 'Alpharetta', slug: 'alpharetta' },
                      { name: 'Downtown', slug: 'downtown-atlanta' }
                    ].map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-2.5 py-1 rounded-md transition-colors"
                      >
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Problem-to-Solution Strip */}
      <div className="bg-slate-100 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        <Link
          href="/service/emergency-plumbing"
          className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors block"
        >
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-900 mb-3 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700">Stop Burst Pipes &amp; Flooding</h3>
          <p className="text-xs text-slate-600 leading-tight mt-1">24/7 emergency shutoff, pipe repair &amp; flood containment in 25–35 mins →</p>
        </Link>

        <Link
          href="/service/water-heater-repair"
          className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors block"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3 group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700">Restore Hot Water Today</h3>
          <p className="text-xs text-slate-600 leading-tight mt-1">Same-day gas, electric &amp; tankless water heater repair and replacement →</p>
        </Link>

        <Link
          href="/service/drain-cleaning"
          className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors block"
        >
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-900 mb-3 group-hover:scale-105 transition-transform">
            <Droplet className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700">Clear Tough Drain Clogs</h3>
          <p className="text-xs text-slate-600 leading-tight mt-1">4,000 PSI hydro-jetting &amp; HD camera diagnostics for sinks and mains →</p>
        </Link>

        <Link
          href="/service/sewer-repair"
          className="p-6 border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors block"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700">Fix Sewer &amp; Slab Leaks No-Dig</h3>
          <p className="text-xs text-slate-600 leading-tight mt-1">Trenchless CIPP sewer restoration &amp; non-invasive acoustic leak isolation →</p>
        </Link>
      </div>
    </section>
  );
};
