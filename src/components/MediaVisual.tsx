import React, { useState } from 'react';
import type { VisualDiagramType } from '../types/news';

interface MediaVisualProps {
  imageUrl?: string;
  imageAlt?: string;
  diagramType?: VisualDiagramType;
  title: string;
  category: string;
  aspectClass?: string;
  className?: string;
}

const TacticalDiagram: React.FC<{ type: VisualDiagramType; category: string }> = ({
  type,
  category,
}) => {
  if (type === 'wagon-wheel') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="180" fill="#F2EFE9" />
        <ellipse cx="160" cy="90" rx="124" ry="74" fill="#E6E1D6" stroke="#14532D" strokeWidth="1.2" />
        <rect x="151" y="64" width="18" height="52" fill="#D6CEBE" stroke="#78716C" strokeWidth="1" />
        <line x1="160" y1="84" x2="262" y2="52" stroke="#14532D" strokeWidth="2" />
        <line x1="160" y1="84" x2="246" y2="128" stroke="#14532D" strokeWidth="2" />
        <line x1="160" y1="84" x2="62" y2="66" stroke="#9A3412" strokeWidth="1.75" strokeDasharray="4 3" />
        <line x1="160" y1="84" x2="88" y2="142" stroke="#14532D" strokeWidth="1.5" />
        <line x1="160" y1="84" x2="195" y2="26" stroke="#9A3412" strokeWidth="2" />
        <circle cx="160" cy="84" r="3.5" fill="#161513" />
        <text x="16" y="24" fontSize="10" fontFamily="monospace" fill="#57534E">
          {category.toUpperCase()} · BOWLING &amp; SHOT ZONES
        </text>
      </svg>
    );
  }

  if (type === 'tactical-pitch') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="180" fill="#F2EFE9" />
        <rect x="24" y="26" width="272" height="132" fill="#E8E4DA" stroke="#14532D" strokeWidth="1.2" />
        <line x1="160" y1="26" x2="160" y2="158" stroke="#14532D" strokeWidth="1" strokeOpacity="0.45" />
        <circle cx="160" cy="92" r="24" fill="none" stroke="#14532D" strokeWidth="1" strokeOpacity="0.45" />
        <rect x="24" y="56" width="38" height="72" fill="none" stroke="#14532D" strokeWidth="1" />
        <rect x="258" y="56" width="38" height="72" fill="none" stroke="#14532D" strokeWidth="1" />
        <path d="M 110 132 Q 160 88 228 64" fill="none" stroke="#9A3412" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="110" cy="132" r="5" fill="#14532D" />
        <circle cx="170" cy="92" r="5" fill="#14532D" />
        <circle cx="228" cy="64" r="5" fill="#9A3412" />
        <text x="24" y="18" fontSize="10" fontFamily="monospace" fill="#57534E">
          3-2-5 REST DEFENCE &amp; HALF-SPACE ENTRY
        </text>
      </svg>
    );
  }

  if (type === 'shot-chart') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="180" fill="#F2EFE9" />
        <rect x="34" y="28" width="252" height="130" fill="#E8E4DA" stroke="#78716C" strokeWidth="1.2" />
        <rect x="122" y="28" width="76" height="68" fill="none" stroke="#78716C" strokeWidth="1.1" />
        <path d="M 62 28 L 62 72 A 98 98 0 0 0 258 72 L 258 28" fill="none" stroke="#14532D" strokeWidth="1.4" />
        <circle cx="52" cy="48" r="5.5" fill="#9A3412" />
        <circle cx="268" cy="48" r="5.5" fill="#9A3412" />
        <circle cx="160" cy="136" r="5.5" fill="#14532D" />
        <circle cx="160" cy="44" r="4.5" fill="#161513" />
        <line x1="160" y1="136" x2="268" y2="48" stroke="#9A3412" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="34" y="19" fontSize="10" fontFamily="monospace" fill="#57534E">
          FIVE-OUT CORNER SPACING · 43.1% 3PT
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="180" fill="#F2EFE9" />
      <line x1="36" y1="142" x2="288" y2="142" stroke="#78716C" strokeWidth="1.2" />
      <line x1="36" y1="36" x2="36" y2="142" stroke="#78716C" strokeWidth="1.2" />
      <polyline
        points="48,128 108,82 172,56 232,62 282,74"
        fill="none"
        stroke="#14532D"
        strokeWidth="2.4"
      />
      <polyline
        points="48,132 108,74 172,62 232,88 282,110"
        fill="none"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <circle cx="172" cy="56" r="4" fill="#14532D" />
      <circle cx="282" cy="74" r="4" fill="#14532D" />
      <text x="36" y="22" fontSize="10" fontFamily="monospace" fill="#57534E">
        400M VELOCITY CURVE · FINAL 100M 11.42S
      </text>
    </svg>
  );
};

export const MediaVisual: React.FC<MediaVisualProps> = ({
  imageUrl,
  imageAlt,
  diagramType,
  title,
  category,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (imageUrl && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE5DC] ${aspectClass} ${className}`}>
        <img
          src={imageUrl}
          alt={imageAlt || title}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (diagramType) {
    return (
      <div className={`overflow-hidden border border-[#E2DDD4] bg-[#F2EFE9] ${aspectClass} ${className}`}>
        <TacticalDiagram type={diagramType} category={category} />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col justify-between p-5 border border-[#E2DDD4] bg-gradient-to-br from-[#F2EFE9] to-[#E6E0D4] ${aspectClass} ${className}`}
    >
      <span className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
        {category} Desk
      </span>
      <p className="font-serif text-lg font-semibold text-[#161513] leading-snug line-clamp-3">
        {title}
      </p>
    </div>
  );
};
