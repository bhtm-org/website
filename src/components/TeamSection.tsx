import React from 'react';
import { MapPin, ShieldCheck, Users } from 'lucide-react';
import { Lang, TEAM_ENTRIES } from '../data/evergreenData';

interface TeamSectionProps {
  lang: Lang;
}

const COPY: Record<Lang, { eyebrow: string; heading: string; sub: string }> = {
  en: {
    eyebrow: 'Our Team',
    heading: 'Core Leadership',
    sub: 'Guided by dedicated scholars committed to long-term educational and community progress.',
  },
  gu: {
    eyebrow: 'અમારી ટીમ',
    heading: 'મુખ્ય નેતૃત્વ',
    sub: 'દીર્ઘકાલીન શૈક્ષણિક અને સામાજિક પ્રગતિ માટે સમર્પિત આદરણીય વિદ્વાનોના માર્ગદર્શન હેઠળ.',
  },
  ur: {
    eyebrow: 'ہماری ٹیم',
    heading: 'مرکزی قیادت',
    sub: 'طویل المدتی تعلیمی اور سماجی ترقی کے لیے سرگرم اور مخلص علماء کرام کی قیادت میں۔',
  },
};

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const c = COPY[lang];

  return (
    <section id="team" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
            {c.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
            {c.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">{c.sub}</p>
        </div>

        {/* Unified Prestige 2-Column Leadership Showcase */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {TEAM_ENTRIES.map((member) => {
            const isPatron = member.roleType === 'patron';
            const isConvener = member.roleType === 'convener';
            return (
              <article
                key={member.id}
                className="relative rounded-2xl p-7 sm:p-8 flex flex-col overflow-hidden bg-[#042F24] text-[#FAF8F3] border border-[#D4AF37]/45 sanctuary-surface shadow-xl transition-all hover:border-[#D4AF37]/80 hover:-translate-y-0.5"
              >
                <img
                  src="/logo-official.webp"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-8 -right-8 h-40 w-40 object-contain opacity-[0.08]"
                />
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isPatron
                          ? 'bg-[#D4AF37] text-[#042F24]'
                          : isConvener
                          ? 'bg-[#0B634B] text-[#FAF8F3] border border-[#D4AF37]/45'
                          : 'bg-white/10 text-[#E9DFC4] border border-[#D4AF37]/35'
                      }`}
                    >
                      {isPatron || isConvener ? (
                        <ShieldCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Users className="h-3.5 w-3.5" />
                      )}
                      {member.role[lang]}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#D4AF37]/85" dir="ltr">
                      {String(member.id).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-snug text-[#FAF8F3]">
                    {member.name[lang]}
                  </h3>

                  {member.bio && (
                    <p className="text-sm mt-3 leading-relaxed flex-1 text-[#D7E2DC]">
                      {member.bio[lang]}
                    </p>
                  )}

                  {member.institution && (
                    <div className="mt-auto pt-5">
                      <div className="pt-4 border-t border-white/15 flex items-center gap-1.5 text-xs text-[#E9DFC4]">
                        <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                        <span>{member.institution[lang]}</span>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
