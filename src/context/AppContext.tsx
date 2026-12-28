import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import type {
  AgeGroupKey,
  AppLanguageCode,
  AppThemeSkinKey,
  AuraId,
  BossBattleDef,
  CharacterId,
  DailyMissionDef,
  MathExercise,
  MathLevel,
  PersistedAppState,
  ShopItemDef,
  UserProfile,
} from '../data/types';
import {
  DEFAULT_PREFS,
  applyActivateVipTrial,
  applyBossVictory,
  applyBuyOrEquipAura,
  applyBuyOrEquipCharacter,
  applyClaimMission,
  applyClaimReferralReward,
  applyDailyGoal,
  applyEquipAura,
  applyEquipCharacter,
  applyEquipTitle,
  applyExerciseAttempt,
  applyLanguage,
  applyLevelCompletion,
  applyOnboarding,
  applyPlacementTest,
  applyRedeemInviteCode,
  applyResolveReview,
  applyShopItem,
  applySpeedRunResult,
  applyStreakBonus,
  createInitialProfile,
  loadPersistedState,
  savePersistedState,
  type AuraActionMessage,
} from '../data/mathEngine';
import { SHOP_ITEMS } from '../data/gameCatalog';
import { characterById, characterName, isCharacterOwned } from '../data/characters';
import { auraById, auraName, isAuraUnlocked } from '../data/auras';
import { coinsMultiplier, effectiveThemeForProfile, isVipActive, isValidInviteCode, normalizeInviteCode } from '../data/vip';
import { nextLanguage, stringsFor, tr, type AppStrings } from '../data/localization';
import { feedback } from '../utils/audio';
import { auth, googleProvider, testConnection } from '../firebase';
import {
  createEmptyTracker,
  loadUserFromCloud,
  syncStateToCloud,
  type CloudSyncTracker,
} from '../utils/cloudSync';

const PENDING_REF_KEY = 'rtm_pending_ref';

export interface AuthAccountInfo {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  isGoogle: boolean;
}

export type AuthActionResult = {
  ok: boolean;
  errorCode?: string;
  errorMessage?: string;
};

export type MainTab = 'ROAD' | 'PLAY' | 'REVIEW' | 'PROGRESS' | 'PROFILE' | 'SHOP' | 'SETTINGS';

export type AppScreen =
  | { name: 'MAIN'; tab: MainTab }
  | { name: 'PLACEMENT' }
  | { name: 'LESSON'; levelNumber: number }
  | { name: 'BOSS'; worldNumber: number }
  | { name: 'SPEED_RUN' }
  | { name: 'SHOP'; returnToProfile?: boolean }
  | { name: 'PROFILE' }
  | { name: 'AI_TUTOR' }
  | { name: 'LEADERBOARD' }
  | { name: 'VIP' }
  | { name: 'ABOUT' };

export interface ToastItem {
  id: number;
  text: string;
  tone: 'success' | 'error' | 'info' | 'coin';
}

interface StreakCelebration {
  days: number;
  xpAwarded: number;
}

interface AppContextValue {
  state: PersistedAppState;
  profile: UserProfile | null;
  lang: AppLanguageCode;
  isRtl: boolean;
  strings: AppStrings;
  themeSkin: AppThemeSkinKey;
  previewTheme: AppThemeSkinKey | null;
  setPreviewTheme: (theme: AppThemeSkinKey | null) => void;
  effectiveDark: boolean;
  isVip: boolean;
  pendingRefCode: string;
  pendingReviewsCount: number;
  screen: AppScreen;
  activeTab: MainTab;
  toasts: ToastItem[];
  streakCelebration: StreakCelebration | null;
  showHeartsModal: boolean;
  setShowHeartsModal: (open: boolean) => void;
  dismissStreakCelebration: () => void;
  showToast: (text: string, tone?: ToastItem['tone']) => void;

  // Navigation
  navigate: (next: AppScreen) => void;
  selectTab: (tab: MainTab) => void;
  goBack: () => void;

  // Auth & onboarding
  authReady: boolean;
  authUser: AuthAccountInfo | null;
  cloudSyncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  signIn: (displayName: string) => void;
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<AuthActionResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthActionResult>;
  signInWithGoogle: () => Promise<AuthActionResult>;
  sendPasswordReset: (email: string) => Promise<AuthActionResult>;
  resendVerificationEmail: () => Promise<AuthActionResult>;
  signOut: () => void;
  completeOnboarding: (displayName: string, ageGroup: AgeGroupKey, dailyGoalXp: number, goToPlacement: boolean) => void;

  // Settings
  setLanguage: (language: AppLanguageCode) => void;
  cycleLanguage: () => void;
  setDailyGoal: (xp: number) => void;
  toggleSound: () => void;
  toggleHaptics: () => void;
  toggleDarkMode: () => void;

