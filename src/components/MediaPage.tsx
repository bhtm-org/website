import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { BRAND, Lang } from '../data/evergreenData';
import { MEDIA_ITEMS, MediaItem } from '../data/mediaData';
import { MediaFilter, buildPath } from '../utils/routes';
import { DividerStar } from './BrandMark';

interface MediaPageProps {
  lang: Lang;
  filter: MediaFilter;
  activeItemId: string | null;
  extraItems?: MediaItem[];
  onFilterChange: (filter: MediaFilter) => void;
  onSelectItem: (id: string | null) => void;
  onBackHome: () => void;
}

const COPY: Record<
  Lang,
  {
    back: string;
    eyebrow: string;
    heading: string;
    sub: string;
    all: string;
    videos: string;
    photos: string;
    watch: string;
    view: string;
    close: string;
  }
> = {
  en: {
    back: 'Back to Home',
    eyebrow: 'Media & Field Highlights',
    heading: 'Visual Archive & Updates',
    sub: 'A separate gallery showcasing authentic moments, student learning sessions, and official posters from Banu Hashim Talimi Mission across Anand and Central Gujarat.',
    all: 'All Media',
    videos: 'Videos',
    photos: 'Posters & Photos',
    watch: 'Play Video',
    view: 'View Full',
    close: 'Close',
  },
  gu: {
    back: 'હોમ પર પાછા જાઓ',
    eyebrow: 'મીડિયા અને પ્રવૃત્તિ ગેલેરી',
    heading: 'દ્રશ્ય સંગ્રહ અને અપડેટ્સ',
    sub: 'આણંદ અને મધ્ય ગુજરાતમાં બનુ હાશિમ તાલીમી મિશનની વાસ્તવિક પ્રવૃત્તિઓ, વિદ્યાર્થી સત્રો અને સત્તાવાર પોસ્ટરોનો અલગ સંગ્રહ.',
    all: 'તમામ મીડિયા',
    videos: 'વીડિયો',
    photos: 'પોસ્ટર અને ફોટા',
    watch: 'વીડિયો જુઓ',
    view: 'મોટું જુઓ',
    close: 'બંધ કરો',
  },
  ur: {
    back: 'واپس ہوم پیج پر',
    eyebrow: 'میڈیا اور سرگرمی گیلری',
    heading: 'تصویری اور ویڈیو ریکارڈ',
    sub: 'آنند اور وسطی گجرات میں بنو ہاشم تعلیمی مشن کی تعلیمی سرگرمیوں، ویڈیوز اور باضابطہ پوسٹرز کے لیے ایک علیحدہ صفحہ۔',
    all: 'تمام میڈیا',
    videos: 'ویڈیوز',
    photos: 'پوسٹرز اور تصاویر',
    watch: 'ویڈیو چلائیں',
    view: 'مکمل دیکھیں',
    close: 'بند کریں',
  },
};

