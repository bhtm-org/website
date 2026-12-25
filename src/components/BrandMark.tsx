import React from 'react';

interface BrandMarkProps {
  className?: string;
  accent?: string;
  fill?: string;
}

/**
 * Official Banu Hashim Talimi Mission Crest (transparent PNG).
 * Uses object-contain so the emblem keeps its natural aspect ratio and breathing room.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-12 w-12',
}) => {
  return (
    <img
      src="/logo-official.webp"
      alt="Banu Hashim Talimi Mission Official Logo"
      width={400}
      height={400}
      decoding="async"
      className={`object-contain shrink-0 select-none ${className}`}
      draggable={false}
    />
  );
};

export const DividerStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3.5 ${className}`} aria-hidden="true">
    <span className="h-px w-14 bg-[#C6A043]/55" />
    <span className="h-2 w-2 rotate-45 bg-[#B89122]" />
    <span className="h-px w-14 bg-[#C6A043]/55" />
  </div>
);
