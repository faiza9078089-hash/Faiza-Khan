export const STITCH_IDS = ['ch', 'sl-st', 'sc', 'hdc', 'dc', 'tr'] as const;
export type RouteStitchId = (typeof STITCH_IDS)[number];

export const BLOG_SLUGS = [
  'beginners-guide-to-crochet',
  'understanding-crochet-stitches',
  'common-crochet-mistakes',
] as const;
export type RouteBlogSlug = (typeof BLOG_SLUGS)[number];

export const INDEXABLE_CANONICAL_PATHS: readonly string[] = [
  '/',
  '/about',
  '/learn',
  ...STITCH_IDS.map((id) => `/learn/${id}`),
  '/blog',
  ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
];

/**
 * Normalizes a configured origin string into a clean HTTPS non-www origin
 * without a trailing slash (e.g. "http://www.example.com/" -> "https://example.com").
 */
export function normalizeCanonicalOrigin(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') {
    return null;
  }
  try {
    const withScheme = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    const hostname = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    const portPart = parsed.port ? `:${parsed.port}` : '';
    return `https://${hostname}${portPart}`;
  } catch {
    return null;
  }
}

export type PageView =
  | 'home'
  | 'learn'
  | 'blog'
  | 'blog-article'
  | 'about'
  | 'not-found'
  | 'gone';

export interface RouteMeta {
  title: string;
  description: string;
  keywords: string;
  robots?: string;
}

export interface TemporaryRedirectEntry {
  target: string;
  reason: string;
}

export interface GoneRouteEntry {
  title: string;
  heading: string;
  message: string;
}

export type ResolvedRoute =
  | {
      status: 200;
      page: 'home' | 'about' | 'learn' | 'blog' | 'blog-article';
      canonicalPath: string;
      stitchId?: RouteStitchId;
      blogSlug?: RouteBlogSlug;
      meta: RouteMeta;
    }
  | {
      status: 301;
      location: string;
      reason: string;
    }
  | {
      status: 302;
      location: string;
      reason: string;
    }
  | {
      status: 410;
      page: 'gone';
      requestedPath: string;
      entry: GoneRouteEntry;
      meta: RouteMeta;
    }
  | {
      status: 404;
      page: 'not-found';
      requestedPath: string;
      meta: RouteMeta;
    };

export const PAGE_META: Record<'home' | 'about' | 'learn' | 'blog', RouteMeta> =
  {
    home: {
      title: "Loop & Learn — A Beginner's Guide to Crochet",
      description:
        'Start learning crochet from your first loop. Explore six essential US stitches, beginner guides, and step-by-step tutorials on Loop & Learn.',
      keywords:
        'crochet for beginners, how to crochet, basic crochet stitches, learn to crochet, crochet abbreviations',
    },
    learn: {
      title: 'The Crochet Stitch Guide — Basic Stitches & Abbreviations',
      description:
        'Master six basic US crochet stitches—ch, sl st, sc, hdc, dc, and tr—with clear photos, arrow step diagrams, and an abbreviations cheat sheet.',
      keywords:
        'basic crochet stitches, crochet stitches, crochet abbreviations, single crochet, double crochet, half double crochet',
    },
    blog: {
      title: 'The Loop & Learn Blog — Crochet Guides & Tips',
      description:
        'Read the Loop & Learn Blog for beginner crochet guides, stitch anatomy lessons, and step-by-step fixes for common beginner mistakes.',
      keywords:
        'crochet for beginners, how to crochet, basic crochet stitches, common crochet mistakes, learn to crochet',
    },
    about: {
      title: 'About Loop & Learn — Beginner Crochet Education',
      description:
        'Learn why Loop & Learn was created to teach crochet in plain, encouraging language with accurate stitch visuals and US terminology.',
      keywords:
        'learn to crochet, crochet for beginners, beginner crochet guide',
    },
  };

export const STITCH_ROUTE_META: Record<RouteStitchId, RouteMeta> = {
  ch: {
    title: 'Chain Stitch (ch) Tutorial — Loop & Learn',
    description:
      'Learn how to make the Chain Stitch (ch) in US crochet terms with step-by-step instructions, arrow diagrams, tension tips, and photos.',
    keywords:
      'chain stitch crochet, ch stitch, foundation chain, crochet for beginners',
  },
  'sl-st': {
    title: 'Slip Stitch (sl st) Tutorial — Loop & Learn',
    description:
      'Learn how to make the Slip Stitch (sl st) in US crochet terms to join rounds cleanly and finish edges with clear photos and step diagrams.',
    keywords:
      'slip stitch crochet, sl st, join crochet round, basic crochet stitches',
  },
  sc: {
    title: 'Single Crochet (sc) Tutorial — Loop & Learn',
    description:
      'Learn how to make the Single Crochet stitch (sc) in US terms with close-up photos, arrow step diagrams, beginner tips, and mistake fixes.',
    keywords:
      'single crochet, sc stitch, how to single crochet, basic crochet stitches',
  },
  hdc: {
    title: 'Half Double Crochet (hdc) Tutorial — Loop & Learn',
    description:
      'Learn how to make Half Double Crochet (hdc) in US terms with clear photos, arrow diagrams showing all three loops, and practice tips.',
    keywords:
      'half double crochet, hdc stitch, how to half double crochet, crochet stitches',
  },
  dc: {
    title: 'Double Crochet (dc) Tutorial — Loop & Learn',
    description:
      'Learn how to make Double Crochet (dc) in US terms with step-by-step photos, loop-by-loop arrow diagrams, and turning chain guidance.',
    keywords:
      'double crochet, dc stitch, how to double crochet, basic crochet stitches',
  },
  tr: {
    title: 'Treble Crochet (tr) Tutorial — Loop & Learn',
    description:
      'Learn how to make Treble Crochet (tr) in US terms with two yarn overs, clear step-by-step arrow diagrams, photos, and beginner tension tips.',
    keywords:
      'treble crochet, tr stitch, triple crochet, tall crochet stitches',
  },
};

