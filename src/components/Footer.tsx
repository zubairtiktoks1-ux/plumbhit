import React from 'react';
import { Link } from 'wouter';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 pt-16 pb-28 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
          {/* Col 1: Business Identity & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-white font-black italic text-xl shadow-md group-hover:scale-105 transition-transform">
                AP
              </div>
              <div>
                <span className="text-lg font-bold leading-none text-blue-900 uppercase tracking-tighter block">
                  Atlanta Plumbing Services
                </span>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5">
                  Georgia-Licensed Master Plumbers
                </p>
              </div>
            </Link>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              {BUSINESS_INFO.name} operates a 24/7 Metro Atlanta plumbing dispatch network backed by {BUSINESS_INFO.licensingStatus} across Fulton, DeKalb, Cobb, and Gwinnett counties for drain cleaning, water heater replacement, hydro-jetting, sewer repair, and leak detection.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Headquarters:</strong> {BUSINESS_INFO.address.fullAddress}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>24/7 Emergency Line:</strong>{' '}
                  <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-blue-900 hover:underline font-bold">
                    {BUSINESS_INFO.phone}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Email:</strong> {BUSINESS_INFO.email}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Credentials:</strong> {BUSINESS_INFO.licensingStatus} • Fully Insured
                </span>
              </div>
            </div>

            {/* Google Maps External Directions */}
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address.fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-blue-900 px-3.5 py-2 rounded-xl border border-slate-200 transition-colors"
            >
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>View Location on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          {/* Col 2: Top Plumbing Services */}
          <div>
            <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">
              Plumbing Services
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link
                  href="/plumber-atlanta-open-now"
                  className="hover:text-blue-900 transition-colors flex items-center gap-1.5 font-bold text-emerald-700"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>Plumber Atlanta Open Now</span>
                </Link>
              </li>
              {[
                'emergency-plumbing',
                'plumbing-repair',
                'drain-cleaning',
                'water-heater-repair',
                'water-heater-installation',
                'tankless-water-heater-installation',
                'leak-detection',
                'repiping',
                'toilet-repair',
                'gas-line-repair',
                'kitchen-plumbing',
                'sewer-repair',
                'sewer-line-replacement'
              ]
                .map((slug) => SERVICES_DATA.find((s) => s.slug === slug))
                .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv))
                .map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/service/${srv.slug}`}
                      className="hover:text-blue-900 transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{srv.title.replace(' Atlanta GA', '')}</span>
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/services" className="text-blue-900 hover:underline font-bold pt-1 inline-block">
                  View All {SERVICES_DATA.length} Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Atlanta Service Areas */}
          <div>
            <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">
              Service Areas
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link
                  href="/"
                  className="hover:text-blue-900 transition-colors flex items-center gap-1.5 font-bold text-blue-900"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-700" />
                  <span>Plumber Atlanta (Metro Hub)</span>
                </Link>
              </li>
              {[
                'buckhead',
                'midtown-atlanta',
                'decatur',
                'avondale-estates',
                'sandy-springs',
                'marietta',
                'roswell',
                'alpharetta',
                'johns-creek',
                'smyrna',
                'dunwoody',
                'brookhaven',
                'stockbridge',
                'kennesaw',
                'woodstock',
                'douglasville',
                'lawrenceville'
              ]
                .map((slug) => NEIGHBORHOODS_DATA.find((n) => n.slug === slug))
                .filter((nh): nh is NonNullable<typeof nh> => Boolean(nh))
                .map((nh) => (
                  <li key={nh.slug}>
                    <Link
                      href={`/locations/${nh.slug}`}
                      className="hover:text-blue-900 transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span>Plumber {nh.name}</span>
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/service-area" className="text-blue-900 hover:underline font-bold pt-1 inline-block">
                  View All {NEIGHBORHOODS_DATA.length} Service Areas →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Dispatch Network & Warranty Disclosure */}
        <div className="pt-8 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed text-center md:text-left">
          <p>
            <strong>Atlanta Dispatch &amp; Warranty Notice:</strong> atlantaplumbings.com ({BUSINESS_INFO.name}) operates an Atlanta-based dispatch network serving Fulton, DeKalb, Cobb, and Gwinnett counties with in-house technicians and vetted {BUSINESS_INFO.licensingStatus} carrying full commercial liability coverage. All authorized work orders carry an itemized written workmanship warranty detailed in our <Link href="/terms" className="underline hover:text-slate-700">Terms of Service</Link>.
          </p>
        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getUTCFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/plumber-atlanta-open-now" className="hover:text-blue-900 transition-colors font-bold text-emerald-700">Plumber Open Now</Link>
            <Link href="/quote" className="hover:text-blue-900 transition-colors font-bold text-blue-900">Free Quote Request</Link>
            <Link href="/diagnostics" className="hover:text-blue-900 transition-colors font-bold text-emerald-700">Diagnostic Troubleshooter</Link>
            <Link href="/blog" className="hover:text-blue-900 transition-colors font-semibold text-blue-900">Blog & Weekly Guides</Link>
            <Link href="/editorial-standards" className="hover:text-blue-900 transition-colors font-medium text-emerald-700">Editorial & Quality Standards</Link>
            <Link href="/privacy" className="hover:text-blue-900 transition-colors font-medium">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-900 transition-colors font-medium">Terms of Service</Link>
            <Link href="/about" className="hover:text-blue-900 transition-colors font-medium">About Us</Link>
            <Link href="/contact" className="hover:text-blue-900 transition-colors">Contact</Link>
            <Link href="/service-area" className="hover:text-blue-900 transition-colors">Service Areas</Link>
            <Link href="/services" className="hover:text-blue-900 transition-colors">Services</Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-blue-900 transition-colors">Sitemap.xml</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
