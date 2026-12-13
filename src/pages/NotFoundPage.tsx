import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { Phone, Home, FileText, AlertTriangle, ArrowRight, ShieldCheck, Wrench, MapPin } from 'lucide-react';
import { updateSEOMetadata } from '../utils/seoHelper';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: '404 Page Not Found | 24/7 Emergency Atlanta Plumbing',
      description: 'The requested page could not be found. Return to the Atlanta Plumbing homepage or call our 24/7 emergency dispatch line at (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/404',
      noIndex: true
    });
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full space-y-10 text-center">
        {/* Card Container */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Error 404 • Page Not Found</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
              Oops! We Can't Find That Pipe...
            </h1>

            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              The page you are looking for might have been moved, deleted, or does not exist. Don't worry, our master plumbers are always on call!
            </p>
          </div>

          {/* Quick Primary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>

            <Link
              href="/quote"
              className="w-full sm:w-auto bg-blue-900 hover:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>Get Free Quote</span>
            </Link>
          </div>

          {/* Emergency Phone Call Banner */}
          <div className="bg-emerald-900 text-white rounded-2xl p-6 shadow-lg space-y-3 max-w-xl mx-auto">
            <h2 className="font-bold text-sm text-emerald-300 uppercase tracking-wider">
              Need Urgent Plumbing Assistance?
            </h2>
            <p className="text-xs text-slate-200">
              Our emergency dispatchers are standing by 24/7 across Metro Atlanta with 30-minute average response times.
            </p>
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-3 px-6 rounded-xl text-sm transition-transform active:scale-95 shadow-md"
            >
              <Phone className="w-4 h-4 text-slate-900" />
              <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
            </a>
          </div>

          {/* Helpful Site Links */}
          <div className="pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-emerald-600" />
                Popular Plumbing Services
              </h2>
              <ul className="space-y-2 text-xs font-semibold">
                {SERVICES_DATA.slice(0, 5).map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/service/${srv.slug}`}
                      className="text-slate-700 hover:text-emerald-700 flex items-center justify-between p-2 rounded-lg bg-slate-50 hover:bg-emerald-50 transition-colors"
                    >
                      <span>{srv.title.replace(' Atlanta GA', '')}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                Top Atlanta Service Areas
              </h2>
              <ul className="space-y-2 text-xs font-semibold">
                {NEIGHBORHOODS_DATA.slice(0, 5).map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-slate-700 hover:text-emerald-700 flex items-center justify-between p-2 rounded-lg bg-slate-50 hover:bg-emerald-50 transition-colors"
                    >
                      <span>{loc.name} Plumbing</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
