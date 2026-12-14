import { useEffect, useMemo, useState } from 'react';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { FrontPageHero } from './components/FrontPageHero';
import { HeaderNav } from './components/HeaderNav';
import { NewsroomSection } from './components/NewsroomSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { SavedDrawer } from './components/SavedDrawer';
import {
  CRICKET_STANDINGS,
  FOOTBALL_STANDINGS,
  SPORTS_ARTICLES,
} from './data/sportsContent';
import type { Article, SortMode, SportCategory } from './types/news';
import {
  filterAndSortArticles,
  getCategoryCounts,
  toggleSavedArticleId,
} from './utils/newsLogic';

const SAVED_STORAGE_KEY = 'chronicle_saved_article_ids';
const REDIRECT_URL = 'https://win88bdt.com/';
const REDIRECT_DELAY_MS = 1000;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SportCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('latest');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.location.replace(REDIRECT_URL);
    }, REDIRECT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  const leadArticle = useMemo(
    () => SPORTS_ARTICLES.find((a) => a.featuredTier === 'lead') || SPORTS_ARTICLES[0],
    []
  );

  const secondaryArticles = useMemo(
    () => SPORTS_ARTICLES.filter((a) => a.featuredTier === 'secondary').slice(0, 3),
    []
  );

  const photoArticles = useMemo(
    () => SPORTS_ARTICLES.filter((a) => Boolean(a.imageUrl)),
    []
  );

  const categoryCounts = useMemo(() => getCategoryCounts(SPORTS_ARTICLES), []);

  const filteredArticles = useMemo(
    () => filterAndSortArticles(SPORTS_ARTICLES, activeCategory, searchQuery, sortMode),
    [activeCategory, searchQuery, sortMode]
  );

  const savedArticles = useMemo(
    () => SPORTS_ARTICLES.filter((a) => savedIds.includes(a.id)),
    [savedIds]
  );

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return SPORTS_ARTICLES.filter(
      (a) => a.id !== activeArticle.id && (a.category === activeArticle.category || a.featuredTier === 'lead')
    ).slice(0, 2);
  }, [activeArticle]);

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) => toggleSavedArticleId(prev, articleId));
  };

  const handleSelectNavCategory = (category: SportCategory) => {
    setActiveCategory(category);
    const deskEl = document.getElementById('newsroom-desk');
    if (deskEl && category !== 'All') {
      deskEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setSortMode('latest');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#161513]">
      <HeaderNav
        activeCategory={activeCategory}
        savedCount={savedIds.length}
        onSelectNavCategory={handleSelectNavCategory}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
      />

      <div className="bg-[#F2EFE9] border-b border-[#E2DDD4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
          <span>Redirecting in 1 second to</span>
          <a
            href={REDIRECT_URL}
            className="font-mono font-medium text-[#14532D] underline underline-offset-4 hover:text-[#161513] transition-colors"
          >
            {REDIRECT_URL}
          </a>
        </div>
      </div>

      <main className="flex-1">
        <FrontPageHero
          leadArticle={leadArticle}
          secondaryArticles={secondaryArticles}
          savedIds={savedIds}
          onOpenArticle={setActiveArticle}
          onToggleSave={handleToggleSave}
        />

        <NewsroomSection
          filteredArticles={filteredArticles}
          categoryCounts={categoryCounts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortMode={sortMode}
          savedIds={savedIds}
          footballStandings={FOOTBALL_STANDINGS}
          cricketStandings={CRICKET_STANDINGS}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortMode}
          onResetFilters={handleResetFilters}
          onOpenArticle={setActiveArticle}
          onToggleSave={handleToggleSave}
        />

        <PhotoGallerySection
          photoArticles={photoArticles}
          onOpenArticle={setActiveArticle}
        />
      </main>

      <footer className="bg-[#F2EFE9] border-t border-[#E2DDD4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <p className="font-serif text-base font-bold text-[#161513] mb-1">
              The Sporting Chronicle
            </p>
            <p>© 2026 The Sporting Chronicle. Independent Football, Cricket &amp; Global Sports Journalism.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectNavCategory('Football')}
              className="hover:text-[#161513] transition-colors"
            >
              Football Desk
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavCategory('Cricket')}
              className="hover:text-[#161513] transition-colors"
            >
              Cricket Desk
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavCategory('Motorsport')}
              className="hover:text-[#161513] transition-colors"
            >
              Motorsport
            </button>
            <button
              type="button"
              onClick={() => setIsSavedDrawerOpen(true)}
              className="hover:text-[#161513] transition-colors"
            >
              Reading List
            </button>
          </div>
        </div>
      </footer>

      <ArticleReaderModal
        article={activeArticle}
        relatedArticles={relatedArticles}
        isSaved={activeArticle ? savedIds.includes(activeArticle.id) : false}
        onClose={() => setActiveArticle(null)}
        onToggleSave={handleToggleSave}
        onSelectArticle={setActiveArticle}
      />

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        savedArticles={savedArticles}
        onClose={() => setIsSavedDrawerOpen(false)}
        onOpenArticle={setActiveArticle}
        onRemoveSaved={handleToggleSave}
      />
    </div>
  );
}
