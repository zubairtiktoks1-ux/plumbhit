import React, { useEffect } from 'react';
import { ShieldCheck, FileText, Scale, PhoneCall, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Terms of Service & Warranty Policy | Atlanta Plumbing',
      description: 'Review Terms of Service, Georgia Master Plumber #MP209418 dispatch standards, and written workmanship warranty terms for Atlanta Plumbing Services.',
      canonicalUrl: 'https://atlantaplumbings.com/terms',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-900 border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5 text-blue-700" />
            <span>Legal &amp; Dispatch Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Terms of Service &amp; Workmanship Warranty Policy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Last Revised: November 2026 • {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName})
          </p>
        </div>

        {/* Transparent Atlanta Dispatch Network Disclosure Banner */}
        <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-6 sm:p-8 space-y-4 text-emerald-950 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              Atlanta-Based Dispatch Network &amp; Master Plumber Licensing Disclosure
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
            <strong>atlantaplumbings.com</strong> is operated by <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.legalName}), headquartered at {BUSINESS_INFO.address.fullAddress}. We operate a dedicated 24/7 Metro Atlanta plumbing dispatch network overseen by Lead Technical Director Marcus Vance (State of Georgia Master Plumber Class II License <strong>#MP209418</strong>), serving exclusively Fulton, DeKalb, Cobb, and Gwinnett counties.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
            Depending on call volume and neighborhood proximity, service dispatch is fulfilled by our in-house licensed technicians or pre-vetted, state-licensed partner master plumbers operating under Georgia Master Plumber code standards, $2,000,000 commercial general liability insurance, and an itemized written workmanship warranty on every authorized flat-rate work order.
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          {/* Section 1: Acceptance of Terms */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-800" />
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, calling {BUSINESS_INFO.phone}, or submitting service requests through <strong>atlantaplumbings.com</strong> (the "Website"), you agree to be bound by these Terms of Service ("Terms") and our Privacy Policy on behalf of {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName}).
            </p>
          </section>

          {/* Section 2: Dispatch Model & Workmanship Warranty */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-800" />
              2. Atlanta Dispatch Network, Licensing &amp; Workmanship Warranties
            </h2>
            <p>
              {BUSINESS_INFO.name} coordinates rapid local plumbing dispatch exclusively within the Metro Atlanta service territory:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
              <li><strong>Verified Georgia Licensing:</strong> Technical standards, 2024 International Plumbing Code (IPC) compliance, and diagnostic protocols are overseen under Georgia Master Plumber Class II License #MP209418. Dispatched staff and partner master plumbers maintain active Georgia state plumbing credentials and carry $2,000,000 commercial liability coverage.</li>
              <li><strong>Upfront Written Flat-Rate Estimates:</strong> Before physical repairs begin, the dispatched master plumber inspects the issue on-site and presents a written, itemized flat-rate quote for your approval with $0 after-hours overtime surcharges.</li>
              <li><strong>How Workmanship Warranties Apply:</strong> Every completed and paid service includes a written parts-and-labor workmanship warranty issued on your signed work order by the performing licensed contractor/service unit (standard 1-year to 5-year repair warranties and manufacturer tank warranties up to 12 years; trenchless CIPP epoxy liners carry a 50-year material warranty). If a covered repair fails due to workmanship within the warranty period, our dispatch center coordinates prompt warranty remediation at no additional labor charge.</li>
              <li><strong>Verification Upon Arrival:</strong> Homeowners may request license verification (#MP209418 or performing contractor state license) and certificate of insurance documentation at any time prior to authorizing work.</li>
            </ul>
          </section>

          {/* Section 3: TCPA Consent & Phone Communications */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-blue-800" />
              3. Telephone Consumer Protection Act (TCPA) Consent
            </h2>
            <p>
              By dialing {BUSINESS_INFO.phone} or submitting a quote form on the Website, you authorize {BUSINESS_INFO.name} and our dispatched Metro Atlanta plumbing specialists to contact you regarding your service request:
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Your Dispatch Communication Consent Covers:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>Immediate call routing to our Atlanta dispatch desk or assigned Metro Atlanta master plumber unit.</li>
                <li>Call recording and dispatch logging for quality assurance, warranty verification, and arrival tracking.</li>
                <li>Voice calls or SMS text updates confirming technician arrival windows and written estimate status.</li>
              </ul>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                * Consent is not required as a condition of purchase. Standard carrier rates apply; reply STOP to opt out of SMS updates.
              </p>
            </div>
          </section>

          {/* Section 4: Pricing & Diagnostic Waivers */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">
              4. 2026 Published Price Ranges &amp; Diagnostic Credit
            </h2>
            <p>
              Price ranges published on atlantaplumbings.com reflect calibrated 2026 Metro Atlanta flat-rate benchmarks. Final written pricing is confirmed on-site before work begins based on pipe accessibility, material selection (Type-L copper vs. Uponor PEX-a), and Georgia municipal permit fees. When you approve a repair or installation, any standard diagnostic dispatch fee is 100% credited toward the total invoice.
            </p>
          </section>

          {/* Section 5: Governing Law */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">
              5. Governing Law &amp; Dispute Resolution
            </h2>
            <p>
              These Terms are governed by the laws of the State of Georgia, without regard to conflict-of-law principles. Any claim or dispute arising from use of the Website or dispatch services shall be resolved in the state or federal courts located in Fulton County, Georgia.
            </p>
          </section>

          {/* Section 6: Contact & Compliance */}
          <section className="space-y-4 pt-6 border-t border-slate-100 bg-slate-50 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-slate-900">
              6. Contact, Warranty Claims &amp; Licensing Verification
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              For warranty support, estimate verification, or compliance inquiries, contact our Atlanta headquarters:
            </p>
            <div className="space-y-2 text-xs sm:text-sm font-medium text-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Entity: {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName}) • {BUSINESS_INFO.licenseNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Email: {BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-700 shrink-0" />
                <span>24/7 Dispatch Line: {BUSINESS_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Headquarters: {BUSINESS_INFO.address.fullAddress}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
