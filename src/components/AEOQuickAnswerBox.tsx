import React from 'react';
import { Sparkles, ShieldCheck, Clock, FileText, AlertTriangle, CheckCircle2, UserCheck, ClipboardCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { linkifyPhone } from '../utils/linkifyPhone';

export interface AEOQuickAnswerProps {
  question: string;
  directAnswer: string;
  estimateScope?: string;
  responseTime?: string;
  codeReference?: string;
  diyRating?: 'Low' | 'Moderate' | 'High (Emergency / Professional Required)';
  permitRequired?: 'Yes (City / County)' | 'No (Direct Repair)' | 'Depends on Scope';
  expertTip?: string;
  sourceAuthority?: string;
}

export const AEOQuickAnswerBox: React.FC<AEOQuickAnswerProps> = ({
  question,
  directAnswer,
  estimateScope = 'Written On-Site Quote',
  responseTime = '25 - 35 Mins',
  codeReference = '2024 International Plumbing Code (IPC) with GA Rule 120-3-3',
  diyRating = 'High (Emergency / Professional Required)',
  permitRequired = 'Depends on Scope',
  expertTip,
  sourceAuthority = 'Marcus Vance, Georgia State-Licensed Master Plumber'
}) => {
  return (
    <section 
      aria-label="Direct Plumbing Answer and Key Decision Facts"
      className="bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 border border-blue-900/40 shadow-xl space-y-6 relative overflow-hidden"
      itemScope
      itemType="https://schema.org/Question"
    >
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

      {/* Header Tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
        <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Quick Answer • Plumbing Summary</span>
        </div>
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Verified by Master Plumber</span>
        </span>
      </div>

      {/* Core Question & Direct BLUF Answer */}
      <div className="space-y-3 relative z-10">
        <h2 
          className="text-xl sm:text-2xl font-black text-white leading-snug"
          itemProp="name"
        >
          {question}
        </h2>
        
        {/* Google Position 0 acceptedAnswer container */}
        <div 
          itemProp="acceptedAnswer" 
          itemScope 
          itemType="https://schema.org/Answer"
          className="space-y-2"
        >
          <div 
            className="aeo-direct-answer text-slate-200 text-sm sm:text-base leading-relaxed bg-slate-900/70 border border-slate-800 rounded-2xl p-5"
            itemProp="text"
            data-aeo-citable="true"
          >
            <p className="font-medium">
              {linkifyPhone(directAnswer, 'text-emerald-400 font-bold underline hover:text-emerald-300')}
            </p>
          </div>
          <div itemProp="author" itemScope itemType="https://schema.org/Person" className="sr-only">
            <span itemProp="name">{sourceAuthority}</span>
            <span itemProp="jobTitle">Georgia Licensed Master Plumber</span>
          </div>
        </div>
      </div>

      {/* Structured Key Facts Grid (AEO / GEO Entity Matrix) */}
      <div className="service-quick-facts grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 relative z-10">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Estimate Process</span>
          </div>
          <p className="text-sm font-black text-white">{estimateScope}</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Response Time</span>
          </div>
          <p className="text-sm font-black text-white">{responseTime}</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>DIY Safety Risk</span>
          </div>
          <p className="text-xs font-bold text-slate-200 leading-snug">{diyRating}</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Permit Required</span>
          </div>
          <p className="text-xs font-bold text-slate-200 leading-snug">{permitRequired}</p>
        </div>
      </div>

      {/* Master Plumber Expert Commentary & Georgia Code Reference */}
      <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400 relative z-10">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Governing Code:</strong> <cite className="not-italic text-slate-200">{codeReference}</cite>
          </span>
        </div>
        <div className="text-slate-400 flex items-center gap-2 flex-wrap">
          <span>Source: <span className="text-slate-300 font-semibold">{sourceAuthority}</span></span>
          <span>•</span>
          <time dateTime="2026-12-15" className="text-slate-400">Verified Dec 2026</time>
        </div>
      </div>

      {/* Optional Field Expert Callout */}
      {expertTip && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 text-xs text-emerald-200 flex items-start gap-3 relative z-10">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-emerald-300 font-bold block mb-0.5">Master Plumber Field Advice:</strong>
            <p className="leading-relaxed">{expertTip}</p>
          </div>
        </div>
      )}
    </section>
  );
};
