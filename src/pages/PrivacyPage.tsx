import React, { useEffect } from 'react';
import { ShieldCheck, Lock, FileText, PhoneCall, AlertTriangle, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Privacy Policy & Network Disclosure | Atlanta Plumbing',
      description: 'Privacy Policy and Licensed Plumber Network Disclosure for Atlanta Plumbing (atlantaplumbings.com). We are a network of licensed plumbers nationwide connecting property owners with top local plumbing contractors.',
      canonicalUrl: 'https://atlantaplumbings.com/privacy',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  return (
    <main className="py-12 sm:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Legal & Privacy Disclosures</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Privacy Policy & Network Disclosure
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Last Updated: August 2, 2026
          </p>
        </div>

        {/* Highlighted Disclaimer Box */}
        <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-6 sm:p-8 space-y-4 text-amber-950 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              Important Service & Network Notice
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
            <strong>atlantaplumbings.com</strong> is a network of licensed plumbers nationwide designed to connect property owners with independent local plumbing contractors throughout Metro Atlanta and nationwide. 
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
            This website does not directly perform plumbing services, nor do we employ plumbing service technicians directly. All plumbing contractors, technicians, and partners are independent business operators. Property owners are responsible for verifying state plumbing licensing, insurance coverage, and credentials directly with the dispatched service provider before authorizing any work.
          </p>
        </div>

        {/* Content Section Container */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          
          {/* Section 1: Overview */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              1. Overview & Scope
            </h3>
            <p>
              Atlanta Plumbing / <strong>atlantaplumbings.com</strong> ("we," "us," "our," or "the Company"), managed and operated by <strong>Zubair Khan</strong>, respects your privacy and is committed to protecting the personal information you share when visiting our website or communicating with our dispatch center. This Privacy Policy outlines the types of data we collect, how it is used to match you with independent plumbing professionals, and your legal privacy rights.
            </p>
          </section>

          {/* Section 2: Information We Collect */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              2. Information We Collect
            </h3>
            <p>
              When you submit a service request, call our phone dispatch lines, or interact with our website, we may collect the following personal and technical information:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li><strong>Contact Information:</strong> Name, phone number, email address, and physical service address (including street, city, and zip code).</li>
              <li><strong>Service Details:</strong> Description of the plumbing emergency or requested service (e.g., water heater repair, sewer line backup, leak detection).</li>
              <li><strong>Call Records:</strong> Inbound call recordings, phone logs, date/time timestamps, and duration for quality assurance and service dispatch routing.</li>
              <li><strong>Technical Data:</strong> IP address, browser type, operating system, referring URL, and analytics interactions via standard web cookies.</li>
            </ul>
          </section>

          {/* Section 3: How Information Is Used & Shared */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-emerald-600" />
              3. Network Dispatch & Partner Sharing
            </h3>
            <p>
              Because we operate as a network of licensed plumbers nationwide, the information you provide is shared with independent third-party plumbing companies and local licensed service partners who operate in your specific geographic area.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Primary Uses of Your Information:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Connecting you with an available, licensed local plumber in Fulton, DeKalb, or Cobb County.</li>
                <li>Dispatching mobile service units to your property address upon your request.</li>
                <li>Sending confirmation SMS or voice call notifications regarding technician arrival windows.</li>
                <li>Improving local search relevance, emergency response times, and customer satisfaction.</li>
              </ul>
            </div>
          </section>

          {/* Section 4: TCPA & Telephone/SMS Consent */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              4. Telephone Consumer Protection Act (TCPA) Consent
            </h3>
            <p>
              By calling our phone number ({BUSINESS_INFO.phone}) or filling out any form on this website, you explicitly consent to be contacted by Atlanta Plumbing and our affiliated independent service partner contractors via telephone, live operator, prerecorded or artificial voice message, and automated SMS/MMS text messages at the phone number provided.
            </p>
            <p className="text-xs text-slate-500">
              * Consent is not a condition of purchasing any service. Message and data rates may apply. You can opt out of SMS communications at any time by replying "STOP" to any received text message.
            </p>
          </section>

          {/* Section 5: Cookies & Third-Party Tracking */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              5. Cookies & Web Tracking
            </h3>
            <p>
              We use standard cookies, browser storage, and web analytics (such as Google Analytics) to understand website performance, track campaign performance, and improve navigation. You can disable cookies at any time through your browser settings, though certain website functions may be impacted.
            </p>
          </section>

          {/* Section 6: Data Security & Retention */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              6. Data Security & Confidentiality
            </h3>
            <p>
              We maintain administrative, technical, and physical safeguards designed to protect your personal information against unauthorized access, loss, or misuse. However, no data transmission over the internet or cellular network can be guaranteed 100% secure.
            </p>
          </section>

          {/* Section 7: Consumer Privacy Rights (CCPA/CPRA/State Laws) */}
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              7. Consumer Privacy Rights
            </h3>
            <p>
              Depending on your jurisdiction, you may have the right to request access to the personal data we hold about you, request corrections, or ask for deletion of your personal information. To exercise your rights, please contact us using the information below.
            </p>
          </section>

          {/* Section 8: Contact Us */}
          <section className="space-y-4 pt-6 border-t border-slate-100 bg-slate-50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              8. Contact & Compliance Inquiries
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              If you have questions regarding this Privacy Policy or wish to opt out of data processing, please contact our Privacy Representative:
            </p>
            <div className="space-y-2 text-xs sm:text-sm font-medium text-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Privacy Officer / Owner: <strong>Zubair Khan</strong></span>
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
                <span>Address: {BUSINESS_INFO.address.fullAddress}</span>
              </div>
            </div>
          </section>

        </div>

      </div>
    </main>
  );
};
