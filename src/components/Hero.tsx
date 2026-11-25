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
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-bold mb-6 w-max border border-emerald-100">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available 24/7 in Metro Atlanta • 25–35 Min Emergency Dispatch</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 leading-[1.05] tracking-tight mb-6">
              24/7 Emergency Plumber <br />
              <span className="text-blue-900">in Atlanta, GA.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mb-8 leading-relaxed">
              Fast, licensed, and trusted 24-hour emergency plumbing and same-day repairs across Fulton, DeKalb, Cobb & Gwinnett counties. Free upfront estimates, zero overtime surcharges, and guaranteed master plumber workmanship.
            </p>

            {/* Trust Metrics Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Response</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  25-35m
                </p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Availability</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  24 / 7 / 365
                </p>
              </div>
              <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estimates</p>
                <p className="text-lg sm:text-xl font-bold text-slate-800 underline decoration-emerald-500 decoration-2 underline-offset-4">
                  Upfront Free
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <a
                href={`tel:${BUSINESS_INFO.formattedPhone}`}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-7 rounded-xl shadow-lg shadow-emerald-600/20 text-center transition-all flex items-center justify-center gap-2 text-lg"
              >
                <Phone className="w-5 h-5 text-white animate-pulse" />
                <span>Call 24/7: {BUSINESS_INFO.phone}</span>
              </a>

              <Link
                href="/quote"
                className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl text-center transition-all flex items-center justify-center gap-2 text-base shadow-md"
              >
                <Wrench className="w-5 h-5 text-emerald-400" />
                <span>Get Free Flat-Rate Quote</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-xs font-semibold">
              <Link href="/diagnostics" className="text-blue-900 hover:text-emerald-700 underline underline-offset-4 flex items-center gap-1">
                <span>Run 30-Sec Plumbing Cost &amp; Symptom Diagnostic →</span>
              </Link>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <Link href="/services" className="text-slate-600 hover:text-blue-900">
                Browse 19 Services &amp; 2026 Rates
              </Link>
            </div>

            <p className="text-[11px] text-slate-400 font-normal leading-normal">
              * {BUSINESS_INFO.name} • Georgia Master Plumber License #MP209418 • {BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.locality}, {BUSINESS_INFO.address.region} {BUSINESS_INFO.address.postalCode}. Local Atlanta dispatch network serving Fulton, DeKalb, Cobb &amp; Gwinnett with written workmanship warranties. <Link href="/terms" className="underline hover:text-slate-600">Terms</Link> &amp; <Link href="/privacy" className="underline hover:text-slate-600">Privacy Policy</Link>.
            </p>
          </div>

          {/* Right Dark Call Dispatch Pane */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 p-8 sm:p-10 text-white flex flex-col justify-center relative rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">24/7 Atlanta Emergency Line</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                    Plumbers On Call
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-2">Need an Emergency Plumber in Atlanta?</h2>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Direct local dispatch for burst pipes, sewer backups, leaking water heaters, and clogged drains. Master plumbers on-site in 25–35 minutes with free upfront quotes.
                  </p>
                </div>

                <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Direct phone line with zero hold time</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Average arrival in 25-35 minutes</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Serving Fulton, DeKalb, Cobb &amp; Gwinnett Counties</span>
                  </div>
                </div>

                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold py-4 rounded-xl shadow-xl shadow-emerald-500/20 text-base transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 text-slate-900" />
                  <span>Call ({BUSINESS_INFO.formattedPhone.slice(0,3)}) {BUSINESS_INFO.formattedPhone.slice(3,6)}-{BUSINESS_INFO.formattedPhone.slice(6)}</span>
                </a>

                {/* Quick Neighborhood Tags */}
                <div className="pt-2 text-center">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-2">
                    Active Atlanta Dispatch Zones:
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
                        className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-md transition-colors"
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

      {/* Bottom Grid Services Section */}
      <div className="bg-slate-100 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        <div className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-900 mb-3 group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">24/7 Emergency Plumber</h3>
          <p className="text-xs text-slate-500 leading-tight mt-1">Rapid 30-min dispatch for burst pipes, backups & leaks.</p>
        </div>

        <div className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3 group-hover:scale-110 transition-transform">
            <Flame className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">Water Heater Repair</h3>
          <p className="text-xs text-slate-500 leading-tight mt-1">Tankless & traditional water heater installs & repair.</p>
        </div>

        <div className="p-6 border-r border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-900 mb-3 group-hover:scale-110 transition-transform">
            <Droplet className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">Drain Hydro-Jetting</h3>
          <p className="text-xs text-slate-500 leading-tight mt-1">Camera inspection & high-pressure drain clearing.</p>
        </div>

        <div className="p-6 border-b sm:border-b-0 border-slate-200 group hover:bg-white transition-colors">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">Sewer & Leak Repair</h3>
          <p className="text-xs text-slate-500 leading-tight mt-1">Trenchless sewer line replacement & slab leak detection.</p>
        </div>
      </div>
    </section>
  );
};
