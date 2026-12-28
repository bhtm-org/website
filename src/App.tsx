import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Feather,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Target,
  Users,
} from 'lucide-react';
import { Navbar, PageView } from './components/Navbar';
import { BrandMark, DividerStar } from './components/BrandMark';
import { TeamSection } from './components/TeamSection';
import { JoinSection } from './components/JoinSection';
import { MediaPage } from './components/MediaPage';
import { WorkPlan2027 } from './components/WorkPlan2027';
import { MediaItem } from './data/mediaData';

const AdminPage = lazy(() =>
  import('./components/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const EventPage = lazy(() =>
  import('./components/EventPage').then((m) => ({ default: m.EventPage }))
);
import {
  AdminSection,
  MediaFilter,
  ROUTE_TITLES,
  SECTION_DOM_ID,
  buildPath,
  parseRoute,
} from './utils/routes';
import {
  ABOUT,
  AUDIENCE_GROUPS,
  BRAND,
  CORE_VALUES,
  FOCUS_AREAS,
  Lang,
  MISSION,
  PHILOSOPHY_POINTS,
  VISION,
} from './data/evergreenData';

const valueIcon = (icon: string) => {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-5 w-5" />;
    case 'book':
      return <BookOpen className="h-5 w-5" />;
    case 'brain':
      return <Brain className="h-5 w-5" />;
    case 'feather':
      return <Feather className="h-5 w-5" />;
    case 'scale':
      return <Scale className="h-5 w-5" />;
    default:
      return <Users className="h-5 w-5" />;
  }
};

