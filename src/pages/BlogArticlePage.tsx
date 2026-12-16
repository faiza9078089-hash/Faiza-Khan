import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Lightbulb } from 'lucide-react';
import { BlogArticleVisual } from '../components/BlogIllustrations';
import { PageView } from '../components/Navbar';
import { StitchImage } from '../components/StitchImage';
import {
  BLOG_ARTICLES,
  BlogSlug,
  getArticleBySlug,
} from '../data/blogData';

interface BlogArticlePageProps {
  blogSlug: BlogSlug;
  onNavigate: (
    page: PageView,
    options?: { blogSlug?: BlogSlug; sectionId?: string }
  ) => void;
}

export function BlogArticlePage({
  blogSlug,
  onNavigate,
}: BlogArticlePageProps) {
  const article = getArticleBySlug(blogSlug) ?? BLOG_ARTICLES[0];
  const relatedArticles = BLOG_ARTICLES.filter(
    (item) => item.slug !== article.slug
  );

  useEffect(() => {
    const canonicalHref =
      document
        .querySelector('link[rel="canonical"]')
        ?.getAttribute('href') ?? '';
    let origin = window.location.origin;
    try {
      if (canonicalHref) origin = new URL(canonicalHref).origin;
    } catch {
      // Keep window.location.origin fallback
    }

    const coverWebp = article.coverImage.endsWith('.jpg')
      ? `${article.coverImage.slice(0, -4)}.webp`
      : article.coverImage;
    const articleUrl = `${origin}${article.url}`;
    const organizationId = `${origin}/#organization`;
    const websiteId = `${origin}/#website`;

    const schemas = [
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
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        url: articleUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
        image: [`${origin}${coverWebp}`],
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

    let scriptEl = document.getElementById(
      'route-structured-data'
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'route-structured-data';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemas);

    return () => {
      document.getElementById('route-structured-data')?.remove();
    };
  }, [article]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageView,
    blogSlug?: BlogSlug
  ) => {
    e.preventDefault();
    onNavigate(page, blogSlug ? { blogSlug } : undefined);
  };

  return (
    <article className="animate-gentle-in pb-20">
      {/* Article Header Container */}
      <header className="border-b border-[#51443D]/10 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-semibold text-[#51443D]/70 sm:text-sm"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex min-h-[44px] items-center hover:text-[#51443D] hover:underline underline-offset-4"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, 'blog')}
              className="inline-flex min-h-[44px] items-center hover:text-[#51443D] hover:underline underline-offset-4"
            >
              Blog
            </a>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 text-[#51443D] truncate max-w-[185px] sm:max-w-md">
              {article.title}
            </span>
          </nav>

          {/* Unboxed Metadata */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#7A5450]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>US Crochet Terms</span>
          </div>

          <h1 className="mt-3 font-display text-[1.875rem] leading-[1.18] text-[#51443D] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
            {article.intro}
          </p>

          {/* Large Cover Image */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#51443D]/10 bg-[#FFF9F2] p-2.5 sm:p-3">
            <StitchImage
              src={article.coverImage}
              alt={article.coverAlt}
              label={article.title}
              aspectClass="aspect-[16/9]"
              className="rounded-2xl"
              priority
              sizes="(max-width: 768px) 94vw, 860px"
              width={1376}
              height={768}
            />
          </div>
        </div>
      </header>

      {/* Comfortable Reading Width Body */}
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <div className="mb-6">
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, 'blog')}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#51443D]/80 transition-colors hover:text-[#51443D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </a>
        </div>

        {/* In-Article Anchor Links */}
        <nav
          aria-label="Article table of contents"
          className="mb-10 rounded-2xl border border-[#51443D]/10 bg-white p-4 sm:p-6"
        >
          <p className="text-xs font-bold text-[#7A5450]">
            In this article
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2 sm:gap-y-1">
            {article.sections.map((section) => (
              <li key={`toc-${section.id}`}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center py-1 text-sm font-semibold text-[#51443D]/85 underline decoration-[#E8B7B2] decoration-1 underline-offset-4 transition-colors hover:text-[#51443D] hover:decoration-2"
                >
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`#${article.faqSection.id}`}
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center py-1 text-sm font-semibold text-[#51443D] underline decoration-[#E8B7B2] decoration-1 underline-offset-4 transition-colors hover:text-[#7A5450] hover:decoration-2"
              >
                {article.faqSection.heading}
              </a>
            </li>
          </ul>
        </nav>

        <div className="space-y-11">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl leading-snug text-[#51443D] sm:text-3xl">
                {section.heading}
              </h2>

              <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#51443D]/90 sm:text-[1.0625rem]">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-3 rounded-2xl border border-[#51443D]/10 bg-white p-5 sm:p-6">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#51443D]/90 sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C97C76]"
                        aria-hidden="true"
                      />
                      <span>
                        {bullet.label && (
                          <strong className="font-bold text-[#51443D]">
                            {bullet.label}:{' '}
                          </strong>
                        )}
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.numberedSteps && section.numberedSteps.length > 0 && (
                <ol className="mt-5 space-y-3">
                  {section.numberedSteps.map((stepText, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-4 rounded-2xl border border-[#51443D]/10 bg-white p-4 sm:p-5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#51443D] text-xs font-bold text-[#FFF9F2] tabular-nums">
                        {sIdx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[#51443D]/90 sm:text-base">
                        {stepText}
                      </p>
                    </li>
                  ))}
                </ol>
              )}

              {section.closingNote && (
                <p className="mt-4 text-base leading-[1.75] text-[#51443D]/90 sm:text-[1.0625rem]">
                  {section.closingNote}
                </p>
              )}

              {section.callout && (
                <div className="mt-6 rounded-2xl border border-[#51443D]/12 bg-[#DCD4EF]/35 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#51443D]">
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{section.callout.title}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#51443D]/85 sm:text-base">
                    {section.callout.text}
                  </p>
                </div>
              )}

              {section.visual && (
                <BlogArticleVisual
                  visualKey={section.visual.key}
                  caption={section.visual.caption}
                />
              )}

              {/* Detailed Troubleshooting Cards for Blog 3 */}
              {section.mistakeBlocks && section.mistakeBlocks.length > 0 && (
                <div className="mt-8 space-y-8">
                  {section.mistakeBlocks.map((mistake) => (
                    <div
                      key={mistake.number}
                      className="rounded-3xl border border-[#51443D]/12 bg-white p-4 sm:p-8"
                    >
                      <p className="text-xs font-bold text-[#7A5450] tabular-nums">
                        Mistake {mistake.number} of 10
                      </p>
                      <h3 className="mt-1 font-display text-2xl text-[#51443D] sm:text-3xl">
                        {mistake.number}. {mistake.title}
                      </h3>

                      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#51443D]/90 sm:text-base">
                        <p>
                          <strong className="font-bold text-[#51443D]">
                            What it is:{' '}
                          </strong>
                          {mistake.whatItIs}
                        </p>
                        <p>
                          <strong className="font-bold text-[#51443D]">
                            Why beginners make it:{' '}
                          </strong>
                          {mistake.whyItHappens}
                        </p>
                        <p>
                          <strong className="font-bold text-[#51443D]">
                            How it affects your project:{' '}
                          </strong>
                          {mistake.effectOnProject}
                        </p>
                      </div>

                      <div className="mt-5 rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-4 sm:p-5">
                        <p className="text-sm font-bold text-[#51443D]">
                          Step-by-step fix:
                        </p>
                        <ol className="mt-2.5 space-y-2">
                          {mistake.solutionSteps.map((sol, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#51443D]/90"
                            >
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#51443D] text-[11px] font-bold text-[#FFF9F2] tabular-nums mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{sol}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="mt-4 rounded-2xl border border-[#51443D]/10 bg-[#B9C7B0]/25 p-4">
                        <p className="text-sm leading-relaxed text-[#51443D]">
                          <strong className="font-bold">
                            How to prevent it:{' '}
                          </strong>
                          {mistake.preventionTip}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
          {/* Question-and-Answer H2 Section for SEO & GEO */}
          <section
            id={article.faqSection.id}
            className="scroll-mt-24 rounded-3xl border border-[#51443D]/12 bg-[#DCD4EF]/30 p-4 sm:p-8"
          >
            <h2 className="font-display text-2xl leading-snug text-[#51443D] sm:text-3xl">
              {article.faqSection.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80 sm:text-base">
              {article.faqSection.intro}
            </p>

            <div className="mt-6 space-y-4">
              {article.faqSection.items.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#51443D]/10 bg-white p-4 sm:p-5"
                >
                  <h3 className="font-display text-xl leading-snug text-[#51443D]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#51443D]/85 sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Unboxed Topic Keywords */}
        <div className="mt-10 border-t border-[#51443D]/10 pt-5 text-xs text-[#51443D]/70">
          <span className="font-semibold text-[#51443D]">Focus topics: </span>
          {[
            ...article.seoKeywords.mainKeywords,
            article.seoKeywords.additionalKeyword,
          ].map((kw, idx) => (
            <span key={kw}>
              {idx > 0 && <span aria-hidden="true"> · </span>}
              <span>{kw}</span>
            </span>
          ))}
        </div>

        {/* Bottom Back to Blog Link */}
        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3.5 sm:gap-4 border-t border-[#51443D]/10 pt-8">
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, 'blog')}
            className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#51443D]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#F7EFE7]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </a>

          <a
            href="/learn"
            onClick={(e) => handleLinkClick(e, 'learn')}
            className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-5 py-2.5 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
          >
            <span>Explore the Stitch Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Related Articles Section */}
      <section className="mx-auto mt-16 max-w-5xl border-t border-[#51443D]/10 px-4 pt-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl text-[#51443D] sm:text-3xl">
          More from the Loop &amp; Learn Blog
        </h2>
        <p className="mt-1 text-sm text-[#51443D]/75">
          Keep exploring our beginner-friendly crochet guides.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {relatedArticles.map((related) => (
            <article
              key={related.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#51443D]/10 bg-white transition-transform duration-200 ease-out hover:-translate-y-1"
            >
              <a
                href={related.url}
                onClick={(e) => handleLinkClick(e, 'blog-article', related.slug)}
                className="block p-3 pb-0"
              >
                <StitchImage
                  src={related.coverImage}
                  alt={related.coverAlt}
                  label={related.title}
                  aspectClass="aspect-[16/9]"
                  className="rounded-xl"
                />
              </a>
              <div className="flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#51443D]/70">
                    <span>{related.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{related.readingTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl leading-snug text-[#51443D]">
                    <a
                      href={related.url}
                      onClick={(e) =>
                        handleLinkClick(e, 'blog-article', related.slug)
                      }
                      className="hover:text-[#7A5450] transition-colors"
                    >
                      {related.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                    {related.shortDescription}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#51443D]/10 pt-2">
                  <a
                    href={related.url}
                    onClick={(e) =>
                      handleLinkClick(e, 'blog-article', related.slug)
                    }
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-between sm:justify-start gap-2 text-sm font-bold text-[#51443D] transition-colors hover:text-[#7A5450] active:opacity-75"
                  >
                    <span>Read Article</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
