import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  AgeGroupKey,
  AppLanguageCode,
  AppThemeSkinKey,
  AuraId,
  CharacterId,
  LevelProgress,
  PersistedAppState,
  ReferralFriend,
  ReviewItem,
  UserAchievement,
  UserProfile,
} from '../data/types';
import { safeDocId } from '../data/mathEngine';

const ALLOWED_AGE_GROUPS: readonly AgeGroupKey[] = ['child', 'teen', 'university', 'adult', 'beginner'];
const ALLOWED_LANGS: readonly AppLanguageCode[] = ['ar', 'fr', 'en'];
const ALLOWED_HATS = ['none', 'crown', 'grad', 'wizard', 'star'] as const;
const ALLOWED_CHARS: readonly CharacterId[] = [
  'piko_cat',
  'raven',
  'pink_rabbit',
  'atlas_lion',
  'astro_girl',
  'sage_fox',
  'prof_owl',
  'dino_kid',
  'dragon_vip',
  'phoenix_vip',
];
const ALLOWED_AURAS: readonly AuraId[] = [
  'none',
  'aura_mint',
  'aura_sky',
  'aura_peach',
  'aura_bronze',
  'aura_silver',
  'aura_electric',
  'aura_emerald_fire',
  'aura_galaxy',
  'aura_legend_nova',
  'aura_vip_royal',
];
const ALLOWED_THEMES: readonly AppThemeSkinKey[] = [
  'emerald',
  'ocean',
  'sunset',
  'galaxy',
  'pink',
  'midnight',
  'desert_gold',
  'vip_imperial',
];

function clampInt(val: unknown, min: number, max: number, fallback = min): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.floor(val) : fallback;
  return Math.max(min, Math.min(max, n));
}

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  const s = typeof val === 'string' ? val : fallback;
  return s.slice(0, maxLen);
}

function pickEnum<T extends string>(val: unknown, allowed: readonly T[], fallback: T): T {
  return typeof val === 'string' && (allowed as readonly string[]).includes(val) ? (val as T) : fallback;
}

function sanitizeReferrals(refs: unknown): ReferralFriend[] {
  if (!Array.isArray(refs)) return [];
  return refs.slice(0, 10).map((r) => ({
    id: clampStr(r?.id, 64, 'ref'),
    name: clampStr(r?.name, 60, 'Friend'),
    code: clampStr(r?.code, 24, ''),
    joinedAt: clampInt(r?.joinedAt, 0, 9999999999999, 0),
    reachedLevel: clampInt(r?.reachedLevel, 1, 15, 1),
    rewardClaimed: Boolean(r?.rewardClaimed),
  }));
}

function sanitizeProfilePayload(uid: string, p: UserProfile) {
  const displayName = clampStr(p.displayName?.trim(), 60, 'Learner') || 'Learner';
  const payload: Record<string, unknown> = {
    userId: uid,
    displayName,
    ageGroup: pickEnum(p.ageGroup, ALLOWED_AGE_GROUPS, 'beginner'),
    onboardingCompleted: Boolean(p.onboardingCompleted),
    placementCompleted: Boolean(p.placementCompleted),
    startingLevel: clampInt(p.startingLevel, 1, 15, 1),
    currentLevel: clampInt(p.currentLevel, 1, 15, 1),
    totalXp: clampInt(p.totalXp, 0, 10_000_000, 0),
    dailyGoalXp: clampInt(p.dailyGoalXp, 10, 200, 50),
    todayXp: clampInt(p.todayXp, 0, 100_000, 0),
    streakDays: clampInt(p.streakDays, 0, 10_000, 0),
    bestStreakDays: clampInt(p.bestStreakDays, 0, 10_000, 0),
    lastActiveDate: clampStr(p.lastActiveDate, 16, ''),
    hearts: clampInt(p.hearts, 0, 5, 5),
    maxHearts: 5,
    totalCorrect: clampInt(p.totalCorrect, 0, 1_000_000, 0),
    totalAttempted: clampInt(p.totalAttempted, 0, 1_000_000, 0),
    preferredLanguage: pickEnum(p.preferredLanguage, ALLOWED_LANGS, 'ar'),
    lastStreakBonusDate: clampStr(p.lastStreakBonusDate, 16, ''),
    streakBonusXpTotal: clampInt(p.streakBonusXpTotal, 0, 1_000_000, 0),
    coins: clampInt(p.coins, 0, 1_000_000, 0),
    equippedHat: pickEnum(p.equippedHat, ALLOWED_HATS, 'none'),
    equippedCharacter: pickEnum(p.equippedCharacter, ALLOWED_CHARS, 'piko_cat'),
    equippedAura: pickEnum(p.equippedAura, ALLOWED_AURAS, 'none'),
    equippedTheme: pickEnum(p.equippedTheme, ALLOWED_THEMES, 'emerald'),
    equippedTitle: clampStr(p.equippedTitle, 60, 'number_rookie'),
    ownedItemsCsv: clampStr(p.ownedItemsCsv, 800, 'emerald,none'),
    activeDaysCsv: clampStr(p.activeDaysCsv, 1200, ''),
    bossesDefeatedCsv: clampStr(p.bossesDefeatedCsv, 120, ''),
    speedRunBestScore: clampInt(p.speedRunBestScore, 0, 10_000, 0),
    speedRunBestStreak: clampInt(p.speedRunBestStreak, 0, 10_000, 0),
    missionsDate: clampStr(p.missionsDate, 16, ''),
    missionsLessonsDone: clampInt(p.missionsLessonsDone, 0, 1000, 0),
    missionsQuestionsSolved: clampInt(p.missionsQuestionsSolved, 0, 10_000, 0),
    missionsReviewsDone: clampInt(p.missionsReviewsDone, 0, 1000, 0),
    missionsClaimedCsv: clampStr(p.missionsClaimedCsv, 200, ''),
    weekKey: clampStr(p.weekKey, 16, ''),
    weeklyXp: clampInt(p.weeklyXp, 0, 10_000_000, 0),
    vipTrialUsed: Boolean(p.vipTrialUsed),
    vipFreeDaysStacked: clampInt(p.vipFreeDaysStacked, 0, 30, 0),
    streakFreezes: clampInt(p.streakFreezes, 0, 10, 0),
    inviteCode: clampStr(p.inviteCode, 24, ''),
    referredByCode: clampStr(p.referredByCode, 24, ''),
    referrals: sanitizeReferrals(p.referrals),
  };
  if (typeof p.vipExpiresAt === 'number' && Number.isFinite(p.vipExpiresAt) && p.vipExpiresAt > 0) {
    payload.vipExpiresAt = clampInt(p.vipExpiresAt, 0, 9999999999999, 0);
  }
  return payload;
}

