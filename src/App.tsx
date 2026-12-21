import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Feather,
  GraduationCap,
  Handshake,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BrandMark, DividerStar } from './components/BrandMark';
import { ResultsSection } from './components/ResultsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { HonoreesSection } from './components/HonoreesSection';
import { CertificateData, CertificateModal } from './components/CertificateModal';
import {
  CORE_OBJECTIVES,
  DONOR_GRATITUDE,
  Lang,
  PROGRAM_SCHEDULE,
  SITE_META,
  TOTAL_STUDENT_AWARDS,
} from './data/missionData';

const objectiveIcon = (icon: string) => {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-5 w-5" />;
    case 'book':
      return <BookOpen className="h-5 w-5" />;
    case 'calendar':
      return <CalendarDays className="h-5 w-5" />;
    case 'feather':
      return <Feather className="h-5 w-5" />;
    default:
      return <Handshake className="h-5 w-5" />;
  }
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [certificate, setCertificate] = useState<CertificateData | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopyPhone = async (raw: string) => {
    try {
      await navigator.clipboard.writeText(`+91${raw}`);
      setCopiedPhone(raw);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  return (
    <div
      id="top"
      className={`min-h-screen bg-[#FAF8F3] text-[#16231D] ${lang === 'gu' ? 'font-gu' : ''}`}
    >
      <Navbar lang={lang} setLang={setLang} />

      {/* HERO SANCTUARY */}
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
              'linear-gradient(100deg, rgba(4,47,36,0.95) 0%, rgba(4,47,36,0.82) 42%, rgba(4,47,36,0.38) 74%, rgba(4,47,36,0.22) 100%)',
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
              <span>{SITE_META.managedBy[lang]}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-[#FAF8F3] leading-[1.06] mt-6 tracking-tight">
              {SITE_META.title[lang]}
              <span className="block text-[#D4AF37] mt-1">{SITE_META.city[lang]}</span>
            </h1>

            <p className="text-sm sm:text-base tracking-[0.16em] uppercase text-[#DCE7E1] mt-5 font-medium">
              {SITE_META.tagline[lang]}
            </p>

            <p className="text-base sm:text-lg text-[#D5E1DB] mt-5 max-w-xl leading-relaxed">
              {SITE_META.eventSubtitle[lang]}
            </p>

            <div className="mt-7 inline-flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 rounded-2xl bg-[#042F24]/70 border border-[#D4AF37]/30 backdrop-blur-md text-xs sm:text-sm text-[#FAF8F3]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-[#D4AF37]" />
                <strong>{SITE_META.dateFormatted[lang]}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                {SITE_META.timeRange[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                {SITE_META.venue[lang]}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#results"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#042F24] text-sm font-bold hover:bg-[#E4C252] transition-all shadow-lg"
              >
                <Trophy className="h-4 w-4" />
                <span>{lang === 'en' ? 'Explore Winners' : 'વિજેતાઓની યાદી જુઓ'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#support"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-[#FAF8F3] border border-white/25 hover:bg-white/20 text-sm font-semibold transition-all backdrop-blur-sm"
              >
                <span>{lang === 'en' ? 'Join the Mission' : 'મિશન સાથે જોડાઓ'}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom subtle gold accent rule */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#064E3B] via-[#D4AF37] to-[#064E3B]" />
      </section>

      {/* KEY FIGURES STRIP */}
      <section className="bg-white border-b border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 md:divide-x divide-[#E4DFD3]">
            {[
              {
                value: `${TOTAL_STUDENT_AWARDS}`,
                label: lang === 'en' ? 'Student Awards' : 'વિદ્યાર્થી સન્માન',
              },
              {
                value: '37.36L',
                label: lang === 'en' ? 'Durood Recited (Top 4)' : 'દરૂદ શરીફ (ટોચના ૪)',
              },
              {
                value: '17',
                label: lang === 'en' ? 'Honored Educators' : 'સન્માનિત શિક્ષકો',
              },
              {
                value: '6',
                label: lang === 'en' ? 'Gujarat Towns' : 'ગુજરાતના શહેરો',
              },
              {
                value: '3',
                label: lang === 'en' ? 'Languages (EN/GU/UR)' : 'ભાષાઓ (EN/GU/UR)',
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

      {/* ABOUT & CORE AGENDA */}
      <section id="mission" className="py-20 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
                {lang === 'en' ? 'Who We Are' : 'અમારો પરિચય'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
                {lang === 'en'
                  ? 'Nurturing Faith, Heritage & Modern Knowledge'
                  : 'દીની અને દુન્યવી શિક્ષણનો સંગમ'}
              </h2>
              <p className="text-base text-[#3D4E46] mt-5 leading-relaxed">
                {SITE_META.introParagraph[lang]}
              </p>

              {/* Context Card: Connected Heritage Days */}
              <div className="mt-8 p-6 rounded-2xl bg-[#042F24] text-[#FAF8F3] border border-[#D4AF37]/30 geometric-pattern">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                  {lang === 'en' ? 'Significance of November' : 'નવેમ્બર મહિનાનું મહત્વ'}
                </p>
                <div className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#D4AF37] shrink-0 pt-0.5">
                      09 NOV
                    </span>
                    <div>
                      <p className="font-semibold text-[#FAF8F3]">
                        {lang === 'en' ? 'World Urdu Day' : 'વિશ્વ ઉર્દૂ દિવસ'}
                      </p>
                      <p className="text-xs text-[#C7D6CF] mt-0.5 leading-relaxed">
                        {lang === 'en'
                          ? 'Birth anniversary of Dr. Allama Muhammad Iqbal, inspiring the Fikr-e-Iqbal competition.'
                          : 'અલ્લામા મુહમ્મદ ઇકબાલની જન્મજયંતિ, ફિક્ર-એ-ઇકબાલ સ્પર્ધાની પ્રેરણા.'}
                      </p>
                    </div>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-[#D4AF37] shrink-0 pt-0.5">
                      11 NOV
                    </span>
                    <div>
                      <p className="font-semibold text-[#FAF8F3]">
                        {lang === 'en' ? 'National Education Day' : 'રાષ્ટ્રીય શિક્ષણ દિવસ'}
                      </p>
                      <p className="text-xs text-[#C7D6CF] mt-0.5 leading-relaxed">
                        {lang === 'en'
                          ? 'Commemorating Maulana Abul Kalam Azad, independent India’s first Minister of Education.'
                          : 'સ્વતંત્ર ભારતના પ્રથમ શિક્ષણમંત્રી મૌલાના અબુલ કલામ આઝાદની સ્મૃતિમાં.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="mb-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#064E3B]">
                  {lang === 'en'
                    ? 'Core Agenda & 5 Objectives'
                    : 'મુખ્ય કાર્યસૂચિ અને ૫ ધ્યેયો'}
                </p>
              </div>
              {CORE_OBJECTIVES.map((obj, idx) => (
                <motion.div
                  key={obj.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-white rounded-2xl p-6 border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_10px_28px_rgba(4,47,36,0.05)] transition-all flex gap-5"
                >
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div className="h-11 w-11 rounded-xl bg-[#E8F2EE] text-[#064E3B] flex items-center justify-center">
                      {objectiveIcon(obj.icon)}
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#B89122]">
                      0{obj.id}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#042F24]">
                      {obj.title[lang]}
                    </h3>
                    <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed">
                      {obj.description[lang]}
                    </p>
                    {obj.detail && (
                      <p className="text-xs text-[#064E3B] bg-[#F2F7F4] rounded-lg px-3 py-2 mt-3 inline-block font-medium">
                        {obj.detail[lang]}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM SCHEDULE */}
      <section id="schedule" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122] mb-2">
              {SITE_META.dateFormatted[lang]} • {SITE_META.venue[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24]">
              {lang === 'en' ? 'Program Schedule' : 'કાર્યક્રમનું સમયપત્રક'}
            </h2>
            <p className="text-sm text-[#4C5D55] mt-3">
              {lang === 'en'
                ? 'A focused two-and-a-half-hour gathering celebrating scholars, educators, and young achievers.'
                : 'સવારે ૧૦:૦૦ થી ૧૨:૩૦ સુધી યોજાયેલો વાર્ષિક ઇનામ વિતરણ અને સન્માન સમારોહ.'}
            </p>
          </div>

          <div className="space-y-4">
            {PROGRAM_SCHEDULE.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-5 sm:p-6 border transition-all flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 ${
                  item.highlight
                    ? 'bg-white border-[#D4AF37]/60 shadow-[0_8px_28px_rgba(184,145,34,0.08)]'
                    : 'bg-white border-[#E4DFD3]'
                }`}
              >
                <div className="sm:w-48 shrink-0">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tabular-nums ${
                      item.highlight
                        ? 'bg-[#064E3B] text-[#D4AF37]'
                        : 'bg-[#E8F2EE] text-[#064E3B]'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {item.time[lang]}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-[#042F24]">
                    {item.segment[lang]}
                  </h3>
                  <p className="text-sm text-[#4C5D55] mt-1 leading-relaxed">
                    {item.details[lang]}
                  </p>
                </div>
                <span className="hidden sm:inline-flex font-mono text-xs text-[#8A9890] font-semibold">
                  0{item.id}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl p-5 bg-[#FAF4E3] border border-[#DFC98A] flex items-start gap-3">
            <CalendarDays className="h-5 w-5 text-[#8B6A0F] shrink-0 mt-0.5" />
            <p className="text-sm text-[#57430B] leading-relaxed">
              <strong className="font-semibold">
                {lang === 'en' ? 'Special Note: ' : 'ખાસ નોંધ: '}
              </strong>
              {SITE_META.specialNote[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WINNERS ARCHIVE */}
      <ResultsSection lang={lang} onSelectCertificate={setCertificate} />

      {/* LEADERSHIP & TRUST MEMBERS */}
      <LeadershipSection lang={lang} />

      {/* FELICITATION CEREMONY (17 HONOREES) */}
      <HonoreesSection lang={lang} />

      {/* DONOR GRATITUDE & JOIN THE MISSION */}
      <section
        id="support"
        className="py-20 sm:py-24 bg-[#042F24] text-[#FAF8F3] relative overflow-hidden geometric-pattern"
      >
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F0D578] text-xs font-semibold uppercase tracking-[0.16em] mb-5">
            <Heart className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Gratitude & Partnership' : 'આભાર અને સહયોગ'}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F3] leading-tight max-w-3xl mx-auto">
            {DONOR_GRATITUDE.heading[lang]}
          </h2>

          <p className="text-sm sm:text-base text-[#D4E1DA] mt-6 leading-relaxed max-w-3xl mx-auto">
            {DONOR_GRATITUDE.body[lang]}
          </p>

          <p className="font-display italic text-2xl text-[#D4AF37] mt-5">
            {DONOR_GRATITUDE.closing}
          </p>

          <DividerStar className="my-10" />

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
            {lang === 'en' ? 'Come, Join Hands With This Mission' : 'આવો, આ મિશન સાથે જોડાઈએ'}
          </p>
          <p className="text-sm text-[#C7D6CF] mb-8">{SITE_META.closingNote[lang]}</p>

          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {SITE_META.phones.map((p) => (
              <div
                key={p.raw}
                className="rounded-2xl p-6 bg-white/5 border border-[#D4AF37]/30 backdrop-blur-sm flex flex-col items-center gap-4"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3] tracking-wide tabular-nums">
                  {p.display}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={`tel:+91${p.raw}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF37] text-[#042F24] text-xs font-bold hover:bg-[#E4C252] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Call' : 'કોલ કરો'}
                  </a>
                  <a
                    href={`https://wa.me/91${p.raw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B634B] text-[#FAF8F3] border border-white/15 text-xs font-semibold hover:bg-[#0E7A5D] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyPhone(p.raw)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 text-[#FAF8F3] text-xs font-medium hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label={`Copy ${p.display}`}
                  >
                    {copiedPhone === p.raw ? (
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#032119] text-[#B8CBC2] border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9" fill="#064E3B" accent="#D4AF37" />
            <div>
              <p className="font-display font-bold text-base text-[#FAF8F3]">
                {SITE_META.title[lang]}
              </p>
              <p className="text-xs text-[#9BB2A7]">{SITE_META.managedBy[lang]}</p>
            </div>
          </div>

          <p className="text-xs tracking-[0.14em] uppercase text-[#D4AF37] text-center">
            {SITE_META.tagline[lang]}
          </p>

          <p className="text-xs text-[#89A296]">
            © 2026 {SITE_META.foundation.en}, Anand
          </p>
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
