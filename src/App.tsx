import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Feather,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Target,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BrandMark } from './components/BrandMark';
import { ResultsSection } from './components/ResultsSection';
import { PeopleSection } from './components/PeopleSection';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { CertificateData, CertificateModal } from './components/CertificateModal';
import {
  CORE_OBJECTIVES,
  Lang,
  PROGRAM_SCHEDULE,
  SITE_META,
  TOTAL_STUDENT_AWARDS,
} from './data/missionData';

const objectiveIcon = (icon: string) => {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-6 w-6" />;
    case 'book':
      return <BookOpen className="h-6 w-6" />;
    case 'calendar':
      return <CalendarDays className="h-6 w-6" />;
    case 'feather':
      return <Feather className="h-6 w-6" />;
    default:
      return <Handshake className="h-6 w-6" />;
  }
};

const programMeta: Record<number, { tagEn: string; tagGu: string; href: string; ctaEn: string; ctaGu: string }> = {
  1: {
    tagEn: 'Year-Round Aid',
    tagGu: 'વાર્ષિક સહાય',
    href: '#involve',
    ctaEn: 'Sponsor or Request Aid',
    ctaGu: 'સહાય માટે સંપર્ક',
  },
  2: {
    tagEn: 'Flagship Olympiad',
    tagGu: 'મુખ્ય સ્પર્ધા',
    href: '#impact',
    ctaEn: 'View 2026 Merit List',
    ctaGu: '૨૦૨૬ ગુણયાદી જુઓ',
  },
  3: {
    tagEn: 'Annual Observances',
    tagGu: 'વાર્ષિક જાગૃતિ',
    href: '#milestones',
    ctaEn: 'See Our Calendar',
    ctaGu: 'અમારા સીમાચિહ્નો',
  },
  4: {
    tagEn: 'Heritage Initiative',
    tagGu: 'ભાષા સંરક્ષણ',
    href: '#impact',
    ctaEn: 'Explore Fikr-e-Iqbal',
    ctaGu: 'ફિક્ર-એ-ઇકબાલ જુઓ',
  },
  5: {
    tagEn: 'Community Grants',
    tagGu: 'સંસ્થા સહયોગ',
    href: '#people',
    ctaEn: 'Meet Partner Network',
    ctaGu: 'સંકળાયેલી સંસ્થાઓ',
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [certificate, setCertificate] = useState<CertificateData | null>(null);
  const [showAgenda, setShowAgenda] = useState(false);

  const journeyMilestones = [
    {
      step: '01',
      title: lang === 'en' ? 'Grassroots Beginning in Anand' : 'આણંદમાં પાયાની શરૂઆત',
      desc:
        lang === 'en'
          ? 'The first student competitions of Banu Hashim began at Aafiyat Tuition Classes in Anand, uniting local educators around nurturing faith and academic confidence.'
          : 'બનુ હાશિમની પ્રથમ સ્પર્ધાઓ આણંદના આફિયત ટ્યુશન ક્લાસીસથી શરૂ થઈ, જેનાથી શિક્ષકો અને વિદ્યાર્થીઓ એક મંચ પર જોડાયા.',
      tag: lang === 'en' ? 'Origin' : 'શરૂઆત',
    },
    {
      step: '02',
      title: lang === 'en' ? 'Masjid & School Expansion' : 'મસ્જિદો અને શાળાઓ સુધી વિસ્તાર',
      desc:
        lang === 'en'
          ? 'Expanded into ongoing Seerat, Durood Sharif (37.36L+ top-4 total), and educational programs partnering with Masjids and schools across Anand, Bhalej, and Tarapur.'
          : 'આણંદ, ભાલેજ અને તારાપુરની મસ્જિદો અને શાળાઓ સાથે સીરત, દરૂદ શરીફ (૩૭.૩૬ લાખ+) અને શૈક્ષણિક કાર્યક્રમોનો વિસ્તાર.',
      tag: lang === 'en' ? 'Growing Network' : 'વિસ્તરતું નેટવર્ક',
    },
    {
      step: '03',
      title: lang === 'en' ? 'Regional Multilingual Reach' : 'બહુભાષી પ્રાદેશિક પહોંચ',
      desc:
        lang === 'en'
          ? "Brought together students across English, Gujarati, and Urdu mediums through 'Aapno Itihas, Aapno Varso' and 'Fikr-e-Iqbal', connecting Anand, Godhra, Bhalej, Sarsa, and Borsad."
          : 'અંગ્રેજી, ગુજરાતી અને ઉર્દૂ માધ્યમ દ્વારા આણંદ, ગોધરા, ભાલેજ, સારસા અને બોરસદના વિદ્યાર્થીઓને જોડ્યા.',
      tag: lang === 'en' ? '6 Towns Connected' : '૬ શહેરો જોડાયા',
    },
    {
      step: '04',
      title: lang === 'en' ? 'Annual Gathering & Recognition' : 'વાર્ષિક સન્માન અને સમીક્ષા',
      desc:
        lang === 'en'
          ? 'Each cycle culminates in an annual community gathering honoring students, Apas, Madams, and scholars. The 2026 gathering took place at Masjid-e-Ayyub, Anand.'
          : 'દર વર્ષે વિદ્યાર્થીઓ, આપાઓ, મેડમ અને ઉલેમાના સન્માન સાથે વાર્ષિક સમારોહ યોજાય છે. ૨૦૨૬નું સંમેલન મસ્જિદે ઐયુબ, આણંદ ખાતે યોજાયું હતું.',
      tag: lang === 'en' ? 'Annual Cycle' : 'વાર્ષિક ચક્ર',
      hasAgenda: true,
    },
  ];

  return (
    <div
      id="top"
      className={`min-h-screen bg-[#FAF8F3] text-[#16231D] ${lang === 'gu' ? 'font-gu' : ''}`}
    >
      <Navbar lang={lang} setLang={setLang} />

      {/* HERO: ONGOING WORKING MISSION */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#042F24]">
        <img
          src="/hero-sanctuary.jpg"
          alt="Serene Indo-Islamic courtyard inspired by Gujarat heritage"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(4,47,36,0.95) 0%, rgba(4,47,36,0.84) 44%, rgba(4,47,36,0.40) 76%, rgba(4,47,36,0.22) 100%)',
          }}
        />
        <div className="absolute inset-0 geometric-pattern opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#F0D578] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'Active Educational & Welfare Mission • Anand, Gujarat'
                  : 'સક્રિય શૈક્ષણિક અને સામાજિક મિશન • આણંદ, ગુજરાત'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-[#FAF8F3] leading-[1.06] mt-6 tracking-tight">
              {lang === 'en' ? (
                <>
                  Building Knowledge, Faith &
                  <span className="block text-[#D4AF37] mt-1">Community Progress</span>
                </>
              ) : (
                <>
                  શિક્ષણ, જાગૃતિ અને
                  <span className="block text-[#D4AF37] mt-1">સમાજની સતત પ્રગતિ</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#D5E1DB] mt-6 max-w-xl leading-relaxed">
              {lang === 'en'
                ? 'Banu Hashim Talimi Mission is an ongoing educational initiative managed by Banu Hashim Welfare Foundation. We work year-round to support needy students, preserve Urdu heritage, honor Islamic history, and strengthen local institutions.'
                : 'બનુ હાશિમ તાલીમી મિશન એ બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત એક સતત શૈક્ષણિક અને સામાજિક પહેલ છે, જે જરૂરિયાતમંદ વિદ્યાર્થીઓને સહાય, ઉર્દૂ ભાષાનું સંરક્ષણ અને દીની-દુન્યવી શિક્ષણ માટે બારેમાસ કાર્યરત છે.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#042F24] text-sm font-bold hover:bg-[#E4C252] transition-all shadow-lg"
              >
                <span>{lang === 'en' ? 'Explore Our Programs' : 'અમારા પ્રોગ્રામ્સ જુઓ'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#involve"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-[#FAF8F3] border border-white/25 hover:bg-white/20 text-sm font-semibold transition-all backdrop-blur-sm"
              >
                <HeartHandshake className="h-4 w-4 text-[#D4AF37]" />
                <span>{lang === 'en' ? 'Support or Volunteer' : 'સહયોગ કે સ્વયંસેવા કરો'}</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#064E3B] via-[#D4AF37] to-[#064E3B]" />
      </section>

      {/* ONGOING IMPACT METRICS STRIP */}
      <section className="bg-white border-b border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 md:divide-x divide-[#E4DFD3]">
            {[
              {
                value: '5',
                label: lang === 'en' ? 'Active Mission Pillars' : 'સક્રિય મુખ્ય ધ્યેયો',
              },
              {
                value: `${TOTAL_STUDENT_AWARDS}`,
                label: lang === 'en' ? 'Students Recognized' : 'સન્માનિત વિદ્યાર્થીઓ',
              },
              {
                value: '37.36L+',
                label: lang === 'en' ? 'Durood Sharif Recited' : 'દરૂદ શરીફ સંખ્યા',
              },
              {
                value: '30+',
                label: lang === 'en' ? 'Trustees & Honored Teachers' : 'ટ્રસ્ટી અને શિક્ષકો',
              },
              {
                value: '6',
                label: lang === 'en' ? 'Towns Connected' : 'જોડાયેલા શહેરો',
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center px-3">
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#064E3B] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-[#4C5D55] mt-1 tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT: WHO WE ARE, VISION & PURPOSE */}
      <section id="about" className="py-20 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
                {lang === 'en' ? 'About the Foundation' : 'ફાઉન્ડેશન પરિચય'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
                {lang === 'en'
                  ? 'A Living Commitment to Faith & Modern Education'
                  : 'દીની અને દુન્યવી શિક્ષણ માટે સતત સંકલ્પ'}
              </h2>
              <p className="text-base text-[#3D4E46] mt-5 leading-relaxed">
                {SITE_META.introParagraph[lang]}
              </p>
              <p className="text-sm text-[#4C5D55] mt-4 leading-relaxed">
                {lang === 'en'
                  ? 'Operating from Anand, Gujarat under the umbrella of Banu Hashim Welfare Foundation, our mission collaborates with neighborhood masjids, schools, tuition centers, and generous community donors to turn learning into a year-round movement.'
                  : 'આણંદ, ગુજરાત ખાતેથી બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશનના નેજા હેઠળ કાર્યરત અમારું મિશન સ્થાનિક મસ્જિદો, શાળાઓ, ટ્યુશન ક્લાસીસ અને ઉદાર દાતાઓ સાથે મળીને શિક્ષણને બારેમાસની ચળવળ બનાવી રહ્યું છે.'}
              </p>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-[#E4DFD3] shadow-[0_8px_28px_rgba(4,47,36,0.04)]">
                <div className="h-11 w-11 rounded-xl bg-[#E8F2EE] text-[#064E3B] flex items-center justify-center mb-4">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#042F24]">
                  {lang === 'en' ? 'Our Mission' : 'અમારું મિશન'}
                </h3>
                <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed">
                  {lang === 'en'
                    ? 'Unlock latent student potential through scholarships, academic mentorship, constructive competitions, and accessible community education.'
                    : 'શિષ્યવૃત્તિ, માર્ગદર્શન, રચનાત્મક સ્પર્ધાઓ અને શૈક્ષણિક સહાય દ્વારા વિદ્યાર્થીઓની સુષુપ્ત શક્તિઓને બહાર લાવવી.'}
                </p>
              </div>

              <div className="bg-[#042F24] text-[#FAF8F3] rounded-2xl p-6 border border-[#D4AF37]/35 geometric-pattern">
                <div className="h-11 w-11 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mb-4">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#FAF8F3]">
                  {lang === 'en' ? 'Our Vision' : 'અમારું વિઝન'}
                </h3>
                <p className="text-sm text-[#C9DAD1] mt-2 leading-relaxed">
                  {lang === 'en'
                    ? 'A confident new generation grounded in Islamic values, proud of Urdu and historical heritage, and thriving in contemporary education.'
                    : 'ઇસ્લામિક મૂલ્યો, ઉર્દૂ ભાષા અને ઐતિહાસિક વારસાની સમજ સાથે આધુનિક શિક્ષણમાં આગળ વધતી આત્મવિશ્વાસપૂર્ણ નવી પેઢી.'}
                </p>
              </div>

              <div className="sm:col-span-2 bg-[#F6EFE0] rounded-2xl p-5 border border-[#E5D3A0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Landmark className="h-5 w-5 text-[#8B6A0F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#4A3806]">
                      {lang === 'en'
                        ? 'Serving Across Three Languages & Multiple Towns'
                        : 'ત્રણ ભાષાઓ અને અનેક શહેરોમાં કાર્યરત'}
                    </p>
                    <p className="text-xs text-[#6B5413] mt-0.5">
                      {lang === 'en'
                        ? 'English, Gujarati, and Urdu medium outreach across Anand, Bhalej, Tarapur, Sarsa, Borsad, and Godhra.'
                        : 'આણંદ, ભાલેજ, તારાપુર, સારસા, બોરસદ અને ગોધરામાં અંગ્રેજી, ગુજરાતી અને ઉર્દૂ માધ્યમ સુધી પહોંચ.'}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white text-[#7A5B09] text-xs font-bold shrink-0 self-start sm:self-center">
                  {lang === 'en' ? 'Ongoing' : 'સતત કાર્યરત'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE PROGRAMS & ONGOING PILLARS */}
      <section id="programs" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {lang === 'en' ? 'What We Do Year-Round' : 'અમારા બારેમાસના કાર્યો'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {lang === 'en'
                ? 'Five Active Mission Programs'
                : 'મિશનના પાંચ સક્રિય કાર્યક્રમો'}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'Every initiative is designed for sustained community impact, not just a single day on the calendar.'
                : 'દરેક પહેલ માત્ર એક દિવસના કાર્યક્રમ પૂરતી નહીં, પરંતુ સમાજના દીર્ઘકાલીન વિકાસ માટે કાર્યરત છે.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_OBJECTIVES.map((obj, idx) => {
              const meta = programMeta[obj.id];
              return (
                <motion.article
                  key={obj.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`bg-white rounded-2xl p-6 sm:p-7 border border-[#E4DFD3] hover:border-[#064E3B]/45 hover:shadow-[0_14px_34px_rgba(4,47,36,0.06)] transition-all flex flex-col ${
                    obj.id === 1 ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-white to-[#F2F7F4]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="h-12 w-12 rounded-xl bg-[#064E3B] text-[#D4AF37] flex items-center justify-center">
                      {objectiveIcon(obj.icon)}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F6EFE0] text-[#7A5B09] border border-[#D4AF37]/40 text-[11px] font-semibold">
                      {lang === 'en' ? meta.tagEn : meta.tagGu}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#042F24] leading-snug">
                    {obj.title[lang]}
                  </h3>
                  <p className="text-sm text-[#4C5D55] mt-2.5 leading-relaxed flex-1">
                    {obj.description[lang]}
                  </p>
                  {obj.detail && (
                    <p className="text-xs text-[#064E3B] bg-[#E8F2EE]/75 rounded-xl px-3.5 py-2.5 mt-4 font-medium leading-relaxed">
                      {obj.detail[lang]}
                    </p>
                  )}

                  <a
                    href={meta.href}
                    className="mt-6 pt-4 border-t border-[#EFECE3] inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] hover:text-[#B89122] transition-colors"
                  >
                    <span>{lang === 'en' ? meta.ctaEn : meta.ctaGu}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROVEN WORK IN ACTION: INTERACTIVE ACHIEVEMENTS ARCHIVE */}
      <ResultsSection lang={lang} onSelectCertificate={setCertificate} />

      {/* UNIFIED PEOPLE, GOVERNANCE, ECOSYSTEM & CONTRIBUTORS */}
      <PeopleSection lang={lang} />

      {/* JOURNEY, MILESTONES & EXPANDABLE ANNUAL GATHERING RECORD */}
      <section id="milestones" className="py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {lang === 'en' ? 'Ongoing Journey & Activity Log' : 'મિશનની સફર અને પ્રવૃત્તિઓ'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24]">
              {lang === 'en' ? 'How the Mission Keeps Growing' : 'અમારી સતત પ્રગતિની સફર'}
            </h2>
            <p className="text-sm text-[#4C5D55] mt-3">
              {lang === 'en'
                ? 'From a single tuition classroom to a multi-city community initiative recognizing students and educators every cycle.'
                : 'એક ટ્યુશન ક્લાસથી શરૂ થઈને અનેક શહેરોમાં ફેલાયેલી સતત શૈક્ષણિક પહેલ.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {journeyMilestones.map((m) => (
              <div
                key={m.step}
                className="bg-white rounded-2xl p-6 border border-[#E4DFD3] flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#E8F2EE] text-[#064E3B] text-[11px] font-bold uppercase tracking-wider">
                    {m.tag}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#B89122]">{m.step}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#042F24]">{m.title}</h3>
                <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed flex-1">{m.desc}</p>

                {m.hasAgenda && (
                  <button
                    type="button"
                    onClick={() => setShowAgenda((v) => !v)}
                    className="mt-5 pt-4 border-t border-[#EFECE3] inline-flex items-center justify-between text-xs font-bold text-[#064E3B] hover:text-[#B89122] transition-colors cursor-pointer"
                  >
                    <span>
                      {showAgenda
                        ? lang === 'en'
                          ? 'Hide 2026 Gathering Summary'
                          : '૨૦૨૬ સમારોહ વિગત છુપાવો'
                        : lang === 'en'
                        ? 'View 2026 Annual Gathering Record'
                        : '૨૦૨૬ વાર્ષિક સમારોહ વિગત જુઓ'}
                    </span>
                    {showAgenda ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Optional expandable archive of the 2026 gathering (kept secondary!) */}
          {showAgenda && (
            <div className="mt-8 bg-white rounded-2xl border border-[#DED8C8] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#EFECE3]">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#042F24]">
                    {lang === 'en'
                      ? 'Annual Gathering Record: 2026 Edition'
                      : 'વાર્ષિક સમારોહ રેકોર્ડ: ૨૦૨૬ સત્ર'}
                  </h3>
                  <p className="text-xs text-[#4C5D55] mt-1 inline-flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-[#B89122]" />
                      {SITE_META.dateFormatted[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#B89122]" />
                      {SITE_META.venue[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#B89122]" />
                      {SITE_META.timeRange[lang]}
                    </span>
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#EFECE3]">
                {PROGRAM_SCHEDULE.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                  >
                    <span className="sm:w-40 text-xs font-bold text-[#064E3B] tabular-nums shrink-0">
                      {item.time[lang]}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#042F24]">
                        {item.segment[lang]}
                      </p>
                      <p className="text-xs text-[#4C5D55] mt-0.5">{item.details[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* GET INVOLVED: ACTIVE INTAKE PORTAL */}
      <GetInvolvedSection lang={lang} />

      {/* INSTITUTIONAL 4-COLUMN FOOTER */}
      <footer className="bg-[#032119] text-[#B8CBC2] border-t border-white/10 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <BrandMark className="h-10 w-10" fill="#064E3B" accent="#D4AF37" />
                <div>
                  <p className="font-display font-bold text-lg text-[#FAF8F3] leading-tight">
                    {SITE_META.title[lang]}
                  </p>
                  <p className="text-[11px] text-[#D4AF37] uppercase tracking-wider">
                    {SITE_META.city[lang]}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#9BB2A7] leading-relaxed">
                {SITE_META.managedBy[lang]}.{' '}
                {lang === 'en'
                  ? 'Working continuously for educational upliftment, Urdu heritage, and community welfare.'
                  : 'શિક્ષણ, ઉર્દૂ ભાષાના સંરક્ષણ અને સમાજ કલ્યાણ માટે સતત કાર્યરત.'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {lang === 'en' ? 'Active Programs' : 'સક્રિય કાર્યક્રમો'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#programs" className="hover:text-white transition-colors">{lang === 'en' ? 'Student Scholarships & Aid' : 'વિદ્યાર્થી શિષ્યવૃત્તિ'}</a></li>
                <li><a href="#impact" className="hover:text-white transition-colors">{lang === 'en' ? 'Seerat & Islamic History' : 'સીરત અને ઇતિહાસ સ્પર્ધા'}</a></li>
                <li><a href="#impact" className="hover:text-white transition-colors">{lang === 'en' ? 'Fikr-e-Iqbal & Urdu Heritage' : 'ફિક્ર-એ-ઇકબાલ અને ઉર્દૂ'}</a></li>
                <li><a href="#people" className="hover:text-white transition-colors">{lang === 'en' ? 'Partner Institutions' : 'સંકળાયેલી સંસ્થાઓ'}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {lang === 'en' ? 'Foundation' : 'ફાઉન્ડેશન'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">{lang === 'en' ? 'Vision & Mission' : 'વિઝન અને મિશન'}</a></li>
                <li><a href="#people" className="hover:text-white transition-colors">{lang === 'en' ? 'Leadership & Trustees' : 'ટ્રસ્ટ સભ્યો'}</a></li>
                <li><a href="#milestones" className="hover:text-white transition-colors">{lang === 'en' ? 'Journey & Milestones' : 'અમારી સફર'}</a></li>
                <li><a href="#involve" className="hover:text-white transition-colors">{lang === 'en' ? 'Donate & Volunteer' : 'સહયોગ અને સ્વયંસેવા'}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {lang === 'en' ? 'Contact Desk' : 'સંપર્ક ડેસ્ક'}
              </h4>
              <div className="space-y-3 text-sm">
                {SITE_META.phones.map((p) => (
                  <div key={p.raw} className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <a href={`tel:+91${p.raw}`} className="hover:text-white transition-colors tabular-nums">
                      {p.display}
                    </a>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <a
                    href={`https://wa.me/91${SITE_META.phones[0].raw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Support
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Anand, Gujarat, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#89A296]">
            <p>© 2026 {SITE_META.foundation.en}, Anand, Gujarat</p>
            <p className="uppercase tracking-[0.14em] text-[#D4AF37]">{SITE_META.tagline[lang]}</p>
          </div>
        </div>
      </footer>

      <CertificateModal
        data={certificate}
        lang={lang}
        onClose={() => setCertificate(null)}
      />
    </div>
  );
}
