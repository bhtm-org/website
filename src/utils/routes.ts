import { Lang } from '../data/evergreenData';

export type PageView = 'home' | 'media' | 'admin' | 'event';
export type MediaFilter = 'all' | 'video' | 'photo';
export type AdminSection =
  | 'overview'
  | 'visitors'
  | 'analytics'
  | 'tools'
  | 'share'
  | 'inquiries'
  | 'media'
  | 'media-upload'
  | 'media-youtube'
  | 'media-library';

export interface RouteState {
  lang: Lang;
  page: PageView;
  section: string; // e.g. 'home', 'about', 'vision-mission', 'values', 'focus', 'serve', 'philosophy', 'team', 'involve', 'contact'
  mediaFilter: MediaFilter;
  mediaItemId: string | null;
  adminSection?: AdminSection;
}

export const SECTION_SLUGS: Record<string, string> = {
  home: '',
  about: 'about',
  'vision-mission': 'vision-mission',
  values: 'values',
  focus: 'focus',
  serve: 'serve',
  philosophy: 'philosophy',
  'roadmap-2027': 'roadmap-2027',
  team: 'team',
  involve: 'contact',
  contact: 'contact',
};

const SLUG_TO_SECTION: Record<string, string> = {
  '': 'home',
  home: 'home',
  about: 'about',
  'vision-mission': 'vision-mission',
  vision: 'vision-mission',
  mission: 'vision-mission',
  values: 'values',
  focus: 'focus',
  serve: 'serve',
  philosophy: 'philosophy',
  'roadmap-2027': 'roadmap-2027',
  team: 'team',
  leadership: 'team',
  'get-involved': 'contact',
  involve: 'contact',
  join: 'contact',
  contact: 'contact',
};

export const SECTION_DOM_ID: Record<string, string> = {
  home: 'home',
  about: 'about',
  'vision-mission': 'vision-mission',
  values: 'values',
  focus: 'focus',
  serve: 'serve',
  philosophy: 'philosophy',
  'roadmap-2027': 'roadmap-2027',
  team: 'team',
  involve: 'involve',
  contact: 'contact',
};

