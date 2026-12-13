import React, { useEffect, useRef } from 'react';

interface FreeQuoteWidgetProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export const FreeQuoteWidget: React.FC<FreeQuoteWidgetProps> = ({
  title = 'Request a Free Plumbing Service Quote',
  subtitle = 'Complete this free, no-obligation request form to schedule service dispatch with Atlanta Plumbing Services and receive an itemized written on-site estimate before work begins.',
  compact = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically inject script if embed.js is preferred by LeadSmart
    const scriptSrc = "https://leads.leadsmartinc.com/js/embed/embed.js?apikey=eb7353a561f876a7c03543787a0cd05ac8a926d3&affiliate_source=zubairthsdh1&buttons=btn-success";
    
    // Check if script is already present
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
    if (!existingScript && containerRef.current) {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = scriptSrc;
      script.async = true;
      containerRef.current.appendChild(script);
    }
  }, []);

  const leadsmartIframeUrl = "https://leads.leadsmartinc.com/?api_key=eb7353a561f876a7c03543787a0cd05ac8a926d3&affiliate_source=zubairthsdh1&funnel=4&category=1&step=1&buttons=btn-success";

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl overflow-hidden space-y-4">
      {title && (
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Free Online Request • No Obligation • Written Estimate
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Script Injection Target Container */}
      <div ref={containerRef} className="leadsmart-script-container" />

      {/* Direct Responsive Iframe Loader */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-200 shadow-inner" style={{ minHeight: compact ? '420px' : '520px' }}>
        <iframe
          src={leadsmartIframeUrl}
          title="Plumbing Service Quote Form"
          className="w-full h-full min-h-[500px] sm:min-h-[540px] border-0 rounded-2xl"
          style={{ width: '100%', border: 'none' }}
          allow="geolocation"
          loading="lazy"
        />
      </div>

      <div className="flex items-center justify-center gap-6 pt-2 text-[11px] text-slate-500 font-medium border-t border-slate-100 flex-wrap">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          Metro Atlanta Coverage
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          Written On-Site Estimate
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          GA Licensed Master Plumbers
        </span>
      </div>
    </div>
  );
};
