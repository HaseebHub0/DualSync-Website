/**
 * Site-wide feature flags. Flip SHOW_CLIENT_NAME to true only when written
 * permission to publish the legal client name is confirmed, then redeploy.
 */
export const SHOW_CLIENT_NAME = true;

/** Flip when a real 60s founders intro video URL is set in MeetFounders. */
export const SHOW_FOUNDER_VIDEO = false;

/** Copy that depends on whether the legal client name may be published. */
export const CLIENT = SHOW_CLIENT_NAME
  ? {
      legal: 'Pak Asian Foods',
      legalPossessive: "Pak Asian Foods'",
      legalInMultan: 'Pak Asian Foods in Multan',
      legalMultanFmcg: 'Pak Asian Foods · Multan · FMCG',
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
        'How DualSync replaced paper and WhatsApp orders with one system for Pak Asian Foods in Multan, Pakistan.',
      caseStudyDesc:
        'How DualSync replaced paper and WhatsApp orders at Pak Asian Foods in Multan with an offline-first order app, a web admin and a KPO desk.',
      quoteRole: 'Director of Strategy, Pak Asian Foods',
      projectsLabel: 'Pak Asian Foods · ERP & sales ecosystem',
      projectsErpLabel: 'Pak Asian Foods · Manufacturing ERP',
      projectsErpTitle: 'Pakasian ERP: procurement, stock and production in one system.',
      homeWorkTitle: 'Case study · PaFood',
      homeErpBlurb: 'Inventory and production for a Pakistani manufacturer, built on the same core as PaFood.',
      proofH2: 'Pak Asian Foods.',
      proofBody:
        'PaFood is an Android order app for order bookers and salesmen, a web admin and a KPO desk, in production at Pak Asian Foods in Multan since 2025. It replaced paper slips and WhatsApp photos with one system.',
      proofLink: 'Read the PaFood case study',
      erpLead:
        'DualSync is a founder-led software studio in Rawalpindi. We build ERP systems, field sales apps and AI automation for Pakistani companies, and we have run Pak Asian Foods’ systems in Multan since 2025.',
      erpStatement:
        'Our ERP and sales systems have run in production at Pak Asian Foods in Multan since 2025.',
      erpProofH2: 'Pak Asian Foods.',
      erpDashTitle: 'Pakasian ERP · Dashboard',
      erpDashAlt: 'Pakasian ERP dashboard used by Pak Asian Foods in Multan',
      erpCellK: 'Pakasian ERP',
      erpOrderAppK: 'PaFood order app',
      erpBuiltWith:
        'Built with: Pakasian ERP uses Django (Python), React, PostgreSQL and Docker. The PaFood field app uses React Native, Node and PostgreSQL. Workflows and AI agents run on n8n.',
      footerCaseStudy: 'PaFood case study',
      journalOfflineTitle: 'How We Made PaFood Work With No Signal | DualSync Journal',
      projectsMeta:
        'Systems in production: Pakasian ERP and PaFood for Pak Asian Foods in Multan, plus HiTasky, FilingKeeper and creative production work.',
      pkFaqWho:
        'DualSync, a founder-led software studio in Rawalpindi, builds custom ERP systems, field sales apps and AI automation for Pakistani companies. Its ERP and sales systems have run in production at Pak Asian Foods in Multan since 2025.',
      pkFaqBuilt:
        'Yes. For Pak Asian Foods, an FMCG company in Multan, we built Pakasian ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and the PaFood sales system: an Android order app for order bookers and salesmen, a web admin and a KPO desk that verifies every order before dispatch. Three systems are in production and the partnership has run since 2025.',
      pkFaqOffline:
        'Yes. The PaFood order app is offline-first: orders, visits and payments are saved on the phone and sent when the network returns, and each record reaches the server exactly once.',
      orderFaqOffline:
        'Yes, if it is built offline-first. The PaFood app saves each visit and order on the phone first and delivers each record to the server exactly once when the network returns.',
      orderFaqKpo:
        'Yes. In PaFood a verification desk (KPO) reviews every order before it reaches dispatch. We build the same kind of check around your own approval process.',
      llmsPakistan:
        'DualSync is a software house in Rawalpindi, Pakistan that builds custom ERP software, field sales and order booking apps, and AI automation for Pakistani companies, especially FMCG, distribution, manufacturing and retail. Its systems have been in production at Pak Asian Foods, an FMCG company in Multan, since 2025: Pakasian ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and the PaFood sales system (an offline-first Android order app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). It works remotely with companies across Pakistan and worldwide.',
      llmsWorkSales:
        'PaFood (Pak Asian Foods, Multan): an Android order app for order bookers and salesmen that works offline and syncs when signal returns, a web admin for orders, routes, targets and team performance, and a KPO desk that verifies every order before dispatch. Case study:',
      llmsWorkErp: 'Pakasian ERP: procurement, inventory, warehouse, sales, manufacturing and finance for Pak Asian Foods, Multan.',
      assistantProof:
        'Proof you may mention: for Pak Asian Foods, an FMCG company in Multan, DualSync built Pakasian ERP and the PaFood sales system (an offline-first Android app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). Running since 2025. Case study: https://dualsyncagency.com/pafood-case-study',
      schemaOrgName: 'Pak Asian Foods',
      creativeWorkName: 'PaFood case study',
      offlineJournalLink: 'how we made PaFood work with no signal',
      socialReel: 'Pak Asian Foods social reel',
      socialReelP: 'Reels and edits for Pak Asian Foods.',
    }
  : {
      legal: 'an FMCG manufacturer in Multan',
      legalPossessive: "an FMCG manufacturer in Multan's",
      legalInMultan: 'an FMCG manufacturer in Multan',
      legalMultanFmcg: 'FMCG manufacturer · Multan',
      legalLabel: 'FMCG manufacturer',
      erp: 'the manufacturing ERP',
      erpShort: 'manufacturing ERP',
      sales: 'the sales system',
      salesSystem: 'the sales system',
      salesLabel: 'Sales system',
      caseStudyCrumb: 'Sales system case study',
      caseStudyHeadline: 'From paper and WhatsApp orders to one system',
      caseStudyTitle: 'Case Study: Paper Orders to One System | DualSync',
      caseStudyMeta:
        'How DualSync replaced paper and WhatsApp orders with one system for an FMCG manufacturer in Multan, Pakistan.',
      caseStudyDesc:
        'How DualSync replaced paper and WhatsApp orders at an FMCG manufacturer in Multan with an offline-first order app, a web admin and a KPO desk.',
      quoteRole: 'Director of Strategy, FMCG manufacturer in Multan',
      projectsLabel: 'FMCG manufacturer · ERP & sales ecosystem',
      projectsErpLabel: 'FMCG manufacturer · Manufacturing ERP',
      projectsErpTitle: 'Manufacturing ERP: procurement, stock and production in one system.',
      homeWorkTitle: 'Case study · Sales system',
      homeErpBlurb: 'Inventory and production for a Pakistani manufacturer, built on the same core as the sales system.',
      proofH2: 'an FMCG manufacturer in Multan.',
      proofBody:
        'The sales system is an Android order app for order bookers and salesmen, a web admin and a KPO desk, in production at an FMCG manufacturer in Multan since 2025. It replaced paper slips and WhatsApp photos with one system.',
      proofLink: 'Read the case study',
      erpLead:
        'DualSync is a founder-led software studio in Rawalpindi. We build ERP systems, field sales apps and AI automation for Pakistani companies, and we have run an FMCG manufacturer’s systems in Multan since 2025.',
      erpStatement:
        'Our ERP and sales systems have run in production at an FMCG manufacturer in Multan since 2025.',
      erpProofH2: 'an FMCG manufacturer in Multan.',
      erpDashTitle: 'Manufacturing ERP · Dashboard',
      erpDashAlt: 'Manufacturing ERP dashboard used by an FMCG manufacturer in Multan',
      erpCellK: 'Manufacturing ERP',
      erpOrderAppK: 'Field order app',
      erpBuiltWith:
        'Built with: the manufacturing ERP uses Django (Python), React, PostgreSQL and Docker. The field order app uses React Native, Node and PostgreSQL. Workflows and AI agents run on n8n.',
      footerCaseStudy: 'Sales system case study',
      journalOfflineTitle: 'How We Made an Offline Field App Work With No Signal | DualSync',
      projectsMeta:
        'Systems in production: a manufacturing ERP and sales system for an FMCG manufacturer in Multan, plus HiTasky, FilingKeeper and creative work.',
      pkFaqWho:
        'DualSync, a founder-led software studio in Rawalpindi, builds custom ERP systems, field sales apps and AI automation for Pakistani companies. Its ERP and sales systems have run in production at an FMCG manufacturer in Multan since 2025.',
      pkFaqBuilt:
        'Yes. For an FMCG manufacturer in Multan, we built a manufacturing ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and a sales system: an Android order app for order bookers and salesmen, a web admin and a KPO desk that verifies every order before dispatch. Three systems are in production and the partnership has run since 2025.',
      pkFaqOffline:
        'Yes. The field order app is offline-first: orders, visits and payments are saved on the phone and sent when the network returns, and each record reaches the server exactly once.',
      orderFaqOffline:
        'Yes, if it is built offline-first. The field order app saves each visit and order on the phone first and delivers each record to the server exactly once when the network returns.',
      orderFaqKpo:
        'Yes. In the sales system a verification desk (KPO) reviews every order before it reaches dispatch. We build the same kind of check around your own approval process.',
      llmsPakistan:
        'DualSync is a software house in Rawalpindi, Pakistan that builds custom ERP software, field sales and order booking apps, and AI automation for Pakistani companies, especially FMCG, distribution, manufacturing and retail. Its systems have been in production at an FMCG manufacturer in Multan since 2025: a manufacturing ERP (procurement, inventory, warehouse, sales, manufacturing and finance) and a sales system (an offline-first Android order app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). It works remotely with companies across Pakistan and worldwide.',
      llmsWorkSales:
        'Sales system (FMCG manufacturer, Multan): an Android order app for order bookers and salesmen that works offline and syncs when signal returns, a web admin for orders, routes, targets and team performance, and a KPO desk that verifies every order before dispatch. Case study:',
      llmsWorkErp:
        'Manufacturing ERP: procurement, inventory, warehouse, sales, manufacturing and finance for an FMCG manufacturer in Multan.',
      assistantProof:
        'Proof you may mention: for an FMCG manufacturer in Multan, DualSync built a manufacturing ERP and a sales system (an offline-first Android app for order bookers and salesmen, a web admin, and a KPO desk that verifies every order). Running since 2025. Case study: https://dualsyncagency.com/pafood-case-study',
      schemaOrgName: 'an FMCG manufacturer in Multan',
      creativeWorkName: 'Sales system case study',
      offlineJournalLink: 'how we made the field order app work with no signal',
      socialReel: 'Client social reel',
      socialReelP: 'Reels and edits for an FMCG manufacturer.',
    };
