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
    question: 'Is there a plumber in Atlanta open now?',
    answer: 'Yes—Atlanta Plumbing takes 24/7 emergency calls across Metro Atlanta; call (877) 549-0728 or request a free written quote.'
  },
  {
    question: 'How much does a plumber cost in Atlanta?',
    answer: 'Cost depends on the repair, access and parts; you get a free written quote before work begins—no price is promised online.'
  },
  {
    question: 'Do plumbing repairs need a permit in Georgia?',
    answer: 'It depends on the work and city/county; water heater, sewer, gas, repipe and added-fixture work commonly needs a permit—see the Georgia permit guide.'
  },
  {
    question: 'What happens during an emergency plumbing dispatch in Atlanta?',
    answer: 'During a Metro Atlanta emergency dispatch, a state-licensed plumber isolates the active water or gas shutoff, performs acoustic, pressure, or camera diagnostics, and provides an itemized written estimate before starting work. All repairs—from burst pipes to drain clearings—follow 2024 International Plumbing Code (IPC) standards and Georgia Rule 120-3-3.'
  },
  {
    question: 'How fast can a plumber arrive in Metro Atlanta?',
    answer: 'Our Atlanta-based dispatch network arrives in 25 to 35 minutes on average across Fulton, DeKalb, Cobb, and Gwinnett counties. Staged mobile trucks in Midtown, Buckhead, Decatur, Sandy Springs, and Johns Creek operate 24/7/365 with stocked replacement parts so repairs comply with Georgia Rule 120-3-3 and 2024 IPC standards.'
  },
  {
    question: 'What causes water hammer or high water pressure in Atlanta homes?',
    answer: 'Municipal supply pressure in hilly Atlanta neighborhoods frequently surges between 85 and 115 PSI, causing pipe banging, water hammer, and failed appliance valves when a Pressure Reducing Valve fails. Under 2024 IPC Section 604.8, homes above 80 PSI require a calibrated PRV, typically installed within 1 to 2 hours same day.'
  },
  {
    question: 'When should I repair vs. replace a water heater?',
    answer: 'Repair a water heater with same-day service when a unit under eight years old has a failed thermostat, heating element, or relief valve. Replace the unit if the tank leaks from the seam, shows heavy rust, or exceeds 10 to 12 years; 2024 IPC Section 607.3 mandates thermal expansion tanks on all replacements.'
  },
  {
    question: 'What is the difference between hydro-jetting and traditional sewer snaking?',
    answer: 'Standard mechanical snaking (45–60 minutes) punches a localized opening through soft clogs, whereas 4,000 PSI commercial hydro-jetting (45–90 minutes) scours full pipe walls clean of tree roots and grease. Under 2024 IPC Chapter 7, cracked clay or cast-iron sewer lines may qualify for trenchless CIPP epoxy lining.'
  },
  {
    question: 'Are your Atlanta plumbers licensed, insured, and backed by a warranty?',
    answer: 'Yes. Our Atlanta dispatch network coordinates vetted Georgia State-Licensed Master Plumbers delivering 25–35 minute emergency arrival across Metro Atlanta. All workmanship complies with Georgia Rule 120-3-3, carries full commercial liability coverage, and includes an itemized written workmanship warranty on every completed work order.'
  }
];