export const MediaPage: React.FC<MediaPageProps> = ({
  lang,
  filter,
  activeItemId,
  extraItems = [],
  onFilterChange,
  onSelectItem,
  onBackHome,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const allItems: MediaItem[] = [...extraItems, ...MEDIA_ITEMS];
  const active: MediaItem | null = activeItemId
    ? allItems.find((i) => i.id === activeItemId) || null
    : null;
  const isRtl = lang === 'ur';
  const c = COPY[lang];
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const videoCount = allItems.filter((i) => i.kind === 'video').length;
  const photoCount = allItems.filter((i) => i.kind === 'photo').length;
  const items = allItems.filter((i) => (filter === 'all' ? true : i.kind === filter));

  useEffect(() => {
    if (!activeItemId) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [activeItemId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSelectItem]);

  const handleCopyItemLink = async (itemId: string) => {
    const url = `${window.location.origin}${buildPath({ lang, page: 'media', mediaItemId: itemId })}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      {/* Dedicated Header Banner */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 bg-[#042F24] text-[#FAF8F3] overflow-hidden sanctuary-surface">
        <img
          src="/logo-official.webp"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-16 -right-12 h-72 w-72 object-contain opacity-[0.06]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C45A] hover:text-white transition-colors mb-6 cursor-pointer"
          >
            <BackArrow className="h-4 w-4" />
            <span>{c.back}</span>
          </button>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FAF8F3] mt-2 leading-tight">
            {c.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#CFDCD5] mt-4 max-w-2xl leading-relaxed">
            {c.sub}
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]/85 mt-6">
            {BRAND.managedLine[lang]}
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#064E3B] via-[#D4AF37] to-[#064E3B]" />
      </section>

      {/* Filter Bar & Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#E4DFD3]">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: c.all, count: MEDIA_ITEMS.length },
                { key: 'video', label: c.videos, count: videoCount },
                { key: 'photo', label: c.photos, count: photoCount },
              ].map((t) => {
                const selected = filter === t.key;
                const targetHref = buildPath({
                  lang,
                  page: 'media',
                  mediaFilter: t.key as MediaFilter,
                });
                return (
                  <a
                    key={t.key}
                    href={targetHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onFilterChange(t.key as MediaFilter);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#064E3B] text-[#FAF8F3] border-[#064E3B] shadow-sm'
                        : 'bg-white text-[#31423A] border-[#E4DFD3] hover:border-[#064E3B]/45'
                    }`}
                  >
                    <span>{t.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                        selected ? 'bg-[#D4AF37] text-[#042F24]' : 'bg-[#F2EEE4] text-[#4C5D55]'
                      }`}
                    >
                      {t.count}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectItem(item.id)}
                className={`group bg-white rounded-2xl overflow-hidden border border-[#E4DFD3] hover:border-[#064E3B]/45 hover:shadow-[0_14px_34px_rgba(4,47,36,0.08)] transition-all flex flex-col cursor-pointer ${
                  item.featured && filter === 'all' ? 'sm:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#10241C] ${
                    item.featured && filter === 'all'
                      ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[340px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.kind === 'video' ? item.poster : item.src}
                    alt={item.title.en}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                      item.kind === 'photo' && item.id === 'gratitude-banner'
                        ? 'object-contain bg-[#FAF8F3] p-2'
                        : item.kind === 'photo'
                        ? 'object-contain bg-[#F6EFE0]'
                        : 'object-cover'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />

                  {/* Type badge */}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#042F24]/85 text-[#F0D578] text-[11px] font-semibold backdrop-blur-sm border border-[#D4AF37]/30">
                    {item.kind === 'video' ? (
                      <>
                        <Film className="h-3 w-3" />
                        <span>{item.duration}</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-3 w-3" />
                        <span>{lang === 'en' ? 'Poster' : lang === 'gu' ? 'પોસ્ટર' : 'پوسٹر'}</span>
                      </>
                    )}
                  </span>

                  {/* Center play button for videos */}
                  {item.kind === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="h-14 w-14 rounded-full bg-[#D4AF37]/95 text-[#042F24] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </span>
                  )}
                </div>

                <div
                  className={`p-5 sm:p-6 flex flex-col justify-between ${
                    item.featured && filter === 'all' ? 'lg:col-span-5 lg:p-8' : 'flex-1'
                  }`}
                >
                  <div>
                    <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A680E]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.location[lang]}</span>
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#042F24] mt-1.5 leading-snug">
                      {item.title[lang]}
                    </h2>
                    <p className="text-sm text-[#4C5D55] mt-2 leading-relaxed">
                      {item.caption[lang]}
                    </p>
                  </div>

                  <p className="mt-5 pt-3 border-t border-[#EFECE3] text-xs font-bold text-[#064E3B] group-hover:text-[#8A680E] transition-colors">
                    {item.kind === 'video' ? c.watch : c.view}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <DividerStar className="mt-16" />
        </div>
      </section>

      {/* Lightbox Player / Poster Viewer */}
      {active && (
        <div
          className="fixed inset-0 z-[80] bg-[#031A14]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => onSelectItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl bg-[#042F24] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] text-[#D4AF37] font-semibold truncate">
                  {active.location[lang]}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#FAF8F3] truncate">
                  {active.title[lang]}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyItemLink(active.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-[#F0D578] hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
                  aria-label="Copy direct link"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">
                    {copiedLink
                      ? lang === 'en'
                        ? 'Copied'
                        : lang === 'gu'
                        ? 'કોપી થયું'
                        : 'کاپی ہو گیا'
                      : lang === 'en'
                      ? 'Copy Link'
                      : lang === 'gu'
                      ? 'લિંક કોપી'
                      : 'لنک کاپی'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectItem(null)}
                  aria-label={c.close}
                  className="p-2 rounded-full bg-white/10 text-[#FAF8F3] hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
              {active.kind === 'video' ? (
                active.youtubeId ? (
                  <div className="w-full aspect-video max-h-[70vh]">
                    <iframe
                      src={`${active.src}${active.src.includes('?') ? '&' : '?'}autoplay=1`}
                      title={active.title.en}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <video
                    src={active.src}
                    poster={active.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[70vh] w-auto mx-auto"
                  />
                )
              ) : (
                <img
                  src={active.src}
                  alt={active.title.en}
                  className="max-h-[72vh] w-auto object-contain mx-auto"
                />
              )}
            </div>

            <div className="px-5 py-4 bg-[#042F24] text-sm text-[#D7E2DC]">
              {active.caption[lang]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
