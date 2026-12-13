import React from 'react';
import { DollarSign, Clock, ShieldCheck, Award } from 'lucide-react';

export const TrustGuarantees: React.FC = () => {
  const guarantees = [
    {
      icon: DollarSign,
      title: 'Upfront Flat-Rate Pricing',
      desc: 'No hourly rate surprises or hidden overtime fees. We inspect the job and give you a guaranteed fixed written quote before any work begins.'
    },
    {
      icon: Clock,
      title: '24/7 Emergency Dispatch',
      desc: 'Plumbing disasters do not follow office hours. Our mobile Atlanta units are fully stocked and on duty 365 days a year with 30-minute average response.'
    },
    {
      icon: ShieldCheck,
      title: '100% Workmanship Warranty',
      desc: 'All repairs and installations are backed by our 100% satisfaction guarantee. If something is not right, we return and fix it immediately at no cost.'
    },
    {
      icon: Award,
      title: 'Certified Plumbing Experts',
      desc: 'Fully state certified with active liability insurance. Every technician is background-checked, drug-tested, and continuously trained.'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Why Atlanta Trusts Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            The Atlanta Plumbing Guarantee
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:border-blue-900/30 hover:shadow-md transition-all space-y-3"
              >
                <div className="p-3 bg-blue-100 text-blue-900 rounded-xl w-fit">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
