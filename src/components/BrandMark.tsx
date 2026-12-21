import React from 'react';

interface BrandMarkProps {
  className?: string;
  accent?: string;
  fill?: string;
}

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
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill={fill} />
      <g transform="translate(32,32)">
        <rect
          x="-15"
          y="-15"
          width="30"
          height="30"
          stroke={accent}
          strokeWidth="2.2"
          fill="none"
        />
        <rect
          x="-15"
          y="-15"
          width="30"
          height="30"
          stroke={accent}
          strokeWidth="2.2"
          fill="none"
          transform="rotate(45)"
        />
        <circle r="5" fill={accent} />
      </g>
    </svg>
  );
};

export const DividerStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-[#D4AF37]/50" />
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="12" height="12" stroke="#B89122" strokeWidth="1.5" />
      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        stroke="#B89122"
        strokeWidth="1.5"
        transform="rotate(45 12 12)"
      />
      <circle cx="12" cy="12" r="2" fill="#B89122" />
    </svg>
    <span className="h-px w-12 bg-[#D4AF37]/50" />
  </div>
);
