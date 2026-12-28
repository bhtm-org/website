import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  Copy,
  Gift,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { BRAND, Lang } from '../data/evergreenData';
import { buildPath } from '../utils/routes';
import { BrandMark } from './BrandMark';

interface EventPageProps {
  lang: Lang;
  onBackHome: () => void;
}

const POSTER_URL =
  'https://nrdhnx1x7jqxq6jk.public.blob.vercel-storage.com/uploads/masjid-e-abubakr-seerat-2026.webp';

const COPY: Record<
  Lang,
  {
    back: string;
    badge: string;
    title: string;
    subtitle: string;
    purposeLabel: string;
    purpose: string;
    venueLabel: string;
    venue: string;
    examLabel: string;
    examDate: string;
    prizeDateLabel: string;
    prizeDate: string;
    prizesHeading: string;
    prize1Label: string;
    prize1: string;
    prize2Label: string;
    prize2: string;
    prize3Label: string;
    prize3: string;
    allPrize: string;
    participateHeading: string;
    participateSub: string;
    studentLabel: string;
    studentPh: string;
    parentLabel: string;
    parentPh: string;
    classLabel: string;
    classPh: string;
    phoneLabel: string;
    phonePh: string;
    ctaSubmit: string;
    ctaEmail: string;
    savedMsg: string;
    callTitle: string;
    shareLabel: string;
    copiedLabel: string;
  }
