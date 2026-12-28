import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, Lang } from '../data/evergreenData';

interface JoinSectionProps {
  lang: Lang;
}

const ROLES = [
  { id: 'Student', slug: 'student', en: 'Student', gu: 'વિદ્યાર્થી', ur: 'طالب علم' },
  { id: 'Parent or Family', slug: 'parent', en: 'Parent', gu: 'વાલી', ur: 'والدین' },
  { id: 'Educator or Teacher', slug: 'educator', en: 'Educator', gu: 'શિક્ષક', ur: 'استاد' },
  { id: 'Religious Scholar', slug: 'scholar', en: 'Scholar', gu: 'વિદ્વાન', ur: 'عالم دین' },
  { id: 'Volunteer', slug: 'volunteer', en: 'Volunteer', gu: 'સ્વયંસેવક', ur: 'رضاکار' },
  { id: 'Institution', slug: 'institution', en: 'Institution', gu: 'સંસ્થા', ur: 'ادارہ' },
  { id: 'Well-Wisher', slug: 'well-wisher', en: 'Well-Wisher', gu: 'શુભેચ્છક', ur: 'خیر خواہ' },
];

const COPY = {
  en: {
    eyebrow: 'Join & Contact',
    heading: 'Be a Part of a More Educated and Aware Society.',
    lead: 'Positive change begins when people come together with a shared purpose.',
    body: 'Whether you are a student, parent, educator, religious scholar, volunteer, institution or well-wisher, your knowledge, experience and contribution can support the larger vision of educational and community progress.',
    close: 'Let us encourage learning, support deserving students, preserve our heritage and work towards a stronger future.',
    connectTitle: 'Connect With Banu Hashim Talimi Mission',
    officialContact: 'Official Contact',
    formEyebrow: 'Start a Conversation',
    formTitle: 'Get in Touch',
    roleLabel: 'I am connecting as a',
    nameLabel: 'Your Name',
    namePlaceholder: 'Full name',
    cityLabel: 'City / Town',
    msgLabel: 'Message',
    msgPlaceholder: 'Share how you would like to collaborate, contribute, or learn more about the mission...',
    submit: 'Send Message via WhatsApp',
    submitEmail: 'Send via Email',
    officialEmail: 'Official Email',
  },
  gu: {
    eyebrow: 'જોડાઓ અને સંપર્ક',
    heading: 'વધુ શિક્ષિત અને જાગૃત સમાજના નિર્માણમાં જોડાઓ.',
    lead: 'સકારાત્મક પરિવર્તનની શરૂઆત ત્યારે થાય છે જ્યારે લોકો એક સામાન્ય ઉદ્દેશ્ય સાથે જોડાય છે.',
    body: 'તમે વિદ્યાર્થી, માતાપિતા, શિક્ષક, ધાર્મિક વિદ્વાન, સ્વયંસેવક, સંસ્થા કે શુભેચ્છક હોવ, તમારું જ્ઞાન, અનુભવ અને યોગદાન શૈક્ષણિક અને સામાજિક પ્રગતિના વિઝનને મજબૂત બનાવી શકે છે.',
    close: 'આવો, આપણે શિક્ષણને પ્રોત્સાહન આપીએ, જરૂરિયાતમંદ વિદ્યાર્થીઓને સહયોગ આપીએ, આપણા વારસાનું જતન કરીએ અને મજબૂત ભવિષ્ય તરફ આગળ વધીએ.',
    connectTitle: 'બનુ હાશિમ તાલીમી મિશન સાથે સંપર્ક કરો',
    officialContact: 'સત્તાવાર સંપર્ક',
    formEyebrow: 'વાતચીત શરૂ કરો',
    formTitle: 'સંપર્ક સંદેશ',
    roleLabel: 'હું આ રીતે જોડાઈ રહ્યો છું',
    nameLabel: 'તમારું નામ',
    namePlaceholder: 'પૂરું નામ',
    cityLabel: 'શહેર / ગામ',
    msgLabel: 'સંદેશ',
    msgPlaceholder: 'તમે કેવી રીતે સહયોગ આપવા અથવા વધુ જાણવા માંગો છો તે લખો...',
    submit: 'WhatsApp દ્વારા સંદેશ મોકલો',
    submitEmail: 'Email દ્વારા મોકલો',
    officialEmail: 'સત્તાવાર ઈમેલ',
  },
  ur: {
    eyebrow: 'شامل ہوں اور رابطہ کریں',
    heading: 'زیادہ تعلیم یافتہ اور باشعور معاشرے کا حصہ بنیں۔',
    lead: 'مثبت تبدیلی اس وقت شروع ہوتی ہے جب لوگ ایک مشترکہ مقصد کے ساتھ جمع ہوتے ہیں۔',
    body: 'چاہے آپ طالب علم ہوں، والدین ہوں، استاد ہوں، عالم دین ہوں، رضاکار ہوں، کسی تعلیمی ادارے سے وابستہ ہوں یا خیر خواہ ہوں، آپ کا علم، تجربہ اور تعاون تعلیم اور معاشرے کی ترقی کے اس بڑے وژن کو مضبوط بنا سکتا ہے۔',
    close: 'آئیے تعلیم کو فروغ دیں، مستحق طلباء کی حوصلہ افزائی کریں، اپنے ورثے کا تحفظ کریں اور روشن مستقبل کی تعمیر میں شریک ہوں۔',
    connectTitle: 'بنو ہاشم تعلیمی مشن سے رابطہ کریں',
    officialContact: 'باضابطہ رابطہ',
    formEyebrow: 'رابطہ کی شروعات',
    formTitle: 'پیغام بھیجیں',
    roleLabel: 'میرا تعلق بطور',
    nameLabel: 'آپ کا نام',
    namePlaceholder: 'پورا نام',
    cityLabel: 'شہر / قصبہ',
    msgLabel: 'پیغام',
    msgPlaceholder: 'آپ مشن کے ساتھ کس طرح تعاون کرنا یا مزید جاننا چاہتے ہیں، یہاں لکھیں۔۔۔',
    submit: 'واٹس ایپ کے ذریعے پیغام بھیجیں',
    submitEmail: 'ای میل کے ذریعے بھیجیں',
    officialEmail: 'باضابطہ ای میل',
  },
};

