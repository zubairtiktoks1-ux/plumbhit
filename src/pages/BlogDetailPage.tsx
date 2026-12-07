import React, { useEffect, useState, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import Markdown from 'react-markdown';
import {
  Calendar,
  Clock,
  ChevronRight,
  Share2,
  Check,
  Phone,
  ShieldCheck,
  Award,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  BookOpen,
  List,
  CheckCircle2,
  FileCheck2,
  Wrench,
  Printer,
  Activity,
  Hammer
} from 'lucide-react';
import {
  getPublishedBlogSummaries,
  getRelatedBlogSummaries,
  getCurrentDateString
} from '../data/blogSummaries';
import { BlogPost } from '../types';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { buildBlogPostSeo, STATIC_ROUTE_SEO } from '../utils/routeSeo';
import { getServicesForBlogPost } from '../utils/internalLinking';
import { useSsrData } from '../utils/ssrDataContext';
import {
  BlogServiceCallout,
  BlogLocationHubs,
  BlogRelatedDiagnosticWidget,
  GeorgiaCodeStandardsBox,
  RelatedSolutionsBySymptom
} from '../components/InternalLinkingWidgets';
import { AEOQuickAnswerBox } from '../components/AEOQuickAnswerBox';

function extractTextFromChildren(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractTextFromChildren).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromChildren(node.props.children);
  }
  return '';
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const BlogDetailPage: React.FC = () => {
  const [, params] = useRoute<{ slug: string }>('/blog/:slug');
  const slug = params ? params.slug : '';
  const currentDate = getCurrentDateString();
  const { initialPost } = useSsrData();

  const [loadedPost, setLoadedPost] = useState<BlogPost | null | undefined>(() =>
    initialPost && initialPost.slug === slug ? initialPost : undefined
  );

  useEffect(() => {
    if (initialPost && initialPost.slug === slug) {
      setLoadedPost(initialPost);
      return;
    }

    let cancelled = false;
    setLoadedPost(undefined);
    import('../data/blogData')
      .then((mod) => {
        if (!cancelled) {
          setLoadedPost(mod.getBlogPostBySlug(slug, currentDate) || null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedPost(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, initialPost, currentDate]);

  const post = loadedPost;

  const relatedPosts = useMemo(
    () => (post ? getRelatedBlogSummaries(post, 6) : []),
    [post]
  );
  const allPosts = useMemo(() => getPublishedBlogSummaries(currentDate), [currentDate]);

  const { prevPost, nextPost } = useMemo(() => {
    if (!post || allPosts.length === 0) return { prevPost: null, nextPost: null };
    const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
    if (currentIndex === -1) return { prevPost: null, nextPost: null };

    const prev = currentIndex > 0 ? allPosts[currentIndex - 1] : allPosts[allPosts.length - 1];
    const next = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : allPosts[0];
    return { prevPost: prev, nextPost: next };
  }, [post, allPosts]);

  const { primaryService, secondaryService } = useMemo(() => {
    return post
      ? getServicesForBlogPost(post.slug, post.category, post.title)
      : { primaryService: undefined, secondaryService: undefined };
  }, [post]);

  const [copiedLink, setCopiedLink] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const cleanedMarkdown = useMemo(() => {
    if (!post?.contentMarkdown) return '';
    return post.contentMarkdown.replace(/^\s*#\s+[^\n]+\n+/, '').trimStart();
  }, [post]);

  const tableOfContents = useMemo(() => {
    if (!cleanedMarkdown) return [];
    const lines = cleanedMarkdown.split('\n');
    const headers: { level: number; text: string; id: string }[] = [];
    lines.forEach((line) => {
      if (line.startsWith('## ')) {
        const text = line.replace('## ', '').trim();
        headers.push({ level: 2, text, id: slugifyHeading(text) });
      } else if (line.startsWith('### ')) {
        const text = line.replace('### ', '').trim();
        headers.push({ level: 3, text, id: slugifyHeading(text) });
      }
    });
    return headers;
  }, [cleanedMarkdown]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }

    if (post === undefined) {
      return;
    }

    if (post === null) {
      updateSEOMetadata(STATIC_ROUTE_SEO.notFound('https://atlantaplumbings.com/blog'));
      return;
    }

    updateSEOMetadata(buildBlogPostSeo(post));
  }, [post]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(`https://atlantaplumbings.com/blog/${slug}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Brief async load state when navigating SPA-side without SSR payload
  if (post === undefined) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
          <div className="h-8 bg-slate-200 rounded-xl w-2/3" />
          <div className="h-5 bg-slate-200 rounded-lg w-1/2" />
          <div className="aspect-[16/9] bg-slate-200 rounded-3xl w-full" />
          <div className="bg-white rounded-3xl p-8 space-y-4 border border-slate-200">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-5/6" />
            <div className="h-4 bg-slate-200 rounded w-4/6" />
          </div>
        </div>
      </div>
    );
  }

  // 404 State for non-existent guides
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
              This guide may not be published yet under our weekly schedule, or the URL might be mistyped.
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

  const formattedPublishDate = new Date(post.publishDate + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Dynamic Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Top Breadcrumb Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/blog" className="hover:text-blue-900 transition-colors">Blog &amp; Guides</Link>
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
              Published {formattedPublishDate}
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {post.readTime}
            </span>
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>2026 Verified</span>
            </span>
          </div>

          <h1 className="article-headline text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
            {post.title}
          </h1>

          <p className="article-summary text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {post.excerpt}
          </p>

          {/* E-E-A-T Author & Reviewer Credibility Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-50/70 p-4 rounded-2xl border">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatarUrl}
                  alt={post.author.name}
                  width={48}
                  height={48}
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-sm"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{post.author.name}</span>
                    <span title="Georgia State-Licensed Master Plumber">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">Georgia-Licensed Master Plumber</div>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-slate-200" />

              <div className="text-xs text-slate-600 space-y-0.5">
                <div className="flex items-center gap-1 font-semibold text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-800" />
                  <span>Reviewed by David Sterling, Senior Code Inspector</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5 flex-wrap">
                  <span>Compliant with 2024 IPC &amp; GA Rule 120-3-3</span>
                  <span>•</span>
                  <Link href="/editorial-standards" className="text-emerald-700 hover:underline font-medium">
                    Editorial Standards Policy
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl transition-colors shadow-sm"
                title="Print or Save PDF"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Print</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors shadow-sm"
                title="Copy Article Link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-slate-500" />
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
            width={1200}
            height={675}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Master Plumber Quick Technical Specs Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Difficulty Level</span>
            <span className="text-xs font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
              <Hammer className="w-3.5 h-3.5 text-emerald-600" />
              <span>{post.category.includes('Emergency') ? 'Pro Mandatory' : 'DIY Moderate'}</span>
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Diagnostic Time</span>
            <span className="text-xs font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>15 - 30 Minutes</span>
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Georgia Code</span>
            <span className="text-xs font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>2024 IPC &amp; Rule 120-3-3</span>
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Estimate Policy</span>
            <span className="text-xs font-black text-emerald-700 mt-0.5 flex items-center justify-center gap-1">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              <span>Written On-Site Quote</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Direct Answer Engine / GEO Snippet */}
        <AEOQuickAnswerBox
          question={post.quickAnswer?.question || `What is the professional solution for: ${post.title.replace(/[?]/g, '')}?`}
          directAnswer={post.quickAnswer?.answer || post.excerpt}
          estimateScope="Written On-Site Quote"
          responseTime="25 - 35 Minutes (Emergency Dispatch)"
          codeReference="2024 International Plumbing Code (IPC) & Georgia Rule 120-3-3"
          diyRating={post.title.toLowerCase().includes('diy') ? 'Moderate' : 'High (Emergency / Professional Required)'}
          permitRequired={post.title.toLowerCase().includes('heater') || post.title.toLowerCase().includes('sewer') ? 'Yes (City / County)' : 'Depends on Scope'}
          expertTip={post.author?.name ? `Master Plumber Recommendation from ${post.author.name}: When diagnosing water or drain issues in Metro Atlanta, always confirm static pressure is under 80 PSI and inspect for expansive red clay pipe intrusion before replacing fixtures.` : 'Always shut off the main water valve at the meter or basement entrance prior to attempting any disassembly.'}
        />

        {/* High-CTR Dispatch & Estimate Conversion Strip */}
        <section
          aria-label="Estimate and Dispatch Options"
          className="bg-white border-2 border-emerald-500/30 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>24/7 Metro Atlanta Master Plumber Dispatch</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Need a Georgia-Licensed Master Plumber on-site in 25–35 minutes with a clear written estimate?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="flex-1 sm:flex-none bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors text-center"
            >
              Request Written Quote
            </Link>
            <Link
              href="/diagnostics"
              className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors text-center"
            >
              30-Sec Diagnostic →
            </Link>
          </div>
        </section>

        {/* E-E-A-T Key Takeaways / Executive Summary Box */}
        <section className="article-key-takeaways bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-blue-950 uppercase tracking-wider">
            <Award className="w-5 h-5 text-blue-900" />
            <span>Master Plumber Key Takeaways (Quick Answers)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 font-medium">
            <div className="flex items-start gap-2.5 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-bold">Georgia Code Compliance</strong>
                All repairs must adhere to 2024 IPC standards and City of Atlanta Watershed Management rules.
              </div>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-bold">Written On-Site Estimates</strong>
                Always require an itemized written quote before authorizing tear-outs or pipe replacements.
              </div>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-bold">Emergency Shutoff Protocol</strong>
                Locate your main water meter valve at the curb or basement entry prior to any DIY attempts.
              </div>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-3.5 rounded-2xl border border-blue-100 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-bold">Atlanta Red Clay Dynamics</strong>
                Underground pipe shifts are exacerbated by expansive red clay; use flexible PEX-a or trenchless CIPP lining.
              </div>
            </div>
          </div>
        </section>

        {/* Table of Contents Box */}
        {tableOfContents.length > 0 && (
          <nav className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3" aria-label="Table of Contents">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wider">
              <List className="w-4 h-4 text-blue-900" />
              <span>In This Master Plumber Guide:</span>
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

        {/* Rendered Article Body (Enforces single H1 on page + TOC anchor ids) */}
        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-black prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-strong:text-slate-900 prose-table:border-collapse prose-th:border prose-th:border-slate-200 prose-th:p-3 prose-th:bg-slate-50 prose-td:border prose-td:border-slate-200 prose-td:p-3 prose-blockquote:border-l-4 prose-blockquote:border-blue-900 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-blockquote:text-slate-800">
            <Markdown
              components={{
                a: ({ href, children, ...props }) => {
                  if (href && href.startsWith('/')) {
                    return (
                      <Link href={href} className="text-blue-900 font-bold underline decoration-blue-900/30 hover:decoration-blue-900">
                        {children}
                      </Link>
                    );
                  }
                  return <a href={href} {...props}>{children}</a>;
                },
                h1: ({ children, ...props }) => {
                  const id = slugifyHeading(extractTextFromChildren(children));
                  return <h2 id={id} {...props}>{children}</h2>;
                },
                h2: ({ children, ...props }) => {
                  const id = slugifyHeading(extractTextFromChildren(children));
                  return <h2 id={id} {...props}>{children}</h2>;
                },
                h3: ({ children, ...props }) => {
                  const id = slugifyHeading(extractTextFromChildren(children));
                  return <h3 id={id} {...props}>{children}</h3>;
                }
              }}
            >
              {cleanedMarkdown}
            </Markdown>
          </div>
        </article>

        {/* Internal Linking: Dedicated Service Callout */}
        <BlogServiceCallout primaryService={primaryService} secondaryService={secondaryService} />

        {/* E-E-A-T Field Diagnostic Experience Box */}
        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-md border border-slate-800">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>Field Experience &amp; Diagnostic Standards</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            How Atlanta Master Plumbers Diagnose and Repair This in the Field
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Our licensed crews use calibrated digital acoustic sensors, Ridgid SeeSnake HD self-leveling sewer inspection cameras with 512Hz sonde transmitters, and Spartan 3,500 PSI commercial hydro-jetters. Every field diagnostic accounts for local municipal water pressure variations (60 to 110+ PSI in hilly Atlanta zones) and Piedmont red clay soil compaction.
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-emerald-300">
            <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700">Acoustic Leak Detection</span>
            <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700">HD Video Pipe Inspection</span>
            <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700">Digital Flow &amp; Pressure Testing</span>
            <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700">CIPP Trenchless Certification</span>
          </div>
        </section>

        {/* Interactive Symptom Troubleshooter for this Guide */}
        <BlogRelatedDiagnosticWidget blogSlug={post.slug} category={post.category} />

        {/* Master Plumber Bio & Editorial Standards Card */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src={post.author.avatarUrl}
              alt={post.author.name}
              width={80}
              height={80}
              loading="lazy"
              decoding="async"
              className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500 shrink-0 shadow-md"
            />
            <div className="space-y-2 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <p className="text-lg font-black text-slate-900">{post.author.name}</p>
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  Georgia-Licensed Master Plumber
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Marcus Vance has over 22 years of licensed master plumbing experience across Fulton, DeKalb, Cobb, and Gwinnett counties. He is certified in non-invasive leak diagnostics, CIPP trenchless sewer rehabilitation, and commercial backflow engineering.
              </p>
              <div className="text-[11px] text-slate-400 font-medium">
                Editorial Review Board: All articles are peer-reviewed for technical accuracy and Georgia building code compliance.
              </div>
            </div>
          </div>
        </section>

        {/* Georgia Code Standards and Permitting Box */}
        <GeorgiaCodeStandardsBox topic={post.category || 'Georgia Plumbing Standards'} />

        {/* Frequently Asked Questions Section */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Expert Q&amp;A • 2026 Verified</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {post.faqs.map((faq, idx) => (
                <article
                  key={idx}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-white"
                >
                  <h3 className="px-5 py-3.5 text-sm sm:text-base font-bold text-slate-900 bg-slate-50 border-b border-slate-200/80 leading-snug">
                    {faq.question}
                  </h3>
                  <p className="px-5 py-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Emergency 24/7 Callout Box */}
        <section className="bg-emerald-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Need Immediate Help in Metro Atlanta?
            </span>
            <h2 className="text-2xl font-black">
              Call Our 24/7 Master Plumbers Now
            </h2>
            <p className="text-xs text-emerald-100">
              24/7 emergency dispatch across Metro Atlanta with clear written on-site estimates before work begins.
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

        {/* Previous & Next Article Navigation Cards */}
        {(prevPost || nextPost) && (
          <nav aria-label="Adjacent Articles" className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {prevPost && (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-900 flex items-center justify-center shrink-0 transition-colors">
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Previous Guide</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded">
                      {prevPost.category}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 leading-snug transition-colors">
                    {prevPost.title}
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">{prevPost.readTime}</p>
                </div>
              </Link>
            )}

            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex items-start justify-between gap-4 md:text-right"
              >
                <div className="space-y-1 min-w-0 flex-1 md:order-1">
                  <div className="flex items-center gap-2 md:justify-end">
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded">
                      {nextPost.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Next Guide</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 leading-snug transition-colors">
                    {nextPost.title}
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">{nextPost.readTime}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-900 flex items-center justify-center shrink-0 transition-colors md:order-2">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )}
          </nav>
        )}

        {/* Expanded Related Articles (6 Curated Guides) */}
        {relatedPosts.length > 0 && (
          <section className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Curated Plumbing Knowledge</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Related Atlanta Guides &amp; Repair Manuals
                </h2>
              </div>
              <Link href="/blog" className="text-xs text-blue-900 font-bold hover:underline flex items-center gap-1 shrink-0">
                <span>Explore All Technical Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relPost) => (
                <article
                  key={relPost.slug}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <Link href={`/blog/${relPost.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={relPost.imageUrl}
                        alt={relPost.imageAlt || relPost.title}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-md border border-emerald-200">
                          {relPost.category}
                        </span>
                        <span className="text-slate-400 font-medium">
                          {relPost.readTime}
                        </span>
                      </div>
                      <Link href={`/blog/${relPost.slug}`} className="block">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug line-clamp-2">
                          {relPost.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {relPost.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 text-xs text-blue-900 font-bold flex items-center justify-between group-hover:bg-blue-50/50 transition-colors">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Related Solutions By Common Symptom */}
        <RelatedSolutionsBySymptom
          title="Related Atlanta Plumbing Symptoms & Diagnostic Cross-Links"
          subtitle="Explore frequently paired root causes and code-compliant repairs across Fulton, DeKalb, Cobb, and Gwinnett."
        />

        {/* Internal Linking: Rapid Metro Atlanta Service Hubs */}
        <BlogLocationHubs blogSlug={post.slug} blogTitle={post.title} />
      </div>
    </div>
  );
};
