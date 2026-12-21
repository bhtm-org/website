import React from 'react';

interface BrandMarkProps {
  className?: string;
  accent?: string;
  fill?: string;
}

/**
 * Banu Hashim Talimi Mission Foundation Seal:
 * Inspired by prestigious Gulf & Saudi educational foundations.
 * Minimal circular seal with double hairline rim, symmetrical upward wings
 * (outstretched humanitarian care & open pages of knowledge), and a central
 * pillar of integrity and guidance rising toward a quiet keystone diamond.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-10 w-10',
  accent = '#D4AF37',
  fill = '#064E3B',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Banu Hashim Talimi Mission Logo"
      role="img"
    >
      {/* Clean circular foundation medallion */}
      <circle cx="32" cy="32" r="31" fill={fill} />
      <circle cx="32" cy="32" r="27" stroke={accent} strokeWidth="1.2" opacity="0.85" />
      <circle cx="32" cy="32" r="24" stroke={accent} strokeWidth="0.7" opacity="0.35" />

      {/* Keystone diamond: clarity, values & vision */}
      <path d="M32 14L35.2 17.8L32 21.6L28.8 17.8L32 14Z" fill={accent} />

      {/* Central vertical pillar: integrity & knowledge */}
      <rect x="30.6" y="24.5" width="2.8" height="21" rx="1.4" fill={accent} />

      {/* Symmetrical upward sweeping arcs: open book pages + care & growth */}
      <path
        d="M27.2 26.5C22.4 27.6 18.6 31.4 17.5 36.4C17.1 38.2 17.3 40.1 18 41.8C20.2 38.2 23.4 35.8 27.2 34.8V26.5Z"
        fill={accent}
        opacity="0.92"
      />
      <path
        d="M36.8 26.5C41.6 27.6 45.4 31.4 46.5 36.4C46.9 38.2 46.7 40.1 46 41.8C43.8 38.2 40.6 35.8 36.8 34.8V26.5Z"
        fill={accent}
        opacity="0.92"
      />

      {/* Lower embracing foundation arcs */}
      <path
        d="M20.2 45.2C23.5 47.6 27.5 49 32 49C36.5 49 40.5 47.6 43.8 45.2"
        stroke={accent}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M24.2 39.2C26 40.2 27.3 41.2 28.4 42.4"
        stroke={accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M39.8 39.2C38 40.2 36.7 41.2 35.6 42.4"
        stroke={accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
};

export const DividerStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3.5 ${className}`} aria-hidden="true">
    <span className="h-px w-14 bg-[#C6A043]/50" />
    <span className="h-2 w-2 rotate-45 bg-[#B89122]" />
    <span className="h-px w-14 bg-[#C6A043]/50" />
  </div>
);
