export type Lang = 'en' | 'gu';

export interface BilingualText {
  en: string;
  gu: string;
}

export interface CoreValue {
  id: string;
  icon: 'graduation' | 'book' | 'brain' | 'feather' | 'scale' | 'users';
  title: BilingualText;
  description: BilingualText;
}

export interface FocusArea {
  id: string;
  number: string;
  image: string;
  imageAlt: string;
  title: BilingualText;
  description: BilingualText;
  commitment: BilingualText;
}

export interface AudienceGroup {
  id: string;
  title: BilingualText;
  description: BilingualText;
}

export interface PhilosophyPoint {
  number: string;
  lead: BilingualText;
  detail: BilingualText;
}

export interface TeamEntry {
  id: number;
  name: BilingualText;
  role: BilingualText;
  roleType: 'patron' | 'convener' | 'member';
  bio: BilingualText;
  institution?: BilingualText;
}

export const BRAND = {
  name: {
    en: 'Banu Hashim Talimi Mission',
    gu: 'બનુ હાશિમ તાલીમી મિશન',
  },
  foundation: {
    en: 'Banu Hashim Welfare Foundation',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન',
  },
  location: {
    en: 'Anand, Gujarat',
    gu: 'આણંદ, ગુજરાત',
  },
  managedLine: {
    en: 'Managed by Banu Hashim Welfare Foundation · Anand, Gujarat',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત · આણંદ, ગુજરાત',
  },
  heroHeadlineLine1: {
    en: 'Knowledge for Today.',
    gu: 'આજ માટે જ્ઞાન.',
  },
  heroHeadlineLine2: {
    en: 'Values for Life.',
    gu: 'જીવન માટે મૂલ્યો.',
  },
  heroHeadlineLine3: {
    en: 'Progress for Generations.',
    gu: 'પેઢીઓ માટે પ્રગતિ.',
  },
  heroLead: {
    en: 'We believe that an educated generation is the foundation of a stronger society.',
    gu: 'અમે માનીએ છીએ કે શિક્ષિત પેઢી એ મજબૂત સમાજનો પાયો છે.',
  },
  heroBody: {
    en: 'Banu Hashim Talimi Mission is dedicated to promoting education, nurturing young minds, preserving religious and cultural heritage, encouraging intellectual development and strengthening community welfare. Through knowledge, guidance, awareness and collective responsibility, we aim to create opportunities that help individuals and communities grow.',
    gu: 'બનુ હાશિમ તાલીમી મિશન શિક્ષણને પ્રોત્સાહન આપવા, યુવા મનને ઘડવા, ધાર્મિક અને સાંસ્કૃતિક વારસાના સંરક્ષણ, બૌદ્ધિક વિકાસ અને સમાજ કલ્યાણને મજબૂત બનાવવા સમર્પિત છે. જ્ઞાન, માર્ગદર્શન, જાગૃતિ અને સામૂહિક જવાબદારી દ્વારા અમે વ્યક્તિઓ અને સમાજના વિકાસ માટે તકો ઊભી કરવા પ્રયત્નશીલ છીએ.',
  },
  positioningTagline: {
    en: 'Nurturing Minds. Strengthening Values. Empowering Generations.',
    gu: 'મનનું ઘડતર. મૂલ્યોની મજબૂતી. પેઢીઓનું સશક્તિકરણ.',
  },
  positioningBody: {
    en: 'An educational and social initiative dedicated to promoting Deeni and Dunyavi education, nurturing intellectual development, preserving religious and cultural heritage, and encouraging collective progress through knowledge, awareness and service.',
    gu: 'દીની અને દુન્યવી શિક્ષણને પ્રોત્સાહન આપવા, બૌદ્ધિક વિકાસને પોષવા, ધાર્મિક અને સાંસ્કૃતિક વારસાનું જતન કરવા અને જ્ઞાન, જાગૃતિ તથા સેવા દ્વારા સામૂહિક પ્રગતિને પ્રેરિત કરવા માટે સમર્પિત એક શૈક્ષણિક અને સામાજિક પહેલ.',
  },
  valuesBanner: {
    en: 'Education · Awareness · Service · Community Progress',
    gu: 'શિક્ષણ · જાગૃતિ · સેવા · સમાજની પ્રગતિ',
  },
  phones: [
    { raw: '8487018278', display: '+91 84870 18278' },
    { raw: '9428179547', display: '+91 94281 79547' },
  ],
};

