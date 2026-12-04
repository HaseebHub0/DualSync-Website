import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
// Home is eager: it is the landing route. Everything else is split out.
import Home from './pages/v3/Home';
import { track } from './lib/analytics';
import WhatsAppChat from './components/v3/WhatsAppChat';
import LeakPopup from './components/v3/LeakPopup';
import SiteFx from './components/v3/SiteFx';
import LatticeLoader from './components/LatticeLoader';

const Services = React.lazy(() => import('./pages/v3/Services'));
const Projects = React.lazy(() => import('./pages/v3/Projects'));
const PafoodCaseStudy = React.lazy(() => import('./pages/v3/PafoodCaseStudy'));
const Process = React.lazy(() => import('./pages/v3/Process'));
const About = React.lazy(() => import('./pages/v3/About'));
const Journal = React.lazy(() => import('./pages/v3/Journal'));
const JournalPost = React.lazy(() => import('./pages/v3/JournalPost'));
const Careers = React.lazy(() => import('./pages/v3/Careers'));
const ErpPakistan = React.lazy(() => import('./pages/v3/ErpPakistan'));
const Automations = React.lazy(() => import('./pages/v3/Automations'));
const OfferPage = React.lazy(() => import('./pages/v3/OfferPage'));
const OrderBooker = React.lazy(() => import('./pages/v3/OrderBooker'));
const ErpPrice = React.lazy(() => import('./pages/v3/ErpPrice'));
const WhatsappBusinessApi = React.lazy(() => import('./pages/v3/WhatsappBusinessApi'));
const N8nPakistan = React.lazy(() => import('./pages/v3/N8nPakistan'));
const AiReceptionistPakistan = React.lazy(() => import('./pages/v3/AiReceptionistPakistan'));
const MobileAppPakistan = React.lazy(() => import('./pages/v3/MobileAppPakistan'));
const SaasMvp = React.lazy(() => import('./pages/v3/SaasMvp'));
const Contact = React.lazy(() => import('./pages/v3/Contact'));
const LeakCheck = React.lazy(() => import('./pages/v3/LeakCheck'));
const Restaurants = React.lazy(() => import('./pages/v3/Restaurants'));
import CookieBanner from './components/v3/CookieBanner';
const Privacy = React.lazy(() => import('./pages/v3/Legal').then((m) => ({ default: m.Privacy })));
const Terms = React.lazy(() => import('./pages/v3/Legal').then((m) => ({ default: m.Terms })));
const NotFound = React.lazy(() => import('./pages/v3/NotFound'));
// Private message inbox (not linked anywhere public; noindex via netlify.toml).
const AdminRoute = React.lazy(() => import('./pages/v3/AdminRoute'));

/** Start every route at the top, like a normal page load. */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    track('pageview');
  }, [pathname]);
  return null;
};

/** Height-stable fallback so lazy routes cannot shift layout. */
const RouteFallback: React.FC = () => (
  <div className="v3-route-wait">
    <LatticeLoader label="Loading page" pattern="ripple" grid={3} color="#122017" glow={false} />
  </div>
);

// BrowserRouter: real paths are crawlable; netlify.toml has the SPA fallback.
const App: React.FC = () => (
  <BrowserRouter>
    <ScrollToTop />
    <a href="#main" className="v3-skip">Skip to content</a>
    <main id="main" tabIndex={-1}>
      <React.Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/pafood-case-study" element={<PafoodCaseStudy />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/erp-software-pakistan" element={<ErpPakistan />} />
          <Route path="/ai-automations" element={<Automations />} />
          <Route path="/order-booker-app" element={<OrderBooker />} />
          <Route path="/erp-software-price-pakistan" element={<ErpPrice />} />
          <Route path="/ai-voice-agent" element={<OfferPage path="/ai-voice-agent" />} />
          <Route path="/whatsapp-automation" element={<OfferPage path="/whatsapp-automation" />} />
          <Route path="/whatsapp-business-api-pakistan" element={<WhatsappBusinessApi />} />
          <Route path="/n8n-automation-pakistan" element={<N8nPakistan />} />
          <Route path="/ai-receptionist-pakistan" element={<AiReceptionistPakistan />} />
          <Route path="/mobile-app-development-pakistan" element={<MobileAppPakistan />} />
          <Route path="/saas-mvp-development" element={<SaasMvp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/leak-check" element={<LeakCheck />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/admin" element={<AdminRoute />} />
          {/* Old URLs from the previous site (also 301'd in netlify.toml). */}
          <Route path="/work" element={<Navigate to="/projects" replace />} />
          <Route path="/blog" element={<Navigate to="/journal" replace />} />
          <Route path="/blog/*" element={<Navigate to="/journal" replace />} />
          <Route path="/hire-n8n-expert" element={<Navigate to="/n8n-automation-pakistan" replace />} />
          <Route path="/ai-receptionist" element={<Navigate to="/ai-receptionist-pakistan" replace />} />
          <Route path="/ai-dental-receptionist" element={<Navigate to="/ai-receptionist-pakistan" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </React.Suspense>
    </main>
    {/* Client-only (renders null until mounted), so hydration is unaffected. */}
    <WhatsAppChat />
    <LeakPopup />
    <SiteFx />
    <CookieBanner />
  </BrowserRouter>
);

export default App;
