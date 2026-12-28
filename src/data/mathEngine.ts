import type {
  AgeGroupKey,
  AppLanguageCode,
  AuraId,
  BossBattleDef,
  CharacterId,
  DailyMissionDef,
  LevelProgress,
  MathExercise,
  MathLevel,
  PersistedAppState,
  ReviewItem,
  ShopItemDef,
  UserAchievement,
  UserProfile,
} from './types';
import { ACHIEVEMENTS, levelByNumber } from './curriculum';
import { appendActiveDay, isMissionClaimed, joinCsvSet, missionProgress, parseCsvSet } from './gameCatalog';
import { DEFAULT_TITLE_ID, HERO_TITLES, computeCharacterStats } from './characterCatalog';
import { characterById, characterOwnedKey, isCharacterOwned } from './characters';
import { auraById, auraOwnedKey, isAuraUnlocked } from './auras';
import {
  DAY_MS,
  VIP_DAYS_PER_REFERRAL,
  VIP_MAX_STACK_DAYS,
  VIP_MONTHLY_FREEZES,
  VIP_REFERRAL_TARGET_LEVEL,
  VIP_TRIAL_DAYS,
  coinsMultiplier,
  ensureInviteCode,
  generateInviteCode,
  isValidInviteCode,
  isVipActive,
  normalizeInviteCode,
  vipRemainingStackDays,
  vipStackedDays,
} from './vip';
import { bonusXpForStreakDay, isBonusReadyToClaim, todayIso, yesterdayIso } from './localization';
import { computeWeeklyXp, currentWeekKey } from './leaderboard';

const STORAGE_KEY = 'road_to_math_state_v1';

export const DEFAULT_PREFS = {
  soundEnabled: true,
  hapticsEnabled: true,
  darkMode: false,
};

export function safeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64) || 'item';
}

export function createInitialProfile(
  userId: string,
  fallbackName: string,
  today = todayIso(),
  wk = currentWeekKey()
): { profile: UserProfile; level1: LevelProgress } {
  const safeName = fallbackName.trim().slice(0, 60) || 'Learner';
  const profile: UserProfile = {
    id: userId,
    userId,
    displayName: safeName,
    ageGroup: 'beginner',
    onboardingCompleted: false,
    placementCompleted: false,
    startingLevel: 1,
    currentLevel: 1,
    totalXp: 0,
    dailyGoalXp: 50,
    todayXp: 0,
    streakDays: 0,
    bestStreakDays: 0,
    lastActiveDate: today,
    hearts: 5,
    maxHearts: 5,
    totalCorrect: 0,
    totalAttempted: 0,
    preferredLanguage: 'ar',
    lastStreakBonusDate: '',
    streakBonusXpTotal: 0,
    coins: 50,
    equippedHat: 'none',
    equippedCharacter: 'piko_cat',
    equippedAura: 'none',
    equippedTheme: 'emerald',
    equippedTitle: DEFAULT_TITLE_ID,
    ownedItemsCsv: 'emerald,none',
    activeDaysCsv: today,
    bossesDefeatedCsv: '',
    speedRunBestScore: 0,
    speedRunBestStreak: 0,
    missionsDate: today,
    missionsLessonsDone: 0,
    missionsQuestionsSolved: 0,
    missionsReviewsDone: 0,
    missionsClaimedCsv: '',
    weekKey: wk,
    weeklyXp: 0,
    vipFreeDaysStacked: 0,
    streakFreezes: 0,
    inviteCode: generateInviteCode(userId),
    referrals: [],
  };
  const level1: LevelProgress = {
    id: 'level_1',
    levelNumber: 1,
    worldNumber: 1,
    unlocked: true,
    completed: false,
    mastered: false,
    bestScore: 0,
    attempts: 0,
    stars: 0,
    xpEarned: 0,
    currentStage: 0,
  };
  return { profile, level1 };
}

export function loadPersistedState(): PersistedAppState {
  if (typeof window === 'undefined') {
    return { signedInUserId: null, profile: null, levels: [], reviews: [], achievements: [], prefs: DEFAULT_PREFS };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { signedInUserId: null, profile: null, levels: [], reviews: [], achievements: [], prefs: DEFAULT_PREFS };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return {
      signedInUserId: parsed.signedInUserId ?? null,
      profile: parsed.profile ?? null,
      levels: Array.isArray(parsed.levels) ? parsed.levels : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      prefs: { ...DEFAULT_PREFS, ...(parsed.prefs ?? {}) },
    };
  } catch {
    return { signedInUserId: null, profile: null, levels: [], reviews: [], achievements: [], prefs: DEFAULT_PREFS };
  }
}

