export const courseRegions = [
  { locale: 'en', hreflang: 'en', label: 'Global', amount: 45_000, currency: 'INR', formatLocale: 'en-IN' },
  { locale: 'en-in', hreflang: 'en-IN', label: 'India', amount: 45_000, currency: 'INR', formatLocale: 'en-IN' },
  { locale: 'en-us', hreflang: 'en-US', label: 'United States', amount: 500, currency: 'USD', formatLocale: 'en-US' },
  { locale: 'en-gb', hreflang: 'en-GB', label: 'United Kingdom', amount: 400, currency: 'GBP', formatLocale: 'en-GB' },
  { locale: 'en-ca', hreflang: 'en-CA', label: 'Canada', amount: 700, currency: 'CAD', formatLocale: 'en-CA' },
  { locale: 'en-au', hreflang: 'en-AU', label: 'Australia', amount: 750, currency: 'AUD', formatLocale: 'en-AU' },
  { locale: 'en-sg', hreflang: 'en-SG', label: 'Singapore', amount: 650, currency: 'SGD', formatLocale: 'en-SG' },
  { locale: 'en-ae', hreflang: 'en-AE', label: 'United Arab Emirates', amount: 1_800, currency: 'AED', formatLocale: 'en-AE' },
  { locale: 'en-nz', hreflang: 'en-NZ', label: 'New Zealand', amount: 900, currency: 'NZD', formatLocale: 'en-NZ' },
  { locale: 'en-za', hreflang: 'en-ZA', label: 'South Africa', amount: 8_600, currency: 'ZAR', formatLocale: 'en-ZA' },
  { locale: 'en-ie', hreflang: 'en-IE', label: 'Ireland', amount: 450, currency: 'EUR', formatLocale: 'en-IE' },
  { locale: 'en-hk', hreflang: 'en-HK', label: 'Hong Kong', amount: 3_800, currency: 'HKD', formatLocale: 'en-HK' },
  { locale: 'en-my', hreflang: 'en-MY', label: 'Malaysia', amount: 2_000, currency: 'MYR', formatLocale: 'en-MY' },
  { locale: 'en-ph', hreflang: 'en-PH', label: 'Philippines', amount: 31_000, currency: 'PHP', formatLocale: 'en-PH' },
  { locale: 'en-ng', hreflang: 'en-NG', label: 'Nigeria', amount: 676_300, currency: 'NGN', formatLocale: 'en-NG' },
] as const;

export type CourseLocale = (typeof courseRegions)[number]['locale'];

export const coursePriceConversionDate = '28 Dec 2026';

export function getCourseRate(locale: CourseLocale) {
  const region = courseRegions.find((entry) => entry.locale === locale);
  if (!region) throw new Error(`No course pricing configured for locale "${locale}".`);

  const { amount, currency, formatLocale } = region;
  const currencyDisplay = ['USD', 'CAD', 'AUD', 'SGD', 'NZD', 'ZAR'].includes(currency) ? 'code' : 'symbol';
  return {
    amount: new Intl.NumberFormat(formatLocale, {
      style: 'currency',
      currency,
      currencyDisplay,
      maximumFractionDigits: 0,
    }).format(amount),
    currency,
  };
}
