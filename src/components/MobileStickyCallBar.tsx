import React from 'react';
import { Link } from 'wouter';
import { Phone, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const MobileStickyCallBar: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-t border-slate-800 px-2.5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] sm:hidden shadow-2xl"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="flex items-center gap-2">
        <a
          href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 text-sm shadow-lg active:scale-95 transition-all whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-white shrink-0" />
          <span>Call Now</span>
        </a>
        <Link
          href="/quote"
          className="flex-1 bg-blue-900 hover:bg-blue-800 border border-blue-700 text-white font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 text-sm shadow-lg active:scale-95 transition-all whitespace-nowrap"
        >
          <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
};