function sanitizeLevelPayload(l: LevelProgress) {
  return {
    levelNumber: clampInt(l.levelNumber, 1, 15, 1),
    worldNumber: clampInt(l.worldNumber, 1, 3, 1),
    unlocked: Boolean(l.unlocked),
    completed: Boolean(l.completed),
    mastered: Boolean(l.mastered),
    bestScore: clampInt(l.bestScore, 0, 100, 0),
    attempts: clampInt(l.attempts, 0, 10_000, 0),
    stars: clampInt(l.stars, 0, 3, 0),
    xpEarned: clampInt(l.xpEarned, 0, 100_000, 0),
    currentStage: clampInt(l.currentStage, 0, 4, 0),
  };
}

function sanitizeReviewPayload(r: ReviewItem) {
  return {
    levelNumber: clampInt(r.levelNumber, 1, 15, 1),
    questionId: clampStr(r.questionId, 64, 'q') || 'q',
    promptDarija: clampStr(r.promptDarija, 300, 'Question') || 'Question',
    expression: clampStr(r.expression, 160, ''),
    termFr: clampStr(r.termFr, 100, ''),
    userAnswer: clampStr(r.userAnswer, 100, ''),
    correctAnswer: clampStr(r.correctAnswer, 100, '?') || '?',
    explanationDarija: clampStr(r.explanationDarija, 400, 'Review step') || 'Review step',
    mistakeCount: clampInt(r.mistakeCount, 1, 1000, 1),
    resolved: Boolean(r.resolved),
  };
}

function sanitizeAchievementPayload(a: UserAchievement) {
  return {
    code: clampStr(a.code, 48, 'badge') || 'badge',
    title: clampStr(a.title, 60, 'Badge') || 'Badge',
    xpBonus: clampInt(a.xpBonus, 0, 500, 0),
  };
}

export interface CloudSyncTracker {
  profileExists: boolean;
  profileHash: string;
  leaderboardExists: boolean;
  leaderboardHash: string;
  levels: Map<string, string>;
  reviews: Map<string, string>;
  achievements: Map<string, string>;
}

export function createEmptyTracker(): CloudSyncTracker {
  return {
    profileExists: false,
    profileHash: '',
    leaderboardExists: false,
    leaderboardHash: '',
    levels: new Map(),
    reviews: new Map(),
    achievements: new Map(),
  };
}

export interface CloudLoadResult {
  found: boolean;
  profile: UserProfile | null;
  levels: LevelProgress[];
  reviews: ReviewItem[];
  achievements: UserAchievement[];
  tracker: CloudSyncTracker;
}