export function savePersistedState(state: PersistedAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function computeStreakAndTodayXp(
  profile: UserProfile,
  xpGain: number,
  today = todayIso(),
  yesterday = yesterdayIso()
): [number, number, number] {
  const newTodayXp =
    profile.lastActiveDate === today
      ? Math.min(100_000, profile.todayXp + xpGain)
      : Math.min(100_000, xpGain);
  let newStreak = profile.streakDays;
  if (xpGain > 0) {
    if (profile.lastActiveDate === today) newStreak = Math.max(profile.streakDays, 1);
    else if (profile.lastActiveDate === yesterday) newStreak = Math.min(10_000, profile.streakDays + 1);
    else if (isVipActive(profile) && (profile.streakFreezes ?? 0) > 0 && profile.streakDays > 0) {
      newStreak = Math.min(10_000, profile.streakDays + 1);
    } else {
      newStreak = 1;
    }
  }
  return [newTodayXp, newStreak, Math.max(profile.bestStreakDays, newStreak)];
}

function nextStreakFreezes(
  profile: UserProfile,
  xpGain: number,
  today = todayIso(),
  yesterday = yesterdayIso()
): number {
  const current = profile.streakFreezes ?? 0;
  if (
    xpGain > 0 &&
    isVipActive(profile) &&
    current > 0 &&
    profile.streakDays > 0 &&
    profile.lastActiveDate !== today &&
    profile.lastActiveDate !== yesterday
  ) {
    return current - 1;
  }
  return current;
}

function mergeAchievements(existing: UserAchievement[], candidateCodes: string[]): UserAchievement[] {
  const earned = new Set(existing.map((a) => a.code));
  const added: UserAchievement[] = [];
  for (const code of Array.from(new Set(candidateCodes))) {
    if (earned.has(code)) continue;
    const def = ACHIEVEMENTS.find((d) => d.code === code);
    if (!def) continue;
    added.push({
      id: def.code,
      code: def.code,
      title: def.title,
      xpBonus: def.xpBonus,
    });
    earned.add(code);
  }
  return added.length > 0 ? [...existing, ...added] : existing;
}

function applyMissionDelta(
  profile: UserProfile,
  today: string,
  addLessons = 0,
  addQuestions = 0,
  addReviews = 0
): UserProfile {
  const isToday = profile.missionsDate === today;
  return {
    ...profile,
    missionsDate: today,
    missionsLessonsDone: Math.min(1000, (isToday ? profile.missionsLessonsDone : 0) + addLessons),
    missionsQuestionsSolved: Math.min(10_000, (isToday ? profile.missionsQuestionsSolved : 0) + addQuestions),
    missionsReviewsDone: Math.min(1000, (isToday ? profile.missionsReviewsDone : 0) + addReviews),
    missionsClaimedCsv: isToday ? profile.missionsClaimedCsv : '',
  };
}

export function applyOnboarding(
  profile: UserProfile,
  displayName: string,
  ageGroup: AgeGroupKey,
  dailyGoalXp: number
): UserProfile {
  return {
    ...profile,
    displayName: displayName.trim().slice(0, 60) || 'Learner',
    ageGroup,
    dailyGoalXp: Math.max(10, Math.min(200, dailyGoalXp)),
    onboardingCompleted: true,
  };
}

export function applyDailyGoal(profile: UserProfile, dailyGoalXp: number): UserProfile {
  return { ...profile, dailyGoalXp: Math.max(10, Math.min(200, dailyGoalXp)) };
}

export function applyLanguage(profile: UserProfile, language: AppLanguageCode): UserProfile {
  return { ...profile, preferredLanguage: language };
}

export function applyEquipCharacter(profile: UserProfile, characterId: CharacterId): UserProfile {
  if (!isCharacterOwned(profile, characterId)) return profile;
  return { ...profile, equippedCharacter: characterId };
}

export function applyBuyOrEquipCharacter(
  state: PersistedAppState,
  characterId: CharacterId
): { ok: boolean; state: PersistedAppState; message: 'Equipped!' | 'Unlocked & equipped!' | 'Not enough coins!' | 'VIP only' | 'No profile' } {
  if (!state.profile) return { ok: false, state, message: 'No profile' };
  const profile = state.profile;
  const def = characterById(characterId);
  if (def.vipOnly) {
    if (!isVipActive(profile)) {
      return { ok: false, state, message: 'VIP only' };
    }
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedCharacter: characterId } },
      message: 'Equipped!',
    };
  }
  const owned = parseCsvSet(profile.ownedItemsCsv);
  const key = characterOwnedKey(characterId);
  const alreadyOwned = def.priceCoins <= 0 || owned.has(key);

  if (alreadyOwned) {
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedCharacter: characterId } },
      message: 'Equipped!',
    };
  }

  if (profile.coins < def.priceCoins) {
    return { ok: false, state, message: 'Not enough coins!' };
  }

  owned.add(key);
  const updated: UserProfile = {
    ...profile,
    coins: profile.coins - def.priceCoins,
    ownedItemsCsv: joinCsvSet(owned),
    equippedCharacter: characterId,
  };

  return {
    ok: true,
    state: {
      ...state,
      profile: updated,
      achievements: mergeAchievements(state.achievements, ['shop_stylist']),
    },
    message: 'Unlocked & equipped!',
  };
}

