import { BLOG_ARTICLES, type BlogArticle } from '../data/blogData.ts';
import {
  ABBREVIATIONS,
  STITCHES,
  US_UK_TERMS,
  type StitchItem,
} from '../data/crochetData.ts';
import {
  INDEXABLE_CANONICAL_PATHS,
  normalizeCanonicalOrigin,
  type ResolvedRoute,
} from './routes.ts';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toWebpAssetUrl(origin: string, jpgPath: string): string {
  const cleanPath = jpgPath.endsWith('.jpg')
    ? `${jpgPath.slice(0, -4)}.webp`
    : jpgPath;
  return `${origin}${cleanPath}`;
}

/**
 * Computes the complete ordered list of canonical, indexable URLs directly
 * from the active stitch and blog content modules so any added/removed public
 * page or blog article automatically updates /sitemap.xml.
 */
export function getDynamicIndexablePaths(): string[] {
  const seen = new Set<string>();
  const ordered = [
    '/',
    '/about',
    '/learn',
    ...STITCHES.map((stitch) => `/learn/${stitch.id}`),
    '/blog',
    ...BLOG_ARTICLES.map((article) => article.url),
    ...INDEXABLE_CANONICAL_PATHS,
  ];

  const result: string[] = [];
  for (const routePath of ordered) {
    if (!seen.has(routePath)) {
      seen.add(routePath);
      result.push(routePath);
    }
  }
  return result;
}