export const BLOG_ROUTE_META: Record<RouteBlogSlug, RouteMeta> = {
  'beginners-guide-to-crochet': {
    title: "The Ultimate Beginner's Guide to Crochet — Loop & Learn",
    description:
      "A complete beginner's guide to crochet covering tools, yarn weights, hook grips, slip knots, chains, basic stitches, and practice tips.",
    keywords: 'crochet for beginners, how to crochet, learn to crochet',
  },
  'understanding-crochet-stitches': {
    title: 'Understanding Crochet Stitches and How They Work — Loop & Learn',
    description:
      'Understand basic crochet stitches, stitch anatomy, loop height, tension, and crochet abbreviations to read patterns with confidence.',
    keywords: 'basic crochet stitches, crochet stitches, crochet abbreviations',
  },
  'common-crochet-mistakes': {
    title:
      '10 Common Crochet Mistakes Beginners Make (And How to Fix Them) — Loop & Learn',
    description:
      'Fix 10 common crochet mistakes beginners make—from tight yarn and uneven edges to skipped stitches—with simple step-by-step solutions.',
    keywords:
      'common crochet mistakes, crochet mistakes, how to fix crochet mistakes',
  },
};

/**
 * 301 Moved Permanently: Only used when an old/legacy URL has a genuinely
 * relevant permanent replacement. Every target resolves directly to a 200 URL
 * in a single hop (no chains, no loops).
 */
export const PERMANENT_REDIRECTS_301: Record<string, string> = {
  '/home': '/',
  '/index.html': '/',
  '/learn-crochet': '/learn',
  '/stitches': '/learn',
  '/stitch-guide': '/learn',
  '/abbreviations': '/learn#abbreviations',
  '/cheat-sheet': '/learn#abbreviations',
  '/about-us': '/about',
  '/articles': '/blog',
  '/guides': '/blog',
  '/blog/beginner-crochet-guide': '/blog/beginners-guide-to-crochet',
  '/learn/chain': '/learn/ch',
  '/learn/slip-stitch': '/learn/sl-st',
  '/learn/single-crochet': '/learn/sc',
  '/learn/half-double-crochet': '/learn/hdc',
  '/learn/double-crochet': '/learn/dc',
  '/learn/treble-crochet': '/learn/tr',
};

/**
 * 302 Found: Temporary redirects for seasonal spotlights or featured guides
 * whose destination rotates over time without replacing the canonical page.
 */
export const TEMPORARY_REDIRECTS_302: Record<string, TemporaryRedirectEntry> = {
  '/featured-guide': {
    target: '/blog/beginners-guide-to-crochet',
    reason: 'Temporary spotlight linking to the featured beginner guide',
  },
  '/seasonal-tips': {
    target: '/blog/common-crochet-mistakes',
    reason: 'Temporary seasonal troubleshooting spotlight',
  },
  '/stitch-of-the-week': {
    target: '/learn/hdc',
    reason: 'Temporary weekly stitch spotlight',
  },
};

/**
 * 410 Gone: Pages that were intentionally and permanently removed without any
 * replacement URL so search engines drop them immediately.
 */
export const GONE_ROUTES_410: Record<string, GoneRouteEntry> = {
  '/archived-patterns': {
    title: 'Archived Patterns Removed (410 Gone) — Loop & Learn',
    heading: 'This pattern archive has been retired.',
    message:
      'Our early downloadable pattern archive was permanently retired without a replacement so we can focus exclusively on step-by-step beginner stitch tutorials and guides.',
  },
  '/printable-kit-2024': {
    title: '2024 Printable Kit Retired (410 Gone) — Loop & Learn',
    heading: 'The 2024 starter kit is no longer available.',
    message:
      'This limited seasonal printable pack has been permanently removed. You can use our live Crochet Abbreviations Cheat Sheet anytime instead.',
  },
  '/blog/retired-yarn-giveaway': {
    title: 'Past Giveaway Removed (410 Gone) — Loop & Learn',
    heading: 'This promotional giveaway post was permanently removed.',
    message:
      'This past community giveaway ended and its page has been permanently removed from Loop & Learn.',
  },
};

