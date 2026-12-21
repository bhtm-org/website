export type Lang = 'en' | 'gu';

export interface BilingualText {
  en: string;
  gu: string;
}

export interface CoreObjective {
  id: number;
  icon: 'graduation' | 'book' | 'calendar' | 'feather' | 'handshake';
  title: BilingualText;
  description: BilingualText;
  detail?: BilingualText;
}

export interface ScheduleItem {
  id: number;
  time: BilingualText;
  segment: BilingualText;
  details: BilingualText;
  highlight?: boolean;
}

export interface TeamMember {
  id: number;
  name: BilingualText;
  role: BilingualText;
  roleType: 'patron' | 'convener' | 'member';
  description: BilingualText;
  verifiedContext?: BilingualText;
  location?: string;
}

export interface Honoree {
  id: number;
  name: BilingualText;
  location?: string;
}

export interface SiratWinner {
  group: string;
  position: string;
  studentName: string;
}

export interface DuroodWinner {
  rank: number;
  studentName: string;
  className: string;
  countDisplay: string;
  countGu: string;
  countNumber: number;
}

export interface HistoryGroupAWinner {
  rank: number;
  regNo: string;
  studentName: string;
  medium: 'English Medium' | 'Gujarati Medium' | 'Urdu Medium';
  category: 'Boys' | 'Girls';
  marks: number;
}

export interface HistoryGroupBWinner {
  rank: number;
  regNo: string;
  studentName: string;
  marks: number;
}

export interface FikrEIqbalWinner {
  rank: number;
  studentName: string;
  urduName: string;
  city: 'Anand' | 'Godhra' | 'Bhalej';
  cityGu: string;
  marks: number;
  tier: 'main' | 'general';
}

export const SITE_META = {
  title: {
    en: 'Banu Hashim Talimi Mission',
    gu: 'બનુ હાશિમ તાલીમી મિશન',
  },
  city: {
    en: 'Anand, Gujarat',
    gu: 'આણંદ, ગુજરાત',
  },
  foundation: {
    en: 'Banu Hashim Welfare Foundation',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન',
  },
  managedBy: {
    en: 'Managed by Banu Hashim Welfare Foundation',
    gu: 'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત',
  },
  tagline: {
    en: 'Education • Awareness • Service • Community Progress',
    gu: 'શિક્ષણ • જાગૃતિ • સેવા • સમાજની પ્રગતિ',
  },
  eventSubtitle: {
    en: 'Mission Introduction, Core Agenda & Annual Prize Distribution Ceremony',
    gu: 'મિશન પરિચય, મુખ્ય કાર્યસૂચિ અને વાર્ષિક ઇનામ વિતરણ સમારોહ',
  },
  dateFormatted: {
    en: '29 November 2026',
    gu: '૨૯ નવેમ્બર ૨૦૨૬',
  },
  dateShort: {
    en: '29/11/2026',
    gu: '૨૯/૧૧/૨૦૨૬',
  },
  timeRange: {
    en: '10:00 AM to 12:30 PM',
    gu: 'સવારે ૧૦:૦૦ થી ૧૨:૩૦',
  },
  venue: {
    en: 'Masjid-e-Ayyub, Anand',
    gu: 'મસ્જિદે ઐયુબ, આણંદ',
  },
  phones: [
    { raw: '8487018278', display: '+91 84870 18278' },
    { raw: '9428179547', display: '+91 94281 79547' },
  ],
  introParagraph: {
    en: 'Banu Hashim Talimi Mission is an educational and social initiative managed by the Banu Hashim Welfare Foundation in Anand. The primary objective of this mission is to cultivate a keen interest in both religious (Deeni) and contemporary (Dunyavi) education among the new generation, bring out the latent talents of students, and build self-confidence, historical understanding, and knowledge through constructive competitions.',
    gu: 'બનુ હાશિમ તાલીમી મિશન એ આણંદ સ્થિત બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન દ્વારા સંચાલિત એક શૈક્ષણિક અને સામાજિક પહેલ છે. સમાજની નવી પેઢીમાં દીની અને દુન્યવી શિક્ષણ પ્રત્યે રુચિ કેળવવી, વિદ્યાર્થીઓની સુષુપ્ત શક્તિઓને બહાર લાવવી અને રચનાત્મક સ્પર્ધાઓ દ્વારા તેમનામાં આત્મવિશ્વાસ, ઇતિહાસની સમજ અને જ્ઞાનનો વિકાસ કરવો એ આ મિશનનો મુખ્ય ઉદ્દેશ્ય છે.',
  },
  specialNote: {
    en: 'The program will commence sharply at 10:00 AM. All participants, parents, and guests are kindly requested to arrive on time.',
    gu: 'કાર્યક્રમ સવારે ૧૦:૦૦ વાગ્યે બરાબર શરૂ થશે. તમામ સહભાગીઓ, વાલીઓ અને મહેમાનોને સમયસર ઉપસ્થિત રહેવા વિનંતી છે.',
  },
  closingNote: {
    en: 'After the felicitation and prize distribution of all winners, the ceremony concludes with a Vote of Thanks and Dua (12:15 to 12:30 PM).',
    gu: 'તમામ વિજેતાઓના સન્માન અને ઇનામ વિતરણ બાદ આભારવિધિ અને દુઆ સાથે કાર્યક્રમની પૂર્ણાહુતિ થશે (૧૨:૧૫ થી ૧૨:૩૦).',
  },
};

