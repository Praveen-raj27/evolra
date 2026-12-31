export const SITE_URL = 'https://revolra.in';
export const HOME_TITLE = 'REVOLRA | Technology Company & Digital Products';
export const HOME_DESCRIPTION =
  'REVOLRA is a technology product company building digital solutions for modern businesses. Discover RESTORA, our restaurant management software for QR menus, digital KOT and table service.';
export const RESTORA_TITLE = 'RESTORA | Restaurant Management Software in India';
export const RESTORA_DESCRIPTION =
  'Restaurant management software for QR menu ordering, digital KOT, table management, waiter calls and live order tracking. Try RESTORA free for one month.';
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
    'RESTORA is restaurant management software for QR menu ordering, live order tracking, draggable table layouts, waiter call assistance, digital kitchen order tickets and push notifications.',
  publisher: {
    '@type': 'Organization',
    name: 'REVOLRA',
    url: `${SITE_URL}/`,
  },
};
