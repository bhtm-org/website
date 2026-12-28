import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Globe,
  Image as ImageIcon,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { MEDIA_ITEMS, MediaItem } from '../data/mediaData';
import { AdminSection, buildPath } from '../utils/routes';
import { BrandMark } from './BrandMark';

interface AdminPageProps {
  section: AdminSection;
  onNavigateSection: (section: AdminSection) => void;
  onBackHome: () => void;
  onMediaUpdated: (items: MediaItem[]) => void;
}

interface VisitStats {
  source?: 'vercel' | 'ga4' | 'blob';
  activeUsers?: number;
  totalVisits: number;
  totalPageViews?: number;
  todayVisits: number;
  todayPageViews?: number;
  todayDate: string;
  lastUpdated: string;
  daily: Record<string, number>;
  dailyPageViews?: Record<string, number>;
  pages: Record<string, number>;
  countries?: Record<string, number>;
  cities?: Record<string, number>;
  devices?: Record<string, number>;
  os?: Record<string, number>;
  browsers?: Record<string, number>;
  referrers?: Record<string, number>;
}

const BreakdownCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  data?: Record<string, number>;
  emptyText?: string;
}> = ({ title, icon, data, emptyText = 'Waiting for new visits...' }) => {
  const entries = Object.entries(data || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7);
  const total = entries.reduce((sum, [, c]) => sum + c, 0);

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E4DFD3]">
      <h3 className="font-display text-lg font-bold text-[#042F24] mb-3.5 flex items-center gap-2">
        <span className="text-[#8A680E]">{icon}</span>
        {title}
      </h3>
      {entries.length === 0 ? (
        <p className="text-xs text-[#4C5D55]">{emptyText}</p>
      ) : (
        <ul className="space-y-2.5">
          {entries.map(([label, count]) => {
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <li key={label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#042F24] truncate pr-2">{label}</span>
                  <span className="text-[#4C5D55] font-mono shrink-0">
                    {count} <span className="text-[#8A680E] font-bold">({pct}%)</span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#EFECE3] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#064E3B] transition-all"
                    style={{ width: `${Math.max(4, pct)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

interface InquiryRecord {
  id: string;
  source: 'contact' | 'competition';
  channel: 'whatsapp' | 'email';
  name: string;
  parentName?: string;
  studentClass?: string;
  phone?: string;
  city?: string;
  role?: string;
  message?: string;
  eventTitle?: string;
  lang?: string;
  createdAt: string;
}

type AdminTab = 'overview' | 'media' | 'inquiries';

async function compressImageToWebP(file: File, maxWidth = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (w > maxWidth) {
        h = Math.round(h * (maxWidth / w));
        w = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas not supported.'));
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/webp', quality);
      if (dataUrl.startsWith('data:image/webp')) {
        resolve(dataUrl);
      } else {
        resolve(canvas.toDataURL('image/jpeg', quality));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read image file.'));
    };
    img.src = objectUrl;
  });
}

const SHARE_LINKS = [
  { label: 'Homepage (English)', path: '/' },
  { label: 'Gujarati Home', path: '/gu' },
  { label: 'Urdu Home (RTL)', path: '/ur' },
  { label: 'Media Gallery', path: '/media' },
  { label: 'Core Leadership', path: '/team' },
  { label: 'Contact & Join', path: '/contact' },
];

const QUICK_TOOLS = [
  {
    name: 'Vercel Analytics',
    desc: 'Live visitors, cities, mobile/desktop & bounce rate',
    url: 'https://vercel.com/banuhashimtalimimission/bhtm-org/analytics',
  },
  {
    name: 'Google Search Console',
    desc: 'Indexing, Google searches & sitemap status',
    url: 'https://search.google.com/search-console?resource_id=https://banuhashimtalimimission.org/',
  },
  {
    name: 'Google Tag Manager',
    desc: 'Container GTM-5MFMVFFT & tracking tags',
    url: 'https://tagmanager.google.com/',
  },
  {
    name: 'GitHub Repository',
    desc: 'Source code & automatic deployment history',
    url: 'https://github.com/bhtm-org/website',
  },
];

export const AdminPage: React.FC<AdminPageProps> = ({
  section,
  onNavigateSection,
  onBackHome,
  onMediaUpdated,
}) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const isMediaSection =
    section === 'media' ||
    section === 'media-upload' ||
    section === 'media-youtube' ||
    section === 'media-library';
  const tab: AdminTab =
    section === 'inquiries' ? 'inquiries' : isMediaSection ? 'media' : 'overview';
  const [stats, setStats] = useState<VisitStats | null>(null);
  const [uploadedItems, setUploadedItems] = useState<MediaItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [deletingInqId, setDeletingInqId] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  // Media upload form state
  const [uploadKind, setUploadKind] = useState<'photo' | 'video'>(
    section === 'media-youtube' ? 'video' : 'photo'
  );

  // Sync upload mode and scroll smoothly to direct section anchor when URL changes
  useEffect(() => {
    if (section === 'media-youtube') setUploadKind('video');
    else if (section === 'media-upload') setUploadKind('photo');

    if (!authenticated) return;
    const anchorMap: Partial<Record<AdminSection, string>> = {
      visitors: 'admin-visitors',
      analytics: 'admin-analytics',
      tools: 'admin-tools',
      share: 'admin-share',
      'media-upload': 'admin-media-form',
      'media-youtube': 'admin-media-form',
      'media-library': 'admin-media-library',
    };
    const targetId = anchorMap[section];
    const timer = setTimeout(() => {
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [section, authenticated]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [titleGu, setTitleGu] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [locationEn, setLocationEn] = useState('Anand, Gujarat');
  const [captionEn, setCaptionEn] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Keep /admin out of search engine indexes and load Space Grotesk numerals only for /admin
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap';
    document.head.appendChild(fontLink);

    return () => {
      document.head.removeChild(meta);
      document.head.removeChild(fontLink);
    };
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [vercelResp, ga4Resp, statsResp, mediaResp, inqResp] = await Promise.all([
        fetch('/api/vercel-stats', { credentials: 'same-origin' }).catch(() => null),
        fetch('/api/ga4', { credentials: 'same-origin' }).catch(() => null),
        fetch('/api/stats', { credentials: 'same-origin' }),
        fetch('/api/media', { credentials: 'same-origin' }),
        fetch('/api/inquiries', { credentials: 'same-origin' }).catch(() => null),
      ]);
      if (statsResp.status === 401) {
        setAuthenticated(false);
        return;
      }
      const blobData = statsResp.ok ? ((await statsResp.json()) as VisitStats) : null;
      let loaded = false;

      if (vercelResp && vercelResp.ok) {
        const vData = (await vercelResp.json()) as VisitStats & {
          configured?: boolean;
          error?: string;
        };
        if (vData.configured && !vData.error) {
          // Keep live captured city names from Blob since Vercel Query API has no city groupBy
          setStats({
            ...vData,
            cities:
              Object.keys(vData.cities || {}).length > 0
                ? vData.cities
                : blobData?.cities || {},
            source: 'vercel',
          });
          loaded = true;
        }
      }

      if (!loaded && ga4Resp && ga4Resp.ok) {
        const ga4Data = (await ga4Resp.json()) as VisitStats & {
          configured?: boolean;
          error?: string;
        };
        if (ga4Data.configured && !ga4Data.error) {
          setStats({ ...ga4Data, source: 'ga4' });
          loaded = true;
        }
      }

      if (!loaded && blobData) {
        setStats({ ...blobData, source: 'blob' });
      }
      if (mediaResp.ok) {
        const data = (await mediaResp.json()) as { items?: MediaItem[] };
        const items = Array.isArray(data.items) ? data.items : [];
        setUploadedItems(items);
        onMediaUpdated(items);
      }
      if (inqResp && inqResp.ok) {
        const inqData = (await inqResp.json()) as { items?: InquiryRecord[] };
        setInquiries(Array.isArray(inqData.items) ? inqData.items : []);
      }
    } catch {
      // ignore transient error
    } finally {
      setLoadingData(false);
    }
  }, [onMediaUpdated]);

  useEffect(() => {
    (async () => {
      try {
        const resp = await fetch('/api/login', { credentials: 'same-origin' });
        if (resp.ok) {
          const data = (await resp.json()) as { authenticated?: boolean };
          if (data.authenticated) {
            setAuthenticated(true);
          }
        }
      } catch {
        // leave unauthenticated
      } finally {
        setAuthChecked(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadDashboardData();
    }
  }, [authenticated, loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const resp = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      const data = (await resp.json().catch(() => ({}))) as { error?: string };
      if (!resp.ok) {
        setLoginError(data.error || 'Incorrect password.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
    } catch {
      setLoginError('Network error. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/login', { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
    setAuthenticated(false);
    setStats(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    setStatusMsg(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (!titleEn.trim()) {
      setStatusMsg({ type: 'err', text: 'Please enter a title.' });
      return;
    }

    setSubmitting(true);
    try {
      let payload: Record<string, string> = {
        kind: uploadKind,
        titleEn: titleEn.trim(),
        titleGu: titleGu.trim(),
        titleUr: titleUr.trim(),
        locationEn: locationEn.trim() || 'Anand, Gujarat',
        captionEn: captionEn.trim(),
      };

      if (uploadKind === 'photo') {
        if (!selectedFile) {
          setStatusMsg({ type: 'err', text: 'Please choose a photo or poster image.' });
          setSubmitting(false);
          return;
        }
        const dataUrl = await compressImageToWebP(selectedFile);
        payload.dataUrl = dataUrl;
      } else {
        if (!youtubeUrl.trim()) {
          setStatusMsg({ type: 'err', text: 'Please paste a YouTube video link.' });
          setSubmitting(false);
          return;
        }
        payload.youtubeUrl = youtubeUrl.trim();
      }

      const resp = await fetch('/api/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });
      const data = (await resp.json().catch(() => ({}))) as { error?: string; items?: MediaItem[] };
      if (!resp.ok) {
        setStatusMsg({ type: 'err', text: data.error || 'Upload failed.' });
        return;
      }
      if (Array.isArray(data.items)) {
        setUploadedItems(data.items);
        onMediaUpdated(data.items);
      }
      setTitleEn('');
      setTitleGu('');
      setTitleUr('');
      setCaptionEn('');
      setYoutubeUrl('');
      setSelectedFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setStatusMsg({ type: 'ok', text: 'Published live to /media gallery!' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message || 'Upload failed.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this item from /media gallery?')) return;
    setDeletingId(id);
    try {
      const resp = await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = (await resp.json().catch(() => ({}))) as { items?: MediaItem[] };
      if (resp.ok && Array.isArray(data.items)) {
        setUploadedItems(data.items);
        onMediaUpdated(data.items);
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm('Delete this inquiry record?')) return;
    setDeletingInqId(id);
    try {
      const resp = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = (await resp.json().catch(() => ({}))) as { items?: InquiryRecord[] };
      if (resp.ok && Array.isArray(data.items)) {
        setInquiries(data.items);
      }
    } finally {
      setDeletingInqId(null);
    }
  };

  const handleCopyLink = async (path: string) => {
    const full = `https://banuhashimtalimimission.org${path}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // ignore
    }
  };

  // Build last 7 days bars
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() + 5.5 * 60 * 60 * 1000 - (6 - i) * 86400000);
    const key = d.toISOString().slice(0, 10);
    return {
      key,
      label: key.slice(5),
      count: stats?.daily?.[key] || 0,
    };
  });
  const maxDaily = Math.max(1, ...last7Days.map((d) => d.count));

  const topPages = Object.entries(stats?.pages || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#042F24] flex items-center justify-center text-[#F0D578] text-sm">
        Checking session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#042F24] sanctuary-surface flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#FAF8F3] rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#D4AF37]/40">
          <div className="flex flex-col items-center text-center mb-8">
            <BrandMark className="h-20 w-20 mb-3" />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A680E]">
              Protected Portal
            </p>
            <h1 className="font-display text-3xl font-bold text-[#042F24] mt-1">
              Admin Sign In
            </h1>
            <p className="text-xs text-[#4C5D55] mt-1.5">
              Banu Hashim Talimi Mission · Anand
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#064E3B] mb-1.5"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white border border-[#D6CFC0] text-[#16231D] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4C5D55] hover:text-[#042F24] cursor-pointer"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#042F24] text-[#F0D578] font-semibold text-sm hover:bg-[#064E3B] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              {loggingIn ? 'Signing in...' : 'Sign In to Admin Hub'}
            </button>
          </form>

          <button
            type="button"
            onClick={onBackHome}
            className="mt-6 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4C5D55] hover:text-[#042F24] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#16231D]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#042F24] text-[#FAF8F3] border-b border-[#D4AF37]/30 shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark className="h-9 w-9" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#F0D578] truncate">BHTM Admin Hub</p>
              <p className="text-[10px] text-[#C8D8D1] truncate">banuhashimtalimimission.org</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadDashboardData}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F0D578] cursor-pointer"
              aria-label="Refresh"
              title="Refresh stats"
            >
              <RefreshCw className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Website
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#042F24] text-xs font-bold hover:bg-[#E5C45A] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-20">
        {/* Tabs + Direct Clickable Section URLs */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap gap-2 bg-[#EFECE3] p-1.5 rounded-2xl w-fit border border-[#E4DFD3]">
            <a
              href={buildPath({ lang: 'en', page: 'admin', adminSection: 'overview' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('overview');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === 'overview'
                  ? 'bg-[#042F24] text-[#F0D578] shadow-sm'
                  : 'text-[#4C5D55] hover:text-[#042F24]'
              }`}
            >
              <BarChart3 className="h-4 w-4" /> Visitors & Hub
            </a>
            <a
              href={buildPath({ lang: 'en', page: 'admin', adminSection: 'media' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('media');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === 'media'
                  ? 'bg-[#042F24] text-[#F0D578] shadow-sm'
                  : 'text-[#4C5D55] hover:text-[#042F24]'
              }`}
            >
              <Upload className="h-4 w-4" /> Media Manager ({uploadedItems.length})
            </a>
            <a
              href={buildPath({ lang: 'en', page: 'admin', adminSection: 'inquiries' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('inquiries');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === 'inquiries'
                  ? 'bg-[#042F24] text-[#F0D578] shadow-sm'
                  : 'text-[#4C5D55] hover:text-[#042F24]'
              }`}
            >
              <MessageCircle className="h-4 w-4" /> Inquiries ({inquiries.length})
            </a>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(
              [
                { id: 'overview', label: 'Overview', url: '/admin' },
                { id: 'analytics', label: 'Countries & Devices', url: '/admin/analytics' },
                { id: 'visitors', label: '7-Day & Pages', url: '/admin/visitors' },
                { id: 'inquiries', label: `Inquiries (${inquiries.length})`, url: '/admin/inquiries' },
                { id: 'tools', label: 'External Tools', url: '/admin/tools' },
                { id: 'share', label: 'Share Links', url: '/admin/share' },
                { id: 'media-upload', label: 'Upload Photo', url: '/admin/media/upload' },
                { id: 'media-youtube', label: 'Add YouTube', url: '/admin/media/youtube' },
                { id: 'media-library', label: 'Media Library', url: '/admin/media/library' },
              ] as { id: AdminSection; label: string; url: string }[]
            ).map((link) => (
              <a
                key={link.id}
                href={link.url}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.id);
                }}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors ${
                  section === link.id
                    ? 'bg-[#064E3B] text-[#F0D578] border-[#064E3B]'
                    : 'bg-white text-[#042F24] border-[#E4DFD3] hover:border-[#064E3B]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {tab === 'inquiries' ? (
          <div id="admin-inquiries" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#042F24]">
                  Inquiries & Registrations ({inquiries.length})
                </h2>
                <p className="text-xs text-[#4C5D55] mt-0.5">
                  Every WhatsApp & Email submission from Contact and Competitions is saved here automatically.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#064E3B] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <ShieldCheck className="h-3.5 w-3.5" /> Stored in Vercel Blob
              </span>
            </div>

            {inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-dashed border-[#D6CFC0] text-center">
                <MessageCircle className="h-10 w-10 text-[#8A680E] mx-auto mb-3 opacity-70" />
                <p className="font-semibold text-[#042F24]">No inquiries recorded yet</p>
                <p className="text-xs text-[#4C5D55] mt-1">
                  New submissions from `/contact` and `/en/competitions` will appear here live.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white rounded-2xl p-5 border border-[#E4DFD3] shadow-sm flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              inq.source === 'competition'
                                ? 'bg-[#042F24] text-[#F0D578]'
                                : 'bg-[#EFECE3] text-[#042F24]'
                            }`}
                          >
                            {inq.source === 'competition' ? 'Competition' : inq.role || 'Contact'}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              inq.channel === 'email'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            }`}
                          >
                            {inq.channel === 'email' ? (
                              <Mail className="h-3 w-3" />
                            ) : (
                              <MessageCircle className="h-3 w-3" />
                            )}
                            {inq.channel}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#4C5D55]">
                          {new Date(inq.createdAt).toLocaleString('en-IN', {
                            timeZone: 'Asia/Kolkata',
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#042F24]">{inq.name}</h3>
                      {inq.eventTitle && (
                        <p className="text-[11px] font-semibold text-[#75570A]">{inq.eventTitle}</p>
                      )}

                      <div className="text-xs text-[#4C5D55] space-y-0.5">
                        {inq.parentName && <p>Parent / Guardian: <strong>{inq.parentName}</strong></p>}
                        {inq.studentClass && <p>Class / Age: <strong>{inq.studentClass}</strong></p>}
                        {inq.city && <p>City: <strong>{inq.city}</strong></p>}
                        {inq.phone && (
                          <p dir="ltr">
                            Phone: <strong>{inq.phone}</strong>
                          </p>
                        )}
                      </div>

                      {inq.message && (
                        <p className="text-xs text-[#16231D] bg-[#FAF8F3] border border-[#EFECE3] rounded-xl p-3 leading-relaxed">
                          {inq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-[#EFECE3]">
                      <div className="flex items-center gap-2">
                        {inq.phone && (
                          <>
                            <a
                              href={`tel:${inq.phone}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:underline"
                            >
                              <Phone className="h-3.5 w-3.5" /> Call
                            </a>
                            <a
                              href={`https://wa.me/${inq.phone.replace(/\D/g, '').length === 10 ? '91' : ''}${inq.phone.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                            >
                              <MessageCircle className="h-3.5 w-3.5" /> Reply
                            </a>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        disabled={deletingInqId === inq.id}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline disabled:opacity-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {deletingInqId === inq.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : tab === 'overview' ? (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#042F24] text-[#FAF8F3] rounded-2xl p-5 border border-[#D4AF37]/30 shadow-sm">
                <div className="flex items-center justify-between text-[#D4AF37] mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Visitors</span>
                  <Users className="h-4 w-4" />
                </div>
                <p
                  className="text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight tabular-nums"
                  style={{ fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {stats ? stats.totalVisits.toLocaleString() : '...'}
                </p>
                <p className="text-[11px] text-[#C8D8D1] mt-2">
                  {stats?.source === 'vercel'
                    ? 'LIVE · Exact Vercel Analytics'
                    : stats?.source === 'ga4'
                    ? `LIVE GA4 · ${stats.activeUsers ?? 0} online now`
                    : 'Unique (bot-filtered)'}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#E4DFD3] shadow-sm">
                <div className="flex items-center justify-between text-[#8A680E] mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Page Views</span>
                  <BarChart3 className="h-4 w-4" />
                </div>
                <p
                  className="text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight tabular-nums text-[#042F24]"
                  style={{ fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {stats
                    ? (stats.totalPageViews ?? stats.totalVisits).toLocaleString()
                    : '...'}
                </p>
                <p className="text-[11px] text-[#4C5D55] mt-2 tabular-nums">
                  Today: {stats ? (stats.todayPageViews ?? stats.todayVisits) : '...'}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#E4DFD3] shadow-sm">
                <div className="flex items-center justify-between text-[#8A680E] mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Today (IST)</span>
                  <Users className="h-4 w-4" />
                </div>
                <p
                  className="text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight tabular-nums text-[#042F24]"
                  style={{ fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {stats ? stats.todayVisits.toLocaleString() : '...'}
                </p>
                <p className="text-[11px] text-[#4C5D55] mt-2 tabular-nums">{stats?.todayDate || ''}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#E4DFD3] shadow-sm">
                <div className="flex items-center justify-between text-[#8A680E] mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider">Total Gallery</span>
                  <ImageIcon className="h-4 w-4" />
                </div>
                <p
                  className="text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight tabular-nums text-[#042F24]"
                  style={{ fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {MEDIA_ITEMS.length + uploadedItems.length}
                </p>
                <p className="text-[11px] text-[#4C5D55] mt-2 tabular-nums">
                  {uploadedItems.length} uploaded via /admin
                </p>
              </div>
            </div>

            {/* Vercel-Style Breakdown Cards */}
            <div id="admin-analytics" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <BreakdownCard
                title="Countries"
                icon={<Globe className="h-4 w-4" />}
                data={stats?.countries}
              />
              <BreakdownCard
                title="Cities"
                icon={<MapPin className="h-4 w-4" />}
                data={stats?.cities}
              />
              <BreakdownCard
                title="Devices"
                icon={<Smartphone className="h-4 w-4" />}
                data={stats?.devices}
              />
              <BreakdownCard
                title="Operating Systems"
                icon={<ShieldCheck className="h-4 w-4" />}
                data={stats?.os}
              />
              <BreakdownCard
                title="Browsers"
                icon={<Globe className="h-4 w-4" />}
                data={stats?.browsers}
              />
              <BreakdownCard
                title="Referrers"
                icon={<ExternalLink className="h-4 w-4" />}
                data={stats?.referrers}
              />
            </div>

            {/* 7-day chart + Top Pages */}
            <div id="admin-visitors" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#E4DFD3]">
                <h2 className="font-display text-xl font-bold text-[#042F24] mb-4">
                  Last 7 Days Visits
                </h2>
                <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4">
                  {last7Days.map((day) => (
                    <div key={day.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] font-bold text-[#042F24]">{day.count}</span>
                      <div
                        className="w-full max-w-[38px] rounded-t-lg bg-[#064E3B] transition-all"
                        style={{
                          height: `${Math.max(8, Math.round((day.count / maxDaily) * 100))}%`,
                          opacity: day.count > 0 ? 1 : 0.25,
                        }}
                      />
                      <span className="text-[10px] text-[#4C5D55] font-mono">{day.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#E4DFD3]">
                <h2 className="font-display text-xl font-bold text-[#042F24] mb-4">
                  Top Visited Pages
                </h2>
                {topPages.length === 0 ? (
                  <p className="text-sm text-[#4C5D55]">No visits recorded yet. Share your link!</p>
                ) : (
                  <ul className="space-y-2.5">
                    {topPages.map(([p, count]) => (
                      <li
                        key={p}
                        className="flex items-center justify-between text-sm py-1.5 border-b border-[#EFECE3] last:border-0"
                      >
                        <span className="font-mono text-xs text-[#042F24] truncate">{p}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EFECE3] text-[#042F24] font-bold text-xs">
                          {count}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* External Analytics & Control Links */}
            <div id="admin-tools" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUICK_TOOLS.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl p-5 border border-[#E4DFD3] hover:border-[#064E3B]/50 hover:shadow-md transition-all flex items-start justify-between gap-3"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#042F24]">{tool.name}</h3>
                    <p className="text-xs text-[#4C5D55] mt-1">{tool.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8A680E] shrink-0 mt-1" />
                </a>
              ))}
            </div>

            {/* Ready WhatsApp Share Links */}
            <div id="admin-share" className="scroll-mt-24 bg-white rounded-2xl p-6 border border-[#E4DFD3]">
              <h2 className="font-display text-xl font-bold text-[#042F24] mb-4">
                Quick Share Links
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SHARE_LINKS.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleCopyLink(item.path)}
                    className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#E4DFD3] hover:border-[#064E3B] text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#042F24] truncate">{item.label}</p>
                      <p className="text-[11px] font-mono text-[#8A680E] truncate">{item.path}</p>
                    </div>
                    {copiedPath === item.path ? (
                      <Check className="h-4 w-4 text-emerald-700 shrink-0" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#4C5D55] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Upload Form */}
            <div id="admin-media-form" className="scroll-mt-24 lg:col-span-5 bg-white rounded-2xl p-6 border border-[#E4DFD3] h-fit">
              <h2 className="font-display text-2xl font-bold text-[#042F24] mb-1 flex items-center gap-2">
                <Plus className="h-5 w-5 text-[#8A680E]" /> Add New Media
              </h2>
              <p className="text-xs text-[#4C5D55] mb-5">
                Uploads appear live on `/media` right away. Photos are auto-compressed to fast WebP.
              </p>

              <div className="grid grid-cols-2 gap-2 mb-5 bg-[#EFECE3] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setUploadKind('photo');
                    onNavigateSection('media-upload');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    uploadKind === 'photo'
                      ? 'bg-[#042F24] text-[#F0D578]'
                      : 'text-[#4C5D55]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" /> Photo / Poster
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUploadKind('video');
                    onNavigateSection('media-youtube');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    uploadKind === 'video'
                      ? 'bg-[#042F24] text-[#F0D578]'
                      : 'text-[#4C5D55]'
                  }`}
                >
                  <Film className="h-3.5 w-3.5" /> YouTube Video
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-3.5">
                {uploadKind === 'photo' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                      Select Photo / Poster *
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="w-full text-xs text-[#4C5D55] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#042F24] file:text-[#F0D578] file:font-semibold file:cursor-pointer"
                    />
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="mt-3 rounded-xl max-h-44 object-contain bg-[#FAF8F3] border border-[#E4DFD3] mx-auto"
                      />
                    )}
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                      YouTube Video URL *
                    </label>
                    <input
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    required
                    placeholder="e.g. Seerat Session at Anand"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                      Title (Gujarati)
                    </label>
                    <input
                      type="text"
                      value={titleGu}
                      onChange={(e) => setTitleGu(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                      Title (Urdu)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={titleUr}
                      onChange={(e) => setTitleUr(e.target.value)}
                      placeholder="اختیاری"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={locationEn}
                    onChange={(e) => setLocationEn(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#064E3B] mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={captionEn}
                    onChange={(e) => setCaptionEn(e.target.value)}
                    placeholder="Optional note about this photo or video"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#D6CFC0] text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                  />
                </div>

                {statusMsg && (
                  <p
                    className={`text-xs font-semibold rounded-lg px-3 py-2 border ${
                      statusMsg.type === 'ok'
                        ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                        : 'text-red-700 bg-red-50 border-red-200'
                    }`}
                  >
                    {statusMsg.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#042F24] text-[#F0D578] font-bold text-sm hover:bg-[#064E3B] disabled:opacity-60 cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  {submitting ? 'Publishing...' : 'Publish to /media Gallery'}
                </button>
              </form>
            </div>

            {/* Uploaded List */}
            <div id="admin-media-library" className="scroll-mt-24 lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-[#042F24]">
                  Uploaded Media ({uploadedItems.length})
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#064E3B] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="h-3.5 w-3.5" /> Live on Vercel Blob
                </span>
              </div>

              {uploadedItems.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 border border-dashed border-[#D6CFC0] text-center">
                  <ImageIcon className="h-10 w-10 text-[#8A680E] mx-auto mb-3 opacity-70" />
                  <p className="font-semibold text-[#042F24]">No uploaded media yet</p>
                  <p className="text-xs text-[#4C5D55] mt-1">
                    Use the form to add photos, posters, or YouTube videos. Your {MEDIA_ITEMS.length}{' '}
                    archived items stay safe on /media.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {uploadedItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl overflow-hidden border border-[#E4DFD3] flex flex-col"
                    >
                      <div className="aspect-[4/3] bg-[#042F24] relative overflow-hidden">
                        <img
                          src={item.kind === 'video' ? item.poster || item.src : item.src}
                          alt={item.title.en}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#042F24]/85 text-[#F0D578] uppercase">
                          {item.kind}
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-sm text-[#042F24] line-clamp-2">
                            {item.title.en}
                          </h3>
                          <p className="text-[11px] text-[#4C5D55] mt-0.5">{item.location.en}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#EFECE3]">
                          <a
                            href={`/media/${item.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:underline"
                          >
                            View <ExternalLink className="h-3 w-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            disabled={deletingId === item.id}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline disabled:opacity-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            {deletingId === item.id ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
