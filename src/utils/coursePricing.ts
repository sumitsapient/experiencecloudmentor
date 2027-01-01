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
  // Added 2027-01-01: countries with real Search Console impressions for our training queries
  // (not in TheKnowledgeAcademy's country list — chosen from our own demand data, not copied from theirs).
  { locale: 'en-de', hreflang: 'en-DE', label: 'Germany', amount: 450, currency: 'EUR', formatLocale: 'de-DE' },
  { locale: 'en-jp', hreflang: 'en-JP', label: 'Japan', amount: 78_250, currency: 'JPY', formatLocale: 'ja-JP' },
  { locale: 'en-br', hreflang: 'en-BR', label: 'Brazil', amount: 2_750, currency: 'BRL', formatLocale: 'pt-BR' },
  { locale: 'en-fr', hreflang: 'en-FR', label: 'France', amount: 450, currency: 'EUR', formatLocale: 'fr-FR' },
  { locale: 'en-pl', hreflang: 'en-PL', label: 'Poland', amount: 2_000, currency: 'PLN', formatLocale: 'pl-PL' },
  { locale: 'en-es', hreflang: 'en-ES', label: 'Spain', amount: 450, currency: 'EUR', formatLocale: 'es-ES' },
  { locale: 'en-vn', hreflang: 'en-VN', label: 'Vietnam', amount: 12_497_850, currency: 'VND', formatLocale: 'vi-VN' },
  { locale: 'en-pk', hreflang: 'en-PK', label: 'Pakistan', amount: 132_700, currency: 'PKR', formatLocale: 'en-PK' },
  { locale: 'en-ar', hreflang: 'en-AR', label: 'Argentina', amount: 782_850, currency: 'ARS', formatLocale: 'es-AR' },
  // Added 2027-01-01 (second pass): forward-looking coverage for major economies with no
  // current Search Console demand yet — real currency conversions, no fabricated local presence.
  { locale: 'en-nl', hreflang: 'en-NL', label: 'Netherlands', amount: 450, currency: 'EUR', formatLocale: 'nl-NL' },
  { locale: 'en-ch', hreflang: 'en-CH', label: 'Switzerland', amount: 400, currency: 'CHF', formatLocale: 'de-CH' },
  { locale: 'en-be', hreflang: 'en-BE', label: 'Belgium', amount: 450, currency: 'EUR', formatLocale: 'nl-BE' },
  { locale: 'en-at', hreflang: 'en-AT', label: 'Austria', amount: 450, currency: 'EUR', formatLocale: 'de-AT' },
  { locale: 'en-it', hreflang: 'en-IT', label: 'Italy', amount: 450, currency: 'EUR', formatLocale: 'it-IT' },
  { locale: 'en-pt', hreflang: 'en-PT', label: 'Portugal', amount: 450, currency: 'EUR', formatLocale: 'pt-PT' },
  { locale: 'en-se', hreflang: 'en-SE', label: 'Sweden', amount: 5_100, currency: 'SEK', formatLocale: 'sv-SE' },
  { locale: 'en-no', hreflang: 'en-NO', label: 'Norway', amount: 4_800, currency: 'NOK', formatLocale: 'nb-NO' },
  { locale: 'en-dk', hreflang: 'en-DK', label: 'Denmark', amount: 3_400, currency: 'DKK', formatLocale: 'da-DK' },
  { locale: 'en-fi', hreflang: 'en-FI', label: 'Finland', amount: 450, currency: 'EUR', formatLocale: 'fi-FI' },
  { locale: 'en-cz', hreflang: 'en-CZ', label: 'Czech Republic', amount: 11_150, currency: 'CZK', formatLocale: 'cs-CZ' },
  { locale: 'en-hu', hreflang: 'en-HU', label: 'Hungary', amount: 165_400, currency: 'HUF', formatLocale: 'hu-HU' },
  { locale: 'en-ro', hreflang: 'en-RO', label: 'Romania', amount: 2_450, currency: 'RON', formatLocale: 'ro-RO' },
  { locale: 'en-gr', hreflang: 'en-GR', label: 'Greece', amount: 450, currency: 'EUR', formatLocale: 'el-GR' },
  { locale: 'en-sa', hreflang: 'en-SA', label: 'Saudi Arabia', amount: 1_800, currency: 'SAR', formatLocale: 'en-SA' },
  { locale: 'en-qa', hreflang: 'en-QA', label: 'Qatar', amount: 1_750, currency: 'QAR', formatLocale: 'en-QA' },
  { locale: 'en-kw', hreflang: 'en-KW', label: 'Kuwait', amount: 150, currency: 'KWD', formatLocale: 'en-KW' },
  { locale: 'en-il', hreflang: 'en-IL', label: 'Israel', amount: 1_600, currency: 'ILS', formatLocale: 'en-IL' },
  { locale: 'en-eg', hreflang: 'en-EG', label: 'Egypt', amount: 25_650, currency: 'EGP', formatLocale: 'en-EG' },
  { locale: 'en-ke', hreflang: 'en-KE', label: 'Kenya', amount: 62_550, currency: 'KES', formatLocale: 'en-KE' },
  { locale: 'en-kr', hreflang: 'en-KR', label: 'South Korea', amount: 639_150, currency: 'KRW', formatLocale: 'ko-KR' },
  { locale: 'en-tw', hreflang: 'en-TW', label: 'Taiwan', amount: 15_950, currency: 'TWD', formatLocale: 'zh-TW' },
  { locale: 'en-cn', hreflang: 'en-CN', label: 'China', amount: 3_200, currency: 'CNY', formatLocale: 'zh-CN' },
  { locale: 'en-id', hreflang: 'en-ID', label: 'Indonesia', amount: 8_898_500, currency: 'IDR', formatLocale: 'id-ID' },
  { locale: 'en-th', hreflang: 'en-TH', label: 'Thailand', amount: 16_400, currency: 'THB', formatLocale: 'th-TH' },
  { locale: 'en-bd', hreflang: 'en-BD', label: 'Bangladesh', amount: 60_200, currency: 'BDT', formatLocale: 'en-BD' },
  { locale: 'en-mx', hreflang: 'en-MX', label: 'Mexico', amount: 9_650, currency: 'MXN', formatLocale: 'es-MX' },
  { locale: 'en-cl', hreflang: 'en-CL', label: 'Chile', amount: 492_250, currency: 'CLP', formatLocale: 'es-CL' },
  { locale: 'en-co', hreflang: 'en-CO', label: 'Colombia', amount: 1_671_700, currency: 'COP', formatLocale: 'es-CO' },
] as const;

export type CourseLocale = (typeof courseRegions)[number]['locale'];

export const coursePriceConversionDate = '1 Jan 2027';

export function getCourseRate(locale: CourseLocale) {
  const region = courseRegions.find((entry) => entry.locale === locale);
  if (!region) throw new Error(`No course pricing configured for locale "${locale}".`);

  const { amount, currency, formatLocale } = region;
  // Force the ISO code wherever the default symbol is ambiguous (shared "$"/"¥" glyphs, e.g. ARS vs
  // USD or CNY vs JPY) or renders in a non-Latin script/RTL mark that would look inconsistent on this
  // otherwise English, LTR site (SAR, QAR, KWD, ILS, EGP, BDT).
  const currencyDisplay = [
    'USD', 'CAD', 'AUD', 'SGD', 'NZD', 'ZAR', 'ARS', 'TWD', 'MXN', 'CLP', 'COP', 'CNY',
    'SAR', 'QAR', 'KWD', 'ILS', 'EGP', 'BDT',
  ].includes(currency)
    ? 'code'
    : 'symbol';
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
