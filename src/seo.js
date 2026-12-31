export const SITE_URL = 'https://revolra.in';
export const HOME_TITLE = 'REVOLRA | Digital Products & Technology';
export const HOME_DESCRIPTION =
  'REVOLRA builds thoughtful digital products and technology for smarter businesses. Discover RESTORA, our restaurant management platform.';
export const RESTORA_TITLE = 'RESTORA | Restaurant Management Software by REVOLRA';
export const RESTORA_DESCRIPTION =
  'Manage restaurant service with RESTORA: QR menus, live order tracking, digital KOT, table management, waiter calls and push notifications. Try it free for one month.';
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/revolra-logo.png`;

export const homeStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'REVOLRA',
    url: `${SITE_URL}/`,
    logo: DEFAULT_SOCIAL_IMAGE,
    description:
      'REVOLRA builds digital products that make businesses smarter, simpler and more connected.',
    email: 'hello@evolra.com',
    telephone: '+91-63797-27040',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'REVOLRA',
    url: `${SITE_URL}/`,
  },
];

export const restoraStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'RESTORA',
  url: `${SITE_URL}/restora`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web browser',
  description:
    'RESTORA is a restaurant management platform with QR menus, live order tracking, draggable table layouts, waiter call assistance, digital KOT and push notifications.',
  publisher: {
    '@type': 'Organization',
    name: 'REVOLRA',
    url: `${SITE_URL}/`,
  },
};
