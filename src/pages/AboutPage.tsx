import React, { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ShieldCheck, Award, Users, Wrench, CheckCircle2, Phone, MapPin } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'About Atlanta Plumbing | Local Atlanta GA Plumber Referral Network',
      description: 'Learn about Atlanta Plumbing - Metro Atlanta\'s trusted local plumbing referral network. Independent licensed plumbers, upfront flat rates, 24/7 emergency dispatch. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/about',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  return (
    <main className="py-16 bg-slate-50 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            About Atlanta Plumbing
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Atlanta's Premier Plumbing Contractor
          </h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl mx-auto">
            Founded with a commitment to radical transparency, upfront flat-rate pricing, and superior workmanship across Fulton, DeKalb, and Cobb counties.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-emerald-400">
            <span className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">Georgia Certified Plumbers</span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">$2,000,000 Liability Insurance</span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">24/7 Emergency Dispatch</span>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="space-y-4">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase">
              Our Local Story
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Built on Honest Flat-Rate Plumbing for Atlanta Homeowners
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              For over two decades, Atlanta homeowners faced a common problem: hidden hourly fees, late emergency arrivals, and subpar fixes that failed months later. Atlanta Plumbing was established at 701 John Wesley Dobbs Ave NE to set a new standard.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We operate a mobile fleet of fully equipped trucks stationed across Buckhead, Midtown, Decatur, Sandy Springs, and Old Fourth Ward. Every plumber on our team is a certified Georgia Plumber.
            </p>

            <ul className="space-y-2 text-xs font-semibold text-slate-800 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Upfront Written Flat-Rate Price Quotes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>No Overtime Fees for Nights, Weekends, or Holidays</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Fully Background-Checked & Uniformed Technicians</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
            <h3 className="text-xl font-black text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Our Atlanta Standards</span>
            </h3>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">25 Min</span>
                <span className="text-xs text-slate-400 font-medium">Avg Response</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">100%</span>
                <span className="text-xs text-slate-400 font-medium">Flat-Rate Guarantee</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">24 / 7</span>
                <span className="text-xs text-slate-400 font-medium">Emergency Dispatch</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">#MP209418</span>
                <span className="text-xs text-slate-400 font-medium">GA Master License</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
