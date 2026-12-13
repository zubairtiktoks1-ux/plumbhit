import React, { useEffect, useMemo } from 'react';
import { Link } from 'wouter';
import { BookOpen, ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ServicesGrid } from '../components/ServicesGrid';
import { NeighborhoodSelector } from '../components/NeighborhoodSelector';
import { TrustGuarantees } from '../components/TrustGuarantees';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOContentBlock } from '../components/SEOContentBlock';
import { FreeQuoteWidget } from '../components/FreeQuoteWidget';
import { InteractiveDiagnosticTool } from '../components/InteractiveDiagnosticTool';
import { RelatedSolutionsBySymptom, GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';
import { getPublishedBlogPosts, getCurrentDateString } from '../data/blogData';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateFAQSchema, generateWebSiteSchema, generateAuthorSchema } from '../utils/schemaGenerator';

export const HomePage: React.FC = () => {
  const currentDate = getCurrentDateString();
  const recentBlogPosts = useMemo(() => getPublishedBlogPosts(currentDate).slice(0, 3), [currentDate]);

  const homeFaqs = [
    {
      question: 'How fast can a 24-hour emergency plumber arrive at my Atlanta home?',
      answer: 'Our average emergency response time across Metro Atlanta is 25 to 35 minutes. We maintain mobile plumbing service trucks stationed in Midtown, Buckhead, Decatur, Sandy Springs, Johns Creek, and Downtown for immediate dispatch.'
    },
    {
      question: 'Do you charge extra for late-night, weekend, or 24/7 emergency calls?',
      answer: 'No! Atlanta Plumbing provides 100% upfront flat-rate pricing with zero surprise overtime fees. Before any work begins, our master plumber evaluates your issue and gives you a guaranteed fixed quote.'
    },
    {
      question: 'Do you provide free plumbing estimates in Atlanta?',
      answer: 'Yes! We offer free estimates on major repairs, sewer replacements, trenchless CIPP pipe lining, and water heater installations. With any approved repair, our standard diagnostic dispatch fee is 100% waived.'
    },
    {
      question: 'What is the difference between hydro-jetting and traditional sewer snaking?',
      answer: 'Traditional drain snaking punches a small temporary hole through a clog, while 4,000 PSI hydro-jetting uses high-pressure water streams to blast away 100% of tree roots, cooking grease, and mineral scale, restoring the pipe to its original diameter.'
    },
    {
      question: 'Are your plumbers licensed and insured in Georgia?',
      answer: 'Yes! Atlanta Plumbing is led by Georgia Master Plumber License #MP209418 and carries $2,000,000 in active general liability insurance and full workers\' compensation.'
    },
    {
      question: 'What areas of Metro Atlanta do you serve?',
      answer: 'We serve the entire City of Atlanta and surrounding communities across Fulton, DeKalb, Cobb, and Gwinnett counties, including Buckhead, Midtown, Decatur, Sandy Springs, Johns Creek, Alpharetta, Roswell, Marietta, Dunwoody, and Virginia-Highland.'
    }
  ];

  useEffect(() => {
    updateSEOMetadata({
      title: '24 Hour Plumber Atlanta GA | 24/7 Emergency Plumbing',
      description: 'Need an emergency plumber in Atlanta GA? Atlanta Plumbing provides 24/7 dispatch, drain cleaning, water heaters & sewer repairs. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing 24/7 Emergency Dispatch Truck and Master Plumber Team',
      schemas: [
        generateWebSiteSchema(),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateFAQSchema(homeFaqs)
      ].filter(Boolean) as object[]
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

      {/* Latest Weekly Plumbing Guides Section */}
      {recentBlogPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 space-y-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-blue-900 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Weekly Drip Feed</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Latest Weekly Plumbing Guides & Costs
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                  One deep-dive guide released every week by Master Plumber Marcus Vance covering Atlanta plumbing costs, code standards, and DIY preventative care.
                </p>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <span>View All Weekly Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentBlogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <Link href={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-200">
                      <img
                        src={post.imageUrl}
                        alt={post.imageAlt || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </Link>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                        <span className="text-blue-900 font-bold bg-blue-100 px-2 py-0.5 rounded-md">
                          {post.category}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {post.readTime}
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug}`} className="block">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-400 text-[11px]">
                      {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-blue-900 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Problem to Solution Diagnostic Cross-Linking */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RelatedSolutionsBySymptom 
            title="Common Atlanta Home Plumbing Symptoms & Solutions"
            subtitle="Match sudden leaks, backups, and pressure drops directly to flat-rate solutions and master plumber guides."
          />
        </div>
      </section>

      {/* Interactive Plumbing Diagnostic & Cost Estimator (GEO/AEO Engagement Hub) */}
      <section id="diagnostics" className="py-16 bg-slate-100/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveDiagnosticTool />
        </div>
      </section>

      <NeighborhoodSelector />
      <SEOContentBlock />

      {/* Georgia State Plumbing Code Compliance Box */}
      <section className="py-10 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GeorgiaCodeStandardsBox topic="Atlanta Residential & Commercial Plumbing" />
        </div>
      </section>

      <FAQAccordion faqs={homeFaqs} />
    </main>
  );
};

