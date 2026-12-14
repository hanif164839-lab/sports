import type { Article, SortMode, SportCategory } from '../types/news';

export const SPORT_CATEGORIES: SportCategory[] = [
  'All',
  'Football',
  'Cricket',
  'Motorsport',
  'Tennis',
  'Basketball',
  'Athletics',
];

export function filterAndSortArticles(
  articles: Article[],
  category: SportCategory,
  searchQuery: string,
  sortMode: SortMode
): Article[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      article.title,
      article.deck,
      article.category,
      article.sectionTag,
      article.author,
      article.location,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (sortMode === 'most-read') {
      return b.views - a.views;
    }
    if (category === 'All' && !normalizedQuery) {
      const aIsDispatch = a.featuredTier === 'dispatch' ? 1 : 0;
      const bIsDispatch = b.featuredTier === 'dispatch' ? 1 : 0;
      if (aIsDispatch !== bIsDispatch) {
        return bIsDispatch - aIsDispatch;
      }
    }
    return b.publishedTimestamp - a.publishedTimestamp;
  });
}

export function getCategoryCounts(articles: Article[]): Record<SportCategory, number> {
  const counts: Record<SportCategory, number> = {
    All: articles.length,
    Football: 0,
    Cricket: 0,
    Motorsport: 0,
    Tennis: 0,
    Basketball: 0,
    Athletics: 0,
  };

  for (const article of articles) {
    counts[article.category] += 1;
  }

  return counts;
}

export function toggleSavedArticleId(savedIds: string[], articleId: string): string[] {
  if (savedIds.includes(articleId)) {
    return savedIds.filter((id) => id !== articleId);
  }
  return [articleId, ...savedIds];
}

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address (e.g. reader@domain.com).' };
  }
  return { valid: true };
}

export function formatViewsCount(views: number): string {
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}k reads`;
  }
  return `${views} reads`;
}
