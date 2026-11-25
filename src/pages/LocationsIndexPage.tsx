import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'wouter';
import { MapPin, Search, Clock, ArrowRight, Phone, Wrench, ShieldCheck, Calculator, BookOpen } from 'lucide-react';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { SERVICES_DATA } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema, generateBreadcrumbSchema, generateCollectionPageSchema } from '../utils/schemaGenerator';
import { RelatedSolutionsBySymptom, GeorgiaCodeStandardsBox } from '../components/InternalLinkingWidgets';

export const LocationsIndexPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCounty, setSelectedCounty] = useState<string>('All');

  useEffect(() => {
    updateSEOMetadata({
      title: 'Plumber Service Areas & Metro Atlanta Dispatch Hubs',
      description: 'Find licensed emergency plumbers in Metro Atlanta. 24/7 rapid 25-minute dispatch across Fulton, DeKalb, Cobb, and Gwinnett. Call (877) 549-0728.',
      canonicalUrl: 'https://atlantaplumbings.com/service-area',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Metro Atlanta Plumbing Dispatch Hubs & Service Areas',
      schemas: [
        generateLocalBusinessSchema(),
        generateCollectionPageSchema(
          'Metro Atlanta Plumbing Service Areas & Coverage Hubs',
          'Complete directory of emergency plumbing dispatch hubs across 20+ Atlanta neighborhoods and counties.',
          'https://atlantaplumbings.com/service-area',
          NEIGHBORHOODS_DATA.map((n) => ({
            name: `Plumber ${n.name}`,
            url: `https://atlantaplumbings.com/locations/${n.slug}`
          }))
        ),
        generateBreadcrumbSchema([
          { name: 'Home', url: 'https://atlantaplumbings.com' },
          { name: 'Service Areas', url: 'https://atlantaplumbings.com/service-area' }
        ])
      ].filter(Boolean) as object[]
    });
  }, []);

  const counties = useMemo(() => {
    const set = new Set(NEIGHBORHOODS_DATA.map((n) => n.county));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return NEIGHBORHOODS_DATA.filter((nh) => {
      const matchesSearch = (
        nh.name.toLowerCase().includes(term) ||
        nh.county.toLowerCase().includes(term) ||
        nh.zipCodes.some((z) => z.includes(term))
      );
      const matchesCounty = selectedCounty === 'All' || nh.county === selectedCounty;
      return matchesSearch && matchesCounty;
    });
  }, [searchTerm, selectedCounty]);

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Metro Atlanta Mobile Coverage
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Metro Atlanta Emergency Plumbing Dispatch & Service Zones
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our fleet of mobile master plumber vans provides 25 to 35-minute rapid response across Fulton, DeKalb, Cobb, Gwinnett, Henry, and Fayette counties with 100% upfront flat-rate quotes.
          </p>

          {/* Search Box */}
          <div className="max-w-md mx-auto pt-2">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search neighborhood or 5-digit zip code..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* County Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {counties.map((county) => (
              <button
                key={county}
                onClick={() => setSelectedCounty(county)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                  selectedCounty === county
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {county}
              </button>
            ))}
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((nh) => (
            <div
              key={nh.slug}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {nh.county}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {nh.averageResponseTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  <Link href={`/locations/${nh.slug}`} className="hover:text-emerald-700 transition-colors">
                    Plumber {nh.name}
                  </Link>
                </h2>

                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {nh.intro}
                </p>

                <div className="pt-2 text-[11px] text-slate-500">
                  <strong className="text-slate-700">Zip Codes Served:</strong> {nh.zipCodes.join(', ')}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center gap-2">
                <Link
                  href={`/locations/${nh.slug}`}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl text-center flex items-center justify-center gap-1 transition-colors"
                >
                  <span>Zone Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl text-center shadow-md flex items-center gap-1 shrink-0 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Problem to Solution Diagnostic Cross-Linking */}
        <RelatedSolutionsBySymptom 
          title="Common Plumbing Failures Across Atlanta Neighborhoods"
          subtitle="Direct emergency repair solutions dispatched across Fulton, DeKalb, Cobb, and Gwinnett County."
        />

        {/* Cross-linking to Master Services */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Wrench className="w-3.5 h-3.5 text-emerald-600" />
                <span>Service Catalog Hub</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">
                Available Across Every Single Atlanta Service Zone
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View All {SERVICES_DATA.length} Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SERVICES_DATA.slice(0, 12).map((srv) => (
              <Link
                key={srv.slug}
                href={`/service/${srv.slug}`}
                className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-200 rounded-2xl text-xs font-bold text-slate-800 hover:text-emerald-900 transition-all flex flex-col justify-between space-y-2 group"
              >
                <span className="line-clamp-2">{srv.title.replace(' Atlanta GA', '')}</span>
                <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                  <span>Learn more</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Georgia Plumbing Code Compliance Box */}
        <GeorgiaCodeStandardsBox topic="Metro Atlanta Municipal Plumbing Infrastructure" />
      </div>
    </main>
  );
};
