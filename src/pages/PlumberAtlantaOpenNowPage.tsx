import React, { useEffect } from 'react';
import { Link } from 'wouter';
import {
  Phone,
  AlertTriangle,
  Droplets,
  Wrench,
  Flame,
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Waves
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { OPEN_NOW_FAQS } from '../data/openNowFaqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { AEOQuickAnswerBox } from '../components/AEOQuickAnswerBox';
import { updateSEOMetadata } from '../utils/seoHelper';
import { STATIC_ROUTE_SEO } from '../utils/routeSeo';

const ATLANTA_ZONES = [
  {
    region: 'Intown Atlanta',
    links: [
      { name: 'Downtown Atlanta', slug: 'downtown-atlanta' },
      { name: 'Midtown Atlanta', slug: 'midtown-atlanta' },
      { name: 'Buckhead', slug: 'buckhead' },
      { name: 'Virginia-Highland', slug: 'virginia-highland' },
      { name: 'Old Fourth Ward', slug: 'old-fourth-ward' },
      { name: 'Inman Park', slug: 'inman-park' }
    ]
  },
  {
    region: 'DeKalb & East Metro',
    links: [
      { name: 'Decatur', slug: 'decatur' },
      { name: 'Brookhaven', slug: 'brookhaven' },
      { name: 'Dunwoody', slug: 'dunwoody' },
      { name: 'Avondale Estates', slug: 'avondale-estates' },
      { name: 'Candler Park', slug: 'candler-park' }
    ]
  },
  {
    region: 'North Fulton & Cobb',
    links: [
      { name: 'Sandy Springs', slug: 'sandy-springs' },
      { name: 'Roswell', slug: 'roswell' },
      { name: 'Alpharetta', slug: 'alpharetta' },
      { name: 'Marietta', slug: 'marietta' },
      { name: 'Kennesaw', slug: 'kennesaw' },
      { name: 'Smyrna', slug: 'smyrna' }
    ]
  },
  {
    region: 'Gwinnett & South Metro',
    links: [
      { name: 'Peachtree Corners', slug: 'peachtree-corners' },
      { name: 'Duluth', slug: 'duluth' },
      { name: 'Lawrenceville', slug: 'lawrenceville' },
      { name: 'East Point', slug: 'east-point' },
      { name: 'College Park', slug: 'college-park' }
    ]
  }
];

export const PlumberAtlantaOpenNowPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata(STATIC_ROUTE_SEO.plumberOpenNow());
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-xs text-slate-400 flex items-center gap-2 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-emerald-400 font-semibold">Plumber Atlanta Open Now</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-3.5 py-1.5 text-xs text-emerald-300 font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Open Now • 24-Hour &amp; After-Hours Atlanta Dispatch</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Plumber Atlanta Open Now — 24-Hour &amp; Same-Day Local Availability
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                When water is dripping through a kitchen ceiling at 9:30 PM or a main drain backs up right before guests arrive, waiting until tomorrow morning isn&apos;t an option. Finding a plumber in Atlanta open now starts with speaking to a live 24-hour local dispatch line that checks active technician availability near your neighborhood.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Call{' '}
                <a
                  href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                  className="text-emerald-400 font-bold underline underline-offset-4 hover:text-emerald-300"
                >
                  {BUSINESS_INFO.phone}
                </a>{' '}
                right now to confirm live open-now scheduling, describe what is happening in your home or business, and connect with an available licensed local plumber serving Metro Atlanta day, night, and weekends.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                  className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl shadow-lg shadow-emerald-600/25 transition-all active:scale-95 text-base"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS_INFO.phone} Now</span>
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 border border-blue-700 text-white font-bold px-6 py-4 rounded-xl transition-colors text-sm"
                >
                  <span>Free Written Quote</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </Link>
                <Link
                  href="/diagnostics"
                  className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-6 py-4 rounded-xl transition-colors text-sm"
                >
                  <span>30-Second Plumbing Troubleshooter</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xl space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
                  alt="Licensed local plumber loading diagnostic tools and pipe repair fittings into a service truck in Atlanta, GA"
                  className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-slate-800"
                />
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Live 24-Hour &amp; After-Hours Availability
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Skip voicemail trees and check real-time technician availability across Atlanta and surrounding Fulton, DeKalb, Cobb, and Gwinnett neighborhoods by calling{' '}
                    <a
                      href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                      className="text-white font-bold hover:text-emerald-400 underline"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AEO Quick Answer Block for Search & Voice Citations */}
      <section className="py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AEOQuickAnswerBox
            question="How do I reach a licensed plumber open now in Atlanta, GA?"
            directAnswer="Call (877) 549-0728 to confirm live 24-hour, evening, and weekend technician availability across Metro Atlanta. Our dispatch desk matches urgent calls—including burst pipes, overflowing toilets, main sewer backups, water heater leaks, and natural gas odors—with the nearest open Georgia State-Licensed Master Plumber and provides an itemized written on-site estimate before repair work begins."
            estimateScope="Written On-Site Quote"
            responseTime="25–35 Mins (Metro ATL)"
            diyRating="High (Emergency / Professional Required)"
            permitRequired="Depends on Scope"
            expertTip="Locate your home's main water shutoff valve before an emergency happens—most Atlanta crawlspace or basement shutoffs sit where the front water main enters the foundation or near the street meter."
          />
        </div>
      </section>

      {/* Emergency Plumbing Services Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Immediate Plumbing Assistance
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Emergency Plumbing Services in Atlanta
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Active plumbing failures rarely stay contained on their own. What starts as a hairline drip under a cabinet or a slow floor drain can quickly swell subflooring, soak drywall, or shut down bathrooms and kitchens completely. When you need emergency plumbing services in Atlanta, an on-site plumber can step in to isolate the failure, prevent secondary water damage, and walk you through clear repair options before work begins.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Urgent Problems Local Plumbers Handle Today
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Active water leaks behind walls, under sinks, or above ceilings</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Sudden main-line drain blockages affecting multiple fixtures</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Overflowing toilets or failed bathroom shutoff valves</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>No hot water or leaking water heater tanks and relief valves</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Sewer odors or wastewater backing up into showers and tubs</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Natural gas odors, red-tagged meters (<Link href="/service/gas-line-repair" className="text-blue-900 font-semibold underline hover:text-emerald-700">gas leak repair</Link>), or storm <Link href="/service/sump-pump-repair" className="text-blue-900 font-semibold underline hover:text-emerald-700">sump pump failures</Link>
                </span>
              </li>
            </ul>
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left text-xs border-collapse bg-white rounded-xl overflow-hidden border border-slate-200">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[11px] border-b border-slate-200">
                    <th className="py-3 px-3.5">Urgent Issue</th>
                    <th className="py-3 px-3.5">Open-Now Dispatch Window</th>
                    <th className="py-3 px-3.5">First Safety Action</th>
                    <th className="py-3 px-3.5">Direct Service</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3.5 font-bold text-slate-900">Burst Pipe or Active Ceiling Leak</td>
                    <td className="py-3 px-3.5 font-semibold text-emerald-700">25–35 Mins (24/7 Priority)</td>
                    <td className="py-3 px-3.5">Turn main house shutoff valve clockwise</td>
                    <td className="py-3 px-3.5"><Link href="/service/emergency-plumbing" className="text-blue-900 font-bold underline">Emergency Plumbing →</Link></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3.5 font-bold text-slate-900">Main Sewer or Tub Backup</td>
                    <td className="py-3 px-3.5 font-semibold text-emerald-700">25–45 Mins (Night &amp; Weekend)</td>
                    <td className="py-3 px-3.5">Stop running showers, laundry &amp; toilets</td>
                    <td className="py-3 px-3.5"><Link href="/service/drain-cleaning" className="text-blue-900 font-bold underline">Drain &amp; Hydro-Jetting →</Link></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3.5 font-bold text-slate-900">Leaking Water Heater or No Hot Water</td>
                    <td className="py-3 px-3.5 font-semibold text-emerald-700">Same-Day / After-Hours</td>
                    <td className="py-3 px-3.5">Shut cold inlet valve &amp; switch unit off</td>
                    <td className="py-3 px-3.5"><Link href="/service/water-heater-repair" className="text-blue-900 font-bold underline">Water Heater Repair →</Link></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3.5 font-bold text-slate-900">Natural Gas Odor / Red-Tagged Meter</td>
                    <td className="py-3 px-3.5 font-semibold text-red-700">Immediate Dispatch</td>
                    <td className="py-3 px-3.5">Evacuate home &amp; call 911 / utility outside</td>
                    <td className="py-3 px-3.5"><Link href="/service/gas-line-repair" className="text-blue-900 font-bold underline">Gas Leak Repair →</Link></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3.5 font-bold text-slate-900">Overflowing Toilet / Stuck Shutoff</td>
                    <td className="py-3 px-3.5 font-semibold text-emerald-700">Same-Day / Evening</td>
                    <td className="py-3 px-3.5">Lift tank lid &amp; press rubber flapper down</td>
                    <td className="py-3 px-3.5"><Link href="/service/toilet-repair" className="text-blue-900 font-bold underline">Toilet Repair →</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 pt-2">
              Not sure whether to dispatch tonight or book morning service? Read our{' '}
              <Link href="/blog/after-hours-and-weekend-plumber-atlanta-open-now-guide" className="text-blue-800 font-semibold underline hover:text-blue-600">
                24-hour &amp; weekend Atlanta plumber triage guide
              </Link>
              , check our{' '}
              <Link href="/diagnostics" className="text-blue-800 font-semibold underline hover:text-blue-600">
                30-second symptom diagnostic tool
              </Link>
              , or request a{' '}
              <Link href="/quote" className="text-blue-800 font-semibold underline hover:text-blue-600">
                written plumbing estimate
              </Link>{' '}
              at{' '}
              <a
                href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
                className="text-emerald-700 font-bold underline hover:text-emerald-600"
              >
                {BUSINESS_INFO.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Core Emergency Service Categories (Sections 7–12) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 7. Emergency Leak Repair */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full">
                <Droplets className="w-4 h-4" />
                <span>Leak Isolation</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Emergency Leak Repair</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hidden and visible water leaks account for a large share of urgent calls across Atlanta&apos;s older brick ranches, townhomes, and multi-story homes. Municipal water pressure in parts of Metro Atlanta frequently runs high due to elevation changes across Fulton and DeKalb counties, putting extra strain on aging supply lines, pressure reducing valves (PRVs), and brass compression fittings.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                Common Leak Sources in Atlanta Homes
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>
                  <strong>Under-sink supply lines and angle stops:</strong> Braided hoses and multi-turn shutoff valves often split or weep when disturbed.
                </li>
                <li>
                  <strong>Ceiling and wall pinhole leaks:</strong> Corroded copper joints or loose PEX fittings can stain drywall hours before active dripping begins.
                </li>
                <li>
                  <strong>Slab and foundation leaks:</strong> Warm spots on flooring, hissing sounds inside walls, or a spinning street meter when fixtures are off point to an underground line leak.
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/leak-detection" className="text-blue-900 hover:text-blue-700 underline">
                  Explore Water Leak Detection →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>

            {/* 8. Burst Pipe Repair */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-red-700 bg-red-50 px-3 py-1 rounded-full">
                <AlertTriangle className="w-4 h-4" />
                <span>Active Line Breaks</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Burst Pipe Repair</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Georgia winters are mild most of the year, which leaves many crawlspace pipes, garage runs, and exterior hose bibbs vulnerable during sudden overnight freezes. High static water pressure above 80 PSI and shifting Piedmont red clay soil can also split aging galvanized, copper, or polybutylene pipes without warning.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                Signs You Need Immediate Burst Pipe Repair
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Active spraying or pooling water in a crawlspace, basement, or utility closet</li>
                <li>Sharp drop in water flow paired with the sound of running water inside a wall</li>
                <li>Wet yard patches between the street meter box and your home&apos;s main shutoff</li>
              </ul>
              <img
                src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80"
                alt="Plumber inspecting a pressurized copper water line shutoff valve inside an Atlanta basement"
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 mt-2"
              />
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/pipe-repair" className="text-blue-900 hover:text-blue-700 underline">
                  View Pipe Repair Services →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>

            {/* 9. Drain Cleaning and Clogged Drains */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                <Waves className="w-4 h-4" />
                <span>Main &amp; Branch Clearing</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Drain Cleaning and Clogged Drains</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                A single sluggish bathroom sink is inconvenient, but a clogged main drain can stop every shower, washing machine, and toilet in the house at once. Across intown neighborhoods like Virginia-Highland, Decatur, and Inman Park, mature oak and pine roots regularly work into older sewer joints, while kitchen drains choke on solidified cooking grease and soap buildup.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                When a Drain Clog Needs a Plumber Open Now
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Wastewater backs up into a basement tub or shower when another fixture runs</li>
                <li>Multiple drains gurgle or drain slowly at the same time</li>
                <li>Store-bought plungers or small hand snakes fail to clear the blockage—or the backup returns within days</li>
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/drain-cleaning" className="text-blue-900 hover:text-blue-700 underline">
                  See Drain Cleaning in Atlanta →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>

            {/* 10. Emergency Toilet Repair */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full">
                <Wrench className="w-4 h-4" />
                <span>Fixture &amp; Valve Service</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Emergency Toilet Repair</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                A constantly running toilet wastes water, while an overflowing bowl or loose floor seal threatens subfloor framing and ceiling drywall below. If a multi-turn shutoff valve behind the tank is seized or leaking at the stem, homeowners often cannot stop the water cleanly on their own.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">Urgent Toilet Issues Covered</h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Overflowing bowls caused by deep trap or branch-line clogs</li>
                <li>Leaking wax rings or cracked closet flanges seeping water onto tile or wood</li>
                <li>Broken fill valves, snapped handle linkages, or stuck wall shutoff valves that won&apos;t close</li>
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/toilet-repair" className="text-blue-900 hover:text-blue-700 underline">
                  Explore Toilet Repair &amp; Replacement →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>

            {/* 11. Water Heater Repair */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
                <Flame className="w-4 h-4" />
                <span>Tank &amp; Tankless</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Water Heater Repair</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Waking up to cold water—or spotting water pooling inside a garage or basement drain pan—turns into a rush call fast, especially for busy households. Whether your home runs a traditional gas or electric storage tank or a tankless system, a local plumber can inspect whether the fault is a replaceable component or a leaking tank shell.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                Water Heater Symptoms Worth Calling About Right Away
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Water dripping from the bottom of the tank or the temperature-and-pressure (T&amp;P) relief valve</li>
                <li>Gas pilot lights or electronic igniters that refuse to stay lit</li>
                <li>Tripped breakers, burnt heating elements, or sudden lukewarm water</li>
                <li>Loud popping or rumbling noises from heavy mineral sediment buildup</li>
              </ul>
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
                alt="Residential gas water heater expansion tank and brass shutoff valve inspected during an Atlanta service call"
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 mt-2"
              />
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/water-heater-repair" className="text-blue-900 hover:text-blue-700 underline">
                  Read Water Heater Repair Details →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>

            {/* 12. Sewer Line Emergencies */}
            <article className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-full">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>Main Lateral Backups</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Sewer Line Emergencies</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Few plumbing problems disrupt a home faster than a main sewer line backup. Because Atlanta blends historic neighborhoods built on clay or cast-iron laterals with newer suburban developments on shifting red clay, main sewer blockages and offset joints remain one of the most frequent urgent calls in the metro area.
              </p>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                Red Flags of a Main Sewer Backup
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Raw sewage or foul drain odors rising from lowest-level floor drains or tubs</li>
                <li>Toilets bubbling every time the washing machine drains</li>
                <li>Wet, foul-smelling depressions over the front lawn near the main cleanout</li>
              </ul>
              <img
                src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=1200&q=80"
                alt="Plumbing technician setting up heavy-duty drain clearing equipment outside a Metro Atlanta home"
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 mt-2"
              />
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link href="/service/sewer-repair" className="text-blue-900 hover:text-blue-700 underline">
                  Sewer Line Repair →
                </Link>
                <Link href="/service/sewer-line-replacement" className="text-blue-900 hover:text-blue-700 underline">
                  Sewer Line Replacement →
                </Link>
                <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 hover:text-emerald-600">
                  Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 13. 24-Hour & After-Hours Availability */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            <span>After-Hours &amp; Same-Day Scheduling</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            24-Hour Plumbing Availability in Atlanta
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Searching for a 24 hour plumber in Atlanta or an after hours plumber near me usually happens outside normal 9-to-5 business hours—on weeknights, Sunday afternoons, or holiday mornings. Contractor schedules change throughout the day and night based on active emergency dispatches, traffic along I-75, I-85, I-285, and GA-400, and job complexity.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Instead of guessing from static online listings, calling{' '}
            <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-blue-900 font-bold underline">
              {BUSINESS_INFO.phone}
            </a>{' '}
            lets you check live technician availability for your exact Atlanta ZIP code—whether you need urgent after-hours stabilization tonight or the next open same-day arrival window.
          </p>
        </div>
      </section>

      {/* 14. Atlanta Neighborhoods and Service Areas */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Local Atlanta Coverage</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Atlanta Neighborhoods and Service Areas
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Local traffic and neighborhood layout matter when you need a plumber open now near you. Contractors working across Metro Atlanta serve both intown residential corridors and surrounding suburban communities:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ATLANTA_ZONES.map((zone) => (
              <div key={zone.region} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-xs">
                <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
                  {zone.region}
                </h3>
                <ul className="space-y-2 text-sm">
                  {zone.links.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/locations/${item.slug}`}
                        className="text-blue-900 hover:text-emerald-600 font-medium transition-colors flex items-center justify-between"
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-sm text-slate-600">
            View all covered cities on our{' '}
            <Link href="/service-area" className="text-blue-900 font-bold underline hover:text-blue-700">
              Metro Atlanta service areas directory
            </Link>
            , or call{' '}
            <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="text-emerald-700 font-bold underline">
              {BUSINESS_INFO.phone}
            </a>{' '}
            with your address or ZIP code to confirm open dispatch nearby.
          </p>
        </div>
      </section>

      {/* 15 & 16. Why Choose a Qualified Local Plumber + What to Do Before Arrival */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* 15. Why Choose a Qualified Local Plumber */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 sm:p-9 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-full uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Local Standards</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Why Choose a Qualified Local Plumber?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              During a stressful leak or drain backup, hiring an unverified listing can turn a repairable problem into a code violation or repeat failure. Working with a qualified local plumber in Atlanta, GA gives homeowners practical protection:
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Familiarity with Atlanta housing and soil:</strong> From 1920s crawlspaces and cast-iron stacks in intown bungalows to high-pressure slab homes in North Fulton, local plumbers know where failures hide.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Georgia code compliance:</strong> Proper backflow protection, thermal expansion tanks, shutoff valves, and pressure regulation protect fixtures and prevent inspection headaches.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Clear diagnostic communication:</strong> A qualified technician inspects the root cause, explains repair options before starting, and focuses on lasting fixes.
                </span>
              </li>
            </ul>
            <p className="text-xs text-slate-600 pt-2">
              Need non-emergency scheduling? Browse all{' '}
              <Link href="/services" className="text-blue-900 font-semibold underline">
                Atlanta plumbing services
              </Link>{' '}
              or submit a{' '}
              <Link href="/quote" className="text-blue-900 font-semibold underline">
                written estimate request
              </Link>
              .
            </p>
          </div>

          {/* 16. What to Do Before the Plumber Arrives */}
          <div className="bg-slate-900 text-white rounded-3xl p-7 sm:p-9 space-y-5 border border-slate-800">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
              <AlertTriangle className="w-4 h-4" />
              <span>Damage Control Checklist</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              What to Do Before the Plumber Arrives
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-emerald-400">1. Shut Off the Water Supply Safely</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Turn off the fixture shutoff valve clockwise behind the toilet or under the sink. If the valve is stuck or water is leaking inside a wall, shut off your home&apos;s main water valve in the basement, garage, crawlspace, or street meter box.
                </p>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-emerald-400">
                  2. Protect Floors, Belongings, and Electrical Areas
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Move rugs, electronics, and furniture away from pooled water. If water drips near ceiling lights, outlets, or a breaker panel, stay clear of standing water and switch off the affected circuit only if reachable dry-handed.
                </p>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-emerald-400">3. Clear Access and Note Symptoms</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Unlock side gates, clear cabinets, and secure pets. Note which drains backed up together or when hot water stopped. If you smell sulfur or rotten eggs near a gas line, evacuate immediately and call your gas utility from outside first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. FAQs */}
      <FAQAccordion
        faqs={OPEN_NOW_FAQS}
        title="Plumber Atlanta Open Now — Frequently Asked Questions"
        subtitle={`Direct answers on checking live local plumber availability, after-hours dispatch, and urgent steps before a technician arrives. Call ${BUSINESS_INFO.phone} for current scheduling.`}
      />

      {/* 18. Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Need a Plumber in Atlanta Open Now? Call{' '}
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
            >
              {BUSINESS_INFO.phone}
            </a>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Don&apos;t let an active leak, backed-up sewer line, or broken water heater cause avoidable water damage while waiting on email forms. Speak with our Atlanta dispatch desk right now to check live technician availability near you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-emerald-600/25 transition-all active:scale-95 text-base"
            >
              <Phone className="w-5 h-5" />
              <span>Call {BUSINESS_INFO.phone} to Check Availability</span>
            </a>
            <Link
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-4 rounded-xl transition-colors text-sm"
            >
              <span>Request Non-Urgent Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-xs text-slate-400">
            Prefer another contact method? Visit our{' '}
            <Link href="/contact" className="text-emerald-400 underline hover:text-emerald-300">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
};
