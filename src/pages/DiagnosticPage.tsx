import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { ShieldCheck, Phone, Clock, ArrowRight, HelpCircle, AlertTriangle, Wrench, Activity, DollarSign, CheckCircle2, Bookmark, BookOpen, MapPin } from 'lucide-react';
import { InteractiveDiagnosticTool, DIAGNOSTIC_SCENARIOS } from '../components/InteractiveDiagnosticTool';
import { FAQAccordion } from '../components/FAQAccordion';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateBreadcrumbSchema, generateFAQSchema, generateLocalBusinessSchema } from '../utils/schemaGenerator';
import { BLOG_POSTS_DATA } from '../data/blogData';
import { GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';

export const DiagnosticPage: React.FC = () => {
  const diagnosticGuides = [
    'signs-you-need-emergency-plumbing-repair',
    'signs-of-slab-leak-atlanta-homes',
    'water-heater-makes-popping-knocking-noise-atlanta',
    'why-toilet-bubbles-when-shower-drains-atlanta',
    'water-pressure-reducing-valve-prv-failure-signs',
    'how-much-does-a-plumber-cost-in-atlanta'
  ]
    .map((s) => BLOG_POSTS_DATA.find((p) => p.slug === s))
    .filter(Boolean);

  const topDispatchHubs = [
    { name: 'Buckhead', slug: 'buckhead', time: '25 mins' },
    { name: 'Midtown', slug: 'midtown-atlanta', time: '20 mins' },
    { name: 'Decatur', slug: 'decatur', time: '25 mins' },
    { name: 'Sandy Springs', slug: 'sandy-springs', time: '30 mins' },
    { name: 'Alpharetta', slug: 'alpharetta', time: '35 mins' },
    { name: 'Marietta', slug: 'marietta', time: '30 mins' },
    { name: 'Virginia-Highland', slug: 'virginia-highland', time: '20 mins' },
    { name: 'Dunwoody', slug: 'dunwoody', time: '30 mins' }
  ];
  const diagnosticFaqs = [
    {
      question: 'How accurate is this online plumbing diagnostic tool?',
      answer: 'Our diagnostic tool is calibrated based on historical dispatch records from over 12,000 service calls in Metro Atlanta. It identifies probable root causes, Georgia Plumbing Code mandates, and accurate local cost ranges. However, a licensed master plumber should always conduct on-site acoustic or video camera confirmation before invasive work.'
    },
    {
      question: 'What should I do first during an active plumbing emergency?',
      answer: 'Immediately locate and close your home\'s main water shutoff valve. If the leak is isolated to an appliance or toilet, use the local chrome angle-stop valve behind the fixture. Next, shut off power to your water heater at your electrical breaker box if water is leaking near heating elements.'
    },
    {
      question: 'Why is plumbing diagnosis in Atlanta different from other regions?',
      answer: 'Metro Atlanta features dense, iron-rich red clay soil that expands and contracts drastically during seasonal rainfall shifts, causing foundation shear and bellied sewer lines. Additionally, municipal supply pressure frequently exceeds 85–100 PSI, requiring calibrated Pressure Reducing Valves (PRVs) to protect appliances.'
    },
    {
      question: 'Is your in-person diagnostic inspection free?',
      answer: 'Yes! When you authorize any recommended repair or replacement, our standard diagnostic dispatch fee is 100% credited toward your total bill with zero hidden truck charges.'
    }
  ];

  useEffect(() => {
    updateSEOMetadata({
      title: 'Plumbing Diagnostic Tool & Cost Estimator | Atlanta',
      description: 'Troubleshoot Atlanta plumbing issues instantly. Diagnose low pressure, clogged drains, water heaters, and slab leaks with 2026 costs.',
      canonicalUrl: 'https://atlantaplumbings.com/diagnostics',
      noIndex: false,
      schemas: [
        generateLocalBusinessSchema(),
        generateFAQSchema(diagnosticFaqs),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Plumbing Diagnostic Tool', url: 'https://atlantaplumbings.com/diagnostics' }
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          'name': 'Atlanta Plumbing Interactive Diagnostic Tool',
          'url': 'https://atlantaplumbings.com/diagnostics',
          'applicationCategory': 'UtilitiesApplication',
          'operatingSystem': 'Any',
          'description': 'Interactive diagnostic software tool for identifying plumbing malfunctions, root causes, and repair costs in Atlanta GA.'
        }
      ]
    });
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {/* Breadcrumb */}
            <nav className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-emerald-400 font-semibold">Diagnostic Tool</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1 text-xs text-emerald-400 font-bold uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>Interactive Symptom Troubleshooter</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Atlanta Home Plumbing Diagnostic Tool &amp; Cost Estimator
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              Select your symptom below to discover root causes, safety urgency, Georgia plumbing code requirements, and transparent 2026 Metro Atlanta repair costs in seconds.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2 text-xs flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified by Georgia Master Plumber Class II #MP209418</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Interactive Container */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveDiagnosticTool />
        </div>
      </section>

      {/* Crawlable Long-Tail Plumbing Symptom & Diagnostic Index */}
      <section className="py-16 bg-slate-50 border-t border-slate-200" id="symptom-directory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full Symptom &amp; Diagnostic Directory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Metro Atlanta Plumbing Malfunction Index &amp; Repair Guide
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Explore common plumbing failures across Fulton, DeKalb, Cobb, and Gwinnett County homes. Click any issue to see technical diagnosis, verified 2026 price estimates, and Georgia State Plumbing Code compliance requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIAGNOSTIC_SCENARIOS.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 hover:border-emerald-300 hover:shadow-md transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-800 transition-colors">
                      {item.shortTag}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.urgencyLevel.includes('Emergency') || item.urgencyLevel.includes('Hazard')
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.urgencyLevel.split(' ')[0]}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.symptomTitle}
                  </h3>

                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <strong className="text-slate-800 font-bold block text-[11px] uppercase tracking-wider">
                      Root Cause:
                    </strong>
                    <p className="line-clamp-3 text-xs leading-relaxed">
                      {item.likelyDiagnosis}
                    </p>
                  </div>

                  {/* Keywords Tag Cloud */}
                  <div className="flex flex-wrap gap-1">
                    {item.keywords.slice(0, 3).map((kw, i) => (
                      <span key={i} className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">2026 Est. Cost</span>
                    <span className="font-extrabold text-emerald-700 text-xs sm:text-sm">{item.costRange2026.split('|')[0].trim()}</span>
                  </div>

                  <Link
                    href={`/service/${item.targetServiceSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 group-hover:translate-x-1 transition-all"
                  >
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Assistance Banner */}
      <section className="py-12 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                Active Leak or Severe Sewer Backup?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">
                Need an Emergency Master Plumber on Site Right Now?
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
                Our licensed dispatch team operates 24 hours a day, 7 days a week with a guaranteed 25–35 minute response time across all Atlanta zip codes.
              </p>
            </div>

            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center gap-3 text-base sm:text-lg transition-all active:scale-95 shrink-0"
            >
              <Phone className="w-5 h-5 text-white animate-bounce" />
              <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Related In-Depth Technical Repair Guides */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Expert Plumbing Documentation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Related Diagnostic &amp; Code Compliance Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Explore All Technical Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnosticGuides.map((guide) => (
              <article
                key={guide.slug}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <Link href={`/blog/${guide.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={guide.imageUrl}
                      alt={guide.imageAlt || guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-md border border-emerald-200">
                        {guide.category}
                      </span>
                      <span className="text-slate-400 font-medium">
                        {guide.readTime}
                      </span>
                    </div>
                    <Link href={`/blog/${guide.slug}`} className="block">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug line-clamp-2">
                        {guide.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {guide.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-xs text-blue-900 font-bold flex items-center justify-between group-hover:bg-blue-50/50 transition-colors">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>

          {/* Related Rapid Dispatch Zones */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>On-Site Acoustic &amp; Video Diagnostic Service Hubs</span>
              </span>
              <Link href="/service-area" className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1">
                <span>View All 20 Metro Zones</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {topDispatchHubs.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/locations/${hub.slug}`}
                  className="bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 text-slate-700 hover:text-emerald-900 p-3 rounded-2xl font-medium transition-colors flex items-center justify-between group"
                >
                  <span className="font-bold text-slate-900 group-hover:text-emerald-900 truncate">Plumber {hub.name}</span>
                  <span className="text-[10px] text-emerald-700 font-semibold shrink-0 ml-1">{hub.time}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Georgia State Plumbing Code Compliance Box */}
          <GeorgiaCodeStandardsBox topic="Atlanta Home Plumbing Diagnostics & Repair Scenarios" />
        </div>
      </section>

      {/* Diagnostic FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={diagnosticFaqs} title="Plumbing Diagnostic & Safety FAQs" />
        </div>
      </section>
    </main>
  );
};
