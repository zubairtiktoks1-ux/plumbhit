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
import { AEOCitationMatrix } from '../components/AEOCitationMatrix';
import { getPublishedBlogSummaries, getCurrentDateString } from '../data/blogSummaries';
import { linkifyPhone } from '../utils/linkifyPhone';
import { HOME_FAQS } from '../data/homeFaqs';
import { updateSEOMetadata } from '../utils/seoHelper';
import { STATIC_ROUTE_SEO } from '../utils/routeSeo';

export const HomePage: React.FC = () => {
  const currentDate = getCurrentDateString();
  const recentBlogPosts = useMemo(() => getPublishedBlogSummaries(currentDate).slice(0, 3), [currentDate]);

  useEffect(() => {
    updateSEOMetadata(STATIC_ROUTE_SEO.home());
  }, []);

  return (
    <main className="min-h-screen space-y-12 pb-12">
      <Hero />

      {/* 1. Problem-to-Solution Symptom Triage Bar */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RelatedSolutionsBySymptom
            title="Match Your Plumbing Problem to an Immediate Atlanta Solution"
            subtitle="Select an active symptom—burst pipes, no hot water, gurgling drains, or high water bills—to jump straight to the licensed repair service and 2024 IPC fix."
          />
        </div>
      </section>

      {/* 2. All 19 Transactional Plumbing Services */}
      <ServicesGrid />

      {/* 3. Trust Proof Immediately Supporting Service Claims */}
      <TrustGuarantees />

      {/* 4. Interactive 30-Second Symptom Diagnostic & Action Plan */}
      <section id="diagnostics" className="py-16 bg-slate-100/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveDiagnosticTool />
        </div>
      </section>

      {/* 5. High-Intent Estimate & Dispatch Request Form */}
      <section id="get-quote" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FreeQuoteWidget
          title="Schedule Same-Day Plumbing Dispatch or Request a Written Quote"
          subtitle="Lock in your written on-site estimate from Georgia State-Licensed Master Plumbers across Fulton, DeKalb, Cobb & Gwinnett."
        />
      </section>

      {/* 6. 33 Metro Atlanta Local Dispatch Neighborhoods */}
      <NeighborhoodSelector />

      {/* 7. Regional Solutions & Code Reference Matrix */}
      <SEOContentBlock />
      <AEOCitationMatrix />

      {/* 8. Georgia State Plumbing Code Compliance Box */}
      <section className="py-10 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GeorgiaCodeStandardsBox topic="Atlanta Residential & Commercial Plumbing" />
        </div>
      </section>

      {/* 9. Latest Weekly Plumbing Guides Section */}
      {recentBlogPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 space-y-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-blue-900 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Weekly Technical Briefings</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Latest Atlanta Plumbing Troubleshooting Guides
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                  Code-verified diagnostic guides authored by Master Plumber Marcus Vance covering emergency shutoffs, 2024 IPC standards, and preventative repairs.
                </p>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <span>View All Technical Guides</span>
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
                        width={640}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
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
                        {linkifyPhone(post.excerpt)}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-400 text-[11px]">
                      {new Date(post.publishDate + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-blue-900 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Read Solution Guide</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 uppercase tracking-wider text-[11px] mr-1">Popular 2026 Guides:</span>
              <Link href="/blog/how-much-does-a-plumber-cost-in-atlanta" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                2026 Atlanta Plumber Cost Guide
              </Link>
              <Link href="/blog/how-to-compare-free-plumbing-quotes-atlanta-written-estimates" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                Free Plumbing Quote Checklist
              </Link>
              <Link href="/blog/after-hours-and-weekend-plumber-atlanta-open-now-guide" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                24/7 &amp; Weekend Triage Guide
              </Link>
              <Link href="/blog/kitchen-plumbing-services-repair-cost-guide-atlanta" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                Kitchen Plumbing Repairs
              </Link>
              <Link href="/blog/home-repiping-companies-pex-repipe-atlanta-ga-guide" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                Atlanta PEX Repipe Guide
              </Link>
              <Link href="/blog/sewage-backup-who-to-call-atlanta-ga" className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-blue-900 hover:text-emerald-800 font-semibold transition-colors">
                Sewage Backup: Who to Call
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 10. Atlanta Plumbing FAQs */}
      <FAQAccordion faqs={HOME_FAQS} title="Atlanta Plumbing FAQs" />
    </main>
  );
};