export function applyEquipAura(
  state: PersistedAppState,
  auraId: AuraId
): PersistedAppState {
  if (!state.profile) return state;
  if (!isAuraUnlocked(state.profile, state.levels, auraId)) return state;
  return {
    ...state,
    profile: { ...state.profile, equippedAura: auraId },
  };
}

export type AuraActionMessage =
  | 'Equipped!'
  | 'Removed!'
  | 'Unlocked & equipped!'
  | 'Not enough coins!'
  | 'VIP only'
  | 'Locked'
  | 'No profile';

export function applyBuyOrEquipAura(
  state: PersistedAppState,
  auraId: AuraId
): { ok: boolean; state: PersistedAppState; message: AuraActionMessage } {
  if (!state.profile) return { ok: false, state, message: 'No profile' };
  const profile = state.profile;
  if (auraId === 'none') {
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedAura: 'none' } },
      message: 'Removed!',
    };
  }
  const def = auraById(auraId);
  if (!def) return { ok: false, state, message: 'Locked' };
  if (def.source === 'vip') {
    if (!isVipActive(profile)) {
      return { ok: false, state, message: 'VIP only' };
    }
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedAura: def.id } },
      message: 'Equipped!',
    };
  }
  if (def.source === 'achievement') {
    if (!isAuraUnlocked(profile, state.levels, def.id)) {
      return { ok: false, state, message: 'Locked' };
    }
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedAura: def.id } },
      message: 'Equipped!',
    };
  }

  // Shop aura
  const owned = parseCsvSet(profile.ownedItemsCsv);
  const key = auraOwnedKey(def.id);
  if (owned.has(key)) {
    return {
      ok: true,
      state: { ...state, profile: { ...profile, equippedAura: def.id } },
      message: 'Equipped!',
    };
  }
  if (profile.coins < def.priceCoins) {
    return { ok: false, state, message: 'Not enough coins!' };
  }

  owned.add(key);
  const updated: UserProfile = {
    ...profile,
    coins: profile.coins - def.priceCoins,
    ownedItemsCsv: joinCsvSet(owned),
    equippedAura: def.id,
  };
  return {
    ok: true,
    state: {
      ...state,
      profile: updated,
      achievements: mergeAchievements(state.achievements, ['shop_stylist']),
    },
    message: 'Unlocked & equipped!',
  };
}

export function applyStreakBonus(
  state: PersistedAppState,
  today = todayIso()
): { state: PersistedAppState; awardedXp: number } {
  const profile = state.profile;
  if (!profile || !isBonusReadyToClaim(profile, today)) {
    return { state, awardedXp: 0 };
  }
  const bonusXp = bonusXpForStreakDay(profile.streakDays);
  const bonusCoins = (10 + Math.min(profile.streakDays, 7) * 3) * coinsMultiplier(profile);
  const newTodayXp = profile.lastActiveDate === today ? Math.min(100_000, profile.todayXp + bonusXp) : bonusXp;
  const newTotalXp = Math.min(10_000_000, profile.totalXp + bonusXp);
  const newCoins = Math.min(1_000_000, profile.coins + bonusCoins);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, bonusXp, currentWeekKey(), today);
  const updated: UserProfile = {
    ...profile,
    totalXp: newTotalXp,
    todayXp: newTodayXp,
    weekKey: wk,
    weeklyXp: newWeeklyXp,
    coins: newCoins,
    activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
    streakBonusXpTotal: Math.min(1_000_000, profile.streakBonusXpTotal + bonusXp),
    lastStreakBonusDate: today,
  };
  const candidates: string[] = [];
  if (profile.streakDays >= 3) candidates.push('streak_3');
  if (profile.streakDays >= 7) candidates.push('streak_7');
  if (newTotalXp >= 250) candidates.push('xp_250');
  if (newCoins >= 200) candidates.push('coin_collector');
  return {
    state: {
      ...state,
      profile: updated,
      achievements: mergeAchievements(state.achievements, candidates),
    },
    awardedXp: bonusXp,
  };
}

