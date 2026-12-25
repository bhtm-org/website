import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Compass,
  Film,
  Globe,
  Home,
  Info,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND, Lang } from '../data/evergreenData';
import { PageView, buildPath } from '../utils/routes';

export type { PageView };

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  page: PageView;
  activeSection: string;
  onNavigate: (page: PageView, section?: string) => void;
}

const NAV_ITEMS: {
  section: string;
  en: string;
  gu: string;
  ur: string;
  icon: React.FC<{ className?: string }>;
  isMedia?: boolean;
}[] = [
  { section: 'home', en: 'Home', gu: 'હોમ', ur: 'ہوم', icon: Home },
  { section: 'about', en: 'About', gu: 'પરિચય', ur: 'تعارف', icon: Info },
  { section: 'vision-mission', en: 'Vision & Mission', gu: 'વિઝન અને મિશન', ur: 'وژن و مشن', icon: Compass },
  { section: 'values', en: 'Values', gu: 'મૂલ્યો', ur: 'اقدار', icon: ShieldCheck },
  { section: 'focus', en: 'Our Focus', gu: 'અમારું ફોકસ', ur: 'ہمارے اہداف', icon: Sparkles },
  { section: 'team', en: 'Our Team', gu: 'અમારી ટીમ', ur: 'ہماری ٹیم', icon: Users },
  { section: 'media', en: 'Media', gu: 'મીડિયા', ur: 'میڈیا', icon: Film, isMedia: true },
  { section: 'involve', en: 'Get Involved', gu: 'જોડાઓ', ur: 'شامل ہوں', icon: MessageCircle },
];

const LANG_OPTIONS: { key: Lang; short: string; full: string; cls: string }[] = [
  { key: 'en', short: 'EN', full: 'English', cls: '' },
  { key: 'gu', short: 'ગુજ', full: 'ગુજરાતી', cls: 'font-gu' },
  { key: 'ur', short: 'اردو', full: 'اردو', cls: 'font-urdu' },
];

const CONTACT_LABEL: Record<Lang, string> = {
  en: 'Contact',
  gu: 'સંપર્ક',
  ur: 'رابطہ',
};

