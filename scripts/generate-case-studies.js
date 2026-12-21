const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ABOUT_HTML = fs.readFileSync(path.join(ROOT, 'about/index.html'), 'utf8');

// Extract shared nav/backdrop/menu overlay and footer from about/index.html
const bodyStartIdx = ABOUT_HTML.indexOf('<body>') + '<body>'.length;
const mainStartIdx = ABOUT_HTML.indexOf('<main id="main-content">');
const footerStartIdx = ABOUT_HTML.indexOf('<footer class="ku-site-footer"');
const footerEndIdx = ABOUT_HTML.indexOf('</footer>', footerStartIdx) + '</footer>'.length;

if (bodyStartIdx < 6 || mainStartIdx < 0 || footerStartIdx < 0 || footerEndIdx < 9) {
  throw new Error('Could not extract shared shell from about/index.html');
}

const SHARED_HEADER = ABOUT_HTML.slice(bodyStartIdx, mainStartIdx)
  .replace(/PlanWithKumar — Return to Home/g, 'PlanWithKumar: Return to Home');
const SHARED_FOOTER = ABOUT_HTML.slice(footerStartIdx, footerEndIdx)
  .replace(/href="\/contact#book"/g, 'href="/contact/#book"');

const TODAY = '2026-12-21';

const CASE_STUDIES = [
  {
    slug: 'meax-delivery-marketplace',
    protoId: 'meax',
    shortName: 'MEAX Delivery Marketplace',
    market: 'Spain',
    flag: '🇪🇸',
    category: 'On-Demand Logistics',
    rolesCount: '5 Actor Roles',
    image: '/images/mockup-meax.webp',
    imageAlt: 'MEAX 5-sided on-demand delivery marketplace interactive prototype',
    metaTitle: 'MEAX Delivery Marketplace Case Study: 5-Role Logistics SaaS | Kumar Utkarsh',
    metaDesc: 'Architecture and living HTML specification for MEAX, a 5-sided on-demand delivery marketplace in Spain with automated 5-state dispatch and ledger commissions.',
    h1: 'MEAX Delivery Marketplace: 5-Role Logistics Architecture',
    summary: 'Functional architecture and interactive living specification for a 5-sided on-demand delivery ecosystem in Spain covering Website, Admin Panel, Merchant Dashboard, Driver App, and Customer App.',
    problem: 'High order drop-off rates and driver confusion caused by manual dispatch workflows and inconsistent menu pricing across participating merchants.',
    solution: 'Automated 5-state order dispatch lifecycle (Pending -> Accepted -> Preparing -> Dispatched -> Delivered) paired with a unified ledger for merchant payouts and driver distance commissions.',
    outcome: 'Eliminated ambiguous handoffs between 5 user roles before engineering kickoff using clickable HTML prototypes and role-specific state rules.',
    keywords: 'on-demand delivery marketplace specification, multi-role logistics SaaS architecture, order lifecycle state machine, RBAC delivery platform, Kumar Utkarsh case study',
    workflowSteps: [
      'Customer browses synced merchant catalogs and places an order with real-time live status tracking.',
      'Merchant accepts the order, transitions status to Preparing, and manages inventory availability from the Merchant Dashboard.',
      'Dynamic dispatch routing assigns an available driver, capturing acceptance timeouts and fallback reassignment.',
      'Driver completes pickup and delivery confirmation with distance-based commission tracking inside the Driver App.',
      'Admin oversees platform SLAs, dispute escalations, merchant settlement ledgers, and revenue commission rules.'
    ],
    deliverables: [
      '5-Role Interactive Living HTML Prototype (Website, Admin, Merchant, Driver, Customer)',
      'Real-Time Order Lifecycle State Machine (Pending to Delivered + Cancel/Refund Paths)',
      'Role-Based Access Control (RBAC) Permission Matrix',
      'Merchant Payout & Driver Distance Commission Ledger Logic',
      'Gherkin BDD Acceptance Criteria for Dispatch & Edge Cases'
    ],
    links: [
      { name: 'Website Prototype', url: 'https://meaxwebsiteprototype.oneapp.dev/', featured: true },
      { name: 'Admin Panel', url: 'https://meaxadminpanelprototype.oneapp.dev/' },
      { name: 'Merchant Dashboard', url: 'https://meaxmerchantdashboardprototype.oneapp.dev/' },
      { name: 'Driver App', url: 'https://meaxdriverappprototype.oneapp.dev/' },
      { name: 'Customer App', url: 'https://meaxcustomerappprototype.oneapp.dev/' }
    ],
    live: null,
    faqs: [
      {
        q: 'How many user roles were specified in the MEAX Delivery Marketplace?',
        a: 'MEAX was architected across 5 distinct operational roles: Public Website, Admin Panel, Merchant Dashboard, Driver App, and Customer App. Each role received its own interactive clickable prototype so edge cases and permissions could be validated before backend development started.'
      },
      {
        q: 'How does the order dispatch state machine prevent delivery failures?',
        a: 'Every order follows a strict 5-state lifecycle (Pending, Accepted, Preparing, Dispatched, Delivered) with defined transition owners, acceptance rules, and unified commission ledger entries for merchant payouts and driver distance fees.'
      }
    ]
  },
  {
    slug: '112-veterinarios-saas',
    protoId: 'veterinarios',
    shortName: '112 Veterinarios Multi-Clinic SaaS',
    market: 'Spain',
    flag: '🇪🇸',
    category: 'Healthcare & Veterinary SaaS',
    rolesCount: '5 Actor Roles',
    image: '/images/mockup-veterinarios.webp',
    imageAlt: '112 Veterinarios multi-clinic veterinary SaaS platform prototype',
    metaTitle: '112 Veterinarios Case Study: Multi-Clinic Veterinary SaaS | Kumar Utkarsh',
    metaDesc: 'Multi-tenant veterinary clinical management SaaS case study in Spain with emergency triage queues, EHR pet records, scheduling, and 5 role-based prototypes.',
    h1: '112 Veterinarios: Multi-Clinic Emergency Healthcare SaaS',
    summary: 'Multi-tenant clinical management specification for veterinary practices across Spain covering emergency triage queues, appointment calendars, EHR pet records, and practice revenue accounting.',
    problem: 'Clinic scheduling bottlenecks, double-booked operating theaters, and disorganized clinical pet records across multiple clinic locations.',
    solution: 'Role-based access engine featuring an emergency triage queue, automated appointment reminders, and unified multi-practice medical history.',
    outcome: 'Standardized clinical intake, triage prioritization, and multi-location administration across 5 live role prototypes prior to build.',
    keywords: 'veterinary clinic SaaS architecture, multi-tenant clinical software BRD, emergency triage queue workflow, EHR pet health records, Kumar Utkarsh case study',
    workflowSteps: [
      'Guest visitors discover nearby clinics, emergency services, and booking availability via the public portal.',
      'Pet Owners manage pet profiles, vaccination timelines, emergency requests, and appointment reminders.',
      'Clinic Staff process intake, update triage priority queues, and prevent operating theater double-bookings.',
      'Clinic Owners monitor location-level capacity, practitioner schedules, and multi-practice revenue reporting.',
      'Platform Admins govern clinic onboarding, role permissions, and cross-location compliance standards.'
    ],
    deliverables: [
      '5-Role Interactive Living HTML Prototype (Guest, Pet Owner, Clinic Owner, Clinic Staff, Admin)',
      'Emergency Triage Queue & Priority Escalation Rules',
      'Multi-Tenant RBAC Matrix & Operating Theater Conflict Locks',
      'Patient EHR Medical History & Automated Reminder Flows',
      'Multi-Location Practice Revenue Accounting Specification'
    ],
    links: [
      { name: 'Guest / Public Website', url: 'https://112veterinarios-guestvisitor.oneapp.dev/', featured: true },
      { name: 'Pet Owner Portal', url: 'https://112veterinarios-petowner.oneapp.dev/' },
      { name: 'Clinic Owner Portal', url: 'https://112veterinarios-clinicowner.oneapp.dev/' },
      { name: 'Clinic Staff Portal', url: 'https://112veterinarios-clinicstaff.oneapp.dev/' },
      { name: 'Admin Panel', url: 'https://112veterinarios-admin.oneapp.dev/' }
    ],
    live: { label: '112veterinarios.com', url: 'https://112veterinarios.com' },
    faqs: [
      {
        q: 'How does 112 Veterinarios prevent double-booked operating theaters?',
        a: 'The scheduling specification enforces resource-level locks tied to clinic location, practitioner availability, and triage urgency before confirming an appointment or surgical slot.'
      },
      {
        q: 'Which roles are included in the 112 Veterinarios platform architecture?',
        a: 'The platform separates permissions across 5 roles: Guest/Public Website, Pet Owner, Clinic Owner, Clinic Staff, and Admin Panel, keeping sensitive EHR medical records properly scoped.'
      }
    ]
  },
  {
    slug: 'qma-system-medtech-saas',
    protoId: 'qmasystem',
    shortName: 'QMA System MedTech SaaS',
    market: 'USA',
    flag: '🇺🇸',
    category: 'MedTech SaaS & Clinical Dynamometry',
    rolesCount: 'Clinical Research Portal',
    image: '/images/mockup-qmasystem.webp',
    imageAlt: 'QMA System quantitative muscle assessment MedTech SaaS prototype',
    metaTitle: 'QMA System Case Study: MedTech Dynamometry SaaS (USA) | Kumar Utkarsh',
    metaDesc: 'MedTech clinical software case study for Aeverl Medical LLC covering quantitative muscle assessment, neuromuscular trials, and FDA CFR Part 11 audit logging.',
    h1: 'QMA System: Clinical Dynamometry & MedTech SaaS',
    summary: 'Clinical software prototype and functional specification designed for Aeverl Medical LLC to standardize neuromuscular trial protocols, isometric muscle strength measurement, and FDA CFR Part 11 audit logging.',
    problem: 'Clinical researchers struggled with fragmented muscle strength data and manual protocol logging across multi-site trial cohorts.',
    solution: 'Unified dynamometry tracking platform with real-time protocol guidance, sensor data capture workflows, and standardized clinical reporting.',
    outcome: 'Aligned researchers and engineering on regulated data capture, patient cohort tracking, and auditable clinical reporting workflows.',
    keywords: 'MedTech SaaS specification, FDA CFR Part 11 audit logging, clinical dynamometry software, neuromuscular trial platform, Kumar Utkarsh case study',
    workflowSteps: [
      'Researchers initialize patient profiles and assign standardized neuromuscular trial protocols.',
      'Guided session screens walk clinicians step-by-step through isometric muscle strength assessments.',
      'Sensor measurement capture logs structured readings with calibration verification context.',
      'Audit trail logic tracks modifications and exports aligned with FDA CFR Part 11 compliance expectations.',
      'Standardized reporting aggregates cohort trends for longitudinal clinical review.'
    ],
    deliverables: [
      'Interactive Clinical Software HTML Prototype',
      'Standardized Neuromuscular Trial Protocol Workflows',
      'Isometric Strength & Sensor Data Capture Specifications',
      'FDA CFR Part 11 Compliant Audit Logging Requirements',
      'Cohort Patient Tracking & Clinical Reporting Views'
    ],
    links: [
      { name: 'Clinical Software Demo', url: 'https://qmasystem.netlify.app/', featured: true }
    ],
    live: { label: 'qmasystem.com', url: 'https://qmasystem.com' },
    faqs: [
      {
        q: 'Who was the QMA System MedTech prototype designed for?',
        a: 'QMA System (Quantitative Muscle Assessment) was designed for Aeverl Medical LLC in the United States to support clinical researchers running neuromuscular trials and isometric muscle strength assessments.'
      },
      {
        q: 'What compliance considerations were modeled in the QMA System?',
        a: 'The functional specification modeled FDA CFR Part 11 compliant audit logging alongside standardized clinical protocol guidance and repeatable sensor data capture workflows.'
      }
    ]
  },
  {
    slug: 'el-manantial-hoa-proptech',
    protoId: 'elmanantial',
    shortName: 'El Manantial HOA PropTech',
    market: 'Spain',
    flag: '🇪🇸',
    category: 'PropTech & HOA Management',
    rolesCount: '5 Actor Roles',
    image: '/images/mockup-elmanantial.webp',
    imageAlt: 'El Manantial HOA community and residential operations hub prototype',
    metaTitle: 'El Manantial Case Study: HOA & PropTech Operations Hub | Kumar Utkarsh',
    metaDesc: 'PropTech and HOA community management case study in Spain featuring 5 role-based prototypes, SEPA debit automation, maintenance escalation, and booking locks.',
    h1: 'El Manantial: HOA Community & PropTech Operations Hub',
    summary: 'Comprehensive residential facility and HOA management specification in Spain covering tenant onboarding, maintenance ticketing escalation, common facility booking calendars, and HOA financial administration.',
    problem: 'Payment delinquencies and slow incident resolution caused by fragmented WhatsApp group communication between residents, owners, and staff.',
    solution: 'Structured ticketing escalation workflow paired with SEPA debit automation and real-time facility reservation locks.',
    outcome: 'Replaced ad-hoc messaging with accountable, auditable residential workflows validated across 5 role-specific live prototypes.',
    keywords: 'PropTech HOA software specification, residential community management SaaS, SEPA debit automation workflow, maintenance ticketing escalation, Kumar Utkarsh case study',
    workflowSteps: [
      'Super Admin configures communities, billing rules, and system-wide administrative permissions.',
      'Property Owners review financial statements, dues status, and SEPA debit payment tracking.',
      'Residents and Tenants submit categorized maintenance tickets and reserve shared amenities without double-booking.',
      'Maintenance Staff receive escalated work orders with status progression and resolution evidence.',
      'Community Admins oversee onboarding, ticket SLA escalations, and HOA financial administration.'
    ],
    deliverables: [
      '5-Role Interactive Living HTML Prototype (Super Admin, Admin, Owner, Resident/Tenant, Staff)',
      'Maintenance Ticketing & Escalation Matrix',
      'SEPA Debit Automation & Dues Ledger Specification',
      'Common Facility Booking Calendar & Reservation Locks',
      'Tenant & Owner Onboarding Lifecycle Flows'
    ],
    links: [
      { name: 'Admin Panel', url: 'https://tsrs_admin_may2026.oneapp.dev/', featured: true },
      { name: 'Resident / Tenant Portal', url: 'https://elmantial_resident_may.oneapp.dev/' },
      { name: 'Owner Portal', url: 'https://elamantial_owner_may.oneapp.dev/' },
      { name: 'Staff Portal', url: 'https://elamantial_staff_may.oneapp.dev/' },
      { name: 'Super Admin Panel', url: 'https://tsrs_superadmin_may2026.oneapp.dev/' }
    ],
    live: { label: 'elmanantial.eu', url: 'https://elmanantial.eu' },
    faqs: [
      {
        q: 'What problem did the El Manantial HOA platform solve?',
        a: 'It replaced fragmented WhatsApp group communication that caused slow maintenance resolution and missed HOA payments with structured ticketing escalations, SEPA debit automation, and real-time amenity reservation locks.'
      },
      {
        q: 'How many user roles are modeled in El Manantial?',
        a: 'Five roles were prototyped and specified separately: Super Admin, Admin, Owner, Resident/Tenant, and Staff, ensuring clear ownership across billing, approvals, and maintenance tasks.'
      }
    ]
  },
  {
    slug: 'team1-display-inventory-erp',
    protoId: 'team1display',
    shortName: 'Team 1 Display Inventory ERP',
    market: 'USA / Lithuania',
    flag: '🇺🇸',
    category: 'Trade Show Inventory & Reservations',
    rolesCount: '2 Actor Roles',
    image: '/images/mockup-team1display.webp',
    imageAlt: 'Team 1 Display Services trade show inventory reservation ERP prototype',
    metaTitle: 'Team 1 Display ERP Case Study: Inventory Reservation System | Kumar Utkarsh',
    metaDesc: 'Trade show asset reservation ERP (TSRS) case study with date-range availability locks, concurrent booking conflict resolution, and warehouse dispatch checklists.',
    h1: 'Team 1 Display: Trade Show Inventory Reservation ERP',
    summary: 'Trade show physical asset and rental reservation platform (TSRS) defining date-range equipment availability locks, concurrent booking conflict resolution, warehouse dispatch checklists, and post-event inspection reporting.',
    problem: 'Trade show assets were double-booked whenever several customers attempted to reserve the same item for overlapping event dates.',
    solution: 'Catalog-to-checkout reservation flow featuring a date-range lock and conflict screen, event details capture, and a centralized admin inventory panel.',
    outcome: 'Protected rental inventory accuracy with explicit date-overlap validation rules tested end-to-end in customer and admin prototypes.',
    keywords: 'inventory reservation ERP specification, trade show rental booking system, date-range conflict lock algorithm, warehouse dispatch checklist, Kumar Utkarsh case study',
    workflowSteps: [
      'Customer browses the trade show asset catalog and selects target event dates and quantities.',
      'Date-range availability lock checks overlapping bookings and surfaces clear conflict resolution screens.',
      'Checkout captures event venue, shipping, and setup details attached to the reservation record.',
      'Admin reviews confirmed reservations, allocates physical stock, and tracks warehouse dispatch checklists.',
      'Post-event inspection reporting updates asset condition before releasing inventory for future dates.'
    ],
    deliverables: [
      '2-Role Interactive Living HTML Prototype (Customer & Admin)',
      'Date-Range Equipment Availability Lock Rules',
      'Concurrent Booking Conflict-Resolution Flows',
      'Event Details Capture & Catalog-to-Checkout Spec',
      'Warehouse Dispatch & Post-Event Inspection Checklists'
    ],
    links: [
      { name: 'Customer Portal', url: 'https://team1displayservicesnet-customer.oneapp.dev/', featured: true },
      { name: 'Admin Panel', url: 'https://team1displayservicesnet-admin.oneapp.dev/' }
    ],
    live: null,
    faqs: [
      {
        q: 'How does TSRS prevent double-booking of trade show equipment?',
        a: 'Every reservation validates requested quantities against date-range availability locks. When overlapping event dates conflict, the flow presents a dedicated conflict screen instead of allowing duplicate bookings.'
      },
      {
        q: 'Does the system cover warehouse operations after booking?',
        a: 'Yes. The specification includes event details capture, warehouse dispatch preparation checklists, and post-event inspection reporting inside the Admin portal.'
      }
    ]
  },
  {
    slug: 'time-for-tea-hk',
    protoId: 'timeforteahk',
    shortName: 'Time for Tea HK',
    market: 'Hong Kong',
    flag: '🇭🇰',
    category: 'Luxury Hospitality & E-Commerce',
    rolesCount: 'Bilingual Digital Boutique',
    image: '/images/mockup-timeforteahk.webp',
    imageAlt: 'Time for Tea HK luxury artisanal tableware and hospitality prototype',
    metaTitle: 'Time for Tea HK Case Study: Luxury Hospitality E-Commerce | Kumar Utkarsh',
    metaDesc: 'Bilingual luxury e-commerce and hospitality portal case study for Time for Tea HK featuring Mono Filio tableware lookbooks and bespoke event styling bookings.',
    h1: 'Time for Tea HK: Luxury Hospitality & Tableware Boutique',
    summary: 'Bilingual luxury e-commerce and hospitality portal for the exclusive Hong Kong distributor of German Mono Filio teapots, fine French table linens, and bespoke afternoon tea event styling services.',
    problem: 'High-end artisanal tableware required an elevated digital presentation matching luxury department store standards alongside event styling booking flows.',
    solution: 'Minimalist luxury digital boutique featuring curated collection lookbooks, bespoke afternoon tea booking journeys, and gift registry support.',
    outcome: 'Unified brand storytelling, product curation, and private event inquiry workflows into one responsive bilingual storefront blueprint.',
    keywords: 'luxury e-commerce UX specification, bilingual hospitality portal, tableware boutique prototype, afternoon tea event booking, Kumar Utkarsh case study',
    workflowSteps: [
      'Visitors explore curated editorial lookbooks showcasing Mono Filio teapots and French table linens.',
      'Structured product discovery guides shoppers across artisanal collections and gifting occasions.',
      'Gift registry support streamlines high-value corporate and personal tableware gifting.',
      'Event planners and hosts submit bespoke afternoon tea styling briefs through dedicated booking flows.',
      'Bilingual presentation supports Hong Kong retail buyers and hospitality clients seamlessly.'
    ],
    deliverables: [
      'Interactive Luxury Boutique HTML Prototype',
      'Curated Collection Lookbook Information Architecture',
      'Bespoke Afternoon Tea Event Booking Flow',
      'Gift Registry User Journey Specification',
      'Bilingual Content & Merchandising Layout Framework'
    ],
    links: [
      { name: 'Luxury Boutique Demo', url: 'https://timeforteahk.netlify.app/', featured: true }
    ],
    live: { label: 'timeforteahk.com', url: 'https://timeforteahk.com' },
    faqs: [
      {
        q: 'What makes Time for Tea HK different from a standard retail storefront?',
        a: 'In addition to e-commerce for German Mono Filio teapots and fine French table linens, the portal integrates curated editorial lookbooks, gift registry journeys, and bespoke afternoon tea event styling bookings.'
      },
      {
        q: 'Is the Time for Tea HK portal designed for bilingual audiences?',
        a: 'Yes. The portal is structured as a bilingual luxury e-commerce and hospitality experience tailored for the Hong Kong market.'
      }
    ]
  },
  {
    slug: 'industrial-cutting-tools-usa',
    protoId: 'industrialcuttingtools',
    shortName: 'Industrial Cutting Tools USA',
    market: 'USA',
    flag: '🇺🇸',
    category: 'B2B Procurement & OSHA Safety',
    rolesCount: 'B2B Procurement Portal',
    image: '/images/mockup-industrialcuttingtools.webp',
    imageAlt: 'Industrial Cutting Tools USA OSHA safety B2B procurement portal prototype',
    metaTitle: 'Industrial Cutting Tools USA Case Study: B2B OSHA Portal | Kumar Utkarsh',
    metaDesc: 'B2B industrial procurement and OSHA safety knife catalog case study with rapid compliance filtering, replacement blade subscriptions, and bulk RFQ calculator.',
    h1: 'Industrial Cutting Tools USA: B2B OSHA Procurement Portal',
    summary: 'B2B catalog and industrial safety knife procurement platform engineered with structured filtering for OSHA-compliant ceramic utility knives, replacement blade subscriptions, bulk order RFQ flows, and safety training documentation.',
    problem: 'Industrial procurement managers spent excessive time comparing blade safety compliance and managing manual purchase orders across SKUs.',
    solution: 'High-efficiency B2B catalog with rapid OSHA spec filtering, an instant bulk quotation calculator, and downloadable safety documentation.',
    outcome: 'Compressed SKU comparison and RFQ preparation into a self-service procurement journey validated via interactive prototype before build.',
    keywords: 'B2B procurement portal specification, OSHA safety catalog UX, bulk RFQ quotation calculator, industrial e-commerce architecture, Kumar Utkarsh case study',
    workflowSteps: [
      'Procurement managers filter industrial utility knives by OSHA compliance attributes and blade type.',
      'Structured product detail pages surface safety sheets and training documentation alongside specs.',
      'Buyers configure recurring replacement blade subscription schedules for facility supply continuity.',
      'Instant bulk quotation calculator converts SKU selections into structured RFQ submissions.',
      'Sales teams receive clean, spec-complete inquiries instead of back-and-forth manual PO emails.'
    ],
    deliverables: [
      'Interactive B2B Procurement Portal HTML Prototype',
      'OSHA Safety Compliance Filtering Taxonomy',
      'Bulk Order RFQ & Instant Quotation Calculator Flow',
      'Replacement Blade Subscription Journey Spec',
      'Safety Sheet & Training Documentation Architecture'
    ],
    links: [
      { name: 'Procurement Portal Demo', url: 'https://industrialcuttingtools-usa.netlify.app/', featured: true }
    ],
    live: { label: 'industrialcuttingtools-usa.com', url: 'https://industrialcuttingtools-usa.com' },
    faqs: [
      {
        q: 'How does the portal accelerate industrial B2B purchasing?',
        a: 'Procurement managers can filter directly by OSHA safety compliance specifications, view training sheets inline, and generate structured bulk quote requests through an instant quotation calculator rather than handling manual POs.'
      },
      {
        q: 'Does the specification support recurring blade replenishment?',
        a: 'Yes. The platform models replacement blade subscriptions alongside one-time bulk orders so facilities can standardize ongoing safety knife supply.'
      }
    ]
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function assertNoForbiddenDashes(content, fileLabel) {
  if (content.includes('—') || content.includes('–')) {
    throw new Error(`Forbidden em/en-dash found in ${fileLabel}`);
  }
}

function buildPage(cs, all) {
  const canonical = `https://www.krutkarsh.com/case-studies/${cs.slug}/`;
  const ogImage = `https://www.krutkarsh.com${cs.image}`;

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${canonical}#article`,
    headline: cs.h1,
    description: cs.metaDesc,
    image: ogImage,
    url: canonical,
    datePublished: TODAY,
    dateModified: TODAY,
    inLanguage: 'en',
    keywords: cs.keywords,
    articleSection: cs.category,
    author: {
      '@type': 'Person',
      '@id': 'https://www.krutkarsh.com/#person',
      name: 'Kumar Utkarsh',
      url: 'https://www.krutkarsh.com/'
    },
    publisher: {
      '@type': 'Person',
      '@id': 'https://www.krutkarsh.com/#person',
      name: 'Kumar Utkarsh',
      url: 'https://www.krutkarsh.com/'
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krutkarsh.com/' },
      { '@type': 'ListItem', position: 2, name: 'Interactive Prototypes', item: 'https://www.krutkarsh.com/prototypes/' },
      { '@type': 'ListItem', position: 3, name: cs.shortName, item: canonical }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cs.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  const related = all.filter((other) => other.slug !== cs.slug).slice(0, 3);

  const workflowHtml = cs.workflowSteps
    .map((step, idx) => `<li class="cs-step"><span class="cs-step-num">${String(idx + 1).padStart(2, '0')}</span><p>${escapeHtml(step)}</p></li>`)
    .join('\n          ');

  const deliverablesHtml = cs.deliverables
    .map((item) => `<li><span class="cs-check-icon" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
    .join('\n          ');

  const linksHtml = [
    cs.live
      ? `<a href="${escapeHtml(cs.live.url)}" target="_blank" rel="noopener noreferrer" class="cs-pill-btn cs-pill-btn--live">Live Site: ${escapeHtml(cs.live.label)} ↗</a>`
      : '',
    ...cs.links.map(
      (link) =>
        `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="cs-pill-btn${link.featured && !cs.live ? ' cs-pill-btn--live' : ''}">${escapeHtml(link.name)} ↗</a>`
    )
  ]
    .filter(Boolean)
    .join('\n          ');

  const titleParts = cs.h1.split(':');
  const h1Html = titleParts.length > 1
    ? `${escapeHtml(titleParts[0])}:<br><span class="gradient-text">${escapeHtml(titleParts.slice(1).join(':').trim())}</span>`
    : escapeHtml(cs.h1);

  const faqHtml = cs.faqs
    .map(
      (item) => `<details class="cs-faq-item">
            <summary>${escapeHtml(item.q)}</summary>
            <p>${escapeHtml(item.a)}</p>
          </details>`
    )
    .join('\n          ');

  const relatedHtml = related
    .map(
      (r) => `<a href="/case-studies/${r.slug}/" class="cs-related-card">
            <span class="cs-related-meta">${r.flag} ${escapeHtml(r.market)} | ${escapeHtml(r.category)}</span>
            <h3>${escapeHtml(r.shortName)}</h3>
            <span class="cs-related-cta">Read Case Study ↗</span>
          </a>`
    )
    .join('\n          ');

  const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; connect-src 'self' https://api.web3forms.com; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com;">
  <title>${escapeHtml(cs.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(cs.metaDesc)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap">
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet"></noscript>
  <link rel="stylesheet" href="/_astro/Layout.BgT8wDMR.css">
  <link rel="stylesheet" href="/css/bundle.min.css?v=5943">
  <link rel="canonical" href="${canonical}">
  <script>
    (function () {
      try {
        localStorage.setItem('theme', 'dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } catch (_) { }
    })();
  </script>
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(cs.metaTitle)}">
  <meta property="og:description" content="${escapeHtml(cs.metaDesc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(cs.metaTitle)}">
  <meta name="twitter:description" content="${escapeHtml(cs.metaDesc)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="stylesheet" href="/_astro/index.DqraZV1o.css">
  <script src="/js/planwithkumar-interactive.js?v=5948" defer></script>
  <script src="/js/aurora-northern-lights.js?v=5948" defer></script>
  <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Context">
  <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Full LLM Context">
  <script type="application/ld+json">${JSON.stringify(techArticleSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <style>
    html, body { overflow-x: clip; }
    main.cs-shell { padding: 18px 0 2.75rem !important; margin-top: 0 !important; position: relative; z-index: 2; }
    main.cs-shell > .cs-con > section {
      padding: 0 !important;
      margin: 0 0 1.25rem !important;
    }
    main.cs-shell > .cs-con > section.cs-card {
      padding: clamp(1.35rem, 2.5vw, 1.85rem) !important;
      margin: 0 0 1.25rem !important;
    }
    main.cs-shell > .cs-con > section:last-child {
      margin-bottom: 0 !important;
    }
    .cs-con { max-width: 1180px; margin: 0 auto; padding: 0 clamp(1.1rem, 4vw, 2.25rem); }

    /* Reset global fixed nav rule strictly for breadcrumb */
    nav.cs-breadcrumb {
      position: static !important;
      top: auto !important;
      left: auto !important;
      right: auto !important;
      height: auto !important;
      width: auto !important;
      padding: 0 !important;
      background: transparent !important;
      border: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-shadow: none !important;
      z-index: auto !important;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
      font-family: 'Space Mono', monospace;
      font-size: 0.74rem;
      letter-spacing: 0.04em;
      color: #94A3B8;
      margin: 0 0 1.1rem !important;
    }
    nav.cs-breadcrumb a { color: #00E5FF; text-decoration: none; transition: opacity 0.2s ease; }
    nav.cs-breadcrumb a:hover { opacity: 0.8; text-decoration: underline; }

    /* Hero dossier layout */
    .cs-hero-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: clamp(1.75rem, 3.5vw, 3rem);
      align-items: center;
      padding: clamp(1.5rem, 3vw, 2.5rem);
      border-radius: 22px;
      background: rgba(3, 12, 16, 0.78);
      border: 1px solid rgba(0, 229, 255, 0.18);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      margin-bottom: 1.25rem;
    }
    .cs-badges {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.55rem;
      margin-bottom: 1.1rem;
    }
    .cs-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.32rem 0.8rem;
      border-radius: 999px;
      border: 1px solid rgba(0, 229, 255, 0.32);
      background: rgba(0, 229, 255, 0.08);
      color: #67E8F9;
      font-family: 'Space Mono', monospace;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .cs-badge--subtle {
      border-color: rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      color: #E2E8F0;
      font-weight: 500;
      text-transform: none;
      letter-spacing: 0.01em;
    }
    .cs-title {
      font-family: 'Outfit', sans-serif;
      font-size: clamp(1.85rem, 3.2vw, 2.75rem);
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: -0.02em;
      color: #F8FAFC;
      margin: 0 0 1rem;
    }
    .cs-summary {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1rem;
      line-height: 1.68;
      color: #CBD5E1;
      margin: 0 0 1.5rem;
      max-width: 60ch;
    }
    .cs-hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; }

    /* Media frame shows full mockup cleanly without cropping */
    .cs-media-frame {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(0, 229, 255, 0.22);
      background: rgba(6, 16, 22, 0.65);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.5);
      width: 100%;
    }
    .cs-media-frame img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: contain;
    }

    /* Problem / Solution / Outcome strip matching modal style */
    .cs-kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.1rem;
      margin-bottom: 1.25rem;
    }
    .cs-dossier-box {
      padding: 1.35rem 1.45rem;
      border-radius: 16px;
      border: 1px solid rgba(0, 229, 255, 0.16);
      background: rgba(3, 12, 16, 0.74);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
    }
    .cs-dossier-box--problem {
      border-color: rgba(248, 113, 113, 0.34);
      background: rgba(24, 10, 14, 0.72);
    }
    .cs-dossier-box--solution {
      border-color: rgba(52, 211, 153, 0.34);
      background: rgba(6, 24, 20, 0.72);
    }
    .cs-dossier-box--outcome {
      border-color: rgba(0, 229, 255, 0.32);
      background: rgba(5, 20, 28, 0.72);
    }
    .cs-card-label {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: 'Space Mono', monospace;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #00E5FF;
      margin-bottom: 0.65rem;
    }
    .cs-dossier-box--problem .cs-card-label { color: #FCA5A5; }
    .cs-dossier-box--solution .cs-card-label { color: #6EE7B7; }
    .cs-dossier-box p {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.94rem;
      line-height: 1.62;
      color: #E2E8F0;
      margin: 0;
    }

    /* Main two-column architecture cards */
    .cs-sections-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 1.15rem;
      margin-bottom: 1.25rem;
    }
    .cs-card {
      padding: clamp(1.35rem, 2.5vw, 1.85rem);
      border-radius: 18px;
      border: 1px solid rgba(0, 229, 255, 0.16);
      background: rgba(3, 12, 16, 0.76);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
    .cs-card h2 {
      font-family: 'Outfit', sans-serif;
      font-size: clamp(1.25rem, 2vw, 1.55rem);
      font-weight: 700;
      color: #F8FAFC;
      margin: 0 0 1.1rem;
    }
    .cs-card p { color: #CBD5E1; line-height: 1.65; margin: 0; font-size: 0.95rem; }

    /* Numbered workflow timeline */
    .cs-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.85rem; }
    .cs-step {
      display: grid;
      grid-template-columns: 2.1rem 1fr;
      gap: 0.85rem;
      align-items: start;
      padding: 0.8rem 0.95rem;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.07);
    }
    .cs-step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.1rem;
      height: 2.1rem;
      border-radius: 999px;
      background: rgba(0, 229, 255, 0.12);
      border: 1px solid rgba(0, 229, 255, 0.35);
      color: #67E8F9;
      font-family: 'Space Mono', monospace;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .cs-step p { color: #CBD5E1; font-size: 0.92rem; line-height: 1.58; margin: 0.12rem 0 0; }

    /* Deliverables checklist */
    .cs-checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.65rem; }
    .cs-checklist li {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      padding: 0.7rem 0.9rem;
      border-radius: 12px;
      background: rgba(52, 211, 153, 0.045);
      border: 1px solid rgba(52, 211, 153, 0.16);
      color: #E2E8F0;
      font-size: 0.92rem;
      line-height: 1.5;
    }
    .cs-check-icon { color: #34D399; font-weight: 700; flex-shrink: 0; margin-top: 0.05rem; }

    /* Launch live sub-systems pill bar matching modal */
    .cs-links-band { margin-bottom: 1.25rem; }
    .cs-pill-row { display: flex; flex-wrap: wrap; gap: 0.65rem; }
    .cs-pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.58rem 1.15rem;
      border-radius: 999px;
      border: 1px solid rgba(0, 229, 255, 0.28);
      background: rgba(0, 229, 255, 0.06);
      color: #E2E8F0;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 0.88rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .cs-pill-btn:hover {
      border-color: #00E5FF;
      background: rgba(0, 229, 255, 0.16);
      color: #FFFFFF;
      transform: translateY(-1px);
    }
    .cs-pill-btn--live {
      background: linear-gradient(135deg, rgba(0, 229, 255, 0.22), rgba(52, 211, 153, 0.22));
      border-color: #00E5FF;
      color: #FFFFFF;
      box-shadow: 0 0 18px rgba(0, 229, 255, 0.2);
    }

    /* FAQ section */
    .cs-faq { margin-bottom: 1.5rem; }
    .cs-faq-item {
      border: 1px solid rgba(0, 229, 255, 0.16);
      border-radius: 14px;
      padding: 1.05rem 1.25rem;
      margin-bottom: 0.7rem;
      background: rgba(3, 12, 16, 0.74);
      backdrop-filter: blur(12px);
      transition: border-color 0.2s ease;
    }
    .cs-faq-item[open] { border-color: rgba(0, 229, 255, 0.4); }
    .cs-faq-item summary {
      cursor: pointer;
      font-weight: 600;
      color: #F8FAFC;
      font-family: 'Outfit', sans-serif;
      font-size: 1rem;
      list-style: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .cs-faq-item summary::-webkit-details-marker { display: none; }
    .cs-faq-item summary::after {
      content: '+';
      color: #00E5FF;
      font-family: 'Space Mono', monospace;
      font-size: 1.15rem;
      flex-shrink: 0;
    }
    .cs-faq-item[open] summary::after { content: '-'; }
    .cs-faq-item p { margin: 0.75rem 0 0; color: #CBD5E1; line-height: 1.65; font-size: 0.94rem; }

    /* Related case studies ring */
    .cs-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.15rem; margin-top: 1rem; }
    .cs-related-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1.25rem 1.35rem;
      border-radius: 16px;
      border: 1px solid rgba(0, 229, 255, 0.16);
      background: rgba(3, 12, 16, 0.74);
      backdrop-filter: blur(12px);
      text-decoration: none;
      transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }
    .cs-related-card:hover {
      border-color: #00E5FF;
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(0, 229, 255, 0.12);
    }
    .cs-related-meta { font-family: 'Space Mono', monospace; font-size: 0.7rem; color: #94A3B8; letter-spacing: 0.04em; }
    .cs-related-card h3 { margin: 0; color: #F8FAFC; font-family: 'Outfit', sans-serif; font-size: 1.08rem; }
    .cs-related-cta { margin-top: auto; padding-top: 0.35rem; color: #00E5FF; font-size: 0.86rem; font-weight: 600; }

    @media (max-width: 960px) {
      .cs-hero-grid, .cs-kpi-grid, .cs-sections-grid, .cs-related-grid { grid-template-columns: 1fr; }
      main.cs-shell { padding: 14px 0 2.5rem !important; }
      .cs-hero-grid { padding: 1.25rem; }
    }
  </style>
  <link rel="stylesheet" href="/css/preloader.css?v=3">
  <script>
    (function () {
      try {
        var skip = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (skip) document.documentElement.classList.add('ku-skip-preloader');
      } catch (_) { }
    })();
  </script>
</head>

<body>
${SHARED_HEADER}
  <main id="main-content" class="cs-shell">
    <div class="cs-con">
      <nav class="cs-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <a href="/prototypes/">Interactive Prototypes</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(cs.shortName)}</span>
      </nav>

      <header class="cs-hero-grid">
        <div>
          <div class="cs-badges">
            <span class="cs-badge">${escapeHtml(cs.category)}</span>
            <span class="cs-badge cs-badge--subtle">${cs.flag} ${escapeHtml(cs.market)}</span>
            <span class="cs-badge cs-badge--subtle">${escapeHtml(cs.rolesCount)}</span>
          </div>
          <h1 class="cs-title">${h1Html}</h1>
          <p class="cs-summary">${escapeHtml(cs.summary)}</p>
          <div class="cs-hero-actions">
            <a href="#live-prototypes" class="btn btn-primary"><span>Launch Prototypes ↓</span></a>
            <a href="/contact/#book" class="btn btn-secondary"><span>Discuss a Similar Project ↗</span></a>
          </div>
        </div>
        <div class="cs-media-frame">
          <img src="${cs.image}" alt="${escapeHtml(cs.imageAlt)}" width="800" height="500" fetchpriority="high" decoding="async">
        </div>
      </header>

      <section class="cs-kpi-grid" aria-label="Case study summary">
        <div class="cs-dossier-box cs-dossier-box--problem">
          <span class="cs-card-label">⚠️ The Problem Solved</span>
          <p>${escapeHtml(cs.problem)}</p>
        </div>
        <div class="cs-dossier-box cs-dossier-box--solution">
          <span class="cs-card-label">✅ Architectural Solution</span>
          <p>${escapeHtml(cs.solution)}</p>
        </div>
        <div class="cs-dossier-box cs-dossier-box--outcome">
          <span class="cs-card-label">🎯 Measured Outcome</span>
          <p>${escapeHtml(cs.outcome)}</p>
        </div>
      </section>

      <section class="cs-sections-grid">
        <article class="cs-card">
          <span class="cs-card-label">End-to-End Flow</span>
          <h2>System Architecture &amp; Workflows</h2>
          <ol class="cs-steps">
          ${workflowHtml}
          </ol>
        </article>
        <article class="cs-card">
          <span class="cs-card-label">Living Specifications</span>
          <h2>Key Deliverables Produced</h2>
          <ul class="cs-checklist">
          ${deliverablesHtml}
          </ul>
          <p style="margin-top: 1.15rem;">Built using Kumar Utkarsh's <a href="/process/" style="color: #00E5FF; font-weight: 600;">8-Step Documentation-First Process</a> so stakeholders validate clickable flows before sprint kickoff.</p>
        </article>
      </section>

      <section id="live-prototypes" class="cs-card cs-links-band">
        <span class="cs-card-label">Launch Live Multi-Role Sub-Systems</span>
        <h2>Explore Interactive Prototypes</h2>
        <p style="margin-bottom: 1.15rem;">Open any live interactive prototype below to inspect the user flows, role permissions, and screens modeled for ${escapeHtml(cs.shortName)}.</p>
        <div class="cs-pill-row">
          ${linksHtml}
        </div>
      </section>

      <section class="cs-faq" aria-label="Frequently Asked Questions">
        <span class="cs-card-label">FAQ</span>
        <h2 style="font-family: 'Outfit', sans-serif; color: #F8FAFC; margin: 0 0 1rem;">Questions About ${escapeHtml(cs.shortName)}</h2>
        ${faqHtml}
      </section>

      <section aria-label="Related Case Studies">
        <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.75rem;">
          <h2 style="font-family: 'Outfit', sans-serif; color: #F8FAFC; margin: 0;">More Flagship Case Studies</h2>
          <a href="/prototypes/" style="color: #00E5FF; text-decoration: none; font-weight: 600; font-size: 0.92rem;">View All 17 Prototypes ↗</a>
        </div>
        <div class="cs-related-grid">
          ${relatedHtml}
        </div>
      </section>
    </div>
  </main>
${SHARED_FOOTER}
</body>

</html>
`;

  assertNoForbiddenDashes(html, `case-studies/${cs.slug}/index.html`);
  return html;
}

for (const cs of CASE_STUDIES) {
  const dir = path.join(ROOT, 'case-studies', cs.slug);
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, 'index.html');
  fs.writeFileSync(filePath, buildPage(cs, CASE_STUDIES), 'utf8');
  console.log(`Generated case-studies/${cs.slug}/index.html`);
}

console.log(`Done: ${CASE_STUDIES.length} standalone case study pages generated.`);