export function applyPlacementTest(
  state: PersistedAppState,
  startingLevel: number,
  bonusXp: number,
  today = todayIso(),
  yesterday = yesterdayIso()
): PersistedAppState {
  if (!state.profile) return state;
  const profile = state.profile;
  const targetStart = Math.max(1, Math.min(15, startingLevel));
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, bonusXp, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, bonusXp, currentWeekKey(), today);
  const newCoins = Math.min(1_000_000, profile.coins + 25 * coinsMultiplier(profile));

  const updatedProfile: UserProfile = {
    ...profile,
    placementCompleted: true,
    onboardingCompleted: true,
    startingLevel: targetStart,
    currentLevel: Math.max(profile.currentLevel, targetStart),
    totalXp: Math.min(10_000_000, profile.totalXp + bonusXp),
    todayXp: newTodayXp,
    weekKey: wk,
    weeklyXp: newWeeklyXp,
    coins: newCoins,
    activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
    streakDays: newStreak,
    bestStreakDays: newBest,
    streakFreezes: nextStreakFreezes(profile, bonusXp, today, yesterday),
    lastActiveDate: today,
  };

  const levelMap = new Map(state.levels.map((l) => [l.levelNumber, l]));
  for (let lvlNum = 1; lvlNum <= targetStart; lvlNum++) {
    const def = levelByNumber(lvlNum);
    const prev = levelMap.get(lvlNum);
    if (!prev) {
      levelMap.set(lvlNum, {
        id: `level_${lvlNum}`,
        levelNumber: lvlNum,
        worldNumber: def.worldNumber,
        unlocked: true,
        completed: lvlNum < targetStart,
        mastered: lvlNum < targetStart,
        bestScore: lvlNum < targetStart ? 80 : 0,
        attempts: 0,
        stars: lvlNum < targetStart ? 2 : 0,
        xpEarned: 0,
        currentStage: 0,
      });
    } else if (!prev.unlocked) {
      levelMap.set(lvlNum, { ...prev, unlocked: true });
    }
  }

  return {
    ...state,
    profile: updatedProfile,
    levels: Array.from(levelMap.values()).sort((a, b) => a.levelNumber - b.levelNumber),
    achievements: mergeAchievements(state.achievements, ['placement_done']),
  };
}

export function applyExerciseAttempt(
  state: PersistedAppState,
  levelNumber: number,
  exercise: MathExercise,
  userAnswer: string,
  isCorrect: boolean,
  today = todayIso(),
  yesterday = yesterdayIso()
): PersistedAppState {
  if (!state.profile) return state;
  const profile = state.profile;
  const xpGain = isCorrect ? exercise.xpReward : 0;
  const coinGain = isCorrect ? 3 * coinsMultiplier(profile) : 0;
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, xpGain, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, xpGain, currentWeekKey(), today);
  const nextHearts = isCorrect || isVipActive(profile) ? profile.hearts : Math.max(0, profile.hearts - 1);
  const newCorrect = Math.min(1_000_000, profile.totalCorrect + (isCorrect ? 1 : 0));
  const newCoins = Math.min(1_000_000, profile.coins + coinGain);

  const updatedProfile = applyMissionDelta(
    {
      ...profile,
      totalXp: Math.min(10_000_000, profile.totalXp + xpGain),
      todayXp: newTodayXp,
      weekKey: wk,
      weeklyXp: newWeeklyXp,
      coins: newCoins,
      activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
      streakDays: newStreak,
      bestStreakDays: newBest,
      streakFreezes: nextStreakFreezes(profile, xpGain, today, yesterday),
      lastActiveDate: today,
      hearts: nextHearts,
      totalCorrect: newCorrect,
      totalAttempted: Math.min(1_000_000, profile.totalAttempted + 1),
    },
    today,
    0,
    1,
    0
  );

  const candidates: string[] = [];
  if (newCorrect >= 100) candidates.push('answers_100');
  if (newCoins >= 200) candidates.push('coin_collector');

  let reviews = state.reviews;
  if (!isCorrect) {
    const rid = safeDocId(exercise.id);
    const idx = reviews.findIndex((r) => r.id === rid);
    if (idx === -1) {
      reviews = [
        ...reviews,
        {
          id: rid,
          levelNumber: Math.max(1, Math.min(15, levelNumber)),
          questionId: exercise.id,
          promptDarija: exercise.promptDarija,
          expression: exercise.expression,
          termFr: exercise.termFr,
          userAnswer,
          correctAnswer: exercise.correctAnswer,
          explanationDarija: exercise.explanationDarija,
          mistakeCount: 1,
          resolved: false,
        },
      ];
    } else {
      const prev = reviews[idx];
      reviews = reviews.map((r, i) =>
        i === idx
          ? {
              ...prev,
              expression: exercise.expression,
              userAnswer,
              mistakeCount: Math.min(1000, prev.mistakeCount + 1),
              resolved: false,
            }
          : r
      );
    }
  }

  return {
    ...state,
    profile: updatedProfile,
    reviews,
    achievements: mergeAchievements(state.achievements, candidates),
  };
}

