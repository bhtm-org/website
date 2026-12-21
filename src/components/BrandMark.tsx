import React from 'react';

interface BrandMarkProps {
  className?: string;
  accent?: string;
  fill?: string;
}

/**
 * Banu Hashim Talimi Mission Foundation Emblem:
 * Prestige Gulf/Saudi-style identity pairing an open book (Deeni & Dunyavi knowledge),
 * rising symmetrical palm fronds (growth, resilience & heritage), and a guiding star.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-10 w-10',
  fill = '#064E3B',
}) => {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ring-1 ring-[#D4AF37]/50 shadow-sm ${className}`}
      style={{ backgroundColor: fill }}
    >
      <img
        src="/logo-mark.jpg"
        alt="Banu Hashim Talimi Mission Emblem"
        className="w-full h-full object-cover scale-[1.82]"
        draggable={false}
      />
    </span>
  );
};

export const DividerStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3.5 ${className}`} aria-hidden="true">
    <span className="h-px w-14 bg-[#C6A043]/55" />
    <span className="h-2 w-2 rotate-45 bg-[#B89122]" />
    <span className="h-px w-14 bg-[#C6A043]/55" />
  </div>
);
