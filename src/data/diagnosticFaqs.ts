export interface DiagnosticFAQItem {
  question: string;
  answer: string;
}

export const DIAGNOSTIC_FAQS: DiagnosticFAQItem[] = [
  {
    question: 'How accurate is this online plumbing diagnostic tool?',
    answer: 'Our diagnostic tool is calibrated based on historical dispatch records from over 12,000 service calls in Metro Atlanta. It identifies probable root causes, Georgia Plumbing Code mandates, and typical scope factors. A state-licensed master plumber always performs on-site acoustic or camera verification before invasive work begins.'
  },
  {
    question: 'What should I do first during an active plumbing emergency?',
    answer: 'Immediately locate and close your home\'s main water shutoff valve. If a leak is isolated to an appliance or toilet, close the local chrome angle-stop valve behind the fixture, and shut off power or gas to your water heater if water is pooling near heating controls.'
  },
  {
    question: 'Why is plumbing diagnosis in Atlanta different from other regions?',
    answer: 'Metro Atlanta features dense Piedmont red clay soil that expands and contracts with seasonal rainfall, causing foundation shear and bellied sewer lines. Municipal water supply pressure also regularly exceeds 85–115 PSI, requiring calibrated Pressure Reducing Valves (PRVs) under 2024 IPC Section 604.8 to keep indoor static pressure under 80 PSI.'
  },
  {
    question: 'What happens during an in-person diagnostic inspection?',
    answer: 'A state-licensed master plumber evaluates your system pressure, shutoff valves, and visible or acoustic leak indicators, explains the root cause under Georgia plumbing codes, and provides an itemized written scope of work before any repair begins.'
  }
];
