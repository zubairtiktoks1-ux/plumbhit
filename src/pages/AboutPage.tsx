import React, { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { ShieldCheck, Award, Users, Wrench, CheckCircle2, Phone, MapPin, FileText, Check, Sparkles, Building2, BookOpen } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { 
  generateLocalBusinessSchema, 
  generateAuthorSchema, 
  generateBreadcrumbSchema, 
  generateAboutPageSchema 
} from '../utils/schemaGenerator';
import { Link } from 'wouter';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'About Atlanta Plumbing Services | GA Master #MP209418',
      description: 'Meet Master Plumber Marcus Vance and Atlanta Plumbing Services. 22+ years of licensed dispatch across Metro Atlanta. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/about',
      ogImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Master Plumber Marcus Vance, Georgia License #MP209418',
      schemas: [
        generateAboutPageSchema(),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'About Us & Master Plumber Leadership', url: 'https://atlantaplumbings.com/about' }
        ])
      ]
    });
  }, []);

  return (
    <main className="py-16 bg-slate-50 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero */}
        <div className="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl space-y-6 text-center max-w-4xl mx-auto border border-slate-800">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Georgia Master Plumber License #MP209418
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Atlanta's Premier Licensed Master Plumbing Contractor
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Founded with a commitment to upfront flat-rate pricing, 2024 International Plumbing Code standards, and 24/7 emergency service across Fulton, DeKalb, Cobb, and Gwinnett counties.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-emerald-400">
            <span className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">GA Master Class II Certified</span>
            <span className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">$2,000,000 Liability Insurance</span>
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
              Built on Honest Flat-Rate Plumbing for Atlanta Homeowners
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              For over two decades, Atlanta homeowners faced a recurring challenge: unpredictable hourly billing, late emergency arrivals, and temporary fixes that failed months later. Atlanta Plumbing Services ({BUSINESS_INFO.legalName}) was established at {BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.locality}, {BUSINESS_INFO.address.region} {BUSINESS_INFO.address.postalCode} to set an uncompromising local standard.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We operate an Atlanta-based dispatch network uniting in-house technicians and vetted Georgia-licensed partner master plumbers stationed across Buckhead, Midtown, Decatur, Sandy Springs, Alpharetta, and Marietta. Every service truck adheres to Georgia Master Plumber Class II License #MP209418 standards, carries $2,000,000 in liability coverage, and issues an itemized written workmanship warranty.
            </p>

            <ul className="space-y-2 text-xs font-semibold text-slate-800 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Upfront Written Flat-Rate Price Quotes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>No Overtime Surcharges for Nights, Weekends, or Holidays</span>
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
              Every technical guide, cost estimate, and emergency standard on our platform is authored and verified under the supervision of Marcus Vance, holder of Georgia Master Plumber License #MP209418 with 22+ years of field experience.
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
              <h3 className="text-base font-bold text-slate-900">GA Master License #MP209418</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Unrestricted Class II Master Plumber license certified by the Georgia State Construction Industry Licensing Board.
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
                Our pricing data and repair steps reflect actual field telemetry and job records from thousands of residential and commercial repairs across Metro Atlanta.
              </p>
            </div>

            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">3. Peer Review Process</strong>
              <p className="leading-relaxed">
                Each article undergoes technical fact-checking by our senior field inspection team prior to publication to guarantee homeowner safety and property protection.
              </p>
            </div>

            <div className="space-y-1.5">
              <strong className="text-white block font-bold text-sm">4. No Sponsored Editorial Bias</strong>
              <p className="leading-relaxed">
                Our equipment and pipe material recommendations (PEX-a, Uponor, Rheem, Bradford White, Ridgid) are chosen solely on durability, warranty performance, and local water compatibility.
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
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3.5 rounded-2xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="bg-emerald-800/80 hover:bg-emerald-900 text-white border border-emerald-600 px-6 py-3.5 rounded-2xl text-xs font-bold transition-all text-center"
            >
              Request Upfront Quote
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
