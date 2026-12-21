import React, { useState } from 'react';
import {
  Award,
  Building2,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ANNOUNCEMENT_SCRIPT,
  HONOREES_APAS,
  HONOREES_SCHOLARS,
  Lang,
  LOCAL_ECOSYSTEM_NOTES,
  TEAM_MEMBERS,
} from '../data/missionData';

type PeopleTab = 'team' | 'network' | 'honorees';

interface PeopleSectionProps {
  lang: Lang;
}

export const PeopleSection: React.FC<PeopleSectionProps> = ({ lang }) => {
  const [tab, setTab] = useState<PeopleTab>('team');
  const [showScript, setShowScript] = useState(false);

  const tabs: { key: PeopleTab; en: string; gu: string; count: number }[] = [
    { key: 'team', en: 'Leadership & Trustees', gu: 'ટ્રસ્ટ અને મિશન ટીમ', count: 13 },
    { key: 'network', en: 'Partner Mosques & Schools', gu: 'સંકળાયેલી સંસ્થાઓ', count: LOCAL_ECOSYSTEM_NOTES.length },
    { key: 'honorees', en: 'Recognized Educators', gu: 'સન્માનિત શિક્ષકો', count: 17 },
  ];

  return (
    <section id="people" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {lang === 'en' ? 'Governance & Community Network' : 'સંચાલન અને સમાજ નેટવર્ક'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {lang === 'en'
                ? 'The People Driving This Mission Forward'
                : 'મિશનને આગળ ધપાવતા ઉલેમા અને શિક્ષકો'}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'An ongoing collaboration of Imams, school teachers, coaching mentors, and foundation trustees uniting Anand, Bhalej, Tarapur, Sarsa, Borsad, and Godhra.'
                : 'આણંદ, ભાલેજ, તારાપુર, સારસા, બોરસદ અને ગોધરાના ઈમામ સાહેબો, શિક્ષકો અને ટ્રસ્ટ સભ્યોનો સક્રિય સહયોગ.'}
            </p>
          </div>
        </div>

        {/* Institutional Hub Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#DED8C8] mb-8">
          {tabs.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#064E3B] text-[#FAF8F3] border-[#064E3B] shadow-sm'
                    : 'bg-white text-[#31423A] border-[#DED8C8] hover:border-[#064E3B]/50'
                }`}
              >
                <span>{item[lang]}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                    active ? 'bg-[#D4AF37] text-[#042F24]' : 'bg-[#F2EEE4] text-[#4C5D55]'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Leadership & Trustees */}
        {tab === 'team' && (
          <div>
            <div className="grid md:grid-cols-2 gap-6 mb-7">
              {TEAM_MEMBERS.slice(0, 2).map((member) => (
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
                      <span className="text-xs font-mono text-[#D4AF37]/80">
                        0{member.id}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3]">
                      {member.name[lang]}
                    </h3>
                    <p className="text-sm text-[#D7E2DC] mt-3 leading-relaxed">
                      {member.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TEAM_MEMBERS.slice(2).map((member) => (
                <article
                  key={member.id}
                  className="bg-white rounded-2xl p-6 border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_12px_30px_rgba(4,47,36,0.06)] transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F2EE] text-[#064E3B] text-[11px] font-semibold">
                      <Users className="h-3 w-3" />
                      {member.role[lang]}
                    </span>
                    <span className="text-xs font-mono text-[#8A9890]">
                      {String(member.id).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#042F24] leading-snug">
                    {member.name[lang]}
                  </h3>
                  <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed flex-1">
                    {member.description[lang]}
                  </p>
                  {member.verifiedContext && (
                    <div className="mt-4 pt-3 border-t border-[#EFECE3] flex items-start gap-1.5 text-xs text-[#61736B]">
                      <MapPin className="h-3.5 w-3.5 text-[#B89122] shrink-0 mt-0.5" />
                      <span>{member.verifiedContext[lang]}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Partner Mosques & Schools */}
        {tab === 'network' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOCAL_ECOSYSTEM_NOTES.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl p-6 border border-[#E4DFD3] hover:border-[#064E3B]/40 transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-[#E8F2EE] text-[#064E3B] flex items-center justify-center mb-4">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#042F24]">{item.name}</h3>
                <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed flex items-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#B89122] shrink-0 mt-1" />
                  <span>{item.area}</span>
                </p>
                <p className="text-xs font-medium text-[#064E3B] bg-[#F2F7F4] rounded-lg px-3 py-2 mt-4">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Recognized Contributors & Educators */}
        {tab === 'honorees' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm text-[#4C5D55] max-w-xl">
                {lang === 'en'
                  ? 'Dedicated Apas, Madams, Maulana Sahabs, and Hafiz Sahabs recognized for their tireless guidance, teaching, and service to the mission.'
                  : 'મિશનના શૈક્ષણિક અને સામાજિક કાર્યોમાં નિઃસ્વાર્થ યોગદાન આપનાર ૧૭ આદરણીય આપાઓ, મેડમ, મૌલાના અને હાફિઝ સાહેબો.'}
              </p>
              <button
                type="button"
                onClick={() => setShowScript((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6EFE0] border border-[#D4AF37]/50 text-xs font-semibold text-[#7A5B09] hover:bg-[#EFE2C5] transition-colors cursor-pointer"
              >
                <Quote className="h-3.5 w-3.5" />
                {showScript
                  ? lang === 'en'
                    ? 'Hide Tribute Note'
                    : 'આભાર નોંધ છુપાવો'
                  : lang === 'en'
                  ? 'Read Tribute Message'
                  : 'આભાર સંદેશ વાંચો'}
              </button>
            </div>

            {showScript && (
              <div className="mb-8 rounded-2xl p-6 bg-white border-l-4 border-[#B89122] shadow-sm">
                <p className="text-sm sm:text-base text-[#1E3028] leading-relaxed italic">
                  {ANNOUNCEMENT_SCRIPT[lang]}
                </p>
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-7">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#EFECE3]">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-full bg-[#F6EFE0] flex items-center justify-center text-[#B89122]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#042F24]">
                      {lang === 'en' ? 'Respected Apas & Madams' : 'આદરણીય આપાઓ અને મેડમ'}
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F6EFE0] text-[#7A5B09] text-xs font-bold">
                    8
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {HONOREES_APAS.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF8F3] border border-[#EFECE3]"
                    >
                      <span className="h-7 w-7 rounded-full bg-[#064E3B] text-[#D4AF37] text-xs font-bold flex items-center justify-center shrink-0">
                        {h.id}
                      </span>
                      <span className="text-sm font-semibold text-[#042F24]">{h.name[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-7">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#EFECE3]">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-full bg-[#E8F2EE] flex items-center justify-center text-[#064E3B]">
                      <Award className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#042F24]">
                      {lang === 'en'
                        ? 'Maulana & Hafiz Sahabs'
                        : 'મૌલાના અને હાફિઝ સાહેબો'}
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F2EE] text-[#064E3B] text-xs font-bold">
                    9
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {HONOREES_SCHOLARS.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF8F3] border border-[#EFECE3]"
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
        )}
      </div>
    </section>
  );
};
