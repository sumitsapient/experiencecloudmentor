import { courseRegions, type CourseLocale } from './coursePricing';

export function getSiteLocale(pathname: string): CourseLocale {
  return courseRegions.find(
    (region) => region.locale !== 'en' && (pathname === `/${region.locale}` || pathname.startsWith(`/${region.locale}/`)),
  )?.locale ?? 'en';
}

export function localizePath(pathname: string, locale: CourseLocale): string {
  const currentLocale = getSiteLocale(pathname);
  const unlocalizedPath = currentLocale === 'en'
    ? pathname
    : pathname.slice(`/${currentLocale}`.length) || '/';
  const path = unlocalizedPath.startsWith('/') ? unlocalizedPath : `/${unlocalizedPath}`;
  return locale === 'en' ? path : `/${locale}${path}`;
}

export function getSiteAlternates(pathname: string) {
  return [
    ...courseRegions.map((region) => ({
      hreflang: region.hreflang,
      pathname: localizePath(pathname, region.locale),
    })),
    {
      hreflang: 'x-default',
      pathname: localizePath(pathname, 'en'),
    },
  ];
}

export function getRegionalLocaleParams() {
  return courseRegions
    .filter((region) => region.locale !== 'en')
    .map((region) => ({ locale: region.locale }));
}
