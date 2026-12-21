export type Lang = 'en' | 'gu' | 'ur';

export interface LocalizedText {
  en: string;
  gu: string;
  ur: string;
}

export interface CoreValue {
  id: string;
  icon: 'graduation' | 'book' | 'brain' | 'feather' | 'scale' | 'users';
  title: LocalizedText;
  description: LocalizedText;
}

export interface FocusArea {
  id: string;
  number: string;
  image: string;
  imageAlt: string;
  title: LocalizedText;
  description: LocalizedText;
  commitment: LocalizedText;
}

export interface AudienceGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PhilosophyPoint {
  number: string;
  lead: LocalizedText;
  detail: LocalizedText;
}

export interface TeamEntry {
  id: number;
  name: LocalizedText;
  role: LocalizedText;
  roleType: 'patron' | 'convener' | 'member';
  bio: LocalizedText;
  institution?: LocalizedText;
}

export const BRAND = {
  name: {
    en: 'Banu Hashim Talimi Mission',
    gu: 'બનુ હાશિમ તાલીમી મિશન',
    ur: 'بنو ہاشم تعلیمی مشن',
  },
  foundation: {
    en: 'Banu Hashim Welfare Foundation',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન',
    ur: 'بنو ہاشم ویلفیئر فاؤنڈیشن',
  },
  location: {
    en: 'Anand, Gujarat',
    gu: 'આણંદ, ગુજરાત',
    ur: 'آنند، گجرات',
  },
  managedLine: {
    en: 'Managed by Banu Hashim Welfare Foundation · Anand, Gujarat',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત · આણંદ, ગુજરાત',
    ur: 'بنو ہاشم ویلفیئر فاؤنڈیشن کے زیر اہتمام · آنند، گجرات',
  },
  heroHeadlineLine1: {
    en: 'Knowledge for Today.',
    gu: 'આજ માટે જ્ઞાન.',
    ur: 'آج کے لیے علم۔',
  },
  heroHeadlineLine2: {
    en: 'Values for Life.',
    gu: 'જીવન માટે મૂલ્યો.',
    ur: 'زندگی کے لیے اقدار۔',
  },
  heroHeadlineLine3: {
    en: 'Progress for Generations.',
    gu: 'પેઢીઓ માટે પ્રગતિ.',
    ur: 'نسلوں کے لیے ترقی۔',
  },
  heroLead: {
    en: 'We believe that an educated generation is the foundation of a stronger society.',
    gu: 'અમે માનીએ છીએ કે શિક્ષિત પેઢી એ મજબૂત સમાજનો પાયો છે.',
    ur: 'ہمارا یقین ہے کہ ایک تعلیم یافتہ نسل ہی مضبوط معاشرے کی بنیاد ہے۔',
  },
  heroBody: {
    en: 'Banu Hashim Talimi Mission is dedicated to promoting education, nurturing young minds, preserving religious and cultural heritage, encouraging intellectual development and strengthening community welfare. Through knowledge, guidance, awareness and collective responsibility, we aim to create opportunities that help individuals and communities grow.',
    gu: 'બનુ હાશિમ તાલીમી મિશન શિક્ષણને પ્રોત્સાહન આપવા, યુવા મનને ઘડવા, ધાર્મિક અને સાંસ્કૃતિક વારસાના સંરક્ષણ, બૌદ્ધિક વિકાસ અને સમાજ કલ્યાણને મજબૂત બનાવવા સમર્પિત છે. જ્ઞાન, માર્ગદર્શન, જાગૃતિ અને સામૂહિક જવાબદારી દ્વારા અમે વ્યક્તિઓ અને સમાજના વિકાસ માટે તકો ઊભી કરવા પ્રયત્નશીલ છીએ.',
    ur: 'بنو ہاشم تعلیمی مشن تعلیم کے فروغ، نئی نسل کی ذہن سازی، دینی و ثقافتی ورثے کے تحفظ، فکری ترقی اور سماجی فلاح کو مضبوط بنانے کے لیے وقف ہے۔ علم، رہنمائی، آگہی اور اجتماعی ذمہ داری کے ذریعے ہم ایسے مواقع پیدا کرنے کے لیے کوشاں ہیں جو افراد اور معاشرے کو آگے بڑھنے میں مدد دیں۔',
  },
  positioningTagline: {
    en: 'Nurturing Minds. Strengthening Values. Empowering Generations.',
    gu: 'મનનું ઘડતર. મૂલ્યોની મજબૂતી. પેઢીઓનું સશક્તિકરણ.',
    ur: 'ذہنوں کی آبیاری۔ اقدار کی مضبوطی۔ نسلوں کا استحکام۔',
  },
  positioningBody: {
    en: 'An educational and social initiative dedicated to promoting Deeni and Dunyavi education, nurturing intellectual development, preserving religious and cultural heritage, and encouraging collective progress through knowledge, awareness and service.',
    gu: 'દીની અને દુન્યવી શિક્ષણને પ્રોત્સાહન આપવા, બૌદ્ધિક વિકાસને પોષવા, ધાર્મિક અને સાંસ્કૃતિક વારસાનું જતન કરવા અને જ્ઞાન, જાગૃતિ તથા સેવા દ્વારા સામૂહિક પ્રગતિને પ્રેરિત કરવા માટે સમર્પિત એક શૈક્ષણિક અને સામાજિક પહેલ.',
    ur: 'دینی و عصری تعلیم کے فروغ، فکری نشوونما، دینی و ثقافتی ورثے کے تحفظ اور علم، آگہی و خدمت کے ذریعے اجتماعی ترقی کے لیے وقف ایک تعلیمی اور سماجی پہل۔',
  },
  valuesBanner: {
    en: 'Education · Awareness · Service · Community Progress',
    gu: 'શિક્ષણ · જાગૃતિ · સેવા · સમાજની પ્રગતિ',
    ur: 'تعلیم · آگہی · خدمت · معاشرے کی ترقی',
  },
  phones: [
    { raw: '8487018278', display: '+91 84870 18278' },
    { raw: '9428179547', display: '+91 94281 79547' },
  ],
};

