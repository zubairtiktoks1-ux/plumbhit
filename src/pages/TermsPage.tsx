import React, { useEffect } from 'react';
import { ShieldCheck, FileText, Scale, PhoneCall, AlertTriangle, CheckCircle2, Lock, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Terms of Service & Lead Referral Agreement | Atlanta Plumbing',
      description: 'Terms of Service and Lead Generation Referral Agreement for Atlanta Plumbing (atlantaplumbings.com). Read our terms on service referral, contractor independence, and TCPA consent.',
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
            <span>Legal Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Terms of Service & User Agreement
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Last Revised: August 1, 2026
          </p>
        </div>

        {/* Lead Generation Disclosure Banner */}
        <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-6 sm:p-8 space-y-4 text-amber-950 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              Lead Generation & Referral Service Disclosure
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
            <strong>atlantaplumbings.com</strong> is a free consumer referral and lead generation marketplace that connects users with independent, licensed local plumbing contractors across Metro Atlanta.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
            This website does not directly perform plumbing services or employ plumbing technicians. All plumbing, drain cleaning, water heater repair, sewer work, and emergency services requested through this site are performed by independent third-party contractors. Property owners are responsible for confirming licensing, insurance, and estimates with the dispatched contractor before work begins.
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          
          {/* Section 1: Acceptance of Terms */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-800" />
              1. Acceptance of Terms
            </h3>
            <p>
              By accessing, browsing, calling phone numbers listed on, or submitting service requests through <strong>atlantaplumbings.com</strong> (the "Website"), you agree to be bound by these Terms of Service ("Terms") and our Privacy Policy. If you do not agree with any part of these Terms, you should immediately cease using our platform.
            </p>
          </section>

          {/* Section 2: Referral Service Model */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-800" />
              2. Nature of Service & Independent Contractor Disclaimer
            </h3>
            <p>
              Atlanta Plumbing operates strictly as a lead generation, marketing, and caller referral network.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
              <li><strong>No Direct Services Provided:</strong> The Website does not provide physical plumbing labor, emergency repairs, installation, or inspections directly.</li>
              <li><strong>Independent Contractors:</strong> All technicians, plumbers, and contractors connected through our telephone routing system or online lead forms are independent business owners. They are not employees, agents, or partners of Atlanta Plumbing.</li>
              <li><strong>Customer Responsibility:</strong> You retain sole responsibility for evaluating contractor credentials, verifying state/local plumbing licenses, confirming proof of liability insurance, and agreeing to pricing or estimates provided by the contractor.</li>
              <li><strong>No Warranty on Workmanship:</strong> We make no express or implied guarantees regarding the availability, quality, timeliness, or price of services rendered by third-party contractors.</li>
            </ul>
          </section>

          {/* Section 3: TCPA Consent & Phone Communications */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-blue-800" />
              3. Telephone Consumer Protection Act (TCPA) Consent
            </h3>
            <p>
              By dialing phone numbers displayed on the Website ({BUSINESS_INFO.phone}) or submitting a web form requesting plumbing service:
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <p className="font-semibold text-slate-900">You expressly authorize and consent to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>Immediate telephone transfer to an available local plumbing contractor in your service area.</li>
                <li>Call monitoring, recording, and phone logging for quality control, dispute resolution, and referral verification.</li>
                <li>Receiving calls, SMS text messages, or automated follow-up notifications regarding your service request at the number provided.</li>
              </ul>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                * Consent is not required as a condition of purchasing goods or services. Standard cellular carrier rates may apply.
              </p>
            </div>
          </section>

          {/* Section 4: Pricing & Estimates */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              4. Service Pricing & Estimates
            </h3>
            <p>
              Any pricing, ranges, or cost estimates referenced on the Website or provided over the phone represent general industry estimates and are for informational purposes only. Final pricing is determined solely by the independent plumbing contractor after diagnosing the specific issue on-site at your property.
            </p>
          </section>

          {/* Section 5: Limitation of Liability */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              5. Limitation of Liability
            </h3>
            <p>
              To the fullest extent permitted by applicable Georgia law, Atlanta Plumbing, its officers, operators, and affiliates shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages resulting from:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li>Negligence, property damage, or incomplete work performed by third-party contractors.</li>
              <li>Delays, scheduling conflicts, or contractor non-attendance.</li>
              <li>Pricing disputes between property owners and dispatched contractors.</li>
              <li>Inaccuracies or technical errors on the Website.</li>
            </ul>
          </section>

          {/* Section 6: Intellectual Property */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              6. Intellectual Property
            </h3>
            <p>
              All website content, text, branding, graphics, logos, and software code are the intellectual property of Atlanta Plumbing or its content providers and are protected by United States copyright and trademark laws.
            </p>
          </section>

          {/* Section 7: Governing Law */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              7. Governing Law & Dispute Resolution
            </h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of Georgia, without regard to its conflict of law principles. Any legal action arising from these Terms or use of the Website shall be filed exclusively in Fulton County, Georgia.
            </p>
          </section>

          {/* Section 8: Contact Information */}
          <section className="space-y-4 pt-6 border-t border-slate-100 bg-slate-50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              8. Contact & Compliance Inquiries
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              If you have questions regarding these Terms or our referral service operations, please contact us:
            </p>
            <div className="space-y-2 text-xs sm:text-sm font-medium text-slate-800">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Email: {BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Phone: {BUSINESS_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Address: {BUSINESS_INFO.address.fullAddress}</span>
              </div>
            </div>
          </section>

        </div>

      </div>
    </main>
  );
};
