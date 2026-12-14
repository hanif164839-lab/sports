import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { MatchScore } from '../types/news';

interface MatchDetailModalProps {
  match: MatchScore | null;
  onClose: () => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({ match, onClose }) => {
  useEffect(() => {
    if (!match) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [match, onClose]);

  if (!match) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
      className="fixed inset-0 z-50 bg-[#161513]/60 backdrop-blur-xs flex justify-center items-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-[#FBF9F5] border border-[#E2DDD4] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2DDD4]">
          <div>
            <p className="text-xs font-mono text-[#57534E]">
              {match.sport} · {match.competition}
            </p>
            <h2 id="match-modal-title" className="font-serif text-xl font-bold text-[#161513]">
              Match Summary
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close match summary"
            className="p-1.5 text-[#57534E] hover:text-[#161513] border border-[#E2DDD4] rounded-sm"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Scoreboard Banner */}
          <div className="bg-[#FFFFFF] border border-[#E2DDD4] p-5">
            <div className="flex items-center justify-between text-xs font-mono mb-4">
              <span className="text-[#57534E]">{match.venue}</span>
              <span
                className={`font-semibold ${
                  match.status === 'LIVE' ? 'text-[#9A3412]' : 'text-[#14532D]'
                }`}
              >
                {match.statusDetail}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-serif text-lg font-bold text-[#161513]">{match.homeTeam}</span>
                <span className="font-mono text-xl font-bold text-[#161513] tabular-nums">
                  {match.homeScore}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-serif text-lg font-semibold text-[#44403C]">{match.awayTeam}</span>
                <span className="font-mono text-xl font-semibold text-[#44403C] tabular-nums">
                  {match.awayScore}
                </span>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#E2DDD4] text-sm text-[#44403C] leading-relaxed">
              {match.summary}
            </p>
          </div>

          {/* Key Match Comparison */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
              Key Match Telemetry
            </h3>
            <div className="border border-[#E2DDD4] bg-[#FFFFFF] divide-y divide-[#E2DDD4]">
              {match.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="grid grid-cols-3 items-center px-4 py-2.5 text-xs"
                >
                  <span className="font-mono font-semibold text-[#161513] tabular-nums">
                    {metric.home}
                  </span>
                  <span className="text-center text-[#57534E]">{metric.label}</span>
                  <span className="font-mono font-semibold text-right text-[#44403C] tabular-nums">
                    {metric.away}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Match Timeline */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
              Key Moments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {match.highlights.map((event) => (
                <li
                  key={event.minuteOrOver}
                  className="flex items-start gap-3 pb-2.5 border-b border-[#E2DDD4] last:border-b-0"
                >
                  <span className="font-mono text-xs font-semibold text-[#14532D] w-16 shrink-0 pt-0.5 tabular-nums">
                    {event.minuteOrOver}
                  </span>
                  <span className="text-[#292524] leading-snug">{event.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