export function parseRoute(pathname: string, hash: string, fallbackLang: Lang = 'en'): RouteState {
  // Support legacy hash routes like #/media or #about
  const cleanHash = (hash || '').replace(/^#\/?/, '').trim();
  let workingPath = (pathname || '/').replace(/^\/+|\/+$/g, '');

  if ((!workingPath || workingPath === 'index.html') && cleanHash) {
    workingPath = cleanHash;
  }

  const parts = workingPath
    .split('/')
    .map((p) => decodeURIComponent(p).trim().toLowerCase())
    .filter(Boolean);

  let lang: Lang = fallbackLang;
  if (parts[0] === 'en' || parts[0] === 'gu' || parts[0] === 'ur') {
    lang = parts.shift() as Lang;
  }

  if (parts[0] === 'admin') {
    const sub = parts[1] || '';
    const sub2 = parts[2] || '';
    let adminSection: AdminSection = 'overview';
    if (sub === 'visitors' || sub === 'stats' || sub === 'pages') adminSection = 'visitors';
    else if (sub === 'analytics' || sub === 'countries' || sub === 'devices') adminSection = 'analytics';
    else if (sub === 'tools' || sub === 'links') adminSection = 'tools';
    else if (sub === 'share') adminSection = 'share';
    else if (sub === 'inquiries' || sub === 'inquiry' || sub === 'messages') adminSection = 'inquiries';
    else if (sub === 'media') {
      if (sub2 === 'upload' || sub2 === 'photo' || sub2 === 'poster') adminSection = 'media-upload';
      else if (sub2 === 'youtube' || sub2 === 'video') adminSection = 'media-youtube';
      else if (sub2 === 'library' || sub2 === 'list') adminSection = 'media-library';
      else adminSection = 'media';
    }
    return {
      lang,
      page: 'admin',
      section: 'home',
      mediaFilter: 'all',
      mediaItemId: null,
      adminSection,
    };
  }

  if (
    parts[0] === 'competitions' ||
    parts[0] === 'competition' ||
    parts[0] === 'seerat-abubakr' ||
    parts[0] === 'seerat' ||
    parts[0] === 'event' ||
    parts[0] === 'events'
  ) {
    return { lang, page: 'event', section: 'home', mediaFilter: 'all', mediaItemId: null };
  }

  if (parts[0] === 'media') {
    const sub = parts[1];
    if (!sub || sub === 'all') {
      return { lang, page: 'media', section: 'home', mediaFilter: 'all', mediaItemId: null };
    }
    if (sub === 'videos' || sub === 'video') {
      return { lang, page: 'media', section: 'home', mediaFilter: 'video', mediaItemId: null };
    }
    if (sub === 'photos' || sub === 'photo' || sub === 'posters') {
      return { lang, page: 'media', section: 'home', mediaFilter: 'photo', mediaItemId: null };
    }
    return { lang, page: 'media', section: 'home', mediaFilter: 'all', mediaItemId: sub };
  }

  const slug = parts[0] || '';
  const section = SLUG_TO_SECTION[slug] || 'home';
  return { lang, page: 'home', section, mediaFilter: 'all', mediaItemId: null };
}

export function buildPath(state: {
  lang: Lang;
  page: PageView;
  section?: string;
  mediaFilter?: MediaFilter;
  mediaItemId?: string | null;
  adminSection?: AdminSection;
}): string {
  const prefix = state.lang === 'en' ? '' : `/${state.lang}`;

  if (state.page === 'admin') {
    switch (state.adminSection) {
      case 'visitors':
        return '/admin/visitors';
      case 'analytics':
        return '/admin/analytics';
      case 'tools':
        return '/admin/tools';
      case 'share':
        return '/admin/share';
      case 'inquiries':
        return '/admin/inquiries';
      case 'media':
        return '/admin/media';
      case 'media-upload':
        return '/admin/media/upload';
      case 'media-youtube':
        return '/admin/media/youtube';
      case 'media-library':
        return '/admin/media/library';
      default:
        return '/admin';
    }
  }

  if (state.page === 'event') {
    return `/${state.lang}/competitions`;
  }

  if (state.page === 'media') {
    if (state.mediaItemId) {
      return `${prefix}/media/${state.mediaItemId}`;
    }
    if (state.mediaFilter === 'video') {
      return `${prefix}/media/videos`;
    }
    if (state.mediaFilter === 'photo') {
      return `${prefix}/media/photos`;
    }
    return `${prefix}/media`;
  }

  const sectionKey = state.section || 'home';
  const slug = SECTION_SLUGS[sectionKey] ?? '';
  if (!slug) {
    return prefix || '/';
  }
  return `${prefix}/${slug}`;
}

export const ROUTE_TITLES: Record<string, Record<Lang, string>> = {
  home: {
    en: 'Banu Hashim Talimi Mission | Knowledge, Values & Community Progress',
    gu: 'બનુ હાશિમ તાલીમી મિશન | જ્ઞાન, મૂલ્યો અને સમાજની પ્રગતિ',
    ur: 'بنو ہاشم تعلیمی مشن | علم، اقدار اور معاشرے کی ترقی',
  },
  about: {
    en: 'About Us | Banu Hashim Talimi Mission',
    gu: 'અમારો પરિચય | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہمارا تعارف | بنو ہاشم تعلیمی مشن',
  },
  'vision-mission': {
    en: 'Vision & Mission | Banu Hashim Talimi Mission',
    gu: 'વિઝન અને મિશન | બનુ હાશિમ તાલીમી મિશન',
    ur: 'وژن اور مشن | بنو ہاشم تعلیمی مشن',
  },
  values: {
    en: 'What We Stand For | Banu Hashim Talimi Mission',
    gu: 'અમારા મૂલ્યો | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہماری اقدار | بنو ہاشم تعلیمی مشن',
  },
  focus: {
    en: 'Our Areas of Focus | Banu Hashim Talimi Mission',
    gu: 'અમારા મુખ્ય કાર્યક્ષેત્રો | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہمارے نمایاں شعبہ جات | بنو ہاشم تعلیمی مشن',
  },
  serve: {
    en: 'Who We Aim to Serve | Banu Hashim Talimi Mission',
    gu: 'અમે કોના માટે કાર્યરત છીએ | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہمارا دائرہ کار | بنو ہاشم تعلیمی مشن',
  },
  philosophy: {
    en: 'Our Philosophy | Banu Hashim Talimi Mission',
    gu: 'અમારી વિચારધારા | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہمارا تعلیمی فلسفہ | بنو ہاشم تعلیمی مشن',
  },
  'roadmap-2027': {
    en: 'Work Plan for 2027 | Banu Hashim Talimi Mission',
    gu: 'વર્ષ ૨૦૨૭નું કાર્ય આયોજન | બનુ હાશિમ તાલીમી મિશન',
    ur: 'سال 2027 کا عملی منصوبہ | بنو ہاشم تعلیمی مشن',
  },
  team: {
    en: 'Core Leadership | Banu Hashim Talimi Mission',
    gu: 'મુખ્ય નેતૃત્વ | બનુ હાશિમ તાલીમી મિશન',
    ur: 'مرکزی قیادت | بنو ہاشم تعلیمی مشن',
  },
  involve: {
    en: 'Join Our Purpose | Banu Hashim Talimi Mission',
    gu: 'અમારા ઉદ્દેશ્ય સાથે જોડાઓ | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ہمارے مقصد میں شامل ہوں | بنو ہاشم تعلیمی مشن',
  },
  contact: {
    en: 'Join & Contact | Banu Hashim Talimi Mission',
    gu: 'જોડાઓ અને સંપર્ક | બનુ હાશિમ તાલીમી મિશન',
    ur: 'شامل ہوں اور رابطہ | بنو ہاشم تعلیمی مشن',
  },
  media: {
    en: 'Media Gallery | Banu Hashim Talimi Mission',
    gu: 'મીડિયા ગેલેરી | બનુ હાશિમ તાલીમી મિશન',
    ur: 'میڈیا گیلری | بنو ہاشم تعلیمی مشن',
  },
  admin: {
    en: 'Admin Portal | Banu Hashim Talimi Mission',
    gu: 'એડમિન પોર્ટલ | બનુ હાશિમ તાલીમી મિશન',
    ur: 'ایڈمن پورٹل | بنو ہاشم تعلیمی مشن',
  },
  event: {
    en: 'Competitions & Programs | Banu Hashim Talimi Mission',
    gu: 'સ્પર્ધાઓ અને કાર્યક્રમો | બનુ હાશિમ તાલીમી મિશન',
    ur: 'مقابلے اور پروگرام | بنو ہاشم تعلیمی مشن',
  },
};