const UI = {
  heroBtnPrimary: {
    en: 'Competitions',
    gu: 'સ્પર્ધાઓ',
    ur: 'مقابلے',
  },
  heroBtnSecondary: {
    en: 'Our Vision & Mission',
    gu: 'વિઝન અને મિશન',
    ur: 'ہمارا وژن اور مشن',
  },
  valuesEyebrow: { en: 'Our Values', gu: 'અમારા મૂલ્યો', ur: 'ہماری اقدار' },
  valuesHeading: {
    en: 'What We Stand For',
    gu: 'અમે શા માટે ઊભા છીએ',
    ur: 'جن اصولوں پر ہم قائم ہیں',
  },
  focusEyebrow: { en: 'Permanent Commitments', gu: 'કાયમી પ્રતિબદ્ધતાઓ', ur: 'مستقل ترجیحات' },
  focusHeading: {
    en: 'Our Areas of Focus',
    gu: 'અમારા મુખ્ય કાર્યક્ષેત્રો',
    ur: 'ہمارے نمایاں شعبہ جات',
  },
  focusSub: {
    en: 'Long-term areas of commitment that shape our educational vision, community partnerships, and direction for future generations.',
    gu: 'અમારા શૈક્ષણિક વિઝન, સામાજિક સહયોગ અને આવનારી પેઢીઓના વિકાસને દિશા આપતા દીર્ઘકાલીન ક્ષેત્રો.',
    ur: 'وہ طویل المدتی عزم و اہداف جو ہمارے تعلیمی وژن، سماجی شراکت داری اور آنے والی نسلوں کی سمت کا تعین کرتے ہیں۔',
  },
  serveEyebrow: {
    en: 'Who We Aim to Serve',
    gu: 'અમે કોના માટે કાર્યરત છીએ',
    ur: 'ہمارا دائرہ کار',
  },
  serveHeading: {
    en: 'A Mission That Connects People Through Education',
    gu: 'શિક્ષણ દ્વારા સમાજને જોડતું મિશન',
    ur: 'ایک مشن جو تعلیم کے ذریعے سب کو جوڑتا ہے',
  },
  serveSub: {
    en: 'Lasting progress grows when learners, families, educators, scholars, and community institutions move forward together.',
    gu: 'જ્યારે વિદ્યાર્થીઓ, પરિવારો, શિક્ષકો, ઉલેમા અને સામાજિક સંસ્થાઓ સાથે મળીને આગળ વધે ત્યારે જ સાચી પ્રગતિ શક્ય બને છે.',
    ur: 'پائیدار ترقی اسی وقت پروان چڑھتی ہے جب طلباء، والدین، اساتذہ، علماء اور تعلیمی ادارے سب مل کر آگے بڑھیں۔',
  },
  philEyebrow: { en: 'Our Philosophy', gu: 'અમારી વિચારધારા', ur: 'ہمارا تعلیمی فلسفہ' },
  philHeading: {
    en: 'Education Should Develop More Than Academic Knowledge.',
    gu: 'શિક્ષણ માત્ર પાઠ્યપુસ્તકના જ્ઞાન કરતાં વધુ વિકાસ કરે.',
    ur: 'تعلیم محض نصابی معلومات سے بڑھ کر ہونی چاہیے۔',
  },
  philSub: {
    en: 'We believe meaningful education develops an individual in five interconnected ways:',
    gu: 'અમે માનીએ છીએ કે અર્થપૂર્ણ શિક્ષણ વ્યક્તિનો પાંચ રીતે વિકાસ કરે છે:',
    ur: 'ہم سمجھتے ہیں کہ بامقصد تعلیم انسان کو پانچ اہم پہلوؤں سے سنوارتی ہے:',
  },
  philQuote: {
    en: '“Our approach is guided by the belief that educational development and community development should go hand in hand.”',
    gu: '“અમારો અભિગમ એ માન્યતા પર આધારિત છે કે શૈક્ષણિક વિકાસ અને સામાજિક વિકાસ હંમેશા સાથે ચાલવા જોઈએ.”',
    ur: '«ہمارا طریقۂ کار اس یقین پر مبنی ہے کہ تعلیمی ترقی اور سماجی ترقی کو ہمیشہ ساتھ ساتھ چلنا چاہیے۔»',
  },
  footerCol1: { en: 'Identity', gu: 'ઓળખ', ur: 'تعارف' },
  footerCol2: { en: 'Commitments', gu: 'પ્રતિબદ્ધતાઓ', ur: 'اہداف' },
  footerCol3: { en: 'Contact', gu: 'સંપર્ક', ur: 'رابطہ' },
  navHome: { en: 'Home', gu: 'હોમ', ur: 'ہوم' },
  navAbout: { en: 'About Us', gu: 'અમારો પરિચય', ur: 'ہمارا تعارف' },
  navVM: { en: 'Vision & Mission', gu: 'વિઝન અને મિશન', ur: 'وژن اور مشن' },
  navValues: { en: 'What We Stand For', gu: 'અમારા મૂલ્યો', ur: 'ہماری اقدار' },
  navFocus: { en: 'Areas of Focus', gu: 'મુખ્ય કાર્યક્ષેત્રો', ur: 'ہمارے شعبہ جات' },
  navServe: { en: 'Who We Aim to Serve', gu: 'અમે કોના માટે કાર્યરત છીએ', ur: 'ہمارا دائرہ کار' },
  navTeam: { en: 'Our Team', gu: 'અમારી ટીમ', ur: 'ہماری ٹیم' },
  navMedia: { en: 'Media Gallery', gu: 'મીડિયા ગેલેરી', ur: 'میڈیا گیلری' },
  navInvolve: { en: 'Get Involved', gu: 'જોડાઓ', ur: 'شامل ہوں' },
};

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname, window.location.hash, 'en')
      : { lang: 'en' as Lang, page: 'home' as PageView, section: 'home', mediaFilter: 'all' as MediaFilter, mediaItemId: null };

  const [lang, setLangState] = useState<Lang>(initialRoute.lang);
  const [page, setPage] = useState<PageView>(initialRoute.page);
  const [activeSection, setActiveSection] = useState<string>(initialRoute.section);
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>(initialRoute.mediaFilter);
  const [mediaItemId, setMediaItemId] = useState<string | null>(initialRoute.mediaItemId);
  const [adminSection, setAdminSection] = useState<AdminSection>(
    initialRoute.adminSection || 'overview'
  );
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);
  const [showTop, setShowTop] = useState(false);
  const isRtl = lang === 'ur';
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  const handleMediaUpdated = useCallback((items: MediaItem[]) => {
    setUploadedMedia(items);
  }, []);

  // Load dynamic uploaded media from Vercel Blob (non-blocking)
  useEffect(() => {
    fetch('/api/media')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { items?: MediaItem[] } | null) => {
        if (data && Array.isArray(data.items)) {
          setUploadedMedia(data.items);
        }
      })
      .catch(() => {});
  }, []);

  // Track unique visitor (once per browser/day IST) and page views (matching Vercel Analytics)
  useEffect(() => {
    if (page === 'admin') return;
    try {
      const todayIst = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
      const dayKey = 'bhtm_vid_day';
      const isUnique = window.localStorage.getItem(dayKey) !== todayIst;
      if (isUnique) {
        window.localStorage.setItem(dayKey, todayIst);
      }
      const routePath = buildPath({ lang, page, section: activeSection, mediaFilter, mediaItemId });
      fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: routePath,
          isUnique,
          referrer: document.referrer || '',
        }),
      }).catch(() => {});
    } catch {
      // ignore storage errors
    }
  }, [lang, page, activeSection, mediaFilter, mediaItemId]);

  // Sync HTML lang/dir and per-route SEO title
  useEffect(() => {
    document.documentElement.dir = page === 'admin' ? 'ltr' : isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = page === 'admin' ? 'en' : lang;
    const titleKey =
      page === 'admin'
        ? 'admin'
        : page === 'event'
        ? 'event'
        : page === 'media'
        ? 'media'
        : activeSection;
    document.title = (ROUTE_TITLES[titleKey] || ROUTE_TITLES.home)[lang];
  }, [lang, isRtl, page, activeSection]);

  // Initial deep-link scroll on direct URL load (e.g. /team, /gu/focus, /ur/contact)
  useEffect(() => {
    if (initialRoute.page === 'home' && initialRoute.section !== 'home') {
      const domId = SECTION_DOM_ID[initialRoute.section] || initialRoute.section;
      setTimeout(() => {
        document.getElementById(domId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Browser Back / Forward navigation support
  useEffect(() => {
    const onPop = () => {
      const next = parseRoute(window.location.pathname, window.location.hash, 'en');
      setLangState(next.lang);
      setPage(next.page);
      setActiveSection(next.section);
      setMediaFilter(next.mediaFilter);
      setMediaItemId(next.mediaItemId);
      setAdminSection(next.adminSection || 'overview');
      if (next.page === 'home') {
        if (next.section === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setTimeout(() => {
            document
              .getElementById(SECTION_DOM_ID[next.section] || next.section)
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pushUrl = (next: {
    lang: Lang;
    page: PageView;
    section?: string;
    mediaFilter?: MediaFilter;
    mediaItemId?: string | null;
    adminSection?: AdminSection;
  }) => {
    const url = buildPath(next);
    if (window.location.pathname !== url || window.location.hash) {
      window.history.pushState(null, '', url);
    }
  };

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    pushUrl({
      lang: nextLang,
      page,
      section: activeSection,
      mediaFilter,
      mediaItemId,
    });
  };

  const handleNavigate = (target: PageView, section = 'home') => {
    if (target === 'event') {
      setPage('event');
      pushUrl({ lang, page: 'event' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target === 'admin') {
      setPage('admin');
      pushUrl({ lang, page: 'admin' });
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (target === 'media') {
      setPage('media');
      setMediaFilter('all');
      setMediaItemId(null);
      pushUrl({ lang, page: 'media', mediaFilter: 'all', mediaItemId: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasSubpage = page === 'media' || page === 'event';
    setPage('home');
    setActiveSection(section);
    setMediaItemId(null);
    pushUrl({ lang, page: 'home', section });

    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const domId = SECTION_DOM_ID[section] || section;
      setTimeout(
        () => {
          document.getElementById(domId)?.scrollIntoView({ behavior: 'smooth' });
        },
        wasSubpage ? 80 : 0
      );
    }
  };

  const handleMediaFilter = (nextFilter: MediaFilter) => {
    setMediaFilter(nextFilter);
    setMediaItemId(null);
    pushUrl({ lang, page: 'media', mediaFilter: nextFilter, mediaItemId: null });
  };

  const handleMediaItem = (id: string | null) => {
    setMediaItemId(id);
    pushUrl({ lang, page: 'media', mediaFilter, mediaItemId: id });
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleAdminSection = (nextSection: AdminSection) => {
    setPage('admin');
    setAdminSection(nextSection);
    pushUrl({ lang, page: 'admin', adminSection: nextSection });
  };

  if (page === 'admin') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#042F24] flex items-center justify-center text-[#F0D578] text-sm">
            Loading Admin Hub...
          </div>
        }
      >
        <AdminPage
          section={adminSection}
          onNavigateSection={handleAdminSection}
          onBackHome={() => handleNavigate('home', 'home')}
          onMediaUpdated={handleMediaUpdated}
        />
      </Suspense>
    );
  }

  return (
    <div
      id="home"
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#FAF8F3] text-[#16231D] ${
        lang === 'gu' ? 'font-gu' : lang === 'ur' ? 'font-urdu' : ''
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className={`fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#B89122] via-[#E5C45A] to-[#B89122] z-[60] ${
          isRtl ? 'origin-right' : 'origin-left'
        }`}
      />
      <Navbar
        lang={lang}
        setLang={setLang}
        page={page}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {page === 'event' ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#042F24] flex items-center justify-center text-[#F0D578] text-sm">
              Loading program details...
            </div>
          }
        >
          <EventPage lang={lang} onBackHome={() => handleNavigate('home', 'home')} />
        </Suspense>
      ) : page === 'media' ? (
        <MediaPage
          lang={lang}
          filter={mediaFilter}
          activeItemId={mediaItemId}
          extraItems={uploadedMedia}
          onFilterChange={handleMediaFilter}
          onSelectItem={handleMediaItem}
          onBackHome={() => handleNavigate('home', 'home')}
        />
      ) : (
        <>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#042F24]">
        <img
          src="/hero-sanctuary.webp"
          alt="Serene Indo-Islamic courtyard inspired by Gujarat heritage"
          width={1344}
          height={756}
          fetchPriority="high"
          decoding="sync"
          className={`absolute inset-0 w-full h-full object-cover object-center ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(260deg, rgba(4,47,36,0.96) 0%, rgba(4,47,36,0.88) 52%, rgba(4,47,36,0.52) 82%, rgba(4,47,36,0.28) 100%)'
              : 'linear-gradient(100deg, rgba(4,47,36,0.96) 0%, rgba(4,47,36,0.88) 52%, rgba(4,47,36,0.52) 82%, rgba(4,47,36,0.28) 100%)',
          }}
        />
        <div className="absolute inset-0 sanctuary-surface-hero pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <p
              className={`text-[#E5C45A] ${
                isRtl
                  ? 'font-urdu-display font-bold text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.7] py-0.5'
                  : lang === 'gu'
                  ? 'font-gu-display font-bold text-xl sm:text-2xl lg:text-[1.85rem] leading-[1.35]'
                  : 'font-semibold text-xs sm:text-[13px] uppercase tracking-[0.22em]'
              }`}
            >
              {BRAND.name[lang]}
            </p>
            <p
              className={`text-[#DDE8E2] ${
                isRtl
                  ? 'font-urdu text-sm sm:text-base font-medium mt-1.5 leading-[1.9] text-[#E6ECE9]'
                  : lang === 'gu'
                  ? 'font-gu text-sm sm:text-base font-medium mt-2 leading-[1.6] text-[#E6ECE9]'
                  : 'text-[11px] sm:text-xs uppercase tracking-[0.16em] mt-1.5 text-[#C9DAD1]'
              }`}
            >
              {BRAND.managedLine[lang]}
            </p>

            <h1
              className={`font-display font-bold text-[#FAF8F3] mt-6 ${
                isRtl
                  ? 'font-urdu-display text-[2.15rem] sm:text-5xl lg:text-[3.75rem] leading-[1.65]'
                  : lang === 'gu'
                  ? 'font-gu-display text-[2.25rem] sm:text-5xl lg:text-[3.85rem] leading-[1.3]'
                  : 'text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-tight'
              }`}
            >
              <span className="block">{BRAND.heroHeadlineLine1[lang]}</span>
              <span className="block text-[#D4AF37]">{BRAND.heroHeadlineLine2[lang]}</span>
              <span className="block">{BRAND.heroHeadlineLine3[lang]}</span>
            </h1>

            <p
              className={`text-[#E9DFC4] mt-6 max-w-2xl ${
                isRtl ? 'font-urdu-display text-xl sm:text-2xl leading-[1.9]' : 'font-display italic text-xl sm:text-2xl'
              }`}
            >
              {BRAND.heroLead[lang]}
            </p>

            <p
              className={`text-[#CFDCD5] mt-4 max-w-2xl ${
                isRtl ? 'text-base sm:text-[17px] leading-[1.95]' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {BRAND.heroBody[lang]}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={buildPath({ lang, page: 'event' })}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('event');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#042F24] text-sm font-bold hover:bg-[#E4C252] transition-all shadow-lg"
              >
                <span>{UI.heroBtnPrimary[lang]}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href={buildPath({ lang, page: 'home', section: 'vision-mission' })}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('home', 'vision-mission');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-[#FAF8F3] border border-white/25 hover:bg-white/20 text-sm font-semibold transition-all backdrop-blur-sm"
              >
                <span>{UI.heroBtnSecondary[lang]}</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#064E3B] via-[#D4AF37] to-[#064E3B]" />
      </section>

      {/* BRAND POSITIONING STRIP */}
      <section className="bg-white border-b border-[#E4DFD3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center flex flex-col items-center">
          <BrandMark className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 mb-6 drop-shadow-[0_14px_30px_rgba(4,47,36,0.14)]" />
          <p
            className={`font-display font-semibold text-[#042F24] ${
              isRtl ? 'text-xl sm:text-2xl lg:text-3xl leading-[1.9]' : 'text-xl sm:text-2xl lg:text-3xl tracking-tight'
            }`}
          >
            {BRAND.positioningTagline[lang]}
          </p>
          <p
            className={`font-semibold text-[#75570A] mt-2.5 ${
              isRtl ? 'text-sm' : 'text-[11px] sm:text-xs uppercase tracking-[0.2em]'
            }`}
          >
            {BRAND.valuesBanner[lang]}
          </p>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section id="about" className="py-20 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
                {ABOUT.eyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
                {ABOUT.heading[lang]}
              </h2>
              <div className="h-0.5 w-16 bg-[#D4AF37] mt-6" />
              <p className="text-xs uppercase tracking-[0.16em] text-[#4C5D55] mt-5 font-semibold">
                {BRAND.managedLine[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-[#33443C] leading-relaxed">
              {ABOUT.paragraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={idx === 0 ? 'text-lg sm:text-xl text-[#042F24] font-medium leading-relaxed' : ''}
                >
                  {p[lang]}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR VISION & 4. OUR MISSION */}
      <section id="vision-mission" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Vision Card */}
            <div className="relative overflow-hidden lg:col-span-5 bg-[#042F24] text-[#FAF8F3] rounded-2xl p-8 sm:p-10 border border-[#D4AF37]/40 sanctuary-surface flex flex-col justify-between shadow-lg">
              <img
                src="/logo-official.webp"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-10 -right-10 h-56 w-56 object-contain opacity-[0.07]"
              />
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mb-6">
                  <Compass className="h-6 w-6" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  {VISION.eyebrow[lang]}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF8F3] mt-2 leading-tight">
                  {VISION.heading[lang]}
                </h2>
                <p className="text-base text-[#E2ECE6] mt-5 leading-relaxed">
                  {VISION.body[lang]}
                </p>
                <p className="text-sm text-[#BDD0C6] mt-4 leading-relaxed">
                  {VISION.secondary[lang]}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/15">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  {BRAND.valuesBanner[lang]}
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-[#E4DFD3] shadow-[0_10px_32px_rgba(4,47,36,0.04)] flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A]">
                    {MISSION.eyebrow[lang]}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#042F24] mt-2 leading-tight">
                    {MISSION.heading[lang]}
                  </h2>
                </div>
                <div className="h-12 w-12 rounded-xl bg-[#E8F2EE] text-[#064E3B] flex items-center justify-center shrink-0">
                  <Target className="h-6 w-6" />
                </div>
              </div>

              <p className="text-sm text-[#4C5D55] mt-4 leading-relaxed">
                {MISSION.intro[lang]}
              </p>

              <ul className="mt-6 space-y-3.5 flex-1">
                {MISSION.commitments.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 pb-3 border-b border-[#F2EFE7] last:border-b-0 last:pb-0"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#064E3B] shrink-0 mt-1" />
                    <span className="text-sm sm:text-[15px] text-[#1D2E26] leading-relaxed">
                      {item[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHAT WE STAND FOR (CORE VALUES) */}
      <section id="values" className="py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
              {UI.valuesEyebrow[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24]">
              {UI.valuesHeading[lang]}
            </h2>
            <DividerStar className="mt-5" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <motion.article
                key={val.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-7 border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_12px_30px_rgba(4,47,36,0.05)] transition-all"
              >
                <div className="h-11 w-11 rounded-xl bg-[#E8F2EE] text-[#064E3B] flex items-center justify-center mb-5">
                  {valueIcon(val.icon)}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#042F24] leading-snug">
                  {val.title[lang]}
                </h3>
                <p className="text-sm text-[#4C5D55] mt-2.5 leading-relaxed">
                  {val.description[lang]}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR AREAS OF FOCUS */}
      <section id="focus" className="py-20 sm:py-24 bg-[#F3EFE6] border-t border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
              {UI.focusEyebrow[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {UI.focusHeading[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {UI.focusSub[lang]}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group bg-white rounded-2xl overflow-hidden border border-[#E4DFD3] hover:border-[#064E3B]/40 hover:shadow-[0_14px_34px_rgba(4,47,36,0.08)] transition-all flex flex-col ${
                  idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#ECE8DC] ${
                    idx === 0 ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between ${
                    idx === 0 ? 'lg:col-span-5 lg:p-9' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#75570A]">
                        {area.commitment[lang]}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#8A9890]" dir="ltr">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#042F24] leading-snug">
                      {area.title[lang]}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#4C5D55] mt-2.5 leading-relaxed">
                      {area.description[lang]}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHO WE AIM TO SERVE */}
      <section id="serve" className="py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
                {UI.serveEyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#042F24] leading-tight">
                {UI.serveHeading[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#4C5D55] mt-4 leading-relaxed">
                {UI.serveSub[lang]}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E4DFD3] border-y border-[#E4DFD3]">
              {AUDIENCE_GROUPS.map((group, idx) => (
                <div
                  key={group.id}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                >
                  <div className="sm:w-64 shrink-0 flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#75570A]" dir="ltr">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#042F24]">
                      {group.title[lang]}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#4C5D55] leading-relaxed flex-1">
                    {group.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. OUR PHILOSOPHY */}
      <section id="philosophy" className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#E4DFD3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75570A] mb-2">
              {UI.philEyebrow[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {UI.philHeading[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-4">{UI.philSub[lang]}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PHILOSOPHY_POINTS.map((pt) => (
              <div
                key={pt.number}
                className="rounded-2xl p-6 bg-[#FAF8F3] border border-[#E4DFD3] flex flex-col justify-between"
              >
                <span className="font-mono text-xs font-bold text-[#75570A]" dir="ltr">
                  {pt.number}
                </span>
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold text-[#064E3B]">
                    {pt.lead[lang]}
                  </h3>
                  <p className="text-sm text-[#4C5D55] mt-1.5 leading-relaxed">
                    {pt.detail[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className={`text-center text-[#042F24] mt-12 max-w-3xl mx-auto ${
              isRtl ? 'text-xl sm:text-2xl leading-[2.1]' : 'font-display italic text-xl sm:text-2xl'
            }`}
          >
            {UI.philQuote[lang]}
          </p>
        </div>
      </section>

      {/* 2027 WORK PLAN & PLANNED ROADMAP */}
      <WorkPlan2027
        lang={lang}
        onOpenPoster={(posterId) => {
          setPage('media');
          setMediaFilter('photo');
          setMediaItemId(posterId);
          pushUrl({ lang, page: 'media', mediaFilter: 'photo', mediaItemId: posterId });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* OUR TEAM */}
      <TeamSection lang={lang} />

      {/* 9. JOIN OUR PURPOSE & CONTACT */}
      <JoinSection lang={lang} />
        </>
      )}

      {/* INSTITUTIONAL FOOTER */}
      <footer className="bg-[#032119] text-[#B8CBC2] border-t border-white/10 pt-14 pb-24 lg:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <BrandMark className="h-14 w-14 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]" />
                <div>
                  <p className="font-display font-bold text-lg text-[#FAF8F3] leading-tight">
                    {BRAND.name[lang]}
                  </p>
                  <p className="text-[11px] text-[#D4AF37] uppercase tracking-wider">
                    {BRAND.location[lang]}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#9BB2A7] leading-relaxed">
                {BRAND.positioningBody[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {UI.footerCol1[lang]}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href={buildPath({ lang, page: 'home', section: 'home' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'home'); }} className="hover:text-white transition-colors">{UI.navHome[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'about' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'about'); }} className="hover:text-white transition-colors">{UI.navAbout[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'vision-mission' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'vision-mission'); }} className="hover:text-white transition-colors">{UI.navVM[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'values' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'values'); }} className="hover:text-white transition-colors">{UI.navValues[lang]}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {UI.footerCol2[lang]}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href={buildPath({ lang, page: 'home', section: 'focus' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'focus'); }} className="hover:text-white transition-colors">{UI.navFocus[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'serve' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'serve'); }} className="hover:text-white transition-colors">{UI.navServe[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'team' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'team'); }} className="hover:text-white transition-colors">{UI.navTeam[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'media', mediaFilter: 'all' })} onClick={(e) => { e.preventDefault(); handleNavigate('media'); }} className="hover:text-white transition-colors">{UI.navMedia[lang]}</a></li>
                <li><a href={buildPath({ lang, page: 'home', section: 'involve' })} onClick={(e) => { e.preventDefault(); handleNavigate('home', 'involve'); }} className="hover:text-white transition-colors">{UI.navInvolve[lang]}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-4">
                {UI.footerCol3[lang]}
              </h4>
              <div className="space-y-3 text-sm">
                {BRAND.phones.map((p) => (
                  <div key={p.raw} className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                    <a
                      href={`tel:+91${p.raw}`}
                      className="hover:text-white transition-colors tabular-nums"
                      dir="ltr"
                    >
                      {p.display}
                    </a>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <a
                    href={`https://wa.me/91${BRAND.phones[0].raw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-white transition-colors break-all"
                    dir="ltr"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <span>{BRAND.managedLine[lang]}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#89A296]">
            <p dir="ltr">© {new Date().getFullYear()} {BRAND.foundation.en}, Anand, Gujarat</p>
            <p className="uppercase tracking-[0.14em] text-[#D4AF37]">
              {BRAND.valuesBanner[lang]}
            </p>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className={`fixed bottom-20 lg:bottom-6 z-40 h-11 w-11 rounded-full bg-[#064E3B] text-[#D4AF37] border border-[#D4AF37]/50 shadow-xl flex items-center justify-center hover:bg-[#0B634B] transition-all cursor-pointer ${
            isRtl ? 'left-4 lg:left-6' : 'right-4 lg:right-6'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
