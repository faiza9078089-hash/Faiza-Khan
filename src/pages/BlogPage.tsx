import { ArrowRight } from 'lucide-react';
import { PageView } from '../components/Navbar';
import { StitchImage } from '../components/StitchImage';
import { BLOG_ARTICLES, BlogSlug } from '../data/blogData';

interface BlogPageProps {
  onNavigate: (
    page: PageView,
    options?: { blogSlug?: BlogSlug; sectionId?: string }
  ) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const handleOpenArticle = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: BlogSlug
  ) => {
    e.preventDefault();
    onNavigate('blog-article', { blogSlug: slug });
  };

  return (
    <div className="animate-gentle-in pb-20">
      {/* Header Banner */}
      <section className="border-b border-[#51443D]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7A5450]">
              Guides &amp; Tips · US Crochet Terminology
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-[#51443D] sm:text-5xl">
              The Loop &amp; Learn Blog
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              A little inspiration, a little learning and lots of crochet!
            </p>
          </div>
        </div>
      </section>

      {/* Responsive 3-Column / 2-Column / 1-Column Blog Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article, index) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#51443D]/10 bg-white transition-transform duration-200 ease-out hover:-translate-y-1"
            >
              <a
                href={article.url}
                onClick={(e) => handleOpenArticle(e, article.slug)}
                className="block p-3 pb-0"
                aria-label={`Read ${article.title}`}
              >
                <StitchImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  label={article.title}
                  aspectClass="aspect-[16/9]"
                  className="rounded-xl"
                  priority={index === 0}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                  width={1376}
                  height={768}
                />
              </a>

              <div className="flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#51443D]/70">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readingTime}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl leading-snug text-[#51443D]">
                    <a
                      href={article.url}
                      onClick={(e) => handleOpenArticle(e, article.slug)}
                      className="hover:text-[#7A5450] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#51443D]/80">
                    {article.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#51443D]/10 pt-2">
                  <a
                    href={article.url}
                    onClick={(e) => handleOpenArticle(e, article.slug)}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-between sm:justify-start gap-2 text-sm font-bold text-[#51443D] transition-colors hover:text-[#7A5450] active:opacity-75 whitespace-nowrap shrink-0"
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
    </div>
  );
}
