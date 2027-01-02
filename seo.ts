export interface RouteSEO {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogType?: string;
  changefreq?: string;
  priority?: string;
  jsonLd: Record<string, unknown>[];
}

export const SITE_URL = 'https://www.oscorptechnology.in';
export const SITE_NAME = 'Oscorp Technology';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Environment/Group%20Photo.jpeg`;

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    'Premier HVAC and technical training institute in Jamshedpur, Jharkhand preparing students for high-demand Gulf careers (UAE, Saudi Arabia, Qatar, Oman, Kuwait) with certified courses in HVAC, Industrial Safety (IOSH, OSHA, NEBOSH), Heavy Equipment Operations, Welding, and QA/QC.',
  foundingDate: '2019',
  founder: {
    '@type': 'Person',
    name: 'Yusuf Khan',
    jobTitle: 'Founder & CEO',
  },
  email: 'oscorptechnology.1999@gmail.com',
  telephone: ['+91-9801488147', '+971-545179117'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jamshedpur',
    addressRegion: 'Jharkhand',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'AE', 'SA', 'QA', 'OM', 'KW'],
  logo: `${SITE_URL}/logo.png`,
  image: DEFAULT_OG_IMAGE,
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
};

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const ROUTES_SEO: Record<string, RouteSEO> = {
  '/': {
    path: '/',
    title: 'Oscorp Technology | Best HVAC Training Institute in Jamshedpur for Gulf Jobs',
    description:
      'Oscorp Technology is the best HVAC training institute in Jamshedpur, Jharkhand. Get hands-on HVAC, AC Technician, Safety Officer (NEBOSH, OSHA, IOSH), Welding, QA/QC & Heavy Equipment training with placement support for Dubai, UAE, Saudi Arabia & Qatar.',
    keywords:
      'best HVAC training institute in Jamshedpur, HVAC training institute Jamshedpur, HVAC course Jamshedpur, HVAC course for Gulf jobs, Gulf job technical training, Oscorp Technology Jamshedpur, AC and HVAC training Jharkhand, technical institute Jamshedpur, Gulf placement institute, Dubai Saudi Qatar HVAC jobs, safety officer course Jamshedpur, NEBOSH IGC Jamshedpur, welding training Jamshedpur, forklift operator course Jamshedpur, QA QC NDT Level II',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '1.0',
    jsonLd: [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA],
  },
  '/about': {
    path: '/about',
    title: 'About Oscorp Technology | HVAC & Gulf Career Training Institute',
    description:
      'Founded by Yusuf Khan in 2019 in Jamshedpur, Oscorp Technology trains skilled HVAC technicians, safety officers, welders, and operators for top Gulf and Indian employers with live labs and 99% graduate hiring.',
    keywords:
      'about Oscorp Technology, HVAC institute Jamshedpur, Gulf career training institute, Yusuf Khan Oscorp Technology, technical training labs Jharkhand, certified instructors',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Oscorp Technology',
        url: `${SITE_URL}/about`,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  '/courses': {
    path: '/courses',
    title: 'HVAC & Gulf Job-Oriented Courses | Safety, Welding, QA/QC & Operating',
    description:
      'Explore 25+ Gulf-recognized courses at Oscorp Technology: HVAC & AC Technician training, Industrial Safety (NEBOSH, OSHA, IOSH), BMS, Electrician, Land Surveyor, QA/QC, NDT Level II, Arc/TIG/MIG/6G Welding, and Forklift/JCB/Crane operation.',
    keywords:
      'best HVAC training institute in Jamshedpur, HVAC course Jamshedpur, HVAC technician training Jharkhand, AC technician course Jamshedpur, Gulf job oriented courses, HVAC jobs in Gulf, safety officer course Jamshedpur, NEBOSH, OSHA, IOSH, BMS technician, electrician course, land surveyor, CCTV technician, mechanical QA QC, NDT Level II, arc welding, TIG welding, MIG welding, 6G welding, forklift training, JCB course, excavator training, mobile crane operator',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.9',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Oscorp Technology Technical Course Categories',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Operating Courses (Forklift, JCB, Excavator, Mobile Crane, Loader)' },
          { '@type': 'ListItem', position: 2, name: 'Safety Officer Courses (Industrial Safety, Fire Safety, IOSH-MS, OSHA-30, NEBOSH-IGC)' },
          { '@type': 'ListItem', position: 3, name: 'Job Oriented Courses (AC, HVAC, Instrument, BMS, Land Surveyor, CCTV, Electrician)' },
          { '@type': 'ListItem', position: 4, name: 'Quality Controller Courses (Mechanical QA & QC, NDT Level II)' },
          { '@type': 'ListItem', position: 5, name: 'Welding Courses (Arc, Argon TIG, MIG, 6G Pipe Welding)' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Do I need prior technical experience to enroll?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For most beginner courses (like Forklift, Electrician, or AC Technician), no prior experience is required. We start from the fundamentals. Advanced courses (like NDT Level II or Revit) may require basic industry knowledge or prior certification.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are Oscorp certificates recognized internationally?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Our courses are designed to meet global standards (OSHA, IOSH, ASME). We have partnerships with multinational corporations in the Gulf, Europe, and Asia, ensuring your credentials are valued worldwide.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does Oscorp provide job placement assistance?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Absolutely. We have a dedicated Career Services team that assists with resume building, mock interviews, and connecting you with our network of 500+ hiring partners.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the duration of the courses?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Course duration varies from 1 month (fast-track certifications like IOSH) to 6 months (Advanced Diplomas). Most trade skill courses are 2-3 months of intensive practical training.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I take multiple courses simultaneously?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We generally recommend focusing on one specialized track to maximize learning, especially for practical labs. However, complementary courses (e.g., AutoCAD + Revit, or Safety + Fire Safety) can often be taken together.',
            },
          },
        ],
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
      ]),
    ],
  },
  '/stories': {
    path: '/stories',
    title: 'HVAC & Gulf Placement Success Stories | Oscorp Technology',
    description:
      'Read success stories from Oscorp Technology graduates placed in Gulf countries — Dubai, Qatar, and Saudi Arabia — as HVAC engineers, BMS operators, safety officers, and welders.',
    keywords:
      'Gulf placement success stories, HVAC jobs Dubai Qatar Saudi Arabia, Oscorp Technology reviews, student placements Gulf, HVAC engineer placement, safety officer Gulf jobs',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.7',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Student Stories & Graduate Gallery',
        url: `${SITE_URL}/stories`,
        about: { '@id': `${SITE_URL}/#organization` },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Stories', path: '/stories' },
      ]),
    ],
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Admissions for HVAC & Gulf Courses | Oscorp Technology',
    description:
      'Enquire about HVAC training, Gulf job-oriented courses, fees, and scholarships at Oscorp Technology in Jamshedpur, Jharkhand. Call +91 9801488147 (India) or +971 545179117 (UAE/Gulf).',
    keywords:
      'contact Oscorp Technology, HVAC course admission Jamshedpur, Gulf job training enquiry, Oscorp Technology UAE phone number, Oscorp Technology Jamshedpur address',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Oscorp Technology',
        url: `${SITE_URL}/contact`,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
};

export function getRouteSEO(pathname: string): RouteSEO {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return ROUTES_SEO[normalized] || ROUTES_SEO['/'];
}

export function renderSeoHeadTags(seo: RouteSEO): string {
  const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
  const escapeAttr = (str: string) =>
    str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const jsonLdScripts = seo.jsonLd
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="${seo.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`,
    `<meta property="og:image:alt" content="Oscorp Technology HVAC and Gulf career technical training" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`,
    jsonLdScripts,
  ].join('\n    ');
}
