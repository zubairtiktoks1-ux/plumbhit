import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';
import { FAQAccordion } from '../components/FAQAccordion';
import { QUOTE_FAQS } from '../data/quoteFaqs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, Award, ArrowRight } from 'lucide-react';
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
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-6 py-3 rounded-xl text-sm shadow-lg transition-transform active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>Or Call 24/7 Atlanta Dispatch: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Content Grid: Form + Side Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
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
                href={`tel:${BUSINESS_INFO.formattedPhone}`}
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

        {/* Quote & Estimate FAQs */}
        <FAQAccordion faqs={QUOTE_FAQS} title="Atlanta Plumbing Quote & Estimate FAQs" />
      </div>
    </main>
  );
};
