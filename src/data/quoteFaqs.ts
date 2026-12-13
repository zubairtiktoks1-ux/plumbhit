export interface QuoteFaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for /quote FAQs — shared by QuotePage.tsx and routeSeo.ts FAQPage schema.
 */
export const QUOTE_FAQS: QuoteFaqItem[] = [
  {
    question: 'How do plumbing quotes work with Atlanta Plumbing Services?',
    answer:
      'Submitting a quote request online or calling (877) 549-0728 is completely no-obligation. For common fixtures or standard swaps, our dispatch team can discuss typical scope factors by phone, and your Georgia State-Licensed Master Plumber provides an itemized written on-site estimate for your approval before any repair begins.'
  },
  {
    question: 'Do I receive a written estimate before plumbing repair work starts?',
    answer:
      'Yes. Once our technician inspects the leak, drain clog, sewer lateral, or water heater on-site, you receive a clear itemized written scope of work outlining parts, labor, and any required municipal permits before authorizing work.'
  },
  {
    question: 'Can I request a same-day plumbing quote or emergency dispatch in Metro Atlanta?',
    answer:
      'Yes. Same-day dispatch and estimate appointments are available 7 days a week across Atlanta, Buckhead, Midtown, Decatur, Sandy Springs, Marietta, Roswell, Alpharetta, Woodstock, Kennesaw, and Douglasville. For active leaks or burst pipes, call (877) 549-0728 for immediate 25–35 minute priority dispatch.'
  },
  {
    question: 'What information helps you prepare a faster, more accurate plumbing estimate?',
    answer:
      'Include your Atlanta neighborhood or ZIP code, the symptom or fixture involved (such as a leaking 50-gallon gas water heater, clogged main sewer line, or copper repiping), and whether water has already been shut off. Photos or water heater age details can also be shared when our coordinator confirms your appointment.'
  },
  {
    question: 'Are diagnostic camera inspections or specialized leak pinpointing explained upfront?',
    answer:
      'Yes. Standard on-site repair scope estimates are reviewed before repairs begin, and if your issue requires specialized diagnostic equipment—such as a 512Hz HD sewer camera inspection or electronic slab leak detection—all diagnostic terms are disclosed clearly before testing starts.'
  },
  {
    question: 'Do your plumbing quotes include Georgia permit and code compliance steps?',
    answer:
      'Yes. Work orders that require City of Atlanta or county permitting—including water heater replacements, main sewer line replacements, gas line pressure tests, and whole-home repipes—specify 2024 IPC and Georgia Rule 120-3-3 compliance steps clearly in your written estimate.'
  }
];
