import React from 'react';
import { MapPin, ShieldCheck, Users } from 'lucide-react';
import { Lang, TEAM_ENTRIES } from '../data/evergreenData';

interface TeamSectionProps {
  lang: Lang;
}

const COPY: Record<Lang, { eyebrow: string; heading: string; sub: string }> = {
  en: {
    eyebrow: 'Our Team',
    heading: 'Leadership, Educators & Trustees',
    sub: 'Guided by respected religious scholars, dedicated educators, and founding trustees committed to long-term educational and community progress.',
  },
  gu: {
    eyebrow: 'અમારી ટીમ',
    heading: 'નેતૃત્વ, શિક્ષકો અને ટ્રસ્ટ સભ્યો',
    sub: 'દીર્ઘકાલીન શૈક્ષણિક અને સામાજિક પ્રગતિ માટે સમર્પિત આદરણીય ઉલેમા, શિક્ષકો અને ટ્રસ્ટ સભ્યો.',
  },
  ur: {
    eyebrow: 'ہماری ٹیم',
    heading: 'قیادت، اساتذہ اور ٹرسٹی حضرات',
    sub: 'معزز علماء کرام، مخلص اساتذہ اور بانی ٹرسٹی حضرات کی رہنمائی میں طویل المدتی تعلیمی اور سماجی ترقی کے لیے سرگرم ٹیم۔',
  },
};

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const leadership = TEAM_ENTRIES.slice(0, 2);
  const members = TEAM_ENTRIES.slice(2);
  const c = COPY[lang];

  return (
    <section id="team" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
            {c.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
            {c.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">{c.sub}</p>
        </div>

        {/* Patron & Convener */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {leadership.map((member) => (
            <div
              key={member.id}
              className="relative rounded-2xl p-6 sm:p-8 bg-[#042F24] text-[#FAF8F3] border border-[#D4AF37]/40 overflow-hidden geometric-pattern shadow-lg"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      member.roleType === 'patron'
                        ? 'bg-[#D4AF37] text-[#042F24]'
                        : 'bg-[#0B634B] text-[#FAF8F3] border border-[#D4AF37]/40'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {member.role[lang]}
                  </span>
                  <span className="text-xs font-mono text-[#D4AF37]/80" dir="ltr">
                    {String(member.id).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3]">
                  {member.name[lang]}
                </h3>
                <p className="text-sm text-[#D7E2DC] mt-3 leading-relaxed">
                  {member.bio[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mission Members Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((member) => (
            <article
              key={member.id}
              className="bg-white rounded-2xl p-6 border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_12px_30px_rgba(4,47,36,0.05)] transition-all flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F2EE] text-[#064E3B] text-[11px] font-semibold">
                  <Users className="h-3 w-3" />
                  {member.role[lang]}
                </span>
                <span className="text-xs font-mono text-[#8A9890]" dir="ltr">
                  {String(member.id).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#042F24] leading-snug">
                {member.name[lang]}
              </h3>
              <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed flex-1">
                {member.bio[lang]}
              </p>
              {member.institution && (
                <div className="mt-4 pt-3 border-t border-[#EFECE3] flex items-center gap-1.5 text-xs text-[#61736B]">
                  <MapPin className="h-3.5 w-3.5 text-[#B89122] shrink-0" />
                  <span>{member.institution[lang]}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
