import React, { useMemo, useState } from 'react';
import { ArrowLeft, Flame, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildLeaderboardRanked } from '../data/leaderboard';
import { hatEmoji } from '../data/characterCatalog';
import { tr } from '../data/localization';
import type { RankingPeriod } from '../data/types';
import { VipBadge } from '../components/VipBadge';

export function LeaderboardScreen() {
  const { profile, lang, strings, isVip, goBack, playTap } = useApp();
  const [period, setPeriod] = useState<RankingPeriod>('weekly');

  const ranked = useMemo(
    () => (profile ? buildLeaderboardRanked(profile, period) : []),
    [profile, period]
  );

  if (!profile) return null;

  const top3 = ranked.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5">
          <button
            type="button"
            onClick={goBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <Trophy className="h-5 w-5 text-amber-500" />
          <h1 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
            {tr(lang, 'دوري الأبطال', 'Classement', 'Leaderboard')}
          </h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl space-y-5 px-4 py-5 pb-12">
        {/* League Banner */}
        <div className="rtm-hero-gradient rounded-3xl p-5 text-white shadow-lg">
          <h2 className="font-display text-lg font-extrabold">
            {strings.leagueDivisionBannerTitle}
          </h2>
          <p className="mt-1 text-xs font-semibold text-white/85">
            {strings.leagueDivisionBannerBody(1, 19)}
          </p>
        </div>

        {/* Period Tabs */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[var(--rtm-surface-variant)] p-1.5">
          {(
            [
              { key: 'daily', label: tr(lang, 'اليوم', 'Jour', 'Daily') },
              { key: 'weekly', label: tr(lang, 'الأسبوع', 'Semaine', 'Weekly') },
              { key: 'level', label: tr(lang, 'المستوى', 'Niveau', 'Level') },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                playTap();
                setPeriod(t.key);
              }}
              className={`rounded-xl py-2 text-xs sm:text-sm font-extrabold cursor-pointer transition ${
                period === t.key
                  ? 'bg-[var(--rtm-surface)] text-[var(--rtm-ink)] shadow-sm'
                  : 'text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-ink)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Top-3 Podium */}
        <div className="grid grid-cols-3 items-end gap-2.5 pt-4">
          {podiumOrder.map((item) => {
            const isFirst = item.rank === 1;
            const medal = item.rank === 1 ? '🥇' : item.rank === 2 ? '🥈' : '🥉';
            return (
              <div
                key={item.entry.id}
                className={`rtm-card flex flex-col items-center p-3 text-center ${
                  isFirst ? 'border-2 border-[var(--rtm-yellow)] pb-5 -mt-3 bg-[var(--rtm-yellow-soft)]/35' : ''
                } ${item.isCurrentUser ? 'ring-2 ring-[var(--rtm-primary)]' : ''}`}
              >
                <span className="text-2xl">{medal}</span>
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--rtm-primary-soft)] font-display text-lg font-extrabold text-[var(--rtm-primary)]">
                  {hatEmoji(item.entry.equippedHat) || item.entry.displayName.slice(0, 1).toUpperCase()}
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-1 max-w-full">
                  <span className="text-xs font-extrabold text-[var(--rtm-ink)] truncate">
                    {item.entry.displayName}
                  </span>
                  {item.isCurrentUser && isVip && <VipBadge compact />}
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold text-[var(--rtm-primary)]">
                  {period === 'level' ? `LVL ${item.entry.currentLevel}` : `${item.entry.points} XP`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Full 20-learner List */}
        <div className="rtm-card divide-y divide-[var(--rtm-border)] overflow-hidden p-0">
          {ranked.map((r) => (
            <div
              key={r.entry.id}
              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                r.isCurrentUser ? 'bg-[var(--rtm-primary-soft)]/60' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`w-6 text-center font-display text-sm font-extrabold ${r.rank <= 3 ? 'text-amber-500' : 'text-[var(--rtm-ink-secondary)]'}`}>
                  {r.rank}
                </span>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-surface-variant)] text-sm font-extrabold text-[var(--rtm-ink)]">
                  {hatEmoji(r.entry.equippedHat) || r.entry.displayName.slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-extrabold text-[var(--rtm-ink)] truncate">
                      {r.entry.displayName}
                    </span>
                    {r.isCurrentUser && isVip && <VipBadge compact />}
                    {r.isCurrentUser && (
                      <span className="rounded-full bg-[var(--rtm-primary)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--rtm-on-primary)]">
                        {tr(lang, 'أنت', 'Toi', 'You')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
                    <span>LVL {r.entry.currentLevel}</span>
                    <span className="inline-flex items-center gap-0.5">
                      <Flame className="h-3 w-3 text-orange-500 fill-orange-500" />
                      {r.entry.streakDays}
                    </span>
                  </div>
                </div>
              </div>
              <div className="font-display text-sm font-extrabold text-[var(--rtm-primary)] shrink-0">
                {period === 'level' ? `${r.entry.totalXp} XP` : `${r.entry.points} XP`}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