export const ABOUT = {
  eyebrow: { en: 'About Us', gu: 'અમારો પરિચય', ur: 'ہمارا تعارف' },
  heading: {
    en: 'An Initiative Built Around Knowledge, Values and Community Progress',
    gu: 'જ્ઞાન, મૂલ્યો અને સમાજની પ્રગતિ પર આધારિત પહેલ',
    ur: 'علم، اقدار اور معاشرے کی ترقی پر مبنی ایک تعلیمی پہل',
  },
  paragraphs: [
    {
      en: 'Banu Hashim Talimi Mission is an educational and social initiative managed by Banu Hashim Welfare Foundation, based in Anand, Gujarat.',
      gu: 'બનુ હાશિમ તાલીમી મિશન એ આણંદ, ગુજરાત સ્થિત બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત એક શૈક્ષણિક અને સામાજિક પહેલ છે.',
      ur: 'بنو ہاشم تعلیمی مشن ایک تعلیمی اور سماجی پہل ہے جو آنند، گجرات میں بنو ہاشم ویلفیئر فاؤنڈیشن کے زیر اہتمام کام کر رہی ہے۔',
    },
    {
      en: 'Our purpose is to encourage a culture of learning that goes beyond textbooks and classrooms. We believe education should develop understanding, strengthen character, build confidence and prepare individuals to contribute positively to society.',
      gu: 'અમારો ઉદ્દેશ્ય પાઠ્યપુસ્તકો અને વર્ગખંડોથી આગળ વધીને શિક્ષણની એવી સંસ્કૃતિને પ્રોત્સાહન આપવાનો છે જે સમજણ વિકસાવે, ચારિત્ર્ય મજબૂત બનાવે, આત્મવિશ્વાસ કેળવે અને સમાજમાં સકારાત્મક યોગદાન આપવા તૈયાર કરે.',
      ur: 'ہمارا مقصد نصابی کتابوں اور کلاس رومز سے آگے بڑھ کر سیکھنے کی ایسی فضا کو فروغ دینا ہے جو فہم و شعور بڑھائے، کردار مضبوط کرے، اعتماد پیدا کرے اور افراد کو معاشرے میں مثبت کردار ادا کرنے کے قابل بنائے۔',
    },
    {
      en: 'We recognise the importance of both Deeni (religious) and Dunyavi (contemporary) education, alongside historical awareness, language, intellectual growth and social responsibility.',
      gu: 'અમે ઐતિહાસિક જાગૃતિ, ભાષા, બૌદ્ધિક વિકાસ અને સામાજિક જવાબદારીની સાથે દીની (ધાર્મિક) અને દુન્યવી (આધુનિક) બંને શિક્ષણના મહત્વને સ્વીકારીએ છીએ.',
      ur: 'ہم تاریخی آگہی، زبان، فکری ترقی اور سماجی ذمہ داری کے ساتھ دینی اور دنیاوی دونوں طرح کی تعلیم کی اہمیت کو تسلیم کرتے ہیں۔',
    },
    {
      en: 'Our mission brings together educators, religious scholars, students, families, institutions and community members around a common purpose: making education and awareness an integral part of community progress.',
      gu: 'અમારું મિશન શિક્ષકો, ધાર્મિક વિદ્વાનો, વિદ્યાર્થીઓ, પરિવારો, સંસ્થાઓ અને સમાજના સભ્યોને એક સામાન્ય ઉદ્દેશ્ય સાથે જોડે છે: શિક્ષણ અને જાગૃતિને સમાજની પ્રગતિનો અભિન્ન ભાગ બનાવવો.',
      ur: 'ہمارا مشن اساتذہ، علماء کرام، طلباء، خاندانوں، تعلیمی اداروں اور اہل معاشرہ کو ایک مشترکہ مقصد کے تحت جوڑتا ہے تاکہ تعلیم اور آگہی معاشرے کی ترقی کا لازمی حصہ بن سکیں۔',
    },
  ],
};

