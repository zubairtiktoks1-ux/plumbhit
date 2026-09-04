import React, { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, Zap, CheckCircle } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateBreadcrumbSchema, generateWebPageSchema } from '../utils/schemaGenerator';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';

interface Props {}

export const ContactPage: React.FC<Props> = () => {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    updateSEOMetadata({
      title: 'Contact Atlanta Plumbing | 24/7 Plumber Phone (877) 549-0728',
      description: 'Contact Atlanta Plumbing in Atlanta GA. Headquarters at 701 John Wesley Dobbs Ave NE Unit W, Atlanta GA 30312. 24/7 Emergency Line: (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/contact',
      schemas: [
        generateWebPageSchema('Contact Atlanta Plumbing Headquarters & 24/7 Dispatch Desk', 'Contact Atlanta Plumbing in Atlanta GA. Headquarters at 701 John Wesley Dobbs Ave NE Unit W, Atlanta GA 30312. 24/7 Emergency Line: (877) 549-0728.', 'https://atlantaplumbings.com/contact'),
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Contact & 24/7 Dispatch', url: 'https://atlantaplumbings.com/contact' }
        ])
      ]
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            24/7 Contact & Dispatch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Contact Atlanta Plumbing &amp; 24/7 Dispatch Desk
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Need emergency service or scheduling a routine installation? Reach out to our 24/7 local Atlanta dispatch desk.
          </p>
        </div>

        {/* Contact Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Col 1: Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                Company Details
              </h2>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Physical Address</h3>
                    <p className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.address.fullAddress}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address.fullAddress)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs mt-1 hover:underline"
                    >
                      <span>Open Directions in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">24/7 Emergency Line</h3>
                    <a href={`tel:${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 font-black text-base hover:underline">
                      {BUSINESS_INFO.phone}
                    </a>
                    <p className="text-slate-500 text-xs mt-0.5">Always open • 365 Days a Year</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Email Address</h3>
                    <p className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">State Certification & Insurance</h3>
                    <p className="text-slate-600 text-xs mt-0.5">Certified Plumbers</p>
                    <p className="text-slate-500 text-xs">$2,000,000 Active General Liability</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-3">
              <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Atlanta Service Radius
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Stationed near Old Fourth Ward & Downtown Atlanta. Servicing all zip codes in Fulton, DeKalb, and Cobb counties.
              </p>
            </div>
          </div>

          {/* Col 2: Free LeadSmart Quote Widget Form */}
          <div className="lg:col-span-7">
            <FreeQuoteWidget
              title="Request a Free Plumbing Quote"
              subtitle="Get connected with licensed Atlanta plumbers for fast response and transparent estimates."
            />
          </div>
        </div>
      </div>
    </main>
  );
};