> = {
  en: {
    back: 'Back to Home',
    badge: 'With Cooperation of Banu Hashim Talimi Mission',
    title: 'Seerat-e-Nabi ﷺ Q&A Written Competition',
    subtitle: 'Masjid-e-Abubakr · Educational & Seerat Awareness Program',
    purposeLabel: 'Purpose of the Program',
    purpose:
      'This written Q&A competition is organized to nurture understanding of Seerat-e-Nabi (peace be upon him) and deepen love and respect for the Prophet (peace be upon him) in the hearts of young children.',
    venueLabel: 'Venue',
    venue: 'Masjid-e-Abubakr',
    examLabel: 'Exam Date',
    examDate: '31 December 2026',
    prizeDateLabel: 'Prize Distribution',
    prizeDate: '10 January 2027',
    prizesHeading: 'Encouragement Prizes & Awards',
    prize1Label: '1st Prize',
    prize1: 'Study Bench',
    prize2Label: '2nd Prize',
    prize2: 'School Bag',
    prize3Label: '3rd Prize',
    prize3: 'Water Bottle',
    allPrize: 'General Prize + General Trophy for every participating child.',
    participateHeading: 'Participate Now',
    participateSub:
      'Register a student in seconds. Submitting opens WhatsApp with your details ready to send to the mission team.',
    studentLabel: 'Student Full Name *',
    studentPh: 'Enter student name',
    parentLabel: 'Parent / Guardian Name',
    parentPh: 'Enter parent name',
    classLabel: 'Class / Age',
    classPh: 'e.g. Std 5 / 11 years',
    phoneLabel: 'Contact Number',
    phonePh: '10-digit mobile number',
    ctaSubmit: 'Register via WhatsApp',
    ctaEmail: 'Register via Email',
    savedMsg: 'Registration saved! Opening your selected app...',
    callTitle: 'Official Contact Desk',
    shareLabel: 'Share Link',
    copiedLabel: 'Link Copied',
  },
  gu: {
    back: 'હોમ પર પાછા જાઓ',
    badge: 'બનુ હાશિમ તાલીમી મિશનના સહકારથી',
    title: 'સીરતે નબી ﷺ સવાલ જવાબ પેપર સ્પર્ધા',
    subtitle: 'મસ્જિદે અબુબકર · શૈક્ષણિક અને સીરત જાગૃતિ કાર્યક્રમ',
    purposeLabel: 'કાર્યક્રમનો હેતુ',
    purpose:
      'આ કાર્યક્રમનો હેતુ બાળકોમાં સીરતે નબી સલ્લલ્લાહુ અલૈહી વસલ્લમની સમજ અને હુઝૂરની મોહબ્બત તેમના દિલમાં પેદા થાય તે માટે રાખવામાં આવ્યો છે.',
    venueLabel: 'સ્થળ',
    venue: 'મસ્જિદ-એ-અબુબકર',
    examLabel: 'પરીક્ષાની તારીખ',
    examDate: '૩૧/૧૨/૨૦૨૬',
    prizeDateLabel: 'ઈનામ વિતરણની તારીખ',
    prizeDate: '૧૦/૦૧/૨૦૨૭',
    prizesHeading: 'પ્રોત્સાહક ઈનામો',
    prize1Label: 'પ્રથમ ઈનામ',
    prize1: 'બેન્ચ',
    prize2Label: 'દ્વિતીય ઈનામ',
    prize2: 'બેગ',
    prize3Label: 'તૃતીય ઈનામ',
    prize3: 'બોટલ',
    allPrize: 'ભાગ લેનાર તમામ બાળકોને જનરલ ઈનામ + જનરલ ટ્રોફી આપવામાં આવશે.',
    participateHeading: 'ભાગ લો / રજીસ્ટ્રેશન કરો',
    participateSub:
      'વિદ્યાર્થીનું નામ નોંધાવો. બટન દબાવતા WhatsApp પર તૈયાર મેસેજ ખુલશે.',
    studentLabel: 'વિદ્યાર્થીનું પૂરું નામ *',
    studentPh: 'વિદ્યાર્થીનું નામ લખો',
    parentLabel: 'વાલીનું નામ',
    parentPh: 'વાલીનું નામ લખો',
    classLabel: 'ધોરણ / ઉંમર',
    classPh: 'દા.ત. ધોરણ ૫ / ૧૧ વર્ષ',
    phoneLabel: 'મોબાઈલ નંબર',
    phonePh: '૧૦ અંકનો નંબર',
    ctaSubmit: 'WhatsApp દ્વારા ભાગ લો',
    ctaEmail: 'Email દ્વારા ભાગ લો',
    savedMsg: 'નોંધણી સાચવી લેવાઈ છે! તમારી એપ ખુલી રહી છે...',
    callTitle: 'સત્તાવાર સંપર્ક',
    shareLabel: 'લિંક શેર કરો',
    copiedLabel: 'કોપી થયું',
  },
  ur: {
    back: 'واپس ہوم پیج پر',
    badge: 'بنو ہاشم تعلیمی مشن کے تعاون سے',
    title: 'سیرتِ نبی ﷺ سوال و جواب تحریری مقابلہ',
    subtitle: 'مسجد ابوبکر · تعلیمی و سیرت بیداری پروگرام',
    purposeLabel: 'پروگرام کا مقصد',
    purpose:
      'یہ تحریری مقابلہ بچوں میں سیرتِ نبی صلی اللہ علیہ وسلم کی سمجھ بوجھ اور حضور اکرم ﷺ کی محبت پیدا کرنے کے لیے منعقد کیا جا رہا ہے۔',
    venueLabel: 'مقام',
    venue: 'مسجدِ ابوبکر',
    examLabel: 'امتحان کی تاریخ',
    examDate: '31/12/2026',
    prizeDateLabel: 'تقسیمِ انعامات کی تاریخ',
    prizeDate: '10/01/2027',
    prizesHeading: 'حوصلہ افزا انعامات',
    prize1Label: 'پہلا انعام',
    prize1: 'اسٹڈی بینچ',
    prize2Label: 'دوسرا انعام',
    prize2: 'اسکول بیگ',
    prize3Label: 'تیسرا انعام',
    prize3: 'بوتل',
    allPrize: 'تمام شریک بچوں کو جنرل انعام اور جنرل ٹرافی دی جائے گی۔',
    participateHeading: 'حصہ لیں / رجسٹریشن کریں',
    participateSub:
      'طالب علم کا نام درج کریں۔ بٹن دباتے ہی واٹس ایپ پر پیغام تیار ہو کر کھل جائے گا۔',
    studentLabel: 'طالب علم کا پورا نام *',
    studentPh: 'طالب علم کا نام لکھیں',
    parentLabel: 'والدین / سرپرست کا نام',
    parentPh: 'نام لکھیں',
    classLabel: 'جماعت / عمر',
    classPh: 'مثلاً جماعت 5 / 11 سال',
    phoneLabel: 'رابطہ نمبر',
    phonePh: 'موبائل نمبر',
    ctaSubmit: 'واٹس ایپ سے حصہ لیں',
    ctaEmail: 'ای میل سے حصہ لیں',
    savedMsg: 'رجسٹریشن محفوظ ہو گئی ہے! آپ کی ایپ کھل رہی ہے...',
    callTitle: 'باضابطہ رابطہ',
    shareLabel: 'لنک شیئر کریں',
    copiedLabel: 'کاپی ہو گیا',
  },
};