export const VISION = {
  eyebrow: { en: 'Our Vision', gu: 'અમારું વિઝન', ur: 'ہمارا وژن' },
  heading: {
    en: 'A Knowledgeable, Educated and Empowered Generation',
    gu: 'એક જ્ઞાની, શિક્ષિત અને સશક્ત પેઢી',
    ur: 'ایک باعلم، تعلیم یافتہ اور بااختیار نسل',
  },
  body: {
    en: 'To build a society where education, awareness, strong values and cultural understanding guide the development of future generations.',
    gu: 'એવા સમાજનું નિર્માણ કરવું જ્યાં શિક્ષણ, જાગૃતિ, મજબૂત મૂલ્યો અને સાંસ્કૃતિક સમજણ આવનારી પેઢીઓના વિકાસને માર્ગદર્શન આપે.',
    ur: 'ایسے معاشرے کی تعمیر جہاں تعلیم، آگہی، مضبوط اقدار اور ثقافتی شعور آنے والی نسلوں کی تربیت اور ترقی کی رہنمائی کریں۔',
  },
  secondary: {
    en: 'We envision a community in which every individual is encouraged to learn, think, develop their abilities, understand their heritage and contribute meaningfully to society.',
    gu: 'અમે એવા સમાજની કલ્પના કરીએ છીએ જેમાં દરેક વ્યક્તિને શીખવા, વિચારવા, પોતાની ક્ષમતાઓ વિકસાવવા, પોતાના વારસાને સમજવા અને સમાજમાં અર્થપૂર્ણ યોગદાન આપવા માટે પ્રોત્સાહન મળે.',
    ur: 'ہم ایک ایسے معاشرے کا خواب دیکھتے ہیں جس میں ہر فرد کو سیکھنے، سوچنے، اپنی صلاحیتوں کو نکھارنے، اپنے ورثے کو سمجھنے اور معاشرے کی تعمیر میں بامقصد حصہ ڈالنے کی ترغیب ملے۔',
  },
};

