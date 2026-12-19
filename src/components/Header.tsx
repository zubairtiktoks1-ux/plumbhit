import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Phone, ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';

export const Header: React.FC = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesHover, setIsServicesHover] = useState(false);
  const [isAreasHover, setIsAreasHover] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Emergency Bar */}
      <div className="bg-emerald-600 text-white py-2 px-4 sm:px-8 flex justify-between items-center text-xs font-bold uppercase tracking-widest">
        <span className="truncate">24/7 Emergency Plumbing Services in Metro Atlanta • 25–35 Min Dispatch</span>
        <a href={`tel:+1${BUSINESS_INFO.formattedPhone}`} className="flex items-center gap-2 shrink-0 hover:text-emerald-100">
          <Phone className="w-3.5 h-3.5" />
          <span>{BUSINESS_INFO.phone}</span>
        </a>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8 py-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-white font-black italic text-xl shadow-md group-hover:scale-105 transition-transform">
            AP
          </div>
          <div>
            <span className="text-base sm:text-lg font-bold leading-none text-blue-900 uppercase tracking-tighter block">
              Atlanta Plumbing Services
            </span>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5">
              Georgia Licensed • 24/7
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link
            href="/"
            className={`transition-colors py-1 ${
              location === '/' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative py-1"
            onMouseEnter={() => setIsServicesHover(true)}
            onMouseLeave={() => setIsServicesHover(false)}
          >
            <button
              className={`flex items-center gap-1 transition-colors ${
                location.startsWith('/service') ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
              }`}
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            <div
              className={`absolute top-full left-0 w-[560px] bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50 space-y-2 transition-opacity duration-150 ${
                isServicesHover ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
              }`}
            >
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1 border-b border-slate-100 flex items-center justify-between">
                  <span>Atlanta Plumbing Services</span>
                  <span className="text-emerald-600">{SERVICES_DATA.length} Services + 24h Open Now</span>
                </div>
                <Link
                  href="/plumber-atlanta-open-now"
                  className="px-3 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-colors flex items-center justify-between"
                >
                  <span>Plumber Atlanta Open Now (24-Hour &amp; After-Hours)</span>
                  <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full">Live Line</span>
                </Link>
                <div className="grid grid-cols-2 gap-1">
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/service/${service.slug}`}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{service.title.replace(' Atlanta GA', '')}</span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="block text-center text-xs font-bold text-blue-900 hover:text-blue-700 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
                >
                  View All {SERVICES_DATA.length} Services →
                </Link>
            </div>
          </div>

          {/* Service Areas Dropdown */}
          <div
            className="relative py-1"
            onMouseEnter={() => setIsAreasHover(true)}
            onMouseLeave={() => setIsAreasHover(false)}
          >
            <button
              className={`flex items-center gap-1 transition-colors ${
                location.startsWith('/locations') || location === '/service-area' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
              }`}
            >
              <span>Service Areas</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            <div
              className={`absolute top-full left-0 w-[640px] bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50 space-y-2 transition-opacity duration-150 ${
                isAreasHover ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
              }`}
            >
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1 border-b border-slate-100 flex items-center justify-between">
                  <span>Atlanta Neighborhoods &amp; Suburbs</span>
                  <span className="text-emerald-600">{NEIGHBORHOODS_DATA.length} Locations</span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {NEIGHBORHOODS_DATA.map((nh) => (
                    <Link
                      key={nh.slug}
                      href={`/locations/${nh.slug}`}
                      className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate group-hover:translate-x-0.5 transition-transform">{nh.name}</span>
                      <span className="text-[10px] text-slate-400 shrink-0 ml-1">{nh.county.replace(' County', '')}</span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/service-area"
                  className="block text-center text-xs font-bold text-blue-900 hover:text-blue-700 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
                >
                  View All {NEIGHBORHOODS_DATA.length} Service Zones →
                </Link>
            </div>
          </div>

          <Link
            href="/about"
            className={`transition-colors py-1 ${
              location === '/about' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            About Us
          </Link>

          <Link
            href="/blog"
            className={`transition-colors py-1 ${
              location.startsWith('/blog') ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            Blog & Guides
          </Link>

          <Link
            href="/diagnostics"
            className={`transition-colors py-1 ${
              location === '/diagnostics' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            Diagnostics
          </Link>

          <Link
            href="/quote"
            className={`transition-colors py-1 ${
              location === '/quote' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            Request Quote
          </Link>

          <Link
            href="/contact"
            className={`transition-colors py-1 ${
              location === '/contact' ? 'text-blue-900 border-b-2 border-blue-900 font-bold' : 'hover:text-blue-900'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Call CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/quote"
            className="bg-blue-900 hover:bg-blue-800 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95"
          >
            Request Quote
          </Link>
          <a
            href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>Call: {BUSINESS_INFO.phone}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-slate-700 hover:text-blue-900 p-2 rounded-xl bg-slate-100 border border-slate-200"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-fade-in">
          <div className="pb-3 border-b border-slate-200">
            <a
              href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
              className="w-full bg-emerald-600 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 text-center shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
            </a>
          </div>

          <div className="space-y-1 font-semibold text-sm">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Home
            </Link>
            <Link
              href="/plumber-atlanta-open-now"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
            >
              Plumber Open Now (24-Hour)
            </Link>
            <Link
              href="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Plumbing Services
            </Link>
            <Link
              href="/service-area"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Service Areas
            </Link>
            <Link
              href="/quote"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Request Quote
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              About Us
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Blog & Weekly Guides
            </Link>
            <Link
              href="/diagnostics"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Interactive Diagnostic Tool
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-900"
            >
              Contact Us & Location
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
