import React, { useState } from 'react';
import { Link } from 'wouter';
import { MapPin, Search, Clock, ChevronRight, Shield } from 'lucide-react';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';

export const NeighborhoodSelector: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNeighborhoods = NEIGHBORHOODS_DATA.filter((nh) => {
    const term = searchTerm.toLowerCase();
    return (
      nh.name.toLowerCase().includes(term) ||
      nh.county.toLowerCase().includes(term) ||
      nh.zipCodes.some((z) => z.includes(term))
    );
  });

  return (
    <section className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Metro Atlanta Coverage • {NEIGHBORHOODS_DATA.length} Service Hubs
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Metro Atlanta Dispatch & Local Neighborhood Hubs
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            We provide 24/7 licensed plumbing dispatch across Fulton, DeKalb, Cobb, and Gwinnett counties, with dedicated rapid-response mobile master plumber units stationed throughout Metro Atlanta. Search your neighborhood, county, or zip code below.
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

        {/* Neighborhood Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredNeighborhoods.map((nh) => (
            <Link
              key={nh.slug}
              href={`/locations/${nh.slug}`}
              className="bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 transition-all duration-200 group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {nh.county}
                  </span>
                  <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded-full border border-slate-800">
                    {nh.averageResponseTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  Plumber {nh.name}
                </h3>

                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {nh.intro}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-emerald-400">
                <span>View Service Details</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