export const EventPage: React.FC<EventPageProps> = ({ lang, onBackHome }) => {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [phone, setPhone] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const c = COPY[lang];
  const isRtl = lang === 'ur';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const buildRegistrationText = () =>
    [
      'Assalamu Alaikum! I want to participate in the Seerat-e-Nabi (PBUH) Q&A Written Competition at Masjid-e-Abubakr.',
      `Exam Date: 31/12/2026`,
      `Student Name: ${studentName.trim()}`,
      parentName.trim() ? `Parent / Guardian: ${parentName.trim()}` : '',
      studentClass.trim() ? `Class / Age: ${studentClass.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const saveInquiryRecord = (channel: 'whatsapp' | 'email') => {
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'competition',
        channel,
        name: studentName.trim(),
        parentName: parentName.trim(),
        studentClass: studentClass.trim(),
        phone: phone.trim(),
        eventTitle: 'Seerat-e-Nabi (PBUH) Q&A Competition - Masjid-e-Abubakr',
        message: 'Competition participation registration (Exam: 31/12/2026)',
        lang,
      }),
    }).catch(() => {});
  };

  const handleParticipate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    saveInquiryRecord('whatsapp');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 5000);
    window.open(
      `https://wa.me/91${BRAND.phones[0].raw}?text=${encodeURIComponent(buildRegistrationText())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleParticipateEmail = () => {
    if (!studentName.trim()) {
      alert(lang === 'gu' ? 'કૃપા કરીને વિદ્યાર્થીનું નામ લખો.' : lang === 'ur' ? 'براہ کرم طالب علم کا نام لکھیں۔' : 'Please enter the student name first.');
      return;
    }
    saveInquiryRecord('email');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 5000);
    const subject = 'Competition Registration: Seerat-e-Nabi (PBUH) - Masjid-e-Abubakr';
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildRegistrationText())}`;
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${buildPath({ lang, page: 'event' })}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#042F24] text-[#FAF8F3] sanctuary-surface pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold text-[#FAF8F3] transition-colors cursor-pointer"
          >
            <BackArrow className="h-4 w-4 text-[#E5C45A]" />
            {c.back}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 hover:bg-[#D4AF37]/25 text-xs sm:text-sm font-semibold text-[#F0D578] transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? c.copiedLabel : c.shareLabel}
          </button>
        </div>

        {/* Hero Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F0D578] text-xs font-semibold mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{c.badge}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FAF8F3] leading-tight">
            {c.title}
          </h1>
          <p className="text-sm sm:text-base text-[#D7E2DC] mt-3">{c.subtitle}</p>
        </div>

        {/* Main 2-column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Poster */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden bg-[#03251C] border border-[#D4AF37]/45 shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-2.5">
              <img
                src={POSTER_URL}
                alt="Seerat-e-Nabi Q&A Written Competition Poster - Masjid-e-Abubakr"
                width={820}
                height={1024}
                className="w-full h-auto rounded-2xl object-contain"
              />
            </div>

            <div className="mt-5 rounded-2xl p-4 bg-[#03251C]/80 border border-[#D4AF37]/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BrandMark className="h-11 w-11" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#E5C45A] font-semibold">
                    {c.callTitle}
                  </p>
                  <p className="text-sm font-bold text-[#FAF8F3]" dir="ltr">
                    84870 18278 · 94281 79547
                  </p>
                </div>
              </div>
              <a
                href={`tel:+91${BRAND.phones[0].raw}`}
                className="p-2.5 rounded-full bg-[#D4AF37] text-[#042F24] hover:bg-[#E5C45A] transition-colors shrink-0"
                aria-label="Call mission team"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Details + Prizes + Participate Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Key Date & Venue Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl p-4 bg-[#03251C]/85 border border-[#D4AF37]/35">
                <MapPin className="h-5 w-5 text-[#E5C45A] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#C4D5CC]">
                  {c.venueLabel}
                </p>
                <p className="font-display text-lg font-bold text-[#FAF8F3] mt-0.5">{c.venue}</p>
              </div>
              <div className="rounded-2xl p-4 bg-[#03251C]/85 border border-[#D4AF37]/35">
                <Calendar className="h-5 w-5 text-[#E5C45A] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#C4D5CC]">
                  {c.examLabel}
                </p>
                <p className="font-display text-lg font-bold text-[#FAF8F3] mt-0.5">{c.examDate}</p>
              </div>
              <div className="rounded-2xl p-4 bg-[#03251C]/85 border border-[#D4AF37]/35">
                <Gift className="h-5 w-5 text-[#E5C45A] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#C4D5CC]">
                  {c.prizeDateLabel}
                </p>
                <p className="font-display text-lg font-bold text-[#FAF8F3] mt-0.5">
                  {c.prizeDate}
                </p>
              </div>
            </div>

            {/* Purpose */}
            <div className="rounded-2xl p-6 bg-[#03251C]/80 border border-[#D4AF37]/30">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C45A] mb-2">
                {c.purposeLabel}
              </p>
              <p className="text-sm sm:text-base text-[#D8E5DF] leading-relaxed">{c.purpose}</p>
            </div>

            {/* Prizes */}
            <div className="rounded-2xl p-6 bg-[#03251C]/80 border border-[#D4AF37]/30">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C45A] mb-4 flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                {c.prizesHeading}
              </p>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="rounded-xl p-3 bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-center">
                  <p className="text-[11px] font-semibold text-[#E5C45A]">{c.prize1Label}</p>
                  <p className="font-display text-lg font-bold text-[#FAF8F3] mt-1">{c.prize1}</p>
                </div>
                <div className="rounded-xl p-3 bg-white/5 border border-[#D4AF37]/25 text-center">
                  <p className="text-[11px] font-semibold text-[#D7E2DC]">{c.prize2Label}</p>
                  <p className="font-display text-lg font-bold text-[#FAF8F3] mt-1">{c.prize2}</p>
                </div>
                <div className="rounded-xl p-3 bg-white/5 border border-[#D4AF37]/25 text-center">
                  <p className="text-[11px] font-semibold text-[#D7E2DC]">{c.prize3Label}</p>
                  <p className="font-display text-lg font-bold text-[#FAF8F3] mt-1">{c.prize3}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#F0D578] font-semibold flex items-center gap-2">
                <Award className="h-4 w-4 shrink-0" />
                {c.allPrize}
              </p>
            </div>

            {/* Participate Form */}
            <form
              id="participate"
              onSubmit={handleParticipate}
              className="rounded-3xl p-6 sm:p-8 bg-[#03251C]/95 border border-[#D4AF37]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3]">
                    {c.participateHeading}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C8D8D1] mt-1">{c.participateSub}</p>
                </div>
                <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                  <UserPlus className="h-5 w-5 text-[#E5C45A]" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-[#D7E2DC] mb-1.5">
                    {c.studentLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder={c.studentPh}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/90 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D7E2DC] mb-1.5">
                    {c.parentLabel}
                  </label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder={c.parentPh}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/90 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D7E2DC] mb-1.5">
                    {c.classLabel}
                  </label>
                  <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder={c.classPh}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/90 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D7E2DC] mb-1.5">
                    {c.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={c.phonePh}
                    dir="ltr"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#042F24]/90 border border-[#D4AF37]/30 text-[#FAF8F3] placeholder-[#8CA39A] text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                  />
                </div>
              </div>

              {submittedNotice && (
                <p className="mb-4 text-xs font-semibold text-[#F0D578] bg-[#D4AF37]/15 border border-[#D4AF37]/40 rounded-xl px-4 py-2.5 flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{c.savedMsg}</span>
                </p>
              )}

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#D4AF37] text-[#042F24] text-sm font-bold hover:bg-[#E5C45A] transition-colors shadow-lg cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{c.ctaSubmit}</span>
                </button>
                <button
                  type="button"
                  onClick={handleParticipateEmail}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/5 text-[#FAF8F3] border border-[#D4AF37]/45 text-sm font-bold hover:bg-white/15 transition-all cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-[#E5C45A]" />
                  <span>{c.ctaEmail}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
