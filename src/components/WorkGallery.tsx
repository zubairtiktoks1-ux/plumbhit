import React from 'react';
import { ShieldCheck, MapPin, CheckCircle2, Wrench, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const WorkGallery: React.FC = () => {
  const galleryItems = [
    {
      id: 'water-heater-repair-work',
      title: 'Water Heater Thermostat & Control Valve Repair',
      location: 'Buckhead, Atlanta GA',
      category: 'Water Heater Service',
      imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Licensed technician calibrating water heater gas control thermostat valve with screwdriver in Atlanta GA',
      description: 'Diagnosed an unstable gas burner and faulty thermostat control valve on a 50-gallon Rheem water heater, replacing the thermocouple and restoring hot water within 45 minutes.',
      tags: ['Gas Control Valve', 'Thermocouple Repair', 'Same-Day Hot Water']
    },
    {
      id: 'kitchen-drain-wrench-repair',
      title: 'Kitchen Sink P-Trap & Garbage Disposal Repair',
      location: 'Midtown, Atlanta GA',
      category: 'Kitchen Plumbing Repair',
      imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Atlanta master plumber using red pipe wrench on P-trap drain pipes under kitchen sink cabinet',
      description: 'Repaired a leaking black PVC P-trap assembly and tightened loose compression couplings under a dual-basin kitchen sink, eliminating under-cabinet water pooling.',
      tags: ['P-Trap Tightening', 'Leak Elimination', 'Clean Up Guarantee']
    },
    {
      id: 'main-line-sewer-jetting',
      title: 'Main Sewer Line Hydro-Jetting & Root Removal',
      location: 'Downtown Atlanta GA',
      category: 'Sewer & Drain Scouring',
      imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Licensed Atlanta plumber in blue uniform operating high-pressure drain cleaning cable into open sewer manhole',
      description: 'Cleared heavy tree root intrusion and mineral grease buildup from a main underground sewer cleanout using high-pressure hydro-jetting equipment.',
      tags: ['Sewer Jetting', 'HD Camera Verification', 'Rooter Service']
    },
    {
      id: 'under-sink-pipe-isolation',
      title: 'Emergency Under-Sink Supply Line Isolation',
      location: 'Sandy Springs, GA',
      category: '24/7 Emergency Dispatch',
      imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Professional plumber wearing tool pouch repairing under-sink water supply lines with pipe wrench',
      description: 'Master plumber equipped with commercial tool pouch isolated a ruptured shutoff valve and replaced damaged stainless steel flexible supply hoses under emergency call.',
      tags: ['Tool Belt Equipped', 'Shutoff Valve Replace', '28-Min Dispatch']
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