export function buildSitemapXml(rawOrigin: string): string {
  const origin = normalizeCanonicalOrigin(rawOrigin) ?? rawOrigin.replace(/\/+$/, '');
  const paths = getDynamicIndexablePaths();
  const urlNodes = paths
    .map(
      (routePath) =>
        `  <url>\n    <loc>${escapeXml(`${origin}${routePath}`)}</loc>\n  </url>`
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(rawOrigin: string): string {
  const origin = normalizeCanonicalOrigin(rawOrigin) ?? rawOrigin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildBreadcrumbList(
  origin: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function buildStitchHowToSchema(
  origin: string,
  stitch: StitchItem,
  canonicalUrl: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Crochet the ${stitch.name} (${stitch.abbreviation})`,
    description: stitch.description,
    url: canonicalUrl,
    image: toWebpAssetUrl(origin, stitch.imageUrl),
    step: stitch.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.title,
      text: step.instruction,
    })),
  };
}

export function buildBlogArticleJsonLd(
  origin: string,
  article: BlogArticle
): Record<string, unknown>[] {
  const canonicalUrl = `${origin}${article.url}`;
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Loop & Learn',
      url: `${origin}/`,
      description:
        'Beginner-first crochet education website teaching essential US crochet stitches, abbreviations, and troubleshooting.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${origin}/`,
      name: 'Loop & Learn',
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
    buildBreadcrumbList(origin, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: article.title, path: article.url },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      image: [toWebpAssetUrl(origin, article.coverImage)],
      keywords: [
        ...article.seoKeywords.mainKeywords,
        article.seoKeywords.additionalKeyword,
      ].join(', '),
      articleSection: article.category,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqSection.items.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];
}

/**
 * Generates accurate Schema.org JSON-LD matching the exact visible content
 * of each indexable 200 route. Never emits fake dates, reviews, or ratings.
 */
export function buildRouteJsonLd(
  resolved: ResolvedRoute,
  rawOrigin: string
): Record<string, unknown>[] {
  const origin = normalizeCanonicalOrigin(rawOrigin) ?? rawOrigin.replace(/\/+$/, '');
  if (resolved.status !== 200) {
    return [];
  }

  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const baseNodes: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Loop & Learn',
      url: `${origin}/`,
      description:
        'Beginner-first crochet education website teaching essential US crochet stitches, abbreviations, and troubleshooting.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${origin}/`,
      name: 'Loop & Learn',
      description:
        'A beginner-friendly guide to basic crochet stitches, abbreviations, and step-by-step visual tutorials.',
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
  ];

  const canonicalUrl = `${origin}${resolved.canonicalPath}`;

  switch (resolved.page) {
    case 'home':
      return [
        ...baseNodes,
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          url: `${origin}/`,
          name: resolved.meta.title,
          description: resolved.meta.description,
          isPartOf: { '@id': websiteId },
        },
      ];

    case 'about':
      return [
        ...baseNodes,
        buildBreadcrumbList(origin, [
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: canonicalUrl,
          name: resolved.meta.title,
          description: resolved.meta.description,
          isPartOf: { '@id': websiteId },
          mainEntity: { '@id': organizationId },
        },
      ];

    case 'learn': {
      const activeStitch =
        STITCHES.find((s) => s.id === (resolved.stitchId ?? 'ch')) ??
        STITCHES[0];
      const isDirectStitchPage = resolved.canonicalPath.startsWith('/learn/');
      const breadcrumbs = isDirectStitchPage
        ? [
            { name: 'Home', path: '/' },
            { name: 'Learn Crochet', path: '/learn' },
            {
              name: `${activeStitch.name} (${activeStitch.abbreviation})`,
              path: resolved.canonicalPath,
            },
          ]
        : [
            { name: 'Home', path: '/' },
            { name: 'Learn Crochet', path: '/learn' },
          ];

      return [
        ...baseNodes,
        buildBreadcrumbList(origin, breadcrumbs),
        buildStitchHowToSchema(origin, activeStitch, canonicalUrl),
      ];
    }

    case 'blog':
      return [
        ...baseNodes,
        buildBreadcrumbList(origin, [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          url: canonicalUrl,
          name: 'The Loop & Learn Blog',
          description: resolved.meta.description,
          publisher: { '@id': organizationId },
          isPartOf: { '@id': websiteId },
          blogPost: BLOG_ARTICLES.map((article) => ({
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.shortDescription,
            url: `${origin}${article.url}`,
            image: toWebpAssetUrl(origin, article.coverImage),
          })),
        },
      ];

    case 'blog-article': {
      const article =
        BLOG_ARTICLES.find((a) => a.slug === resolved.blogSlug) ??
        BLOG_ARTICLES[0];
      return buildBlogArticleJsonLd(origin, article);
    }

    default:
      return baseNodes;
  }
}

function renderSiteHeaderHtml(): string {
  return `<header class="border-b border-[#51443D]/10 bg-[#FFF9F2]">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="/" class="font-display text-2xl text-[#51443D]">Loop &amp; Learn</a>
      <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#51443D]">
        <a href="/">Home</a>
        <a href="/learn">Learn Crochet</a>
        <a href="/learn#abbreviations">Cheat Sheet</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
      </nav>
    </div>
  </header>`;
}

function renderSiteFooterHtml(): string {
  return `<footer class="border-t border-[#51443D]/10 bg-[#FFF9F2] py-10">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <p class="font-display text-xl text-[#51443D]">Loop &amp; Learn</p>
      <p class="mt-2 text-sm text-[#51443D]/80">A calm, beginner-friendly guide to crochet stitches, abbreviations, and getting comfortable with your very first hook. All tutorials use US crochet terminology.</p>
      <nav aria-label="Footer navigation" class="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#51443D]">
        <a href="/">Home</a>
        <a href="/learn">Learn Crochet</a>
        <a href="/learn#abbreviations">Abbreviations</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
      </nav>
    </div>
  </footer>`;
}

/**
 * Renders lightweight, semantic, branded HTML inside #root on initial server
 * response so search engines and AI crawlers understand every page's structure,
 * headings, copy, and internal links without needing JavaScript execution.
 * Replaced seamlessly by React's createRoot().render() in the browser.
 */
export function renderCrawlablePageShell(resolved: ResolvedRoute): string {
  let mainHtml = '';

  if (resolved.status === 410) {
    mainHtml = `<section class="mx-auto max-w-3xl px-4 py-16">
      <p class="text-sm font-semibold text-[#7A5450]">HTTP 410 · Permanently Removed</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">${escapeHtmlText(resolved.entry.heading)}</h1>
      <p class="mt-4 text-base text-[#51443D]/85">${escapeHtmlText(resolved.entry.message)}</p>
      <p class="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
        <a href="/">Return to Homepage</a>
        <a href="/learn">Explore Stitch Guide</a>
        <a href="/blog">Visit the Blog</a>
      </p>
    </section>`;
  } else if (resolved.status === 404) {
    mainHtml = `<section class="mx-auto max-w-4xl px-4 py-16">
      <p class="text-sm font-semibold text-[#7A5450]">Error 404 · Page Not Found</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">Oops! This stitch doesn&apos;t exist.</h1>
      <p class="mt-4 text-base text-[#51443D]/85">We couldn&apos;t find the requested page ${escapeHtmlText(resolved.requestedPath)}.</p>
      <nav aria-label="Helpful links" class="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
        <a href="/">Return to Homepage</a>
        <a href="/learn">Learn Crochet Stitches</a>
        <a href="/blog">Visit the Crochet Blog</a>
      </nav>
    </section>`;
  } else if (resolved.status === 200 && resolved.page === 'home') {
    const stitchCardsHtml = STITCHES.map(
      (s) =>
        `<article class="rounded-2xl border border-[#51443D]/10 bg-white p-5">
          <img src="${escapeHtmlText(s.imageUrl)}" alt="${escapeHtmlText(s.imageAlt)}" width="1200" height="896" />
          <p class="mt-2 text-xs font-semibold">${escapeHtmlText(s.abbreviation)}</p>
          <h3 class="mt-1 font-display text-2xl"><a href="/learn/${escapeHtmlText(s.id)}">${escapeHtmlText(s.name)}</a></h3>
          <p class="mt-2 text-sm">${escapeHtmlText(s.oneLineSummary)}</p>
        </article>`
    ).join('\n');

    mainHtml = `<section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-[#7A5450]">Beginner Crochet Guide · US Terminology</p>
      <h1 class="mt-3 font-display text-4xl text-[#51443D] sm:text-5xl">Your first loop starts here.</h1>
      <p class="mt-4 max-w-xl text-base text-[#51443D]/85">New to crochet? Don&apos;t worry! Learn the basic stitches, understand crochet abbreviations and start creating something beautiful, one stitch at a time.</p>
      <img src="/src/assets/images/hero_crochet_studio_1797388868871.jpg" alt="Pastel dusty pink, sage green, and lavender cotton yarn balls arranged beside wooden crochet hooks and a cream handmade crochet coaster on warm linen." width="1200" height="896" />
      <p class="mt-4 flex flex-wrap gap-4"><a href="/learn/ch">Start Learning</a> <a href="/learn">Visit the Crochet Stitch Guide</a></p>
    </section>
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 class="font-display text-3xl text-[#51443D]">So, what exactly is crochet?</h2>
      <p class="mt-3 text-base">Crochet is a creative craft where you use a hook and yarn to make fabric, accessories and all kinds of handmade creations. Unlike knitting, crochet uses just one hook and one active loop at a time.</p>
    </section>
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 class="font-display text-3xl text-[#51443D]">Let&apos;s learn the basics!</h2>
      <div class="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">${stitchCardsHtml}</div>
    </section>`;
  } else if (resolved.status === 200 && resolved.page === 'about') {
    mainHtml = `<article class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-[#7A5450]">Our Story · Beginner-First Education</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">A little about Loop &amp; Learn</h1>
      <p class="mt-4 text-base">Loop &amp; Learn was created to make learning crochet feel less confusing and a lot more enjoyable. We believe that anyone can learn this beautiful craft, even if they&apos;re starting with absolutely no experience.</p>
      <h2 class="mt-8 font-display text-3xl text-[#51443D]">Designed for your very first stitches</h2>
      <p class="mt-3 text-base">Every tutorial uses plain, friendly language, accurate stitch visuals, and a searchable US crochet abbreviations glossary.</p>
      <p class="mt-6 flex flex-wrap gap-4"><a href="/learn">Explore the Stitch Guide</a> <a href="/blog">Read the Crochet Blog</a></p>
    </article>`;
  } else if (resolved.status === 200 && resolved.page === 'learn') {
    const activeStitch =
      STITCHES.find((s) => s.id === (resolved.stitchId ?? 'ch')) ?? STITCHES[0];
    const stitchLinks = STITCHES.map(
      (s) =>
        `<li><a href="/learn/${escapeHtmlText(s.id)}">${escapeHtmlText(s.name)} (${escapeHtmlText(s.abbreviation)})</a> — ${escapeHtmlText(s.oneLineSummary)}</li>`
    ).join('\n');
    const stepsHtml = activeStitch.steps
      .map(
        (step) =>
          `<li><strong>${escapeHtmlText(step.title)}:</strong> ${escapeHtmlText(step.instruction)}</li>`
      )
      .join('\n');
    const abbrRows = ABBREVIATIONS.map(
      (entry) =>
        `<tr><td>${escapeHtmlText(entry.abbr)}</td><td>${escapeHtmlText(entry.fullName)}</td><td>${escapeHtmlText(entry.meaning)}</td></tr>`
    ).join('\n');
    const usUkRows = US_UK_TERMS.map(
      (row) =>
        `<tr><td>${escapeHtmlText(row.us)}</td><td>${escapeHtmlText(row.uk)}</td></tr>`
    ).join('\n');

    mainHtml = `<article class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-[#7A5450]">Step-by-Step Stitch Library · US Terminology</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">The Crochet Stitch Guide</h1>
      <p class="mt-3 text-base">Everything you need to know about the six basic US crochet stitches: Chain, Slip Stitch, Single Crochet, Half Double Crochet, Double Crochet, and Treble Crochet.</p>
      <h2 class="mt-8 font-display text-3xl text-[#51443D]">${escapeHtmlText(activeStitch.name)} (${escapeHtmlText(activeStitch.abbreviation)})</h2>
      <img src="${escapeHtmlText(activeStitch.imageUrl)}" alt="${escapeHtmlText(activeStitch.imageAlt)}" width="1200" height="896" />
      <p class="mt-3 text-base">${escapeHtmlText(activeStitch.description)}</p>
      <h3 class="mt-6 font-display text-2xl text-[#51443D]">Step-by-step instructions</h3>
      <ol class="mt-3 space-y-2">${stepsHtml}</ol>
      <h2 class="mt-8 font-display text-2xl text-[#51443D]">Six Essential Stitches</h2>
      <ul class="mt-3 space-y-2">${stitchLinks}</ul>
      <h2 id="us-uk-terms" class="mt-8 font-display text-2xl text-[#51443D]">US vs. UK Crochet Terms</h2>
      <table><thead><tr><th>US Term</th><th>UK Equivalent</th></tr></thead><tbody>${usUkRows}</tbody></table>
      <h2 id="abbreviations" class="mt-8 font-display text-2xl text-[#51443D]">Crochet Abbreviations Cheat Sheet</h2>
      <table><thead><tr><th>Abbreviation</th><th>Full Name</th><th>Meaning</th></tr></thead><tbody>${abbrRows}</tbody></table>
    </article>`;
  } else if (resolved.status === 200 && resolved.page === 'blog') {
    const cardsHtml = BLOG_ARTICLES.map(
      (a) => `<article class="rounded-2xl border border-[#51443D]/10 bg-white p-5">
        <img src="${escapeHtmlText(a.coverImage)}" alt="${escapeHtmlText(a.coverAlt)}" width="1376" height="768" />
        <p class="mt-2 text-xs font-semibold">${escapeHtmlText(a.category)} · ${escapeHtmlText(a.readingTime)}</p>
        <h2 class="mt-1 font-display text-2xl text-[#51443D]"><a href="${escapeHtmlText(a.url)}">${escapeHtmlText(a.title)}</a></h2>
        <p class="mt-2 text-sm">${escapeHtmlText(a.shortDescription)}</p>
        <p class="mt-3"><a href="${escapeHtmlText(a.url)}">Read Article</a></p>
      </article>`
    ).join('\n');

    mainHtml = `<section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-[#7A5450]">Guides &amp; Tips · US Crochet Terminology</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">The Loop &amp; Learn Blog</h1>
      <p class="mt-3 text-base">A little inspiration, a little learning and lots of crochet!</p>
      <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">${cardsHtml}</div>
    </section>`;
  } else if (resolved.status === 200 && resolved.page === 'blog-article') {
    const article =
      BLOG_ARTICLES.find((a) => a.slug === resolved.blogSlug) ??
      BLOG_ARTICLES[0];
    const sectionsHtml = article.sections
      .map((sec) => {
        const paras = sec.paragraphs
          .map((p) => `<p class="mt-3 text-base leading-relaxed">${escapeHtmlText(p)}</p>`)
          .join('');
        const bullets = sec.bullets?.length
          ? `<ul class="mt-3 space-y-1">${sec.bullets
              .map(
                (b) =>
                  `<li>${b.label ? `<strong>${escapeHtmlText(b.label)}: </strong>` : ''}${escapeHtmlText(b.text)}</li>`
              )
              .join('')}</ul>`
          : '';
        const steps = sec.numberedSteps?.length
          ? `<ol class="mt-3 space-y-1">${sec.numberedSteps
              .map((s) => `<li>${escapeHtmlText(s)}</li>`)
              .join('')}</ol>`
          : '';
        const mistakes = sec.mistakeBlocks?.length
          ? sec.mistakeBlocks
              .map(
                (m) => `<section class="mt-4">
                  <h3 class="font-display text-xl">${m.number}. ${escapeHtmlText(m.title)}</h3>
                  <p>${escapeHtmlText(m.whatItIs)} ${escapeHtmlText(m.effectOnProject)}</p>
                  <p><strong>How to prevent it:</strong> ${escapeHtmlText(m.preventionTip)}</p>
                </section>`
              )
              .join('')
          : '';
        return `<section id="${escapeHtmlText(sec.id)}" class="mt-8">
          <h2 class="font-display text-2xl text-[#51443D]">${escapeHtmlText(sec.heading)}</h2>
          ${paras}${bullets}${steps}${mistakes}
        </section>`;
      })
      .join('\n');

    const faqHtml = article.faqSection.items
      .map(
        (faq) => `<div class="mt-4">
          <h3 class="font-display text-xl text-[#51443D]">${escapeHtmlText(faq.question)}</h3>
          <p class="mt-1 text-base">${escapeHtmlText(faq.answer)}</p>
        </div>`
      )
      .join('\n');

    mainHtml = `<article class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" class="text-xs font-semibold text-[#51443D]/75">
        <a href="/">Home</a> &gt; <a href="/blog">Blog</a> &gt; <span>${escapeHtmlText(article.title)}</span>
      </nav>
      <p class="mt-4 text-sm font-semibold text-[#7A5450]">${escapeHtmlText(article.category)} · ${escapeHtmlText(article.readingTime)} · US Crochet Terms</p>
      <h1 class="mt-2 font-display text-4xl text-[#51443D]">${escapeHtmlText(article.title)}</h1>
      <p class="mt-4 text-base">${escapeHtmlText(article.intro)}</p>
      <img src="${escapeHtmlText(article.coverImage)}" alt="${escapeHtmlText(article.coverAlt)}" width="1376" height="768" />
      ${sectionsHtml}
      <section id="${escapeHtmlText(article.faqSection.id)}" class="mt-10">
        <h2 class="font-display text-2xl text-[#51443D]">${escapeHtmlText(article.faqSection.heading)}</h2>
        ${faqHtml}
      </section>
      <p class="mt-8 flex flex-wrap gap-4"><a href="/blog">Back to Blog</a> <a href="/learn">Explore the Stitch Guide</a></p>
    </article>`;
  }

  return `<div class="flex min-h-screen flex-col bg-[#FFF9F2] text-[#51443D]">
    ${renderSiteHeaderHtml()}
    <main id="main-content" class="flex-1">${mainHtml}</main>
    ${renderSiteFooterHtml()}
  </div>`;
}