const CALL_LABEL: Record<Lang, string> = {
  en: 'Call Now',
  gu: 'કોલ કરો',
  ur: 'کال کریں',
};

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  page,
  activeSection,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const hrefFor = (section: string, isMedia?: boolean) =>
    buildPath({ lang, page: isMedia ? 'media' : 'home', section });

  const handleLink = (section: string, isMedia?: boolean, e?: React.MouseEvent) => {
    e?.preventDefault();
    setOpen(false);
    setLangMenuOpen(false);
    onNavigate(isMedia ? 'media' : 'home', section);
  };

  const currentLang = LANG_OPTIONS.find((l) => l.key === lang) || LANG_OPTIONS[0];

  const bottomTabs = [
    { section: 'home', label: { en: 'Home', gu: 'હોમ', ur: 'ہوم' }, icon: Home },
    { section: 'focus', label: { en: 'Focus', gu: 'ફોકસ', ur: 'اہداف' }, icon: Sparkles },
    { section: 'media', label: { en: 'Media', gu: 'મીડિયા', ur: 'میڈیا' }, icon: Film, isMedia: true },
    { section: 'team', label: { en: 'Team', gu: 'ટીમ', ur: 'ٹیم' }, icon: Users },
    { section: 'contact', label: { en: 'Contact', gu: 'સંપર્ક', ur: 'رابطہ' }, icon: Phone },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
          scrolled || open
            ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E4DFD3] shadow-[0_6px_30px_rgba(4,47,36,0.06)] py-2.5'
            : 'bg-gradient-to-b from-[#042F24]/92 via-[#042F24]/60 to-transparent py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2.5">
          <a
            href={hrefFor('home')}
            onClick={(e) => handleLink('home', false, e)}
            className="flex items-center gap-2.5 group min-w-0 flex-1 xl:flex-none"
          >
            <BrandMark className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_8px_rgba(4,47,36,0.2)]" />
            <div className="min-w-0">
              <p
                className={`font-display font-bold tracking-tight ${
                  lang === 'ur'
                    ? 'text-[15px] sm:text-lg leading-[1.55] font-urdu-display whitespace-nowrap'
                    : lang === 'gu'
                    ? 'text-[14px] sm:text-lg leading-[1.3] font-gu-display truncate'
                    : 'text-[15px] sm:text-lg leading-tight truncate'
                } ${scrolled || open ? 'text-[#042F24]' : 'text-[#FAF8F3]'}`}
              >
                {BRAND.name[lang]}
              </p>
              <p
                className={`text-[10px] sm:text-[11px] truncate ${
                  lang === 'ur'
                    ? 'leading-[1.4] font-urdu'
                    : lang === 'gu'
                    ? 'leading-[1.35] font-gu'
                    : 'uppercase tracking-[0.12em] leading-tight'
                } ${scrolled || open ? 'text-[#4C5D55]' : 'text-[#D4AF37]'}`}
              >
                {BRAND.location[lang]}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Capsule */}
          <nav
            aria-label="Main navigation"
            className={`hidden xl:flex items-center gap-0.5 px-1.5 py-1 rounded-full border transition-all shrink-0 ${
              scrolled
                ? 'bg-[#F2EEE4]/95 border-[#DED8C8] shadow-inner'
                : 'bg-[#042F24]/55 border-[#D4AF37]/25 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.18)]'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.isMedia
                ? page === 'media'
                : page === 'home' && activeSection === item.section;
              return (
                <a
                  key={item.section}
                  href={hrefFor(item.section, item.isMedia)}
                  onClick={(e) => handleLink(item.section, item.isMedia, e)}
                  className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all ${
                    lang === 'ur'
                      ? 'text-[14.5px] font-semibold leading-[1.5]'
                      : lang === 'gu'
                      ? 'text-[13.5px] font-semibold leading-[1.35]'
                      : 'text-[13px] font-semibold tracking-[0.01em]'
                  } ${
                    isActive
                      ? scrolled
                        ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                        : 'bg-[#D4AF37]/20 text-[#F3D878] ring-1 ring-[#D4AF37]/45'
                      : scrolled
                      ? 'text-[#31423A] hover:bg-white hover:text-[#064E3B] hover:shadow-xs'
                      : 'text-[#EEF4F0]/90 hover:bg-white/10 hover:text-[#F3D878]'
                  }`}
                >
                  {item[lang]}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <div
              className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold border ${
                scrolled
                  ? 'bg-[#F2EEE4] border-[#E4DFD3]'
                  : 'bg-[#042F24]/75 border-[#D4AF37]/45 backdrop-blur-sm'
              }`}
              role="group"
              aria-label="Language switcher"
              dir="ltr"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setLang(opt.key)}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${opt.cls} ${
                    lang === opt.key
                      ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                      : scrolled
                      ? 'text-[#4C5D55] hover:text-[#064E3B]'
                      : 'text-[#FAF8F3]/85 hover:text-white'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <a
              href={hrefFor('contact')}
              onClick={(e) => handleLink('contact', false, e)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                scrolled
                  ? 'bg-[#064E3B] text-[#FAF8F3] hover:bg-[#0B634B]'
                  : 'bg-[#D4AF37] text-[#042F24] hover:bg-[#E3C152]'
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{CONTACT_LABEL[lang]}</span>
            </a>
          </div>

          {/* Mobile & Tablet App-Friendly Controls */}
          <div className="flex xl:hidden items-center gap-1.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label="Switch language"
                className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  scrolled || open
                    ? 'bg-[#F2EEE4] border-[#DED8C8] text-[#042F24]'
                    : 'bg-[#042F24]/75 border-[#D4AF37]/50 text-[#FAF8F3] backdrop-blur-sm'
                }`}
              >
                <Globe className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span className={currentLang.cls}>{currentLang.short}</span>
                <ChevronDown className="h-3 w-3 opacity-75" />
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLangMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    dir="ltr"
                    className={`absolute top-11 z-50 w-36 rounded-2xl bg-white border border-[#E4DFD3] shadow-xl p-1.5 ${
                      lang === 'ur' ? 'left-0' : 'right-0'
                    }`}
                  >
                    {LANG_OPTIONS.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setLang(opt.key);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${opt.cls} ${
                          lang === opt.key
                            ? 'bg-[#064E3B] text-[#FAF8F3]'
                            : 'text-[#16231D] hover:bg-[#F2F7F4]'
                        }`}
                      >
                        <span>{opt.full}</span>
                        <span className="text-[10px] opacity-75">{opt.short}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setLangMenuOpen(false);
                setOpen((v) => !v);
              }}
              className={`h-9 w-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer border ${
                scrolled || open
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FAF8F3]'
                  : 'bg-[#042F24]/75 border-white/25 text-[#FAF8F3]'
              }`}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile App Full-Sheet Navigation Drawer */}
      {open && (
        <div className="xl:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-[#031A14]/55 backdrop-blur-xs"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label="Mobile navigation"
            className="relative top-[68px] mx-3 max-h-[calc(100dvh-148px)] overflow-y-auto rounded-3xl bg-[#FAF8F3] border border-[#E4DFD3] shadow-2xl p-4"
          >
            <div
              dir="ltr"
              className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#EFEBE0] border border-[#E2DCCE] mb-4"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setLang(opt.key)}
                  className={`min-h-[42px] rounded-xl text-sm font-semibold transition-all cursor-pointer ${opt.cls} ${
                    lang === opt.key
                      ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                      : 'text-[#3A4D44] hover:bg-white/60'
                  }`}
                >
                  {opt.full}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.isMedia
                  ? page === 'media'
                  : page === 'home' && activeSection === item.section;
                return (
                  <a
                    key={item.section}
                    href={hrefFor(item.section, item.isMedia)}
                    onClick={(e) => handleLink(item.section, item.isMedia, e)}
                    className={`flex items-center gap-3 px-4 min-h-[46px] rounded-2xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#064E3B] text-[#FAF8F3]'
                        : 'text-[#16231D] hover:bg-[#E8F2EE] active:bg-[#D8EAE2]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#D4AF37]' : 'text-[#064E3B]'
                      }`}
                    />
                    <span>{item[lang]}</span>
                  </a>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t border-[#E4DFD3]">
              <a
                href={`tel:+91${BRAND.phones[0].raw}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] text-[#042F24] text-xs font-bold shadow-sm"
              >
                <Phone className="h-4 w-4" />
                <span>{CALL_LABEL[lang]}</span>
              </a>
              <a
                href={`https://wa.me/91${BRAND.phones[0].raw}`}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#064E3B] text-[#FAF8F3] text-xs font-bold shadow-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Native Mobile App Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-md border-t border-[#E4DFD3] shadow-[0_-6px_24px_rgba(4,47,36,0.08)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.isMedia
              ? page === 'media'
              : page === 'home' && activeSection === tab.section;
            return (
              <a
                key={tab.section}
                href={hrefFor(tab.section, tab.isMedia)}
                onClick={(e) => handleLink(tab.section, tab.isMedia, e)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-[#064E3B]' : 'text-[#5B6D64] active:text-[#064E3B]'
                }`}
              >
                <span
                  className={`p-1.5 rounded-full transition-colors ${
                    isActive ? 'bg-[#E8F2EE] text-[#064E3B]' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate max-w-[60px]">{tab.label[lang]}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