export const ABOUT = {
  eyebrow: { en: 'About Us', gu: 'અમારો પરિચય' },
  heading: {
    en: 'An Initiative Built Around Knowledge, Values and Community Progress',
    gu: 'જ્ઞાન, મૂલ્યો અને સમાજની પ્રગતિ પર આધારિત પહેલ',
  },
  paragraphs: [
    {
      en: 'Banu Hashim Talimi Mission is an educational and social initiative managed by Banu Hashim Welfare Foundation, based in Anand, Gujarat.',
      gu: 'બનુ હાશિમ તાલીમી મિશન એ આણંદ, ગુજરાત સ્થિત બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત એક શૈક્ષણિક અને સામાજિક પહેલ છે.',
    },
    {
      en: 'Our purpose is to encourage a culture of learning that goes beyond textbooks and classrooms. We believe education should develop understanding, strengthen character, build confidence and prepare individuals to contribute positively to society.',
      gu: 'અમારો ઉદ્દેશ્ય પાઠ્યપુસ્તકો અને વર્ગખંડોથી આગળ વધીને શિક્ષણની એવી સંસ્કૃતિને પ્રોત્સાહન આપવાનો છે જે સમજણ વિકસાવે, ચારિત્ર્ય મજબૂત બનાવે, આત્મવિશ્વાસ કેળવે અને સમાજમાં સકારાત્મક યોગદાન આપવા તૈયાર કરે.',
    },
    {
      en: 'We recognise the importance of both Deeni (religious) and Dunyavi (contemporary) education, alongside historical awareness, language, intellectual growth and social responsibility.',
      gu: 'અમે ઐતિહાસિક જાગૃતિ, ભાષા, બૌદ્ધિક વિકાસ અને સામાજિક જવાબદારીની સાથે દીની (ધાર્મિક) અને દુન્યવી (આધુનિક) બંને શિક્ષણના મહત્વને સ્વીકારીએ છીએ.',
    },
    {
      en: 'Our mission brings together educators, religious scholars, students, families, institutions and community members around a common purpose: making education and awareness an integral part of community progress.',
      gu: 'અમારું મિશન શિક્ષકો, ધાર્મિક વિદ્વાનો, વિદ્યાર્થીઓ, પરિવારો, સંસ્થાઓ અને સમાજના સભ્યોને એક સામાન્ય ઉદ્દેશ્ય સાથે જોડે છે: શિક્ષણ અને જાગૃતિને સમાજની પ્રગતિનો અભિન્ન ભાગ બનાવવો.',
    },
  ],
};

export const VISION = {
  eyebrow: { en: 'Our Vision', gu: 'અમારું વિઝન' },
  heading: {
    en: 'A Knowledgeable, Educated and Empowered Generation',
    gu: 'એક જ્ઞાની, શિક્ષિત અને સશક્ત પેઢી',
  },
  body: {
    en: 'To build a society where education, awareness, strong values and cultural understanding guide the development of future generations.',
    gu: 'એવા સમાજનું નિર્માણ કરવું જ્યાં શિક્ષણ, જાગૃતિ, મજબૂત મૂલ્યો અને સાંસ્કૃતિક સમજણ આવનારી પેઢીઓના વિકાસને માર્ગદર્શન આપે.',
  },
  secondary: {
    en: 'We envision a community in which every individual is encouraged to learn, think, develop their abilities, understand their heritage and contribute meaningfully to society.',
    gu: 'અમે એવા સમાજની કલ્પના કરીએ છીએ જેમાં દરેક વ્યક્તિને શીખવા, વિચારવા, પોતાની ક્ષમતાઓ વિકસાવવા, પોતાના વારસાને સમજવા અને સમાજમાં અર્થપૂર્ણ યોગદાન આપવા માટે પ્રોત્સાહન મળે.',
  },
};

