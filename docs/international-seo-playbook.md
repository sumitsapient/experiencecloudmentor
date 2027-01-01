# International SEO and Authority Playbook

Baseline from the October 1, 2026 GSC export: 808 impressions and 10 clicks across 12 active days. The United States produced 495 impressions at 0.20% CTR; India produced 87 impressions at 8.05% CTR. Treat early rankings as directional until each page has at least several weeks of stable data.

## Every 14 days

Export GSC Web performance data for Queries, Pages, Countries, and Devices. Compare the latest 14 days with the previous 14 days.

Prioritize pages using this order:

1. Positions 4-15 with meaningful impressions and low CTR.
2. Positions 16-30 with a close match between query and page intent.
3. Pages gaining impressions in the United States, United Kingdom, Canada, Australia, and Europe.
4. Mobile pages whose average position materially trails desktop.

For each updated page, record the date, query target, title change, content change, and expected result. Avoid changing the same title repeatedly before enough new data exists.

## Link-worthy assets

Promote assets that provide standalone technical value:

- Federated Audience Composition workflow diagram.
- AEP Edge Network routing diagram.
- Adobe product comparison tables.
- Certification study plans and checklists.

Permit editorial reuse of original diagrams when the publisher links to the source article and credits ExperienceCloudMentor.

## Distribution workflow

For each substantial article update:

1. Publish one LinkedIn post containing the key answer or diagram, not only a link teaser.
2. Share the article in a relevant Adobe Experience League discussion when it directly answers the question.
3. Send it to Adobe-focused newsletter or community editors with a one-sentence explanation of the unique value.
4. Reference it from relevant GitHub examples or project documentation only when the article adds implementation context.
5. Revisit the article after 30 days and update weak sections using real query data.

## Outreach targets

Build a small, relevant list rather than buying placements:

- Adobe Experience League community contributors.
- Adobe Experience Cloud newsletters and independent blogs.
- AEM, AEP, MarTech, experimentation, and customer-data podcasts.
- Consultants writing about adjacent Adobe products.
- Technical training directories with editorial review.
- Conference and meetup organizers accepting practitioner sessions.

Reject paid link networks, bulk guest-post packages, unrelated directories, and reciprocal-link schemes.

## Outreach note

Subject: Practical resource for your Adobe Experience Platform readers

Hi [Name],

I published a practitioner-focused guide to [specific topic], including [original diagram, comparison, or implementation detail]. It may be useful for your readers working on [specific problem]. Here is the resource: [URL].

If you cover this topic, you are welcome to reference the diagram with attribution and a link to the original guide.

Regards,
[Name]

## International conversion checks

Review course and service pages quarterly to ensure they clearly state:

- Worldwide remote delivery.
- Supported scheduling across international time zones.
- Response time and discovery process.
- Engagement deliverables.
- Payment and pricing information when approved for publication.
- Testimonials only when attributable and permitted.

Course routes retain `/courses/` as the global default (`en`) and support English regional locales `en-IN`, `en-US`, `en-GB`, `en-CA`, `en-AU`, `en-SG`, `en-AE`, `en-NZ`, `en-ZA`, `en-IE`, `en-HK`, `en-MY`, `en-PH`, `en-NG`, `en-DE`, `en-JP`, `en-BR`, `en-FR`, `en-PL`, `en-ES`, `en-VN`, `en-PK`, `en-AR`, `en-NL`, `en-CH`, `en-BE`, `en-AT`, `en-IT`, `en-PT`, `en-SE`, `en-NO`, `en-DK`, `en-FI`, `en-CZ`, `en-HU`, `en-RO`, `en-GR`, `en-SA`, `en-QA`, `en-KW`, `en-IL`, `en-EG`, `en-KE`, `en-KR`, `en-TW`, `en-CN`, `en-ID`, `en-TH`, `en-BD`, `en-MX`, `en-CL`, and `en-CO`. Each catalog and course detail page emits a self-canonical URL and reciprocal `hreflang` links for all supported locales plus `x-default`. These routes currently share English course content; do not treat them as translated pages.

