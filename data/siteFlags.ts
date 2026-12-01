/**
 * Site-wide feature flags. Flip SHOW_CLIENT_NAME to true only when written
 * permission to publish the legal client name is confirmed, then redeploy.
 */
export const SHOW_CLIENT_NAME = false;

/** Flip when a real 60s founders intro video URL is set in MeetFounders. */
export const SHOW_FOUNDER_VIDEO = false;

/**
 * Package prices on /restaurants are unvalidated estimates.
 * When false, show scope only and a Get a fixed quote CTA.
 */
export const SHOW_PRICES = false;

/**
 * Zahid's and Sajid's past craft work may appear only when rights are confirmed.
 * When false, no portfolio grid — a one-line placeholder is fine.
 */
export const SHOW_CRAFT_PORTFOLIO = false;

/** Copy that depends on whether the legal client name may be published. */
export const CLIENT = SHOW_CLIENT_NAME
  ? {
      legal: 'Pak Asian Foods',
      legalPossessive: "Pak Asian Foods'",
      legalInMultan: 'Pak Asian Foods',
      legalMultanFmcg: 'Pak Asian Foods · FMCG',
      legalLabel: 'Pak Asian Foods',
      erp: 'Pakasian ERP',
      erpShort: 'Pakasian',
      sales: 'PaFood',
      salesSystem: 'the PaFood sales system',
      salesLabel: 'PaFood',
      caseStudyCrumb: 'PaFood case study',
      caseStudyHeadline: 'PaFood: from paper and WhatsApp orders to one system',
      caseStudyTitle: 'PaFood case study: replacing paper and WhatsApp orders | DualSync',
      caseStudyMeta:
        'How DualSync replaced paper and WhatsApp orders with one system for Pak Asian Foods.',
      caseStudyDesc:
        'How DualSync replaced paper and WhatsApp orders at Pak Asian Foods with an offline-first order app, a web admin and a KPO desk.',
      quoteRole: 'Director of Strategy, Pak Asian Foods',
      projectsLabel: 'Pak Asian Foods · ERP & sales ecosystem',
      projectsErpLabel: 'Pak Asian Foods · Manufacturing ERP',
      projectsErpTitle: 'Pakasian ERP: procurement, stock and production in one system.',
      homeWorkTitle: 'Case study · PaFood',
      homeErpBlurb: 'Inventory and production for an FMCG manufacturer, built on the same core as PaFood.',
      proofH2: 'Pak Asian Foods.',
      proofBody:
        'PaFood is an Android order app for order bookers and salesmen, a web admin and a KPO desk, in production at Pak Asian Foods since 2025. It replaced paper slips and WhatsApp photos with one system.',
      proofLink: 'Read the PaFood case study',
      erpLead:
        'DualSync is a founder-led software studio in Rawalpindi. We build ERP systems, field sales apps and AI automation for Pakistani companies, and we have run Pak Asian Foods’ systems since 2025.',
      erpStatement:
        'Our ERP and sales systems have run in production at Pak Asian Foods since 2025.',
      erpProofH2: 'Pak Asian Foods.',
      erpDashTitle: 'Pakasian ERP · Dashboard',
      erpDashAlt: 'Pakasian ERP dashboard used by Pak Asian Foods',
      erpCellK: 'Pakasian ERP',
      erpOrderAppK: 'PaFood order app',
      erpBuiltWith:
        'Built with: Pakasian ERP uses Django (Python), React, PostgreSQL and Docker. The PaFood field app uses React Native, Node and PostgreSQL. Workflows and AI agents run on n8n.',
      footerCaseStudy: 'PaFood case study',
      journalOfflineTitle: 'How We Made PaFood Work With No Signal | DualSync Journal',
      projectsMeta:
        'Systems in production: Pakasian ERP and PaFood for Pak Asian Foods, plus HiTasky, FilingKeeper and creative production work.',
      pkFaqWho:
        'DualSync, a founder-led software studio in Rawalpindi, builds custom ERP systems, field sales apps and AI automation for Pakistani companies. Its ERP and sales systems have run in production at Pak Asian Foods since 2025.',
      pkFaqBuilt:
        'Yes. For Pak Asian Foods, an FMCG manufacturer, we built Pakasian ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and the PaFood sales system: an Android order app for order bookers and salesmen, a web admin and a KPO desk that verifies every order before dispatch. Three systems are in production and the partnership has run since 2025.',
      pkFaqOffline:
        'Yes. The PaFood order app is offline-first: orders, visits and payments are saved on the phone and sent when the network returns, and each record reaches the server exactly once.',
      orderFaqOffline:
        'Yes, if it is built offline-first. The PaFood app saves each visit and order on the phone first and delivers each record to the server exactly once when the network returns.',
      orderFaqKpo:
        'Yes. In PaFood a verification desk (KPO) reviews every order before it reaches dispatch. We build the same kind of check around your own approval process.',
      llmsPakistan:
        'DualSync is a software house in Rawalpindi, Pakistan that builds custom ERP software, field sales and order booking apps, and AI automation for Pakistani companies, especially FMCG, distribution, manufacturing and retail. Its systems have been in production at Pak Asian Foods, an FMCG manufacturer, since 2025: Pakasian ERP and the PaFood sales system. It works remotely with companies across Pakistan and worldwide.',
      llmsWorkSales:
        'PaFood (Pak Asian Foods): an Android order app for order bookers and salesmen that works offline and syncs when signal returns, a web admin for orders, routes, targets and team performance, and a KPO desk that verifies every order before dispatch. Case study:',
      llmsWorkErp: 'Pakasian ERP: procurement, inventory, warehouse, sales, manufacturing and finance for Pak Asian Foods.',
      assistantProof:
        'Proof you may mention: for Pak Asian Foods, an FMCG manufacturer, DualSync built Pakasian ERP and the PaFood sales system (an offline-first Android app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). Running since 2025. Case study: https://dualsyncagency.com/pafood-case-study',
      schemaOrgName: 'Pak Asian Foods',
      creativeWorkName: 'PaFood case study',
      offlineJournalLink: 'how we made PaFood work with no signal',
      socialReel: 'Pak Asian Foods social reel',
      socialReelP: 'Reels and edits for Pak Asian Foods.',
    }
  : {
      legal: 'an FMCG manufacturer',
      legalPossessive: "an FMCG manufacturer's",
      legalInMultan: 'an FMCG manufacturer',
      legalMultanFmcg: 'FMCG manufacturer',
      legalLabel: 'FMCG manufacturer',
      erp: 'the manufacturing ERP',
      erpShort: 'manufacturing ERP',
      sales: 'PaFood',
      salesSystem: 'the PaFood sales system',
      salesLabel: 'PaFood',
      caseStudyCrumb: 'PaFood case study',
      caseStudyHeadline: 'PaFood: from paper and WhatsApp orders to one system',
      caseStudyTitle: 'PaFood case study: replacing paper and WhatsApp orders | DualSync',
      caseStudyMeta:
        'How DualSync replaced paper and WhatsApp orders with one system for an FMCG manufacturer — the PaFood sales system.',
      caseStudyDesc:
        'How DualSync replaced paper and WhatsApp orders at an FMCG manufacturer with PaFood: an offline-first order app, a web admin and a KPO desk.',
      quoteRole: 'Director of Strategy, FMCG manufacturer',
      projectsLabel: 'FMCG manufacturer · ERP & PaFood sales system',
      projectsErpLabel: 'FMCG manufacturer · Manufacturing ERP',
      projectsErpTitle: 'Manufacturing ERP: procurement, stock and production in one system.',
      homeWorkTitle: 'Case study · PaFood',
      homeErpBlurb: 'Inventory and production for an FMCG manufacturer, built on the same core as PaFood.',
      proofH2: 'an FMCG manufacturer.',
      proofBody:
        'PaFood is a 7-module FMCG sales system with offline booking and sync: an Android order app for order bookers and salesmen, a web admin and a KPO desk, in production for an FMCG manufacturer since 2025. It replaced paper slips and WhatsApp photos with one system.',
      proofLink: 'Read the PaFood case study',
      erpLead:
        'DualSync is a founder-led software studio in Rawalpindi. We build ERP systems, field sales apps and AI automation for Pakistani companies, including an ERP and the PaFood sales system for an FMCG manufacturer.',
      erpStatement:
        'Our ERP and the PaFood sales system have run in production for an FMCG manufacturer since 2025.',
      erpProofH2: 'an FMCG manufacturer.',
      erpDashTitle: 'Manufacturing ERP · Dashboard',
      erpDashAlt: 'Manufacturing ERP dashboard for an FMCG manufacturer',
      erpCellK: 'Manufacturing ERP',
      erpOrderAppK: 'PaFood order app',
      erpBuiltWith:
        'Built with: the manufacturing ERP uses Django (Python), React, PostgreSQL and Docker. The PaFood field app uses React Native, Node and PostgreSQL. Workflows and AI agents run on n8n.',
      footerCaseStudy: 'PaFood case study',
      journalOfflineTitle: 'How We Made PaFood Work With No Signal | DualSync Journal',
      projectsMeta:
        'Systems in production: a manufacturing ERP and the PaFood sales system for an FMCG manufacturer, plus HiTasky, FilingKeeper and creative work.',
      pkFaqWho:
        'DualSync, a founder-led software studio in Rawalpindi, builds custom ERP systems, field sales apps and AI automation for Pakistani companies. Its ERP and the PaFood sales system have run in production for an FMCG manufacturer since 2025.',
      pkFaqBuilt:
        'Yes. For an FMCG manufacturer we built a manufacturing ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and PaFood, a 7-module FMCG sales system with offline booking and sync: an Android order app for order bookers and salesmen, a web admin and a KPO desk that verifies every order before dispatch. Three systems are in production and the partnership has run since 2025.',
      pkFaqOffline:
        'Yes. The PaFood order app is offline-first: orders, visits and payments are saved on the phone and sent when the network returns, and each record reaches the server exactly once.',
      orderFaqOffline:
        'Yes, if it is built offline-first. PaFood saves each visit and order on the phone first and delivers each record to the server exactly once when the network returns.',
      orderFaqKpo:
        'Yes. In PaFood a verification desk (KPO) reviews every order before it reaches dispatch. We build the same kind of check around your own approval process.',
      llmsPakistan:
        'DualSync is a software house in Rawalpindi, Pakistan that builds custom ERP software, field sales and order booking apps, and AI automation for Pakistani companies, especially FMCG, distribution, manufacturing and retail. Its systems have been in production for an FMCG manufacturer since 2025: a manufacturing ERP and the PaFood sales system (offline-first Android order app, web admin, and KPO desk). It works remotely with companies across Pakistan and worldwide.',
      llmsWorkSales:
        'PaFood (FMCG manufacturer): a 7-module sales system — Android order app for order bookers and salesmen that works offline and syncs when signal returns, a web admin for orders, routes, targets and team performance, and a KPO desk that verifies every order before dispatch. Case study:',
      llmsWorkErp:
        'Manufacturing ERP: procurement, inventory, warehouse, sales, manufacturing and finance for an FMCG manufacturer.',
      assistantProof:
        'Proof you may mention: for an FMCG manufacturer, DualSync built a manufacturing ERP and the PaFood sales system (an offline-first Android app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). Running since 2025. Case study: https://dualsyncagency.com/pafood-case-study. Do not name the manufacturer.',
      schemaOrgName: 'an FMCG manufacturer',
      creativeWorkName: 'PaFood case study',
      offlineJournalLink: 'how we made PaFood work with no signal',
      socialReel: 'Client social reel',
      socialReelP: 'Reels and edits for an FMCG manufacturer.',
    };
