import React, { useEffect } from 'react';
import { ShieldCheck, Lock, FileText, PhoneCall, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Privacy Policy & Dispatch Disclosures | Atlanta Plumbing',
      description: 'Read the Privacy Policy for Atlanta Plumbing Services (atlantaplumbings.com). Learn how we protect your contact data during 24/7 Metro Atlanta dispatch.',
      canonicalUrl: 'https://atlantaplumbings.com/privacy',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Privacy &amp; Dispatch Disclosures</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Privacy Policy &amp; Atlanta Dispatch Disclosure
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Last Updated: November 2026 • {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName})
          </p>
        </div>

        {/* Highlighted Atlanta Dispatch Notice */}
        <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-6 sm:p-8 space-y-4 text-emerald-950 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              Metro Atlanta Dispatch Network &amp; Data Protection Notice
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
            <strong>atlantaplumbings.com</strong> is operated by <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.legalName}), headquartered at {BUSINESS_INFO.address.fullAddress}, with technical operations overseen under Georgia Master Plumber Class II License <strong>#MP209418</strong>.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
            Information you submit is used exclusively to dispatch our local staff technicians and vetted, Georgia-licensed partner master plumbers across Fulton, DeKalb, Cobb, and Gwinnett counties, and to administer upfront flat-rate estimates and written workmanship warranties. We do not sell personal homeowner data to unrelated third-party telemarketers.
          </p>
        </div>

        {/* Content Section Container */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          {/* Section 1: Overview */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              1. Overview &amp; Entity Scope
            </h2>
            <p>
              {BUSINESS_INFO.name} ({BUSINESS_INFO.legalName}, operating <strong>atlantaplumbings.com</strong>) respects your privacy and safeguards personal information shared via telephone ({BUSINESS_INFO.phone}) or online quote forms. This Privacy Policy describes what information we collect, how it supports Metro Atlanta emergency and scheduled plumbing dispatch, and how you can manage your privacy rights.
            </p>
          </section>

          {/* Section 2: Information We Collect */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              2. Information We Collect
            </h2>
            <p>
              When you call our 24/7 dispatch line or request a flat-rate plumbing quote, we collect only the details necessary to diagnose your issue and dispatch a licensed Georgia plumber:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li><strong>Contact &amp; Property Information:</strong> Name, phone number, email address, and Metro Atlanta street address or ZIP code.</li>
              <li><strong>Plumbing Scope Details:</strong> Symptom description (e.g., burst pipe, slab leak, water heater failure, drain backup) and preferred arrival window.</li>
              <li><strong>Dispatch &amp; Warranty Records:</strong> Call recordings, service timestamps, work order estimates, and written workmanship warranty documentation.</li>
              <li><strong>Technical Analytics Data:</strong> Standard browser metadata, anonymized IP logs, and analytics events used to improve site diagnostics and load speed.</li>
            </ul>
          </section>

          {/* Section 3: Atlanta Dispatch Sharing */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-emerald-600" />
              3. Metro Atlanta Dispatch &amp; Licensed Partner Sharing
            </h2>
            <p>
              To achieve 25–35 minute emergency arrival times across Metro Atlanta, your service request is routed to our nearest available in-house unit or vetted, state-licensed partner master plumber operating under our dispatch quality standards and $2,000,000 liability insurance requirements.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Your Data Is Used Strictly To:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Dispatch a licensed master plumber to your home in Fulton, DeKalb, Cobb, or Gwinnett County.</li>
                <li>Deliver upfront flat-rate written estimates and emergency arrival notifications.</li>
                <li>Maintain itemized parts-and-labor workmanship warranty records.</li>
              </ul>
            </div>
          </section>

          {/* Section 4: TCPA Consent */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              4. Telephone &amp; SMS Dispatch Communications (TCPA)
            </h2>
            <p>
              By calling {BUSINESS_INFO.phone} or submitting an estimate request on {BUSINESS_INFO.name}, you consent to receive service-related calls and SMS dispatch confirmations from our Atlanta dispatch desk and assigned licensed technician at the number provided. You may reply "STOP" to any SMS notification at any time to opt out.
            </p>
          </section>

          {/* Section 5: Security & Privacy Rights */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">
              5. Data Security, Cookies &amp; Consumer Rights
            </h2>
            <p>
              We employ HTTPS encryption and restricted access controls to protect your service records. You may disable non-essential analytics cookies in your browser at any time, and you may request access to, correction of, or deletion of your personal contact records by contacting our compliance desk below.
            </p>
          </section>

          {/* Section 6: Contact Us */}
          <section className="space-y-4 pt-6 border-t border-slate-100 bg-slate-50 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-slate-900">
              6. Privacy &amp; Compliance Contact
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              For privacy inquiries or data deletion requests, contact {BUSINESS_INFO.name}:
            </p>
            <div className="space-y-2 text-xs sm:text-sm font-medium text-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Operator: <strong>{BUSINESS_INFO.name} ({BUSINESS_INFO.legalName})</strong> • {BUSINESS_INFO.licenseNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Email: {BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Phone: {BUSINESS_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Headquarters: {BUSINESS_INFO.address.fullAddress}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
