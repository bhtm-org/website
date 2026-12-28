import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CalendarHeart,
  CheckCircle2,
  Feather,
  GraduationCap,
} from 'lucide-react';
import { Lang } from '../data/evergreenData';

interface WorkPlan2027Props {
  lang: Lang;
  onOpenPoster: (posterId: string) => void;
}

interface Pillar {
  num: string;
  icon: 'graduation' | 'book' | 'calendar' | 'feather' | 'building';
  title: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

const PILLARS: Pillar[] = [
  {
    num: '01',
    icon: 'graduation',
    title: {
      en: 'Educational Support & Scholarship Scheme',
      gu: 'શૈક્ષણિક સહાય અને સ્કોલરશિપ યોજના',
      ur: 'تعلیمی امداد اور اسکالرشپ منصوبہ',
    },
    items: {
      en: [
        'Planned establishment of a Zakat Foundation to support deserving students.',
        'Proposed Scholar Talent Exam for Class 9 students entering Class 10.',
        'Encouragement prizes and special scholarship goals for Class 10 studies.',
      ],
      gu: [
        'ઝકાત ફાઉન્ડેશનની સ્થાપના અને જરૂરિયાતમંદ વિદ્યાર્થીઓ માટે સહાયની યોજના.',
        'ધોરણ ૯ના વિદ્યાર્થીઓ માટે સ્કોલર ટેલેન્ટ એક્ઝામનું આયોજન.',
        'વિજેતાઓને ઈનામો અને ધોરણ ૧૦ના આગળના અભ્યાસ માટે વિશેષ સ્કોલરશિપનો સંકલ્પ.',
      ],
      ur: [
        'زکوٰۃ فاؤنڈیشن کے قیام اور ضرورت مند طلباء کی مدد کا منصوبہ۔',
        'جماعت 9 سے جماعت 10 میں جانے والے طلباء کے لیے اسکالر ٹیلنٹ امتحان۔',
        'نمایاں طلباء کے لیے انعامات اور جماعت 10 کی تعلیم کے لیے خصوصی اسکالرشپ کی کوشش۔',
      ],
    },
  },
  {
    num: '02',
    icon: 'book',
    title: {
      en: 'Religious, Historical & Islamic Awareness',
      gu: 'દીની, ઐતિહાસિક અને ઇસ્લામિક જાગૃતિ',
      ur: 'دینی، تاریخی اور اسلامی بیداری',
    },
    items: {
      en: [
        'Target of 15+ educational competitions and awareness gatherings across schools, madrasas, and masjids.',
        'Urdu and general competitions planned during summer and winter vacations.',
        'Basic Islamic classes for women, national day programs (26 January, 15 August), and a special program on Hazrat Isa (AS).',
      ],
      gu: [
        'શાળા, મદરેસા અને મસ્જિદ સ્તરે વર્ષ દરમિયાન ૧૫થી વધુ સ્પર્ધાઓ અને કાર્યક્રમોનો લક્ષ્યાંક.',
        'ઉનાળા અને શિયાળા વેકેશનમાં એક ઉર્દૂ અને એક જનરલ સ્પર્ધાનું આયોજન.',
        'મહિલાઓ માટે બેઝિક ઇસ્લામિક ક્લાસીસ, ૨૬ જાન્યુઆરી, ૧૫ ઓગસ્ટ અને હઝરત ઈસા અલૈહિસ્સલામ પર વિશેષ કાર્યક્રમ.',
      ],
      ur: [
        'اسکول، مدرسہ اور مسجد کی سطح پر سال بھر 15 سے زائد مقابلوں اور پروگراموں کا ہدف۔',
        'گرمی اور سردی کی تعطیلات میں ایک اردو اور ایک جنرل مقابلے کا انعقاد۔',
        'خواتین کے لیے بنیادی اسلامی کلاسز، قومی ایام اور حضرت عیسیٰ علیہ السلام پر خصوصی پروگرام۔',
      ],
    },
  },
  {
    num: '03',
    icon: 'calendar',
    title: {
      en: 'Important Days & Social Awareness',
      gu: 'મહત્વપૂર્ણ દિવસો અને સામાજિક જાગૃતિ',
      ur: 'اہم دن اور سماجی بیداری',
    },
    items: {
      en: [
        'Observing 10 meaningful national and international days with educational outreach.',
        'Sharing constructive, value-based messages across the community.',
        'Awareness efforts focused on cleanliness and de-addiction.',
      ],
      gu: [
        '૧૦ મહત્વપૂર્ણ રાષ્ટ્રીય અને આંતરરાષ્ટ્રીય દિવસો નિમિત્તે શૈક્ષણિક કાર્યક્રમો.',
        'સમાજલક્ષી અને સકારાત્મક સંદેશાઓનો પ્રસાર.',
        'સ્વચ્છતા અને નશામુક્તિ અંગે જાગૃતિના પ્રયાસો.',
      ],
      ur: [
        '10 اہم قومی اور بین الاقوامی دنوں پر تعلیمی و بیداری پروگرام۔',
        'معاشرے میں مثبت اور تعمیری پیغامات کی اشاعت۔',
        'صفائی اور نشہ مکتی کے متعلق عوامی بیداری کی کوششیں۔',
      ],
    },
  },
  {
    num: '04',
    icon: 'feather',
    title: {
      en: 'Preservation & Promotion of Urdu Language',
      gu: 'ઉર્દૂ ભાષાનું સંરક્ષણ અને પ્રસાર',
      ur: 'اردو زبان کا تحفظ اور فروغ',
    },
    items: {
      en: [
        'At least 3 dedicated Urdu competitions planned during 2027.',
        'Encouraging students who read and learn Urdu, alongside basic classes.',
        'Book and learning material support for deserving madrasas, plus motivational visits.',
      ],
      gu: [
        'વર્ષ દરમિયાન ઓછામાં ઓછી ૩ ઉર્દૂ સ્પર્ધાઓનું આયોજન.',
        'ઉર્દૂ જાણતા અને વાંચતા વિદ્યાર્થીઓને પ્રોત્સાહન અને બેઝિક ક્લાસીસ.',
        'જરૂરિયાતમંદ મદરેસાઓને પુસ્તકોની મદદ અને પ્રેરક મુલાકાતો.',
      ],
      ur: [
        'سال بھر میں کم از کم 3 اردو مقابلوں کا منصوبہ۔',
        'اردو پڑھنے اور سیکھنے والے طلباء کی حوصلہ افزائی اور بنیادی کلاسز۔',
        'ضرورت مند مدارس کو کتابوں کا تعاون اور ترغیبی دورے۔',
      ],
    },
  },
  {
    num: '05',
    icon: 'building',
    title: {
      en: 'Educational Institutions & Social Upliftment',
      gu: 'શૈક્ષણિક સંસ્થાઓ અને સામાજિક ઉત્થાન',
      ur: 'تعلیمی ادارے اور سماجی ترقی',
    },
    items: {
      en: [
        'Coordinating with schools on cleanliness and educational awareness.',
        'Aiming to assist two institutions facing closure and two institutions in Anand district.',
        'Collecting used textbooks and sharing them with deserving students.',
      ],
      gu: [
        'શાળાઓ સાથે સંકલન અને સ્વચ્છતા અંગે જાગૃતિ.',
        'બંધ થવાની સ્થિતિમાં આવેલી બે સંસ્થાઓ અને આણંદ જિલ્લાની બે સંસ્થાઓને સહાયનો પ્રયાસ.',
        'જૂની ચોપડીઓ એકત્રિત કરીને જરૂરિયાતમંદ વિદ્યાર્થીઓ સુધી પહોંચાડવી.',
      ],
      ur: [
        'اسکولوں کے ساتھ رابطہ اور صفائی سے متعلق بیداری۔',
        'بند ہونے کے خطرے سے دوچار دو اداروں اور آنند ضلع کے دو اداروں کی مدد کا عزم۔',
        'پرانی کتابیں جمع کرکے ضرورت مند طلباء تک پہنچانا۔',
      ],
    },
  },
];

const COPY: Record<
  Lang,
  { eyebrow: string; heading: string; sub: string; cta: string; note: string }
> = {
  en: {
    eyebrow: 'Planned Roadmap · 2027',
    heading: 'Work Plan for the Year 2027',
    sub: 'Five planned commitments guiding Banu Hashim Talimi Mission across education, religious awareness, Urdu heritage, and community upliftment in Anand.',
    cta: 'View Official 2027 Poster',
    note: 'These represent planned goals and proposed commitments for 2027 as the mission expands with community support.',
  },
  gu: {
    eyebrow: 'આયોજિત રૂપરેખા · ૨૦૨૭',
    heading: 'વર્ષ ૨૦૨૭નું કાર્ય આયોજન',
    sub: 'આણંદમાં શિક્ષણ, દીની જાગૃતિ, ઉર્દૂ ભાષા સંરક્ષણ અને સામાજિક ઉત્થાન માટે બનુ હાશિમ તાલીમી મિશનના પાંચ મુખ્ય સંકલ્પો.',
    cta: '૨૦૨૭નું સત્તાવાર પોસ્ટર જુઓ',
    note: 'આ વર્ષ ૨૦૨૭ માટેના આયોજિત લક્ષ્યાંકો અને પ્રસ્તાવિત સંકલ્પો છે.',
  },
  ur: {
    eyebrow: 'عملی لائحہ عمل · 2027',
    heading: 'سال 2027 کا عملی منصوبہ',
    sub: 'آنند میں تعلیم، دینی بیداری، اردو زبان کے تحفظ اور سماجی ترقی کے لیے بنو ہاشم تعلیمی مشن کے پانچ بنیادی اہداف۔',
    cta: '2027 کا باضابطہ پوسٹر دیکھیں',
    note: 'یہ سال 2027 کے لیے مجوزہ اہداف اور تعلیمی منصوبے ہیں۔',
  },
};

const renderIcon = (icon: Pillar['icon']) => {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-5 w-5" />;
    case 'book':
      return <BookOpen className="h-5 w-5" />;
    case 'calendar':
      return <CalendarHeart className="h-5 w-5" />;
    case 'feather':
      return <Feather className="h-5 w-5" />;
    default:
      return <Building2 className="h-5 w-5" />;
  }
};

