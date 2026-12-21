import React, { useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { DONOR_GRATITUDE, Lang, SITE_META } from '../data/missionData';

type Pathway = 'donate' | 'volunteer' | 'partner' | 'aid';

interface GetInvolvedSectionProps {
  lang: Lang;
}

export const GetInvolvedSection: React.FC<GetInvolvedSectionProps> = ({ lang }) => {
  const [pathway, setPathway] = useState<Pathway>('donate');
  const [name, setName] = useState('');
  const [town, setTown] = useState('Anand');
  const [message, setMessage] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const pathways: {
    key: Pathway;
    icon: React.ReactNode;
    en: string;
    gu: string;
    descEn: string;
    descGu: string;
  }[] = [
    {
      key: 'donate',
      icon: <HeartHandshake className="h-5 w-5" />,
      en: 'Sponsor & Donate',
      gu: 'આર્થિક સહયોગ / દાન',
      descEn: 'Fund student scholarships, educational kits, and year-round community initiatives.',
      descGu: 'વિદ્યાર્થી શિષ્યવૃત્તિ, શૈક્ષણિક કીટ અને વાર્ષિક કાર્યક્રમોમાં યોગદાન આપો.',
    },
    {
      key: 'volunteer',
      icon: <Users className="h-5 w-5" />,
      en: 'Volunteer With Us',
      gu: 'સ્વયંસેવક બનો',
      descEn: 'Contribute time, teaching skills, mentoring, or event coordination.',
      descGu: 'શિક્ષણ, માર્ગદર્શન અથવા આયોજન માટે તમારો સમય અને કૌશલ્ય આપો.',
    },
    {
      key: 'partner',
      icon: <Building2 className="h-5 w-5" />,
      en: 'Partner Institution',
      gu: 'સંસ્થા જોડાણ',
      descEn: 'Register your masjid, madrasa, school, or tuition center for joint programs.',
      descGu: 'સંયુક્ત શૈક્ષણિક પ્રવૃત્તિ માટે તમારી મસ્જિદ, શાળા કે ક્લાસીસ જોડો.',
    },
    {
      key: 'aid',
      icon: <GraduationCap className="h-5 w-5" />,
      en: 'Student Aid Inquiry',
      gu: 'વિદ્યાર્થી સહાય પૂછપરછ',
      descEn: 'Reach out on behalf of a deserving student needing guidance or academic help.',
      descGu: 'જરૂરિયાતમંદ વિદ્યાર્થી માટે માર્ગદર્શન કે શૈક્ષણિક સહાય માટે સંપર્ક કરો.',
    },
  ];

  const selectedLabel = pathways.find((p) => p.key === pathway)?.en ?? 'General Inquiry';

  const handleCopyPhone = async (raw: string) => {
    try {
      await navigator.clipboard.writeText(`+91${raw}`);
      setCopiedPhone(raw);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Assalamu Alaikum, I am reaching out to Banu Hashim Talimi Mission (Anand).`,
      `Interest: ${selectedLabel}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      town.trim() ? `City / Town: ${town.trim()}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/91${SITE_META.phones[0].raw}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="involve"
      className="py-20 sm:py-24 bg-[#042F24] text-[#FAF8F3] relative overflow-hidden geometric-pattern"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Ongoing Mission Action & Gratitude */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              {lang === 'en' ? 'Join the Ongoing Mission' : 'આ સતત મિશન સાથે જોડાઓ'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F3] leading-tight">
              {lang === 'en'
                ? 'Be Part of Lasting Educational Change'
                : 'શિક્ષણ અને સમાજ પ્રગતિમાં સહભાગી બનો'}
            </h2>
            <p className="text-sm sm:text-base text-[#C9DAD1] mt-4 leading-relaxed">
              {DONOR_GRATITUDE.body[lang]}
            </p>
            <p className="font-display italic text-xl text-[#D4AF37] mt-4">
              {DONOR_GRATITUDE.closing}
            </p>

            {/* 4 Ways to Contribute */}
            <div className="grid sm:grid-cols-2 gap-3.5 mt-8">
              {pathways.map((item) => {
                const active = pathway === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setPathway(item.key)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#D4AF37] text-[#042F24] border-[#D4AF37]'
                        : 'bg-white/5 text-[#FAF8F3] border-white/15 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={active ? 'text-[#042F24]' : 'text-[#D4AF37]'}>
                        {item.icon}
                      </span>
                      <span className="font-semibold text-sm">{item[lang]}</span>
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        active ? 'text-[#042F24]/85' : 'text-[#B9CBC2]'
                      }`}
                    >
                      {lang === 'en' ? item.descEn : item.descGu}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Working WhatsApp Intake Portal & Direct Contacts */}
          <div className="lg:col-span-6 space-y-5">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-2xl p-6 sm:p-8 bg-[#FAF8F3] text-[#16231D] shadow-2xl border border-[#D4AF37]/40"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B89122]">
                    {lang === 'en' ? 'Quick Connect' : 'ઝડપી સંપર્ક'}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#042F24]">
                    {lang === 'en'
                      ? `Connect: ${selectedLabel}`
                      : `સંપર્ક: ${pathways.find((p) => p.key === pathway)?.gu}`}
                  </h3>
                </div>
                <MessageCircle className="h-6 w-6 text-[#064E3B]" />
              </div>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4D44] mb-1.5">
                      {lang === 'en' ? 'Your Name' : 'તમારું નામ'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'Full name' : 'પૂરું નામ'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED8C8] text-sm focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4D44] mb-1.5">
                      {lang === 'en' ? 'City / Town' : 'શહેર / ગામ'}
                    </label>
                    <input
                      type="text"
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      placeholder="Anand, Bhalej, Godhra..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED8C8] text-sm focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3A4D44] mb-1.5">
                    {lang === 'en' ? 'How would you like to connect?' : 'તમે કેવી રીતે જોડાવા માંગો છો?'}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Share briefly about sponsorship, volunteering, student support, or institution partnership...'
                        : 'આર્થિક સહયોગ, સ્વયંસેવા, વિદ્યાર્થી સહાય કે સંસ્થા જોડાણ વિશે લખો...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED8C8] text-sm focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#064E3B] text-[#FAF8F3] text-sm font-bold hover:bg-[#0B634B] transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4 text-[#D4AF37]" />
                  <span>
                    {lang === 'en'
                      ? 'Send Inquiry on WhatsApp'
                      : 'WhatsApp પર સંદેશ મોકલો'}
                  </span>
                </button>
              </div>
            </form>

            {/* Direct Phone Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {SITE_META.phones.map((p) => (
                <div
                  key={p.raw}
                  className="rounded-2xl p-4 bg-white/6 border border-[#D4AF37]/30 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                      {lang === 'en' ? 'Direct Helpline' : 'સીધો સંપર્ક'}
                    </p>
                    <p className="font-display text-xl font-bold text-[#FAF8F3] tabular-nums">
                      {p.display}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`tel:+91${p.raw}`}
                      className="p-2 rounded-full bg-[#D4AF37] text-[#042F24] hover:bg-[#E4C252] transition-colors"
                      aria-label={`Call ${p.display}`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(p.raw)}
                      className="p-2 rounded-full bg-white/10 text-[#FAF8F3] hover:bg-white/20 transition-colors cursor-pointer"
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
        </div>
      </div>
    </section>
  );
};
