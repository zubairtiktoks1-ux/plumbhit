import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const MobileStickyCallBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800 p-2.5 sm:hidden shadow-2xl">
      <a
        href={`tel:${BUSINESS_INFO.formattedPhone}`}
        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg active:scale-95 transition-all uppercase tracking-wide"
      >
        <Phone className="w-4 h-4 text-white animate-pulse" />
        <span>Call Now: {BUSINESS_INFO.phone}</span>
      </a>
    </div>
  );
};