export const WorkPlan2027: React.FC<WorkPlan2027Props> = ({ lang, onOpenPoster }) => {
  const c = COPY[lang];
  const isRtl = lang === 'ur';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const posterId =
    lang === 'gu'
      ? 'work-plan-2027-gu'
      : lang === 'ur'
      ? 'work-plan-2027-ur'
      : 'work-plan-2027-en';

  return (
    <section
      id="roadmap-2027"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
              {c.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#042F24] leading-tight">
              {c.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {c.sub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenPoster(posterId)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#042F24] text-[#F0D578] font-semibold text-sm hover:bg-[#064E3B] transition-colors shrink-0 cursor-pointer shadow-sm"
          >
            {c.cta}
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.num}
              className={`bg-white rounded-2xl p-6 sm:p-7 border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_12px_28px_rgba(4,47,36,0.06)] transition-all flex flex-col ${
                idx === 0 ? 'lg:col-span-2 bg-[#042F24] text-[#FAF8F3] border-[#D4AF37]/35' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                    idx === 0
                      ? 'bg-[#D4AF37]/20 text-[#F0D578]'
                      : 'bg-[#064E3B]/10 text-[#064E3B]'
                  }`}
                >
                  {renderIcon(pillar.icon)}
                </div>
                <span
                  dir="ltr"
                  className={`font-mono text-xs font-bold tracking-widest ${
                    idx === 0 ? 'text-[#D4AF37]' : 'text-[#75570A]'
                  }`}
                >
                  {pillar.num}
                </span>
              </div>

              <h3
                className={`font-display text-xl sm:text-2xl font-bold leading-snug mb-4 ${
                  idx === 0 ? 'text-[#FAF8F3]' : 'text-[#042F24]'
                }`}
              >
                {pillar.title[lang]}
              </h3>

              <ul className="space-y-2.5 flex-1">
                {pillar.items[lang].map((line, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      idx === 0 ? 'text-[#D8E5DF]' : 'text-[#4C5D55]'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        idx === 0 ? 'text-[#D4AF37]' : 'text-[#064E3B]'
                      }`}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#4C5D55] mt-6 italic">{c.note}</p>
      </div>
    </section>
  );
};
