export type ServiceCategory =
  | 'apps-cloud'
  | 'data-security'
  | 'brand-growth'
  | 'engineering-3d';

export const DOMAIN_3D_META: Record<
  ServiceCategory,
  {
    shortLabel: string;
    domainTitle: string;
    modelTitle: string;
    subtitle: string;
    highlights: string[];
  }
> = {
  'apps-cloud': {
    shortLabel: 'Apps & Cloud',
    domainTitle: 'Apps & Cloud Engineering',
    modelTitle: '3D Mobile, Web & Cloud Rack Architecture',
    subtitle: 'Web portals, native Android/iOS apps, custom ERP & resilient cloud APIs',
    highlights: ['Web Development', 'Android & Mobile Apps', 'Cloud APIs'],
  },
  'data-security': {
    shortLabel: 'Data & Security',
    domainTitle: 'Data Systems & Cybersecurity',
    modelTitle: '3D Database Cluster & Cyber Shield Vault',
    subtitle: 'PostgreSQL/MongoDB architecture, BI management & OWASP security audits',
    highlights: ['Database Design', 'Info Management', 'OWASP Security'],
  },
  'brand-growth': {
    shortLabel: 'Design & Marketing',
    domainTitle: 'Graphic Design & Digital Growth',
    modelTitle: '3D Creative Studio Prism & Growth Metrics',
    subtitle: 'Brand identity systems, UI/UX kits, SEO & B2B lead campaigns',
    highlights: ['Brand Identity', 'UI/UX & Print Kits', 'SEO & Performance'],
  },
  'engineering-3d': {
    shortLabel: '3D CAD & Printing',
    domainTitle: '3D CAD & Additive Manufacturing Lab',
    modelTitle: '3D Precision Spur Gear & FDM Printer Gantry',
    subtitle: 'Parametric CAD, FDM prototypes, sheet metal DXFs & engineering plots',
    highlights: ['3D CAD Modeling', 'FDM 3D Printing', 'Sheet Metal & Docs'],
  },
};

export interface ServiceCapability {
  id: string;
  pillar: 'software' | 'engineering';
  category: ServiceCategory;
  title: string;
  tagline: string;
  description: string;
  leadTime: string;
  imageUrl: string;
  fallbackImage: string;
}

export const COMPANY_INFO = {
  brandName: 'MSA ForgeTech',
  legalName: 'MSA FORGETECH LLP',
  tagline: 'Where Technology Meets Innovation',
  overview:
    'We help businesses transform digitally and physically with custom software, mobile apps, cloud platforms, cybersecurity, and precision 3D CAD & FDM printing.',
  llpin: 'ACO-9043',
  address:
    'Ganga Nagar, HNO-2657, S 21/5, Phursungi (Nr. W/Tank), Hadapsar, Pune City, Pune, Maharashtra 411028, India',
  phoneDisplay: '+91 63546 42378',
  phoneHref: 'tel:+916354642378',
  whatsappHref: 'https://wa.me/916354642378',
  website: 'https://www.msaforgetech.com',
  websiteDisplay: 'www.msaforgetech.com',
  logoPath: '/images/msa-logo.png',
  contactLead: 'Akshay Sampat Sapkal',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Ganga+Nagar+Phursungi+Hadapsar+Pune+411028+India',
};

