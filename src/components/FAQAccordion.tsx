import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

export const FAQAccordion: React.FC<Props> = ({
  faqs,
  title = 'Frequently Asked Questions',
  subtitle = 'Got questions about plumbing repairs, costs, or emergency response in Atlanta? Find clear answers from our Georgia Master Plumbers.'
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      className="py-20 bg-white border-b border-slate-200"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-100 border border-blue-200 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span>Plumbing Q&A • Google Rich Results</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-slate-50/50"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full p-5 text-left font-bold text-slate-900 text-base flex items-center justify-between gap-4 hover:bg-slate-100/80 transition-colors"
                >
                  <span itemProp="name">{faq.question}</span>
                  <div className={`p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 transition-transform ${isOpen ? 'rotate-180 bg-blue-50 text-blue-600' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div 
                    className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-200/80 pt-4 bg-white animate-fade-in"
                    itemProp="acceptedAnswer"
                    itemScope
                    itemType="https://schema.org/Answer"
                  >
                    <div itemProp="text">{faq.answer}</div>
                  </div>
                )}
                {!isOpen && (
                  <div 
                    className="sr-only"
                    itemProp="acceptedAnswer"
                    itemScope
                    itemType="https://schema.org/Answer"
                  >
                    <div itemProp="text">{faq.answer}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
