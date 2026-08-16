import React, { useEffect, useState, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import Markdown from 'react-markdown';
import { 
  Calendar, 
  Clock, 
  User, 
  ChevronRight, 
  Share2, 
  Check, 
  Phone, 
  ShieldCheck, 
  Award, 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle, 
  ChevronDown, 
  BookOpen, 
  Sparkles,
  List
} from 'lucide-react';
import { 
  getBlogPostBySlug, 
  getRelatedPublishedPosts, 
  getCurrentDateString 
} from '../data/blogData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { 
  generateArticleSchema, 
  generateBreadcrumbSchema, 
  generateFAQSchema,
  generateLocalBusinessSchema 
} from '../utils/schemaGenerator';

export const BlogDetailPage: React.FC = () => {
  const [, params] = useRoute<{ slug: string }>('/blog/:slug');
  const slug = params ? params.slug : '';
  const currentDate = getCurrentDateString();

  const post = useMemo(() => getBlogPostBySlug(slug, currentDate), [slug, currentDate]);
  const relatedPosts = useMemo(() => post ? getRelatedPublishedPosts(post, 3, currentDate) : [], [post, currentDate]);

  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Extract Table of Contents headers from Markdown
  const tableOfContents = useMemo(() => {
    if (!post?.contentMarkdown) return [];
    const lines = post.contentMarkdown.split('\n');
    const headers: { level: number; text: string; id: string }[] = [];
    lines.forEach((line) => {
      if (line.startsWith('## ')) {
        const text = line.replace('## ', '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        headers.push({ level: 2, text, id });
      } else if (line.startsWith('### ')) {
        const text = line.replace('### ', '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        headers.push({ level: 3, text, id });
      }
    });
    return headers;
  }, [post]);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!post) {
      updateSEOMetadata({
        title: 'Article Not Found | Atlanta Plumbing Blog',
        description: 'The requested plumbing guide does not exist or has not yet been published.',
        canonicalUrl: 'https://atlantaplumbings.com/blog',
        noIndex: true
      });
      return;
    }

    const schemas: object[] = [
      generateLocalBusinessSchema(),
      generateArticleSchema(post),
      generateBreadcrumbSchema([
        { name: 'Home', url: 'https://atlantaplumbings.com' },
        { name: 'Blog', url: 'https://atlantaplumbings.com/blog' },
        { name: post.title, url: `https://atlantaplumbings.com/blog/${post.slug}` }
      ])
    ];

    if (post.faqs && post.faqs.length > 0) {
      const faqSchema = generateFAQSchema(post.faqs);
      if (faqSchema) schemas.push(faqSchema);
    }

    updateSEOMetadata({
      title: post.metaTitle || `${post.title} | Atlanta Plumbing`,
      description: post.metaDescription,
      canonicalUrl: `https://atlantaplumbings.com/blog/${post.slug}`,
      ogType: 'article',
      ogImage: post.imageUrl,
      schemas
    });
  }, [post]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(`https://atlantaplumbings.com/blog/${slug}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // 404 State for non-existent or unreleased future scheduled posts
  if (!post) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-slate-900">Article Not Found or Scheduled</h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              This guide may not be published yet under our weekly drip schedule, or the URL might be mistyped.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Published Guides</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Breadcrumb Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/blog" className="hover:text-blue-900 transition-colors">Blog & Weekly Guides</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-blue-900 font-semibold truncate max-w-[280px] sm:max-w-md">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Hero Container */}
      <header className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Published {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {post.excerpt}
          </p>

          {/* Author & Share Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatarUrl}
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-sm"
              />
              <div>
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{post.author.name}</span>
                  <span title="Georgia Master Plumber #MP209418">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </span>
                </div>
                <div className="text-xs text-slate-500">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
                title="Copy Article Link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Guide</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-6">
        <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/9] bg-slate-100">
          <img
            src={post.imageUrl}
            alt={post.imageAlt || post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Table of Contents Box */}
        {tableOfContents.length > 0 && (
          <nav className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3" aria-label="Table of Contents">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wider">
              <List className="w-4 h-4 text-blue-900" />
              <span>Table of Contents</span>
            </div>
            <ul className="space-y-2 text-xs font-medium text-slate-600">
              {tableOfContents.map((header, idx) => (
                <li key={idx} className={header.level === 3 ? 'pl-4 text-slate-500' : ''}>
                  <a
                    href={`#${header.id}`}
                    className="hover:text-blue-900 hover:underline transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-900/40 shrink-0" />
                    <span>{header.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Rendered Article Body */}
        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-black prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-strong:text-slate-900 prose-table:border-collapse prose-th:border prose-th:border-slate-200 prose-th:p-3 prose-th:bg-slate-50 prose-td:border prose-td:border-slate-200 prose-td:p-3 prose-blockquote:border-l-4 prose-blockquote:border-blue-900 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-blockquote:text-slate-800">
            <Markdown>{post.contentMarkdown}</Markdown>
          </div>
        </article>

        {/* Master Plumber Bio Box */}
        <section className="bg-gradient-to-r from-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col sm:flex-row items-center gap-6">
          <img
            src={post.author.avatarUrl}
            alt={post.author.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500 shrink-0 shadow-lg"
          />
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h3 className="text-lg font-black text-white">{post.author.name}</h3>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Georgia Master License #MP209418
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Marcus Vance has over 22 years of hands-on plumbing engineering experience in Metro Atlanta, specializing in non-invasive acoustic leak detection, trenchless sewer relining, and complex commercial plumbing infrastructure.
            </p>
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Expert Q&A</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {post.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <span className="text-sm font-bold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        openFaqIndex === idx ? 'rotate-180 text-blue-900' : ''
                      }`}
                    />
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 bg-white leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Emergency Callout Box */}
        <section className="bg-emerald-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Need Immediate Help in Metro Atlanta?
            </span>
            <h3 className="text-2xl font-black">
              Call Our 24/7 Master Plumbers Now
            </h3>
            <p className="text-xs text-emerald-100">
              No extra charges for after-hours emergency calls. Upfront flat-rate pricing guaranteed.
            </p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.formattedPhone}`}
            className="shrink-0 bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3.5 rounded-2xl text-xs font-black shadow-md transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-emerald-700 animate-bounce" />
            <span>Call: {BUSINESS_INFO.phone}</span>
          </a>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-900" />
                <span>Related Authority Guides</span>
              </h3>
              <Link href="/blog" className="text-xs text-blue-900 font-bold hover:underline">
                View All Guides →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relPost) => (
                <article
                  key={relPost.slug}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <Link href={`/blog/${relPost.slug}`} className="block aspect-video overflow-hidden bg-slate-100">
                      <img
                        src={relPost.imageUrl}
                        alt={relPost.imageAlt || relPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </Link>
                    <div className="p-4 space-y-2">
                      <div className="text-[10px] text-slate-400 font-medium">
                        {new Date(relPost.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {relPost.readTime}
                      </div>
                      <Link href={`/blog/${relPost.slug}`} className="block">
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug line-clamp-2">
                          {relPost.title}
                        </h4>
                      </Link>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 text-[11px] text-blue-900 font-bold flex items-center justify-between">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
