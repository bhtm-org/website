import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND, Lang } from '../data/evergreenData';

export type PageView = 'home' | 'media';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  page: PageView;
  onNavigate: (page: PageView, hash?: string) => void;
}

const NAV_ITEMS: { hash: string; en: string; gu: string; ur: string; isMedia?: boolean }[] = [
  { hash: '#home', en: 'Home', gu: 'હોમ', ur: 'ہوم' },
  { hash: '#about', en: 'About', gu: 'પરિચય', ur: 'تعارف' },
  { hash: '#vision-mission', en: 'Vision & Mission', gu: 'વિઝન અને મિશન', ur: 'وژن و مشن' },
  { hash: '#values', en: 'Values', gu: 'મૂલ્યો', ur: 'اقدار' },
  { hash: '#focus', en: 'Our Focus', gu: 'અમારું ફોકસ', ur: 'ہمارے اہداف' },
  { hash: '#team', en: 'Our Team', gu: 'અમારી ટીમ', ur: 'ہماری ٹیم' },
  { hash: '#/media', en: 'Media', gu: 'મીડિયા', ur: 'میڈیا', isMedia: true },
  { hash: '#involve', en: 'Get Involved', gu: 'જોડાઓ', ur: 'شامل ہوں' },
];

const CONTACT_LABEL: Record<Lang, string> = {
  en: 'Contact',
  gu: 'સંપર્ક',
  ur: 'رابطہ',
};

const CONTACT_CTA: Record<Lang, string> = {
  en: 'Contact Us',
  gu: 'સંપર્ક કરો',
  ur: 'رابطہ کریں',
};

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, page, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (item: (typeof NAV_ITEMS)[number], e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (item.isMedia) {
      onNavigate('media');
    } else {
      onNavigate('home', item.hash);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E4DFD3] shadow-[0_6px_30px_rgba(4,47,36,0.06)] py-2.5'
          : 'bg-gradient-to-b from-[#042F24]/92 via-[#042F24]/56 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home', '#home');
          }}
          className="flex items-center gap-3 group shrink-0"
        >
          <BrandMark className="h-11 w-11 sm:h-12 sm:w-12 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_8px_rgba(4,47,36,0.2)]" />
          <div className="leading-tight">
            <p
              className={`font-display font-bold text-base sm:text-lg tracking-tight ${
                scrolled ? 'text-[#042F24]' : 'text-[#FAF8F3]'
              }`}
            >
              {BRAND.name[lang]}
            </p>
            <p
              className={`text-[10px] sm:text-[11px] uppercase tracking-[0.14em] ${
                scrolled ? 'text-[#4C5D55]' : 'text-[#D4AF37]'
              }`}
            >
              {BRAND.location[lang]}
            </p>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActiveMedia = item.isMedia && page === 'media';
            return (
              <a
                key={item.hash}
                href={item.hash}
                onClick={(e) => handleLink(item, e)}
                className={`text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActiveMedia
                    ? scrolled
                      ? 'text-[#064E3B] font-bold underline underline-offset-4 decoration-[#B89122]'
                      : 'text-[#D4AF37] font-bold underline underline-offset-4'
                    : scrolled
                    ? 'text-[#31423A] hover:text-[#064E3B]'
                    : 'text-[#FAF8F3]/90 hover:text-[#D4AF37]'
                }`}
              >
                {item[lang]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold border ${
              scrolled
                ? 'bg-[#F2EEE4] border-[#E4DFD3]'
                : 'bg-[#042F24]/70 border-[#D4AF37]/40 backdrop-blur-sm'
            }`}
            role="group"
            aria-label="Language switcher"
            dir="ltr"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                  : scrolled
                  ? 'text-[#4C5D55] hover:text-[#064E3B]'
                  : 'text-[#FAF8F3]/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('gu')}
              className={`px-2.5 py-1 rounded-full transition-all font-gu cursor-pointer ${
                lang === 'gu'
                  ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                  : scrolled
                  ? 'text-[#4C5D55] hover:text-[#064E3B]'
                  : 'text-[#FAF8F3]/80 hover:text-white'
              }`}
            >
              ગુજ
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-2.5 py-1 rounded-full transition-all font-urdu leading-tight cursor-pointer ${
                lang === 'ur'
                  ? 'bg-[#064E3B] text-[#FAF8F3] shadow-sm'
                  : scrolled
                  ? 'text-[#4C5D55] hover:text-[#064E3B]'
                  : 'text-[#FAF8F3]/80 hover:text-white'
              }`}
            >
              اردو
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', '#contact');
            }}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
              scrolled
                ? 'bg-[#064E3B] text-[#FAF8F3] hover:bg-[#0B634B]'
                : 'bg-[#D4AF37] text-[#042F24] hover:bg-[#E3C152]'
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{CONTACT_LABEL[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`xl:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#042F24] hover:bg-[#E8F2EE]'
                : 'text-[#FAF8F3] hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-[#FAF8F3] border-b border-[#E4DFD3] px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                onClick={(e) => handleLink(item, e)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                  item.isMedia && page === 'media'
                    ? 'bg-[#E8F2EE] text-[#064E3B] font-bold'
                    : 'text-[#16231D] hover:bg-[#E8F2EE] hover:text-[#064E3B]'
                }`}
              >
                {item[lang]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                onNavigate('home', '#contact');
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#064E3B] text-[#FAF8F3] text-sm font-semibold"
            >
              <Phone className="h-4 w-4" />
              {CONTACT_CTA[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
