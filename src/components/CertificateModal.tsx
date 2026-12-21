import React, { useState } from 'react';
import { Award, Check, Copy, Printer, X } from 'lucide-react';
import { BrandMark, DividerStar } from './BrandMark';
import { Lang, SITE_META } from '../data/missionData';

export interface CertificateData {
  studentName: string;
  urduName?: string;
  competition: string;
  achievement: string;
  scoreLabel: string;
  meta?: string;
}

interface CertificateModalProps {
  data: CertificateData | null;
  lang: Lang;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ data, lang, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const shareText = `Congratulations to ${data.studentName} for achieving ${data.achievement} (${data.scoreLabel}) in ${data.competition}, presented by Banu Hashim Talimi Mission, Anand on 29 November 2026.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#042F24]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF8F3] rounded-2xl shadow-2xl overflow-hidden border border-[#D4AF37]/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 bg-[#064E3B] text-[#FAF8F3]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <Award className="h-4 w-4 text-[#D4AF37]" />
            <span>
              {lang === 'en' ? 'Digital Recognition Card' : 'ડિજિટલ પ્રશંસાપત્ર'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div id="printable-certificate" className="p-6 sm:p-8 bg-[#FAF8F3]">
          <div className="border-2 border-[#064E3B]/80 rounded-xl p-1.5">
            <div className="border border-[#B89122]/70 rounded-lg px-6 py-8 sm:px-10 sm:py-10 text-center bg-white relative overflow-hidden geometric-pattern-dark">
              <div className="relative z-10 flex flex-col items-center">
                <BrandMark className="h-12 w-12 mb-3" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89122] font-semibold">
                  {SITE_META.foundation[lang]}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#042F24] mt-1">
                  {SITE_META.title[lang]}
                </h3>
                <p className="text-xs text-[#4C5D55] mt-0.5">{SITE_META.city[lang]}</p>

                <DividerStar className="my-5" />

                <p className="text-xs uppercase tracking-[0.2em] text-[#4C5D55]">
                  {lang === 'en' ? 'Certificate of Excellence' : 'શ્રેષ્ઠતા પ્રમાણપત્ર'}
                </p>
                <p className="text-sm text-[#4C5D55] mt-3">
                  {lang === 'en'
                    ? 'Proudly recognizing the outstanding achievement of'
                    : 'ગૌરવપૂર્વક સન્માનિત કરવામાં આવે છે'}
                </p>

                <h4 className="font-display text-3xl sm:text-4xl font-bold text-[#064E3B] mt-3">
                  {data.studentName}
                </h4>

                {data.urduName && (
                  <p className="font-urdu text-2xl text-[#042F24] mt-2" dir="rtl">
                    {data.urduName}
                  </p>
                )}

                <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-[#E8F2EE] text-[#064E3B] text-xs font-semibold">
                    {data.competition}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-[#F6EFE0] text-[#8B6A0F] border border-[#D4AF37]/40 text-xs font-semibold">
                    {data.achievement}
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-[#16231D]">{data.scoreLabel}</p>
                {data.meta && <p className="mt-1 text-xs text-[#4C5D55]">{data.meta}</p>}

                <div className="mt-8 pt-5 border-t border-[#E4DFD3] w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#4C5D55]">
                  <span>
                    {lang === 'en'
                      ? 'Annual Prize Distribution Ceremony'
                      : 'વાર્ષિક ઇનામ વિતરણ સમારોહ'}
                  </span>
                  <span className="font-semibold text-[#064E3B]">
                    {SITE_META.dateFormatted[lang]} • {SITE_META.venue[lang]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 px-6 pb-5 pt-1 bg-[#FAF8F3]">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E4DFD3] bg-white text-[#16231D] text-xs font-semibold hover:border-[#064E3B] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#064E3B]" />
                {lang === 'en' ? 'Copied' : 'કોપી થયું'}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Copy Congratulation' : 'શુભેચ્છા કોપી કરો'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#064E3B] text-[#FAF8F3] text-xs font-semibold hover:bg-[#0B634B] transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Print / Save PDF' : 'પ્રિન્ટ / PDF સેવ કરો'}
          </button>
        </div>
      </div>
    </div>
  );
};
