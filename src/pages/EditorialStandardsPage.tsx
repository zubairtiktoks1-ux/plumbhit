import React, { useEffect } from 'react';
import { ShieldCheck, Award, FileCheck2, Scale, AlertTriangle, BookOpen, CheckCircle2, UserCheck, RefreshCw, Mail, Phone, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateBreadcrumbSchema, generateWebPageSchema, generateAuthorSchema } from '../utils/schemaGenerator';
import { Link } from 'wouter';

export const EditorialStandardsPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Editorial Standards & Review Policy | Atlanta Plumber',
      description: 'Our technical editorial guidelines, master plumber peer-review process, and Georgia plumbing code verification standards. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/editorial-standards',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Technical Editorial Standards & Review Policy',
      schemas: [
        generateWebPageSchema('Editorial Standards, Fact-Checking & Technical Policy', 'Our technical editorial guidelines, master plumber peer-review workflow, zero-commercial-bias policy, and code verification standards complying with 2026 search quality guidelines.', 'https://atlantaplumbings.com/editorial-standards'),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Editorial Standards', url: 'https://atlantaplumbings.com/editorial-standards' }
        ])
      ]
    });
  }, []);

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Search Quality & Technical Integrity</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Editorial Standards & Technical Fact-Checking Policy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            How Atlanta Plumbing verifies technical advice, enforces zero commercial bias, and maintains compliance with International Plumbing Codes and Google 2026 Quality Standards.
          </p>
          <div className="text-xs text-slate-400 font-medium">
            Published & Maintained by Master Plumber Board • Last Audited: August 2026
          </div>
        </div>

        {/* E-E-A-T Verified Reviewer Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80"
              alt="Marcus Vance, Master Plumber"
              className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500 shrink-0 shadow-md"
            />
            <div className="space-y-2 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-xl font-bold text-white">Editorial Board & Chief Technical Reviewer</h2>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  GA Master License #MP209418
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                All guides, diagnostic checklists, code references, and sizing tables on <strong>atlantaplumbings.com</strong> are authored or audited by <strong>Marcus Vance</strong> (22+ years field experience, GA Master Plumber Class II) and <strong>David Sterling</strong> (Senior Code Inspector).
              </p>
              <div className="text-[11px] text-emerald-400 font-medium flex items-center justify-center sm:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Audited against 2024 International Plumbing Code (IPC) and GA Rule 120-3-3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          
          {/* Section 1: Technical Review Workflow */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-600" />
              1. 4-Stage Technical Fact-Checking Workflow
            </h2>
            <p>
              Plumbing systems operate under hydraulic pressure (typically 40 to 110 PSI) and handle potable water and hazardous sanitary waste. Inaccurate DIY advice can cause catastrophic structural water damage, biohazard contamination, or gas explosion risks. To protect homeowners, every article passes through our strict 4-stage technical verification:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Stage 1 • Code Cross-Check</span>
                <p className="text-xs text-slate-600">
                  Verification against 2024 International Plumbing Code (IPC), Uniform Plumbing Code (UPC), and local municipal amendments (City of Atlanta Watershed Management).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Stage 2 • Hydraulic & Pressure Safety</span>
                <p className="text-xs text-slate-600">
                  Calculations for water heater expansion tanks, PRV thresholds, flow rates (GPM), and slope pitch (minimum 1/4" per foot for 3" waste lines) are verified mathematically.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Stage 3 • Field Master Review</span>
                <p className="text-xs text-slate-600">
                  A licensed Master Plumber reviews step-by-step diagnostic procedures to ensure real-world accuracy under Georgia Piedmont red clay and sub-freezing winter freeze scenarios.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Stage 4 • Clarity & Safety Warning Gate</span>
                <p className="text-xs text-slate-600">
                  High-risk tasks (main gas lines, 240V water heater elements, backflow containment) must carry explicit safety warnings and emergency shutoff procedures.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Zero Commercial Bias Policy */}
          <section className="space-y-4 pt-8 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-600" />
              2. Zero Commercial / Vendor Bias Policy
            </h2>
            <p>
              In accordance with Google 2026 Site Reputation and Spam Guidelines, we maintain strict editorial independence:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
              <li><strong>No Paid Placements:</strong> We do NOT accept payment, free equipment, or promotional sponsorships from pipe manufacturers, tool brands, or water heater vendors in exchange for favorable reviews or placement in our buying guides.</li>
              <li><strong>Objective Material Evaluations:</strong> All material comparisons (e.g., PEX-A vs Copper vs CPVC) are evaluated purely on ASME/ASTM compliance, hydraulic longevity, chloramine resistance, and freeze resilience.</li>
              <li><strong>Atlanta Dispatch Network Transparency:</strong> We openly disclose that atlantaplumbings.com coordinates 24/7 dispatch across Metro Atlanta using our in-house team and vetted, Georgia-licensed partner master plumbers overseen under License #MP209418, backed by written workmanship warranties on every approved work order.</li>
            </ul>
          </section>

          {/* Section 3: Upfront Flat-Rate Pricing Integrity */}
          <section className="space-y-4 pt-8 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              3. Transparent Pricing & Estimation Integrity
            </h2>
            <p>
              We believe homeowners deserve complete clarity regarding plumbing costs. All pricing ranges published across our service guides reflect verified 2026 Metro Atlanta flat-rate averages calibrated to Fulton, DeKalb, Cobb, and Gwinnett service calls:
            </p>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-emerald-950">
              <p className="font-bold text-emerald-900">Our Pricing Transparency Guarantee:</p>
              <ul className="list-disc pl-5 space-y-1 text-emerald-800">
                <li>Technicians provide a written, flat-rate estimate before commencing physical repairs or replacements.</li>
                <li>No hidden dispatch surcharges or sudden fee escalations after work has started.</li>
                <li>Clear itemization of parts, municipal permit costs, and labor warranties.</li>
              </ul>
            </div>
          </section>

          {/* Section 4: Corrections & Feedback */}
          <section className="space-y-4 pt-8 border-t border-slate-100" id="corrections">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-emerald-600" />
              4. Corrections & Regulatory Updates Policy
            </h2>
            <p>
              Plumbing codes evolve every 3 years, and municipal watershed mandates adjust seasonally. We actively audit our guides and welcome reader feedback or corrections.
            </p>
            <p>
              If you identify a code discrepancy, an outdated pricing reference, or a technical point needing clarification, please contact our Editorial Board immediately:
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-800">
                <Mail className="w-4 h-4 text-emerald-600" />
                <span><strong>Editorial & Fact-Check Desk:</strong> {BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <Phone className="w-4 h-4 text-emerald-600" />
                <span><strong>Direct Operations Line:</strong> {BUSINESS_INFO.phone}</span>
              </div>
              <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                Corrections are reviewed by our Chief Inspector within 48 business hours and updated with a transparent changelog note.
              </p>
            </div>
          </section>

          {/* Section 5: Authoritative Sources */}
          <section className="space-y-4 pt-8 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              5. Official Building Codes & Regulatory References
            </h2>
            <p>
              Our guides cite and align with established municipal, state, and international regulatory standards:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <strong className="text-slate-900 block">International Code Council (ICC)</strong>
                <span>2024 International Plumbing Code (IPC) & Fuel Gas Code (IFGC)</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <strong className="text-slate-900 block">State of Georgia Dept. of Community Affairs</strong>
                <span>Georgia State Minimum Standard Plumbing Code (Rule 120-3-3)</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <strong className="text-slate-900 block">City of Atlanta Watershed Management</strong>
                <span>Backflow Prevention, Grease Trap & Stormwater Regulations</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <strong className="text-slate-900 block">U.S. EPA WaterSense Program</strong>
                <span>High-Efficiency Fixture Standards & Conservation Benchmarks</span>
              </div>
            </div>
          </section>

          {/* CTA Box */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-slate-900 text-sm">Need immediate plumbing assistance or a free quote?</p>
              <p className="text-xs text-slate-500">Connect with licensed master plumbers in your area 24/7.</p>
            </div>
            <Link
              href="/quote"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors shadow-md shrink-0"
            >
              Request Free Estimate
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
};
