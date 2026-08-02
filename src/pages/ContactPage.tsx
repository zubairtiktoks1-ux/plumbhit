import React, { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, Send, Zap, CheckCircle } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

interface Props {}

export const ContactPage: React.FC<Props> = () => {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    updateSEOMetadata({
      title: 'Contact Atlanta Plumbing | 24/7 Plumber Phone (770) 505-8573',
      description: 'Contact Atlanta Plumbing in Atlanta GA. Headquarters at 701 John Wesley Dobbs Ave NE Unit W, Atlanta GA 30312. 24/7 Emergency Line: (770) 505-8573.',
      canonicalUrl: 'https://atlantaplumbings.com/contact',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            24/7 Contact & Dispatch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Contact Atlanta Plumbing Headquarters
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Need emergency service or scheduling a routine installation? Reach out to our 24/7 local Atlanta dispatch desk.
          </p>
        </div>

        {/* Contact Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Col 1: Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                Company Details
              </h2>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Physical Address</h3>
                    <p className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.address.fullAddress}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address.fullAddress)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs mt-1 hover:underline"
                    >
                      <span>Open Directions in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">24/7 Emergency Line</h3>
                    <a href={`tel:${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 font-black text-base hover:underline">
                      {BUSINESS_INFO.phone}
                    </a>
                    <p className="text-slate-500 text-xs mt-0.5">Always open • 365 Days a Year</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Email Address</h3>
                    <p className="text-slate-600 text-xs mt-0.5">{BUSINESS_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">State Certification & Insurance</h3>
                    <p className="text-slate-600 text-xs mt-0.5">Certified Plumbers</p>
                    <p className="text-slate-500 text-xs">$2,000,000 Active General Liability</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-3">
              <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Atlanta Service Radius
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Stationed near Old Fourth Ward & Downtown Atlanta. Servicing all zip codes in Fulton, DeKalb, and Cobb counties.
              </p>
            </div>
          </div>

          {/* Col 2: Online Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-bold text-emerald-900">Message Received!</h3>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    Thank you. Our Atlanta customer team will review your inquiry and reply within 15-30 minutes.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Smith"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(770) 505-8573"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      How Can We Help You?
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your plumbing questions or project details..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg text-base flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message to Atlanta Plumbing</span>
                  </button>

                  <p className="text-[11px] text-slate-500 leading-normal pt-1">
                    By submitting this form or calling, you consent to receive calls and text messages from independent local plumbing contractors affiliated with atlantaplumbings.com regarding your service request. You agree to our <a href="/terms" className="underline font-semibold text-slate-700">Terms of Service</a> and <a href="/privacy" className="underline font-semibold text-slate-700">Privacy Policy</a>. Message and data rates may apply.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
