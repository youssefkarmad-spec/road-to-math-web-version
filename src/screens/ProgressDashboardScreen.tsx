import React from 'react';
import {
  ChevronRight,
  Settings,
  ShoppingBag,
  Trophy,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS, WORLDS } from '../data/curriculum';
import { computeCharacterStats, rankLabel, titleById, titleLabel } from '../data/characterCatalog';
import { parseCsvSet } from '../data/gameCatalog';
import { achievementSubtitle, achievementTitle, worldTitle } from '../data/localizedContent';
import { tr } from '../data/localization';
import {
  ChunkyButton,
  ChunkyProgressBar,
  PikoMascotAvatar,
  StreakCalendarCard,
} from '../components/GameComponents';

export function ProgressDashboardScreen() {
  const {
    profile,
    state,
    lang,
    strings,
    selectTab,
    navigate,
    playTap,
  } = useApp();

  if (!profile) return null;

  const stats = computeCharacterStats(profile, state.levels, state.achievements);
  const earnedCodes = new Set(state.achievements.map((a) => a.code));
  const defeatedCount = parseCsvSet(profile.bossesDefeatedCsv).size;
  const activeWorlds = WORLDS.filter((w) => w.isAvailableInMvp);
  const completedSet = new Set(state.levels.filter((l) => l.completed).map((l) => l.levelNumber));
  const equippedTitleDef = titleById(profile.equippedTitle);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 pb-28 md:pb-12">
      {/* Hero Rank Card */}
      <button
        type="button"
        onClick={() => {
          playTap();
          selectTab('PROFILE');
        }}
        className="rtm-hero-gradient w-full rounded-3xl p-5 text-white text-start shadow-lg cursor-pointer hover:brightness-105 transition"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} size={64} />
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-extrabold">
                <span>{stats.rankTier.emoji}</span>
                <span>{rankLabel(stats.rankTier, lang)}</span>
              </div>
              <h2 className="mt-1 font-display text-xl font-extrabold truncate">
                {profile.displayName}
              </h2>
              <p className="text-xs font-semibold text-white/85 truncate">
                {equippedTitleDef.emoji} {titleLabel(equippedTitleDef, lang)} • {strings.bestStreakLabel(profile.bestStreakDays)}
              </p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 shrink-0 text-white/80 rtl:rotate-180" />
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] font-extrabold text-white/90 mb-1">
            <span>{tr(lang, 'قوة الرياضيات', 'Puissance Math', 'Math Power')}: {stats.mathPower}</span>
            <span>{Math.round(stats.progressToNextTier * 100)}%</span>
          </div>
          <ChunkyProgressBar
            progress={stats.progressToNextTier}
            color="var(--rtm-yellow)"
            trackColor="rgba(255,255,255,0.22)"
            height={8}
          />
        </div>
      </button>

      {/* 6 Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: strings.metricStreak, value: `${profile.streakDays} 🔥`, color: 'var(--rtm-yellow-soft)' },
          { label: strings.metricTotalXp, value: `${profile.totalXp}`, color: 'var(--rtm-primary-soft)' },
          { label: strings.metricAccuracy, value: `${stats.accuracyPercent}%`, color: 'var(--rtm-sky-soft)' },
          { label: strings.metricLevelsDone, value: `${stats.completedLevels}/15`, color: 'var(--rtm-primary-soft)' },
          { label: strings.metricCoins, value: `${profile.coins} 🪙`, color: 'var(--rtm-yellow-soft)' },
          { label: strings.metricBossSpeed, value: `${defeatedCount}/3 • ${profile.speedRunBestScore}`, color: 'var(--rtm-coral-soft)' },
        ].map((m) => (
          <div key={m.label} className="rtm-card p-3.5 text-center">
            <div className="font-display text-xl font-extrabold text-[var(--rtm-ink)]">{m.value}</div>
            <div className="mt-0.5 text-[11px] font-bold text-[var(--rtm-ink-secondary)]">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <ChunkyButton variant="surface" size="sm" onClick={() => selectTab('PROFILE')}>
          <User className="h-4 w-4 text-[var(--rtm-primary)]" />
          <span>{strings.navProfile}</span>
        </ChunkyButton>
        <ChunkyButton variant="surface" size="sm" onClick={() => selectTab('SHOP')}>
          <ShoppingBag className="h-4 w-4 text-[var(--rtm-yellow-shadow)]" />
          <span>{tr(lang, 'المتجر', 'Boutique', 'Shop')}</span>
        </ChunkyButton>
        <ChunkyButton variant="surface" size="sm" onClick={() => navigate({ name: 'LEADERBOARD' })}>
          <Trophy className="h-4 w-4 text-amber-500" />
          <span>{tr(lang, 'الترتيب', 'Classement', 'Leaderboard')}</span>
        </ChunkyButton>
        <ChunkyButton variant="surface" size="sm" onClick={() => selectTab('SETTINGS')}>
          <Settings className="h-4 w-4 text-[var(--rtm-sky)]" />
          <span>{strings.navSettings}</span>
        </ChunkyButton>
      </div>

      {/* Worlds Progress */}
      <div className="rtm-card p-4 sm:p-5 space-y-3">
        <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
          {strings.worldsProgressTitle}
        </h3>
        {activeWorlds.map((w) => {
          const done = w.levelNumbers.filter((n) => completedSet.has(n)).length;
          return (
            <div key={w.number} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-[var(--rtm-ink)]">{worldTitle(w, lang)}</span>
                <span className="text-[var(--rtm-primary)]">{done}/{w.levelNumbers.length}</span>
              </div>
              <ChunkyProgressBar progress={done / Math.max(1, w.levelNumbers.length)} height={9} />
            </div>
          );
        })}
      </div>

      {/* 14-day Calendar */}
      <StreakCalendarCard profile={profile} lang={lang} />

      {/* Achievements */}
      <div className="rtm-card p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            {strings.achievementsTitle}
          </h3>
          <span className="text-xs font-extrabold text-[var(--rtm-primary)]">
            {earnedCodes.size}/{ACHIEVEMENTS.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = earnedCodes.has(a.code);
            return (
              <div
                key={a.code}
                className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                  unlocked
                    ? 'bg-[var(--rtm-yellow-soft)]/60 border-[var(--rtm-yellow)]/50'
                    : 'bg-[var(--rtm-surface-variant)]/60 border-transparent opacity-65'
                }`}
              >
                <span className="text-2xl">{unlocked ? '🏆' : '🔒'}</span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[var(--rtm-ink)] truncate">
                    {achievementTitle(a, lang)}
                  </div>
                  <div className="text-[11px] text-[var(--rtm-ink-secondary)] truncate">
                    {achievementSubtitle(a, lang)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
