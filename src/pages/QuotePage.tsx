import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';
import { FAQAccordion } from '../components/FAQAccordion';
import { QUOTE_FAQS } from '../data/quoteFaqs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, Award, ArrowRight, FileText, MapPin } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { STATIC_ROUTE_SEO } from '../utils/routeSeo';

export const QuotePage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata(STATIC_ROUTE_SEO.quote());
  }, []);

  return (
    <main className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Free Online Quote Request • No Obligation • Written On-Site Estimates
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Request a Free Atlanta Plumbing Quote &amp; Written Estimate
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Need a leak repaired, a water heater replaced, or a clogged main line cleared? Submit a free, no-obligation quote request below for same-day local dispatch across Fulton, DeKalb, Cobb &amp; Gwinnett counties—or call our 24/7 dispatch line right now. Your master plumber provides an itemized written on-site estimate before work begins.
          </p>

          <div className="pt-2">
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-6 py-3 rounded-xl text-sm shadow-lg transition-transform active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>Or Call 24/7 Atlanta Dispatch: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Content Grid: Form + Side Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3.5 text-xs sm:text-sm text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="leading-relaxed">
                <strong>Free written quote before work begins:</strong> share your issue below for same-day Metro Atlanta scheduling (25–35 min emergency dispatch).
              </p>
              <a
                href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                className="text-emerald-800 hover:text-emerald-700 font-black underline whitespace-nowrap shrink-0"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
            <FreeQuoteWidget
              title="Atlanta Plumbing Quote Request"
              subtitle="Get connected with licensed plumbers in Metro Atlanta for fast same-day service and clear written on-site estimates."
            />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
              <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
                Why Request a Quote With Us?
              </h2>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 h-fit">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Fast Local Dispatch</p>
                    <p className="text-slate-500 mt-0.5">Licensed plumbers reach most Metro Atlanta homes in 25–35 minutes.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 h-fit">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Written On-Site Estimates</p>
                    <p className="text-slate-500 mt-0.5">Clear, itemized scope and written estimate presented for your approval before work starts.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 h-fit">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Licensed & Insured Plumbers</p>
                    <p className="text-slate-500 mt-0.5">Georgia state-certified master plumbers with full commercial liability coverage for complete peace of mind.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-900 text-white rounded-3xl p-6 space-y-3">
              <h2 className="font-bold text-sm text-emerald-300">Need Immediate Emergency Service?</h2>
              <p className="text-xs text-emerald-100 leading-relaxed">
                For active pipe bursts, major sewer backups, or gas leaks, call our emergency hotline immediately rather than waiting for an online response.
              </p>
              <a
                href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-3 px-4 rounded-xl text-xs text-center block transition-colors"
              >
                Call Dispatch: {BUSINESS_INFO.phone}
              </a>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Explore Atlanta Plumbing Services
              </h2>
              <div className="grid grid-cols-1 gap-2 text-xs font-semibold">
                {[
                  { label: 'Plumber Atlanta Open Now (After-Hours)', href: '/plumber-atlanta-open-now' },
                  { label: '24/7 Emergency Plumbing Services', href: '/service/emergency-plumbing' },
                  { label: 'Water Heater Repair & Replacement', href: '/service/water-heater-repair' },
                  { label: 'Drain Cleaning & Hydro-Jetting', href: '/service/drain-cleaning' },
                  { label: 'Acoustic & Slab Leak Detection', href: '/service/leak-detection' },
                  { label: 'Gas Leak & Gas Line Repair', href: '/service/gas-line-repair' },
                  { label: 'Kitchen Plumbing Services', href: '/service/kitchen-plumbing' },
                  { label: 'Toilet Repair & Unclogging', href: '/service/toilet-repair' },
                  { label: 'Emergency Sump Pump Service', href: '/service/sump-pump-repair' },
                  { label: '30-Second Plumbing Troubleshooter', href: '/diagnostics' }
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200/80 hover:border-emerald-200 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* How No-Obligation Quotes & Written On-Site Estimates Work */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Transparent Estimate Policy</span>
            </span>
            <h2 className="text-2xl font-black text-slate-900">
              How Our No-Obligation Quotes &amp; Written On-Site Estimates Work
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
              Homeowners comparing plumbers with free quotes in Atlanta deserve clear expectations before anyone steps inside. Here is how phone estimates, on-site scopes, and specialized diagnostics are handled:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2">
              <p className="font-black text-slate-900 text-sm">1. Free Quote &amp; Project Guidance</p>
              <p className="text-slate-600 leading-relaxed">
                Online quote requests and phone consultations are always free and no-obligation. Share your water heater model, fixture issue, or repipe scope and our Atlanta coordinator walks through typical requirements upfront.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2">
              <p className="font-black text-slate-900 text-sm">2. Itemized Written On-Site Scope</p>
              <p className="text-slate-600 leading-relaxed">
                Before work starts, your Georgia State-Licensed Master Plumber inspects access, shutoff valves, and 2024 IPC code requirements, then presents an itemized written estimate for your approval.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2">
              <p className="font-black text-slate-900 text-sm">3. Specialized Diagnostics Disclosed First</p>
              <p className="text-slate-600 leading-relaxed">
                If your problem requires electronic slab leak pinpointing or a 512Hz HD sewer camera inspection to verify underground line depth and condition, any diagnostic terms are disclosed clearly before testing starts.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-slate-600">
              Want a line-by-line checklist before choosing a contractor? Read our{' '}
              <Link href="/blog/how-to-compare-free-plumbing-quotes-atlanta-written-estimates" className="text-blue-900 font-bold underline hover:text-emerald-700">
                2026 Atlanta Free Plumbing Quote Comparison Checklist →
              </Link>
            </p>
          </div>
        </section>

        {/* 2026 Metro Atlanta Plumbing Scope & Estimate Reference Guide */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-widest">
                Scope &amp; Turnaround Overview
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                2026 Metro Atlanta Plumbing Scope &amp; Estimate Reference Guide
              </h2>
            </div>
            <Link
              href="/blog/how-much-does-a-plumber-cost-in-atlanta"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Read Full Atlanta Plumber Cost Breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Plumbing Service</th>
                  <th className="py-3 px-3">Key On-Site Quote Drivers</th>
                  <th className="py-3 px-3">Typical Turnaround</th>
                  <th className="py-3 px-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Emergency Pipe Burst &amp; Main Shutoff</td>
                  <td className="py-3.5 px-3">Wall/crawlspace access, pipe diameter, PRV or 1/4-turn ball valve upgrade</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">1 – 3 hours</td>
                  <td className="py-3.5 px-3"><Link href="/service/emergency-plumbing" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Drain Clearing &amp; 4,000 PSI Hydro-Jetting</td>
                  <td className="py-3.5 px-3">Branch line vs. main sewer, cleanout availability, root or grease severity</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">1 – 2 hours</td>
                  <td className="py-3.5 px-3"><Link href="/service/drain-cleaning" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Tank &amp; Tankless Water Heater Install</td>
                  <td className="py-3.5 px-3">40–75 gal vs. 199k BTU tankless, 3/4&quot; gas sizing, IPC 607.3 expansion tank &amp; permit</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">2 – 6 hours</td>
                  <td className="py-3.5 px-3"><Link href="/service/tankless-water-heater-installation" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Acoustic &amp; Thermal Slab Leak Detection</td>
                  <td className="py-3.5 px-3">Slab thickness, hot vs. cold isolation, overhead PEX-a bypass vs. spot opening</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">1 – 4 hours</td>
                  <td className="py-3.5 px-3"><Link href="/service/leak-detection" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Trenchless CIPP Sewer Line Repair</td>
                  <td className="py-3.5 px-3">Linear footage, depth, HD camera alignment, cleanout access &amp; city permit</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">1 – 2 days</td>
                  <td className="py-3.5 px-3"><Link href="/service/sewer-repair" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-3 font-bold text-slate-900">Gas Leak Repair &amp; IFGC Pressure Testing</td>
                  <td className="py-3.5 px-3">Manometer decay test, black-iron/CSST fittings, county mechanical inspection</td>
                  <td className="py-3.5 px-3 font-semibold text-emerald-700">2 – 4 hours</td>
                  <td className="py-3.5 px-3"><Link href="/service/gas-line-repair" className="text-blue-900 font-bold hover:underline">View Service →</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Metro Atlanta Free Estimate Dispatch Zones */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Metro Atlanta Local Coverage</span>
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                Same-Day Estimate Dispatch Zones Across Atlanta &amp; Suburbs
              </h2>
            </div>
            <Link href="/service-area" className="text-xs font-bold text-blue-900 hover:underline shrink-0">
              View All 33 Service Areas →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-xs font-bold">
            {[
              { name: 'Marietta', slug: 'marietta' },
              { name: 'Sandy Springs', slug: 'sandy-springs' },
              { name: 'Alpharetta', slug: 'alpharetta' },
              { name: 'Roswell', slug: 'roswell' },
              { name: 'Smyrna', slug: 'smyrna' },
              { name: 'Johns Creek', slug: 'johns-creek' },
              { name: 'Decatur', slug: 'decatur' },
              { name: 'Avondale Estates', slug: 'avondale-estates' },
              { name: 'Buckhead', slug: 'buckhead' },
              { name: 'Midtown Atlanta', slug: 'midtown-atlanta' }
            ].map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 text-slate-800 hover:text-emerald-800 flex items-center justify-between transition-colors"
              >
                <span className="truncate">{hub.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Local 2026 Cost & Georgia Code Guides */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest">
              2026 Cost &amp; Georgia Code Reference Guides
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Compare Water Heater &amp; Repair Cost Guides Before Booking
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-semibold">
            {[
              { label: 'How to Compare Free Plumbing Quotes in Atlanta (2026)', href: '/blog/how-to-compare-free-plumbing-quotes-atlanta-written-estimates' },
              { label: 'Kitchen Plumbing Services & Repair Guide (Atlanta 2026)', href: '/blog/kitchen-plumbing-services-repair-cost-guide-atlanta' },
              { label: 'Atlanta Plumbing Service Agreements & Inspection Guide', href: '/blog/annual-plumbing-service-agreement-inspection-atlanta' },
              { label: 'Average Water Heater Cost in Sandy Springs GA', href: '/blog/water-heater-replacement-costs-sandy-springs-ga' },
              { label: 'Average Water Heater Cost in Marietta GA', href: '/blog/water-heater-replacement-costs-marietta-ga' },
              { label: 'Average Water Heater Cost in Roswell GA', href: '/blog/water-heater-replacement-costs-roswell-ga' },
              { label: 'Average Water Heater Cost in Alpharetta GA', href: '/blog/water-heater-replacement-costs-alpharetta-ga' },
              { label: '2026 Tankless vs. Tank Water Heater Costs Atlanta', href: '/blog/tankless-vs-tank-water-heater-2026-cost-comparison-atlanta' },
              { label: 'Georgia Expansion Tank Code Guide (IPC 607.3)', href: '/blog/water-heater-expansion-tank-guide' }
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="px-4 py-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 text-slate-800 hover:text-emerald-800 flex items-center justify-between gap-2 transition-colors"
              >
                <span>{guide.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Quote & Estimate FAQs */}
        <FAQAccordion faqs={QUOTE_FAQS} title="Atlanta Plumbing Quote & Estimate FAQs" />
      </div>
    </main>
  );
};
