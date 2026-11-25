export interface HomeFAQItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for Homepage FAQs ("Atlanta Plumbing FAQs").
 * Shared between SSR (server.ts), CSR (HomePage.tsx), FAQAccordion.tsx, and JSON-LD FAQPage
 * to guarantee 100% word-for-word parity between visible DOM headings/answers and structured data.
 */
export const HOME_FAQS: HomeFAQItem[] = [
  {
    question: 'How much does an emergency plumber cost in Atlanta in 2026?',
    answer: 'In 2026, Atlanta emergency flat-rate plumbing repairs cost $99–$350 for drain cleaning, $150–$480 for water heater or pipe repairs, and $220–$550 for acoustic slab leak detection. Atlanta Plumbing Services charges $0 overtime fees 24/7, provides written upfront quotes before work starts, and performs every repair to 2024 International Plumbing Code (IPC) standards.'
  },
  {
    question: 'How fast can a plumber arrive in Metro Atlanta?',
    answer: 'Our Atlanta-based dispatch network arrives in 25 to 35 minutes on average across Fulton, DeKalb, Cobb, and Gwinnett counties. Staged mobile trucks in Midtown, Buckhead, Decatur, Sandy Springs, and Johns Creek run 24/7/365 with flat-rate diagnostic visits starting at $150–$450 and repairs completed under Georgia Rule 120-3-3 and 2024 IPC standards.'
  },
  {
    question: 'What causes water hammer or high water pressure in Atlanta homes?',
    answer: 'Municipal supply pressure in hilly Atlanta neighborhoods frequently surges between 85 and 115 PSI, causing pipe banging, water hammer, and failed appliance valves when a Pressure Reducing Valve fails. Under 2024 IPC Section 604.8, homes above 80 PSI require a calibrated PRV ($320–$650 installed within 1–2 hours same day).'
  },
  {
    question: 'When should I repair vs. replace a water heater?',
    answer: 'Repair a water heater ($150–$480, same-day arrival) when a unit under eight years old has a failed thermostat, heating element, or relief valve. Replace it ($1,200–$4,200+ turnkey) if the tank leaks, shows rust, or exceeds 10–12 years; Georgia IPC Section 607.3 mandates thermal expansion tanks on all replacements.'
  },
  {
    question: 'What is the difference between hydro-jetting and traditional sewer snaking?',
    answer: 'Standard mechanical snaking ($140–$280, 45–60 minutes) punches a small temporary hole through soft clogs, whereas 4,000 PSI commercial hydro-jetting ($350–$750, 45–90 minutes) scours full pipe walls clean of tree roots and grease. Under 2024 IPC Chapter 7, cracked clay lines may qualify for trenchless CIPP epoxy lining ($3,200–$8,500+).'
  },
  {
    question: 'Are your Atlanta plumbers licensed, insured, and backed by a warranty?',
    answer: 'Yes. Our Atlanta dispatch network coordinates vetted Georgia master plumbers overseen under Master Plumber Class II License #MP209418 (Marcus Vance) with 25–35 minute emergency dispatch and $150–$650+ standard repairs. All work complies with Georgia Rule 120-3-3, carries $2,000,000 liability coverage, and includes an itemized written workmanship warranty.'
  }
];
