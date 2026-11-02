import React, { useEffect } from 'react';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Phone, ShieldCheck, Clock, Award, CheckCircle } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateBreadcrumbSchema, generateWebPageSchema } from '../utils/schemaGenerator';

export const QuotePage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Get a Free Plumbing Quote in Atlanta GA | Fast Quotes',
      description: 'Request a fast, 100% free upfront quote from licensed plumbers in Atlanta GA. Emergency repairs, drains, water heaters & sewers. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/quote',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Free Atlanta Plumbing Estimate & Upfront Flat-Rate Quote',
      schemas: [
        generateWebPageSchema('Request a Free Atlanta Plumbing Estimate & Flat-Rate Quote', 'Request a fast, 100% free plumbing quote from licensed local plumbers in Atlanta GA. Emergency repairs, drain cleaning, water heaters & sewer services.', 'https://atlantaplumbings.com/quote'),
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Get a Free Estimate', url: 'https://atlantaplumbings.com/quote' }
        ])
      ]
    });
  }, []);

  return (
    <main className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Metro Atlanta Coverage • 100% Free • No Hidden Fees
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Request Your Free Atlanta Plumbing Estimate
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Need plumbing repairs, water heater replacement, or drain clearing? Complete the quick form below for local dispatch across Fulton, DeKalb, Cobb &amp; Gwinnett counties, or call our 24/7 emergency dispatch desk directly.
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
              title="Instant Atlanta Plumbing Quote Request"
              subtitle="Get connected with top-rated licensed plumbers in Metro Atlanta for fast same-day service and guaranteed upfront pricing."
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
                    <p className="font-bold text-slate-900 text-sm">Rapid Response Time</p>
                    <p className="text-slate-500 mt-0.5">Certified technicians dispatched in 25-35 minutes across Metro Atlanta.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 h-fit">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Upfront Flat-Rate Pricing</p>
                    <p className="text-slate-500 mt-0.5">No surprise hourly rates or hidden fees. Transparent fixed pricing before work starts.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 h-fit">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Licensed & Insured Plumbers</p>
                    <p className="text-slate-500 mt-0.5">State-certified master plumbers with $2M liability coverage for complete peace of mind.</p>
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
          </div>
        </div>
      </div>
    </main>
  );
};
