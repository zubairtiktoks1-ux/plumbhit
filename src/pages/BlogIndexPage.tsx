import React, { useEffect, useState, useMemo } from 'react';
import { Link, useSearch, useLocation } from 'wouter';
import { linkifyPhone } from '../utils/linkifyPhone';
import {
  BookOpen,
  Calendar,
  Clock,
  Search,
  ArrowRight,
  Phone,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Filter,
  Flame,
  CalendarCheck
} from 'lucide-react';
import {
  getPublishedBlogSummaries,
  getUpcomingBlogSummaries,
  getPublishedSummaryCategories,
  getCurrentDateString
} from '../data/blogSummaries';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { STATIC_ROUTE_SEO } from '../utils/routeSeo';
import { RelatedSolutionsBySymptom, GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';

const POSTS_PER_PAGE = 18;

const formatUtcDate = (isoDate: string) =>
  new Date(isoDate + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  });

const pageHref = (pageNum: number) => (pageNum <= 1 ? '/blog' : `/blog?page=${pageNum}`);

export const BlogIndexPage: React.FC = () => {
  const searchStr = useSearch();
  const [, navigate] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterPage, setFilterPage] = useState<number>(1);

  const isFiltered = selectedCategory !== 'All Topics' || searchQuery !== '';

  const urlPage = useMemo(() => {
    const raw = new URLSearchParams(searchStr).get('page');
    const parsed = raw ? parseInt(raw, 10) : 1;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  }, [searchStr]);

  const currentDate = getCurrentDateString();
  const publishedPosts = useMemo(() => getPublishedBlogSummaries(currentDate), [currentDate]);
  const upcomingPosts = useMemo(() => getUpcomingBlogSummaries(currentDate), [currentDate]);
  const categories = useMemo(() => getPublishedSummaryCategories(currentDate), [currentDate]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Topics': publishedPosts.length };
    publishedPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return publishedPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All Topics' || post.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [publishedPosts, selectedCategory, searchQuery]);

  const featuredPost = publishedPosts[0];
  const remainingPosts = useMemo(
    () =>
      filteredPosts.filter(
        (p) => p.slug !== featuredPost?.slug || selectedCategory !== 'All Topics' || searchQuery !== ''
      ),
    [filteredPosts, featuredPost, selectedCategory, searchQuery]
  );

  const displayList = !isFiltered ? remainingPosts : filteredPosts;
  const totalPages = Math.max(1, Math.ceil(displayList.length / POSTS_PER_PAGE));
  const currentPage = Math.min(isFiltered ? filterPage : urlPage, totalPages);
  const paginatedPosts = displayList.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  useEffect(() => {
    setFilterPage(1);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    const seoPage = isFiltered ? 1 : currentPage;
    const seoTotal = isFiltered ? 1 : totalPages;
    updateSEOMetadata(STATIC_ROUTE_SEO.blogIndex(publishedPosts, seoPage, seoTotal));
  }, [publishedPosts, currentPage, totalPages, isFiltered]);

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All Topics' && searchQuery === '' && urlPage > 1) {
      navigate('/blog');
    }
  };

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = new Set<number>([1, 2, currentPage - 1, currentPage, currentPage + 1, totalPages - 1, totalPages]);
    [5, 10, 15].forEach((m) => {
      if (m < totalPages) pages.add(m);
    });
    return Array.from(pages)
      .filter((p) => p >= 1 && p <= totalPages)
      .sort((a, b) => a - b);
  }, [totalPages, currentPage]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-900 font-semibold">Blog &amp; Weekly Guides</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Atlanta Plumbing Authority &amp; Weekly Homeowner Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              In-depth troubleshooting guides, Georgia plumbing code breakdowns, and expert preventative maintenance written by licensed Georgia Master Plumbers.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-emerald-300 font-medium">
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{publishedPosts.length} Guides Published</span>
              </div>
              {upcomingPosts.length > 0 && (
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                  <CalendarCheck className="w-4 h-4 text-blue-300" />
                  <span>{upcomingPosts.length} Upcoming Scheduled Weekly Topics</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{BUSINESS_INFO.licensingStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Search & Filter Controls */}
        <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plumbing issues, water heaters, clogs..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wider mr-1">Trending Topics:</span>
            {[
              'Water Heater Leaks',
              'Slab Leak Warning',
              'PRV Failure 80 PSI',
              'Hydro-Jetting Roots',
              'PEX-a vs Copper',
              'Cast Iron Pipe Rot',
              'Main Sewer Backup',
              'Frozen Pipe Thaw',
              'Garbage Disposal Jammed'
            ].map((query) => (
              <button
                key={query}
                onClick={() => setSearchQuery(query)}
                className="bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg text-[11px] transition-colors font-medium"
              >
                {query}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Latest Published Post (Only on Page 1 unfiltered) */}
        {currentPage === 1 && !isFiltered && featuredPost && (
          <section className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-emerald-600" />
                      Featured Weekly Guide
                    </span>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatUtcDate(featuredPost.publishDate)}
                    </span>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`} className="block group">
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-blue-900 transition-colors leading-tight">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredPost.author.avatarUrl}
                      alt={featuredPost.author.name}
                      width={40}
                      height={40}
                      decoding="async"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{featuredPost.author.name}</div>
                      <div className="text-[11px] text-slate-500">{featuredPost.readTime}</div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm group"
                  >
                    <span>Read Guide &amp; Fix Steps</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-100 relative min-h-[260px] lg:min-h-full">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.imageAlt || featuredPost.title}
                  width={1200}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                  {featuredPost.category}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Published Articles Grid */}
        <section className="space-y-6" id="guides-grid">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-900" />
              <span>
                {selectedCategory === 'All Topics' ? 'Published Authority Guides' : `${selectedCategory} Articles`}
              </span>
              <span className="text-xs bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                {displayList.length}
              </span>
            </h2>
            <div className="text-xs text-slate-500">
              Page {currentPage} of {totalPages}
            </div>
          </div>

          {displayList.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
              <Search className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">No articles matched your search</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for a different keyword or browse our general plumbing categories.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All Topics');
                  setSearchQuery('');
                }}
                className="bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-blue-800 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <Link href={`/blog/${post.slug}`} className="block relative aspect-video overflow-hidden bg-slate-100">
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt || post.title}
                          width={640}
                          height={360}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute top-3 left-3 bg-blue-900/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                          {post.category}
                        </div>
                      </Link>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatUtcDate(post.publishDate)}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                          </span>
                        </div>

                        <Link href={`/blog/${post.slug}`} className="block">
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                          {linkifyPhone(post.excerpt)}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium truncate max-w-[140px]">
                        GA Licensed Verified
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-blue-900 font-bold hover:text-emerald-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Crawlable Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200"
                >
                  <p className="text-xs text-slate-500">
                    Showing <strong className="text-slate-900 font-bold">{(currentPage - 1) * POSTS_PER_PAGE + 1}</strong> to{' '}
                    <strong className="text-slate-900 font-bold">{Math.min(currentPage * POSTS_PER_PAGE, displayList.length)}</strong> of{' '}
                    <strong className="text-slate-900 font-bold">{displayList.length}</strong> Technical Guides
                  </p>

                  {!isFiltered ? (
                    <div className="flex items-center gap-1.5">
                      {currentPage > 1 ? (
                        <Link
                          href={pageHref(currentPage - 1)}
                          rel="prev"
                          className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all"
                        >
                          Previous
                        </Link>
                      ) : (
                        <span className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-400 opacity-40 cursor-not-allowed">
                          Previous
                        </span>
                      )}

                      {pageNumbers.map((pageNum) => (
                        <Link
                          key={pageNum}
                          href={pageHref(pageNum)}
                          aria-current={currentPage === pageNum ? 'page' : undefined}
                          className={`w-9 h-9 text-xs font-bold rounded-xl border transition-all inline-flex items-center justify-center ${
                            currentPage === pageNum
                              ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {pageNum}
                        </Link>
                      ))}

                      {currentPage < totalPages ? (
                        <Link
                          href={pageHref(currentPage + 1)}
                          rel="next"
                          className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all"
                        >
                          Next
                        </Link>
                      ) : (
                        <span className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-400 opacity-40 cursor-not-allowed">
                          Next
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setFilterPage((prev) => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      >
                        Previous
                      </button>

                      {pageNumbers.map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setFilterPage(pageNum)}
                          className={`w-9 h-9 text-xs font-bold rounded-xl border transition-all ${
                            currentPage === pageNum
                              ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        onClick={() => setFilterPage((prev) => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </nav>
              )}
            </div>
          )}
        </section>

        {/* Core Service Hubs Quick Cross-Links (Direct Authority Flow to Commercial Pages) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Licensed Atlanta Plumbing Services by Specialty
              </h2>
              <p className="text-xs text-slate-500">
                Jump directly from homeowner troubleshooting guides to same-day licensed service pages.
              </p>
            </div>
            <Link href="/services" className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1 shrink-0">
              <span>All 19 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs">
            {[
              { label: '24/7 Emergency Plumbing', slug: 'emergency-plumbing' },
              { label: 'Water Heater Repair', slug: 'water-heater-repair' },
              { label: 'Tankless Water Heaters', slug: 'tankless-water-heater-installation' },
              { label: 'Hydro-Jetting & Drains', slug: 'drain-cleaning' },
              { label: 'Trenchless Sewer Repair', slug: 'sewer-repair' },
              { label: 'Slab Leak Detection', slug: 'leak-detection' },
              { label: 'Whole-House Repiping', slug: 'repiping' },
              { label: 'Gas Line Repair', slug: 'gas-line-repair' }
            ].map((srv) => (
              <Link
                key={srv.slug}
                href={`/service/${srv.slug}`}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 font-bold text-slate-800 hover:text-blue-900 flex items-center justify-between transition-colors"
              >
                <span className="truncate">{srv.label}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Problem to Solution Diagnostic Cross-Linking */}
        <RelatedSolutionsBySymptom
          title="Common Atlanta Plumbing Failures Covered in Our Guides"
          subtitle="Explore quick symptom diagnoses, probable root causes, and licensed Georgia repair standards."
        />

        {/* Georgia Plumbing Code Compliance Box */}
        <GeorgiaCodeStandardsBox topic="Atlanta Homeowner Plumbing Guides & Code Standards" />

        {/* Emergency Plumbing Callout Banner */}
        <section className="bg-blue-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              Atlanta Master Plumber On Call
            </span>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight">
              Facing an Active Plumbing Emergency in Atlanta?
            </h2>
            <p className="text-sm text-slate-200">
              Burst pipes, sewer overflows, and hot water failures require immediate 24/7 master plumbing dispatch. We arrive in under 35 minutes anywhere in Fulton, DeKalb, and Cobb counties.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold px-6 py-3.5 rounded-2xl transition-all text-center"
            >
              Request Written Estimate
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