export const MISSION = {
  eyebrow: { en: 'Our Mission', gu: 'અમારું મિશન', ur: 'ہمارا مشن' },
  heading: {
    en: 'Turning Educational Purpose Into Meaningful Progress',
    gu: 'શૈક્ષણિક ઉદ્દેશ્યને અર્થપૂર્ણ પ્રગતિમાં પરિવર્તિત કરવો',
    ur: 'تعلیمی مقصد کو بامقصد ترقی میں تبدیل کرنا',
  },
  intro: {
    en: 'These commitments reflect the documented objectives guiding our long-term educational and community direction:',
    gu: 'આ પ્રતિબદ્ધતાઓ અમારા દીર્ઘકાલીન શૈક્ષણિક અને સામાજિક ઉદ્દેશ્યોને દર્શાવે છે:',
    ur: 'یہ عزم ہمارے طویل المدتی تعلیمی اور سماجی اہداف کی عکاسی کرتا ہے:',
  },
  commitments: [
    {
      en: 'Encourage Deeni and Dunyavi education among the younger generation.',
      gu: 'નવી પેઢીમાં દીની અને દુન્યવી શિક્ષણને પ્રોત્સાહન આપવું.',
      ur: 'نئی نسل میں دینی اور دنیاوی تعلیم کے فروغ کی حوصلہ افزائی کرنا۔',
    },
    {
      en: 'Promote access to educational opportunities for deserving and financially disadvantaged students.',
      gu: 'જરૂરિયાતમંદ અને આર્થિક રીતે નબળા વિદ્યાર્થીઓ માટે શૈક્ષણિક તકોને પ્રોત્સાહન આપવું.',
      ur: 'مستحق اور معاشی طور پر کمزور طلباء کے لیے تعلیمی مواقع تک رسائی کو فروغ دینا۔',
    },
    {
      en: 'Develop intellectual abilities, knowledge and self-confidence.',
      gu: 'બૌદ્ધિક ક્ષમતાઓ, જ્ઞાન અને આત્મવિશ્વાસનો વિકાસ કરવો.',
      ur: 'طلباء کی فکری صلاحیتوں، علم اور خود اعتمادی کو فروغ دینا۔',
    },
    {
      en: 'Strengthen awareness of Islamic teachings, Seerat and history.',
      gu: 'ઇસ્લામિક શિક્ષણ, સીરત અને ઇતિહાસ પ્રત્યેની જાગૃતિ મજબૂત બનાવવી.',
      ur: 'اسلامی تعلیمات، سیرت طیبہ اور تاریخ کے شعور کو مضبوط بنانا۔',
    },
    {
      en: 'Preserve and promote Urdu language and cultural heritage.',
      gu: 'ઉર્દૂ ભાષા અને સાંસ્કૃતિક વારસાનું સંરક્ષણ અને પ્રસાર કરવો.',
      ur: 'اردو زبان اور ثقافتی ورثے کے تحفظ اور فروغ کے لیے کام کرنا۔',
    },
    {
      en: 'Encourage educators, educational institutions and welfare organisations to work together.',
      gu: 'શિક્ષકો, શૈક્ષણિક સંસ્થાઓ અને સમાજ કલ્યાણ સંસ્થાઓને સાથે મળીને કામ કરવા પ્રોત્સાહન આપવું.',
      ur: 'اساتذہ، تعلیمی اداروں اور فلاحی تنظیموں کو باہمی تعاون کی طرف مائل کرنا۔',
    },
    {
      en: 'Develop a culture of learning, service, cooperation and social responsibility.',
      gu: 'શીખવાની, સેવાની, સહકારની અને સામાજિક જવાબદારીની સંસ્કૃતિ વિકસાવવી.',
      ur: 'تعلیم، خدمت، تعاون اور سماجی ذمہ داری کی صحت مند روایت کو پروان چڑھانا۔',
    },
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'education',
    icon: 'graduation',
    title: { en: 'Education', gu: 'શિક્ષણ', ur: 'تعلیم' },
    description: {
      en: 'Education is the foundation of personal development and social progress. We encourage learning that develops knowledge, understanding and the ability to make informed decisions.',
      gu: 'શિક્ષણ એ વ્યક્તિગત વિકાસ અને સામાજિક પ્રગતિનો પાયો છે. અમે એવા શિક્ષણને પ્રોત્સાહન આપીએ છીએ જે જ્ઞાન, સમજણ અને યોગ્ય નિર્ણય લેવાની ક્ષમતા વિકસાવે.',
      ur: 'تعلیم ذاتی ترقی اور سماجی پیش رفت کی بنیاد ہے۔ ہم ایسے علم کو فروغ دیتے ہیں جو بصیرت، سمجھ بوجھ اور درست فیصلے کرنے کی صلاحیت پیدا کرے۔',
    },
  },
  {
    id: 'islamic-values',
    icon: 'book',
    title: { en: 'Islamic Values & Understanding', gu: 'ઇસ્લામિક મૂલ્યો અને સમજણ', ur: 'اسلامی اقدار اور فہم' },
    description: {
      en: 'We promote religious awareness, understanding of Seerat and Islamic history, and learning rooted in meaningful values.',
      gu: 'અમે ધાર્મિક જાગૃતિ, સીરત અને ઇસ્લામિક ઇતિહાસની સમજણ તથા અર્થપૂર્ણ મૂલ્યો પર આધારિત શિક્ષણને પ્રોત્સાહન આપીએ છીએ.',
      ur: 'ہم دینی آگہی، سیرت نبوی اور اسلامی تاریخ کی سمجھ کے ساتھ باوقار اقدار پر مبنی تعلیم کو فروغ دیتے ہیں۔',
    },
  },
  {
    id: 'intellectual',
    icon: 'brain',
    title: { en: 'Knowledge & Intellectual Development', gu: 'જ્ઞાન અને બૌદ્ધિક વિકાસ', ur: 'علم اور فکری نشوونما' },
    description: {
      en: 'We believe every individual has potential. Our purpose is to encourage curiosity, independent thinking, learning and the development of abilities.',
      gu: 'અમે માનીએ છીએ કે દરેક વ્યક્તિમાં ક્ષમતા રહેલી છે. અમારો ઉદ્દેશ્ય જિજ્ઞાસા, સ્વતંત્ર વિચારસરણી, શિક્ષણ અને પ્રતિભાના વિકાસને પ્રોત્સાહિત કરવાનો છે.',
      ur: 'ہم سمجھتے ہیں کہ ہر فرد میں صلاحیت پوشیدہ ہے۔ ہمارا مقصد جستجو، آزادانہ فکر، مسلسل مطالعہ اور صلاحیتوں کی نشوونما ہے۔',
    },
  },
  {
    id: 'language',
    icon: 'feather',
    title: { en: 'Language & Heritage', gu: 'ભાષા અને વારસો', ur: 'زبان اور ورثہ' },
    description: {
      en: 'We recognise the importance of preserving Urdu and appreciating the history, language and heritage that connect generations.',
      gu: 'અમે ઉર્દૂ ભાષાના સંરક્ષણ અને પેઢીઓને જોડતા ઇતિહાસ, ભાષા તથા વારસાના સન્માનના મહત્વને સ્વીકારીએ છીએ.',
      ur: 'ہم اردو زبان کے تحفظ اور اس تاریخ و ثقافتی ورثے کی قدر کو اہمیت دیتے ہیں جو نسلوں کو آپس میں جوڑے رکھتا ہے۔',
    },
  },
  {
    id: 'opportunity',
    icon: 'scale',
    title: { en: 'Equality of Opportunity', gu: 'તકની સમાનતા', ur: 'یکساں مواقع' },
    description: {
      en: 'We believe deserving students should receive encouragement and educational support regardless of their financial circumstances.',
      gu: 'અમે માનીએ છીએ કે યોગ્ય અને મહેનતુ વિદ્યાર્થીઓને તેમની આર્થિક પરિસ્થિતિથી પર રહીને પ્રોત્સાહન અને શૈક્ષણિક સહયોગ મળવો જોઈએ.',
      ur: 'ہمارا یقین ہے کہ مستحق طلباء کو ان کی معاشی حالت سے قطع نظر حوصلہ افزائی اور تعلیمی سرپرستی حاصل ہونی چاہیے۔',
    },
  },
  {
    id: 'responsibility',
    icon: 'users',
    title: { en: 'Community Responsibility', gu: 'સામાજિક જવાબદારી', ur: 'سماجی ذمہ داری' },
    description: {
      en: 'We believe progress is a shared responsibility. Educators, families, institutions and individuals all have a role in strengthening society.',
      gu: 'અમે માનીએ છીએ કે પ્રગતિ એ સામૂહિક જવાબદારી છે. સમાજને મજબૂત બનાવવામાં શિક્ષકો, પરિવારો, સંસ્થાઓ અને વ્યક્તિઓ સૌની મહત્વપૂર્ણ ભૂમિકા છે.',
      ur: 'ہم مانتے ہیں کہ ترقی ایک مشترکہ ذمہ داری ہے۔ اساتذہ، والدین، ادارے اور افراد سبھی معاشرے کو مضبوط بنانے میں اہم کردار رکھتے ہیں۔',
    },
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'educational-development',
    number: '01',
    image: '/focus-education.jpg',
    imageAlt: 'Quiet sunlit study desk with hardcover books and brass pen',
    title: { en: 'Educational Development', gu: 'શૈક્ષણિક વિકાસ', ur: 'تعلیمی ترقی' },
    description: {
      en: 'Encouraging academic growth, guidance and educational assistance for deserving students.',
      gu: 'જરૂરિયાતમંદ અને યોગ્ય વિદ્યાર્થીઓ માટે શૈક્ષણિક વૃદ્ધિ, માર્ગદર્શન અને શૈક્ષણિક સહાયને પ્રોત્સાહન આપવું.',
      ur: 'مستحق طلباء کی تعلیمی ترقی، رہنمائی اور تعلیمی معاونت کے فروغ کا عزم۔',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
      ur: 'مستقل ہدف',
    },
  },
  {
    id: 'deeni-dunyavi',
    number: '02',
    image: '/focus-deeni-dunyavi.jpg',
    imageAlt: 'Carved wooden rehal beside contemporary books and brass astrolabe',
    title: { en: 'Deeni & Dunyavi Education', gu: 'દીની અને દુન્યવી શિક્ષણ', ur: 'دینی اور دنیاوی تعلیم' },
    description: {
      en: 'Bringing religious and contemporary learning together to encourage well-rounded development.',
      gu: 'સર્વાંગી વિકાસને પ્રોત્સાહિત કરવા માટે ધાર્મિક અને આધુનિક શિક્ષણને એકસાથે જોડવું.',
      ur: 'ہمہ جہت ترقی کے لیے دینی اور عصری علوم کو یکجا کر کے آگے بڑھانا۔',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
      ur: 'مستقل ہدف',
    },
  },
  {
    id: 'language-heritage',
    number: '03',
    image: '/focus-heritage.jpg',
    imageAlt: 'Antique manuscripts with bamboo reed qalam and emerald inkwell',
    title: { en: 'Language & Cultural Heritage', gu: 'ભાષા અને સાંસ્કૃતિક વારસો', ur: 'زبان اور ثقافتی ورثہ' },
    description: {
      en: 'Encouraging Urdu learning, historical understanding and cultural awareness.',
      gu: 'ઉર્દૂ ભાષાના અભ્યાસ, ઐતિહાસિક સમજણ અને સાંસ્કૃતિક જાગૃતિને પ્રોત્સાહન આપવું.',
      ur: 'اردو زبان کے مطالعہ، تاریخی شعور اور ثقافتی آگہی کی حوصلہ افزائی۔',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
      ur: 'مستقل ہدف',
    },
  },
  {
    id: 'student-potential',
    number: '04',
    image: '/focus-guidance.jpg',
    imageAlt: 'Sunlit library reading nook with wooden shelves and emerald cushions',
    title: { en: 'Student Potential & Guidance', gu: 'વિદ્યાર્થી ક્ષમતા અને માર્ગદર્શન', ur: 'صلاحیتوں کا نکھار اور رہنمائی' },
    description: {
      en: 'Creating an encouraging environment where young people can discover and develop their abilities.',
      gu: 'એવું પ્રોત્સાહક વાતાવરણ ઊભું કરવું જ્યાં યુવાનો પોતાની ક્ષમતાઓને ઓળખી અને વિકસાવી શકે.',
      ur: 'ایسا حوصلہ افزا ماحول فراہم کرنا جہاں نوجوان اپنی صلاحیتوں کو پہچان کر نکھار سکیں۔',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
      ur: 'مستقل ہدف',
    },
  },
  {
    id: 'community-development',
    number: '05',
    image: '/focus-community.jpg',
    imageAlt: 'Serene Indo-Islamic courtyard pavilion surrounded by morning greenery',
    title: { en: 'Community Development', gu: 'સમાજનો વિકાસ', ur: 'سماجی ترقی اور تعاون' },
    description: {
      en: 'Supporting cooperation between educators, institutions, volunteers and organisations working towards social welfare.',
      gu: 'સમાજ કલ્યાણ માટે કાર્યરત શિક્ષકો, સંસ્થાઓ, સ્વયંસેવકો અને સંગઠનો વચ્ચે સહકારને સમર્થન આપવું.',
      ur: 'سماجی فلاح کے لیے کام کرنے والے اساتذہ، اداروں، رضاکاروں اور تنظیموں کے باہمی تعاون کی سرپرستی۔',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
      ur: 'مستقل ہدف',
    },
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: 'students',
    title: { en: 'Students', gu: 'વિદ્યાર્થીઓ', ur: 'طلباء و طالبات' },
    description: {
      en: 'Encouraging learning, confidence, knowledge and personal development.',
      gu: 'શિક્ષણ, આત્મવિશ્વાસ, જ્ઞાન અને વ્યક્તિગત વિકાસને પ્રોત્સાહન આપવું.',
      ur: 'تعلیم، اعتماد، علم اور شخصیت سازی کی حوصلہ افزائی۔',
    },
  },
  {
    id: 'parents',
    title: { en: 'Parents and Families', gu: 'માતાપિતા અને પરિવારો', ur: 'والدین اور خاندان' },
    description: {
      en: 'Building greater awareness of the importance of education and the development of young people.',
      gu: 'શિક્ષણના મહત્વ અને યુવા પેઢીના વિકાસ પ્રત્યે વધુ જાગૃતિ કેળવવી.',
      ur: 'تعلیم کی اہمیت اور بچوں کی ہمہ جہت تربیت سے متعلق شعور اجاگر کرنا۔',
    },
  },
  {
    id: 'teachers',
    title: { en: 'Teachers and Educators', gu: 'શિક્ષકો અને અધ્યાપકો', ur: 'اساتذہ کرام' },
    description: {
      en: 'Recognising the importance of their knowledge, guidance and contribution.',
      gu: 'તેમના જ્ઞાન, માર્ગદર્શન અને યોગદાનના મહત્વનું સન્માન કરવું.',
      ur: 'ان کے علم، رہنمائی اور تعلیمی خدمات کا اعتراف اور احترام۔',
    },
  },
  {
    id: 'scholars',
    title: { en: 'Religious Scholars', gu: 'ધાર્મિક વિદ્વાનો અને ઉલેમા', ur: 'علماء کرام' },
    description: {
      en: 'Encouraging collaboration in religious education and awareness.',
      gu: 'ધાર્મિક શિક્ષણ અને જાગૃતિમાં સહયોગને પ્રોત્સાહન આપવું.',
      ur: 'دینی تعلیم اور فکری آگہی کے لیے باہمی تعاون کا فروغ۔',
    },
  },
  {
    id: 'institutions',
    title: { en: 'Educational Institutions', gu: 'શૈક્ષણિક સંસ્થાઓ', ur: 'تعلیمی ادارے' },
    description: {
      en: 'Supporting cooperation around learning, student development and educational improvement.',
      gu: 'શિક્ષણ, વિદ્યાર્થી વિકાસ અને શૈક્ષણિક સુધારણા માટે સહકારને સમર્થન આપવું.',
      ur: 'تعلیم، طلباء کی ترقی اور معیار تعلیم کی بہتری کے لیے مشترکہ کاوشیں۔',
    },
  },
  {
    id: 'volunteers',
    title: { en: 'Volunteers and Well-Wishers', gu: 'સ્વયંસેવકો અને શુભેચ્છકો', ur: 'رضاکار اور خیر خواہ حضرات' },
    description: {
      en: 'Providing opportunities to contribute knowledge, time and skills towards meaningful community objectives.',
      gu: 'અર્થપૂર્ણ સામાજિક ઉદ્દેશ્યો માટે જ્ઞાન, સમય અને કૌશલ્યના યોગદાનની તકો પૂરી પાડવી.',
      ur: 'علم، وقت اور مہارتوں کے ذریعے بامقصد سماجی خدمات میں حصہ ڈالنے کے مواقع۔',
    },
  },
  {
    id: 'organisations',
    title: { en: 'Community Organisations', gu: 'સામાજિક સંસ્થાઓ', ur: 'سماجی و فلاحی تنظیمیں' },
    description: {
      en: 'Encouraging partnerships that strengthen education and social welfare.',
      gu: 'શિક્ષણ અને સમાજ કલ્યાણને મજબૂત બનાવતી ભાગીદારીઓને પ્રોત્સાહન આપવું.',
      ur: 'تعلیم اور سماجی فلاح کو مضبوط بنانے والی شراکت داری کا فروغ۔',
    },
  },
];