export function applyLevelCompletion(
  state: PersistedAppState,
  level: MathLevel,
  scorePercent: number,
  bonusXp: number,
  today = todayIso(),
  yesterday = yesterdayIso()
): PersistedAppState {
  if (!state.profile) return state;
  const profile = state.profile;
  const score = Math.max(0, Math.min(100, scorePercent));
  const stars = score >= 90 ? 3 : score >= 70 ? 2 : score >= 50 ? 1 : 0;
  const passed = score >= 50;
  const coinReward = (passed ? 20 + stars * 5 : 5) * coinsMultiplier(profile);

  const levelMap = new Map(state.levels.map((l) => [l.levelNumber, l]));
  const prev = levelMap.get(level.number);
  levelMap.set(level.number, prev
    ? {
        ...prev,
        unlocked: true,
        completed: prev.completed || passed,
        mastered: prev.mastered || score >= 70,
        bestScore: Math.max(prev.bestScore, score),
        attempts: prev.attempts + 1,
        stars: Math.max(prev.stars, stars),
        xpEarned: prev.xpEarned + bonusXp,
        currentStage: 4,
      }
    : {
        id: `level_${level.number}`,
        levelNumber: level.number,
        worldNumber: level.worldNumber,
        unlocked: true,
        completed: passed,
        mastered: score >= 70,
        bestScore: score,
        attempts: 1,
        stars,
        xpEarned: bonusXp,
        currentStage: 4,
      });

  const nextLevelNum = passed && level.number < 15 ? level.number + 1 : level.number;
  if (passed && level.number < 15) {
    const nextDef = levelByNumber(nextLevelNum);
    const nextPrev = levelMap.get(nextLevelNum);
    if (!nextPrev) {
      levelMap.set(nextLevelNum, {
        id: `level_${nextLevelNum}`,
        levelNumber: nextLevelNum,
        worldNumber: nextDef.worldNumber,
        unlocked: true,
        completed: false,
        mastered: false,
        bestScore: 0,
        attempts: 0,
        stars: 0,
        xpEarned: 0,
        currentStage: 0,
      });
    } else if (!nextPrev.unlocked) {
      levelMap.set(nextLevelNum, { ...nextPrev, unlocked: true });
    }
  }

  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, bonusXp, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, bonusXp, currentWeekKey(), today);
  const newTotalXp = Math.min(10_000_000, profile.totalXp + bonusXp);
  const newCoins = Math.min(1_000_000, profile.coins + coinReward);

  const updatedProfile = applyMissionDelta(
    {
      ...profile,
      currentLevel: Math.max(profile.currentLevel, nextLevelNum),
      totalXp: newTotalXp,
      todayXp: newTodayXp,
      weekKey: wk,
      weeklyXp: newWeeklyXp,
      coins: newCoins,
      activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
      streakDays: newStreak,
      bestStreakDays: newBest,
      lastActiveDate: today,
    },
    today,
    passed ? 1 : 0,
    0,
    0
  );

  const levelsAfter = Array.from(levelMap.values()).sort((a, b) => a.levelNumber - b.levelNumber);
  const completedSet = new Set(levelsAfter.filter((l) => l.completed).map((l) => l.levelNumber));
  const candidates: string[] = [];
  if (passed) candidates.push('first_lesson');
  if ([1, 2, 3, 4, 5].every((n) => completedSet.has(n))) candidates.push('world_1_master');
  if ([6, 7, 8, 9, 10].every((n) => completedSet.has(n))) candidates.push('world_2_master');
  if ([11, 12, 13, 14, 15].every((n) => completedSet.has(n))) candidates.push('world_3_master');
  if (newStreak >= 3) candidates.push('streak_3');
  if (newStreak >= 7) candidates.push('streak_7');
  if (newTotalXp >= 250) candidates.push('xp_250');
  if (newCoins >= 200) candidates.push('coin_collector');

  return {
    ...state,
    profile: updatedProfile,
    levels: levelsAfter,
    achievements: mergeAchievements(state.achievements, candidates),
  };
}

