import React from 'react';
import type { Article } from '../types/news';
import { MediaVisual } from './MediaVisual';

interface PhotoGallerySectionProps {
  photoArticles: Article[];
  onOpenArticle: (article: Article) => void;
}

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({
  photoArticles,
  onOpenArticle,
}) => {
  return (
    <section
      aria-label="Sports photojournalism gallery"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-[#E2DDD4]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-8 border-b border-[#161513]">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-1">
            From the Touchline
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#161513]">
            Photojournalism in Focus
          </h2>
        </div>
        <p className="text-xs text-[#57534E]">
          Six defining frames from this week’s football, cricket, motorsport, and tennis arenas
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photoArticles.map((article) => (
          <figure key={article.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => onOpenArticle(article)}
              className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              <MediaVisual
                imageUrl={article.imageUrl}
                imageAlt={article.imageAlt}
                title={article.title}
                category={article.category}
                aspectClass="aspect-[4/3]"
                className="mb-3"
              />
              <div className="text-xs font-mono text-[#14532D] mb-1">
                {article.category} · {article.location}
              </div>
              <figcaption className="text-xs font-serif italic text-[#44403C] leading-relaxed group-hover:text-[#161513] transition-colors">
                {article.figureCaption || article.title}
              </figcaption>
            </button>
          </figure>
        ))}
      </div>
    </section>
  );
};