export const CORE_OBJECTIVES: CoreObjective[] = [
  {
    id: 1,
    icon: 'graduation',
    title: {
      en: 'Educational Support for Needy Students',
      gu: 'જરૂરિયાતમંદ વિદ્યાર્થીઓ માટે શૈક્ષણિક સહાય',
    },
    description: {
      en: 'Providing education, academic guidance, scholarships, and essential educational assistance to financially disadvantaged and deserving students.',
      gu: 'આર્થિક રીતે નબળા અને જરૂરિયાતમંદ વિદ્યાર્થીઓને શિક્ષણ, માર્ગદર્શન, શિષ્યવૃત્તિ તથા જરૂરી શૈક્ષણિક સહાય પૂરી પાડવી.',
    },
  },
  {
    id: 2,
    icon: 'book',
    title: {
      en: 'Religious & Historical Awareness',
      gu: 'દીની અને ઐતિહાસિક જાગૃતિ',
    },
    description: {
      en: 'Promoting knowledge and awareness through Seerat competitions, Islamic history competitions, and other religious and educational programs.',
      gu: 'સીરત સ્પર્ધા, ઇસ્લામિક ઇતિહાસ સ્પર્ધા તથા અન્ય દીની અને શૈક્ષણિક કાર્યક્રમો દ્વારા જ્ઞાન અને જાગૃતિને પ્રોત્સાહન આપવું.',
    },
  },
  {
    id: 3,
    icon: 'calendar',
    title: {
      en: 'Awareness Through Significant Days',
      gu: 'મહત્વપૂર્ણ દિવસો દ્વારા જાગૃતિ',
    },
    description: {
      en: 'Organizing educational, religious, and social awareness programs on the occasion of National Education Day, Urdu Day, and other significant milestones.',
      gu: 'રાષ્ટ્રીય શિક્ષણ દિવસ, ઉર્દૂ દિવસ તથા અન્ય મહત્વપૂર્ણ દિવસોના અવસરે શૈક્ષણિક, દીની અને સામાજિક જાગૃતિના કાર્યક્રમો યોજવા.',
    },
    detail: {
      en: 'World Urdu Day (9 Nov) honors Allama Muhammad Iqbal. National Education Day (11 Nov) honors Maulana Abul Kalam Azad.',
      gu: 'વિશ્વ ઉર્દૂ દિવસ (૯ નવેમ્બર): અલ્લામા ઇકબાલની જન્મજયંતિ. રાષ્ટ્રીય શિક્ષણ દિવસ (૧૧ નવેમ્બર): મૌલાના અબુલ કલામ આઝાદની જન્મજયંતિ.',
    },
  },
  {
    id: 4,
    icon: 'feather',
    title: {
      en: 'Preservation & Promotion of the Urdu Language',
      gu: 'ઉર્દૂ ભાષાનું સંરક્ષણ અને પ્રસાર',
    },
    description: {
      en: 'Highlighting the importance of the Urdu language and fostering awareness among the younger generation for its study, preservation, and promotion.',
      gu: 'ઉર્દૂ ભાષાની મહત્તા સમજાવવી અને નવી પેઢીમાં તેના અભ્યાસ, સંરક્ષણ તથા પ્રસાર માટે જાગૃતિ કેળવવી.',
    },
  },
  {
    id: 5,
    icon: 'handshake',
    title: {
      en: 'Supporting Organizations Working for Community Welfare',
      gu: 'સમાજહિતમાં કાર્યરત સંસ્થાઓને સહયોગ',
    },
    description: {
      en: 'Encouraging institutions working for the educational, social, and holistic progress of the Muslim community by providing financial, volunteer, and skill-based support.',
      gu: 'મુસ્લિમ સમાજની શૈક્ષણિક, સામાજિક અને સર્વાંગી પ્રગતિ માટે કાર્યરત સંસ્થાઓને આર્થિક, સ્વયંસેવક તથા કૌશલ્ય આધારિત સહયોગ આપી તેમના સારા કાર્યોને પ્રોત્સાહન આપવું.',
    },
  },
];