export function applyResolveReview(
  state: PersistedAppState,
  reviewId: string,
  today = todayIso(),
  yesterday = yesterdayIso()
): PersistedAppState {
  if (!state.profile) return state;
  const profile = state.profile;
  const xpGain = 5;
  const newCoins = Math.min(1_000_000, profile.coins + 8 * coinsMultiplier(profile));
  const newHearts = Math.min(5, profile.hearts + 1);
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, xpGain, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, xpGain, currentWeekKey(), today);

  const updatedProfile = applyMissionDelta(
    {
      ...profile,
      totalXp: Math.min(10_000_000, profile.totalXp + xpGain),
      todayXp: newTodayXp,
      weekKey: wk,
      weeklyXp: newWeeklyXp,
      coins: newCoins,
      hearts: newHearts,
      activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
      streakDays: newStreak,
      bestStreakDays: newBest,
      streakFreezes: nextStreakFreezes(profile, xpGain, today, yesterday),
      lastActiveDate: today,
    },
    today,
    0,
    0,
    1
  );

  const candidates = ['review_hero'];
  if (newCoins >= 200) candidates.push('coin_collector');

  return {
    ...state,
    profile: updatedProfile,
    reviews: state.reviews.map((r) => (r.id === reviewId ? { ...r, resolved: true } : r)),
    achievements: mergeAchievements(state.achievements, candidates),
  };
}

export function applyClaimMission(
  state: PersistedAppState,
  mission: DailyMissionDef,
  today = todayIso(),
  yesterday = yesterdayIso()
): { state: PersistedAppState; claimed: boolean } {
  if (!state.profile) return { state, claimed: false };
  const profile = state.profile;
  if (missionProgress(profile, mission.id, today) < mission.target || isMissionClaimed(profile, mission.id, today)) {
    return { state, claimed: false };
  }
  const claimedSet = profile.missionsDate === today ? parseCsvSet(profile.missionsClaimedCsv) : new Set<string>();
  claimedSet.add(mission.id);
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, mission.rewardXp, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, mission.rewardXp, currentWeekKey(), today);
  const newTotalXp = Math.min(10_000_000, profile.totalXp + mission.rewardXp);
  const newCoins = Math.min(1_000_000, profile.coins + mission.rewardCoins * coinsMultiplier(profile));

  const updated: UserProfile = {
    ...profile,
    totalXp: newTotalXp,
    todayXp: newTodayXp,
    weekKey: wk,
    weeklyXp: newWeeklyXp,
    coins: newCoins,
    streakDays: newStreak,
    bestStreakDays: newBest,
    streakFreezes: nextStreakFreezes(profile, mission.rewardXp, today, yesterday),
    lastActiveDate: today,
    activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
    missionsDate: today,
    missionsLessonsDone: profile.missionsDate === today ? profile.missionsLessonsDone : 0,
    missionsQuestionsSolved: profile.missionsDate === today ? profile.missionsQuestionsSolved : 0,
    missionsReviewsDone: profile.missionsDate === today ? profile.missionsReviewsDone : 0,
    missionsClaimedCsv: joinCsvSet(claimedSet),
  };
  const candidates: string[] = [];
  if (newTotalXp >= 250) candidates.push('xp_250');
  if (newCoins >= 200) candidates.push('coin_collector');
  return {
    state: { ...state, profile: updated, achievements: mergeAchievements(state.achievements, candidates) },
    claimed: true,
  };
}

export function applyShopItem(
  state: PersistedAppState,
  item: ShopItemDef
): { ok: boolean; state: PersistedAppState; message: string } {
  if (!state.profile) return { ok: false, state, message: 'No profile' };
  const profile = state.profile;
  if (item.id === 'vip_imperial' && !isVipActive(profile)) {
    return { ok: false, state, message: 'VIP only' };
  }
  const owned = parseCsvSet(profile.ownedItemsCsv);

  if (item.category === 'POWERUP' && item.id === 'hearts_refill') {
    if (profile.hearts >= 5) {
      return { ok: true, state, message: 'Hearts already full!' };
    }
    if (profile.coins < item.priceCoins) {
      return { ok: false, state, message: 'Not enough coins!' };
    }
    return {
      ok: true,
      state: { ...state, profile: { ...profile, coins: profile.coins - item.priceCoins, hearts: 5 } },
      message: 'Hearts refilled!',
    };
  }

  const alreadyOwned = owned.has(item.id) || item.priceCoins === 0;
  let updated = { ...profile };
  const candidates: string[] = [];
  if (!alreadyOwned) {
    if (profile.coins < item.priceCoins) {
      return { ok: false, state, message: 'Not enough coins!' };
    }
    owned.add(item.id);
    updated.coins = profile.coins - item.priceCoins;
    updated.ownedItemsCsv = joinCsvSet(owned);
    candidates.push('shop_stylist');
  }
  if (item.category === 'HAT') updated.equippedHat = item.id;
  if (item.category === 'THEME') updated.equippedTheme = item.id as UserProfile['equippedTheme'];

  return {
    ok: true,
    state: {
      ...state,
      profile: updated,
      achievements: mergeAchievements(state.achievements, candidates),
    },
    message: alreadyOwned ? 'Equipped!' : 'Unlocked & equipped!',
  };
}