  // Gameplay actions
  claimStreakBonus: () => void;
  submitPlacement: (startingLevel: number, bonusXp: number) => void;
  recordAttempt: (levelNumber: number, exercise: MathExercise, userAnswer: string, isCorrect: boolean) => void;
  finishLevel: (level: MathLevel, scorePercent: number, bonusXp: number) => void;
  resolveReview: (reviewId: string) => void;
  claimMission: (mission: DailyMissionDef) => void;
  buyOrEquipItem: (item: ShopItemDef) => { ok: boolean; message: string };
  equipTitle: (titleId: string) => { ok: boolean; message: string };
  equipCharacter: (characterId: CharacterId) => void;
  buyOrEquipCharacter: (characterId: CharacterId) => { ok: boolean; message: string };
  equipAura: (auraId: AuraId) => void;
  buyOrEquipAura: (auraId: AuraId) => { ok: boolean; message: string };
  activateVipTrial: () => { ok: boolean };
  redeemInviteCode: (rawCode: string) => { ok: boolean; message: string };
  claimReferralReward: (friendId: string) => { ok: boolean; daysAdded: number };
  completeBoss: (boss: BossBattleDef) => { xpGain: number; coinGain: number };
  finishSpeedRun: (score: number, bestStreak: number) => { xpGain: number; coinGain: number };
  refillHeartsWithCoins: () => boolean;
  playTap: () => void;
  playCorrect: () => void;
  playWrong: () => void;
  playCombo: () => void;
  playVictory: () => void;
  playDefeat: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedAppState>(() => loadPersistedState());
  const [screen, setScreen] = useState<AppScreen>({ name: 'MAIN', tab: 'ROAD' });
  const [history, setHistory] = useState<AppScreen[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [streakCelebration, setStreakCelebration] = useState<StreakCelebration | null>(null);
  const [showHeartsModal, setShowHeartsModal] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<AppThemeSkinKey | null>(null);
  const [guestLang, setGuestLang] = useState<AppLanguageCode>('ar');
  const [pendingRefCode, setPendingRefCode] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('ref');
      if (fromUrl && isValidInviteCode(fromUrl)) {
        const clean = normalizeInviteCode(fromUrl);
        window.localStorage.setItem(PENDING_REF_KEY, clean);
        return clean;
      }
      return window.localStorage.getItem(PENDING_REF_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const toastIdRef = useRef(1);
  const toastTimersRef = useRef<Set<number>>(new Set());
  const latestStateRef = useRef(state);
  latestStateRef.current = state;
  const syncTrackerRef = useRef<CloudSyncTracker>(createEmptyTracker());
  const cloudHydratedUidRef = useRef<string | null>(null);
  const pendingDisplayNameRef = useRef<string>('');
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<AuthAccountInfo | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');

  const profile = state.signedInUserId && state.profile ? state.profile : null;
  const lang: AppLanguageCode = profile?.preferredLanguage ?? guestLang;
  const isRtl = lang === 'ar';
  const strings = useMemo(() => stringsFor(lang), [lang]);
  const isVip = isVipActive(profile);
  const themeSkin: AppThemeSkinKey = effectiveThemeForProfile(profile);
  const activeSkin: AppThemeSkinKey = previewTheme ?? themeSkin;
  const effectiveDark = state.prefs.darkMode || activeSkin === 'midnight' || activeSkin === 'vip_imperial';
  const pendingReviewsCount = useMemo(
    () => state.reviews.filter((r) => !r.resolved).length,
    [state.reviews]
  );
  const activeTab: MainTab = screen.name === 'MAIN' ? screen.tab : 'ROAD';

  // Run one-time Firestore connectivity check on mount
  useEffect(() => {
    void testConnection();
  }, []);

  // Hydrate Firebase Auth state & load/migrate user progress from Firestore
  useEffect(() => {
    let cancelled = false;
    const toInfo = (u: FirebaseUser): AuthAccountInfo => ({
      uid: u.uid,
      email: u.email,
      emailVerified: u.emailVerified,
      isGoogle: u.providerData.some((p) => p.providerId === 'google.com'),
    });

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (cancelled) return;
      if (!fbUser) {
        setAuthUser(null);
        cloudHydratedUidRef.current = null;
        syncTrackerRef.current = createEmptyTracker();
        setCloudSyncStatus('idle');
        setAuthReady(true);
        return;
      }

      const info = toInfo(fbUser);
      setAuthUser(info);
      setAuthReady(true);

      if (cloudHydratedUidRef.current === fbUser.uid) return;
      cloudHydratedUidRef.current = fbUser.uid;
      setCloudSyncStatus('syncing');

      try {
        const cloud = await loadUserFromCloud(fbUser.uid);
        if (cancelled) return;

        if (cloud.found && cloud.profile) {
          syncTrackerRef.current = cloud.tracker;
          setState((prev) => ({
            ...prev,
            signedInUserId: fbUser.uid,
            profile: cloud.profile,
            levels: cloud.levels.length > 0 ? cloud.levels : prev.levels,
            reviews: cloud.reviews,
            achievements: cloud.achievements,
          }));
          setCloudSyncStatus('synced');
        } else {
          // New cloud user: migrate local guest progress if present, otherwise initialize fresh profile
          syncTrackerRef.current = createEmptyTracker();
          const preferredName =
            pendingDisplayNameRef.current.trim() ||
            fbUser.displayName?.trim() ||
            fbUser.email?.split('@')[0]?.trim() ||
            'Learner';
          pendingDisplayNameRef.current = '';

          let nextStateForUpload: PersistedAppState | null = null;
          setState((prev) => {
            const canMigrateGuest =
              prev.profile &&
              (prev.profile.userId.startsWith('local_') || prev.profile.userId === fbUser.uid);
            let next: PersistedAppState;
            if (canMigrateGuest && prev.profile) {
              next = {
                ...prev,
                signedInUserId: fbUser.uid,
                profile: {
                  ...prev.profile,
                  id: fbUser.uid,
                  userId: fbUser.uid,
                  displayName: preferredName.slice(0, 60) || prev.profile.displayName,
                },
              };
            } else {
              const { profile: fresh, level1 } = createInitialProfile(fbUser.uid, preferredName);
              fresh.preferredLanguage = guestLang;
              next = {
                signedInUserId: fbUser.uid,
                profile: fresh,
                levels: [level1],
                reviews: [],
                achievements: [],
                prefs: prev.prefs ?? DEFAULT_PREFS,
              };
            }
            nextStateForUpload = next;
            return next;
          });

          if (nextStateForUpload) {
            await syncStateToCloud(fbUser.uid, nextStateForUpload, syncTrackerRef.current);
          }
          if (!cancelled) setCloudSyncStatus('synced');
        }
      } catch (err) {
        console.error('[Cloud Load]', err);
        if (!cancelled) setCloudSyncStatus('error');
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, [guestLang]);

  // Debounce localStorage persistence to avoid blocking main thread during rapid taps/gameplay
  useEffect(() => {
    const timer = window.setTimeout(() => {
      savePersistedState(state);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [state]);

  // Debounce Firestore cloud sync (quota-safe: >= 1.5s debounce, diff-tracked writes)
  useEffect(() => {
    if (!authUser || state.signedInUserId !== authUser.uid || !state.profile) return;
    if (cloudHydratedUidRef.current !== authUser.uid) return;
    const timer = window.setTimeout(() => {
      setCloudSyncStatus('syncing');
      void syncStateToCloud(authUser.uid, state, syncTrackerRef.current)
        .then(() => setCloudSyncStatus('synced'))
        .catch(() => setCloudSyncStatus('error'));
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [authUser, state]);

  // Flush pending state on tab close/background (mobile Safari & Chrome safe)
  useEffect(() => {
    const flush = () => savePersistedState(latestStateRef.current);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVisibility);
      flush();
    };
  }, []);

  // Cleanup any pending toast timers on unmount
  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Sync document root attributes for RTL, font, theme skin, dark mode
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    root.setAttribute('data-lang', lang);
    root.setAttribute('data-skin', activeSkin);
    if (effectiveDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [lang, isRtl, activeSkin, effectiveDark]);

  const showToast = useCallback((text: string, tone: ToastItem['tone'] = 'info') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    const timer = window.setTimeout(() => {
      toastTimersRef.current.delete(timer);
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
    toastTimersRef.current.add(timer);
  }, []);

  const soundOn = state.prefs.soundEnabled;
  const hapticsOn = state.prefs.hapticsEnabled;

  const playTap = useCallback(() => feedback.tap(soundOn, hapticsOn), [soundOn, hapticsOn]);
  const playCorrect = useCallback(() => feedback.correct(soundOn, hapticsOn), [soundOn, hapticsOn]);
  const playWrong = useCallback(() => feedback.wrong(soundOn, hapticsOn), [soundOn, hapticsOn]);
  const playCombo = useCallback(() => feedback.combo(soundOn, hapticsOn), [soundOn, hapticsOn]);
  const playVictory = useCallback(() => feedback.victory(soundOn, hapticsOn), [soundOn, hapticsOn]);
  const playDefeat = useCallback(() => feedback.defeat(soundOn, hapticsOn), [soundOn, hapticsOn]);

  const navigate = useCallback((next: AppScreen) => {
    setScreen((prev) => {
      setHistory((h) => [...h.slice(-12), prev]);
      return next;
    });
    window.scrollTo(0, 0);
  }, []);

  const selectTab = useCallback((tab: MainTab) => {
    feedback.tap(soundOn, hapticsOn);
    setHistory([]);
    setScreen({ name: 'MAIN', tab });
    window.scrollTo(0, 0);
  }, [soundOn, hapticsOn]);

  const goBack = useCallback(() => {
    feedback.tap(soundOn, hapticsOn);
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen({ name: 'MAIN', tab: 'ROAD' });
        return [];
      }
      const next = prev[prev.length - 1];
      setScreen(next);
      return prev.slice(0, -1);
    });
    window.scrollTo(0, 0);
  }, [soundOn, hapticsOn]);

  const signIn = useCallback((displayName: string) => {
    feedback.tap(soundOn, hapticsOn);
    setState((prev) => {
      if (prev.profile) {
        const cleanName = displayName.trim();
        return {
          ...prev,
          signedInUserId: prev.profile.userId,
          profile: {
            ...prev.profile,
            displayName: cleanName ? cleanName.slice(0, 60) : prev.profile.displayName,
            preferredLanguage: prev.profile.preferredLanguage || guestLang,
          },
        };
      }
      const uid = `local_${Date.now().toString(36)}`;
      const { profile: fresh, level1 } = createInitialProfile(uid, displayName || 'Learner');
      fresh.preferredLanguage = guestLang;
      return {
        signedInUserId: uid,
        profile: fresh,
        levels: [level1],
        reviews: [],
        achievements: [],
        prefs: prev.prefs ?? DEFAULT_PREFS,
      };
    });
    setHistory([]);
    setScreen({ name: 'MAIN', tab: 'ROAD' });
  }, [guestLang, soundOn, hapticsOn]);

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string): Promise<AuthActionResult> => {
      try {
        pendingDisplayNameRef.current = displayName.trim().slice(0, 60);
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (pendingDisplayNameRef.current) {
          try {
            await updateProfile(cred.user, { displayName: pendingDisplayNameRef.current });
          } catch {
            // non-fatal
          }
        }
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // non-fatal if email verification can't be sent immediately
        }
        feedback.victory(soundOn, hapticsOn);
        setHistory([]);
        setScreen({ name: 'MAIN', tab: 'ROAD' });
        return { ok: true };
      } catch (err) {
        feedback.wrong(soundOn, hapticsOn);
        const e = err as { code?: string; message?: string };
        return { ok: false, errorCode: e.code, errorMessage: e.message };
      }
    },
    [soundOn, hapticsOn]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        feedback.correct(soundOn, hapticsOn);
        setHistory([]);
        setScreen({ name: 'MAIN', tab: 'ROAD' });
        return { ok: true };
      } catch (err) {
        feedback.wrong(soundOn, hapticsOn);
        const e = err as { code?: string; message?: string };
        return { ok: false, errorCode: e.code, errorMessage: e.message };
      }
    },
    [soundOn, hapticsOn]
  );

  const signInWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    try {
      await signInWithPopup(auth, googleProvider);
      feedback.correct(soundOn, hapticsOn);
      setHistory([]);
      setScreen({ name: 'MAIN', tab: 'ROAD' });
      return { ok: true };
    } catch (err) {
      feedback.wrong(soundOn, hapticsOn);
      const e = err as { code?: string; message?: string };
      return { ok: false, errorCode: e.code, errorMessage: e.message };
    }
  }, [soundOn, hapticsOn]);

  const sendPasswordReset = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      try {
        await sendPasswordResetEmail(auth, email.trim());
        feedback.tap(soundOn, hapticsOn);
        return { ok: true };
      } catch (err) {
        feedback.wrong(soundOn, hapticsOn);
        const e = err as { code?: string; message?: string };
        return { ok: false, errorCode: e.code, errorMessage: e.message };
      }
    },
    [soundOn, hapticsOn]
  );

  const resendVerificationEmail = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth.currentUser) return { ok: false, errorCode: 'auth/no-current-user' };
    try {
      await sendEmailVerification(auth.currentUser);
      feedback.tap(soundOn, hapticsOn);
      return { ok: true };
    } catch (err) {
      feedback.wrong(soundOn, hapticsOn);
      const e = err as { code?: string; message?: string };
      return { ok: false, errorCode: e.code, errorMessage: e.message };
    }
  }, [soundOn, hapticsOn]);

  const signOut = useCallback(() => {
    feedback.tap(soundOn, hapticsOn);
    void firebaseSignOut(auth).catch(() => {
      // ignore sign-out error
    });
    cloudHydratedUidRef.current = null;
    syncTrackerRef.current = createEmptyTracker();
    setCloudSyncStatus('idle');
    setState((prev) => ({ ...prev, signedInUserId: null }));
    setHistory([]);
    setScreen({ name: 'MAIN', tab: 'ROAD' });
  }, [soundOn, hapticsOn]);

  const completeOnboarding = useCallback(
    (displayName: string, ageGroup: AgeGroupKey, dailyGoalXp: number, goToPlacement: boolean) => {
      feedback.correct(soundOn, hapticsOn);
      setState((prev) => {
        if (!prev.profile) return prev;
        return {
          ...prev,
          profile: applyOnboarding(prev.profile, displayName, ageGroup, dailyGoalXp),
        };
      });
      if (goToPlacement) {
        setHistory([{ name: 'MAIN', tab: 'ROAD' }]);
        setScreen({ name: 'PLACEMENT' });
      } else {
        setHistory([]);
        setScreen({ name: 'MAIN', tab: 'ROAD' });
      }
    },
    [soundOn, hapticsOn]
  );

  const setLanguage = useCallback((language: AppLanguageCode) => {
    feedback.tap(soundOn, hapticsOn);
    setGuestLang(language);
    setState((prev) => {
      if (!prev.profile) return prev;
      return { ...prev, profile: applyLanguage(prev.profile, language) };
    });
  }, [soundOn, hapticsOn]);

  const cycleLanguage = useCallback(() => {
    setLanguage(nextLanguage(lang));
  }, [lang, setLanguage]);

  const setDailyGoal = useCallback((xp: number) => {
    feedback.tap(soundOn, hapticsOn);
    setState((prev) => {
      if (!prev.profile) return prev;
      return { ...prev, profile: applyDailyGoal(prev.profile, xp) };
    });
  }, [soundOn, hapticsOn]);

  const toggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, soundEnabled: !prev.prefs.soundEnabled },
    }));
  }, []);

  const toggleHaptics = useCallback(() => {
    setState((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, hapticsEnabled: !prev.prefs.hapticsEnabled },
    }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    feedback.tap(soundOn, hapticsOn);
    setState((prev) => {
      const nextDark = !prev.prefs.darkMode;
      const nextProfile =
        !nextDark && prev.profile?.equippedTheme === 'midnight'
          ? { ...prev.profile, equippedTheme: 'emerald' as AppThemeSkinKey }
          : prev.profile;
      return {
        ...prev,
        profile: nextProfile,
        prefs: { ...prev.prefs, darkMode: nextDark },
      };
    });
  }, [soundOn, hapticsOn]);

  const claimStreakBonus = useCallback(() => {
    setState((prev) => {
      const { state: next, awardedXp } = applyStreakBonus(prev);
      if (awardedXp > 0 && next.profile) {
        feedback.victory(soundOn, hapticsOn);
        setStreakCelebration({ days: next.profile.streakDays, xpAwarded: awardedXp });
      }
      return next;
    });
  }, [soundOn, hapticsOn]);

  const dismissStreakCelebration = useCallback(() => setStreakCelebration(null), []);

  const submitPlacement = useCallback((startingLevel: number, bonusXp: number) => {
    feedback.victory(soundOn, hapticsOn);
    setState((prev) => applyPlacementTest(prev, startingLevel, bonusXp));
  }, [soundOn, hapticsOn]);

  const recordAttempt = useCallback(
    (levelNumber: number, exercise: MathExercise, userAnswer: string, isCorrect: boolean) => {
      setState((prev) => applyExerciseAttempt(prev, levelNumber, exercise, userAnswer, isCorrect));
    },
    []
  );

  const finishLevel = useCallback((level: MathLevel, scorePercent: number, bonusXp: number) => {
    setState((prev) => applyLevelCompletion(prev, level, scorePercent, bonusXp));
  }, []);

  const resolveReview = useCallback((reviewId: string) => {
    feedback.correct(soundOn, hapticsOn);
    const mult = coinsMultiplier(profile);
    setState((prev) => applyResolveReview(prev, reviewId));
    showToast(
      tr(
        lang,
        `أحسنت! +5 XP و +${8 * mult} عملات${mult > 1 ? ' (×2 VIP)' : ''} و +1 قلب`,
        `Bravo ! +5 XP, +${8 * mult} pièces${mult > 1 ? ' (×2 VIP)' : ''}, +1 cœur`,
        `Resolved! +5 XP, +${8 * mult} coins${mult > 1 ? ' (×2 VIP)' : ''}, +1 heart`
      ),
      'success'
    );
  }, [lang, profile, showToast, soundOn, hapticsOn]);

  const claimMission = useCallback((mission: DailyMissionDef) => {
    setState((prev) => {
      const mult = coinsMultiplier(prev.profile);
      const { state: next, claimed } = applyClaimMission(prev, mission);
      if (claimed) {
        feedback.coin(soundOn, hapticsOn);
        showToast(`+${mission.rewardXp} XP  •  +${mission.rewardCoins * mult} 🪙${mult > 1 ? ' (×2 VIP)' : ''}`, 'coin');
      }
      return next;
    });
  }, [showToast, soundOn, hapticsOn]);

  const buyOrEquipItem = useCallback((item: ShopItemDef) => {
    let outcome = { ok: false, message: '' };
    setState((prev) => {
      const res = applyShopItem(prev, item);
      outcome = { ok: res.ok, message: res.message };
      return res.state;
    });
    if (outcome.ok) {
      if (item.category === 'THEME') setPreviewTheme(null);
      feedback.coin(soundOn, hapticsOn);
      const localizedMsg =
        outcome.message === 'Hearts already full!'
          ? tr(lang, 'القلوب ممتلئة بالفعل!', 'Cœurs déjà pleins !', 'Hearts already full!')
          : outcome.message === 'Hearts refilled!'
            ? tr(lang, 'تم ملء القلوب 5/5!', 'Cœurs rechargés 5/5 !', 'Hearts refilled 5/5!')
            : outcome.message === 'Equipped!'
              ? tr(lang, 'تم التفعيل!', 'Équipé !', 'Equipped!')
              : tr(lang, 'تم الشراء والتفعيل!', 'Débloqué et équipé !', 'Unlocked & equipped!');
      showToast(localizedMsg, 'coin');
      return { ok: true, message: localizedMsg };
    }
    feedback.wrong(soundOn, hapticsOn);
    if (outcome.message === 'VIP only') {
      const vipMsg = tr(
        lang,
        'هذا الثيم الأسطوري خاص بـ VIP قريباً!',
        'Ce thème légendaire sera bientôt réservé aux VIP !',
        'This legendary theme is coming soon for VIP!'
      );
      showToast(vipMsg, 'info');
      return { ok: false, message: vipMsg };
    }
    const errMsg = tr(lang, 'عملات غير كافية!', 'Pièces insuffisantes !', 'Not enough coins!');
    showToast(errMsg, 'error');
    return { ok: false, message: errMsg };
  }, [lang, showToast, soundOn, hapticsOn]);

  const equipTitle = useCallback((titleId: string) => {
    let outcome = { ok: false, message: '' };
    setState((prev) => {
      const res = applyEquipTitle(prev, titleId);
      outcome = { ok: res.ok, message: res.message };
      return res.state;
    });
    if (outcome.ok) {
      feedback.tap(soundOn, hapticsOn);
      showToast(outcome.message, 'success');
    } else {
      feedback.wrong(soundOn, hapticsOn);
      showToast(tr(lang, 'اللقب لا يزال مقفلاً', 'Titre encore verrouillé', 'Title is still locked'), 'error');
    }
    return outcome;
  }, [lang, showToast, soundOn, hapticsOn]);

  const equipCharacter = useCallback((characterId: CharacterId) => {
    if (!profile) return;
    const def = characterById(characterId);
    if (!isCharacterOwned(profile, characterId)) {
      feedback.wrong(soundOn, hapticsOn);
      showToast(
        def.vipOnly
          ? tr(
              lang,
              'هذه الشخصية حصرية لـ VIP! ادعُ صديقاً ليدخل رمزك ويصل للمستوى 15.',
              'Personnage exclusif VIP ! Ton ami doit entrer ton code et atteindre le niv. 15.',
              'VIP-exclusive character! Have a friend enter your code and reach Level 15.'
            )
          : tr(
              lang,
              'هذه الشخصية مقفولة! اشترِها من المتجر بـ 150 عملة.',
              'Personnage verrouillé ! Achète-le dans la boutique (150 pièces).',
              'Locked! Unlock this character in the Shop for 150 coins.'
            ),
        'info'
      );
      return;
    }
    feedback.tap(soundOn, hapticsOn);
    setState((prev) => {
      if (!prev.profile) return prev;
      return { ...prev, profile: applyEquipCharacter(prev.profile, characterId) };
    });
    showToast(`${def.emoji} ${characterName(def, lang)}`, 'success');
  }, [lang, profile, showToast, soundOn, hapticsOn]);

  const buyOrEquipCharacter = useCallback((characterId: CharacterId) => {
    let outcome: { ok: boolean; message: 'Equipped!' | 'Unlocked & equipped!' | 'Not enough coins!' | 'VIP only' | 'No profile' } = {
      ok: false,
      message: 'No profile',
    };
    setState((prev) => {
      const res = applyBuyOrEquipCharacter(prev, characterId);
      outcome = { ok: res.ok, message: res.message };
      return res.state;
    });
    const def = characterById(characterId);
    if (outcome.ok) {
      if (outcome.message === 'Unlocked & equipped!') {
        feedback.coin(soundOn, hapticsOn);
        const msg = tr(
          lang,
          `تم فتح وتفعيل ${characterName(def, lang)}!`,
          `${characterName(def, lang)} débloqué et équipé !`,
          `${characterName(def, lang)} unlocked & equipped!`
        );
        showToast(msg, 'coin');
        return { ok: true, message: msg };
      }
      feedback.tap(soundOn, hapticsOn);
      const msg = `${def.emoji} ${characterName(def, lang)}`;
      showToast(msg, 'success');
      return { ok: true, message: msg };
    }
    feedback.wrong(soundOn, hapticsOn);
    if (outcome.message === 'VIP only') {
      const vipMsg = tr(
        lang,
        'هذه الشخصية حصرية لـ VIP! ادعُ صديقاً ليدخل رمزك ويصل للمستوى 15.',
        'Personnage exclusif VIP ! Ton ami doit entrer ton code et atteindre le niv. 15.',
        'VIP-exclusive character! Have a friend enter your code and reach Level 15.'
      );
      showToast(vipMsg, 'info');
      return { ok: false, message: vipMsg };
    }
    const errMsg = tr(lang, 'عملات غير كافية! تحتاج 150 عملة.', 'Pièces insuffisantes ! Il faut 150 pièces.', 'Not enough coins! Need 150 coins.');
    showToast(errMsg, 'error');
    return { ok: false, message: errMsg };
  }, [lang, showToast, soundOn, hapticsOn]);

  const equipAura = useCallback((auraId: AuraId) => {
    if (!profile) return;
    if (auraId === 'none') {
      feedback.tap(soundOn, hapticsOn);
      setState((prev) => applyEquipAura(prev, 'none'));
      showToast(tr(lang, 'تمت إزالة الإطار', 'Cadre retiré', 'Frame removed'), 'info');
      return;
    }
    const def = auraById(auraId);
    if (!def) return;
    if (def.source === 'vip' && !isVip) {
      feedback.wrong(soundOn, hapticsOn);
      showToast(
        tr(
          lang,
          'هذا الإطار خاص بـ VIP! ادعُ صديقاً ليدخل رمزك ويصل للمستوى 15.',
          'Cadre réservé aux VIP ! Ton ami doit entrer ton code et atteindre le niv. 15.',
          'VIP-exclusive frame! Have a friend enter your code and reach Level 15.'
        ),
        'info'
      );
      return;
    }
    if (!isAuraUnlocked(profile, state.levels, auraId)) {
      feedback.wrong(soundOn, hapticsOn);
      showToast(
        def.source === 'shop'
          ? tr(lang, `اشترِ هذا الإطار من المتجر بـ ${def.priceCoins} عملة.`, `Achète ce cadre en boutique (${def.priceCoins} pièces).`, `Unlock this frame in the Shop for ${def.priceCoins} coins.`)
          : tr(lang, 'أكمل الإنجاز المطلوب لفتح هذا الإطار.', 'Atteins le niveau requis pour débloquer ce cadre.', 'Reach the required level to unlock this frame.'),
        'info'
      );
      return;
    }
    feedback.tap(soundOn, hapticsOn);
    setState((prev) => applyEquipAura(prev, auraId));
    showToast(`${def.emoji} ${auraName(def, lang)}`, 'success');
  }, [isVip, lang, profile, showToast, state.levels, soundOn, hapticsOn]);

  const buyOrEquipAura = useCallback((auraId: AuraId) => {
    let outcome: { ok: boolean; message: AuraActionMessage } = { ok: false, message: 'No profile' };
    setState((prev) => {
      const res = applyBuyOrEquipAura(prev, auraId);
      outcome = { ok: res.ok, message: res.message };
      return res.state;
    });
    const def = auraById(auraId);
    if (outcome.ok) {
      if (outcome.message === 'Removed!') {
        feedback.tap(soundOn, hapticsOn);
        const msg = tr(lang, 'تمت إزالة الإطار', 'Cadre retiré', 'Frame removed');
        showToast(msg, 'info');
        return { ok: true, message: msg };
      }
      if (outcome.message === 'Unlocked & equipped!' && def) {
        feedback.coin(soundOn, hapticsOn);
        const msg = tr(
          lang,
          `تم فتح وتفعيل ${auraName(def, lang)}!`,
          `${auraName(def, lang)} débloqué et équipé !`,
          `${auraName(def, lang)} unlocked & equipped!`
        );
        showToast(msg, 'coin');
        return { ok: true, message: msg };
      }
      feedback.tap(soundOn, hapticsOn);
      const msg = def ? `${def.emoji} ${auraName(def, lang)}` : tr(lang, 'تم التفعيل!', 'Équipé !', 'Equipped!');
      showToast(msg, 'success');
      return { ok: true, message: msg };
    }
    feedback.wrong(soundOn, hapticsOn);
    const errMsg =
      outcome.message === 'VIP only'
        ? tr(
            lang,
            'هذا الإطار خاص بـ VIP! ادعُ صديقاً ليدخل رمزك ويصل للمستوى 15.',
            'Cadre réservé aux VIP ! Ton ami doit entrer ton code et atteindre le niv. 15.',
            'VIP-exclusive frame! Have a friend enter your code and reach Level 15.'
          )
        : outcome.message === 'Not enough coins!'
          ? tr(lang, `عملات غير كافية! تحتاج ${def?.priceCoins ?? 0} عملة.`, `Pièces insuffisantes ! Il faut ${def?.priceCoins ?? 0} pièces.`, `Not enough coins! Need ${def?.priceCoins ?? 0} coins.`)
          : tr(lang, 'هذا الإطار لا يزال مقفلاً.', 'Ce cadre est encore verrouillé.', 'This frame is still locked.');
    showToast(errMsg, outcome.message === 'VIP only' ? 'info' : 'error');
    return { ok: false, message: errMsg };
  }, [lang, showToast, soundOn, hapticsOn]);

  const activateVipTrial = useCallback(() => {
    let ok = false;
    setState((prev) => {
      const res = applyActivateVipTrial(prev);
      ok = res.ok;
      return res.state;
    });
    if (ok) {
      setPreviewTheme(null);
      feedback.victory(soundOn, hapticsOn);
      showToast(
        tr(
          lang,
          '👑 تم تفعيل تجربة VIP (3 أيام)! فُتح الثيم والهالة والقلوب ∞ و×2 عملات!',
          '👑 VIP activé (3 jours) ! Thème, aura, cœurs ∞ et ×2 pièces débloqués !',
          '👑 3-Day VIP activated! Theme, aura, ∞ hearts & 2× coins unlocked!'
        ),
        'coin'
      );
      return { ok: true };
    }
    feedback.wrong(soundOn, hapticsOn);
    showToast(
      tr(
        lang,
        'لقد استعملت التجربة المجانية مسبقاً. ادعُ صديقاً ليصل للمستوى 15!',
        'Essai déjà utilisé. Invite un ami jusqu’au niveau 15 !',
        'Trial already used. Invite a friend to reach Level 15!'
      ),
      'info'
    );
    return { ok: false };
  }, [lang, showToast, soundOn, hapticsOn]);

  const redeemInviteCode = useCallback((rawCode: string) => {
    let outcome: { ok: boolean; message: 'REDEEMED' | 'INVALID' | 'SELF_CODE' | 'ALREADY_REDEEMED' | 'NO_PROFILE' } = {
      ok: false,
      message: 'NO_PROFILE',
    };
    setState((prev) => {
      const res = applyRedeemInviteCode(prev, rawCode);
      outcome = { ok: res.ok, message: res.message };
      return res.state;
    });
    if (outcome.ok) {
      try {
        window.localStorage.removeItem(PENDING_REF_KEY);
      } catch {
        // ignore storage errors
      }
      setPendingRefCode('');
      feedback.coin(soundOn, hapticsOn);
      const msg = tr(
        lang,
        'تم تفعيل رمز الدعوة! +25 عملة ترحيبية 🎁',
        'Code d’invitation appliqué ! +25 pièces bonus 🎁',
        'Invite code redeemed! +25 bonus coins 🎁'
      );
      showToast(msg, 'coin');
      return { ok: true, message: msg };
    }
    feedback.wrong(soundOn, hapticsOn);
    const errMsg =
      outcome.message === 'SELF_CODE'
        ? tr(lang, 'لا يمكنك استخدام رمز الدعوة الخاص بك.', 'Tu ne peux pas utiliser ton propre code.', 'You cannot redeem your own invite code.')
        : outcome.message === 'ALREADY_REDEEMED'
          ? tr(lang, 'لقد استخدمت رمز دعوة مسبقاً.', 'Tu as déjà utilisé un code d’invitation.', 'You already redeemed an invite code.')
          : tr(lang, 'رمز دعوة غير صالح (مثال: RTM-ABC123).', 'Code invalide (ex. RTM-ABC123).', 'Invalid invite code (e.g., RTM-ABC123).');
    showToast(errMsg, 'error');
    return { ok: false, message: errMsg };
  }, [lang, showToast, soundOn, hapticsOn]);

  const claimReferralReward = useCallback((friendId: string) => {
    let resInfo = { ok: false, daysAdded: 0, message: 'NOT_ELIGIBLE' as 'CLAIMED' | 'CAP_REACHED' | 'NOT_ELIGIBLE' | 'NO_PROFILE' };
    setState((prev) => {
      const res = applyClaimReferralReward(prev, friendId);
      resInfo = { ok: res.ok, daysAdded: res.daysAdded, message: res.message };
      return res.state;
    });
    if (resInfo.ok) {
      setPreviewTheme(null);
      feedback.victory(soundOn, hapticsOn);
      showToast(
        tr(
          lang,
          `👑 مبروك! تمت إضافة +${resInfo.daysAdded} أيام VIP مجانية!`,
          `👑 Bravo ! +${resInfo.daysAdded} jours VIP gratuits ajoutés !`,
          `👑 Awesome! +${resInfo.daysAdded} free VIP days stacked!`
        ),
        'coin'
      );
      return { ok: true, daysAdded: resInfo.daysAdded };
    }
    feedback.wrong(soundOn, hapticsOn);
    showToast(
      resInfo.message === 'CAP_REACHED'
        ? tr(lang, 'وصلت للحد الأقصى للتكديس (30 يوماً / شهر واحد).', 'Limite atteinte : 30 jours max (1 mois).', 'Reached the 30-day (1 month) stacking limit.')
        : tr(lang, 'المكافأة غير متاحة بعد.', 'Récompense non disponible.', 'Reward not eligible yet.'),
      'info'
    );
    return { ok: false, daysAdded: 0 };
  }, [lang, showToast, soundOn, hapticsOn]);

  const completeBoss = useCallback((boss: BossBattleDef) => {
    let result = { xpGain: 0, coinGain: 0 };
    setState((prev) => {
      const res = applyBossVictory(prev, boss);
      result = { xpGain: res.xpGain, coinGain: res.coinGain };
      return res.state;
    });
    return result;
  }, []);

  const finishSpeedRun = useCallback((score: number, bestStreak: number) => {
    let result = { xpGain: 0, coinGain: 0 };
    setState((prev) => {
      const res = applySpeedRunResult(prev, score, bestStreak);
      result = { xpGain: res.xpGain, coinGain: res.coinGain };
      return res.state;
    });
    return result;
  }, []);

  const refillHeartsWithCoins = useCallback(() => {
    const refillItem = SHOP_ITEMS.find((i) => i.id === 'hearts_refill');
    if (!refillItem) return false;
    const res = buyOrEquipItem(refillItem);
    if (res.ok) setShowHeartsModal(false);
    return res.ok;
  }, [buyOrEquipItem]);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      profile,
      lang,
      isRtl,
      strings,
      themeSkin,
      previewTheme,
      setPreviewTheme,
      effectiveDark,
      isVip,
      pendingRefCode,
      pendingReviewsCount,
      screen,
      activeTab,
      toasts,
      streakCelebration,
      showHeartsModal,
      setShowHeartsModal,
      dismissStreakCelebration,
      showToast,
      navigate,
      selectTab,
      goBack,
      authReady,
      authUser,
      cloudSyncStatus,
      signIn,
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      sendPasswordReset,
      resendVerificationEmail,
      signOut,
      completeOnboarding,
      setLanguage,
      cycleLanguage,
      setDailyGoal,
      toggleSound,
      toggleHaptics,
      toggleDarkMode,
      claimStreakBonus,
      submitPlacement,
      recordAttempt,
      finishLevel,
      resolveReview,
      claimMission,
      buyOrEquipItem,
      equipTitle,
      equipCharacter,
      buyOrEquipCharacter,
      equipAura,
      buyOrEquipAura,
      activateVipTrial,
      redeemInviteCode,
      claimReferralReward,
      completeBoss,
      finishSpeedRun,
      refillHeartsWithCoins,
      playTap,
      playCorrect,
      playWrong,
      playCombo,
      playVictory,
      playDefeat,
    }),
    [
      state,
      profile,
      lang,
      isRtl,
      strings,
      themeSkin,
      previewTheme,
      effectiveDark,
      isVip,
      pendingRefCode,
      pendingReviewsCount,
      screen,
      activeTab,
      toasts,
      streakCelebration,
      showHeartsModal,
      dismissStreakCelebration,
      showToast,
      navigate,
      selectTab,
      goBack,
      authReady,
      authUser,
      cloudSyncStatus,
      signIn,
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      sendPasswordReset,
      resendVerificationEmail,
      signOut,
      completeOnboarding,
      setLanguage,
      cycleLanguage,
      setDailyGoal,
      toggleSound,
      toggleHaptics,
      toggleDarkMode,
      claimStreakBonus,
      submitPlacement,
      recordAttempt,
      finishLevel,
      resolveReview,
      claimMission,
      buyOrEquipItem,
      equipTitle,
      equipCharacter,
      buyOrEquipCharacter,
      equipAura,
      buyOrEquipAura,
      activateVipTrial,
      redeemInviteCode,
      claimReferralReward,
      completeBoss,
      finishSpeedRun,
      refillHeartsWithCoins,
      playTap,
      playCorrect,
      playWrong,
      playCombo,
      playVictory,
      playDefeat,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
