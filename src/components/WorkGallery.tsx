import React from 'react';
import { ShieldCheck, MapPin, CheckCircle2, Wrench, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const WorkGallery: React.FC = () => {
  const galleryItems = [
    {
      id: 'tankless-water-heater',
      title: 'Rheem Tankless Water Heater Installation',
      location: 'Buckhead, Atlanta GA',
      category: 'Water Heater Upgrade',
      imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Licensed master plumber installing a Rheem tankless water heater with clean copper piping and pressure relief valves in Buckhead Atlanta home',
      description: 'Replaced an aging 50-gallon tank unit with an ultra-efficient gas tankless system, delivering continuous hot water and lowering energy costs by 30%.',
      tags: ['Copper Piping', 'Gas Line Hookup', 'Code Compliant']
    },
    {
      id: 'emergency-pipe-repair',
      title: 'Emergency Burst Copper Pipe Repair',
      location: 'Midtown, Atlanta GA',
      category: '24/7 Emergency Service',
      imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Atlanta Plumbing technician repairing a burst copper water line under a kitchen cabinet with soldering torch and brass fittings',
      description: 'Arrived within 28 minutes of emergency call to isolate a ruptured main line, soldering fresh copper joints and restoring water pressure before flood damage spread.',
      tags: ['28-Min Arrival', 'Slab Leak Isolation', '24/7 Dispatch']
    },
    {
      id: 'hydro-jet-drain',
      title: 'Commercial Kitchen Hydro-Jetting',
      location: 'Downtown Atlanta GA',
      category: 'Drain & Sewer Scouring',
      imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Professional plumbing technician operating 4,000 PSI hydro-jetting equipment to clear grease buildup from restaurant main drain line in Downtown Atlanta',
      description: 'Restored full 4-inch drain flow for a high-volume restaurant, scouring grease and mineral scale out of 120 feet of sewer line without downtime.',
      tags: ['4,000 PSI Jetter', 'Video Camera Verification', 'Commercial']
    },
    {
      id: 'bathroom-repiping',
      title: 'Whole-House PEX Repiping Project',
      location: 'Sandy Springs, GA',
      category: 'Repiping & Fixtures',
      imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Master plumber installing commercial-grade PEX water supply lines and thermostatic shower valves during residential bathroom remodel in Sandy Springs',
      description: 'Upgraded corroded 1970s galvanized pipes with premium color-coded PEX lines, eliminating rusty water and stabilizing water pressure across all bathrooms.',
      tags: ['PEX-A Tubing', 'Pressure Balance', '25-Yr Guarantee']
    }
  ];

  return (
    <section className="py-16 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
            <Wrench className="w-4 h-4 text-emerald-400" />
            <span>Atlanta Plumbing On-Site Portfolio</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Real Plumbing Work Across Metro Atlanta
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            See actual completed plumbing projects performed by our Georgia licensed master plumbers. From high-rise condo emergencies in Midtown to whole-house repiping in Sandy Springs.
          </p>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800/80 rounded-3xl border border-slate-700/80 overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-emerald-500/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 bg-slate-950 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Top Location & Category Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-slate-900/90 text-emerald-400 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black border border-slate-700 flex items-center gap-1.5 shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {item.location}
                  </span>

                  <span className="bg-emerald-500 text-slate-950 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-900 text-slate-300 px-3 py-1 rounded-xl text-[11px] font-semibold border border-slate-700/80 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-700/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Georgia Master License #MP209418</span>
                  </div>

                  <a
                    href={`tel:${BUSINESS_INFO.formattedPhone}`}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold py-2.5 px-4 rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-950" />
                    <span>Request Similar Repair</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
