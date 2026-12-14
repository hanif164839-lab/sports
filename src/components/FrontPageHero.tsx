import React from 'react';
import { Bookmark, ArrowRight } from 'lucide-react';
import type { Article } from '../types/news';
import { formatViewsCount } from '../utils/newsLogic';
import { MediaVisual } from './MediaVisual';

interface FrontPageHeroProps {
  leadArticle: Article;
  secondaryArticles: Article[];
  savedIds: string[];
  onOpenArticle: (article: Article) => void;
  onToggleSave: (articleId: string) => void;
}

export const FrontPageHero: React.FC<FrontPageHeroProps> = ({
  leadArticle,
  secondaryArticles,
  savedIds,
  onOpenArticle,
  onToggleSave,
}) => {
  const isLeadSaved = savedIds.includes(leadArticle.id);

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-10 border-b border-[#E2DDD4]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-7 border-b border-[#161513]">
        <p className="text-xs font-mono text-[#57534E] tracking-wide">
          Monday Edition · December 14, 2026
        </p>
        <p className="text-xs text-[#57534E]">
          London · Dhaka · Madrid · Melbourne · Yas Marina
        </p>
      </div>

      {/* Tier 1: Lead Story (Asymmetric 12-col split with items-stretch) */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-[#E2DDD4]">
        <div className="lg:col-span-7 flex flex-col">
          <div className="group flex-1 flex flex-col">
            <MediaVisual
              imageUrl={leadArticle.imageUrl}
              imageAlt={leadArticle.imageAlt}
              title={leadArticle.title}
              category={leadArticle.category}
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[260px]"
            />
            {leadArticle.figureCaption && (
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                {leadArticle.figureCaption}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
              <span className="font-semibold text-[#14532D]">{leadArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.sectionTag}</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.readTimeMinutes} min read</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-tight text-[#161513] mb-4">
              {leadArticle.title}
            </h1>

            <p className="text-base text-[#44403C] leading-relaxed mb-5">
              {leadArticle.deck}
            </p>

            <div className="text-xs text-[#57534E] pb-5 border-b border-[#E2DDD4]">
              <span className="font-semibold text-[#161513]">{leadArticle.author}</span>
              <span aria-hidden="true"> · </span>
              <span>{leadArticle.location}</span>
              <span aria-hidden="true"> · </span>
              <span>{formatViewsCount(leadArticle.views)}</span>
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#E2DDD4]">
              {leadArticle.keyStats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <p className="text-xs text-[#57534E]">{stat.label}</p>
                  <p className="font-mono text-lg font-semibold text-[#161513] tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenArticle(leadArticle)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#14532D] text-[#FBF9F5] rounded-sm hover:bg-[#114425] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <span>Read Full Report</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(leadArticle.id)}
                aria-label={isLeadSaved ? `Remove "${leadArticle.title}" from saved` : `Save "${leadArticle.title}"`}
                aria-pressed={isLeadSaved}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  isLeadSaved
                    ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D]'
                    : 'border-[#D6D0C4] text-[#161513] hover:border-[#161513]'
                }`}
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>{isLeadSaved ? 'Saved' : 'Save Story'}</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Tier 2: Secondary Features (3-column editorial strip) */}
      <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {secondaryArticles.map((article) => {
          const isSaved = savedIds.includes(article.id);
          return (
            <article key={article.id} className="group flex flex-col justify-between">
              <div>
                <MediaVisual
                  imageUrl={article.imageUrl}
                  imageAlt={article.imageAlt}
                  diagramType={article.diagramType}
                  title={article.title}
                  category={article.category}
                  aspectClass="aspect-[4/3]"
                  className="mb-3.5"
                />

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E] mb-2">
                  <span className="font-semibold text-[#14532D]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.sectionTag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTimeMinutes} min read</span>
                </div>

                <h2 className="font-serif text-xl font-bold leading-snug text-[#161513] mb-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="text-left hover:text-[#14532D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    {article.title}
                  </button>
                </h2>

                <p className="text-sm text-[#44403C] leading-relaxed mb-4">
                  {article.deck}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2DDD4] text-xs text-[#57534E]">
                <span className="truncate">
                  {article.author} · {article.publishedAt}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSave(article.id)}
                  aria-label={isSaved ? `Remove "${article.title}" from saved` : `Save "${article.title}"`}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border transition-colors shrink-0 ${
                    isSaved
                      ? 'border-[#14532D] text-[#14532D] bg-[#14532D]/10'
                      : 'border-transparent hover:border-[#D6D0C4] text-[#57534E] hover:text-[#161513]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
