import React, { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { ServicesGrid } from '../components/ServicesGrid';
import { NeighborhoodSelector } from '../components/NeighborhoodSelector';
import { TrustGuarantees } from '../components/TrustGuarantees';
import { WorkGallery } from '../components/WorkGallery';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOContentBlock } from '../components/SEOContentBlock';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateFAQSchema } from '../utils/schemaGenerator';

export const HomePage: React.FC = () => {
  const homeFaqs = [
    {
      question: 'How fast can a plumber arrive at my house in Atlanta?',
      answer: 'Our average emergency response time across Metro Atlanta is 25 to 35 minutes. We maintain mobile plumbing service trucks stationed in Midtown, Buckhead, Decatur, Sandy Springs, and Downtown.'
    },
    {
      question: 'Do you charge by the hour or provide upfront quotes?',
      answer: 'We provide 100% upfront flat-rate pricing. Before any work begins, our plumber evaluates your plumbing issue and gives you a guaranteed fixed price quote.'
    },
    {
      question: 'Are your plumbers licensed and insured in Georgia?',
      answer: 'Yes! Atlanta Plumbing is fully state certified and carries $2,000,000 in active general liability insurance.'
    },
    {
      question: 'What areas of Atlanta do you serve?',
      answer: 'We serve the entire City of Atlanta and all surrounding communities across Fulton, DeKalb, and Cobb counties, including Buckhead, Midtown, Decatur, Sandy Springs, Alpharetta, Roswell, Marietta, Dunwoody, and Virginia-Highland.'
    }
  ];

  useEffect(() => {
    updateSEOMetadata({
      title: 'Atlanta Plumbing | 24/7 Emergency Local Plumber Atlanta GA',
      description: 'Atlanta Plumbing is Metro Atlanta\'s top-rated 24/7 emergency local plumbing company. Water heater repair, drain cleaning, sewer line replacement & leak detection. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com',
      schemas: [generateLocalBusinessSchema(), generateFAQSchema(homeFaqs)].filter(Boolean) as object[]
    });
  }, []);

  return (
    <main className="min-h-screen space-y-12 pb-12">
      <Hero />

      {/* Embedded Free Quote Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FreeQuoteWidget
          title="Get Your Free Local Plumbing Quote"
          subtitle="Fast, upfront estimates from Atlanta's top master plumbers. No hidden costs or commitment required."
        />
      </section>

      <TrustGuarantees />
      <ServicesGrid />
      <WorkGallery />
      <NeighborhoodSelector />
      <SEOContentBlock />
      <FAQAccordion faqs={homeFaqs} />
    </main>
  );
};
