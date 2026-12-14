import React, { useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import type {
  Article,
  CricketStandingRow,
  FootballStandingRow,
  SortMode,
  SportCategory,
} from '../types/news';
import {
  formatViewsCount,
  SPORT_CATEGORIES,
  validateNewsletterEmail,
} from '../utils/newsLogic';
import { MediaVisual } from './MediaVisual';

interface NewsroomSectionProps {
  filteredArticles: Article[];
  categoryCounts: Record<SportCategory, number>;
  activeCategory: SportCategory;
  searchQuery: string;
  sortMode: SortMode;
  savedIds: string[];
  footballStandings: FootballStandingRow[];
  cricketStandings: CricketStandingRow[];
  onCategoryChange: (cat: SportCategory) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortMode) => void;
  onResetFilters: () => void;
  onOpenArticle: (article: Article) => void;
  onToggleSave: (articleId: string) => void;
}

export const NewsroomSection: React.FC<NewsroomSectionProps> = ({
  filteredArticles,
  categoryCounts,
  activeCategory,
  searchQuery,
  sortMode,
  savedIds,
  footballStandings,
  cricketStandings,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onOpenArticle,
  onToggleSave,
}) => {
  const [standingsTab, setStandingsTab] = useState<'football' | 'cricket'>('football');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem('chronicle_newsletter_email');
    } catch {
      return null;
    }
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateNewsletterEmail(newsletterEmail);
    if (!validation.valid) {
      setNewsletterError(validation.error || 'Invalid email address.');
      return;
    }
    const cleanEmail = newsletterEmail.trim();
    setNewsletterError(null);
    setSubscribedEmail(cleanEmail);
    setNewsletterEmail('');
    try {
      localStorage.setItem('chronicle_newsletter_email', cleanEmail);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section
      id="newsroom-desk"
      aria-label="Sports newsroom archive and standings"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 border-b border-[#E2DDD4]"
    >
      {/* Section Header & Filter Toolbar */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E2DDD4]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-1">
              Sports Desk &amp; Tactical Dispatches
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#161513]">
              Latest Reports Across Every Arena
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label htmlFor="news-search" className="sr-only">
                Search sports articles
              </label>
              <Search
                className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="news-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search teams, players, cities..."
                className="w-64 sm:w-72 pl-9 pr-8 py-2 text-sm bg-[#FFFFFF] border border-[#D6D0C4] rounded-sm text-[#161513] placeholder:text-[#78716C] focus:outline-none focus:border-[#14532D]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#161513] p-0.5"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center p-1 bg-[#F2EFE9] border border-[#E2DDD4] rounded-sm">
              <button
                type="button"
                onClick={() => onSortChange('latest')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                  sortMode === 'latest'
                    ? 'bg-[#FFFFFF] text-[#161513] shadow-xs'
                    : 'text-[#57534E] hover:text-[#161513]'
                }`}
              >
                Latest
              </button>
              <button
                type="button"
                onClick={() => onSortChange('most-read')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                  sortMode === 'most-read'
                    ? 'bg-[#FFFFFF] text-[#161513] shadow-xs'
                    : 'text-[#57534E] hover:text-[#161513]'
                }`}
              >
                Most Read
              </button>
            </div>
          </div>
        </div>

        {/* Sport Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter news by sport"
          className="flex flex-wrap items-center gap-2 pt-4"
        >
          {SPORT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  isSelected
                    ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                    : 'bg-[#FFFFFF] text-[#44403C] border-[#E2DDD4] hover:border-[#161513]'
                }`}
              >
                {category} ({categoryCounts[category]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 8-col Dispatches + 4-col Standings Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between text-xs text-[#57534E] pb-4 mb-6 border-b border-[#E2DDD4]">
            <span data-testid="results-count" className="tabular-nums">
              Showing {filteredArticles.length}{' '}
              {filteredArticles.length === 1 ? 'report' : 'reports'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
            </span>
            {(activeCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={onResetFilters}
                className="font-medium text-[#14532D] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="py-16 px-6 text-center border border-[#E2DDD4] bg-[#FFFFFF]">
              <h3 className="font-serif text-xl font-bold text-[#161513] mb-2">
                No matching reports found
              </h3>
              <p className="text-sm text-[#57534E] max-w-md mx-auto mb-6">
                Try clearing your search term or switching back to all sports categories to browse the full edition.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="px-4 py-2 text-sm font-medium bg-[#14532D] text-[#FBF9F5] rounded-sm hover:bg-[#114425] transition-colors"
              >
                Show All Reports
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-testid="articles-grid">
              {filteredArticles.map((article) => {
                const isSaved = savedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    className="group flex flex-col justify-between pb-6 border-b border-[#E2DDD4]"
                  >
                    <div>
                      <MediaVisual
                        imageUrl={article.imageUrl}
                        imageAlt={article.imageAlt}
                        diagramType={article.diagramType}
                        title={article.title}
                        category={article.category}
                        aspectClass="aspect-[16/10]"
                        className="mb-3.5"
                      />

                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E] mb-2">
                        <span className="font-semibold text-[#14532D]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.sectionTag}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTimeMinutes} min read</span>
                      </div>

                      <h3 className="font-serif text-xl font-bold leading-snug text-[#161513] mb-2">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article)}
                          className="text-left hover:text-[#14532D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                        >
                          {article.title}
                        </button>
                      </h3>

                      <p className="text-sm text-[#44403C] leading-relaxed mb-4">
                        {article.deck}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                      <span className="truncate">
                        {article.author} · {formatViewsCount(article.views)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSave(article.id)}
                        aria-label={isSaved ? `Remove "${article.title}" from saved` : `Save "${article.title}"`}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border transition-colors shrink-0 ${
                          isSaved
                            ? 'border-[#14532D] text-[#14532D] bg-[#14532D]/10'
                            : 'border-[#E2DDD4] text-[#57534E] hover:text-[#161513] hover:border-[#161513]'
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
          )}
        </div>

        {/* Right Sidebar: Standings & Newsletter */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#E2DDD4] p-5">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E2DDD4]">
              <h3 className="font-serif text-lg font-bold text-[#161513]">
                League Standings
              </h3>
              <div className="flex items-center p-0.5 bg-[#F2EFE9] border border-[#E2DDD4] rounded-sm">
                <button
                  type="button"
                  onClick={() => setStandingsTab('football')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors ${
                    standingsTab === 'football'
                      ? 'bg-[#FFFFFF] text-[#161513]'
                      : 'text-[#57534E] hover:text-[#161513]'
                  }`}
                >
                  Football
                </button>
                <button
                  type="button"
                  onClick={() => setStandingsTab('cricket')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors ${
                    standingsTab === 'cricket'
                      ? 'bg-[#FFFFFF] text-[#161513]'
                      : 'text-[#57534E] hover:text-[#161513]'
                  }`}
                >
                  Cricket
                </button>
              </div>
            </div>

            {standingsTab === 'football' ? (
              <div>
                <p className="text-xs text-[#57534E] mb-3">
                  Premier League · Matchweek 16
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-[#E2DDD4] text-[#57534E] font-mono">
                        <th className="py-2 pr-2 font-medium">#</th>
                        <th className="py-2 pr-2 font-medium">Club</th>
                        <th className="py-2 px-1.5 font-medium text-right">P</th>
                        <th className="py-2 px-1.5 font-medium text-right">GD</th>
                        <th className="py-2 pl-1.5 font-medium text-right">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EFE9] tabular-nums">
                      {footballStandings.map((row) => (
                        <tr key={row.club}>
                          <td className="py-2.5 pr-2 font-mono text-[#57534E]">{row.position}</td>
                          <td className="py-2.5 pr-2 font-medium text-[#161513]">{row.club}</td>
                          <td className="py-2.5 px-1.5 font-mono text-right text-[#57534E]">{row.played}</td>
                          <td className="py-2.5 px-1.5 font-mono text-right text-[#57534E]">{row.goalDiff}</td>
                          <td className="py-2.5 pl-1.5 font-mono font-semibold text-right text-[#161513]">{row.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs text-[#57534E] mb-3">
                  ICC World Test Championship · Standings
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-[#E2DDD4] text-[#57534E] font-mono">
                        <th className="py-2 pr-2 font-medium">#</th>
                        <th className="py-2 pr-2 font-medium">Team</th>
                        <th className="py-2 px-1.5 font-medium text-right">M</th>
                        <th className="py-2 px-1.5 font-medium text-right">W</th>
                        <th className="py-2 pl-1.5 font-medium text-right">PCT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EFE9] tabular-nums">
                      {cricketStandings.map((row) => (
                        <tr key={row.team}>
                          <td className="py-2.5 pr-2 font-mono text-[#57534E]">{row.position}</td>
                          <td className="py-2.5 pr-2 font-medium text-[#161513]">{row.team}</td>
                          <td className="py-2.5 px-1.5 font-mono text-right text-[#57534E]">{row.matches}</td>
                          <td className="py-2.5 px-1.5 font-mono text-right text-[#57534E]">{row.won}</td>
                          <td className="py-2.5 pl-1.5 font-mono font-semibold text-right text-[#14532D]">{row.pct}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Morning Briefing Newsletter */}
          <div className="bg-[#F2EFE9] border border-[#E2DDD4] p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-1.5">
              Daily Dispatch
            </p>
            <h3 className="font-serif text-xl font-bold text-[#161513] mb-2">
              The Morning Match Briefing
            </h3>
            <p className="text-sm text-[#44403C] leading-relaxed mb-4">
              Overnight Test cricket scorecards, Champions League tactical notes, and weekend previews delivered at 07:00 GMT.
            </p>

            {subscribedEmail ? (
              <div
                data-testid="newsletter-confirmation"
                className="p-3.5 bg-[#FFFFFF] border border-[#14532D] text-xs text-[#14532D] space-y-2"
              >
                <p className="font-semibold">
                  Subscribed: {subscribedEmail}
                </p>
                <p className="text-[#44403C]">
                  Your morning briefing is active for tomorrow’s edition.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribedEmail(null);
                    try {
                      localStorage.removeItem('chronicle_newsletter_email');
                    } catch {
                      // ignore
                    }
                  }}
                  className="text-xs font-medium underline text-[#161513]"
                >
                  Change email address
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-3">
                <div>
                  <label htmlFor="newsletter-email" className="block text-xs font-medium text-[#161513] mb-1">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                    }}
                    placeholder="reader@chronicle.com"
                    className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#D6D0C4] rounded-sm text-[#161513] placeholder:text-[#78716C] focus:outline-none focus:border-[#14532D]"
                  />
                  {newsletterError && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9A3412] font-medium">
                      {newsletterError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-medium bg-[#14532D] text-[#FBF9F5] rounded-sm hover:bg-[#114425] transition-colors"
                >
                  Subscribe to Daily Briefing
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};