export const PHILOSOPHY_POINTS: PhilosophyPoint[] = [
  {
    number: '01',
    lead: { en: 'Knowledge', gu: 'જ્ઞાન', ur: 'علم' },
    detail: { en: 'to understand the world.', gu: 'દુનિયાને સમજવા માટે.', ur: 'دنیا کو سمجھنے کے لیے۔' },
  },
  {
    number: '02',
    lead: { en: 'Values', gu: 'મૂલ્યો', ur: 'اقدار' },
    detail: { en: 'to make responsible decisions.', gu: 'જવાબદાર નિર્ણયો લેવા માટે.', ur: 'ذمہ دارانہ فیصلے کرنے کے لیے۔' },
  },
  {
    number: '03',
    lead: { en: 'Confidence', gu: 'આત્મવિશ્વાસ', ur: 'اعتماد' },
    detail: {
      en: 'to recognise and develop personal abilities.',
      gu: 'પોતાની ક્ષમતાઓને ઓળખવા અને વિકસાવવા માટે.',
      ur: 'اپنی صلاحیتوں کو پہچاننے اور نکھارنے کے لیے۔',
    },
  },
  {
    number: '04',
    lead: { en: 'Awareness', gu: 'જાગૃતિ', ur: 'آگہی' },
    detail: {
      en: 'to understand history, culture and society.',
      gu: 'ઇતિહાસ, સંસ્કૃતિ અને સમાજને સમજવા માટે.',
      ur: 'تاریخ، ثقافت اور معاشرے کو جاننے کے لیے۔',
    },
  },
  {
    number: '05',
    lead: { en: 'Responsibility', gu: 'જવાબદારી', ur: 'ذمہ داری' },
    detail: {
      en: 'to contribute towards the well-being of others.',
      gu: 'અન્યોના કલ્યાણમાં યોગદાન આપવા માટે.',
      ur: 'دوسروں کی بھلائی میں حصہ ڈالنے کے لیے۔',
    },
  },
];