export const JoinSection: React.FC<JoinSectionProps> = ({ lang }) => {
  const [role, setRole] = useState(() => {
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('role')?.toLowerCase();
      const found = ROLES.find((r) => r.slug === param);
      if (found) return found.id;
    }
    return ROLES[0].id;
  });
  const [name, setName] = useState('');
  const [city, setCity] = useState('Anand');
  const [note, setNote] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const c = COPY[lang];

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const buildMessageBody = () =>
    [
      'Assalamu Alaikum, I would like to connect with Banu Hashim Talimi Mission (Anand).',
      `Connecting as: ${role}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      city.trim() ? `City / Town: ${city.trim()}` : '',
      note.trim() ? `Message: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const saveInquiryRecord = (channel: 'whatsapp' | 'email') => {
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'contact',
        channel,
        name: name.trim() || 'Website Visitor',
        city: city.trim(),
        role,
        message: note.trim(),
        lang,
      }),
    }).catch(() => {});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveInquiryRecord('whatsapp');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 5000);
    window.open(
      `https://wa.me/91${BRAND.phones[0].raw}?text=${encodeURIComponent(buildMessageBody())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleEmailSend = () => {
    saveInquiryRecord('email');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 5000);
    const subject = `Inquiry (${role}): Banu Hashim Talimi Mission`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessageBody())}`;
  };

  return (
    <section
      id="involve"
      className="py-20 sm:py-24 bg-[#042F24] text-[#FAF8F3] relative overflow-hidden sanctuary-surface"
    >
      <img
        src="/logo-official.webp"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-16 -left-16 h-80 w-80 sm:h-96 sm:w-96 object-contain opacity-[0.055]"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              {c.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F3] leading-tight">
              {c.heading}
            </h2>
            <p className="text-base text-[#D7E2DC] mt-5 leading-relaxed">{c.lead}</p>
            <p className="text-sm sm:text-base text-[#C4D5CC] mt-4 leading-relaxed">{c.body}</p>
            <p className="text-sm text-[#E5D399] mt-4 font-medium">{c.close}</p>

            {/* Official Contact Desk */}
            <div id="contact" className="mt-10 pt-8 border-t border-white/15">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
                {c.connectTitle}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {BRAND.phones.map((p) => (
                  <div
                    key={p.raw}
                    className="rounded-2xl p-4 bg-[#063A2C]/75 backdrop-blur-sm border border-[#D4AF37]/35 hover:border-[#D4AF37]/65 transition-colors shadow-lg flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#E5C45A] font-semibold">
                        {c.officialContact}
                      </p>
                      <p
                        className="font-display text-xl font-bold text-[#FAF8F3] tabular-nums"
                        dir="ltr"
                      >
                        {p.display}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:+91${p.raw}`}
                        className="p-2 rounded-full bg-[#D4AF37] text-[#042F24] hover:bg-[#E5C45A] transition-colors"
                        aria-label={`Call ${p.display}`}
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(`+91${p.raw}`, p.raw)}
                        className="p-2 rounded-full bg-white/10 text-[#FAF8F3] hover:bg-white/20 transition-colors cursor-pointer"
                        aria-label={`Copy ${p.display}`}
                      >
                        {copiedKey === p.raw ? (
                          <Check className="h-3.5 w-3.5 text-[#E5C45A]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Matching Official Email Card */}
              <div className="mt-4 rounded-2xl p-4 bg-[#063A2C]/75 backdrop-blur-sm border border-[#D4AF37]/35 hover:border-[#D4AF37]/65 transition-colors shadow-lg flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#E5C45A] font-semibold">
                    {c.officialEmail}
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="block font-sans text-sm sm:text-base font-bold text-[#FAF8F3] hover:text-[#E5C45A] transition-colors break-all mt-0.5"
                    dir="ltr"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="p-2 rounded-full bg-[#D4AF37] text-[#042F24] hover:bg-[#E5C45A] transition-colors"
                    aria-label={`Email ${BRAND.email}`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.email, 'email')}
                    className="p-2 rounded-full bg-white/10 text-[#FAF8F3] hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label={`Copy ${BRAND.email}`}
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-[#E5C45A]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 text-xs text-[#C4D5CC]">
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  {BRAND.managedLine[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right Form (Royal Emerald & Gold Glass Card) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-6 sm:p-8 bg-[#03251C]/90 backdrop-blur-md text-[#FAF8F3] shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-[#D4AF37]/40"
            >
              <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C45A]">
                    {c.formEyebrow}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3] mt-0.5">
                    {c.formTitle}
                  </h3>
                </div>
                <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5 text-[#E5C45A]" />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-[#D7E2DC] mb-2.5">
                  {c.roleLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {ROLES.map((item) => {
                    const active = role === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setRole(item.id);
                          const url = new URL(window.location.href);
                          url.searchParams.set('role', item.slug);
                          window.history.replaceState(null, '', `${url.pathname}${url.search}`);
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#D4AF37] text-[#042F24] border-[#D4AF37] shadow-sm'
                            : 'bg-white/5 text-[#D7E2DC] border-white/15 hover:border-[#D4AF37]/50 hover:text-[#FAF8F3]'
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
                      className="block text-xs font-semibold text-[#D7E2DC] mb-1.5"
                    >
                      {c.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/85 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-xs font-semibold text-[#D7E2DC] mb-1.5"
                    >
                      {c.cityLabel}
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Anand, Gujarat"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/85 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs font-semibold text-[#D7E2DC] mb-1.5"
                  >
                    {c.msgLabel}
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={c.msgPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/85 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 resize-none"
                  />
                </div>

                {savedNotice && (
                  <p className="text-xs font-semibold text-[#F0D578] bg-[#D4AF37]/15 border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>
                      {lang === 'gu'
                        ? 'તમારો સંદેશ સાચવી લેવાયો છે! તમારી એપ ખુલી રહી છે...'
                        : lang === 'ur'
                        ? 'آپ کا پیغام محفوظ ہو گیا ہے! ایپ کھل رہی ہے...'
                        : 'Saved in Mission records! Opening your selected app...'}
                    </span>
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#D4AF37] text-[#042F24] text-sm font-bold hover:bg-[#E5C45A] transition-all cursor-pointer shadow-lg"
                  >
                    <Send className="h-4 w-4 text-[#042F24]" />
                    <span>{c.submit}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailSend}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/5 text-[#FAF8F3] border border-[#D4AF37]/45 text-sm font-bold hover:bg-white/15 transition-all cursor-pointer"
                  >
                    <Mail className="h-4 w-4 text-[#E5C45A]" />
                    <span>{c.submitEmail}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
