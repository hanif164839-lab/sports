import React, { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import type { Article } from '../types/news';

interface SavedDrawerProps {
  isOpen: boolean;
  savedArticles: Article[];
  onClose: () => void;
  onOpenArticle: (article: Article) => void;
  onRemoveSaved: (articleId: string) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  isOpen,
  savedArticles,
  onClose,
  onOpenArticle,
  onRemoveSaved,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      className="fixed inset-0 z-50 bg-[#161513]/50 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[#FBF9F5] border-l border-[#E2DDD4] shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD4]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
              Personal Archive
            </p>
            <h2 id="saved-drawer-title" className="font-serif text-xl font-bold text-[#161513]">
              Saved Reading List ({savedArticles.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved reading list"
            className="p-1.5 text-[#57534E] hover:text-[#161513] border border-[#E2DDD4] rounded-sm"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedArticles.length === 0 ? (
            <div className="py-12 text-center border border-[#E2DDD4] bg-[#FFFFFF] p-6">
              <p className="font-serif text-lg font-semibold text-[#161513] mb-2">
                Your reading list is empty
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Select “Save” on any football, cricket, or global sports dispatch to bookmark it for later reading.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {savedArticles.map((article) => (
                <li
                  key={article.id}
                  className="bg-[#FFFFFF] border border-[#E2DDD4] p-4 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#14532D]">
                      {article.category} · {article.readTimeMinutes} min read
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(article.id)}
                      aria-label={`Remove "${article.title}" from saved`}
                      className="text-[#57534E] hover:text-[#9A3412] p-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArticle(article);
                    }}
                    className="text-left font-serif text-base font-bold text-[#161513] hover:text-[#14532D] leading-snug"
                  >
                    {article.title}
                  </button>

                  <p className="text-xs text-[#57534E]">
                    {article.author} · {article.publishedAt}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
