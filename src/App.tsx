import React, { useEffect } from 'react';
import { Route, Switch, useLocation, useRoute, Redirect } from 'wouter';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyCallBar } from './components/MobileStickyCallBar';

// Pages
import { HomePage } from './pages/HomePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { LocationsIndexPage } from './pages/LocationsIndexPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { AboutPage } from './pages/AboutPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { EditorialStandardsPage } from './pages/EditorialStandardsPage';
import { QuotePage } from './pages/QuotePage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { PlumberAtlantaOpenNowPage } from './pages/PlumberAtlantaOpenNowPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ServiceSlugRedirect() {
  const [, params] = useRoute<{ slug: string }>('/services/:slug');
  return <Redirect to={params?.slug ? `/service/${params.slug}` : '/services'} replace />;
}

function LocationSlugRedirect() {
  const [, params1] = useRoute<{ slug: string }>('/location/:slug');
  const [, params2] = useRoute<{ slug: string }>('/service-area/:slug');
  const slug = params1?.slug || params2?.slug;
  return <Redirect to={slug ? `/locations/${slug}` : '/service-area'} replace />;
}

function BlogSlugRedirect() {
  const [, p1] = useRoute<{ slug: string }>('/posts/:slug');
  const [, p2] = useRoute<{ slug: string }>('/post/:slug');
  const [, p3] = useRoute<{ slug: string }>('/articles/:slug');
  const [, p4] = useRoute<{ slug: string }>('/article/:slug');
  const slug = p1?.slug || p2?.slug || p3?.slug || p4?.slug;
  return <Redirect to={slug ? `/blog/${slug}` : '/blog'} replace />;
}

export function App() {
  const [location] = useLocation();

  useEffect(() => {
    // Send GA4 page view on route transition
    if (typeof window !== 'undefined' && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('config', 'G-MFD21G5SDN', {
        page_path: location,
      });
    }
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* Header with Navigation and Announcement Bar */}
      <Header />

      {/* Main Content Area */}
      <div className="flex-1">
        <Switch>
          <Route path="/">
            <HomePage />
          </Route>

          <Route path="/home">
            <Redirect to="/" replace />
          </Route>

          <Route path="/index.html">
            <Redirect to="/" replace />
          </Route>

          <Route path="/quote">
            <QuotePage />
          </Route>

          <Route path="/free-quote">
            <Redirect to="/quote" replace />
          </Route>

          <Route path="/free-estimate">
            <Redirect to="/quote" replace />
          </Route>

          <Route path="/estimate">
            <Redirect to="/quote" replace />
          </Route>

          <Route path="/pricing">
            <Redirect to="/quote" replace />
          </Route>

          <Route path="/rates">
            <Redirect to="/quote" replace />
          </Route>

          <Route path="/diagnostics">
            <DiagnosticPage />
          </Route>

          <Route path="/diagnostic-tool">
            <Redirect to="/diagnostics" replace />
          </Route>

          <Route path="/diagnostics-tool">
            <Redirect to="/diagnostics" replace />
          </Route>

          <Route path="/troubleshooter">
            <Redirect to="/diagnostics" replace />
          </Route>

          <Route path="/services">
            <ServicesIndexPage />
          </Route>

          <Route path="/emergency">
            <Redirect to="/service/emergency-plumbing" replace />
          </Route>

          <Route path="/emergency/">
            <Redirect to="/service/emergency-plumbing" replace />
          </Route>

          <Route path="/service">
            <Redirect to="/services" replace />
          </Route>

          <Route path="/services/plumber-atlanta-open-now">
            <Redirect to="/plumber-atlanta-open-now" replace />
          </Route>

          <Route path="/services/:slug">
            <ServiceSlugRedirect />
          </Route>

          <Route path="/service/plumber-atlanta-open-now">
            <Redirect to="/plumber-atlanta-open-now" replace />
          </Route>

          <Route path="/service/:slug">
            <ServiceDetailPage />
          </Route>

          <Route path="/plumber-atlanta">
            <Redirect to="/plumber-atlanta-open-now" replace />
          </Route>

          <Route path="/plumber-atlanta/">
            <Redirect to="/plumber-atlanta-open-now" replace />
          </Route>

          <Route path="/plumber-atlanta-open-now">
            <PlumberAtlantaOpenNowPage />
          </Route>

          <Route path="/plumber-atlanta-open-now/">
            <Redirect to="/plumber-atlanta-open-now" replace />
          </Route>

          <Route path="/service-area">
            <LocationsIndexPage />
          </Route>

          <Route path="/service-areas">
            <Redirect to="/service-area" replace />
          </Route>

          <Route path="/areas">
            <Redirect to="/service-area" replace />
          </Route>

          <Route path="/coverage">
            <Redirect to="/service-area" replace />
          </Route>

          <Route path="/locations">
            <Redirect to="/service-area" replace />
          </Route>

          <Route path="/location/:slug">
            <LocationSlugRedirect />
          </Route>

          <Route path="/service-area/:slug">
            <LocationSlugRedirect />
          </Route>

          <Route path="/locations/midtown">
            <Redirect to="/locations/midtown-atlanta" replace />
          </Route>

          <Route path="/locations/midtown/">
            <Redirect to="/locations/midtown-atlanta" replace />
          </Route>

          <Route path="/locations/:slug">
            <LocationDetailPage />
          </Route>

          <Route path="/about">
            <AboutPage />
          </Route>

          <Route path="/blog">
            <BlogIndexPage />
          </Route>

          <Route path="/blog/:slug">
            <BlogDetailPage />
          </Route>

          <Route path="/posts/:slug">
            <BlogSlugRedirect />
          </Route>

          <Route path="/post/:slug">
            <BlogSlugRedirect />
          </Route>

          <Route path="/articles/:slug">
            <BlogSlugRedirect />
          </Route>

          <Route path="/article/:slug">
            <BlogSlugRedirect />
          </Route>

          <Route path="/posts">
            <Redirect to="/blog" replace />
          </Route>

          <Route path="/articles">
            <Redirect to="/blog" replace />
          </Route>

          <Route path="/news">
            <Redirect to="/blog" replace />
          </Route>

          <Route path="/contact">
            <ContactPage />
          </Route>

          <Route path="/privacy">
            <PrivacyPage />
          </Route>

          <Route path="/terms">
            <TermsPage />
          </Route>

          <Route path="/editorial-standards">
            <EditorialStandardsPage />
          </Route>

          <Route path="/editorial-policy">
            <Redirect to="/editorial-standards" replace />
          </Route>

          {/* Fallback 404 Route */}
          <Route>
            <NotFoundPage />
          </Route>
        </Switch>
      </div>

      {/* Footer with Business Details */}
      <Footer />

      {/* Mobile Sticky CTA Call Bar */}
      <MobileStickyCallBar />
    </div>
  );
}

export default App;