export function applyEquipTitle(
  state: PersistedAppState,
  titleId: string
): { ok: boolean; state: PersistedAppState; message: string } {
  if (!state.profile) return { ok: false, state, message: 'No profile' };
  const def = HERO_TITLES.find((t) => t.id === titleId);
  if (!def) return { ok: false, state, message: 'Unknown title.' };
  const stats = computeCharacterStats(state.profile, state.levels, state.achievements);
  if (!def.unlockRule(stats)) return { ok: false, state, message: 'Title is still locked.' };
  return {
    ok: true,
    state: { ...state, profile: { ...state.profile, equippedTitle: def.id } },
    message: `${def.emoji} ${def.titleEn}`,
  };
}

export function applyBossVictory(
  state: PersistedAppState,
  boss: BossBattleDef,
  today = todayIso(),
  yesterday = yesterdayIso()
): { state: PersistedAppState; xpGain: number; coinGain: number } {
  if (!state.profile) return { state, xpGain: 0, coinGain: 0 };
  const profile = state.profile;
  const defeated = parseCsvSet(profile.bossesDefeatedCsv);
  const key = `world_${boss.worldNumber}`;
  const firstWin = !defeated.has(key);
  defeated.add(key);
  const xpGain = firstWin ? boss.rewardXp : Math.floor(boss.rewardXp / 2);
  const coinGain = (firstWin ? boss.rewardCoins : Math.floor(boss.rewardCoins / 2)) * coinsMultiplier(profile);
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, xpGain, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, xpGain, currentWeekKey(), today);
  const newTotalXp = Math.min(10_000_000, profile.totalXp + xpGain);
  const newCoins = Math.min(1_000_000, profile.coins + coinGain);

  const updated: UserProfile = {
    ...profile,
    bossesDefeatedCsv: joinCsvSet(defeated),
    totalXp: newTotalXp,
    todayXp: newTodayXp,
    weekKey: wk,
    weeklyXp: newWeeklyXp,
    coins: newCoins,
    streakDays: newStreak,
    bestStreakDays: newBest,
    lastActiveDate: today,
    activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
  };
  const candidates = ['boss_slayer'];
  if (newTotalXp >= 250) candidates.push('xp_250');
  if (newCoins >= 200) candidates.push('coin_collector');
  return {
    state: { ...state, profile: updated, achievements: mergeAchievements(state.achievements, candidates) },
    xpGain,
    coinGain,
  };
}

export function applySpeedRunResult(
  state: PersistedAppState,
  score: number,
  bestStreak: number,
  today = todayIso(),
  yesterday = yesterdayIso()
): { state: PersistedAppState; xpGain: number; coinGain: number } {
  if (!state.profile) return { state, xpGain: 0, coinGain: 0 };
  const profile = state.profile;
  const clampedScore = Math.max(0, Math.min(10_000, score));
  const clampedStreak = Math.max(0, Math.min(10_000, bestStreak));
  const xpGain = Math.max(5, clampedScore * 4);
  const coinGain = Math.max(5, clampedScore * 2) * coinsMultiplier(profile);
  const [newTodayXp, newStreak, newBest] = computeStreakAndTodayXp(profile, xpGain, today, yesterday);
  const [wk, newWeeklyXp] = computeWeeklyXp(profile, xpGain, currentWeekKey(), today);
  const newTotalXp = Math.min(10_000_000, profile.totalXp + xpGain);
  const newCoins = Math.min(1_000_000, profile.coins + coinGain);

  const updated: UserProfile = {
    ...profile,
    speedRunBestScore: Math.max(profile.speedRunBestScore, clampedScore),
    speedRunBestStreak: Math.max(profile.speedRunBestStreak, clampedStreak),
    totalXp: newTotalXp,
    todayXp: newTodayXp,
    weekKey: wk,
    weeklyXp: newWeeklyXp,
    coins: newCoins,
    streakDays: newStreak,
    bestStreakDays: newBest,
    streakFreezes: nextStreakFreezes(profile, xpGain, today, yesterday),
    lastActiveDate: today,
    activeDaysCsv: appendActiveDay(profile.activeDaysCsv, today),
  };
  const candidates: string[] = [];
  if (clampedScore >= 8) candidates.push('speed_demon');
  if (newTotalXp >= 250) candidates.push('xp_250');
  if (newCoins >= 200) candidates.push('coin_collector');
  return {
    state: { ...state, profile: updated, achievements: mergeAchievements(state.achievements, candidates) },
    xpGain,
    coinGain,
  };
}