export const SERVICES: ServiceCapability[] = [
  // IT & Digital Services (10) — Each with its own unique, domain-specific photo
  {
    id: 'web-development',
    pillar: 'software',
    category: 'apps-cloud',
    title: 'Web Development',
    tagline: 'React, Next.js & Scalable Portals',
    description:
      'High-speed corporate websites, interactive portals, and modern SaaS platforms engineered for reliability and search performance.',
    leadTime: '2–4 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/digital-studio.jpg',
  },
  {
    id: 'android-development',
    pillar: 'software',
    category: 'apps-cloud',
    title: 'Android Development',
    tagline: 'Native Kotlin & Business Android Apps',
    description:
      'Custom Android applications built for customer engagement, field operations, and connected hardware devices.',
    leadTime: '3–6 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/mobile-software-dev.jpg',
  },
  {
    id: 'mobile-app-development',
    pillar: 'software',
    category: 'apps-cloud',
    title: 'Mobile Application Development',
    tagline: 'Cross-Platform iOS & Android Apps',
    description:
      'Unified mobile experiences for iOS and Android featuring smooth UI, push alerts, and real-time cloud sync.',
    leadTime: '4–8 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/hero-studio.jpg',
  },
  {
    id: 'application-development',
    pillar: 'software',
    category: 'apps-cloud',
    title: 'Application Development',
    tagline: 'Custom Software & Workflow Automation',
    description:
      'Tailored business software, billing & inventory systems, and ERP modules built around your exact operations.',
    leadTime: '3–8 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/team-workspace.jpg',
  },
  {
    id: 'cloud-application-development',
    pillar: 'software',
    category: 'apps-cloud',
    title: 'Cloud Application Development',
    tagline: 'Cloud-Native APIs & Microservices',
    description:
      'High-availability cloud platforms, automated CI/CD pipelines, and resilient APIs designed to scale effortlessly.',
    leadTime: '3–6 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/cloud-servers.jpg',
  },
  {
    id: 'database-development',
    pillar: 'software',
    category: 'data-security',
    title: 'Database Development',
    tagline: 'PostgreSQL, MySQL & MongoDB',
    description:
      'Structured database architecture, query performance tuning, automated backups, and seamless legacy migrations.',
    leadTime: '1–3 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/cloud-servers.jpg',
  },
  {
    id: 'information-management',
    pillar: 'software',
    category: 'data-security',
    title: 'Information Management',
    tagline: 'BI Dashboards & Document Systems',
    description:
      'Centralized knowledge portals, version-controlled documents, and visual analytics dashboards for decision clarity.',
    leadTime: '2–5 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/digital-studio.jpg',
  },
  {
    id: 'information-security',
    pillar: 'software',
    category: 'data-security',
    title: 'Information Security',
    tagline: 'OWASP Hardening & Security Audits',
    description:
      'Protect apps, APIs, and business data with vulnerability audits, encrypted auth, and strict role-based controls.',
    leadTime: '1–2 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/cloud-servers.jpg',
  },
  {
    id: 'graphic-design',
    pillar: 'software',
    category: 'brand-growth',
    title: 'Graphic Design',
    tagline: 'Brand Systems, UI/UX & Print Kits',
    description:
      'Distinct brand identities, product UI systems, social media graphics, and commercial marketing brochures.',
    leadTime: '3–7 Days',
    imageUrl:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/digital-studio.jpg',
  },
  {
    id: 'digital-marketing',
    pillar: 'software',
    category: 'brand-growth',
    title: 'Digital Marketing',
    tagline: 'SEO, Performance Ads & Lead Funnels',
    description:
      'Search engine optimization, LinkedIn & Meta ad campaigns, and conversion analytics built for steady B2B growth.',
    leadTime: 'Monthly Plans',
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/digital-studio.jpg',
  },

  // Engineering & 3D Printing Lab (5) — Each with its own unique, domain-specific photo
  {
    id: 'cad-modeling',
    pillar: 'engineering',
    category: 'engineering-3d',
    title: '3D CAD Modeling',
    tagline: 'Parametric Assemblies & DFM',
    description:
      'Production-ready 3D mechanical models, reverse engineering, and 2D manufacturing drawings (STEP, IGES, DXF).',
    leadTime: '24–72 hrs',
    imageUrl:
      'https://images.unsplash.com/photo-1758387933125-5ac945b4e2cd?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/cad-assembly.jpg',
  },
  {
    id: 'fdm-3d-printing',
    pillar: 'engineering',
    category: 'engineering-3d',
    title: 'FDM 3D Printing',
    tagline: 'Functional Parts, Jigs & Enclosures',
    description:
      'Precision 3D printed prototypes and end-use brackets in PLA+, PETG, ABS, TPU, and carbon-fiber Nylon.',
    leadTime: '1–3 Days',
    imageUrl:
      'https://images.unsplash.com/photo-1736666835308-27fa97a0d660?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/fdm-hero.jpg',
  },
  {
    id: 'sheet-metal',
    pillar: 'engineering',
    category: 'engineering-3d',
    title: 'Sheet Metal Design',
    tagline: 'Laser-Cut & Press-Brake Ready Kits',
    description:
      'Industrial enclosures and mounting brackets engineered with accurate K-factor bend allowances and 1:1 DXF flat patterns.',
    leadTime: '2–4 Days',
    imageUrl:
      'https://images.unsplash.com/photo-1748932124422-45b10e9c2aca?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/cad-assembly.jpg',
  },
  {
    id: 'product-development',
    pillar: 'engineering',
    category: 'engineering-3d',
    title: 'Product Development',
    tagline: 'Concept-to-Prototype Engineering',
    description:
      'End-to-end physical product engineering from initial concepts through CAD, iterative prototyping, and pilot tech packs.',
    leadTime: '1–3 Weeks',
    imageUrl:
      'https://images.unsplash.com/photo-1743056586194-837401d75e0a?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/fdm-hero.jpg',
  },
  {
    id: 'general-printing',
    pillar: 'engineering',
    category: 'engineering-3d',
    title: 'General Printing Services',
    tagline: 'Engineering Blueprints & Manuals',
    description:
      'Crisp A0–A4 shop-floor CAD drawing plots, technical operation manuals, product datasheets, and commercial print runs.',
    leadTime: 'Same / Next Day',
    imageUrl:
      'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=900&q=80',
    fallbackImage: '/images/team-workspace.jpg',
  },
];