export const PROGRAM_SCHEDULE: ScheduleItem[] = [
  {
    id: 1,
    time: { en: '10:00 AM - 10:45 AM', gu: '૧૦:૦૦ - ૧૦:૪૫' },
    segment: { en: 'Keynote Address (Bayan)', gu: 'મૌલાનાનું બયાન' },
    details: {
      en: 'Discourse by Respected Maulana Sahab',
      gu: 'આદરણીય મૌલાના સાહેબનું બયાન',
    },
  },
  {
    id: 2,
    time: { en: '10:45 AM - 11:30 AM', gu: '૧૦:૪૫ - ૧૧:૩૦' },
    segment: { en: 'General Prize Distribution', gu: 'જનરલ ઇનામ વિતરણ' },
    details: {
      en: "Distribution of General Prizes for the 'Aapno Itihas, Aapno Varso' Competition",
      gu: "'આપણો ઇતિહાસ, આપણો વારસો' સ્પર્ધાના જનરલ ઇનામોનું વિતરણ",
    },
  },
  {
    id: 3,
    time: { en: '11:30 AM - 11:45 AM', gu: '૧૧:૩૦ - ૧૧:૪૫' },
    segment: { en: 'Mission & Trust Introduction', gu: 'મિશનનો પરિચય અને ટ્રસ્ટ સભ્યો' },
    details: {
      en: 'Introduction of Banu Hashim Talimi Mission & Trust Members (By: Maulana Muhammad Sahab)',
      gu: 'બનુ હાશિમ તાલીમી મિશનનો પરિચય અને ટ્રસ્ટના સભ્યોની ઓળખ (હસ્તે: મૌલાના મુહમ્મદ સાહેબ)',
    },
  },
  {
    id: 4,
    time: { en: '11:45 AM - 12:00 PM', gu: '૧૧:૪૫ - ૧૨:૦૦' },
    segment: { en: 'Felicitation & Masjid-e-Ayyub', gu: 'સન્માન સમારોહ અને મસ્જિદે ઐયુબ' },
    details: {
      en: 'Felicitation of Apas/Madams, Maulanas/Hafiz Sahabs (17) & Masjid-e-Ayyub (Sirat Competition)',
      gu: 'આપાઓ/મેડમ, મૌલાના/હાફિઝ સાહેબોનું સન્માન (૧૭) અને મસ્જિદે ઐયુબ (Sirat Competition)',
    },
    highlight: true,
  },
  {
    id: 5,
    time: { en: '12:00 PM - 12:15 PM', gu: '૧૨:૦૦ - ૧૨:૧૫' },
    segment: { en: 'Main Prize Distribution', gu: 'મુખ્ય ઇનામ વિતરણ' },
    details: {
      en: "Masjid-e-Faiz-e-Abrar, 'Aapno Itihas, Aapno Varso' (Group A & Group B) & Fikr-e-Iqbal",
      gu: "મસ્જિદે ફૈઝે અબરાર, 'આપણો ઇતિહાસ, આપણો વારસો' (Group A & Group B) અને ફિક્રે ઇકબાલ",
    },
    highlight: true,
  },
  {
    id: 6,
    time: { en: '12:15 PM - 12:30 PM', gu: '૧૨:૧૫ - ૧૨:૩૦' },
    segment: { en: 'Dua & Conclusion', gu: 'દુઆ અને સમાપન' },
    details: {
      en: 'Vote of Thanks, Dua, and Conclusion of the Ceremony',
      gu: 'આભારવિધિ, દુઆ અને કાર્યક્રમની પૂર્ણાહુતિ',
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: { en: 'Maulana Samir Sahab', gu: 'મૌલાના સમીર સાહેબ' },
    role: {
      en: 'Patron (Sarparast)',
      gu: 'સરપરસ્ત',
    },
    roleType: 'patron',
    description: {
      en: "Patron and well-wisher of 'Banu Hashim Talimi Mission'. The team was established under his guidance, and every initiative is carried out with his consultation.",
      gu: "'બનુ હાશિમ તાલીમી મિશન'ના સરપરસ્ત અને દુઆગો. જેમના મશવરાથી 'બનુ હાશિમ તાલીમી મિશન' ટીમની સ્થાપના કરવામાં આવી છે અને જેમના મશવરાથી ટીમના દરેક કામ કરવામાં આવે છે.",
    },
    location: 'Anand',
  },
  {
    id: 2,
    name: { en: 'Maulana Mohammad Sarsawala', gu: 'મૌલાના મોહમ્મદ સારસાવાળા' },
    role: {
      en: 'Convener (Sanchalak)',
      gu: 'સંચાલક',
    },
    roleType: 'convener',
    description: {
      en: "Convener and Coordinator of 'Banu Hashim Talimi Mission'.",
      gu: "'બનુ હાશિમ તાલીમી મિશન'ના સંચાલક.",
    },
    location: 'Anand',
  },
  {
    id: 3,
    name: { en: 'Hafiz Asim Sahab', gu: 'હાફિઝ આસિમ સાહેબ' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: { en: 'Imam of Masjid-e-Quba.', gu: 'મસ્જિદે કુબાના ઈમામ સાહેબ.' },
    verifiedContext: {
      en: 'Aman Township, Ismaile Nagar, Gamdi, Anand 388320',
      gu: 'અમન ટાઉનશિપ, ઈસ્માઈલ નગર, ગામડી, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 4,
    name: { en: 'Maulana Aamir Sahab (Mattha Wala)', gu: 'મૌલાના આમિર સાહેબ (મઠ્ઠા વાળા)' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: { en: 'Imam of Masjid-e-Rayyan.', gu: 'મસ્જિદે રય્યાનના ઈમામ સાહેબ.' },
    verifiedContext: {
      en: 'Nanikhodiyar, Anand 388001',
      gu: 'નાની ખોડિયાર, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 5,
    name: { en: 'Maulana Javed Basri Sahab', gu: 'મૌલાના જાવેદ બસરી સાહેબ' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: { en: 'Imam of Masjid-e-Sahaba.', gu: 'મસ્જિદે સહાબાના ઈમામ સાહેબ.' },
    verifiedContext: {
      en: 'Sahaba Road, Nanikhodiyar, Anand 388001',
      gu: 'સહાબા રોડ, નાની ખોડિયાર, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 6,
    name: { en: 'Maulana Khubaib Sahab (K.I. Rahmani)', gu: 'મૌલાના ખુબેબ સાહેબ (કે. આઈ. રહમાની)' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: { en: 'Imam of Masjid-e-Ayyub.', gu: 'મસ્જિદે ઐયુબના ઈમામ સાહેબ.' },
    verifiedContext: {
      en: 'Host Venue: Annual Prize Distribution Ceremony 2026',
      gu: 'યજમાન સ્થળ: વાર્ષિક ઇનામ વિતરણ સમારોહ ૨૦૨૬',
    },
    location: 'Anand',
  },
  {
    id: 7,
    name: { en: 'Hafiz Uzair Sahab', gu: 'હાફિઝ ઉઝેર સાહેબ' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: 'Serving in religious education and duties at Masjid-e-Umar.',
      gu: 'મસ્જિદે ઉમરમાં દીની ખિદમત આપી રહ્યા છે.',
    },
    verifiedContext: {
      en: 'Memon Colony, Ismaile Nagar, Gamdi, Anand 388001',
      gu: 'મેમણ કોલોની, ઈસ્માઈલ નગર, ગામડી, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 8,
    name: { en: 'Maulvi Abdus Samad Sahab (Tarapur)', gu: 'મૌલવી અબ્દુસ સમદ સાહેબ (તારાપુર)' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: 'Serving as an Urdu teacher at Aman High School, Tarapur.',
      gu: 'તારાપુરની અમન હાઈસ્કૂલમાં ઉર્દૂના અધ્યાપક તરીકે ફરજ બજાવે છે.',
    },
    verifiedContext: {
      en: 'Aman Laghumati High School, Tarapur, Anand District',
      gu: 'અમન લઘુમતી હાઈસ્કૂલ, તારાપુર, આણંદ જિલ્લો',
    },
    location: 'Tarapur',
  },
  {
    id: 9,
    name: { en: 'Rizwan Sir & Amin Sir', gu: 'રિઝવાન સર અને અમીન સર' },
    role: { en: 'Members', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: "Running 'Success Tuition Classes' for many years and well-renowned educators in the academic field.",
      gu: "જેઓ વર્ષોથી 'સક્સેસ ટ્યુશન ક્લાસીસ' ચલાવી રહ્યા છે અને શિક્ષણ ક્ષેત્રે કોઈ પરિચયના મોહતાજ નથી.",
    },
    verifiedContext: {
      en: 'Sardarganj / Patel Colony area, Anand',
      gu: 'સરદારગંજ / પટેલ કોલોની વિસ્તાર, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 10,
    name: { en: 'Ammar Sahab', gu: 'અમ્માર સાહેબ' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: "Running 'Aafiyat Tuition Classes', where the very first competitions of Banu Hashim were initiated.",
      gu: "જેઓ 'આફિયત ટ્યુશન ક્લાસીસ' ચલાવી રહ્યા છે અને જેમના ત્યાં બનુ હાશિમની સ્પર્ધાઓની પ્રથમ શરૂઆત થઈ.",
    },
    verifiedContext: {
      en: 'Near Ganesh Chowkdi / Zakariya Masjid area, Anand',
      gu: 'ગણેશ ચોકડી / ઝકરિયા મસ્જિદ વિસ્તાર, આણંદ',
    },
    location: 'Anand',
  },
  {
    id: 11,
    name: { en: 'Shakeel Sir Vahora', gu: 'શકીલ સર વ્હોરા' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: 'Providing educational services at Anjuman High School, Bhalej.',
      gu: 'અંજુમન હાઈસ્કૂલ, ભાલેજ ખાતે શૈક્ષણિક સેવાઓ આપી રહ્યા છે.',
    },
    verifiedContext: {
      en: 'Private-aided school est. 1986, Umreth block, Anand District',
      gu: 'સ્થાપના ૧૯૮૬, ઉમરેઠ તાલુકો, આણંદ જિલ્લો',
    },
    location: 'Bhalej',
  },
  {
    id: 12,
    name: { en: 'Izhan Bhai (Dehmi Wala)', gu: 'ઈઝહાન ભાઈ (દેહમી વાળા)' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: "Co-Founder Member of 'Banu Hashim Welfare Foundation' and an active trustee.",
      gu: "'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન'ના કો-ફાઉન્ડર મેમ્બર અને આ ટ્રસ્ટના સક્રિય સભ્ય.",
    },
    location: 'Anand',
  },
  {
    id: 13,
    name: { en: 'Hafiz Aatir Sahab (Reliance Sports)', gu: 'હાફિઝ આતિર સાહેબ (રિલાયન્સ સ્પોર્ટ્સ)' },
    role: { en: 'Member', gu: 'સદસ્ય' },
    roleType: 'member',
    description: {
      en: "Trust member of 'Banu Hashim Welfare Foundation' and an active member associated with Reliance Sports.",
      gu: "'બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન'ના ટ્રસ્ટ સભ્ય અને રિલાયન્સ સ્પોર્ટ્સ સાથે સંકળાયેલા સક્રિય સભ્ય.",
    },
    verifiedContext: {
      en: 'Gujarati Chowk, Polson Dairy Road, Ganesh Chowkdi, Anand',
      gu: 'ગુજરાતી ચોક, પોલ્સન ડેરી રોડ, ગણેશ ચોકડી, આણંદ',
    },
    location: 'Anand',
  },
];

export const ANNOUNCEMENT_SCRIPT: BilingualText = {
  en: '“Bismillahir Rahmanir Rahim. Behind the success of today’s grand event lies the tireless effort, guidance, and invaluable cooperation of our respected Maulana Sahabs, Hafiz Sahabs, Apas, and Teachers. Without your selfless contribution, this program could not have been such a success. On behalf of Banu Hashim Talimi Mission, we extend our heartfelt gratitude to all of you, and in appreciation of your services, we are delighted to honor you with a small token of gift. I will call out the names one by one, and kindly request you to come forward to accept the honor.”',
  gu: '“બિસ્મિલ્લાહિર્રહ્માનીર્રહીમ. આજના આ શાનદાર કાર્યક્રમને સફળ બનાવવા પાછળ આપણા આદરણીય મૌલાના સાહેબો, હાફિઝ સાહેબો, આપાઓ તથા ટીચરોની અથાગ મહેનત, માર્ગદર્શન અને કિંમતી સહયોગ રહેલો છે. આપ સૌના નિઃસ્વાર્થ ફાળા વગર આ આયોજન આટલું કામયાબ બની શક્યું ન હોત. બનુ હાશિમ તાલીમી મિશન વતી અમે આપ સૌનો હૃદયપૂર્વક આભાર માનીએ છીએ અને આપની આ સેવાઓની કદર રૂપે એક નાનકડી ભેટ આપીને આપનું સન્માન કરવાની ખુશી અનુભવીએ છીએ. હું એક પછી એક નામ બોલું છું, તે મુજબ સન્માન સ્વીકારવા વિનંતી છે.”',
};

export const HONOREES_APAS: Honoree[] = [
  { id: 1, name: { en: 'Faiza Apa', gu: 'ફૈઝા આપા' } },
  { id: 2, name: { en: 'Arma Apa', gu: 'અરમા આપા' } },
  { id: 3, name: { en: 'Sadia Apa', gu: 'સાદિયા આપા' } },
  { id: 4, name: { en: 'Zakia Apa', gu: 'ઝકિયા આપા' } },
  { id: 5, name: { en: 'Ayesha Apa', gu: 'આયેશા આપા' } },
  { id: 6, name: { en: 'Ahliya-e-Maulana Khubaib', gu: 'અહલિયા-એ-મૌલાના ખુબૈબ' } },
  { id: 7, name: { en: 'Bushra Apa', gu: 'બુશરા આપા' } },
  { id: 8, name: { en: 'Suzan Madam', gu: 'સુઝાન મેડમ' } },
];

export const HONOREES_SCHOLARS: Honoree[] = [
  { id: 1, name: { en: 'Hafiz Sezan Sahab', gu: 'હાફિઝ સેઝાન સાહેબ' } },
  { id: 2, name: { en: 'Hafiz Suhan Sahab', gu: 'હાફિઝ સુહાન સાહેબ' } },
  { id: 3, name: { en: 'Hafiz Umar Sahab', gu: 'હાફિઝ ઉમર સાહેબ' } },
  { id: 4, name: { en: 'Hafiz Ali bin Hafiz Idris', gu: 'હાફિઝ અલી બિન હાફિઝ ઈદરીસ' } },
  { id: 5, name: { en: 'Maulana Tahir (Bhalej)', gu: 'મૌલાના તાહિર (ભાલેજ)' }, location: 'Bhalej' },
  { id: 6, name: { en: 'Maulana Fayyaz (Sarsa)', gu: 'મૌલાના ફૈયાઝ (સારસા)' }, location: 'Sarsa' },
  { id: 7, name: { en: 'Maulana Shahid (Bhalej)', gu: 'મૌલાના શાહિદ (ભાલેજ)' }, location: 'Bhalej' },
  { id: 8, name: { en: 'Hafiz Nihal (Faiz-e-Abrar)', gu: 'હાફિઝ નિહાલ (ફૈઝ-એ-અબરાર)' }, location: 'Faiz-e-Abrar' },
  { id: 9, name: { en: 'Maulana Walid (Borsad)', gu: 'મૌલાના વાલિદ (બોરસદ)' }, location: 'Borsad' },
];

export const SIRAT_WINNERS: SiratWinner[] = [
  { group: 'Group A', position: '1st Place', studentName: 'Sana Mushtaq' },
  { group: 'Group B', position: '1st Place', studentName: 'Ayna Javed' },
  { group: 'Group C', position: '1st Place', studentName: 'Humera Khubaib' },
  { group: 'Group D', position: '1st Place', studentName: 'Anaya Mohsin' },
];

export const DUROOD_WINNERS: DuroodWinner[] = [
  {
    rank: 1,
    studentName: 'Ayaan Aarif',
    className: 'Class 8',
    countDisplay: '12,00,000 (12 Lakhs)',
    countGu: '૧૨,૦૦,૦૦૦ (૧૨ લાખ)',
    countNumber: 1200000,
  },
  {
    rank: 2,
    studentName: 'Fatima Hafiz Minhaj',
    className: 'Class 7',
    countDisplay: '9,00,000 (9 Lakhs)',
    countGu: '૯,૦૦,૦૦૦ (૯ લાખ)',
    countNumber: 900000,
  },
  {
    rank: 3,
    studentName: 'Zainab Iqbal',
    className: 'Class 5',
    countDisplay: '8,83,300',
    countGu: '૮,૮૩,૩૦૦',
    countNumber: 883300,
  },
  {
    rank: 4,
    studentName: 'Hamza Imtiyaz',
    className: 'Class 4',
    countDisplay: '7,53,000',
    countGu: '૭,૫૩,૦૦૦',
    countNumber: 753000,
  },
];

export const HISTORY_GROUP_A: HistoryGroupAWinner[] = [
  { rank: 1, regNo: 'E1', studentName: 'Ameera Imran', medium: 'English Medium', category: 'Girls', marks: 100 },
  { rank: 2, regNo: 'G151', studentName: 'Hammad Mohammad Sharif Vohra', medium: 'Gujarati Medium', category: 'Boys', marks: 96 },
  { rank: 2, regNo: 'G18', studentName: 'Fiza Bano Mustafa', medium: 'Gujarati Medium', category: 'Girls', marks: 96 },
  { rank: 3, regNo: 'U4', studentName: 'Muhammad Saad', medium: 'Urdu Medium', category: 'Boys', marks: 95 },
  { rank: 4, regNo: 'E5', studentName: 'Aaliya Sakim Vahora', medium: 'English Medium', category: 'Girls', marks: 93 },
  { rank: 4, regNo: 'G49', studentName: 'Fatima Shabbir Hussain', medium: 'Gujarati Medium', category: 'Girls', marks: 93 },
  { rank: 4, regNo: 'G157', studentName: 'Hadi Imran Vohra', medium: 'Gujarati Medium', category: 'Girls', marks: 93 },
  { rank: 5, regNo: 'G51', studentName: 'Ayna Javed', medium: 'Gujarati Medium', category: 'Girls', marks: 90 },
  { rank: 6, regNo: 'G40', studentName: 'Zainab Riyaz', medium: 'Gujarati Medium', category: 'Girls', marks: 87 },
  { rank: 7, regNo: 'G163', studentName: 'Umair Wahid', medium: 'Gujarati Medium', category: 'Boys', marks: 85 },
  { rank: 8, regNo: 'U2', studentName: 'Muhammad Nafees', medium: 'Urdu Medium', category: 'Boys', marks: 82 },
  { rank: 9, regNo: 'G30', studentName: 'Mahak Sajid', medium: 'Gujarati Medium', category: 'Girls', marks: 81 },
  { rank: 10, regNo: 'U1', studentName: 'Muhammad Talib', medium: 'Urdu Medium', category: 'Boys', marks: 76 },
  { rank: 10, regNo: 'U3', studentName: 'Muhammad Irfan', medium: 'Urdu Medium', category: 'Boys', marks: 76 },
];

export const HISTORY_GROUP_B: HistoryGroupBWinner[] = [
  { rank: 1, regNo: 'E24', studentName: 'Isam Imran', marks: 98 },
  { rank: 2, regNo: 'G94', studentName: 'Humera Zakir', marks: 96 },
  { rank: 3, regNo: 'E14', studentName: 'Ansari Imma', marks: 95 },
  { rank: 4, regNo: 'G98', studentName: 'Humera Sahat', marks: 92 },
  { rank: 4, regNo: 'G131', studentName: 'Ilma Sahir', marks: 92 },
  { rank: 4, regNo: 'G132', studentName: 'Fatima Wasim', marks: 92 },
  { rank: 5, regNo: 'G62', studentName: 'Ayesha Asif', marks: 91 },
  { rank: 5, regNo: 'G63', studentName: 'Samiha Wahid', marks: 91 },
  { rank: 5, regNo: 'G108', studentName: 'Khushruma Hussain', marks: 91 },
  { rank: 6, regNo: 'G111', studentName: 'Ansari Aliya', marks: 90 },
  { rank: 6, regNo: 'E15', studentName: 'Ansari Ashna', marks: 90 },
  { rank: 7, regNo: 'G233', studentName: 'Rehan Abrar', marks: 89 },
  { rank: 7, regNo: 'G263', studentName: 'Hamza Rashid Vohra', marks: 89 },
  { rank: 7, regNo: 'E27', studentName: 'Sahir Sohaib', marks: 89 },
  { rank: 8, regNo: 'G134', studentName: 'Fatima Shoaib Vora', marks: 88 },
  { rank: 8, regNo: 'G135', studentName: 'Aasiya Shoaib', marks: 88 },
  { rank: 9, regNo: 'G138', studentName: 'Afiya Munaf', marks: 87 },
  { rank: 9, regNo: 'G147', studentName: 'Aina Sohail Vora', marks: 87 },
  { rank: 10, regNo: 'G136', studentName: 'Sana Sohail', marks: 86 },
];

export const FIKR_E_IQBAL_WINNERS: FikrEIqbalWinner[] = [
  { rank: 1, studentName: 'M. Isa Bilal Ahmed Tarapuri', urduName: 'محمد عیسی بلال احمد تارا پوری', city: 'Anand', cityGu: 'આણંદ', marks: 50, tier: 'main' },
  { rank: 2, studentName: 'Mo. Aadil Faruk Azam Pittal', urduName: 'محمد عادل فاروق اعظم پتل', city: 'Godhra', cityGu: 'ગોધરા', marks: 47, tier: 'main' },
  { rank: 3, studentName: 'Muhammad Zaid Soheb Samol', urduName: 'محمد زید صہیب سمول', city: 'Godhra', cityGu: 'ગોધરા', marks: 45, tier: 'main' },
  { rank: 4, studentName: 'Aamena Riyaz Muhammad', urduName: 'آمنہ ریاض محمد', city: 'Anand', cityGu: 'આણંદ', marks: 44, tier: 'main' },
  { rank: 5, studentName: 'Mo. Owais A. Razzak Vejalpur', urduName: 'محمد اولیس عبد الرزاق ویجلپور', city: 'Godhra', cityGu: 'ગોધરા', marks: 43, tier: 'main' },
  { rank: 6, studentName: 'Amanullah Irfan Posti', urduName: 'امان اللہ عرفان پوستی', city: 'Godhra', cityGu: 'ગોધરા', marks: 42, tier: 'main' },
  { rank: 7, studentName: 'Aasiya Shoaib', urduName: 'آسیہ شعیب', city: 'Anand', cityGu: 'આણંદ', marks: 41, tier: 'main' },
  { rank: 8, studentName: 'Aayesha Salim Vahora', urduName: 'عائشہ سلیم وہورا', city: 'Anand', cityGu: 'આણંદ', marks: 40, tier: 'main' },
  { rank: 9, studentName: 'Mohammad Kaif Patni', urduName: 'محمد کیف پٹنی', city: 'Godhra', cityGu: 'ગોધરા', marks: 39.5, tier: 'main' },
  { rank: 10, studentName: 'Muhammad Ahmed Anas Ghesh', urduName: 'محمد احمد انس گھیش', city: 'Godhra', cityGu: 'ગોધરા', marks: 39, tier: 'main' },
  { rank: 11, studentName: 'Mo. Faiz Idris Guliya', urduName: 'محمد فیض ادریس گلیا', city: 'Godhra', cityGu: 'ગોધરા', marks: 38.5, tier: 'main' },
  { rank: 12, studentName: 'Zainab Maulana Soheb Samul', urduName: 'زینب مولانا صہیب سمول', city: 'Godhra', cityGu: 'ગોધરા', marks: 38, tier: 'main' },
  { rank: 13, studentName: 'Muhammad Ishak', urduName: 'محمد اسحاق', city: 'Godhra', cityGu: 'ગોધરા', marks: 37.5, tier: 'main' },
  { rank: 14, studentName: 'Saifullah Anandi', urduName: 'سیف اللہ آنندی', city: 'Anand', cityGu: 'આણંદ', marks: 37, tier: 'main' },
  { rank: 15, studentName: 'Muhammad Safwan Tayyab', urduName: 'محمد صفوان طیب', city: 'Godhra', cityGu: 'ગોધરા', marks: 36, tier: 'main' },
  { rank: 16, studentName: 'Aaftab Mufti Badreaalam Shaikh', urduName: 'آفتاب مفتی بدر عالم شیخ', city: 'Godhra', cityGu: 'ગોધરા', marks: 35, tier: 'general' },
  { rank: 17, studentName: 'Khadija Ismail', urduName: 'خدیجہ اسماعیل', city: 'Bhalej', cityGu: 'ભાલેજ', marks: 35, tier: 'general' },
  { rank: 18, studentName: 'Safiyah Maulana Sohel Bedua', urduName: 'صفیہ مولانا سہیل بیڈوا', city: 'Anand', cityGu: 'આણંદ', marks: 35, tier: 'general' },
  { rank: 19, studentName: 'Zakiya Wasim', urduName: 'ذکیہ وسیم', city: 'Anand', cityGu: 'આણંદ', marks: 35, tier: 'general' },
  { rank: 20, studentName: 'Aasiya Imran Vahora', urduName: 'آسیہ عمران وہورا', city: 'Anand', cityGu: 'આણંદ', marks: 34, tier: 'general' },
  { rank: 21, studentName: 'Fatima Shoaib Bhai', urduName: 'فاطمہ شعیب بھائی', city: 'Anand', cityGu: 'આણંદ', marks: 34, tier: 'general' },
  { rank: 22, studentName: 'Memon Allajina A. Razzak', urduName: 'میمن الذینا عبد الرزاق', city: 'Anand', cityGu: 'આણંદ', marks: 34, tier: 'general' },
  { rank: 23, studentName: 'Lamiya Tosif', urduName: 'لامیہ توصیف', city: 'Anand', cityGu: 'આણંદ', marks: 33, tier: 'general' },
  { rank: 24, studentName: 'Ayesha Shoaib', urduName: 'عائشہ شعیب', city: 'Anand', cityGu: 'આણંદ', marks: 32, tier: 'general' },
  { rank: 25, studentName: 'Iqra Aarifbhai Vahora', urduName: 'اقراء عارف بھائی وہورا', city: 'Anand', cityGu: 'આણંદ', marks: 32, tier: 'general' },
  { rank: 26, studentName: 'Jabha Farhin Suleman', urduName: 'جبہا فرحین سلیمان', city: 'Godhra', cityGu: 'ગોધરા', marks: 32, tier: 'general' },
  { rank: 27, studentName: 'Zainab Yaees Bhai', urduName: 'زینب یعیش بھائی', city: 'Anand', cityGu: 'આણંદ', marks: 32, tier: 'general' },
  { rank: 28, studentName: 'Aaliya Mustakim', urduName: 'عالیہ مستقیم', city: 'Anand', cityGu: 'આણંદ', marks: 31, tier: 'general' },
  { rank: 29, studentName: 'Tabassum A. Khalid Kadodiya', urduName: 'تبسم عبد الخالد کڈودیا', city: 'Godhra', cityGu: 'ગોધરા', marks: 31, tier: 'general' },
];

export const DONOR_GRATITUDE = {
  heading: {
    en: 'A Heartfelt Word of Gratitude to Our Generous Supporters & Donors',
    gu: 'અમારા ઉદાર સમર્થકો અને દાતાઓ પ્રત્યે હૃદયપૂર્વક આભાર',
  },
  body: {
    en: 'On behalf of Banu Hashim Talimi Mission and Banu Hashim Welfare Foundation, we extend our sincere and heartfelt gratitude to all generous donors, well-wishers, and supporters who contributed financially and stood by us to make this educational program a grand success. Your noble generosity has directly empowered hundreds of students and brought immense joy to our young learners. As we look ahead to organizing many more impactful educational and community welfare initiatives in the coming days, we earnestly hope and pray for your continued encouragement and financial support. May Allah (SWT) accept your noble contributions, bless your wealth and families abundantly, and remain with us in every righteous endeavor.',
    gu: 'બનુ હાશિમ તાલીમી મિશન અને બનુ હાશિમ વેલ્ફેર ફાઉન્ડેશન વતી, આ શૈક્ષણિક કાર્યક્રમને ભવ્ય સફળતા અપાવવા માટે આર્થિક સહયોગ આપનાર અને અમારી સાથે ઉભા રહેનાર તમામ ઉદાર દાતાઓ, શુભેચ્છકો અને સમર્થકોનો અમે હૃદયપૂર્વક આભાર માનીએ છીએ. આપની આ ઉમદા ઉદારતાએ સેંકડો વિદ્યાર્થીઓને પ્રોત્સાહિત કર્યા છે અને આપણા બાળકોના ચહેરા પર અપાર ખુશીઓ લાવી છે. આગામી દિવસોમાં પણ આવા અનેક અસરકારક શૈક્ષણિક અને સામાજિક કલ્યાણના કાર્યો માટે અમે આપના સતત સહયોગ અને આર્થિક સમર્થનની અપેક્ષા અને દુઆ રાખીએ છીએ.',
  },
  closing: 'JazakAllahu Khairan Katheera!',
};

export const LOCAL_ECOSYSTEM_NOTES = [
  {
    name: 'Masjid-e-Quba',
    area: 'Aman Township, Ismaile Nagar, Gamdi, Anand 388320',
    note: 'Approx. 3 km from Anand Central Bus Station',
  },
  {
    name: 'Masjid-e-Sahaba',
    area: 'Sahaba Road, Nanikhodiyar, Anand 388001',
    note: 'Approx. 1 km from Anand Junction Railway Station',
  },
  {
    name: 'Masjid-e-Rayyan',
    area: 'Nanikhodiyar, Anand 388001',
    note: 'Local neighborhood mosque serving the community',
  },
  {
    name: 'Masjid-e-Umar',
    area: 'Memon Colony, Ismaile Nagar, Gamdi, Anand 388001',
    note: 'Community mosque & religious education center',
  },
  {
    name: 'Anjuman High School',
    area: 'Bhalej, Umreth Block, Anand District',
    note: 'Private-aided institution established in 1986 (Grades 9 to 12)',
  },
  {
    name: 'Aman Laghumati High School',
    area: 'Tarapur, Anand District',
    note: 'Co-educational secondary and higher secondary school',
  },
  {
    name: 'Success Tuition Classes',
    area: 'Sardarganj / Patel Colony, Anand',
    note: 'Long-standing academic coaching institution',
  },
  {
    name: 'Aafiyat Tuition Classes',
    area: 'Near Ganesh Chowkdi / Zakariya Masjid, Anand',
    note: 'Birthplace of the first Banu Hashim competitions',
  },
  {
    name: 'Reliance Sports',
    area: 'Polson Dairy Road, Ganesh Chowkdi, Anand 388001',
    note: 'Community trustee sporting goods partner in Anand',
  },
];

export const TOTAL_DUROOD_COUNT = DUROOD_WINNERS.reduce((acc, w) => acc + w.countNumber, 0);
export const TOTAL_STUDENT_AWARDS =
  SIRAT_WINNERS.length +
  DUROOD_WINNERS.length +
  HISTORY_GROUP_A.length +
  HISTORY_GROUP_B.length +
  FIKR_E_IQBAL_WINNERS.length;