export function applyActivateVipTrial(
  state: PersistedAppState,
  now = Date.now()
): { ok: boolean; state: PersistedAppState; message: 'ACTIVATED' | 'ALREADY_USED' | 'NO_PROFILE' } {
  if (!state.profile) return { ok: false, state, message: 'NO_PROFILE' };
  const profile = state.profile;
  if (profile.vipTrialUsed) return { ok: false, state, message: 'ALREADY_USED' };
  const base = Math.max(now, profile.vipExpiresAt ?? 0);
  const wasActive = isVipActive(profile, now);
  const updated: UserProfile = {
    ...profile,
    vipExpiresAt: base + VIP_TRIAL_DAYS * DAY_MS,
    vipTrialUsed: true,
    streakFreezes: Math.max(profile.streakFreezes ?? 0, VIP_MONTHLY_FREEZES),
    inviteCode: ensureInviteCode(profile),
    equippedTheme: wasActive ? profile.equippedTheme : 'vip_imperial',
    equippedAura: wasActive ? profile.equippedAura : 'aura_vip_royal',
  };
  return { ok: true, state: { ...state, profile: updated }, message: 'ACTIVATED' };
}

export function applyRedeemInviteCode(
  state: PersistedAppState,
  rawCode: string
): {
  ok: boolean;
  state: PersistedAppState;
  message: 'REDEEMED' | 'INVALID' | 'SELF_CODE' | 'ALREADY_REDEEMED' | 'NO_PROFILE';
} {
  if (!state.profile) return { ok: false, state, message: 'NO_PROFILE' };
  const profile = state.profile;
  if (profile.referredByCode) return { ok: false, state, message: 'ALREADY_REDEEMED' };
  const code = normalizeInviteCode(rawCode);
  if (!isValidInviteCode(code)) return { ok: false, state, message: 'INVALID' };
  if (code === ensureInviteCode(profile)) return { ok: false, state, message: 'SELF_CODE' };

  const bonus = 25 * coinsMultiplier(profile);
  const updated: UserProfile = {
    ...profile,
    referredByCode: code,
    coins: Math.min(1_000_000, profile.coins + bonus),
    inviteCode: ensureInviteCode(profile),
  };
  return { ok: true, state: { ...state, profile: updated }, message: 'REDEEMED' };
}

export function applyClaimReferralReward(
  state: PersistedAppState,
  friendId: string,
  now = Date.now()
): {
  ok: boolean;
  state: PersistedAppState;
  daysAdded: number;
  message: 'CLAIMED' | 'CAP_REACHED' | 'NOT_ELIGIBLE' | 'NO_PROFILE';
} {
  if (!state.profile) return { ok: false, state, daysAdded: 0, message: 'NO_PROFILE' };
  const profile = state.profile;
  const list = profile.referrals ?? [];
  const idx = list.findIndex((f) => f.id === friendId);
  if (idx === -1) return { ok: false, state, daysAdded: 0, message: 'NOT_ELIGIBLE' };
  const friend = list[idx];
  if (friend.rewardClaimed || friend.reachedLevel < VIP_REFERRAL_TARGET_LEVEL) {
    return { ok: false, state, daysAdded: 0, message: 'NOT_ELIGIBLE' };
  }
  const remaining = vipRemainingStackDays(profile);
  if (remaining <= 0) {
    return { ok: false, state, daysAdded: 0, message: 'CAP_REACHED' };
  }
  const daysAdded = Math.min(VIP_DAYS_PER_REFERRAL, remaining);
  const base = Math.max(now, profile.vipExpiresAt ?? 0);
  const wasActive = isVipActive(profile, now);
  const nextReferrals = list.map((f, i) => (i === idx ? { ...f, rewardClaimed: true } : f));
  const updated: UserProfile = {
    ...profile,
    referrals: nextReferrals,
    vipFreeDaysStacked: Math.min(VIP_MAX_STACK_DAYS, vipStackedDays(profile) + daysAdded),
    vipExpiresAt: base + daysAdded * DAY_MS,
    streakFreezes: Math.max(profile.streakFreezes ?? 0, VIP_MONTHLY_FREEZES),
    inviteCode: ensureInviteCode(profile),
    equippedTheme: wasActive ? profile.equippedTheme : 'vip_imperial',
    equippedAura: wasActive ? profile.equippedAura : 'aura_vip_royal',
  };
  return { ok: true, state: { ...state, profile: updated }, daysAdded, message: 'CLAIMED' };
}
