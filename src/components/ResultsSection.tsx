import React, { useMemo, useState } from 'react';
import { Award, MapPin, Search, Sparkles, Trophy } from 'lucide-react';
import {
  DUROOD_WINNERS,
  FIKR_E_IQBAL_WINNERS,
  HISTORY_GROUP_A,
  HISTORY_GROUP_B,
  Lang,
  SIRAT_WINNERS,
  TOTAL_DUROOD_COUNT,
} from '../data/missionData';
import { CertificateData } from './CertificateModal';

type TabKey = 'groupA' | 'groupB' | 'fikr' | 'masjid';

interface ResultsSectionProps {
  lang: Lang;
  onSelectCertificate: (data: CertificateData) => void;
}

const rankStyle = (rank: number) => {
  if (rank === 1) return 'bg-[#D4AF37]/20 text-[#7A5B09] border-[#D4AF37]/50';
  if (rank === 2) return 'bg-[#E6ECE9] text-[#2D4037] border-[#B7C7C0]';
  if (rank === 3) return 'bg-[#F3E5D8] text-[#7A4A23] border-[#D7B293]';
  return 'bg-[#F4F1E8] text-[#4C5D55] border-[#E4DFD3]';
};

export const ResultsSection: React.FC<ResultsSectionProps> = ({ lang, onSelectCertificate }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('groupA');
  const [query, setQuery] = useState('');
  const [mediumFilter, setMediumFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [fikrTier, setFikrTier] = useState<'all' | 'main' | 'general'>('all');
  const [fikrCity, setFikrCity] = useState<string>('All');

  const q = query.trim().toLowerCase();

  const filteredGroupA = useMemo(
    () =>
      HISTORY_GROUP_A.filter((w) => {
        if (mediumFilter !== 'All' && w.medium !== mediumFilter) return false;
        if (categoryFilter !== 'All' && w.category !== categoryFilter) return false;
        if (!q) return true;
        return (
          w.studentName.toLowerCase().includes(q) ||
          w.regNo.toLowerCase().includes(q) ||
          w.medium.toLowerCase().includes(q)
        );
      }),
    [mediumFilter, categoryFilter, q]
  );

  const filteredGroupB = useMemo(
    () =>
      HISTORY_GROUP_B.filter((w) => {
        if (!q) return true;
        return w.studentName.toLowerCase().includes(q) || w.regNo.toLowerCase().includes(q);
      }),
    [q]
  );

  const filteredFikr = useMemo(
    () =>
      FIKR_E_IQBAL_WINNERS.filter((w) => {
        if (fikrTier !== 'all' && w.tier !== fikrTier) return false;
        if (fikrCity !== 'All' && w.city !== fikrCity) return false;
        if (!q) return true;
        return (
          w.studentName.toLowerCase().includes(q) ||
          w.city.toLowerCase().includes(q) ||
          w.urduName.includes(query.trim())
        );
      }),
    [fikrTier, fikrCity, q, query]
  );

  // Compute summary breakdowns for clean micro-visuals
  const mediumCounts = useMemo(() => {
    const counts = { English: 0, Gujarati: 0, Urdu: 0 };
    HISTORY_GROUP_A.forEach((w) => {
      if (w.medium.startsWith('English')) counts.English += 1;
      else if (w.medium.startsWith('Gujarati')) counts.Gujarati += 1;
      else counts.Urdu += 1;
    });
    return counts;
  }, []);

  const cityCounts = useMemo(() => {
    const counts = { Anand: 0, Godhra: 0, Bhalej: 0 };
    FIKR_E_IQBAL_WINNERS.forEach((w) => {
      counts[w.city] += 1;
    });
    return counts;
  }, []);

  const tabs: { key: TabKey; en: string; gu: string; count: number }[] = [
    { key: 'groupA', en: 'Itihas & Varso: Group A', gu: 'ઇતિહાસ: Group A', count: 14 },
    { key: 'groupB', en: 'Itihas & Varso: Group B', gu: 'ઇતિહાસ: Group B', count: 19 },
    { key: 'fikr', en: 'Fikr-e-Iqbal (Urdu)', gu: 'ફિક્ર-એ-ઇકબાલ', count: 29 },
    { key: 'masjid', en: 'Masjid Competitions', gu: 'મસ્જિદ સ્પર્ધાઓ', count: 8 },
  ];

  return (
    <section id="impact" className="py-20 sm:py-24 bg-[#FAF8F3] border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89122]">
                {lang === 'en' ? 'Proven Work in Action' : 'અમારું સક્રિય કાર્ય'}
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E8F2EE] text-[#064E3B] text-[10px] font-bold uppercase tracking-wider">
                {lang === 'en' ? '2026 Cycle Archive' : '૨૦૨૬ સત્ર રેકોર્ડ'}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042F24] leading-tight">
              {lang === 'en'
                ? 'Student Achievements & Merit Archive'
                : 'વિદ્યાર્થી સિદ્ધિઓ અને ગુણયાદી'}
            </h2>
            <p className="text-sm sm:text-base text-[#4C5D55] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'An ongoing public record celebrating 70 young achievers across English, Gujarati, and Urdu initiatives. Select any student to view or print their digital recognition certificate.'
                : 'અંગ્રેજી, ગુજરાતી અને ઉર્દૂ સ્પર્ધાઓમાં સફળ ૭૦ વિદ્યાર્થીઓનો જાહેર રેકોર્ડ. ડિજિટલ પ્રશંસાપત્ર જોવા અથવા પ્રિન્ટ કરવા માટે કોઈપણ વિદ્યાર્થી પર ક્લિક કરો.'}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="h-4 w-4 text-[#6B7E75] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search name, reg. no., or city...'
                  : 'નામ, રજી. નંબર અથવા શહેર શોધો...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#DED8C8] text-sm text-[#16231D] placeholder:text-[#7A8A82] focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10 transition-all"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E4DFD3]">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setMediumFilter('All');
                  setCategoryFilter('All');
                  setFikrTier('all');
                  setFikrCity('All');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#064E3B] text-[#FAF8F3] border-[#064E3B] shadow-sm'
                    : 'bg-white text-[#31423A] border-[#E4DFD3] hover:border-[#064E3B]/50'
                }`}
              >
                <span>{tab[lang]}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                    active ? 'bg-[#D4AF37] text-[#042F24]' : 'bg-[#F2EEE4] text-[#4C5D55]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Group A */}
        {activeTab === 'groupA' && (
          <div className="mt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'English Medium', 'Gujarati Medium', 'Urdu Medium'] as const).map(
                  (m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMediumFilter(m)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        mediumFilter === m
                          ? 'bg-[#E8F2EE] text-[#064E3B] border-[#064E3B]/40'
                          : 'bg-white text-[#4C5D55] border-[#E4DFD3] hover:border-[#064E3B]/30'
                      }`}
                    >
                      {m === 'All' ? (lang === 'en' ? 'All Mediums' : 'તમામ માધ્યમ') : m.replace(' Medium', '')}
                    </button>
                  )
                )}
                <span className="h-4 w-px bg-[#E4DFD3] mx-1 hidden sm:inline-block" />
                {(['All', 'Girls', 'Boys'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategoryFilter(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      categoryFilter === c
                        ? 'bg-[#F6EFE0] text-[#7A5B09] border-[#D4AF37]/60'
                        : 'bg-white text-[#4C5D55] border-[#E4DFD3] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4C5D55]">
                <span>Gujarati: <strong className="text-[#042F24]">{mediumCounts.Gujarati}</strong></span>
                <span>Urdu: <strong className="text-[#042F24]">{mediumCounts.Urdu}</strong></span>
                <span>English: <strong className="text-[#042F24]">{mediumCounts.English}</strong></span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4DFD3] overflow-hidden shadow-[0_8px_30px_rgba(4,47,36,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#064E3B] text-[#FAF8F3] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Rank</th>
                      <th className="py-3.5 px-4 font-semibold">Reg.</th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Student Name' : 'વિદ્યાર્થીનું નામ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Medium' : 'માધ્યમ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Category' : 'કેટેગરી'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold w-44">
                        {lang === 'en' ? 'Marks (/100)' : 'ગુણ (/૧૦૦)'}
                      </th>
                      <th className="py-3.5 px-4 text-right font-semibold">
                        {lang === 'en' ? 'Certificate' : 'પ્રમાણપત્ર'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE3] text-sm">
                    {filteredGroupA.map((w) => (
                      <tr
                        key={w.regNo}
                        onClick={() =>
                          onSelectCertificate({
                            studentName: w.studentName,
                            competition: "Aapno Itihas, Aapno Varso (Group A)",
                            achievement: `Rank ${w.rank}`,
                            scoreLabel: `Score: ${w.marks} / 100`,
                            meta: `Reg. No. ${w.regNo} • ${w.medium} • ${w.category}`,
                          })
                        }
                        className="hover:bg-[#F5F9F7] transition-colors cursor-pointer group"
                      >
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center justify-center min-w-8 h-7 px-2 rounded-full border text-xs font-bold ${rankStyle(
                              w.rank
                            )}`}
                          >
                            #{w.rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#4C5D55]">{w.regNo}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#042F24] group-hover:text-[#064E3B]">
                          {w.studentName}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#4C5D55]">{w.medium}</td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4F1E8] text-[#4C5D55] text-xs font-medium">
                            {w.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold text-[#042F24] tabular-nums w-8">
                              {w.marks}
                            </span>
                            <div className="flex-1 h-2 bg-[#ECE8DC] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#064E3B] to-[#0E7A5D] rounded-full"
                                style={{ width: `${w.marks}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] group-hover:underline">
                            <Award className="h-3.5 w-3.5 text-[#B89122]" />
                            {lang === 'en' ? 'View' : 'જુઓ'}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredGroupA.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-sm text-[#4C5D55]">
                          {lang === 'en'
                            ? 'No matching winners found.'
                            : 'કોઈ મેળ ખાતા વિજેતા મળ્યા નથી.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Group B */}
        {activeTab === 'groupB' && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-[#4C5D55]">
                {lang === 'en'
                  ? "Standard 7 to 12 • Top 10 Ranks (19 Winners)"
                  : "ધોરણ ૭ થી ૧૨ • Rank ૧ થી ૧૦ (કુલ ૧૯ વિજેતાઓ)"}
              </p>
              <span className="text-xs font-semibold text-[#064E3B] bg-[#E8F2EE] px-3 py-1 rounded-full">
                {lang === 'en' ? 'Highest Score: 98 / 100' : 'સર્વોચ્ચ ગુણ: ૯૮ / ૧૦૦'}
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4DFD3] overflow-hidden shadow-[0_8px_30px_rgba(4,47,36,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#064E3B] text-[#FAF8F3] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Rank</th>
                      <th className="py-3.5 px-4 font-semibold">Reg.</th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Student Name' : 'વિદ્યાર્થીનું નામ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold w-56">
                        {lang === 'en' ? 'Marks (Out of 100)' : 'ગુણ (૧૦૦ માંથી)'}
                      </th>
                      <th className="py-3.5 px-4 text-right font-semibold">
                        {lang === 'en' ? 'Certificate' : 'પ્રમાણપત્ર'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE3] text-sm">
                    {filteredGroupB.map((w) => (
                      <tr
                        key={w.regNo}
                        onClick={() =>
                          onSelectCertificate({
                            studentName: w.studentName,
                            competition: "Aapno Itihas, Aapno Varso (Group B, Std 7 to 12)",
                            achievement: `Rank ${w.rank}`,
                            scoreLabel: `Score: ${w.marks} / 100`,
                            meta: `Reg. No. ${w.regNo}`,
                          })
                        }
                        className="hover:bg-[#F5F9F7] transition-colors cursor-pointer group"
                      >
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center justify-center min-w-8 h-7 px-2 rounded-full border text-xs font-bold ${rankStyle(
                              w.rank
                            )}`}
                          >
                            #{w.rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#4C5D55]">{w.regNo}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#042F24] group-hover:text-[#064E3B]">
                          {w.studentName}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-[#042F24] tabular-nums w-16">
                              {w.marks} / 100
                            </span>
                            <div className="flex-1 h-2 bg-[#ECE8DC] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#064E3B] to-[#D4AF37] rounded-full"
                                style={{ width: `${w.marks}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] group-hover:underline">
                            <Award className="h-3.5 w-3.5 text-[#B89122]" />
                            {lang === 'en' ? 'View' : 'જુઓ'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Fikr-e-Iqbal */}
        {activeTab === 'fikr' && (
          <div className="mt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { key: 'all', label: lang === 'en' ? 'All (29)' : 'તમામ (૨૯)' },
                  { key: 'main', label: lang === 'en' ? 'Main Prize (1 to 15)' : 'મુખ્ય ઇનામ (૧-૧૫)' },
                  { key: 'general', label: lang === 'en' ? 'General Prize (16 to 29)' : 'જનરલ ઇનામ (૧૬-૨૯)' },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setFikrTier(t.key as 'all' | 'main' | 'general')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      fikrTier === t.key
                        ? 'bg-[#E8F2EE] text-[#064E3B] border-[#064E3B]/40'
                        : 'bg-white text-[#4C5D55] border-[#E4DFD3]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
                <span className="h-4 w-px bg-[#E4DFD3] mx-1 hidden sm:inline-block" />
                {(['All', 'Anand', 'Godhra', 'Bhalej'] as const).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setFikrCity(city)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      fikrCity === city
                        ? 'bg-[#F6EFE0] text-[#7A5B09] border-[#D4AF37]/60'
                        : 'bg-white text-[#4C5D55] border-[#E4DFD3]'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4C5D55]">
                <span>Anand: <strong className="text-[#042F24]">{cityCounts.Anand}</strong></span>
                <span>Godhra: <strong className="text-[#042F24]">{cityCounts.Godhra}</strong></span>
                <span>Bhalej: <strong className="text-[#042F24]">{cityCounts.Bhalej}</strong></span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4DFD3] overflow-hidden shadow-[0_8px_30px_rgba(4,47,36,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#064E3B] text-[#FAF8F3] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Rank</th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Participant Name' : 'વિદ્યાર્થીનું નામ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-right">
                        {lang === 'en' ? 'Urdu Name' : 'ઉર્દૂ નામ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Town' : 'શહેર'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold">
                        {lang === 'en' ? 'Tier' : 'વિભાગ'}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-right">
                        {lang === 'en' ? 'Marks (/50)' : 'ગુણ (/૫૦)'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE3] text-sm">
                    {filteredFikr.map((w) => (
                      <tr
                        key={`${w.rank}-${w.studentName}`}
                        onClick={() =>
                          onSelectCertificate({
                            studentName: w.studentName,
                            urduName: w.urduName,
                            competition: 'Fikr-e-Iqbal Urdu Competition',
                            achievement:
                              w.tier === 'main'
                                ? `Main Prize Winner • Rank ${w.rank}`
                                : `General Prize Winner • Rank ${w.rank}`,
                            scoreLabel: `Score: ${w.marks} / 50`,
                            meta: `City / Town: ${w.city}, Gujarat`,
                          })
                        }
                        className="hover:bg-[#F5F9F7] transition-colors cursor-pointer group"
                      >
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center justify-center min-w-8 h-7 px-2 rounded-full border text-xs font-bold ${rankStyle(
                              w.rank
                            )}`}
                          >
                            #{w.rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#042F24] group-hover:text-[#064E3B]">
                          {w.studentName}
                        </td>
                        <td className="py-3 px-4 text-right font-urdu text-lg text-[#16231D]" dir="rtl">
                          {w.urduName}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1 text-xs text-[#4C5D55]">
                            <MapPin className="h-3 w-3 text-[#B89122]" />
                            {lang === 'en' ? w.city : w.cityGu}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              w.tier === 'main'
                                ? 'bg-[#F6EFE0] text-[#7A5B09] border border-[#D4AF37]/40'
                                : 'bg-[#F4F1E8] text-[#4C5D55]'
                            }`}
                          >
                            {w.tier === 'main'
                              ? lang === 'en'
                                ? 'Main'
                                : 'મુખ્ય'
                              : lang === 'en'
                              ? 'General'
                              : 'જનરલ'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-[#042F24] tabular-nums">
                          {w.marks} / 50
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Masjid-Level Competitions */}
        {activeTab === 'masjid' && (
          <div className="mt-8 grid lg:grid-cols-2 gap-8">
            {/* Masjid-e-Ayyub Sirat Competition */}
            <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-8 shadow-[0_8px_30px_rgba(4,47,36,0.04)] flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B89122]">
                    <Trophy className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Masjid-e-Ayyub, Anand' : 'મસ્જિદે ઐયુબ, આણંદ'}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#042F24] mt-1">
                    {lang === 'en' ? 'Sirat Competition Winners' : 'સીરત સ્પર્ધા વિજેતાઓ'}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E8F2EE] text-[#064E3B] text-xs font-semibold">
                  4 Winners
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {SIRAT_WINNERS.map((s) => (
                  <button
                    key={s.group}
                    type="button"
                    onClick={() =>
                      onSelectCertificate({
                        studentName: s.studentName,
                        competition: 'Masjid-e-Ayyub Sirat Competition',
                        achievement: `${s.position} (${s.group})`,
                        scoreLabel: 'First Place Winner',
                        meta: 'Hosted at Masjid-e-Ayyub, Anand',
                      })
                    }
                    className="w-full text-left flex items-center justify-between p-4 rounded-xl border border-[#EFECE3] bg-[#FAF8F3] hover:border-[#064E3B]/40 hover:bg-[#F3F8F5] transition-all cursor-pointer group"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B89122]">
                        {s.group} • {s.position}
                      </p>
                      <p className="text-base font-bold text-[#042F24] mt-0.5">{s.studentName}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#7A5B09] text-xs font-semibold group-hover:bg-[#D4AF37] group-hover:text-[#042F24] transition-colors">
                      <Award className="h-3.5 w-3.5" />
                      1st
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Masjid-e-Faiz-e-Abrar Durood Sharif Competition */}
            <div className="bg-white rounded-2xl border border-[#E4DFD3] p-6 sm:p-8 shadow-[0_8px_30px_rgba(4,47,36,0.04)] flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B89122]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Masjid-e-Faiz-e-Abrar' : 'મસ્જિદે ફૈઝે અબરાર'}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#042F24] mt-1">
                    {lang === 'en' ? 'Durood Sharif Competition' : 'દરૂદ શરીફ સ્પર્ધા'}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F6EFE0] text-[#7A5B09] border border-[#D4AF37]/40 text-xs font-semibold">
                  {lang === 'en' ? '37.36L+ Total' : '૩૭.૩૬ લાખ+ કુલ'}
                </span>
              </div>

              <div className="space-y-4 flex-1">
                {DUROOD_WINNERS.map((d) => {
                  const pct = Math.round((d.countNumber / 1200000) * 100);
                  return (
                    <button
                      key={d.studentName}
                      type="button"
                      onClick={() =>
                        onSelectCertificate({
                          studentName: d.studentName,
                          competition: 'Masjid-e-Faiz-e-Abrar Durood Sharif Competition',
                          achievement: `Rank #${d.rank} • ${d.className}`,
                          scoreLabel: `Total Durood Sharif Recited: ${d.countDisplay}`,
                          meta: 'Combined top-4 recitation: 37,36,300',
                        })
                      }
                      className="w-full text-left p-4 rounded-xl border border-[#EFECE3] bg-[#FAF8F3] hover:border-[#064E3B]/40 hover:bg-[#F3F8F5] transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4C5D55]">
                            #{d.rank} • {d.className}
                          </span>
                          <p className="text-base font-bold text-[#042F24]">{d.studentName}</p>
                        </div>
                        <span className="text-sm font-bold text-[#064E3B] tabular-nums">
                          {lang === 'en' ? d.countDisplay : d.countGu}
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 rounded-full bg-[#E6E2D6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#064E3B] to-[#D4AF37]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[#EFECE3] flex items-center justify-between text-xs text-[#4C5D55]">
                <span>
                  {lang === 'en'
                    ? 'Combined recitation by top 4 students'
                    : 'ટોચના ૪ વિદ્યાર્થીઓની કુલ સંખ્યા'}
                </span>
                <span className="font-bold text-[#042F24] tabular-nums">
                  {TOTAL_DUROOD_COUNT.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
