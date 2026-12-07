import React from 'react';
import { Link } from 'wouter';
import { 
  MapPin, 
  ArrowRight, 
  BookOpen, 
  Wrench, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  Phone,
  Sparkles,
  Award,
  Activity,
  AlertTriangle,
  FileText,
  HelpCircle
} from 'lucide-react';
import { ServiceItem, NeighborhoodItem, BlogPost, BlogPostSummary } from '../types';
import { BUSINESS_INFO } from '../data/businessInfo';
import { 
  getGroupedServices, 
  getDiagnosticScenariosForService, 
  getDiagnosticScenarioForBlog,
  getMatchedNeighborhoodForBlog
} from '../utils/internalLinking';
import { DiagnosticScenario } from './InteractiveDiagnosticTool';

/**
 * Service to Neighborhoods linking widget
 */
export const ServiceLocationsCoverage: React.FC<{
  service: ServiceItem;
  locations: NeighborhoodItem[];
}> = ({ service, locations }) => {
  const shortTitle = service.title.replace(' Atlanta GA', '');

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>Metro Atlanta Service Area Hubs</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {shortTitle} Available in Your Neighborhood
          </h2>
        </div>
        <Link
          href="/service-area"
          className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1 shrink-0"
        >
          <span>All 33 Service Zones</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        Our mobile emergency dispatch units provide 25 to 35-minute arrival times for <strong>{shortTitle.toLowerCase()}</strong> across the following Metro Atlanta municipalities and counties:
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {locations.map((loc) => (
          <Link
            key={loc.slug}
            href={`/locations/${loc.slug}`}
            className="p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-200 transition-all group flex flex-col justify-between space-y-1.5"
            title={`${shortTitle} in ${loc.name}, GA`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                {loc.county.split(' ')[0]}
              </span>
              <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <div className="text-xs font-bold text-slate-800 group-hover:text-emerald-900 leading-snug">
              {loc.name}
            </div>
            <div className="text-[10px] text-slate-400">
              Avg: {loc.averageResponseTime}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

/**
 * Service to Technical Blog Guides widget (supports up to 6 guides)
 */
export const ServiceGuidesWidget: React.FC<{
  service: ServiceItem;
  guides: (BlogPost | BlogPostSummary)[];
}> = ({ service, guides }) => {
  if (!guides || guides.length === 0) return null;

  const displayGuides = guides.slice(0, 6);

  return (
    <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Master Plumber Knowledge Base</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Related Guides, Diagnostics &amp; Code Standards
          </h2>
        </div>
        <Link
          href="/blog"
          className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 shrink-0"
        >
          <span>Explore All Technical Guides</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayGuides.map((guide) => (
          <article
            key={guide.slug}
            className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3 hover:border-emerald-500/50 transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span className="text-emerald-400 font-bold bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-md">
                  {guide.category}
                </span>
                <span>{guide.readTime}</span>
              </div>
              <Link href={`/blog/${guide.slug}`} className="block">
                <h3 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                  {guide.title}
                </h3>
              </Link>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {guide.excerpt}
              </p>
            </div>

            <Link
              href={`/blog/${guide.slug}`}
              className="pt-2 border-t border-slate-800 text-[11px] font-bold text-emerald-400 flex items-center justify-between group-hover:translate-x-0.5 transition-transform"
            >
              <span>Read Full Guide</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

/**
 * Related Diagnostic Troubleshooting Widget for Service Detail Page
 */
export const ServiceDiagnosticCheckWidget: React.FC<{
  serviceSlug: string;
  serviceTitle: string;
}> = ({ serviceSlug, serviceTitle }) => {
  const scenarios = getDiagnosticScenariosForService(serviceSlug);
  if (!scenarios || scenarios.length === 0) return null;

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Diagnostic Cross-Check</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Common Symptoms Requiring {serviceTitle.replace(' Atlanta GA', '')}
          </h2>
        </div>
        <Link
          href="/diagnostics"
          className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 shrink-0"
        >
          <span>Run Interactive Tool</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenarios.map((scen) => (
          <div
            key={scen.id}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 flex flex-col justify-between hover:border-emerald-300 transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                  {scen.shortTag}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  scen.urgencyLevel.includes('Emergency')
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {scen.urgencyLevel.split(' ')[0]} Urgency
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">
                {scen.symptomTitle}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800 font-semibold">Diagnosis: </strong>
                {scen.likelyDiagnosis}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Estimates</span>
                <span className="font-bold text-emerald-700">Written On-Site Quote</span>
              </div>
              <Link
                href="/diagnostics"
                className="inline-flex items-center gap-1 font-bold text-xs text-emerald-700 group-hover:text-emerald-800"
              >
                <span>Troubleshoot</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * Complementary Services Box on Service Detail Page
 */
export const ComplementaryServicesWidget: React.FC<{
  currentSlug: string;
  services: ServiceItem[];
}> = ({ currentSlug, services }) => {
  if (!services || services.length === 0) return null;

  return (
    <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-6 space-y-4 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="font-bold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
          <Wrench className="w-3.5 h-3.5" />
          <span>Complementary Services</span>
        </p>
        <Link href="/services" className="text-[11px] text-slate-400 hover:text-white">
          All Services
        </Link>
      </div>

      <div className="space-y-2">
        {services.map((srv) => (
          <Link
            key={srv.slug}
            href={`/service/${srv.slug}`}
            className="block p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-emerald-400 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="truncate">{srv.title.replace(' Atlanta GA', '')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </div>
            <p className="text-[10px] text-slate-400 font-normal line-clamp-1 mt-0.5">
              {srv.shortDescription}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

/**
 * Location to Adjacent Neighborhoods Widget
 */
export const LocationAdjacentNeighborhoods: React.FC<{
  currentNeighborhood: NeighborhoodItem;
  adjacentNeighborhoods: NeighborhoodItem[];
}> = ({ currentNeighborhood, adjacentNeighborhoods }) => {
  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
            <MapPin className="w-3.5 h-3.5 text-blue-800" />
            <span>Geographic Neighbor Network</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900">
            Adjacent Service Areas Near {currentNeighborhood.name}
          </h2>
        </div>
        <Link
          href="/service-area"
          className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1"
        >
          <span>All Locations</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed">
        Our plumbing trucks cross municipal borders across Fulton, DeKalb, and Cobb daily. If you are located on the perimeter of {currentNeighborhood.name}, explore our dedicated neighboring zone hubs:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
        {adjacentNeighborhoods.map((adj) => (
          <Link
            key={adj.slug}
            href={`/locations/${adj.slug}`}
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-200 transition-all group space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 group-hover:text-blue-900">
                Plumber {adj.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-900 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-2">
              <span>{adj.county}</span>
              <span>•</span>
              <span className="text-emerald-700 font-semibold">{adj.averageResponseTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

/**
 * Location Page Categorized Services Grid
 */
export const LocationCategorizedServices: React.FC<{
  neighborhoodName: string;
}> = ({ neighborhoodName }) => {
  const groups = getGroupedServices();

  return (
    <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl space-y-8">
      <div className="space-y-2 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
          <Wrench className="w-3.5 h-3.5" />
          <span>Full Master Plumbing Catalog</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          All 19 Plumbing Services Available in {neighborhoodName}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">
          Every repair is executed by Georgia-licensed master plumbers with clear written on-site estimates and 100% code compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group, idx) => (
          <div
            key={idx}
            className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-emerald-400 border-b border-slate-800 pb-2">
                {group.categoryName}
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {group.categoryDescription}
              </p>
              <ul className="space-y-1.5 pt-1">
                {group.services.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/service/${srv.slug}`}
                      className="text-xs text-slate-200 hover:text-emerald-400 transition-colors flex items-center justify-between py-1 group"
                    >
                      <span className="truncate">{srv.title.replace(' Atlanta GA', '')}</span>
                      <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * Blog Embedded Recommended Service CTA Box
 */
export const BlogServiceCallout: React.FC<{
  primaryService?: ServiceItem;
  secondaryService?: ServiceItem;
}> = ({ primaryService, secondaryService }) => {
  if (!primaryService) return null;

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-slate-50 to-blue-50 border-2 border-emerald-200/80 rounded-3xl p-6 sm:p-8 my-8 shadow-sm space-y-4">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800">
        <Award className="w-4 h-4 text-emerald-600" />
        <span>Professional Assistance Recommended</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            Need Expert Help with {primaryService.title.replace(' Atlanta GA', '')}?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {primaryService.shortDescription} Our licensed master plumbers provide same-day dispatch across Fulton, DeKalb, and Cobb counties with clear written estimates before work begins.
          </p>
          {secondaryService && (
            <div className="text-xs text-slate-500 pt-1">
              Also see our dedicated guide for{' '}
              <Link href={`/service/${secondaryService.slug}`} className="text-blue-900 font-bold hover:underline">
                {secondaryService.title.replace(' Atlanta GA', '')} →
              </Link>
            </div>
          )}
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <Link
            href={`/service/${primaryService.slug}`}
            className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold py-3 px-4 rounded-xl text-center shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <span>View {primaryService.title.replace(' Atlanta GA', '')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href={`tel:${BUSINESS_INFO.formattedPhone}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3 px-4 rounded-xl text-center shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call: {BUSINESS_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

/**
 * Blog Diagnostic Troubleshooter Callout Widget
 */
export const BlogRelatedDiagnosticWidget: React.FC<{
  blogSlug: string;
  category?: string;
}> = ({ blogSlug, category }) => {
  const scenario = getDiagnosticScenarioForBlog(blogSlug, category);

  return (
    <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4 my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Troubleshooting</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Diagnose This Plumbing Symptom Instantly
          </h2>
        </div>
        <Link
          href="/diagnostics"
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-sm"
        >
          <span>Launch Troubleshooter</span>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
        </Link>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black uppercase text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-md">
            Symptom: {scenario.shortTag}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Urgency: <strong className="text-slate-900 font-extrabold">{scenario.urgencyLevel}</strong>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          {scenario.symptomTitle}
        </p>

        <div className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200/80">
          <strong className="text-slate-900 font-bold">Probable Cause: </strong>
          {scenario.likelyDiagnosis}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-[11px] text-slate-500 font-medium">
            Standard: {scenario.codeStandard}
          </span>
          <Link
            href="/diagnostics"
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>Test all symptoms &amp; review repair scope</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
};

/**
 * Blog Local Service Areas Quick Links Box
 */
export const BlogLocationHubs: React.FC<{
  blogSlug?: string;
  blogTitle?: string;
}> = ({ blogSlug, blogTitle }) => {
  const baseHubs = [
    { name: 'Buckhead', slug: 'buckhead', time: '25 mins' },
    { name: 'Midtown', slug: 'midtown-atlanta', time: '20 mins' },
    { name: 'Decatur', slug: 'decatur', time: '25 mins' },
    { name: 'Sandy Springs', slug: 'sandy-springs', time: '30 mins' },
    { name: 'Alpharetta', slug: 'alpharetta', time: '35 mins' },
    { name: 'Marietta', slug: 'marietta', time: '30 mins' },
    { name: 'Virginia-Highland', slug: 'virginia-highland', time: '20 mins' },
    { name: 'Dunwoody', slug: 'dunwoody', time: '30 mins' },
    { name: 'Roswell', slug: 'roswell', time: '35 mins' },
    { name: 'Johns Creek', slug: 'johns-creek', time: '35 mins' },
    { name: 'Old Fourth Ward', slug: 'old-fourth-ward', time: '20 mins' },
    { name: 'Smyrna', slug: 'smyrna', time: '25 mins' }
  ];

  const matchedHub = blogSlug ? getMatchedNeighborhoodForBlog(blogSlug, blogTitle) : undefined;
  const premierHubs = matchedHub
    ? [
        { name: matchedHub.name, slug: matchedHub.slug, time: matchedHub.averageResponseTime },
        ...baseHubs.filter((h) => h.slug !== matchedHub.slug)
      ].slice(0, 12)
    : baseHubs;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span>
            {matchedHub
              ? `${matchedHub.name} & Metro Atlanta Emergency Dispatch Hubs`
              : 'Metro Atlanta Emergency Dispatch Hubs'}
          </span>
        </span>
        <Link href="/service-area" className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1">
          <span>View All 33 Zones</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs">
        {premierHubs.map((hub) => (
          <Link
            key={hub.slug}
            href={`/locations/${hub.slug}`}
            className={`px-3 py-2 rounded-xl font-medium transition-colors flex items-center justify-between group border ${
              matchedHub && hub.slug === matchedHub.slug
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-white hover:bg-emerald-50 border-slate-200 text-slate-700 hover:text-emerald-900'
            }`}
          >
            <span className="font-bold text-slate-800 group-hover:text-emerald-900 truncate">{hub.name}</span>
            <span className="text-[10px] text-emerald-700 font-semibold shrink-0 ml-1">{hub.time}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

/**
 * Common Homeowner Symptom to Dedicated Solution Cross-Link Grid
 */
export const RelatedSolutionsBySymptom: React.FC<{
  title?: string;
  subtitle?: string;
}> = ({
  title = "Related Atlanta Plumbing Solutions by Problem Type",
  subtitle = "Direct emergency solutions diagnosed and repaired by Georgia State-Licensed Master Plumbers."
}) => {
  const commonSymptoms = [
    {
      symptom: "Water Pooling Around Water Heater Base",
      likelyCause: "Tank corrosion or failed temperature & pressure relief valve",
      serviceSlug: "water-heater-repair",
      serviceName: "Water Heater Repair",
      guideSlug: "water-heater-leaking-from-bottom-urgent-causes-2026",
      urgency: "High"
    },
    {
      symptom: "Whole House Backing Up into Showers & Toilets",
      likelyCause: "Main sewer line blockage, tree root intrusion, or pipe belly",
      serviceSlug: "sewer-repair",
      serviceName: "Emergency Sewer Repair",
      guideSlug: "what-to-do-when-sewer-backs-up-into-basement",
      urgency: "Emergency"
    },
    {
      symptom: "Unexplained High Water Bill with No Visible Leaks",
      likelyCause: "Concealed underground slab leak or cracked yard main line",
      serviceSlug: "leak-detection",
      serviceName: "Acoustic Leak Detection",
      guideSlug: "high-water-bill-no-visible-leak-causes-diagnosis",
      urgency: "Medium"
    },
    {
      symptom: "Loud Banging / Shuddering When Faucets Turn Off",
      likelyCause: "Water hammer from failed PRV valve exceeding 80 PSI municipal limit",
      serviceSlug: "pipe-repair",
      serviceName: "PRV Valve & Pipe Repair",
      guideSlug: "water-pressure-reducing-valve-prv-failure-signs",
      urgency: "Medium"
    },
    {
      symptom: "Gurgling Sinks When Washing Machine Drains",
      likelyCause: "Blocked roof plumbing vent stack or main drain restriction",
      serviceSlug: "drain-cleaning",
      serviceName: "Hydro-Jetting Drain Cleaning",
      guideSlug: "why-toilet-bubbles-when-shower-drains-atlanta",
      urgency: "Medium"
    },
    {
      symptom: "Rotten Egg / Sulfur Smell in Basement or Yard",
      likelyCause: "Natural gas line micro-leak or dry sewer trap seal breach",
      serviceSlug: "gas-line-repair",
      serviceName: "Gas Line & Sewer Gas Repair",
      guideSlug: "gas-line-leak-safety-and-repair-guide",
      urgency: "Emergency"
    }
  ];

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Problem to Solution Mapping</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {subtitle}
          </p>
        </div>
        <Link
          href="/diagnostics"
          className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 shrink-0 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors"
        >
          <span>Run Diagnostic Tool</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {commonSymptoms.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:border-emerald-300 transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  item.urgency === 'Emergency'
                    ? 'bg-rose-100 text-rose-800'
                    : item.urgency === 'High'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.urgency} Urgency
                </span>
                <span className="text-[11px] font-bold text-emerald-700">
                  Written On-Site Quote
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-emerald-900">
                {item.symptom}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800 font-medium">Root Cause: </strong>
                {item.likelyCause}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs gap-2">
              <Link
                href={`/service/${item.serviceSlug}`}
                className="font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 truncate"
              >
                <span>{item.serviceName}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
              <Link
                href={`/blog/${item.guideSlug}`}
                className="text-[11px] text-slate-500 hover:text-blue-900 underline shrink-0"
              >
                Read Guide
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * Georgia Plumbing Code Compliance & Safety Standard Box
 */
export const GeorgiaCodeStandardsBox: React.FC<{
  topic?: string;
}> = ({ topic = "Residential & Commercial Plumbing" }) => {
  return (
    <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
      <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>Georgia State Plumbing Code &amp; Safety Compliance</span>
      </div>
      <h3 className="text-xl font-bold text-white">
        Why State Licensing &amp; IPC Compliance Matters for {topic}
      </h3>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        Under Georgia Department of Community Affairs regulations and Georgia Rule 120-3-3, all major water heater replacements, sewer line excavations, backflow assemblies, and supply line re-routes require permitting and sign-off by a licensed Georgia Master Plumber (Class II). Unlicensed handyman repairs risk voiding homeowner insurance coverage and create cross-contamination hazards with Atlanta municipal water supplies.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
          <strong className="text-emerald-400 block font-bold text-[11px] uppercase">State Licensing:</strong>
          <span className="text-slate-300">Georgia State-Licensed Master Plumbers</span>
        </div>
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
          <strong className="text-emerald-400 block font-bold text-[11px] uppercase">Building Code:</strong>
          <span className="text-slate-300">2024 International Plumbing Code (IPC)</span>
        </div>
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
          <strong className="text-emerald-400 block font-bold text-[11px] uppercase">Liability Insurance:</strong>
          <span className="text-slate-300">Full Commercial Liability Coverage</span>
        </div>
      </div>
    </section>
  );
};