export const MISSION = {
  eyebrow: { en: 'Our Mission', gu: 'અમારું મિશન' },
  heading: {
    en: 'Turning Educational Purpose Into Meaningful Progress',
    gu: 'શૈક્ષણિક ઉદ્દેશ્યને અર્થપૂર્ણ પ્રગતિમાં પરિવર્તિત કરવો',
  },
  intro: {
    en: 'These commitments reflect the documented objectives guiding our long-term educational and community direction:',
    gu: 'આ પ્રતિબદ્ધતાઓ અમારા દીર્ઘકાલીન શૈક્ષણિક અને સામાજિક ઉદ્દેશ્યોને દર્શાવે છે:',
  },
  commitments: [
    {
      en: 'Encourage Deeni and Dunyavi education among the younger generation.',
      gu: 'નવી પેઢીમાં દીની અને દુન્યવી શિક્ષણને પ્રોત્સાહન આપવું.',
    },
    {
      en: 'Promote access to educational opportunities for deserving and financially disadvantaged students.',
      gu: 'જરૂરિયાતમંદ અને આર્થિક રીતે નબળા વિદ્યાર્થીઓ માટે શૈક્ષણિક તકોને પ્રોત્સાહન આપવું.',
    },
    {
      en: 'Develop intellectual abilities, knowledge and self-confidence.',
      gu: 'બૌદ્ધિક ક્ષમતાઓ, જ્ઞાન અને આત્મવિશ્વાસનો વિકાસ કરવો.',
    },
    {
      en: 'Strengthen awareness of Islamic teachings, Seerat and history.',
      gu: 'ઇસ્લામિક શિક્ષણ, સીરત અને ઇતિહાસ પ્રત્યેની જાગૃતિ મજબૂત બનાવવી.',
    },
    {
      en: 'Preserve and promote Urdu language and cultural heritage.',
      gu: 'ઉર્દૂ ભાષા અને સાંસ્કૃતિક વારસાનું સંરક્ષણ અને પ્રસાર કરવો.',
    },
    {
      en: 'Encourage educators, educational institutions and welfare organisations to work together.',
      gu: 'શિક્ષકો, શૈક્ષણિક સંસ્થાઓ અને સમાજ કલ્યાણ સંસ્થાઓને સાથે મળીને કામ કરવા પ્રોત્સાહન આપવું.',
    },
    {
      en: 'Develop a culture of learning, service, cooperation and social responsibility.',
      gu: 'શીખવાની, સેવાની, સહકારની અને સામાજિક જવાબદારીની સંસ્કૃતિ વિકસાવવી.',
    },
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'education',
    icon: 'graduation',
    title: { en: 'Education', gu: 'શિક્ષણ' },
    description: {
      en: 'Education is the foundation of personal development and social progress. We encourage learning that develops knowledge, understanding and the ability to make informed decisions.',
      gu: 'શિક્ષણ એ વ્યક્તિગત વિકાસ અને સામાજિક પ્રગતિનો પાયો છે. અમે એવા શિક્ષણને પ્રોત્સાહન આપીએ છીએ જે જ્ઞાન, સમજણ અને યોગ્ય નિર્ણય લેવાની ક્ષમતા વિકસાવે.',
    },
  },
  {
    id: 'islamic-values',
    icon: 'book',
    title: { en: 'Islamic Values & Understanding', gu: 'ઇસ્લામિક મૂલ્યો અને સમજણ' },
    description: {
      en: 'We promote religious awareness, understanding of Seerat and Islamic history, and learning rooted in meaningful values.',
      gu: 'અમે ધાર્મિક જાગૃતિ, સીરત અને ઇસ્લામિક ઇતિહાસની સમજણ તથા અર્થપૂર્ણ મૂલ્યો પર આધારિત શિક્ષણને પ્રોત્સાહન આપીએ છીએ.',
    },
  },
  {
    id: 'intellectual',
    icon: 'brain',
    title: { en: 'Knowledge & Intellectual Development', gu: 'જ્ઞાન અને બૌદ્ધિક વિકાસ' },
    description: {
      en: 'We believe every individual has potential. Our purpose is to encourage curiosity, independent thinking, learning and the development of abilities.',
      gu: 'અમે માનીએ છીએ કે દરેક વ્યક્તિમાં ક્ષમતા રહેલી છે. અમારો ઉદ્દેશ્ય જિજ્ઞાસા, સ્વતંત્ર વિચારસરણી, શિક્ષણ અને પ્રતિભાના વિકાસને પ્રોત્સાહિત કરવાનો છે.',
    },
  },
  {
    id: 'language',
    icon: 'feather',
    title: { en: 'Language & Heritage', gu: 'ભાષા અને વારસો' },
    description: {
      en: 'We recognise the importance of preserving Urdu and appreciating the history, language and heritage that connect generations.',
      gu: 'અમે ઉર્દૂ ભાષાના સંરક્ષણ અને પેઢીઓને જોડતા ઇતિહાસ, ભાષા તથા વારસાના સન્માનના મહત્વને સ્વીકારીએ છીએ.',
    },
  },
  {
    id: 'opportunity',
    icon: 'scale',
    title: { en: 'Equality of Opportunity', gu: 'તકની સમાનતા' },
    description: {
      en: 'We believe deserving students should receive encouragement and educational support regardless of their financial circumstances.',
      gu: 'અમે માનીએ છીએ કે યોગ્ય અને મહેનતુ વિદ્યાર્થીઓને તેમની આર્થિક પરિસ્થિતિથી પર રહીને પ્રોત્સાહન અને શૈક્ષણિક સહયોગ મળવો જોઈએ.',
    },
  },
  {
    id: 'responsibility',
    icon: 'users',
    title: { en: 'Community Responsibility', gu: 'સામાજિક જવાબદારી' },
    description: {
      en: 'We believe progress is a shared responsibility. Educators, families, institutions and individuals all have a role in strengthening society.',
      gu: 'અમે માનીએ છીએ કે પ્રગતિ એ સામૂહિક જવાબદારી છે. સમાજને મજબૂત બનાવવામાં શિક્ષકો, પરિવારો, સંસ્થાઓ અને વ્યક્તિઓ સૌની મહત્વપૂર્ણ ભૂમિકા છે.',
    },
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'educational-development',
    number: '01',
    image: '/focus-education.jpg',
    imageAlt: 'Quiet sunlit study desk with hardcover books and brass pen',
    title: { en: 'Educational Development', gu: 'શૈક્ષણિક વિકાસ' },
    description: {
      en: 'Encouraging academic growth, guidance and educational assistance for deserving students.',
      gu: 'જરૂરિયાતમંદ અને યોગ્ય વિદ્યાર્થીઓ માટે શૈક્ષણિક વૃદ્ધિ, માર્ગદર્શન અને શૈક્ષણિક સહાયને પ્રોત્સાહન આપવું.',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
    },
  },
  {
    id: 'deeni-dunyavi',
    number: '02',
    image: '/focus-deeni-dunyavi.jpg',
    imageAlt: 'Carved wooden rehal beside contemporary books and brass astrolabe',
    title: { en: 'Deeni & Dunyavi Education', gu: 'દીની અને દુન્યવી શિક્ષણ' },
    description: {
      en: 'Bringing religious and contemporary learning together to encourage well-rounded development.',
      gu: 'સર્વાંગી વિકાસને પ્રોત્સાહિત કરવા માટે ધાર્મિક અને આધુનિક શિક્ષણને એકસાથે જોડવું.',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
    },
  },
  {
    id: 'language-heritage',
    number: '03',
    image: '/focus-heritage.jpg',
    imageAlt: 'Antique manuscripts with bamboo reed qalam and emerald inkwell',
    title: { en: 'Language & Cultural Heritage', gu: 'ભાષા અને સાંસ્કૃતિક વારસો' },
    description: {
      en: 'Encouraging Urdu learning, historical understanding and cultural awareness.',
      gu: 'ઉર્દૂ ભાષાના અભ્યાસ, ઐતિહાસિક સમજણ અને સાંસ્કૃતિક જાગૃતિને પ્રોત્સાહન આપવું.',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
    },
  },
  {
    id: 'student-potential',
    number: '04',
    image: '/focus-guidance.jpg',
    imageAlt: 'Sunlit library reading nook with wooden shelves and emerald cushions',
    title: { en: 'Student Potential & Guidance', gu: 'વિદ્યાર્થી ક્ષમતા અને માર્ગદર્શન' },
    description: {
      en: 'Creating an encouraging environment where young people can discover and develop their abilities.',
      gu: 'એવું પ્રોત્સાહક વાતાવરણ ઊભું કરવું જ્યાં યુવાનો પોતાની ક્ષમતાઓને ઓળખી અને વિકસાવી શકે.',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
    },
  },
  {
    id: 'community-development',
    number: '05',
    image: '/focus-community.jpg',
    imageAlt: 'Serene Indo-Islamic courtyard pavilion surrounded by morning greenery',
    title: { en: 'Community Development', gu: 'સમાજનો વિકાસ' },
    description: {
      en: 'Supporting cooperation between educators, institutions, volunteers and organisations working towards social welfare.',
      gu: 'સમાજ કલ્યાણ માટે કાર્યરત શિક્ષકો, સંસ્થાઓ, સ્વયંસેવકો અને સંગઠનો વચ્ચે સહકારને સમર્થન આપવું.',
    },
    commitment: {
      en: 'Area of Commitment',
      gu: 'પ્રતિબદ્ધતાનું ક્ષેત્ર',
    },
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: 'students',
    title: { en: 'Students', gu: 'વિદ્યાર્થીઓ' },
    description: {
      en: 'Encouraging learning, confidence, knowledge and personal development.',
      gu: 'શિક્ષણ, આત્મવિશ્વાસ, જ્ઞાન અને વ્યક્તિગત વિકાસને પ્રોત્સાહન આપવું.',
    },
  },
  {
    id: 'parents',
    title: { en: 'Parents and Families', gu: 'માતાપિતા અને પરિવારો' },
    description: {
      en: 'Building greater awareness of the importance of education and the development of young people.',
      gu: 'શિક્ષણના મહત્વ અને યુવા પેઢીના વિકાસ પ્રત્યે વધુ જાગૃતિ કેળવવી.',
    },
  },
  {
    id: 'teachers',
    title: { en: 'Teachers and Educators', gu: 'શિક્ષકો અને અધ્યાપકો' },
    description: {
      en: 'Recognising the importance of their knowledge, guidance and contribution.',
      gu: 'તેમના જ્ઞાન, માર્ગદર્શન અને યોગદાનના મહત્વનું સન્માન કરવું.',
    },
  },
  {
    id: 'scholars',
    title: { en: 'Religious Scholars', gu: 'ધાર્મિક વિદ્વાનો અને ઉલેમા' },
    description: {
      en: 'Encouraging collaboration in religious education and awareness.',
      gu: 'ધાર્મિક શિક્ષણ અને જાગૃતિમાં સહયોગને પ્રોત્સાહન આપવું.',
    },
  },
  {
    id: 'institutions',
    title: { en: 'Educational Institutions', gu: 'શૈક્ષણિક સંસ્થાઓ' },
    description: {
      en: 'Supporting cooperation around learning, student development and educational improvement.',
      gu: 'શિક્ષણ, વિદ્યાર્થી વિકાસ અને શૈક્ષણિક સુધારણા માટે સહકારને સમર્થન આપવું.',
    },
  },
  {
    id: 'volunteers',
    title: { en: 'Volunteers and Well-Wishers', gu: 'સ્વયંસેવકો અને શુભેચ્છકો' },
    description: {
      en: 'Providing opportunities to contribute knowledge, time and skills towards meaningful community objectives.',
      gu: 'અર્થપૂર્ણ સામાજિક ઉદ્દેશ્યો માટે જ્ઞાન, સમય અને કૌશલ્યના યોગદાનની તકો પૂરી પાડવી.',
    },
  },
  {
    id: 'organisations',
    title: { en: 'Community Organisations', gu: 'સામાજિક સંસ્થાઓ' },
    description: {
      en: 'Encouraging partnerships that strengthen education and social welfare.',
      gu: 'શિક્ષણ અને સમાજ કલ્યાણને મજબૂત બનાવતી ભાગીદારીઓને પ્રોત્સાહન આપવું.',
    },
  },
];

