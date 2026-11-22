export interface HomeFAQItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for Homepage FAQs.
 * Shared between SSR (server.ts), CSR (HomePage.tsx), and JSON-LD FAQPage schema
 * to guarantee 100% parity between visible DOM content and Google Rich Results.
 */
export const HOME_FAQS: HomeFAQItem[] = [
  {
    question: 'How fast can a 24-hour emergency plumber arrive at my Atlanta home?',
    answer: 'Our average emergency response time across Metro Atlanta is 25 to 35 minutes. We maintain strategically stationed mobile plumbing trucks in Midtown, Buckhead, Decatur, Sandy Springs, Johns Creek, and Downtown for immediate 24/7 dispatch.'
  },
  {
    question: 'Do you charge extra for late-night, weekend, or 24/7 emergency calls?',
    answer: 'No. Atlanta Plumbing provides 100% upfront flat-rate pricing with zero surprise overtime fees for nights, Sundays, or holidays. Before any work begins, our licensed master plumber inspects the issue and provides a guaranteed fixed written quote.'
  },
  {
    question: 'Do you provide free plumbing estimates in Atlanta?',
    answer: 'Yes. We provide free upfront estimates on major plumbing repairs, sewer line replacements, trenchless CIPP pipe lining, whole-house repiping, and water heater installations. With any approved repair, our diagnostic dispatch fee is 100% waived.'
  },
  {
    question: 'How much does a plumber cost in Atlanta in 2026?',
    answer: 'Standard Atlanta flat-rate repairs typically range from $99–$350 for drain cleaning, $150–$480 for water heater repairs, $220–$550 for non-invasive slab leak detection, and $1,200–$4,200+ for tank or tankless water heater replacement. All pricing is locked in before work begins.'
  },
  {
    question: 'What is the difference between hydro-jetting and traditional sewer snaking?',
    answer: 'Traditional drain snaking punches a small temporary opening through a blockage, whereas 4,000 PSI commercial hydro-jetting scours the full inner pipe wall to remove 100% of tree roots, cooking grease, and mineral scale, restoring full pipe flow.'
  },
  {
    question: 'Are your plumbers licensed and insured in Georgia?',
    answer: 'Yes. All work is overseen under State of Georgia Master Plumber Class II License #MP209418 led by Marcus Vance, serving Fulton, DeKalb, Cobb, and Gwinnett counties with $2,000,000 in active general liability insurance and full workers\' compensation.'
  }
];
