import React from 'react';
import type { MatchScore } from '../types/news';

interface ScoreboardStripProps {
  matches: MatchScore[];
  onSelectMatch: (match: MatchScore) => void;
}

export const ScoreboardStrip: React.FC<ScoreboardStripProps> = ({ matches, onSelectMatch }) => {
  return (
    <section
      id="scoreboard-strip"
      aria-label="Live and recent match scoreboard"
      className="border-b border-[#E2DDD4] bg-[#F2EFE9]/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
            Match Center · Live &amp; Final Results
          </h2>
          <span className="text-xs text-[#57534E] hidden sm:inline">
            Select any fixture for match summary
          </span>
        </div>

        <div className="flex lg:grid lg:grid-cols-5 gap-2.5 overflow-x-auto pb-1 lg:pb-0 snap-x">
          {matches.map((match) => {
            const isLive = match.status === 'LIVE';
            return (
              <button
                key={match.id}
                type="button"
                onClick={() => onSelectMatch(match)}
                aria-label={`${match.homeTeam} vs ${match.awayTeam}, ${match.statusDetail}`}
                className="min-w-[215px] lg:min-w-0 snap-start text-left bg-[#FFFFFF] border border-[#E2DDD4] hover:border-[#14532D] px-3.5 py-2.5 transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1.5">
                  <span className="text-[#57534E] shrink-0">{match.sport}</span>
                  <span
                    className={`font-semibold whitespace-nowrap truncate ${
                      isLive ? 'text-[#9A3412]' : 'text-[#57534E]'
                    }`}
                  >
                    {match.statusDetail}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#161513] truncate">{match.homeShort}</span>
                    <span className="font-mono font-semibold text-[#161513] tabular-nums whitespace-nowrap">
                      {match.homeScore}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#57534E] truncate">{match.awayShort}</span>
                    <span className="font-mono text-[#57534E] tabular-nums whitespace-nowrap">
                      {match.awayScore}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
