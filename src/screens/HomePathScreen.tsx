import React, { useMemo, useState } from 'react';
import { Compass, Lock, Play, Star, Swords, Trophy, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WORLDS, levelByNumber } from '../data/curriculum';
import { BOSSES, parseCsvSet } from '../data/gameCatalog';
import { levelTitle } from '../data/localizedLevels';
import { bossName, worldSubtitle, worldTitle } from '../data/localizedContent';
import { tr } from '../data/localization';
import {
  ChunkyButton,
  ChunkyProgressBar,
  DailyMissionsCard,
  DailyStreakBonusCard,
  PikoMascotAvatar,
} from '../components/GameComponents';

const S_OFFSETS = [0, -44, -62, -26, 36];

export function HomePathScreen() {
  const {
    profile,
    state,
    lang,
    strings,
    claimStreakBonus,
    claimMission,
    navigate,
    playTap,
  } = useApp();

  const [selectedLevelNum, setSelectedLevelNum] = useState<number | null>(null);

  const progressMap = useMemo(
    () => new Map(state.levels.map((l) => [l.levelNumber, l])),
    [state.levels]
  );

  if (!profile) return null;

  const defeatedBosses = parseCsvSet(profile.bossesDefeatedCsv);
  const dailyGoalProgress = Math.min(1, profile.todayXp / Math.max(1, profile.dailyGoalXp));
  const activeWorlds = WORLDS.filter((w) => w.isAvailableInMvp);
  const upcomingWorlds = WORLDS.filter((w) => !w.isAvailableInMvp);

  const selectedLevel = selectedLevelNum ? levelByNumber(selectedLevelNum) : null;
  const selectedProg = selectedLevelNum ? progressMap.get(selectedLevelNum) : undefined;
  const selectedUnlocked = selectedLevelNum
    ? selectedLevelNum === 1 || selectedLevelNum <= profile.currentLevel || Boolean(selectedProg?.unlocked)
    : false;

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 pb-28 md:pb-12">
      {/* Hero Daily Goal Card */}
      <div className="rtm-hero-gradient relative overflow-hidden rounded-3xl p-5 text-white shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold backdrop-blur-sm">
              <Trophy className="h-3.5 w-3.5 text-[var(--rtm-yellow)]" />
              <span>{strings.dailyGoalTitle}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              {profile.todayXp} / {profile.dailyGoalXp} XP
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-white/85">
              {tr(
                lang,
                `المستوى الحالي: ${profile.currentLevel}  •  مجموع النقاط: ${profile.totalXp} XP`,
                `Niveau actuel : ${profile.currentLevel}  •  Total : ${profile.totalXp} XP`,
                `Current Level: ${profile.currentLevel}  •  Total: ${profile.totalXp} XP`
              )}
            </p>
            <ChunkyProgressBar
              progress={dailyGoalProgress}
              color="var(--rtm-yellow)"
              trackColor="rgba(255,255,255,0.22)"
              height={12}
              className="mt-3"
            />
          </div>
          <PikoMascotAvatar
            mood={dailyGoalProgress >= 1 ? 'CELEBRATING' : 'HAPPY'}
            hat={profile.equippedHat}
            size={70}
          />
        </div>
      </div>

      {/* Placement Test Banner */}
      {!profile.placementCompleted && (
        <div className="rtm-card border-2 border-[var(--rtm-sky)]/40 bg-[var(--rtm-sky-soft)]/50 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/images/img_placement_compass_1798460445357.jpg"
              alt="Placement test"
              className="h-12 w-12 rounded-2xl object-cover border border-[var(--rtm-sky)]/30 shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display font-bold text-sm text-[var(--rtm-ink)]">
                {strings.placementBannerTitle}
              </div>
              <div className="text-xs text-[var(--rtm-ink-secondary)]">
                {strings.placementBannerSubtitle}
              </div>
            </div>
          </div>
          <ChunkyButton
            variant="sky"
            size="sm"
            onClick={() => {
              playTap();
              navigate({ name: 'PLACEMENT' });
            }}
          >
            <Compass className="h-4 w-4" />
            <span>{strings.placementBannerCta}</span>
          </ChunkyButton>
        </div>
      )}

      {/* Streak Bonus */}
      <DailyStreakBonusCard
        profile={profile}
        strings={strings}
        onClaim={claimStreakBonus}
      />

      {/* Daily Missions */}
      <DailyMissionsCard
        profile={profile}
        lang={lang}
        onClaim={claimMission}
      />

      {/* Active Worlds Learning Road */}
      {activeWorlds.map((world) => {
        const doneCount = world.levelNumbers.filter((n) => progressMap.get(n)?.completed).length;
        const boss = BOSSES.find((b) => b.worldNumber === world.number);
        const bossDefeated = defeatedBosses.has(`world_${world.number}`);

        return (
          <section key={world.number} className="rtm-card overflow-hidden p-0">
            {/* World Banner */}
            <div className="rtm-hero-gradient relative px-5 py-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">
                    {strings.worldWord} {world.number}
                  </span>
                  <h3 className="font-display text-lg font-extrabold truncate">
                    {worldTitle(world, lang)}
                  </h3>
                  <p className="text-xs font-semibold text-white/85">
                    {worldSubtitle(world, lang)}
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/20 px-3 py-1.5 text-center backdrop-blur-sm">
                  <div className="font-display text-sm font-extrabold">
                    {doneCount}/{world.levelNumbers.length}
                  </div>
                </div>
              </div>
              <ChunkyProgressBar
                progress={doneCount / Math.max(1, world.levelNumbers.length)}
                color="var(--rtm-yellow)"
                trackColor="rgba(255,255,255,0.22)"
                height={7}
                className="mt-3"
              />
            </div>

            {/* S-Curve Nodes */}
            <div className="relative py-7 px-4">
              {/* Dashed road connector SVG */}
              <svg
                className="pointer-events-none absolute inset-x-0 top-7 h-[calc(100%-56px)] w-full"
                viewBox="0 0 320 420"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M160 28 C160 65, 116 70, 116 105 C116 140, 98 148, 98 182 C98 218, 134 226, 134 260 C134 294, 196 300, 196 336 C196 368, 160 375, 160 400"
                  fill="none"
                  stroke="var(--rtm-border)"
                  strokeWidth="6"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative flex flex-col items-center gap-6">
                {world.levelNumbers.map((lvlNum, idx) => {
                  const lvl = levelByNumber(lvlNum);
                  const prog = progressMap.get(lvlNum);
                  const unlocked =
                    lvlNum === 1 || lvlNum <= profile.currentLevel || Boolean(prog?.unlocked);
                  const completed = Boolean(prog?.completed);
                  const isCurrent = unlocked && !completed && lvlNum === profile.currentLevel;
                  const stars = prog?.stars ?? 0;
                  const offsetX = S_OFFSETS[idx % S_OFFSETS.length];

                  return (
                    <div
                      key={lvlNum}
                      className="flex flex-col items-center transition-transform"
                      style={{ transform: `translateX(${offsetX}px)` }}
                    >
                      <div className="relative">
                        {isCurrent && (
                          <>
                            <span className="animate-pulse-ring absolute inset-0 rounded-full border-4 border-[var(--rtm-primary)]" />
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--rtm-yellow)] px-2.5 py-0.5 text-[10px] font-extrabold text-[#3b2800] shadow-sm">
                              {strings.startBadge}
                            </span>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            playTap();
                            setSelectedLevelNum(lvlNum);
                          }}
                          style={{
                            boxShadow: completed
                              ? '0 6px 0 var(--rtm-yellow-shadow)'
                              : unlocked
                                ? '0 6px 0 var(--rtm-primary-shadow)'
                                : '0 6px 0 var(--rtm-locked-shadow)',
                          }}
                          className={`rtm-btn-3d flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 cursor-pointer transition ${
                            completed
                              ? 'bg-[var(--rtm-yellow)] border-white text-[#3b2800]'
                              : unlocked
                                ? 'bg-[var(--rtm-primary)] border-white text-[var(--rtm-on-primary)]'
                                : 'bg-[var(--rtm-locked)] border-[var(--rtm-surface)] text-[var(--rtm-ink-secondary)]'
                          }`}
                        >
                          {unlocked ? (
                            <>
                              <span className="font-display text-2xl font-extrabold leading-none">
                                {lvl.symbol}
                              </span>
                              <span className="text-[10px] font-extrabold mt-0.5">
                                {lvlNum}
                              </span>
                            </>
                          ) : (
                            <Lock className="h-6 w-6" />
                          )}
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-0.5">
                        {[0, 1, 2].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s < stars
                                ? 'text-[var(--rtm-yellow)] fill-[var(--rtm-yellow)]'
                                : 'text-[var(--rtm-locked)]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="mt-0.5 text-xs font-extrabold text-[var(--rtm-ink)] text-center max-w-[140px] truncate">
                        {levelTitle(lvl, lang)}
                      </span>
                    </div>
                  );
                })}

                {/* Boss Battle Node at end of World */}
                {boss && (
                  <div className="mt-2 flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => {
                        playTap();
                        navigate({ name: 'BOSS', worldNumber: boss.worldNumber });
                      }}
                      style={{
                        boxShadow: bossDefeated
                          ? '0 6px 0 var(--rtm-primary-shadow)'
                          : '0 6px 0 var(--rtm-coral-shadow)',
                      }}
                      className={`rtm-btn-3d flex items-center gap-2.5 rounded-2xl border-2 border-white px-5 py-3 text-white font-extrabold cursor-pointer ${
                        bossDefeated ? 'bg-[var(--rtm-primary)]' : 'bg-[var(--rtm-coral)]'
                      }`}
                    >
                      <Swords className="h-5 w-5" />
                      <span>{bossName(boss, lang)}</span>
                      {bossDefeated && <span aria-hidden="true">✅</span>}
                    </button>
                    <span className="mt-1.5 text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
                      +{boss.rewardXp} XP  •  +{boss.rewardCoins} 🪙
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Upcoming Worlds 4–10 */}
      <section className="rtm-card p-4 sm:p-5">
        <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
          {strings.upcomingWorldsTitle}
        </h3>
        <p className="text-xs text-[var(--rtm-ink-secondary)] mt-0.5 mb-3">
          {strings.upcomingWorldsSubtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {upcomingWorlds.map((w) => (
            <div
              key={w.number}
              className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--rtm-surface-variant)]/70 p-3 opacity-80"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--rtm-locked)]/50 text-[var(--rtm-ink-secondary)]">
                  <Lock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[var(--rtm-ink)] truncate">
                    {worldTitle(w, lang)}
                  </div>
                  <div className="text-[10px] font-bold text-[var(--rtm-ink-secondary)]">
                    {strings.worldWord} {w.number}
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[var(--rtm-surface)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--rtm-ink-secondary)] border border-[var(--rtm-border)]">
                {strings.soonLabel}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Level Preview Modal */}
      {selectedLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="rtm-card animate-fade-up w-full max-w-sm p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedLevelNum(null)}
              className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] cursor-pointer hover:brightness-95"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--rtm-primary-soft)] text-3xl font-display font-extrabold text-[var(--rtm-primary)]">
                {selectedLevel.symbol}
              </div>
              <span className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-[var(--rtm-ink-secondary)]">
                {strings.worldWord} {selectedLevel.worldNumber} • {strings.levelWord} {selectedLevel.number}
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold text-[var(--rtm-ink)]">
                {levelTitle(selectedLevel, lang)}
              </h3>
              <p className="mt-2 text-xs font-semibold text-[var(--rtm-ink-secondary)]">
                {strings.stagesSummary}
              </p>

              <div className="mt-3 flex items-center gap-1">
                {[0, 1, 2].map((s) => (
                  <Star
                    key={s}
                    className={`h-5 w-5 ${
                      s < (selectedProg?.stars ?? 0)
                        ? 'text-[var(--rtm-yellow)] fill-[var(--rtm-yellow)]'
                        : 'text-[var(--rtm-locked)]'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 w-full rounded-xl bg-[var(--rtm-surface-variant)] px-3 py-2 text-xs font-bold text-[var(--rtm-ink)]">
                {selectedProg && selectedProg.bestScore > 0
                  ? strings.bestScoreLabel(selectedProg.bestScore, selectedLevel.xpBonus)
                  : strings.rewardBonusLabel(selectedLevel.xpBonus)}
              </div>

              <div className="mt-5 w-full">
                {selectedUnlocked ? (
                  <ChunkyButton
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => {
                      playTap();
                      const num = selectedLevel.number;
                      setSelectedLevelNum(null);
                      navigate({ name: 'LESSON', levelNumber: num });
                    }}
                  >
                    <Play className="h-5 w-5 fill-current" />
                    <span>
                      {selectedProg?.completed ? strings.btnPracticeAgain : strings.btnStartLesson}
                    </span>
                  </ChunkyButton>
                ) : (
                  <ChunkyButton variant="surface" size="lg" fullWidth disabled>
                    <Lock className="h-4 w-4" />
                    <span>{strings.btnLocked}</span>
                  </ChunkyButton>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