export function isValidStitchId(value: string): value is RouteStitchId {
  return (STITCH_IDS as readonly string[]).includes(value);
}

export function isValidBlogSlug(value: string): value is RouteBlogSlug {
  return (BLOG_SLUGS as readonly string[]).includes(value);
}

function matchDirect200Route(
  normalizedPath: string
): Extract<ResolvedRoute, { status: 200 }> | null {
  if (normalizedPath === '/') {
    return {
      status: 200,
      page: 'home',
      canonicalPath: '/',
      meta: PAGE_META.home,
    };
  }

  if (normalizedPath === '/about') {
    return {
      status: 200,
      page: 'about',
      canonicalPath: '/about',
      meta: PAGE_META.about,
    };
  }

  if (normalizedPath === '/learn') {
    return {
      status: 200,
      page: 'learn',
      canonicalPath: '/learn',
      stitchId: 'ch',
      meta: PAGE_META.learn,
    };
  }

  if (normalizedPath.startsWith('/learn/')) {
    const stitchSegment = normalizedPath.slice('/learn/'.length);
    if (stitchSegment && !stitchSegment.includes('/') && isValidStitchId(stitchSegment)) {
      return {
        status: 200,
        page: 'learn',
        canonicalPath: `/learn/${stitchSegment}`,
        stitchId: stitchSegment,
        meta: STITCH_ROUTE_META[stitchSegment],
      };
    }
    return null;
  }

  if (normalizedPath === '/blog') {
    return {
      status: 200,
      page: 'blog',
      canonicalPath: '/blog',
      meta: PAGE_META.blog,
    };
  }

  if (normalizedPath.startsWith('/blog/')) {
    const slugSegment = normalizedPath.slice('/blog/'.length);
    if (slugSegment && !slugSegment.includes('/') && isValidBlogSlug(slugSegment)) {
      return {
        status: 200,
        page: 'blog-article',
        canonicalPath: `/blog/${slugSegment}`,
        blogSlug: slugSegment,
        meta: BLOG_ROUTE_META[slugSegment],
      };
    }
    return null;
  }

  return null;
}

/**
 * Resolves any incoming URL pathname into an exact HTTP status and route state.
 * Guarantees single-hop redirects (no chains or loops) and zero soft-404 fallbacks.
 */
export function resolveRoute(pathname: string): ResolvedRoute {
  const cleanRaw = pathname || '/';
  const collapsed = cleanRaw.replace(/\/{2,}/g, '/');
  const trimmed =
    collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : collapsed;
  const normalized = trimmed.toLowerCase();

  // 1. Check explicit 410 Gone routes first (never redirect a permanently removed page)
  if (Object.prototype.hasOwnProperty.call(GONE_ROUTES_410, normalized)) {
    const entry = GONE_ROUTES_410[normalized];
    return {
      status: 410,
      page: 'gone',
      requestedPath: normalized,
      entry,
      meta: {
        title: entry.title,
        description: entry.message,
        keywords: 'loop and learn, retired page',
        robots: 'noindex, nofollow',
      },
    };
  }

  // 2. Check explicit 302 Temporary Redirects (single hop)
  if (
    Object.prototype.hasOwnProperty.call(TEMPORARY_REDIRECTS_302, normalized)
  ) {
    const entry = TEMPORARY_REDIRECTS_302[normalized];
    return {
      status: 302,
      location: entry.target,
      reason: entry.reason,
    };
  }

  // 3. Check explicit 301 Permanent Redirects (handles uppercase / trailing slash in 1 hop)
  if (
    Object.prototype.hasOwnProperty.call(PERMANENT_REDIRECTS_301, normalized)
  ) {
    return {
      status: 301,
      location: PERMANENT_REDIRECTS_301[normalized],
      reason: 'Permanent URL replacement',
    };
  }

  // 4. Check valid 200 routes
  const matched200 = matchDirect200Route(normalized);
  if (matched200) {
    // If raw pathname had uppercase letters, trailing slashes, or duplicate slashes,
    // issue a single-hop 301 to the clean canonical URL.
    if (cleanRaw !== normalized) {
      return {
        status: 301,
        location: matched200.canonicalPath,
        reason: 'Canonical clean URL normalization',
      };
    }
    return matched200;
  }

  // 5. Everything else is a genuine 404 Not Found (never redirected to homepage)
  return {
    status: 404,
    page: 'not-found',
    requestedPath: cleanRaw,
    meta: {
      title: 'Page Not Found (404) — Loop & Learn',
      description:
        "Oops! This stitch doesn't exist. Return to the Loop & Learn homepage, stitch guide, or beginner crochet blog.",
      keywords: 'loop and learn, 404 page not found',
      robots: 'noindex, follow',
    },
  };
}
