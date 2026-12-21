import React, { useState } from 'react';
import { Award, Quote, Sparkles } from 'lucide-react';
import {
  ANNOUNCEMENT_SCRIPT,
  HONOREES_APAS,
  HONOREES_SCHOLARS,
  Lang,
} from '../data/missionData';

interface HonoreesSectionProps {
  lang: Lang;
}

export const HonoreesSection: React.FC<HonoreesSectionProps> = ({ lang }) => {
  const [showScript, setShowScript] = useState(false);

  return (
    <section id="honorees" className="py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {lang === 'en'
                ? '11:45 AM to 12:00 PM • 17 Honorees'
                : '૧૧:૪૫ થી ૧૨:૦૦ • કુલ ૧૭ વ્યક્તિઓ'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {lang === 'en'
                ? 'Special Felicitation Ceremony'
                : 'વિશેષ સહયોગ બદલ સન્માન સમારોહ'}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'Honoring the selfless dedication of our respected Apas, Madams, Maulana Sahabs, and Hafiz Sahabs whose guidance made the annual program possible.'
                : 'કાર્યક્રમને સફળ બનાવવા બદલ આદરણીય આપાઓ, મેડમ, મૌલાના સાહેબો અને હાફિઝ સાહેબોનું હૃદયપૂર્વક સન્માન.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowScript((v) => !v)}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-full bg-[#F6EFE0] border border-[#D4AF37]/50 text-xs font-semibold text-[#7A5B09] hover:bg-[#EFE2C5] transition-colors cursor-pointer"
          >
            <Quote className="h-3.5 w-3.5" />
            <span>
              {showScript
                ? lang === 'en'
                  ? 'Hide Stage Announcement'
                  : 'સંબોધન છુપાવો'
                : lang === 'en'
                ? 'Read Stage Announcement'
                : 'સ્ટેજ સંબોધન વાંચો'}
            </span>
          </button>
        </div>

        {showScript && (
          <div className="mb-10 rounded-2xl p-6 sm:p-8 bg-white border-l-4 border-[#B89122] shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B89122] mb-2">
              {lang === 'en' ? 'Official Stage Announcement Script' : 'સ્ટેજ પરથી બોલવા માટે સંબોધન'}
            </p>
            <p className="text-sm sm:text-base text-[#1E3028] leading-relaxed italic">
              {ANNOUNCEMENT_SCRIPT[lang]}
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* (A) Apas & Madams */}
          <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-8 shadow-[0_8px_30px_rgba(4,47,36,0.04)]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EFECE3]">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-full bg-[#F6EFE0] flex items-center justify-center text-[#B89122]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#042F24]">
                    {lang === 'en' ? 'Respected Apas & Madams' : 'આદરણીય આપાઓ અને મેડમ'}
                  </h3>
                  <p className="text-xs text-[#4C5D55]">
                    {lang === 'en' ? 'Group A • Special Contribution' : 'વિભાગ (અ) • વિશેષ યોગદાન'}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F6EFE0] text-[#7A5B09] text-xs font-bold">
                8
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {HONOREES_APAS.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8F3] border border-[#EFECE3]"
                >
                  <span className="h-7 w-7 rounded-full bg-[#064E3B] text-[#D4AF37] text-xs font-bold flex items-center justify-center shrink-0">
                    {h.id}
                  </span>
                  <span className="text-sm font-semibold text-[#042F24]">{h.name[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* (B) Maulanas & Hafiz Sahabs */}
          <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-8 shadow-[0_8px_30px_rgba(4,47,36,0.04)]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EFECE3]">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-full bg-[#E8F2EE] flex items-center justify-center text-[#064E3B]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#042F24]">
                    {lang === 'en'
                      ? 'Maulana & Hafiz Sahabs'
                      : 'મૌલાના સાહેબો અને હાફિઝ સાહેબો'}
                  </h3>
                  <p className="text-xs text-[#4C5D55]">
                    {lang === 'en' ? 'Group B • Guidance & Leadership' : 'વિભાગ (બ) • માર્ગદર્શન અને સેવા'}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E8F2EE] text-[#064E3B] text-xs font-bold">
                9
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {HONOREES_SCHOLARS.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8F3] border border-[#EFECE3]"
                >
                  <span className="h-7 w-7 rounded-full bg-[#064E3B] text-[#FAF8F3] text-xs font-bold flex items-center justify-center shrink-0">
                    {h.id}
                  </span>
                  <span className="text-sm font-semibold text-[#042F24]">{h.name[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
