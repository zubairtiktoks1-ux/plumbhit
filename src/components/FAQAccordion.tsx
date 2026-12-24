import React from 'react';
import { Link } from 'wouter';
import { HelpCircle } from 'lucide-react';
import { linkifyPhone } from '../utils/linkifyPhone';

interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

function renderFaqAnswer(answer: string): React.ReactNode {
  const permitLabel = 'Georgia permit guide';
  const idx = answer.indexOf(permitLabel);
  if (idx === -1) return linkifyPhone(answer);
  const before = answer.slice(0, idx);
  const after = answer.slice(idx + permitLabel.length);
  return (
    <>
      {linkifyPhone(before)}
      <Link
        href="/blog/georgia-plumbing-permits-when-required"
        className="text-blue-700 hover:text-blue-800 underline underline-offset-2 font-semibold"
      >
        {permitLabel}
      </Link>
      {linkifyPhone(after)}
    </>
  );
}

export const FAQAccordion: React.FC<Props> = ({
  faqs,
  title = 'Atlanta Plumbing FAQs',
  subtitle = 'Direct answers from our Georgia-licensed Master Plumbers covering Metro Atlanta plumbing diagnostics, arrival times, and building code requirements.'
}) => {
  return (
    <section
      id="faq"
      aria-label={title}
      className="py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-100 border border-blue-200 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span>Plumbing Q&amp;A</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">{linkifyPhone(subtitle)}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <article
              key={index}
              className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs hover:border-blue-200 transition-colors"
            >
              <h3 className="px-5 py-4 font-bold text-slate-900 text-base sm:text-lg bg-slate-50/80 border-b border-slate-200/80 leading-snug">
                {faq.question}
              </h3>
              <p className="px-5 py-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {renderFaqAnswer(faq.answer)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
