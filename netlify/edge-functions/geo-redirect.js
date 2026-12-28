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
};

const supportedLocales = new Set(['en', ...Object.values(countryLocales)]);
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

function setLocaleCookie(cookies, locale) {
  cookies.set({
    name: 'site_locale',
    value: locale,
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'Lax',
    secure: true,
  });
}

export default async (request, { cookies, geo }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;

  const url = new URL(request.url);
  if (!isLocalizablePath(url.pathname)) return;

  const requestedLocale = url.searchParams.get('region');
  if (requestedLocale && supportedLocales.has(requestedLocale)) {
    setLocaleCookie(cookies, requestedLocale);
    url.searchParams.delete('region');
    return Response.redirect(url, 302);
  }

  const routeLocale = getRouteLocale(url.pathname);
  if (routeLocale) {
    setLocaleCookie(cookies, routeLocale);
    return;
  }

  const savedLocale = cookies.get('site_locale');
  const locale = supportedLocales.has(savedLocale)
    ? savedLocale
    : countryLocales[geo?.country?.code?.toUpperCase()] ?? 'en';

  if (locale === 'en') {
    setLocaleCookie(cookies, locale);
    return;
  }

  url.pathname = `/${locale}${url.pathname === '/' ? '' : url.pathname}`;
  return Response.redirect(url, 302);
};

export const config = { path: '/*' };
