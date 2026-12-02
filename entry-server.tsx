/**
 * Build-time renderer used by scripts/prerender.mjs.
 *
 * Every public route is rendered to static HTML so crawlers and AI answer
 * engines that do not run JavaScript still get the full page. Pages are
 * imported eagerly here (the browser bundle lazy-loads them).
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/v3/Home';
import Services from './pages/v3/Services';
import Projects from './pages/v3/Projects';
import PafoodCaseStudy from './pages/v3/PafoodCaseStudy';
import Process from './pages/v3/Process';
import About from './pages/v3/About';
import Journal from './pages/v3/Journal';
import JournalPost from './pages/v3/JournalPost';
import Careers from './pages/v3/Careers';
import Contact from './pages/v3/Contact';
import LeakCheck from './pages/v3/LeakCheck';
import Restaurants from './pages/v3/Restaurants';
import ErpPakistan from './pages/v3/ErpPakistan';
import Automations from './pages/v3/Automations';
import OfferPage from './pages/v3/OfferPage';
import OrderBooker from './pages/v3/OrderBooker';
import ErpPrice from './pages/v3/ErpPrice';
import WhatsappBusinessApi from './pages/v3/WhatsappBusinessApi';
import N8nPakistan from './pages/v3/N8nPakistan';
import AiReceptionistPakistan from './pages/v3/AiReceptionistPakistan';
import MobileAppPakistan from './pages/v3/MobileAppPakistan';
import SaasMvp from './pages/v3/SaasMvp';
import NotFound from './pages/v3/NotFound';
import { Privacy, Terms } from './pages/v3/Legal';
import {
  ALL_SEO, SITE, OG_IMAGE, FAQ, HOME_FAQ, PK_FAQ, ORDER_FAQ, PRICE_FAQ, RECEPTIONIST_FAQ, SERVICES, SITE_SCHEMA,
} from './data/seo';
import { AI_AGENTS_FAQ, MOBILE_FAQ, SAAS_FAQ } from './data/serviceFaqs';
import { RESTAURANT_FAQ } from './data/restaurants';
import { OFFERS } from './data/offers';
import { POSTS } from './data/journal';
import { CLIENT, SHOW_CLIENT_NAME } from './data/siteFlags';
import { BUSINESS_FLOWS, ENGINEERING_FLOW } from './data/workflows';

export {
  ALL_SEO, SITE, OG_IMAGE, FAQ, HOME_FAQ, PK_FAQ, ORDER_FAQ, PRICE_FAQ, RECEPTIONIST_FAQ,
  RESTAURANT_FAQ, SERVICES, AI_AGENTS_FAQ, MOBILE_FAQ, SAAS_FAQ, OFFERS, POSTS, CLIENT,
  SHOW_CLIENT_NAME, BUSINESS_FLOWS, ENGINEERING_FLOW, SITE_SCHEMA,
};

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <a href="#main" className="v3-skip">Skip to content</a>
      <main id="main" tabIndex={-1}>
        {/* Same Suspense boundary as App.tsx so the client can hydrate this HTML. */}
        <React.Suspense fallback={null}>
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
          <Route path="/hire-n8n-expert" element={<Navigate to="/n8n-automation-pakistan" replace />} />
          <Route path="/ai-receptionist" element={<Navigate to="/ai-receptionist-pakistan" replace />} />
          <Route path="/ai-dental-receptionist" element={<Navigate to="/ai-receptionist-pakistan" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </React.Suspense>
      </main>
    </StaticRouter>,
  );
}
