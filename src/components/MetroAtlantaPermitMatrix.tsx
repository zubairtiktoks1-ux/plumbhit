import React from 'react';
import { Link } from 'wouter';
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  Phone,
  Scale,
  ShieldAlert,
  Building2,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import {
  PERMIT_MATRIX_LAST_VERIFIED,
  PERMIT_DISCLAIMER,
  STATE_BASELINE,
  PERMIT_MATRIX_ROWS,
  FULTON_COUNTY_NOTE
} from '../data/metroAtlantaPermitMatrix';

function getCellTone(value: string): string {
  const lower = value.toLowerCase();
  if (lower.startsWith('confirm locally')) {
    return 'bg-amber-50 text-amber-900 border-amber-200/70 font-semibold';
  }
  if (lower.startsWith('exempt')) {
    return 'bg-emerald-50 text-emerald-900 border-emerald-200/70 font-semibold';
  }
  if (lower.startsWith('fee listed') || lower.startsWith('per-fixture')) {
    return 'bg-blue-50 text-blue-900 border-blue-200/70 font-semibold';
  }
  return 'bg-white text-slate-800';
}

export const MetroAtlantaPermitMatrix: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* 1. Intro — Who This Helps */}
      <section
        id="metro-atlanta-permit-matrix"
        aria-labelledby="permit-matrix-intro-heading"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" />
            <span>Metro Atlanta Permit Matrix</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Last verified: {PERMIT_MATRIX_LAST_VERIFIED}</span>
          </span>
        </div>

        <h2
          id="permit-matrix-intro-heading"
          className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight"
        >
          Atlanta &amp; Metro Atlanta Plumbing Permit Requirements by County
        </h2>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          This guide helps <strong>Metro Atlanta homeowners, landlords, and contractors</strong> quickly check whether planned or urgent plumbing work—including{' '}
          <Link href="/service/water-heater-installation" className="text-blue-900 font-semibold underline hover:text-emerald-700">
            water heater installation
          </Link>
          ,{' '}
          <Link href="/service/sewer-repair" className="text-blue-900 font-semibold underline hover:text-emerald-700">
            sewer repair
          </Link>
          ,{' '}
          <Link href="/service/gas-line-repair" className="text-blue-900 font-semibold underline hover:text-emerald-700">
            gas line work
          </Link>
          , repiping, adding or swapping fixtures, or drain replacement—requires a permit by jurisdiction.
        </p>
      </section>

      {/* 2. Jurisdiction Warning Box */}
      <aside
        aria-label="Jurisdiction and Permitting Authority Disclaimer"
        className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5"
      >
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <p className="font-black uppercase tracking-wider text-xs text-amber-800">
            City vs. Unincorporated County — Check Your Permitting Authority First
          </p>
          <p>{PERMIT_DISCLAIMER}</p>
        </div>
      </aside>

      {/* 3. Georgia State Baseline */}
      <section
        id="georgia-state-baseline"
        aria-labelledby="state-baseline-heading"
        className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg space-y-5"
      >
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <Scale className="w-4 h-4" />
          <span>Georgia State Baseline</span>
        </div>
        <h2 id="state-baseline-heading" className="text-xl sm:text-2xl font-black text-white">
          Statewide Licensing &amp; Code Rules Behind Local Permits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1.5">
            <h3 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">
              Licensing &amp; Homeowner Exemption
            </h3>
            <p className="text-slate-200 leading-relaxed">{STATE_BASELINE.licensingLaw}</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1.5">
            <h3 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">
              Model Plumbing Code
            </h3>
            <p className="text-slate-200 leading-relaxed">{STATE_BASELINE.codeAdoption}</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1.5">
            <h3 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">
              Why Rules Vary by County &amp; City
            </h3>
            <p className="text-slate-200 leading-relaxed">{STATE_BASELINE.localAuthority}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          <span className="text-slate-400 font-semibold">Official State Sources:</span>
          {STATE_BASELINE.sources.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold underline"
            >
              <span>{src.label}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </section>

      {/* 4. Responsive HTML Matrix Table (SSR-rendered) */}
      <section
        id="permit-comparison-table"
        aria-labelledby="permit-table-heading"
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 sm:p-8 pb-4 space-y-2 border-b border-slate-100">
          <h2 id="permit-table-heading" className="text-xl sm:text-2xl font-black text-slate-900">
            Side-by-Side Permit Matrix (9 Metro Atlanta Jurisdictions)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Scroll horizontally on smaller screens to compare all seven plumbing work categories. Cells marked{' '}
            <strong>Confirm locally</strong> indicate unverified or conflicting rules—verify directly with the permitting office before starting work. Fulton County is omitted as a table row; see note below.
          </p>
        </div>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable Metro Atlanta plumbing permit matrix">
          <table className="w-full min-w-[960px] text-left text-xs border-collapse">
            <caption className="sr-only">
              Metro Atlanta plumbing permit requirements by county and city as of {PERMIT_MATRIX_LAST_VERIFIED}.
            </caption>
            <thead>
              <tr className="bg-slate-900 text-white text-[11px] uppercase tracking-wider">
                <th scope="col" className="sticky left-0 z-20 bg-slate-900 py-3.5 px-4 font-bold border-b border-r border-slate-700 min-w-[155px]">
                  Jurisdiction
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700">
                  Water heater
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700">
                  Sewer
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700">
                  Gas line
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700 min-w-[155px]">
                  Repiping
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700">
                  Adding fixtures
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-r border-slate-700 min-w-[205px]">
                  Like-for-like fixture
                </th>
                <th scope="col" className="py-3.5 px-3 font-bold border-b border-slate-700">
                  Drain replacement
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {PERMIT_MATRIX_ROWS.map((row) => (
                <tr key={row.id} className="align-top">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-slate-50 py-3.5 px-4 font-bold text-slate-900 border-r border-slate-200 whitespace-nowrap"
                  >
                    <span className="block">{row.jurisdiction}</span>
                    {row.sublabel && (
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        {row.sublabel}
                      </span>
                    )}
                  </th>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.waterHeater)}`}>
                    {row.waterHeater}
                  </td>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.sewer)}`}>
                    {row.sewer}
                  </td>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.gasLine)}`}>
                    {row.gasLine}
                  </td>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.repiping)}`}>
                    {row.repiping}
                  </td>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.addingFixtures)}`}>
                    {row.addingFixtures}
                  </td>
                  <td className={`py-3.5 px-3 border-r border-slate-200 leading-snug ${getCellTone(row.likeForLikeFixture)}`}>
                    {row.likeForLikeFixture}
                  </td>
                  <td className={`py-3.5 px-3 leading-snug ${getCellTone(row.drainReplacement)}`}>
                    {row.drainReplacement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-2">
          <span>
            Last verified: <strong>{PERMIT_MATRIX_LAST_VERIFIED}</strong>
          </span>
          <span>Repiping rule phrased as cited in county/city alter-or-replace provisions.</span>
        </div>
      </section>

      {/* 5. Per-Jurisdiction Notes, Fees & Source Links */}
      <section
        id="jurisdiction-permit-notes"
        aria-labelledby="jurisdiction-notes-heading"
        className="space-y-4"
      >
        <div className="space-y-1">
          <h2 id="jurisdiction-notes-heading" className="text-xl sm:text-2xl font-black text-slate-900">
            Per-Jurisdiction Fees, Applicant Rules &amp; Official Portals
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Fee figures appear only where verified from a date-stamped schedule or application. Where sources omit or conflict on fees, no dollar amounts are published.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PERMIT_MATRIX_ROWS.map((row) => (
            <article
              key={row.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <h3 className="text-base font-black text-slate-900">{row.jurisdiction}</h3>
                  {row.sublabel && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {row.sublabel}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Fees:</strong> {row.feeNote}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Who may apply:</strong> {row.whoMayApply}
                </p>
                {row.additionalNote && (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">Notes:</strong> {row.additionalNote}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                {row.sources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-900 hover:text-emerald-700 font-semibold underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            </article>
          ))}

          {/* Fulton County — Note Only (NO Matrix Row) */}
          <article className="bg-slate-50 border border-slate-300 rounded-2xl p-5 shadow-xs space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                <h3 className="text-base font-black text-slate-900">{FULTON_COUNTY_NOTE.heading}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Note Only
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{FULTON_COUNTY_NOTE.body}</p>
            </div>
            <div className="pt-2 border-t border-slate-200 text-xs">
              <a
                href={FULTON_COUNTY_NOTE.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-900 hover:text-emerald-700 font-semibold underline"
              >
                <span>{FULTON_COUNTY_NOTE.source.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Emergency-Repair Callout */}
      <section
        id="emergency-plumbing-permits"
        aria-labelledby="emergency-permit-heading"
        className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-800">
          <ShieldAlert className="w-4 h-4" />
          <span>Emergency Plumbing Repairs &amp; Safety</span>
        </div>
        <h2 id="emergency-permit-heading" className="text-xl sm:text-2xl font-black text-slate-900">
          Active Leak or Gas Hazard? Shut Off Water or Gas First
        </h2>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
          Do not delay shutting off water or gas for safety while waiting on permit paperwork. Verified local emergency permit timelines differ by county—do not generalize Cherokee or Fayette rules to other jurisdictions:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <span>
              <strong>Cherokee County:</strong> a licensed plumber may replace a water heater in an emergency and obtain the permit within <strong>72 hours</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <span>
              <strong>Fayette County:</strong> emergency permit due the <strong>next business day</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <span>
              <strong>All other jurisdictions listed above:</strong> confirm emergency and retroactive permit rules locally before or after urgent work.
            </span>
          </li>
        </ul>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call 24/7 Dispatch: {BUSINESS_INFO.phone}</span>
          </a>
          <Link
            href="/service/emergency-plumbing"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-blue-900 border border-slate-300 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
          >
            <span>24/7 Emergency Plumbing</span>
          </Link>
          <Link
            href="/plumber-atlanta-open-now"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-emerald-800 border border-emerald-300 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
          >
            <span>Plumber Atlanta Open Now</span>
          </Link>
        </div>
      </section>

      {/* 7. Service & Quote CTA + Repeated Disclaimer */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black">
            Need Permitted Plumbing Help in Metro Atlanta?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Request a free written quote online or call our 24/7 dispatch line. Explore specific services below:
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 text-xs font-bold">
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-xl shadow-md transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Request Free Written Quote</span>
          </Link>
          <a
            href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
            className="inline-flex items-center gap-1.5 bg-white text-slate-900 hover:bg-slate-100 px-5 py-3 rounded-xl shadow-md transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            <span>Call {BUSINESS_INFO.phone}</span>
          </a>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-emerald-400 font-semibold">
          <Link href="/service/water-heater-repair" className="hover:underline">
            Water Heater Repair
          </Link>
          <Link href="/service/water-heater-installation" className="hover:underline">
            Water Heater Installation
          </Link>
          <Link href="/service/sewer-repair" className="hover:underline">
            Sewer Repair
          </Link>
          <Link href="/service/gas-line-repair" className="hover:underline">
            Gas Line Repair
          </Link>
          <Link href="/service/emergency-plumbing" className="hover:underline">
            Emergency Plumbing
          </Link>
          <Link href="/plumber-atlanta-open-now" className="hover:underline">
            Plumber Atlanta Open Now
          </Link>
        </div>
        <p className="text-[11px] text-slate-300 border-t border-slate-700 pt-4 leading-relaxed">
          <strong className="text-white">Disclaimer:</strong> {PERMIT_DISCLAIMER}{' '}
          <strong>Last verified: {PERMIT_MATRIX_LAST_VERIFIED}.</strong>
        </p>
      </section>
    </div>
  );
};
