import React from 'react';
import type { SportCategory } from '../types/news';

interface HeaderNavProps {
  activeCategory: SportCategory;
  savedCount: number;
  onSelectNavCategory: (category: SportCategory) => void;
  onOpenSaved: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeCategory,
  savedCount,
  onSelectNavCategory,
  onOpenSaved,
}) => {
  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] ${
      isActive
        ? 'text-[#14532D] border-b border-[#14532D]'
        : 'text-[#57534E] hover:text-[#161513] border-b border-transparent hover:border-[#161513]/30'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E2DDD4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectNavCategory('All');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#161513] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          The Sporting Chronicle
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectNavCategory('All')}
            className={navLinkClass(activeCategory === 'All')}
          >
            Top Stories
          </button>
          <button
            type="button"
            onClick={() => onSelectNavCategory('Football')}
            className={navLinkClass(activeCategory === 'Football')}
          >
            Football
          </button>
          <button
            type="button"
            onClick={() => onSelectNavCategory('Cricket')}
            className={navLinkClass(activeCategory === 'Cricket')}
          >
            Cricket
          </button>
          <button
            type="button"
            onClick={() => onSelectNavCategory('Motorsport')}
            className={navLinkClass(
              activeCategory === 'Motorsport' ||
                activeCategory === 'Tennis' ||
                activeCategory === 'Basketball' ||
                activeCategory === 'Athletics'
            )}
          >
            Global Sports
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`Open saved articles (${savedCount})`}
            className="px-4 py-2 text-xs sm:text-sm font-medium bg-[#14532D] text-[#FBF9F5] rounded-sm hover:bg-[#114425] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Saved ({savedCount})
          </button>
        </div>
      </div>
    </header>
  );
};