export async function loadUserFromCloud(uid: string): Promise<CloudLoadResult> {
  const tracker = createEmptyTracker();
  const userPath = `users/${uid}`;
  let profileSnap;
  try {
    profileSnap = await getDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!profileSnap.exists()) {
    return {
      found: false,
      profile: null,
      levels: [],
      reviews: [],
      achievements: [],
      tracker,
    };
  }

  const rawProfile = profileSnap.data() as Record<string, unknown>;
  const { createdAt: _c, updatedAt: _u, ...rest } = rawProfile;
  const profile: UserProfile = {
    ...(rest as unknown as UserProfile),
    id: uid,
    userId: uid,
    referrals: sanitizeReferrals(rawProfile.referrals),
  };
  tracker.profileExists = true;
  tracker.profileHash = JSON.stringify(sanitizeProfilePayload(uid, profile));

  // Load subcollections in parallel with strict limits (quota-safe)
  const [levelsSnap, reviewsSnap, achSnap, lbSnap] = await Promise.all([
    getDocs(query(collection(db, 'users', uid, 'level_progress'), limit(20))).catch((err) =>
      handleFirestoreError(err, OperationType.LIST, `${userPath}/level_progress`)
    ),
    getDocs(query(collection(db, 'users', uid, 'review_items'), limit(100))).catch((err) =>
      handleFirestoreError(err, OperationType.LIST, `${userPath}/review_items`)
    ),
    getDocs(query(collection(db, 'users', uid, 'achievements'), limit(50))).catch((err) =>
      handleFirestoreError(err, OperationType.LIST, `${userPath}/achievements`)
    ),
    getDoc(doc(db, 'leaderboard_all', uid)).catch(() => null),
  ]);

  const levels: LevelProgress[] = levelsSnap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    const lvl: LevelProgress = {
      id: d.id,
      levelNumber: clampInt(data.levelNumber, 1, 15, 1),
      worldNumber: clampInt(data.worldNumber, 1, 3, 1),
      unlocked: Boolean(data.unlocked),
      completed: Boolean(data.completed),
      mastered: Boolean(data.mastered),
      bestScore: clampInt(data.bestScore, 0, 100, 0),
      attempts: clampInt(data.attempts, 0, 10_000, 0),
      stars: clampInt(data.stars, 0, 3, 0),
      xpEarned: clampInt(data.xpEarned, 0, 100_000, 0),
      currentStage: clampInt(data.currentStage, 0, 4, 0),
    };
    tracker.levels.set(d.id, JSON.stringify(sanitizeLevelPayload(lvl)));
    return lvl;
  });

  const reviews: ReviewItem[] = reviewsSnap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    const item: ReviewItem = {
      id: d.id,
      levelNumber: clampInt(data.levelNumber, 1, 15, 1),
      questionId: clampStr(data.questionId, 64, d.id),
      promptDarija: clampStr(data.promptDarija, 300, ''),
      expression: clampStr(data.expression, 160, ''),
      termFr: clampStr(data.termFr, 100, ''),
      userAnswer: clampStr(data.userAnswer, 100, ''),
      correctAnswer: clampStr(data.correctAnswer, 100, ''),
      explanationDarija: clampStr(data.explanationDarija, 400, ''),
      mistakeCount: clampInt(data.mistakeCount, 1, 1000, 1),
      resolved: Boolean(data.resolved),
    };
    tracker.reviews.set(d.id, JSON.stringify(sanitizeReviewPayload(item)));
    return item;
  });

  const achievements: UserAchievement[] = achSnap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    const ach: UserAchievement = {
      id: d.id,
      code: clampStr(data.code, 48, d.id),
      title: clampStr(data.title, 60, ''),
      xpBonus: clampInt(data.xpBonus, 0, 500, 0),
    };
    tracker.achievements.set(d.id, JSON.stringify(sanitizeAchievementPayload(ach)));
    return ach;
  });

  if (lbSnap && lbSnap.exists()) {
    tracker.leaderboardExists = true;
    const lbData = lbSnap.data();
    tracker.leaderboardHash = JSON.stringify({
      displayName: lbData.displayName,
      equippedHat: lbData.equippedHat,
      currentLevel: lbData.currentLevel,
      totalXp: lbData.totalXp,
      streakDays: lbData.streakDays,
    });
  }

  return { found: true, profile, levels, reviews, achievements, tracker };
}

