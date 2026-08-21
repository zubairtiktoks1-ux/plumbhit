import React, { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { MapPin, Search, Clock, ArrowRight, Phone } from 'lucide-react';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { updateSEOMetadata } from '../utils/seoHelper';
import { generateLocalBusinessSchema } from '../utils/schemaGenerator';

export const LocationsIndexPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    updateSEOMetadata({
      title: 'Plumber Service Areas & Nationwide Dispatch | All 50 States',
      description: 'Find licensed emergency plumbers in your neighborhood or city nationwide. 24/7 rapid dispatch across all 50 US states, with dedicated local response teams in major metropolitan zones.',
      canonicalUrl: 'https://atlantaplumbings.com/service-area',
      schemas: [generateLocalBusinessSchema()]
    });
  }, []);

  const filtered = NEIGHBORHOODS_DATA.filter((nh) => {
    const term = searchTerm.toLowerCase();
    return (
      nh.name.toLowerCase().includes(term) ||
      nh.county.toLowerCase().includes(term) ||
      nh.zipCodes.some((z) => z.includes(term))
    );
  });

  return (
    <main className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Nationwide Coverage • All 50 States
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Nationwide Emergency Plumbing Dispatch & Service Zones
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our nationwide network of certified master plumbers provides 24/7 emergency dispatch and flat-rate plumbing services across all 50 US states. Search your local area or zip code below.
          </p>

          {/* Search Box */}
          <div className="max-w-md mx-auto pt-2">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search city, neighborhood, or 5-digit zip code..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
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
                  Plumber {nh.name}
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
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl text-center flex items-center justify-center gap-1"
                >
                  <span>Zone Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`tel:${BUSINESS_INFO.formattedPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl text-center shadow-md flex items-center gap-1 shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
