const countryLocales = {
  IN: 'en-in',
  US: 'en-us',
  GB: 'en-gb',
  CA: 'en-ca',
  AU: 'en-au',
  SG: 'en-sg',
  AE: 'en-ae',
  NZ: 'en-nz',
  ZA: 'en-za',
  IE: 'en-ie',
  HK: 'en-hk',
  MY: 'en-my',
  PH: 'en-ph',
  NG: 'en-ng',
  DE: 'en-de',
  JP: 'en-jp',
  BR: 'en-br',
  FR: 'en-fr',
  PL: 'en-pl',
  ES: 'en-es',
  VN: 'en-vn',
  PK: 'en-pk',
  AR: 'en-ar',
  NL: 'en-nl',
  CH: 'en-ch',
  BE: 'en-be',
  AT: 'en-at',
  IT: 'en-it',
  PT: 'en-pt',
  SE: 'en-se',
  NO: 'en-no',
  DK: 'en-dk',
  FI: 'en-fi',
  CZ: 'en-cz',
  HU: 'en-hu',
  RO: 'en-ro',
  GR: 'en-gr',
  SA: 'en-sa',
  QA: 'en-qa',
  KW: 'en-kw',
  IL: 'en-il',
  EG: 'en-eg',
  KE: 'en-ke',
  KR: 'en-kr',
  TW: 'en-tw',
  CN: 'en-cn',
  ID: 'en-id',
  TH: 'en-th',
  BD: 'en-bd',
  MX: 'en-mx',
  CL: 'en-cl',
  CO: 'en-co',
};

const supportedLocales = new Set(Object.values(countryLocales));
const localizableRoutes = new Set([
  'about',
  'blog',
  'certifications',
  'contact',
  'courses',
  'faq',
  'services',
]);

function getRouteLocale(pathname) {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return supportedLocales.has(firstSegment) ? firstSegment : null;
}

function isLocalizablePath(pathname) {
  if (pathname === '/') return true;
  const segments = pathname.split('/').filter(Boolean);
  return segments.length > 0 && localizableRoutes.has(segments[0]);
}

export default async (request, { geo }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;

  const url = new URL(request.url);
  if (!isLocalizablePath(url.pathname)) return;

  const routeLocale = getRouteLocale(url.pathname);
  if (routeLocale) return;

  const locale = countryLocales[geo?.country?.code?.toUpperCase()] ?? 'en';

  if (locale === 'en') return;

  url.pathname = `/${locale}${url.pathname === '/' ? '' : url.pathname}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.toString(),
      'Cache-Control': 'private, no-store',
    },
  });
};

export const config = { path: '/*' };