export const TEAM_ENTRIES: TeamEntry[] = [
  {
    id: 1,
    name: { en: 'Maulana Samir Sahab', gu: 'મૌલાના સમીર સાહેબ', ur: 'مولانا سمیر صاحب' },
    role: { en: 'Patron (Sarparast)', gu: 'સરપરસ્ત', ur: 'سرپرست' },
    roleType: 'patron',
    bio: {
      en: 'Patron and guiding voice of Banu Hashim Talimi Mission. The initiative was established under his counsel, and every strategic step is guided through consultation with him.',
      gu: 'બનુ હાશિમ તાલીમી મિશનના સરપરસ્ત અને દુઆગો. જેમના મશવરાથી આ ટીમની સ્થાપના કરવામાં આવી છે અને દરેક કાર્ય તેમના માર્ગદર્શનથી આગળ વધે છે.',
      ur: 'بنو ہاشم تعلیمی مشن کے سرپرست اور دعا گو، جن کے مشورے سے اس ٹیم کا قیام عمل میں آیا اور تمام امور انہی کی رہنمائی میں انجام دیے جاتے ہیں۔',
    },
  },
  {
    id: 2,
    name: { en: 'Maulana Mohammad Sarsawala', gu: 'મૌલાના મોહમ્મદ સારસાવાળા', ur: 'مولانا محمد سارسہ والا' },
    role: { en: 'Convener (Sanchalak)', gu: 'સંચાલક', ur: 'معتمد و ناظم' },
    roleType: 'convener',
    bio: {
      en: 'Convener and coordinator overseeing the mission’s ongoing direction, institutional coordination, and community outreach.',
      gu: 'બનુ હાશિમ તાલીમી મિશનના સંચાલક અને સંયોજક.',
      ur: 'بنو ہاشم تعلیمی مشن کے ناظم، رابطہ کار اور تعلیمی سرگرمیوں کے نگراں۔',
    },
  },
  {
    id: 3,
    name: { en: 'Hafiz Asim Sahab', gu: 'હાફિઝ આસિમ સાહેબ', ur: 'حافظ عاصم صاحب' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Quba, contributing scholarly guidance.', gu: 'મસ્જિદે કુબાના ઈમામ સાહેબ.', ur: 'مسجد قباء کے امام اور دینی رہنما۔' },
    institution: { en: 'Masjid-e-Quba, Gamdi, Anand', gu: 'મસ્જિદે કુબા, ગામડી, આણંદ', ur: 'مسجد قباء، گامڈی، آنند' },
  },
  {
    id: 4,
    name: { en: 'Maulana Aamir Sahab (Mattha Wala)', gu: 'મૌલાના આમિર સાહેબ (મઠ્ઠા વાળા)', ur: 'مولانا عامر صاحب (مٹھا والا)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Rayyan, supporting religious education.', gu: 'મસ્જિદે રય્યાનના ઈમામ સાહેબ.', ur: 'مسجد ریان کے امام اور دینی تعلیم کے معاون۔' },
    institution: { en: 'Masjid-e-Rayyan, Nanikhodiyar, Anand', gu: 'મસ્જિદે રય્યાન, નાની ખોડિયાર, આણંદ', ur: 'مسجد ریان، نانی کھوڈیار، آنند' },
  },
  {
    id: 5,
    name: { en: 'Maulana Javed Basri Sahab', gu: 'મૌલાના જાવેદ બસરી સાહેબ', ur: 'مولانا جاوید بصری صاحب' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Sahaba, supporting community awareness.', gu: 'મસ્જિદે સહાબાના ઈમામ સાહેબ.', ur: 'مسجد صحابہ کے امام اور سماجی آگہی کے معاون۔' },
    institution: { en: 'Masjid-e-Sahaba, Nanikhodiyar, Anand', gu: 'મસ્જિદે સહાબા, નાની ખોડિયાર, આણંદ', ur: 'مسجد صحابہ، نانی کھوڈیار، آنند' },
  },
  {
    id: 6,
    name: { en: 'Maulana Khubaib Sahab (K.I. Rahmani)', gu: 'મૌલાના ખુબેબ સાહેબ (કે. આઈ. રહમાની)', ur: 'مولانا خبیب صاحب (کے۔ آئی۔ رحمانی)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Ayyub, Anand.', gu: 'મસ્જિદે ઐયુબના ઈમામ સાહેબ.', ur: 'مسجد ایوب، آنند کے امام۔' },
    institution: { en: 'Masjid-e-Ayyub, Anand', gu: 'મસ્જિદે ઐયુબ, આણંદ', ur: 'مسجد ایوب، آنند' },
  },
  {
    id: 7,
    name: { en: 'Hafiz Uzair Sahab', gu: 'હાફિઝ ઉઝેર સાહેબ', ur: 'حافظ عزیر صاحب' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Serving in religious education and duties at Masjid-e-Umar.', gu: 'મસ્જિદે ઉમરમાં દીની ખિદમત આપી રહ્યા છે.', ur: 'مسجد عمر میں دینی تعلیم اور خدمات انجام دے رہے ہیں۔' },
    institution: { en: 'Masjid-e-Umar, Gamdi, Anand', gu: 'મસ્જિદે ઉમર, ગામડી, આણંદ', ur: 'مسجد عمر، گامڈی، آنند' },
  },
  {
    id: 8,
    name: { en: 'Maulvi Abdus Samad Sahab (Tarapur)', gu: 'મૌલવી અબ્દુસ સમદ સાહેબ (તારાપુર)', ur: 'مولوی عبد الصمد صاحب (تاراپور)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Serving as an Urdu teacher at Aman High School, Tarapur.', gu: 'તારાપુરની અમન હાઈસ્કૂલમાં ઉર્દૂના અધ્યાપક તરીકે ફરજ બજાવે છે.', ur: 'تاراپور کے امن ہائی اسکول میں اردو کے استاد کی حیثیت سے خدمات انجام دے رہے ہیں۔' },
    institution: { en: 'Aman High School, Tarapur', gu: 'અમન હાઈસ્કૂલ, તારાપુર', ur: 'امن ہائی اسکول، تاراپور' },
  },
  {
    id: 9,
    name: { en: 'Rizwan Sir & Amin Sir', gu: 'રિઝવાન સર અને અમીન સર', ur: 'رضوان سر اور امین سر' },
    role: { en: 'Mission Members', gu: 'સદસ્ય', ur: 'اراکین مشن' },
    roleType: 'member',
    bio: { en: 'Renowned educators leading Success Tuition Classes in Anand for many years.', gu: 'વર્ષોથી સક્સેસ ટ્યુશન ક્લાસીસ ચલાવી રહેલા જાણીતા શિક્ષકો.', ur: 'کئی برسوں سے سکسس ٹیوشن کلاسز چلا رہے ممتاز اساتذہ۔' },
    institution: { en: 'Success Tuition Classes, Anand', gu: 'સક્સેસ ટ્યુશન ક્લાસીસ, આણંદ', ur: 'سکسس ٹیوشن کلاسز، آنند' },
  },
  {
    id: 10,
    name: { en: 'Ammar Sahab', gu: 'અમ્માર સાહેબ', ur: 'عمار صاحب' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Educator leading Aafiyat Tuition Classes, where the mission’s earliest student initiatives took root.', gu: 'આફિયત ટ્યુશન ક્લાસીસના સંચાલક અને પ્રારંભિક શૈક્ષણિક પહેલના સહયોગી.', ur: 'عافیت ٹیوشن کلاسز کے ذمہ دار، جہاں بنو ہاشم کی ابتدائی تعلیمی سرگرمیوں کا آغاز ہوا۔' },
    institution: { en: 'Aafiyat Tuition Classes, Anand', gu: 'આફિયત ટ્યુશન ક્લાસીસ, આણંદ', ur: 'عافیت ٹیوشن کلاسز، آنند' },
  },
  {
    id: 11,
    name: { en: 'Shakeel Sir Vahora', gu: 'શકીલ સર વ્હોરા', ur: 'شکیل سر وہورا' },
    role: { en: 'Mission Member', gu: 'સદસ્ય', ur: 'رکن مشن' },
    roleType: 'member',
    bio: { en: 'Dedicated educator serving at Anjuman High School, Bhalej.', gu: 'અંજુમન હાઈસ્કૂલ, ભાલેજ ખાતે શૈક્ષણિક સેવાઓ આપી રહ્યા છે.', ur: 'انجمن ہائی اسکول، بھالیج میں تعلیمی خدمات انجام دے رہے ہیں۔' },
    institution: { en: 'Anjuman High School, Bhalej', gu: 'અંજુમન હાઈસ્કૂલ, ભાલેજ', ur: 'انجمن ہائی اسکول، بھالیج' },
  },
  {
    id: 12,
    name: { en: 'Izhan Bhai (Dehmi Wala)', gu: 'ઈઝહાન ભાઈ (દેહમી વાળા)', ur: 'اذہان بھائی (دہمی والا)' },
    role: { en: 'Co-Founder & Trustee', gu: 'કો-ફાઉન્ડર અને ટ્રસ્ટી', ur: 'شریک بانی و ٹرسٹی' },
    roleType: 'member',
    bio: { en: 'Co-Founder Member of Banu Hashim Welfare Foundation and active trustee.', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશનના કો-ફાઉન્ડર મેમ્બર અને સક્રિય ટ્રસ્ટી.', ur: 'بنو ہاشم ویلفیئر فاؤنڈیشن کے شریک بانی اور فعال ٹرسٹی۔' },
    institution: { en: 'Banu Hashim Welfare Foundation', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન', ur: 'بنو ہاشم ویلفیئر فاؤنڈیشن' },
  },
  {
    id: 13,
    name: { en: 'Hafiz Aatir Sahab (Reliance Sports)', gu: 'હાફિઝ આતિર સાહેબ (રિલાયન્સ સ્પોર્ટ્સ)', ur: 'حافظ عاطر صاحب (ریلائنس اسپورٹس)' },
    role: { en: 'Trustee & Member', gu: 'ટ્રસ્ટી અને સદસ્ય', ur: 'ٹرسٹی و رکن' },
    roleType: 'member',
    bio: { en: 'Trust member of Banu Hashim Welfare Foundation supporting community initiatives.', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશનના ટ્રસ્ટ સભ્ય અને રિલાયન્સ સ્પોર્ટ્સ સાથે સંકળાયેલા.', ur: 'بنو ہاشم ویلفیئر فاؤنڈیشن کے ٹرسٹی اور ریلائنس اسپورٹس سے وابستہ فعال رکن۔' },
    institution: { en: 'Reliance Sports, Anand', gu: 'રિલાયન્સ સ્પોર્ટ્સ, આણંદ', ur: 'ریلائنس اسپورٹس، آنند' },
  },
];
