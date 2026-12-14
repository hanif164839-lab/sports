import React, { useEffect, useRef, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import type { Article } from '../types/news';
import { formatViewsCount } from '../utils/newsLogic';
import { MediaVisual } from './MediaVisual';

interface ArticleReaderModalProps {
  article: Article | null;
  relatedArticles: Article[];
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (articleId: string) => void;
  onSelectArticle: (article: Article) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  relatedArticles,
  isSaved,
  onClose,
  onToggleSave,
  onSelectArticle,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!article) return;
    setReadProgress(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-article-title"
      className="fixed inset-0 z-50 bg-[#161513]/60 backdrop-blur-xs flex justify-center items-start sm:items-center p-0 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl h-full sm:h-auto sm:max-h-[90vh] bg-[#FBF9F5] border border-[#E2DDD4] shadow-xl flex flex-col overflow-hidden">
        {/* Reading Progress Bar */}
        <div className="h-1 w-full bg-[#E2DDD4] shrink-0">
          <div
            className="h-full bg-[#14532D] transition-[width] duration-100"
            style={{ width: `${readProgress}%` }}
          />
        </div>

        {/* Top Modal Controls */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-3.5 border-b border-[#E2DDD4] bg-[#FBF9F5] shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#57534E] truncate">
            <span className="font-semibold text-[#14532D]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{article.sectionTag}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                isSaved
                  ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D]'
                  : 'border-[#D6D0C4] text-[#161513] hover:border-[#161513]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save Story'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="p-1.5 text-[#57534E] hover:text-[#161513] border border-[#E2DDD4] rounded-sm transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Article Content */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-y-auto px-5 sm:px-10 py-8 space-y-8"
        >
          <header className="max-w-2xl mx-auto">
            <h1
              id="reader-article-title"
              className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#161513] mb-4"
            >
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#44403C] leading-relaxed mb-5">
              {article.deck}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] pt-4 border-t border-[#E2DDD4]">
              <span className="font-semibold text-[#161513]">{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.authorRole}</span>
              <span aria-hidden="true">·</span>
              <span>
                {article.location} · {article.publishedAt}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatViewsCount(article.views)}</span>
            </div>
          </header>

          <figure className="max-w-3xl mx-auto">
            <MediaVisual
              imageUrl={article.imageUrl}
              imageAlt={article.imageAlt}
              diagramType={article.diagramType}
              title={article.title}
              category={article.category}
              aspectClass="aspect-[16/9]"
            />
            {article.figureCaption && (
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                {article.figureCaption}
              </figcaption>
            )}
          </figure>

          {/* Key Figures Row */}
          <div className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E2DDD4]">
            {article.keyStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xs text-[#57534E]">{stat.label}</p>
                <p className="font-mono text-base font-semibold text-[#161513] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Long-Form Prose with Drop Cap & Pull Quote */}
          <div className="max-w-2xl mx-auto space-y-5 text-base text-[#292524] leading-[1.8]">
            {article.bodyParagraphs.map((paragraph, idx) => (
              <React.Fragment key={idx}>
                <p className={idx === 0 ? 'drop-cap' : ''}>{paragraph}</p>
                {idx === 1 && (
                  <blockquote className="my-8 py-6 border-y border-[#161513]/20 text-center">
                    <p className="font-serif italic text-xl sm:text-2xl text-[#161513] leading-snug">
                      “{article.pullQuote}”
                    </p>
                  </blockquote>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Related Stories */}
          {relatedArticles.length > 0 && (
            <div className="max-w-2xl mx-auto pt-8 border-t border-[#E2DDD4]">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-4">
                Further Reading
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedArticles.map((related) => (
                  <button
                    key={related.id}
                    type="button"
                    onClick={() => onSelectArticle(related)}
                    className="text-left p-4 bg-[#FFFFFF] border border-[#E2DDD4] hover:border-[#14532D] transition-colors"
                  >
                    <p className="text-xs font-medium text-[#14532D] mb-1">
                      {related.category} · {related.readTimeMinutes} min read
                    </p>
                    <p className="font-serif text-base font-bold text-[#161513] leading-snug">
                      {related.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
