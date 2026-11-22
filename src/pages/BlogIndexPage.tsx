import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'wouter';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  User, 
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
  getPublishedBlogPosts, 
  getUpcomingBlogPosts, 
  getPublishedCategories, 
  getCurrentDateString 
} from '../data/blogData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { 
  generateLocalBusinessSchema, 
  generateBlogCollectionSchema, 
  generateBreadcrumbSchema,
  generateAuthorSchema 
} from '../utils/schemaGenerator';
import { RelatedSolutionsBySymptom, GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';

export const BlogIndexPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const POSTS_PER_PAGE = 18;

  const currentDate = getCurrentDateString();
  const publishedPosts = useMemo(() => getPublishedBlogPosts(currentDate), [currentDate]);
  const upcomingPosts = useMemo(() => getUpcomingBlogPosts(currentDate), [currentDate]);
  const categories = useMemo(() => getPublishedCategories(currentDate), [currentDate]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Topics': publishedPosts.length };
    publishedPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [publishedPosts]);

  // Reset page when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    window.scrollTo(0, 0);
    updateSEOMetadata({
      title: '365+ Atlanta Plumbing Guides & 2026 Cost Breakdowns',
      description: 'Fix leaks, water heaters & clogged drains in Atlanta. Browse 365+ 2026 cost guides by Master Plumber #MP209418. Call 24/7 dispatch: (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/blog',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Technical Knowledge Base & Guides',
      schemas: [
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBlogCollectionSchema(publishedPosts),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Blog & Weekly Guides', url: 'https://atlantaplumbings.com/blog' }
        ])
      ]
    });
  }, [publishedPosts]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    return publishedPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All Topics' || post.category === selectedCategory;
      const matchesSearch = 
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchesCategory && matchesSearch;
    });
  }, [publishedPosts, selectedCategory, searchQuery]);

  const featuredPost = publishedPosts[0];
  const remainingPosts = filteredPosts.filter((p) => p.slug !== featuredPost?.slug || selectedCategory !== 'All Topics' || searchQuery !== '');

  const displayList = selectedCategory === 'All Topics' && searchQuery === '' ? remainingPosts : filteredPosts;
  const totalPages = Math.ceil(displayList.length / POSTS_PER_PAGE);
  const paginatedPosts = displayList.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-900 font-semibold">Blog & Weekly Guides</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Atlanta Plumbing Authority & Weekly Homeowner Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Transparent 2026 pricing breakdowns, emergency troubleshooting steps, and expert preventative maintenance written by licensed Georgia Master Plumbers.
            </p>

            {/* Drip Feed Ticker */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-emerald-300 font-medium">
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{publishedPosts.length} Guides Published</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <CalendarCheck className="w-4 h-4 text-blue-300" />
                <span>{upcomingPosts.length} Upcoming Scheduled Weekly Topics</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>GA Master Plumber #MP209418 Certified</span>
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
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plumbing costs, water heaters, clogs..."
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

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* High CTR Popular Search Tags Row */}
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

        {/* Featured Latest Published Post (Only when on page 1 and no search/filter active) */}
        {currentPage === 1 && selectedCategory === 'All Topics' && searchQuery === '' && featuredPost && (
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
                      {new Date(featuredPost.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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
                    <span>See 2026 Costs &amp; Fix Steps</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-100 relative min-h-[260px] lg:min-h-full">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.imageAlt || featuredPost.title}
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
              Page {currentPage} of {Math.max(1, totalPages)}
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
                      {/* Card Image */}
                      <Link href={`/blog/${post.slug}`} className="block relative aspect-video overflow-hidden bg-slate-100">
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt || post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 bg-blue-900/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                          {post.category}
                        </div>
                        {post.quickAnswer?.estimatedCost && (
                          <div className="absolute top-3 right-3 bg-emerald-700/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                            Est: {post.quickAnswer.estimatedCost.split('|')[0].trim()}
                          </div>
                        )}
                      </Link>

                      {/* Card Content */}
                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium truncate max-w-[140px]">
                        #MP209418 Verified
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-blue-900 font-bold hover:text-emerald-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>2026 Costs &amp; Fix</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
                  <p className="text-xs text-slate-500">
                    Showing <strong className="text-slate-900 font-bold">{(currentPage - 1) * POSTS_PER_PAGE + 1}</strong> to{' '}
                    <strong className="text-slate-900 font-bold">{Math.min(currentPage * POSTS_PER_PAGE, displayList.length)}</strong> of{' '}
                    <strong className="text-slate-900 font-bold">{displayList.length}</strong> Technical Guides
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setCurrentPage((prev) => Math.max(1, prev - 1));
                        const el = document.getElementById('guides-grid');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      disabled={currentPage === 1}
                      className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Previous
                    </button>

                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum = i + 1;
                      if (totalPages > 5 && currentPage > 3) {
                        pageNum = Math.min(currentPage - 2 + i, totalPages - 4 + i);
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => {
                            setCurrentPage(pageNum);
                            const el = document.getElementById('guides-grid');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`w-9 h-9 text-xs font-bold rounded-xl border transition-all ${
                            currentPage === pageNum
                              ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => {
                        setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                        const el = document.getElementById('guides-grid');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      disabled={currentPage === totalPages}
                      className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Upcoming Drip-Feed Schedule Section */}
        {upcomingPosts.length > 0 && (
          <section className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <CalendarCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Editorial Drip Calendar</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Upcoming Weekly Topics (Unlocking Weekly)
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Our master plumbing technical team prepares one deeply researched topic every Tuesday. Here is what is dropping in the coming weeks:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingPosts.slice(0, 6).map((upPost, idx) => (
                <div
                  key={upPost.slug}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Releases {new Date(upPost.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="text-slate-400 bg-white/10 px-2 py-0.5 rounded-full">
                      Week {publishedPosts.length + idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-white leading-snug line-clamp-2">
                    {upPost.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {upPost.excerpt}
                  </p>
                  <div className="text-[10px] text-blue-300 font-semibold pt-1">
                    Category: {upPost.category}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Problem to Solution Diagnostic Cross-Linking */}
        <RelatedSolutionsBySymptom 
          title="Common Atlanta Plumbing Failures Covered in Our Guides"
          subtitle="Explore quick symptom diagnoses, probable root causes, and licensed Georgia repair standards."
        />

        {/* Georgia Plumbing Code Compliance Box */}
        <GeorgiaCodeStandardsBox topic="Atlanta Homeowner Plumbing Guides &amp; Code Standards" />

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
              Burst pipes, sewer overflows, and hot water failures require immediate 24/7 master plumbing dispatch. We arrive in under 45 minutes anywhere in Fulton, DeKalb, and Cobb counties.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={`tel:${BUSINESS_INFO.formattedPhone}`}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/quote"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold px-6 py-3.5 rounded-2xl transition-all text-center"
            >
              Request Free Estimate
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