export const PHILOSOPHY_POINTS: PhilosophyPoint[] = [
  {
    number: '01',
    lead: { en: 'Knowledge', gu: 'જ્ઞાન' },
    detail: { en: 'to understand the world.', gu: 'દુનિયાને સમજવા માટે.' },
  },
  {
    number: '02',
    lead: { en: 'Values', gu: 'મૂલ્યો' },
    detail: { en: 'to make responsible decisions.', gu: 'જવાબદાર નિર્ણયો લેવા માટે.' },
  },
  {
    number: '03',
    lead: { en: 'Confidence', gu: 'આત્મવિશ્વાસ' },
    detail: {
      en: 'to recognise and develop personal abilities.',
      gu: 'પોતાની ક્ષમતાઓને ઓળખવા અને વિકસાવવા માટે.',
    },
  },
  {
    number: '04',
    lead: { en: 'Awareness', gu: 'જાગૃતિ' },
    detail: {
      en: 'to understand history, culture and society.',
      gu: 'ઇતિહાસ, સંસ્કૃતિ અને સમાજને સમજવા માટે.',
    },
  },
  {
    number: '05',
    lead: { en: 'Responsibility', gu: 'જવાબદારી' },
    detail: {
      en: 'to contribute towards the well-being of others.',
      gu: 'અન્યોના કલ્યાણમાં યોગદાન આપવા માટે.',
    },
  },
];

