import React from 'react';

interface BrandMarkProps {
  className?: string;
  accent?: string;
  fill?: string;
}

/**
 * Banu Hashim Talimi Mission Crest:
 * Pointed Indo-Islamic arch shield framing an open book (Deeni & Dunyavi knowledge),
 * a rising calligraphic qalam nib (Urdu heritage & literacy), and a guiding star (values & vision).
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
      aria-label="Banu Hashim Talimi Mission Emblem"
      role="img"
    >
      {/* Rounded emerald crest container */}
      <rect width="64" height="64" rx="14" fill={fill} />

      {/* Inner Indo-Islamic pointed arch frame */}
      <path
        d="M32 7.5C24.5 14 14 20.5 14 31.5V46C14 51 22 55.5 32 56.5C42 55.5 50 51 50 46V31.5C50 20.5 39.5 14 32 7.5Z"
        stroke={accent}
        strokeWidth="1.9"
        strokeLinejoin="round"
        opacity="0.92"
      />

      {/* Guiding star of values & vision */}
      <path
        d="M32 14.5L33.4 18.2L37.1 19.6L33.4 21L32 24.7L30.6 21L26.9 19.6L30.6 18.2L32 14.5Z"
        fill={accent}
      />

      {/* Rising calligraphic qalam nib (Urdu heritage & enlightenment) */}
      <path
        d="M32 26.8C29.5 30.8 28.5 33.8 28.5 36.2L32 41.2L35.5 36.2C35.5 33.8 34.5 30.8 32 26.8Z"
        fill={accent}
      />
      <line
        x1="32"
        y1="29.5"
        x2="32"
        y2="36.2"
        stroke={fill}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="36.2" r="1.1" fill={fill} />

      {/* Open book left & right pages (Deeni & Dunyavi knowledge) */}
      <path
        d="M32 43.2C28.4 40.3 23.8 39.6 19.5 40.3V46.6C23.8 45.8 28.4 46.6 32 49.4C35.6 46.6 40.2 45.8 44.5 46.6V40.3C40.2 39.6 35.6 40.3 32 43.2Z"
        stroke={accent}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Central book spine */}
      <line
        x1="32"
        y1="43.2"
        x2="32"
        y2="49.4"
        stroke={accent}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Subtle base arc grounding the emblem */}
      <path
        d="M24 51.3C26.7 52.3 29.4 52.8 32 52.8C34.6 52.8 37.3 52.3 40 51.3"
        stroke={accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
};

export const DividerStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-[#D4AF37]/55" />
    <svg width="20" height="16" viewBox="0 0 24 20" fill="none">
      <path
        d="M12 1L13.1 4L16.1 5.1L13.1 6.2L12 9.2L10.9 6.2L7.9 5.1L10.9 4L12 1Z"
        fill="#B89122"
      />
      <path
        d="M12 13.5C9.4 11.4 6.2 10.9 3 11.4V16.6C6.2 16 9.4 16.5 12 18.6C14.6 16.5 17.8 16 21 16.6V11.4C17.8 10.9 14.6 11.4 12 13.5Z"
        stroke="#B89122"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="12" y1="13.5" x2="12" y2="18.6" stroke="#B89122" strokeWidth="1.5" />
    </svg>
    <span className="h-px w-12 bg-[#D4AF37]/55" />
  </div>
);