export async function syncStateToCloud(
  uid: string,
  state: PersistedAppState,
  tracker: CloudSyncTracker
): Promise<void> {
  if (!state.profile || state.signedInUserId !== uid) return;

  const profilePayload = sanitizeProfilePayload(uid, state.profile);
  const profileHash = JSON.stringify(profilePayload);
  const userPath = `users/${uid}`;

  // 1. Sync UserProfile only if changed
  if (profileHash !== tracker.profileHash) {
    try {
      const ref = doc(db, 'users', uid);
      if (!tracker.profileExists) {
        await setDoc(ref, {
          ...profilePayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        tracker.profileExists = true;
      } else {
        const { userId: _uid, maxHearts: _mh, ...mutableFields } = profilePayload;
        await updateDoc(ref, {
          ...mutableFields,
          updatedAt: serverTimestamp(),
        });
      }
      tracker.profileHash = profileHash;
    } catch (error) {
      handleFirestoreError(error, tracker.profileExists ? OperationType.UPDATE : OperationType.CREATE, userPath);
    }
  }

  // 2. Sync only changed subcollection items using a single batched write
  const batch = writeBatch(db);
  let batchCount = 0;
  const pendingLevels: Array<[string, string]> = [];
  const pendingReviews: Array<[string, string]> = [];
  const pendingAchs: Array<[string, string]> = [];

  for (const lvl of state.levels.slice(0, 20)) {
    const docId = safeDocId(lvl.id || `level_${lvl.levelNumber}`);
    const payload = sanitizeLevelPayload(lvl);
    const hash = JSON.stringify(payload);
    if (tracker.levels.get(docId) === hash) continue;
    const ref = doc(db, 'users', uid, 'level_progress', docId);
    if (!tracker.levels.has(docId)) {
      batch.set(ref, { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    } else {
      const { levelNumber: _ln, worldNumber: _wn, ...mutable } = payload;
      batch.update(ref, { ...mutable, updatedAt: serverTimestamp() });
    }
    pendingLevels.push([docId, hash]);
    batchCount++;
  }

  for (const rev of state.reviews.slice(0, 100)) {
    const docId = safeDocId(rev.id || `${rev.levelNumber}_${rev.questionId}`);
    const payload = sanitizeReviewPayload(rev);
    const hash = JSON.stringify(payload);
    if (tracker.reviews.get(docId) === hash) continue;
    const ref = doc(db, 'users', uid, 'review_items', docId);
    if (!tracker.reviews.has(docId)) {
      batch.set(ref, { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    } else {
      batch.update(ref, {
        expression: payload.expression,
        userAnswer: payload.userAnswer,
        mistakeCount: payload.mistakeCount,
        resolved: payload.resolved,
        updatedAt: serverTimestamp(),
      });
    }
    pendingReviews.push([docId, hash]);
    batchCount++;
  }

  for (const ach of state.achievements.slice(0, 50)) {
    const docId = safeDocId(ach.id || ach.code);
    const payload = sanitizeAchievementPayload(ach);
    const hash = JSON.stringify(payload);
    if (tracker.achievements.get(docId) === hash) continue;
    const ref = doc(db, 'users', uid, 'achievements', docId);
    if (!tracker.achievements.has(docId)) {
      batch.set(ref, { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    } else {
      batch.update(ref, {
        title: payload.title,
        xpBonus: payload.xpBonus,
        updatedAt: serverTimestamp(),
      });
    }
    pendingAchs.push([docId, hash]);
    batchCount++;
  }

  if (batchCount > 0) {
    try {
      await batch.commit();
      pendingLevels.forEach(([k, v]) => tracker.levels.set(k, v));
      pendingReviews.forEach(([k, v]) => tracker.reviews.set(k, v));
      pendingAchs.forEach(([k, v]) => tracker.achievements.set(k, v));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${userPath}/subcollections`);
    }
  }

  // 3. Sync public leaderboard summary (no PII — never store email)
  const lbSummary = {
    displayName: profilePayload.displayName as string,
    equippedHat: profilePayload.equippedHat as string,
    currentLevel: profilePayload.currentLevel as number,
    totalXp: profilePayload.totalXp as number,
    streakDays: profilePayload.streakDays as number,
  };
  const lbHash = JSON.stringify(lbSummary);
  if (lbHash !== tracker.leaderboardHash) {
    const levelScore = Math.min(
      2_000_000_000,
      Math.max(100_000_000, lbSummary.currentLevel * 100_000_000 + Math.min(lbSummary.totalXp, 99_999_999))
    );
    const lbRef = doc(db, 'leaderboard_all', uid);
    try {
      if (!tracker.leaderboardExists) {
        await setDoc(lbRef, {
          userId: uid,
          ...lbSummary,
          points: lbSummary.totalXp,
          levelScore,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        tracker.leaderboardExists = true;
      } else {
        await updateDoc(lbRef, {
          ...lbSummary,
          points: lbSummary.totalXp,
          levelScore,
          updatedAt: serverTimestamp(),
        });
      }
      tracker.leaderboardHash = lbHash;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `leaderboard_all/${uid}`);
    }
  }
}