The `en-DE`, `en-JP`, `en-BR`, `en-FR`, `en-PL`, `en-ES`, `en-VN`, `en-PK`, and `en-AR` locales were added 2027-01-01 based on real GSC impressions from those countries (not copied from a competitor's country list) — see the change log below.

The published training rate is ₹45,000 per participant per 8-hour day. Regional equivalents are INR 45,000, USD 500, GBP 400, CAD 700, AUD 750, SGD 650, AED 1,800, NZD 900, ZAR 8,600, EUR 450, HKD 3,800, MYR 2,000, PHP 31,000, NGN 676,300, JPY 78,250, BRL 2,750, PLN 2,000, VND 12,497,850, PKR 132,700, ARS 782,850, CHF 400, SEK 5,100, NOK 4,800, DKK 3,400, CZK 11,150, HUF 165,400, RON 2,450, SAR 1,800, QAR 1,750, KWD 150, ILS 1,600, EGP 25,650, KES 62,550, KRW 639,150, TWD 15,950, CNY 3,200, IDR 8,898,500, THB 16,400, BDT 60,200, MXN 9,650, CLP 492,250, and COP 1,671,700 (France, Spain, Netherlands, Belgium, Austria, Italy, Portugal, Finland, and Greece also use EUR 450). Converted rates use [ExchangeRate-API reference rates](https://open.er-api.com/v6/latest/INR) dated 2027-01-01 and are rounded to the nearest 50. The full-course fee is confirmed against the agreed training hours and schedule; do not imply that the day rate is the total fee for every course.

Onsite training is available worldwide: a trainer delivers the course at the client's location. Don't describe this as a local office or permanent classroom presence in any country.

### Course localization workflow

1. Use Search Console country/query data to prioritize a market; don't add every country by default.
2. Before a non-English launch, prepare and review translated course titles, descriptions, curriculum, FAQs, calls to action, and legal/pricing language.
3. Add the BCP 47 locale and verified market currency/rate to `astro.config.mjs` and `src/utils/coursePricing.ts`; add it to both regional course route generators.
4. Ensure each translated equivalent has a self-canonical and reciprocal `hreflang` entry. Keep `x-default` on the global `/courses/` page.
5. Run the production build and check generated catalogs/details, links, language metadata, canonicals, and alternates before publishing.
6. Record the exchange-rate source/date and review localized content and prices periodically. Confirm all market-specific dates, taxes, and availability before publishing them.

Do not create additional country pages unless they contain genuinely distinct regional information. Avoid near-duplicate location pages.

## Success measures

Track outcomes by country and page:

- Non-India impressions and clicks.
- CTR for queries in positions 1-10 and 11-20.
- Number of priority pages entering the top 10.
- Referring domains from relevant technical sites.
- Course and consulting enquiries by country.
- Mobile versus desktop position and conversion rate.

## Change log

### 2027-01-01 (third pass) — Forward-looking locale expansion

Added 29 more locales for major economies with no current Search Console demand, as a forward-looking bet rather than a demand-backed one: Netherlands, Switzerland, Belgium, Austria, Italy, Portugal, Sweden, Norway, Denmark, Finland, Czech Republic, Hungary, Romania, Greece, Saudi Arabia, Qatar, Kuwait, Israel, Egypt, Kenya, South Korea, Taiwan, China, Indonesia, Thailand, Bangladesh, Mexico, Chile, and Colombia. Each has a real currency conversion and reciprocal hreflang. Currency display forces the ISO code (not the native symbol) wherever the symbol is ambiguous (e.g. TWD/MXN/CLP/COP share "$" with USD; CNY shares "¥" with JPY) or would render in a non-Latin script/RTL mark inconsistent with the rest of the site (SAR, QAR, KWD, ILS, EGP, BDT). Deliberately excluded dozens of micro-markets from the same competitor's footprint (Aruba, Bermuda, Fiji, Grenada, etc.) with no plausible demand for this kind of training.

### 2027-01-01 — Real-demand locale expansion

Added 9 locales (`en-DE`, `en-JP`, `en-BR`, `en-FR`, `en-PL`, `en-ES`, `en-VN`, `en-PK`, `en-AR`) based on actual GSC impressions from those countries in the last-3-months export (Germany 448, Japan 443, France 309, Poland 265, Brazil 350, Spain 135, Vietnam 122, Pakistan 102, Argentina 101) — not copied from a competitor's country list. Each has a real currency conversion and reciprocal hreflang, following the existing course-localization workflow above.

### 2026-12-19 — GSC review (Sep 17 – Dec 17, 2026)

Baseline: 140 clicks, 17,615 impressions, 0.79% CTR. Desktop average position 16.2; mobile 22.9. United States: 9,037 impressions at 0.43% CTR (position 20.5). India: 2,527 impressions at 2.69% CTR. Daily impressions grew from roughly 100–150 in early October to 200–400 in December.

| Page | Query target (GSC data) | Change | Expected result |
| --- | --- | --- | --- |
| /blog/ajo-vs-adobe-campaign/ | "adobe journey optimizer", "what is AJO", "AJO pricing" (2,787 impr, 0.18% CTR, pos 18.4) | Title → "Adobe Journey Optimizer vs Adobe Campaign: Which to Use?"; short "What is AJO" section linking to the new AJO pillar; 3 FAQs. Generic "what is AJO" intent moved to /blog/adobe-journey-optimizer-guide/ to avoid cannibalization | CTR > 1% for comparison queries |
| /blog/adobe-experience-platform-edge-network-explained/ | "experience platform edge network" (434 impr, pos 9.4, 0 clicks); latency; ECID across browsers | New title/description; latency and ECID/FPID sections; 2 FAQs | First clicks on head term; top 8 |
| /blog/build-aem-component-sling-models/ | "sling model(s) in aem", "aem sling models" (~700 impr, pos 36–43) | Title → "Sling Models in AEM: …"; "What is a Sling Model" section; FAQ | Position < 20 |
| /blog/aem-vs-edge-delivery-services/ | "edge delivery versus traditional website publishing" (288 impr, pos 10.5); "when to use EDS with AEM sites" (pos 31.9) | New title; publishing-path section; decision heading renamed to match query; FAQ | Top 10 for both |
| /blog/aem-sites-vs-contentful-vs-sitecore/ | "aem sites vs traditional enterprise cms" (EN/DE/FR ~310 impr), "sitecore vs aem" | New title/description; "AEM vs traditional enterprise CMS" section; FAQ | Position < 20 |
| /blog/aem-sites-developer-certification-guide/ | "aem developer certification" (101 impr, pos 12.2) | Title/description refresh | Top 10 |
| /blog/adobe-target-vs-optimizely-vs-vwo/ | "optimizely vs adobe target" (542 impr, pos 9.2, 0 clicks) | Title/description refresh | CTR > 1% |
| /blog/aep-profile-not-appearing-after-ingestion/ | "which two options are required to enable ingested data for unified profile" (~250 impr, pos 26–32) | Direct bolded answer; FAQ; description | Top 10 / featured answer |
| /courses/adobe-target/, /ajo/, /eds/, /rtcdp/ | "adobe target training/tutorial", AJO/EDS/RTCDP training | New `seoTitle`/`seoDescription` course fields | Higher CTR on course pages |

Technical: canonical URLs now always end in `/`, and 28 internal Markdown links were changed to trailing-slash URLs. GSC showed split URLs (for example `/courses/rtcdp` and `/courses/rtcdp/`).

Next review: 2027-01-02. Compare the 14 days after deployment with the 14 days before. Do not re-edit these titles before then.

### 2026-12-19 (second pass) — content gaps and site upgrades

Query clusters from the same export that had no page built for them:

| New page | Query cluster (3-month GSC) | Notes |
| --- | --- | --- |
| /blog/adobe-journey-optimizer-guide/ | ~50 AJO question queries (850 impr, pos ~7, 0 clicks) plus generic AJO terms (900 impr, pos ~31) | Owns "what is AJO". The AJO vs Campaign post was retitled to comparison intent to avoid cannibalization. 6 AJO posts link to it. |
| /blog/what-is-adobe-edge-delivery-services/ | ~50 EDS queries (1,120 impr, pos ~24, 4 clicks) | Beginner entry point. The EDS architecture and AEM vs EDS posts link to it. |
| /blog/adobe-target-tutorial-for-beginners/ | Target training/tutorial queries (~620 impr, 0 clicks) | 4 Target posts link to it. |
| /certifications/ | AEM/Target/RTCDP/AJO/Experience Cloud certification queries (~740 impr, pos ~25) | Hub with an interactive path finder. Linked from the header, footer, and 4 certification posts. |

Site-wide:
- An "On this page" table of contents appears on posts with 4+ H2s.
- The sitemap has `<lastmod>` for all blog posts, taken from `modifiedDate` or `publishDate`.
- Course pages have a "Free {product} guides" section with 6 internal links each.
- The header nav now collapses below the `lg` breakpoint so the new Certifications link fits.

What to watch on 2027-01-02:
- Impressions and position for "adobe journey optimizer", "adobe eds", "adobe target tutorial", and "aem developer certification".
- Whether the AJO vs Campaign post keeps its comparison impressions after its retitle.