export const TEAM_ENTRIES: TeamEntry[] = [
  {
    id: 1,
    name: { en: 'Maulana Samir Sahab', gu: 'મૌલાના સમીર સાહેબ' },
    role: { en: 'Patron (Sarparast)', gu: 'સરપરસ્ત' },
    roleType: 'patron',
    bio: {
      en: 'Patron and guiding voice of Banu Hashim Talimi Mission. The initiative was established under his counsel, and every strategic step is guided through consultation with him.',
      gu: 'બનુ હાશિમ તાલીમી મિશનના સરપરસ્ત અને દુઆગો. જેમના મશવરાથી આ ટીમની સ્થાપના કરવામાં આવી છે અને દરેક કાર્ય તેમના માર્ગદર્શનથી આગળ વધે છે.',
    },
  },
  {
    id: 2,
    name: { en: 'Maulana Mohammad Sarsawala', gu: 'મૌલાના મોહમ્મદ સારસાવાળા' },
    role: { en: 'Convener (Sanchalak)', gu: 'સંચાલક' },
    roleType: 'convener',
    bio: {
      en: 'Convener and coordinator overseeing the mission’s ongoing direction, institutional coordination, and community outreach.',
      gu: 'બનુ હાશિમ તાલીમી મિશનના સંચાલક અને સંયોજક.',
    },
  },
  {
    id: 3,
    name: { en: 'Hafiz Asim Sahab', gu: 'હાફિઝ આસિમ સાહેબ' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Quba, contributing scholarly guidance.', gu: 'મસ્જિદે કુબાના ઈમામ સાહેબ.' },
    institution: { en: 'Masjid-e-Quba, Gamdi, Anand', gu: 'મસ્જિદે કુબા, ગામડી, આણંદ' },
  },
  {
    id: 4,
    name: { en: 'Maulana Aamir Sahab (Mattha Wala)', gu: 'મૌલાના આમિર સાહેબ (મઠ્ઠા વાળા)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Rayyan, supporting religious education.', gu: 'મસ્જિદે રય્યાનના ઈમામ સાહેબ.' },
    institution: { en: 'Masjid-e-Rayyan, Nanikhodiyar, Anand', gu: 'મસ્જિદે રય્યાન, નાની ખોડિયાર, આણંદ' },
  },
  {
    id: 5,
    name: { en: 'Maulana Javed Basri Sahab', gu: 'મૌલાના જાવેદ બસરી સાહેબ' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Sahaba, supporting community awareness.', gu: 'મસ્જિદે સહાબાના ઈમામ સાહેબ.' },
    institution: { en: 'Masjid-e-Sahaba, Nanikhodiyar, Anand', gu: 'મસ્જિદે સહાબા, નાની ખોડિયાર, આણંદ' },
  },
  {
    id: 6,
    name: { en: 'Maulana Khubaib Sahab (K.I. Rahmani)', gu: 'મૌલાના ખુબેબ સાહેબ (કે. આઈ. રહમાની)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Imam of Masjid-e-Ayyub, Anand.', gu: 'મસ્જિદે ઐયુબના ઈમામ સાહેબ.' },
    institution: { en: 'Masjid-e-Ayyub, Anand', gu: 'મસ્જિદે ઐયુબ, આણંદ' },
  },
  {
    id: 7,
    name: { en: 'Hafiz Uzair Sahab', gu: 'હાફિઝ ઉઝેર સાહેબ' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Serving in religious education and duties at Masjid-e-Umar.', gu: 'મસ્જિદે ઉમરમાં દીની ખિદમત આપી રહ્યા છે.' },
    institution: { en: 'Masjid-e-Umar, Gamdi, Anand', gu: 'મસ્જિદે ઉમર, ગામડી, આણંદ' },
  },
  {
    id: 8,
    name: { en: 'Maulvi Abdus Samad Sahab (Tarapur)', gu: 'મૌલવી અબ્દુસ સમદ સાહેબ (તારાપુર)' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Serving as an Urdu teacher at Aman High School, Tarapur.', gu: 'તારાપુરની અમન હાઈસ્કૂલમાં ઉર્દૂના અધ્યાપક તરીકે ફરજ બજાવે છે.' },
    institution: { en: 'Aman High School, Tarapur', gu: 'અમન હાઈસ્કૂલ, તારાપુર' },
  },
  {
    id: 9,
    name: { en: 'Rizwan Sir & Amin Sir', gu: 'રિઝવાન સર અને અમીન સર' },
    role: { en: 'Mission Members', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Renowned educators leading Success Tuition Classes in Anand for many years.', gu: 'વર્ષોથી સક્સેસ ટ્યુશન ક્લાસીસ ચલાવી રહેલા જાણીતા શિક્ષકો.' },
    institution: { en: 'Success Tuition Classes, Anand', gu: 'સક્સેસ ટ્યુશન ક્લાસીસ, આણંદ' },
  },
  {
    id: 10,
    name: { en: 'Ammar Sahab', gu: 'અમ્માર સાહેબ' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Educator leading Aafiyat Tuition Classes, where the mission’s earliest student initiatives took root.', gu: 'આફિયત ટ્યુશન ક્લાસીસના સંચાલક અને પ્રારંભિક શૈક્ષણિક પહેલના સહયોગી.' },
    institution: { en: 'Aafiyat Tuition Classes, Anand', gu: 'આફિયત ટ્યુશન ક્લાસીસ, આણંદ' },
  },
  {
    id: 11,
    name: { en: 'Shakeel Sir Vahora', gu: 'શકીલ સર વ્હોરા' },
    role: { en: 'Mission Member', gu: 'સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Dedicated educator serving at Anjuman High School, Bhalej.', gu: 'અંજુમન હાઈસ્કૂલ, ભાલેજ ખાતે શૈક્ષણિક સેવાઓ આપી રહ્યા છે.' },
    institution: { en: 'Anjuman High School, Bhalej', gu: 'અંજુમન હાઈસ્કૂલ, ભાલેજ' },
  },
  {
    id: 12,
    name: { en: 'Izhan Bhai (Dehmi Wala)', gu: 'ઈઝહાન ભાઈ (દેહમી વાળા)' },
    role: { en: 'Co-Founder & Trustee', gu: 'કો-ફાઉન્ડર અને ટ્રસ્ટી' },
    roleType: 'member',
    bio: { en: 'Co-Founder Member of Banu Hashim Welfare Foundation and active trustee.', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશનના કો-ફાઉન્ડર મેમ્બર અને સક્રિય ટ્રસ્ટી.' },
    institution: { en: 'Banu Hashim Welfare Foundation', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન' },
  },
  {
    id: 13,
    name: { en: 'Hafiz Aatir Sahab (Reliance Sports)', gu: 'હાફિઝ આતિર સાહેબ (રિલાયન્સ સ્પોર્ટ્સ)' },
    role: { en: 'Trustee & Member', gu: 'ટ્રસ્ટી અને સદસ્ય' },
    roleType: 'member',
    bio: { en: 'Trust member of Banu Hashim Welfare Foundation supporting community initiatives.', gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશનના ટ્રસ્ટ સભ્ય અને રિલાયન્સ સ્પોર્ટ્સ સાથે સંકળાયેલા.' },
    institution: { en: 'Reliance Sports, Anand', gu: 'રિલાયન્સ સ્પોર્ટ્સ, આણંદ' },
  },
];
