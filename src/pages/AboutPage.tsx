import React, { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ShieldCheck, Award, Users, Wrench, CheckCircle2, Phone, MapPin, FileText, Check, Sparkles, Building2, BookOpen } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { STATIC_ROUTE_SEO } from '../utils/routeSeo';
import { Link } from 'wouter';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata(STATIC_ROUTE_SEO.about());
  }, []);

  return (
    <main className="py-16 bg-slate-50 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero */}
        <div className="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl space-y-6 text-center max-w-4xl mx-auto border border-slate-800">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Georgia State-Licensed Master Plumbers
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Atlanta's Premier Licensed Master Plumbing Contractor
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Founded with a commitment to clear written estimates, 2024 International Plumbing Code standards, and 24/7 emergency service across Fulton, DeKalb, Cobb, and Gwinnett counties.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-emerald-400">
            <span className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">GA Master Class II Certified</span>
            <span className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">Full Commercial Liability Insurance</span>
            <span className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">24/7 Rapid Emergency Fleet</span>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="space-y-4">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase">
              Our Local Story
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Built on Straightforward Plumbing Work for Atlanta Homeowners
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Too many Atlanta homeowners deal with the same frustration when a pipe leaks or a drain backs up: missed arrival windows, vague quotes, and patch jobs that fail a few months later. Atlanta Plumbing Services operates out of {BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.locality}, {BUSINESS_INFO.address.region} {BUSINESS_INFO.address.postalCode} to give homeowners clear answers and repairs built to pass code.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We operate an Atlanta-based dispatch network uniting in-house technicians and vetted Georgia-licensed partner master plumbers stationed across Buckhead, Midtown, Decatur, Sandy Springs, Alpharetta, and Marietta. Every service truck operates under {BUSINESS_INFO.licensingStatus} oversight, carries full commercial liability coverage, and issues an itemized written workmanship warranty.
            </p>

            <ul className="space-y-2 text-xs font-semibold text-slate-800 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Clear Itemized Written Estimates Before Work Begins</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>24/7/365 Emergency Dispatch for Nights, Weekends, and Holidays</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Non-Invasive Diagnostic Tools (Thermal & Acoustic Sensors)</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
            <h3 className="text-xl font-black text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Verified Georgia Credentials</span>
            </h3>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">25–35 Min</span>
                <span className="text-xs text-slate-400 font-medium">Avg Response</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">100%</span>
                <span className="text-xs text-slate-400 font-medium">Written Estimates</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">24 / 7</span>
                <span className="text-xs text-slate-400 font-medium">Emergency Dispatch</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-2xl font-black text-emerald-400 block">Licensed</span>
                <span className="text-xs text-slate-400 font-medium">GA Master Plumbers</span>
              </div>
            </div>
          </div>
        </div>

        {/* E-E-A-T Leadership & Author Profile */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full uppercase">
              Master Plumber Leadership
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Meet Marcus Vance — Master Plumber & Lead Technical Director
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every technical guide, diagnostic framework, and emergency standard on our platform is authored and verified under the supervision of Marcus Vance, a Georgia State-Licensed Master Plumber with 22+ years of field experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <Award className="w-6 h-6 text-blue-900" />
              <h3 className="text-base font-bold text-slate-900">22+ Years in Metro Atlanta</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hands-on troubleshooting of Atlanta's historic cast iron pipes, red clay foundation shifts, and complex high-rise commercial systems.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900">GA State-Licensed Master Plumbers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Unrestricted Master Plumber licensing certified by the Georgia State Construction Industry Licensing Board.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <FileText className="w-6 h-6 text-blue-900" />
              <h3 className="text-base font-bold text-slate-900">Rigorous Editorial Standards</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All guides adhere to the 2024 International Plumbing Code (IPC) and Georgia State Building Standards (GA Rule 120-3-3).
              </p>
            </div>
          </div>
        </section>

        {/* E-E-A-T Editorial & Accuracy Policy */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 space-y-6 border border-slate-800">
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              Editorial Integrity & Safety Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              How We Ensure 100% Technical Accuracy in Our Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-300">
            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">1. Georgia Code Compliance</strong>
              <p className="leading-relaxed">
                We cross-reference every recommendation against current Georgia Environmental Protection Division (EPD) mandates, City of Atlanta Watershed regulations, and the 2024 IPC.
              </p>
            </div>

            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">2. Real-World Field Diagnostics</strong>
              <p className="leading-relaxed">
                Our diagnostic procedures and repair steps come directly from daily service calls—checking static water pressure, scoping clay sewer laterals, and troubleshooting tanks across Metro Atlanta.
              </p>
            </div>

            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">3. Code &amp; Safety Review</strong>
              <p className="leading-relaxed">
                Each article is checked by our senior inspection team before publication so homeowners get clear, safe shutoff advice and accurate repair expectations.
              </p>
            </div>

            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">4. Practical Material Standards</strong>
              <p className="leading-relaxed">
                Our material choices (Uponor PEX-a, Type-L copper, Rheem, Navien, Bradford White, and Ridgid diagnostic gear) are based on field durability, warranty support, and Metro Atlanta water conditions.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Callout */}
        <div className="bg-emerald-700 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-black">
              Need Licensed Master Plumbing in Atlanta?
            </h2>
            <p className="text-sm text-emerald-100 max-w-xl">
              From water heater replacements to midnight sewer emergencies, our certified master plumbers are on call 24 hours a day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3.5 rounded-2xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="bg-emerald-800/80 hover:bg-emerald-900 text-white border border-emerald-600 px-6 py-3.5 rounded-2xl text-xs font-bold transition-all text-center"
            >
              Request Written Quote
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
