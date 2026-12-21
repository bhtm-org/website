import React, { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, Lang } from '../data/evergreenData';

interface JoinSectionProps {
  lang: Lang;
}

const ROLES = [
  { id: 'Student', en: 'Student', gu: 'વિદ્યાર્થી' },
  { id: 'Parent or Family', en: 'Parent', gu: 'વાલી' },
  { id: 'Educator or Teacher', en: 'Educator', gu: 'શિક્ષક' },
  { id: 'Religious Scholar', en: 'Scholar', gu: 'વિદ્વાન' },
  { id: 'Volunteer', en: 'Volunteer', gu: 'સ્વયંસેવક' },
  { id: 'Institution', en: 'Institution', gu: 'સંસ્થા' },
  { id: 'Well-Wisher', en: 'Well-Wisher', gu: 'શુભેચ્છક' },
];

export const JoinSection: React.FC<JoinSectionProps> = ({ lang }) => {
  const [role, setRole] = useState(ROLES[0].id);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Anand');
  const [note, setNote] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (raw: string) => {
    try {
      await navigator.clipboard.writeText(`+91${raw}`);
      setCopiedPhone(raw);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      'Assalamu Alaikum, I would like to connect with Banu Hashim Talimi Mission (Anand).',
      `Connecting as: ${role}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      city.trim() ? `City / Town: ${city.trim()}` : '',
      note.trim() ? `Message: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/91${BRAND.phones[0].raw}?text=${encodeURIComponent(body)}`,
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
          {/* Left copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              {lang === 'en' ? 'Join Our Purpose' : 'અમારા ઉદ્દેશ્ય સાથે જોડાઓ'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F3] leading-tight">
              {lang === 'en'
                ? 'Be a Part of a More Educated and Aware Society.'
                : 'વધુ શિક્ષિત અને જાગૃત સમાજના નિર્માણમાં જોડાઓ.'}
            </h2>
            <p className="text-base text-[#D7E2DC] mt-5 leading-relaxed">
              {lang === 'en'
                ? 'Positive change begins when people come together with a shared purpose.'
                : 'સકારાત્મક પરિવર્તનની શરૂઆત ત્યારે થાય છે જ્યારે લોકો એક સામાન્ય ઉદ્દેશ્ય સાથે જોડાય છે.'}
            </p>
            <p className="text-sm sm:text-base text-[#C4D5CC] mt-4 leading-relaxed">
              {lang === 'en'
                ? 'Whether you are a student, parent, educator, religious scholar, volunteer, institution or well-wisher, your knowledge, experience and contribution can support the larger vision of educational and community progress.'
                : 'તમે વિદ્યાર્થી, માતાપિતા, શિક્ષક, ધાર્મિક વિદ્વાન, સ્વયંસેવક, સંસ્થા કે શુભેચ્છક હોવ, તમારું જ્ઞાન, અનુભવ અને યોગદાન શૈક્ષણિક અને સામાજિક પ્રગતિના વિઝનને મજબૂત બનાવી શકે છે.'}
            </p>
            <p className="text-sm text-[#E5D399] mt-4 font-medium">
              {lang === 'en'
                ? 'Let us encourage learning, support deserving students, preserve our heritage and work towards a stronger future.'
                : 'આવો, આપણે શિક્ષણને પ્રોત્સાહન આપીએ, જરૂરિયાતમંદ વિદ્યાર્થીઓને સહયોગ આપીએ, આપણા વારસાનું જતન કરીએ અને મજબૂત ભવિષ્ય તરફ આગળ વધીએ.'}
            </p>

            {/* Official Contact Desk */}
            <div id="contact" className="mt-10 pt-8 border-t border-white/15">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
                {lang === 'en'
                  ? 'Connect With Banu Hashim Talimi Mission'
                  : 'બનુ હાશિમ તાલીમી મિશન સાથે સંપર્ક કરો'}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {BRAND.phones.map((p) => (
                  <div
                    key={p.raw}
                    className="rounded-2xl p-4 bg-white/6 border border-[#D4AF37]/30 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                        {lang === 'en' ? 'Official Contact' : 'સત્તાવાર સંપર્ક'}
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
                        onClick={() => handleCopy(p.raw)}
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

              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#C4D5CC]">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                {BRAND.managedLine[lang]}
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-6 sm:p-8 bg-[#FAF8F3] text-[#16231D] shadow-2xl border border-[#D4AF37]/40"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B89122]">
                    {lang === 'en' ? 'Start a Conversation' : 'વાતચીત શરૂ કરો'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#042F24]">
                    {lang === 'en' ? 'Get in Touch' : 'સંપર્ક સંદેશ'}
                  </h3>
                </div>
                <MessageCircle className="h-6 w-6 text-[#064E3B]" />
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-[#3A4D44] mb-2">
                  {lang === 'en' ? 'I am connecting as a' : 'હું આ રીતે જોડાઈ રહ્યો છું'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {ROLES.map((item) => {
                    const active = role === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRole(item.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#064E3B] text-[#FAF8F3] border-[#064E3B]'
                            : 'bg-white text-[#4C5D55] border-[#DED8C8] hover:border-[#064E3B]/40'
                        }`}
                      >
                        {item[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#3A4D44] mb-1.5"
                    >
                      {lang === 'en' ? 'Your Name' : 'તમારું નામ'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'Full name' : 'પૂરું નામ'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED8C8] text-sm focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-xs font-semibold text-[#3A4D44] mb-1.5"
                    >
                      {lang === 'en' ? 'City / Town' : 'શહેર / ગામ'}
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Anand, Gujarat"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED8C8] text-sm focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs font-semibold text-[#3A4D44] mb-1.5"
                  >
                    {lang === 'en' ? 'Message' : 'સંદેશ'}
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Share how you would like to collaborate, contribute, or learn more about the mission...'
                        : 'તમે કેવી રીતે સહયોગ આપવા અથવા વધુ જાણવા માંગો છો તે લખો...'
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
                      ? 'Send Message via WhatsApp'
                      : 'WhatsApp દ્વારા સંદેશ મોકલો'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
