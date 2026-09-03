import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { ShieldCheck, Phone, Clock, ArrowRight, HelpCircle, AlertTriangle, Wrench, Activity } from 'lucide-react';
import { InteractiveDiagnosticTool } from '../components/InteractiveDiagnosticTool';
import { FAQAccordion } from '../components/FAQAccordion';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateBreadcrumbSchema, generateFAQSchema } from '../utils/schemaGenerator';

export const DiagnosticPage: React.FC = () => {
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
      title: 'Plumbing Issue Diagnostic Tool & Cost Estimator | Atlanta GA',
      description: 'Troubleshoot Atlanta plumbing symptoms instantly. Identify causes, Georgia code requirements, and 2026 repair costs for low water pressure, drain backups, water heaters, and slab leaks.',
      canonicalUrl: 'https://atlantaplumbings.com/diagnostics',
      noIndex: false,
      schemas: [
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

      {/* Diagnostic FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={diagnosticFaqs} title="Plumbing Diagnostic & Safety FAQs" />
        </div>
      </section>
    </main>
  );
};
