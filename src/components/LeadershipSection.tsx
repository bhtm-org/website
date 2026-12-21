import React, { useState } from 'react';
import { Building2, ChevronDown, ChevronUp, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Lang, LOCAL_ECOSYSTEM_NOTES, TEAM_MEMBERS } from '../data/missionData';

interface LeadershipSectionProps {
  lang: Lang;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ lang }) => {
  const [showDirectory, setShowDirectory] = useState(false);

  return (
    <section id="leadership" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {lang === 'en' ? 'Trust & Mission Team • 13 Entries' : 'ટ્રસ્ટ અને મિશન ટીમ • ૧૩ સભ્ય નોંધ'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {lang === 'en'
                ? 'Scholars, Educators & Trustees'
                : 'ઉલેમા, શિક્ષકો અને ટ્રસ્ટ સભ્યો'}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'Guided by respected Imams, educators, and community founders from Anand, Bhalej, and Tarapur working together to nurture the next generation.'
                : 'આણંદ, ભાલેજ અને તારાપુરના આદરણીય ઈમામ સાહેબો, શિક્ષકો અને સમાજસેવકોના સંયુક્ત માર્ગદર્શન હેઠળ કાર્યરત ટીમ.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowDirectory((v) => !v)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-full bg-white border border-[#DED8C8] text-xs font-semibold text-[#064E3B] hover:border-[#064E3B] transition-colors cursor-pointer"
          >
            <Building2 className="h-4 w-4 text-[#B89122]" />
            <span>
              {lang === 'en' ? 'Partner Mosques & Schools' : 'સંકળાયેલી મસ્જિદો અને શાળાઓ'}
            </span>
            {showDirectory ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Highlighted Leadership Row (Patron & Convener) */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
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
                  <span className="text-xs font-mono text-[#D4AF37]/80">0{member.id}</span>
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

        {/* Core Team Grid */}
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

        {/* Collapsible Verified Public Directory Context */}
        {showDirectory && (
          <div className="mt-10 bg-white rounded-2xl border border-[#DED8C8] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#042F24]">
                  {lang === 'en'
                    ? 'Verified Local Institutions Directory'
                    : 'સ્થાનિક મસ્જિદો અને શૈક્ષણિક સંસ્થાઓ'}
                </h3>
                <p className="text-xs text-[#4C5D55] mt-1">
                  {lang === 'en'
                    ? 'Public location context collected for partner mosques, schools, and coaching centers in Anand District.'
                    : 'આણંદ જિલ્લાની સંકળાયેલી મસ્જિદો, શાળાઓ અને ટ્યુશન ક્લાસીસની જાહેર સરનામા માહિતી.'}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LOCAL_ECOSYSTEM_NOTES.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E8E3D7]"
                >
                  <p className="font-semibold text-sm text-[#042F24]">{item.name}</p>
                  <p className="text-xs text-[#4C5D55] mt-1">{item.area}</p>
                  <p className="text-[11px] text-[#064E3B] mt-1.5 font-medium">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
