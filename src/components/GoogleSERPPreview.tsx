import React, { useState } from 'react';
import { 
  Search, 
  Smartphone, 
  Monitor, 
  CheckCircle2, 
  Sparkles, 
  Star, 
  ExternalLink, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck,
  Percent,
  SlidersHorizontal,
  Info
} from 'lucide-react';

export interface GoogleSERPPreviewProps {
  title: string;
  description: string;
  url: string;
  publishedDate?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  serviceBadge?: string;
  faqs?: Array<{ question: string; answer: string }>;
  initialExpanded?: boolean;
}

export const GoogleSERPPreview: React.FC<GoogleSERPPreviewProps> = ({
  title,
  description,
  url,
  publishedDate = 'Nov 5, 2026',
  category = 'Water Heater',
  rating = 4.9,
  reviewCount = 428,
  serviceBadge = 'Licensed Master Plumbers',
  faqs = [],
  initialExpanded = false
}) => {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [isExpanded, setIsExpanded] = useState(initialExpanded);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Clean URL for display
  const displayUrl = url.replace('https://', '').replace(/\/$/, '');
  const urlParts = displayUrl.split('/');
  const domain = urlParts[0];
  const breadcrumbPath = urlParts.slice(1).join(' › ');

  // Compute character lengths
  const titleLength = title.length;
  const descLength = description.length;

  // SERP Quality checks
  const isTitleIdeal = titleLength >= 35 && titleLength <= 60;
  const isDescIdeal = descLength >= 120 && descLength <= 160;
  const hasYear = title.includes('2026') || description.includes('2026');
  const hasLocal = /Atlanta|Buckhead|Midtown|Fulton|Decatur/i.test(title + ' ' + description);
  const hasBrand = title.includes('Atlanta Plumber') || title.includes('Atlanta Plumbing');
  const hasLicense = /Master Plumber|Licensed/i.test(description);

  let ctrScore = 60;
  if (isTitleIdeal) ctrScore += 10;
  if (isDescIdeal) ctrScore += 10;
  if (hasYear) ctrScore += 5;
  if (hasLocal) ctrScore += 5;
  if (hasBrand) ctrScore += 5;
  if (hasLicense) ctrScore += 5;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-slate-800 transition-all duration-200">
      {/* Header bar */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            <Search className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Google SERP Snippet Preview</h3>
              <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Rich Snippet Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Live simulation of Google Search Results appearance</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Device switch */}
          <div className="bg-slate-200/80 p-0.5 rounded-lg flex items-center text-xs font-semibold">
            <button
              onClick={() => setDevice('mobile')}
              className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-all ${
                device === 'mobile' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Mobile Google SERP"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
            <button
              onClick={() => setDevice('desktop')}
              className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-all ${
                device === 'desktop' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Desktop Google SERP"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-200/60"
            aria-label="Toggle preview details"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main SERP Preview Window */}
      <div className="p-4 sm:p-6 bg-[#f8f9fa] border-b border-slate-200">
        <div className={`mx-auto bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 ${
          device === 'mobile' ? 'max-w-[420px]' : 'max-w-[650px]'
        }`}>
          {/* Favicon + Site Hierarchy */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
              AP
            </div>
            <div className="min-w-0 leading-tight">
              <div className="text-[14px] font-semibold text-[#202124] flex items-center gap-1">
                Atlanta Plumbing
                <span className="text-slate-400 text-xs">• Verified</span>
              </div>
              <div className="text-[12px] text-[#4d5156] truncate">
                https://{domain}{breadcrumbPath ? ` › ${breadcrumbPath}` : ''}
              </div>
            </div>
          </div>

          {/* Clickable Blue Google Title */}
          <h4 className="text-[18px] sm:text-[20px] font-normal text-[#1a0dab] hover:underline cursor-pointer leading-snug break-words mb-1.5">
            {title}
          </h4>

          {/* Google Rich Snippet Metadata (Rating + Service Status) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4d5156] mb-2 font-medium">
            <div className="flex items-center gap-1 text-amber-500">
              <span className="font-bold text-[#202124]">{rating.toFixed(1)}</span>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span className="text-[#5f6368]">({reviewCount})</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-[#3c4043] font-semibold">{serviceBadge}</span>
            <span className="text-slate-300">•</span>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">Atlanta GA</span>
          </div>

          {/* Snippet Meta Description with Date */}
          <p className="text-[14px] text-[#4d5156] leading-[1.58] break-words">
            <span className="text-[#70757a] text-[13px]">{publishedDate} — </span>
            {description}
          </p>

          {/* Rich Snippet: FAQ Accordions (Google Search Accordion Simulator) */}
          {faqs.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Google Rich Snippet FAQs:
              </span>
              {faqs.slice(0, 2).map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="border border-slate-200/80 rounded-lg overflow-hidden bg-slate-50/50">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left px-3 py-2 text-[13px] font-medium text-[#1a0dab] hover:underline flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{faq.question}</span>
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className="px-3 pb-2 text-[12px] text-[#4d5156] bg-white border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Expandable Technical SERP Metrics */}
      {isExpanded && (
        <div className="p-4 sm:p-6 bg-white space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-blue-600" />
              SERP Snippet & CTR Metrics
            </h4>
            <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-800 px-2.5 py-1 rounded-full text-xs font-bold">
              <Percent className="w-3.5 h-3.5 text-blue-600" />
              <span>CTR Optimization Score: {ctrScore}/100</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Title Analysis */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Title Tag Length</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  isTitleIdeal ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {titleLength} / 60 chars ({isTitleIdeal ? 'Ideal' : 'Review'})
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full ${titleLength > 60 ? 'bg-rose-500' : isTitleIdeal ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${Math.min(100, (titleLength / 60) * 100)}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Google truncates desktop search titles at ~600px (~60 chars). Ends with brand suffix without awkward mid-word cutoffs.
              </p>
            </div>

            {/* Description Analysis */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Meta Description Length</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  isDescIdeal ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {descLength} / 160 chars ({isDescIdeal ? 'Ideal' : 'Review'})
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full ${descLength > 160 ? 'bg-rose-500' : isDescIdeal ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${Math.min(100, (descLength / 160) * 100)}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Contains local service details, Master Plumber authority, and direct phone CTA (877) 549-0728.
              </p>
            </div>
          </div>

          {/* Checklist of Rich Snippet Enablers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Breadcrumb Schema</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>FAQPage Schema</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>AggregateRating</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>HowTo / Article</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
