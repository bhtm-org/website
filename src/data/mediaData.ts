import { LocalizedText } from './evergreenData';

export type MediaKind = 'video' | 'photo';

export interface MediaItem {
  id: string;
  kind: MediaKind;
  src: string;
  poster?: string;
  youtubeId?: string;
  duration?: string;
  location: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  featured?: boolean;
  isUploaded?: boolean;
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'programs-summary-2025-2026',
    kind: 'photo',
    src: '/media/photos/programs-summary-2025-2026.jpg',
    location: {
      en: 'Anand & Central Gujarat',
      gu: 'આણંદ અને મધ્ય ગુજરાત',
      ur: 'آنند اور وسطی گجرات',
    },
    title: {
      en: '2025 and 2026 Organized Programs Summary',
      gu: '૨૦૨૫ અને ૨૦૨૬ના આયોજિત કાર્યક્રમોની યાદી',
      ur: '2025 اور 2026 کے منعقدہ پروگراموں کی فہرست',
    },
    caption: {
      en: 'Official summary poster documenting 15 educational and community programs across tuition classes, schools, and masjids.',
      gu: 'ટ્યુશન ક્લાસીસ, શાળાઓ અને મસ્જિદોમાં યોજાયેલા ૧૫ શૈક્ષણિક અને સામાજિક કાર્યક્રમોની સત્તાવાર યાદી.',
      ur: 'ٹیوشن کلاسز، اسکولوں اور مساجد میں منعقد ہونے والے 15 تعلیمی اور سماجی پروگراموں کا باضابطہ خلاصہ۔',
    },
    featured: true,
  },
  {
    id: 'aapno-itihas-abdullah-ayyub',
    kind: 'video',
    src: '/media/videos/aapno-itihas-abdullah-ayyub.mp4',
    poster: '/media/posters/aapno-itihas-abdullah-ayyub.jpg',
    duration: '0:31',
    location: {
      en: 'Masjid-e-Abdullah & Masjid-e-Ayyub, Anand',
      gu: 'મસ્જિદે અબ્દુલ્લાહ અને મસ્જિદે ઐયુબ, આણંદ',
      ur: 'مسجد عبداللہ اور مسجد ایوب، آنند',
    },
    title: {
      en: 'Our History, Our Heritage (Student Participation)',
      gu: 'આપણો ઇતિહાસ, આપણો વારસો',
      ur: 'ہماری تاریخ، ہمارا ورثہ (طلباء کی شرکت)',
    },
    caption: {
      en: 'Students participating attentively in the regional Islamic history and heritage assessment across Anand.',
      gu: 'આણંદ ખાતે આયોજિત ઇતિહાસ અને વારસો સ્પર્ધામાં વિદ્યાર્થીઓની ઉત્સાહપૂર્વક ભાગીદારી.',
      ur: 'آنند میں منعقدہ اسلامی تاریخ اور ثقافتی ورثے کی مہم میں طلباء کی بھرپور شرکت۔',
    },
  },
  {
    id: 'zakariya-masjid-seerat',
    kind: 'video',
    src: '/media/videos/zakariya-masjid-seerat.mp4',
    poster: '/media/posters/zakariya-masjid-seerat.jpg',
    duration: '0:14',
    location: {
      en: 'Zakariya Masjid, Anand',
      gu: 'ઝકરિયા મસ્જિદ, આણંદ',
      ur: 'ذکریا مسجد، آنند',
    },
    title: {
      en: 'Seerat Written Competition 2026',
      gu: 'સીરત સ્પર્ધા ૨૦૨૬-૧૪૪૮',
      ur: 'سیرت تحریری مقابلہ 2026',
    },
    caption: {
      en: 'Focused session of young learners writing on the life and teachings of the Prophet (peace be upon him).',
      gu: 'સીરતે નબી પર લેખન સ્પર્ધામાં ભાગ લઈ રહેલા વિદ્યાર્થીઓ.',
      ur: 'سیرت نبوی کے موضوع پر تحریری مقابلے میں مصروف نوجوان طلباء۔',
    },
  },
  {
    id: 'masjid-e-quba-durood',
    kind: 'video',
    src: '/media/videos/masjid-e-quba-durood.mp4',
    poster: '/media/posters/masjid-e-quba-durood.jpg',
    duration: '0:15',
    location: {
      en: 'Masjid-e-Quba, Anand',
      gu: 'મસ્જિદે કુબા, આણંદ',
      ur: 'مسجد قباء، آنند',
    },
    title: {
      en: 'Durood Sharif Gathering at Masjid-e-Quba',
      gu: 'દુરૂદ શરીફ સ્પર્ધા, મસ્જિદે કુબા',
      ur: 'درود شریف محفل، مسجد قباء',
    },
    caption: {
      en: 'Community gathering encouraging young students toward devotion, discipline, and learning.',
      gu: 'મસ્જિદે કુબા ખાતે વિદ્યાર્થીઓ માટે આયોજિત દુરૂદ શરીફ કાર્યક્રમ.',
      ur: 'مسجد قباء میں بچوں کی دینی تربیت اور حوصلہ افزائی کے لیے منعقدہ اجتماع۔',
    },
  },
  {
    id: 'aapno-itihas-tayyeba',
    kind: 'video',
    src: '/media/videos/aapno-itihas-tayyeba.mp4',
    poster: '/media/posters/aapno-itihas-tayyeba.jpg',
    duration: '0:17',
    location: {
      en: 'Masjid-e-Tayyeba, Anand',
      gu: 'મસ્જિદે તય્યબા, આણંદ',
      ur: 'مسجد طیبہ، آنند',
    },
    title: {
      en: 'Our History, Our Heritage at Masjid-e-Tayyeba',
      gu: 'આપણો ઇતિહાસ, આપણો વારસો (મસ્જિદે તય્યબા)',
      ur: 'ہماری تاریخ، ہمارا ورثہ (مسجد طیبہ)',
    },
    caption: {
      en: 'Morning learning session welcoming enthusiastic students for historical awareness.',
      gu: 'મસ્જિદે તય્યબા ખાતે સવારના સમયે યોજાયેલી ઇતિહાસ જાગૃતિ સ્પર્ધા.',
      ur: 'مسجد طیبہ میں صبح کے وقت طلباء کی تعلیمی و تاریخی شرکت کی جھلک۔',
    },
  },
  {
    id: 'masjid-e-ayyub-ceremony',
    kind: 'video',
    src: '/media/videos/masjid-e-ayyub-ceremony.mp4',
    poster: '/media/posters/masjid-e-ayyub-ceremony.jpg',
    duration: '0:08',
    location: {
      en: 'Masjid-e-Ayyub, Anand',
      gu: 'મસ્જિદે ઐયુબ, આણંદ',
      ur: 'مسجد ایوب، آنند',
    },
    title: {
      en: 'Annual Gathering & Mission Banner Display',
      gu: 'મસ્જિદે ઐયુબ ખાતે મિશન બેનર અને સમારોહ',
      ur: 'مسجد ایوب میں مشن بینر اور اجتماع',
    },
    caption: {
      en: 'Entry banner showcasing the mission objectives and community welcome at Masjid-e-Ayyub.',
      gu: 'મસ્જિદે ઐયુબ ખાતે મિશનના ઉદ્દેશ્યો દર્શાવતું મુખ્ય બેનર.',
      ur: 'مسجد ایوب کے دروازے پر مشن کے مقاصد پر مشتمل تعارفی بینر۔',
    },
  },
  {
    id: 'masjid-e-ayyub-seerat',
    kind: 'video',
    src: '/media/videos/masjid-e-ayyub-seerat.mp4',
    poster: '/media/posters/masjid-e-ayyub-seerat.jpg',
    duration: '0:06',
    location: {
      en: 'Masjid-e-Ayyub, Anand',
      gu: 'મસ્જિદે ઐયુબ, આણંદ',
      ur: 'مسجد ایوب، آنند',
    },
    title: {
      en: 'Seerat Written Competition at Masjid-e-Ayyub',
      gu: 'સીરત લેખન સ્પર્ધા, મસ્જિદે ઐયુબ',
      ur: 'سیرت تحریری مقابلہ، مسجد ایوب',
    },
    caption: {
      en: 'Young female learners seated carefully during the written Seerat assessment at Masjid-e-Ayyub.',
      gu: 'મસ્જિદે ઐયુબ ખાતે શાંતિપૂર્ણ વાતાવરણમાં યોજાયેલી સીરત લેખન સ્પર્ધા.',
      ur: 'مسجد ایوب میں پُرسکون ماحول میں منعقدہ سیرت تحریری مقابلے کی ایک جھلک۔',
    },
  },
  {
    id: 'sarsa-moti-masjid',
    kind: 'video',
    src: '/media/videos/sarsa-moti-masjid.mp4',
    poster: '/media/posters/sarsa-moti-masjid.jpg',
    duration: '0:15',
    location: {
      en: 'Moti Masjid, Sarsa',
      gu: 'સારસા મોટી મસ્જિદ',
      ur: 'سارسہ موٹی مسجد',
    },
    title: {
      en: 'Sarsa Moti Masjid Program & Encouragement Gifts',
      gu: 'સારસા મોટી મસ્જિદ કાર્યક્રમ અને ઇનામો',
      ur: 'سارسہ موٹی مسجد پروگرام اور حوصلہ افزا انعامات',
    },
    caption: {
      en: 'Encouragement trophies and educational gifts prepared for participating children in Sarsa.',
      gu: 'સારસા ખાતે ભાગ લેનાર બાળકો માટે તૈયાર કરાયેલા પ્રોત્સાહક ઇનામો અને ટ્રોફી.',
      ur: 'سارسہ کے بچوں کی حوصلہ افزائی کے لیے تیار کیے گئے انعامات اور ٹرافیاں۔',
    },
  },
  {
    id: 'gratitude-banner',
    kind: 'photo',
    src: '/media/photos/gratitude-banner.jpg',
    location: {
      en: 'Banu Hashim Talimi Mission',
      gu: 'બનુ હાશિમ તાલીમી મિશન',
      ur: 'بنو ہاشم تعلیمی مشن',
    },
    title: {
      en: 'Heartfelt Thanks & Best Wishes Banner',
      gu: 'હૃદયપૂર્વક આભાર અને શુભેચ્છા સંદેશ',
      ur: 'دلی شکریہ اور نیک خواہشات کا پیغام',
    },
    caption: {
      en: 'Official appreciation message thanking students, parents, teachers, scholars, and community supporters.',
      gu: 'વિદ્યાર્થીઓ, વાલીઓ, શિક્ષકો, ઉલેમા અને સહયોગીઓ પ્રત્યે સત્તાવાર આભાર સંદેશ.',
      ur: 'طلباء، والدین، اساتذہ، علماء کرام اور خیر خواہ حضرات کا تہہ دل سے شکریہ۔',
    },
  },
  {
    id: 'fikr-e-iqbal-entry',
    kind: 'photo',
    src: '/media/photos/fikr-e-iqbal-entry.jpg',
    location: {
      en: 'Central Gujarat',
      gu: 'મધ્ય ગુજરાત',
      ur: 'وسطی گجرات',
    },
    title: {
      en: 'Fikr-e-Iqbal Urdu Literary Submission',
      gu: 'ફિક્ર-એ-ઇકબાલ ઉર્દૂ સ્પર્ધા (મધ્ય ગુજરાત)',
      ur: 'فکر اقبال اردو ادبی کاوش (وسطی گجرات)',
    },
    caption: {
      en: 'Handwritten Urdu cover artwork submitted by a student for the Fikr-e-Iqbal initiative celebrating Urdu heritage.',
      gu: 'ઉર્દૂ ભાષા અને વારસાને સમર્પિત ફિક્ર-એ-ઇકબાલ સ્પર્ધા માટે વિદ્યાર્થી દ્વારા તૈયાર કરાયેલું સુંદર કવર પેજ.',
      ur: 'اردو زبان و ادب کے فروغ کے لیے فکر اقبال مہم میں شریک طالب علم کی خوبصورت دستی کاوش۔',
    },
  },
];
