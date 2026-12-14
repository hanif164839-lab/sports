export type SportCategory =
  | 'All'
  | 'Football'
  | 'Cricket'
  | 'Motorsport'
  | 'Tennis'
  | 'Basketball'
  | 'Athletics';

export type SortMode = 'latest' | 'most-read';

export type VisualDiagramType = 'tactical-pitch' | 'shot-chart' | 'split-times' | 'wagon-wheel';

export interface Article {
  id: string;
  title: string;
  deck: string;
  category: Exclude<SportCategory, 'All'>;
  sectionTag: string;
  author: string;
  authorRole: string;
  location: string;
  publishedAt: string;
  publishedTimestamp: number;
  readTimeMinutes: number;
  views: number;
  featuredTier: 'lead' | 'secondary' | 'dispatch';
  imageUrl?: string;
  imageAlt?: string;
  figureCaption?: string;
  diagramType?: VisualDiagramType;
  pullQuote: string;
  bodyParagraphs: string[];
  keyStats: Array<{ label: string; value: string }>;
}

export interface MatchEvent {
  minuteOrOver: string;
  description: string;
}

export interface MatchScore {
  id: string;
  sport: Exclude<SportCategory, 'All'>;
  competition: string;
  status: 'LIVE' | 'FINAL' | 'UPCOMING';
  statusDetail: string;
  homeTeam: string;
  homeShort: string;
  homeScore: string;
  awayTeam: string;
  awayShort: string;
  awayScore: string;
  venue: string;
  summary: string;
  highlights: MatchEvent[];
  keyMetrics: Array<{ label: string; home: string; away: string }>;
}

export interface FootballStandingRow {
  position: number;
  club: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalDiff: string;
  points: number;
}

export interface CricketStandingRow {
  position: number;
  team: string;
  matches: number;
  won: number;
  lost: number;
  drawn: number;
  pct: string;
  rating: number;
}
