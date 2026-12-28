import type {
  AppLanguageCode,
  HeroRankKey,
  LevelProgress,
  TitleRarity,
  UserAchievement,
  UserProfile,
} from './types';
import { SHOP_ITEMS, parseCsvSet } from './gameCatalog';
import { shopItemTitle } from './localizedContent';
import { tr } from './localization';

export const DEFAULT_TITLE_ID = 'beginner';

export interface HeroRankTier {
  key: HeroRankKey;
  emoji: string;
  minPower: number;
  nextTierPower: number | null;
  labelAr: string;
  labelFr: string;
  labelEn: string;
}

export const HERO_RANK_TIERS: HeroRankTier[] = [
  { key: 'rookie', emoji: '🌱', minPower: 0, nextTierPower: 150, labelAr: 'مبتدئ', labelFr: 'Recrue', labelEn: 'Rookie' },
  { key: 'apprentice', emoji: '📘', minPower: 150, nextTierPower: 400, labelAr: 'متدرّب', labelFr: 'Apprenti', labelEn: 'Apprentice' },
  { key: 'scholar', emoji: '🎓', minPower: 400, nextTierPower: 800, labelAr: 'باحث', labelFr: 'Érudit', labelEn: 'Scholar' },
  { key: 'champion', emoji: '⚔️', minPower: 800, nextTierPower: 1400, labelAr: 'بطل', labelFr: 'Champion', labelEn: 'Champion' },
  { key: 'master', emoji: '👑', minPower: 1400, nextTierPower: 2200, labelAr: 'محترف', labelFr: 'Maître', labelEn: 'Master' },
  { key: 'grandmaster', emoji: '🌟', minPower: 2200, nextTierPower: null, labelAr: 'أسطورة', labelFr: 'Légende', labelEn: 'Grandmaster' },
];

export interface PowerBreakdown {
  xpPower: number;
  masteryPower: number;
  streakPower: number;
  bossPower: number;
  speedPower: number;
  accuracyPower: number;
  achievementPower: number;
  total: number;
}

export interface CharacterStats {
  mathPower: number;
  breakdown: PowerBreakdown;
  rankTier: HeroRankTier;
  progressToNextTier: number;
  pointsToNextTier: number;
  healthCurrent: number;
  healthMax: number;
  healthPercent: number;
  calculationStat: number;
  precisionStat: number;
  speedStat: number;
  willpowerStat: number;
  currentLevel: number;
  totalXp: number;
  bestStreakDays: number;
  speedRunBestScore: number;
  accuracyPercent: number;
  totalAttempted: number;
  completedLevels: number;
  masteredLevels: number;
  totalStars: number;
  bossesDefeatedCount: number;
  achievementsCount: number;
  world1CompletedCount: number;
  world2CompletedCount: number;
  world3CompletedCount: number;
  world1Done: boolean;
  world2Done: boolean;
  world3Done: boolean;
}

export interface HeroTitleDef {
  id: string;
  emoji: string;
  rarity: TitleRarity;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  unlockHintAr: string;
  unlockHintFr: string;
  unlockHintEn: string;
  progress: (s: CharacterStats) => number;
  unlockRule: (s: CharacterStats) => boolean;
}

export const HERO_TITLES: HeroTitleDef[] = [
  {
    id: 'beginner',
    emoji: '🧭',
    rarity: 'common',
    titleAr: 'مستكشف الرياضيات',
    titleFr: 'Explorateur Math',
    titleEn: 'Math Explorer',
    unlockHintAr: 'متاح منذ البداية',
    unlockHintFr: 'Disponible dès le départ',
    unlockHintEn: 'Unlocked by default',
    progress: () => 1,
    unlockRule: () => true,
  },
  {
    id: 'rising_star',
    emoji: '⭐',
    rarity: 'common',
    titleAr: 'نجم صاعد',
    titleFr: 'Étoile montante',
    titleEn: 'Rising Star',
    unlockHintAr: 'صل إلى المستوى 3 أو اجمع 100 XP',
    unlockHintFr: 'Atteins le niveau 3 ou 100 XP',
    unlockHintEn: 'Reach Level 3 or earn 100 XP',
    progress: (s) => Math.max(s.currentLevel / 3, s.totalXp / 100),
    unlockRule: (s) => s.currentLevel >= 3 || s.totalXp >= 100,
  },
  {
    id: 'flame_keeper',
    emoji: '🔥',
    rarity: 'rare',
    titleAr: 'حارس الشعلة',
    titleFr: 'Gardien de flamme',
    titleEn: 'Flame Keeper',
    unlockHintAr: 'حافظ على سلسلة 3 أيام متتالية',
    unlockHintFr: 'Garde une série de 3 jours',
    unlockHintEn: 'Reach a 3-day learning streak',
    progress: (s) => s.bestStreakDays / 3,
    unlockRule: (s) => s.bestStreakDays >= 3,
  },
  {
    id: 'arithmetic_knight',
    emoji: '🛡️',
    rarity: 'rare',
    titleAr: 'فارس الحساب',
    titleFr: 'Chevalier du calcul',
    titleEn: 'Arithmetic Knight',
    unlockHintAr: 'أكمل العالم الأول (المستويات 1–5)',
    unlockHintFr: 'Termine le Monde 1 (niveaux 1–5)',
    unlockHintEn: 'Complete World 1 (Levels 1–5)',
    progress: (s) => s.world1CompletedCount / 5,
    unlockRule: (s) => s.world1Done,
  },
  {
    id: 'decimal_captain',
    emoji: '⚓',
    rarity: 'rare',
    titleAr: 'قبطان الفاصلة',
    titleFr: 'Capitaine des décimaux',
    titleEn: 'Decimal Captain',
    unlockHintAr: 'أكمل العالم الثاني (المستويات 6–10)',
    unlockHintFr: 'Termine le Monde 2 (niveaux 6–10)',
    unlockHintEn: 'Complete World 2 (Levels 6–10)',
    progress: (s) => s.world2CompletedCount / 5,
    unlockRule: (s) => s.world2Done,
  },
  {
    id: 'fraction_monarch',
    emoji: '👑',
    rarity: 'epic',
    titleAr: 'ملك الكسور',
    titleFr: 'Monarque des fractions',
    titleEn: 'Fraction Monarch',
    unlockHintAr: 'أكمل العالم الثالث (المستويات 11–15)',
    unlockHintFr: 'Termine le Monde 3 (niveaux 11–15)',
    unlockHintEn: 'Complete World 3 (Levels 11–15)',
    progress: (s) => s.world3CompletedCount / 5,
    unlockRule: (s) => s.world3Done,
  },
  {
    id: 'boss_slayer',
    emoji: '⚔️',
    rarity: 'epic',
    titleAr: 'قاهر الزعماء',
    titleFr: 'Chasseur de boss',
    titleEn: 'Boss Slayer',
    unlockHintAr: 'اهزم زعيماً واحداً على الأقل',
    unlockHintFr: 'Bats au moins un boss',
    unlockHintEn: 'Defeat at least 1 boss',
    progress: (s) => s.bossesDefeatedCount / 1,
    unlockRule: (s) => s.bossesDefeatedCount >= 1,
  },
  {
    id: 'lightning_mind',
    emoji: '⚡',
    rarity: 'epic',
    titleAr: 'عقل البرق',
    titleFr: 'Esprit éclair',
    titleEn: 'Lightning Mind',
    unlockHintAr: 'حقق 8 نقاط أو أكثر في سباق السرعة',
    unlockHintFr: 'Obtiens 8 points ou plus en Chrono',
    unlockHintEn: 'Score 8+ in Speed Run',
    progress: (s) => s.speedRunBestScore / 8,
    unlockRule: (s) => s.speedRunBestScore >= 8,
  },
  {
    id: 'precision_scholar',
    emoji: '🎯',
    rarity: 'epic',
    titleAr: 'عالم الدقة',
    titleFr: 'Érudit précis',
    titleEn: 'Precision Scholar',
    unlockHintAr: 'حقق دقة 85% على الأقل بعد 20 محاولة',
    unlockHintFr: 'Atteins 85% de précision (20 essais)',
    unlockHintEn: 'Reach 85%+ accuracy over 20 attempts',
    progress: (s) => {
      const attemptRatio = Math.min(1, s.totalAttempted / 20);
      const accRatio = Math.min(1, s.accuracyPercent / 85);
      return attemptRatio * 0.5 + accRatio * 0.5;
    },
    unlockRule: (s) => s.totalAttempted >= 20 && s.accuracyPercent >= 85,
  },
  {
    id: 'grand_master',
    emoji: '🌟',
    rarity: 'legendary',
    titleAr: 'أستاذ الرياضيات',
    titleFr: 'Grand Maître Math',
    titleEn: 'Math Grandmaster',
    unlockHintAr: 'ابلغ 10000 قوة رياضيات أو اهزم الزعماء الثلاثة',
    unlockHintFr: 'Atteins 10000 de puissance ou bats les 3 boss',
    unlockHintEn: 'Reach 10000 Math Power or defeat all 3 bosses',
    progress: (s) => Math.max(s.mathPower / 10000, s.bossesDefeatedCount / 3),
    unlockRule: (s) => s.mathPower >= 10000 || s.bossesDefeatedCount >= 3,
  },
];

export function rankForPower(mathPower: number): HeroRankTier {
  let result = HERO_RANK_TIERS[0];
  for (const tier of HERO_RANK_TIERS) {
    if (mathPower >= tier.minPower) result = tier;
  }
  return result;
}

export function titleById(id: string | undefined): HeroTitleDef {
  return HERO_TITLES.find((t) => t.id === id) ?? HERO_TITLES[0];
}

export function titleLabel(def: HeroTitleDef, lang: AppLanguageCode): string {
  return tr(lang, def.titleAr, def.titleFr, def.titleEn);
}

export function titleHint(def: HeroTitleDef, lang: AppLanguageCode): string {
  return tr(lang, def.unlockHintAr, def.unlockHintFr, def.unlockHintEn);
}

export function rarityLabel(rarity: TitleRarity, lang: AppLanguageCode): string {
  switch (rarity) {
    case 'common': return tr(lang, 'شائع', 'Commun', 'Common');
    case 'rare': return tr(lang, 'نادر', 'Rare', 'Rare');
    case 'epic': return tr(lang, 'ملحمي', 'Épique', 'Epic');
    case 'legendary': return tr(lang, 'أسطوري', 'Légendaire', 'Legendary');
  }
}

export function rankLabel(tier: HeroRankTier, lang: AppLanguageCode): string {
  return tr(lang, tier.labelAr, tier.labelFr, tier.labelEn);
}

export function hatEmoji(hatId: string): string {
  switch (hatId) {
    case 'crown': return '👑';
    case 'grad': return '🎓';
    case 'wizard': return '🎩';
    case 'star': return '⭐';
    default: return '';
  }
}

export function hatLabel(hatId: string, lang: AppLanguageCode): string {
  const item = SHOP_ITEMS.find((i) => i.id === hatId);
  if (item) return shopItemTitle(item, lang);
  return tr(lang, 'بدون قبعة', 'Sans chapeau', 'No Hat');
}

export function themeLabel(themeId: string, lang: AppLanguageCode): string {
  const item = SHOP_ITEMS.find((i) => i.id === themeId);
  if (item) return shopItemTitle(item, lang);
  return tr(lang, 'زمرد المغرب', 'Émeraude du Maroc', 'Morocco Emerald');
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function computeCharacterStats(
  profile: UserProfile,
  levels: LevelProgress[],
  achievements: UserAchievement[]
): CharacterStats {
  const completedNums = new Set(levels.filter((l) => l.completed).map((l) => l.levelNumber));
  const completedLevels = completedNums.size;
  const masteredLevels = levels.filter((l) => l.mastered).length;
  const totalStars = levels.reduce((acc, l) => acc + clamp(l.stars, 0, 3), 0);
  const bossesDefeatedCount = parseCsvSet(profile.bossesDefeatedCsv).size;
  const accuracyPercent =
    profile.totalAttempted > 0
      ? clamp(Math.floor((profile.totalCorrect * 100) / profile.totalAttempted), 0, 100)
      : 0;
  const bestStreak = Math.max(profile.bestStreakDays, profile.streakDays);
  const speedBest = Math.max(0, profile.speedRunBestScore);
  const healthMax = Math.max(5, profile.maxHearts);
  const healthCurrent = clamp(profile.hearts, 0, healthMax);
  const healthPercent = clamp(Math.floor((healthCurrent * 100) / healthMax), 0, 100);

  const xpPower = Math.min(5000, Math.floor(profile.totalXp / 2));
  const masteryPower = completedLevels * 45 + masteredLevels * 25 + totalStars * 15;
  const streakPower = Math.min(1500, bestStreak * 20 + profile.streakDays * 10);
  const bossPower = bossesDefeatedCount * 110;
  const speedPower = Math.min(600, speedBest * 12);
  const accuracyPower = profile.totalAttempted >= 5 ? accuracyPercent * 2 : 0;
  const achievementPower = achievements.length * 30;
  const total = xpPower + masteryPower + streakPower + bossPower + speedPower + accuracyPower + achievementPower;

  const rankTier = rankForPower(total);
  const nextPower = rankTier.nextTierPower;
  const progressToNextTier =
    nextPower === null
      ? 1
      : clamp((total - rankTier.minPower) / Math.max(1, nextPower - rankTier.minPower), 0, 1);
  const pointsToNextTier = nextPower === null ? 0 : Math.max(0, nextPower - total);

  const calculationStat = clamp(
    completedLevels * 4 + Math.floor((totalStars * 2) / 3) + Math.floor((Math.min(100, profile.totalCorrect) * 10) / 100),
    0,
    100
  );
  const precisionStat = accuracyPercent;
  const speedStat = clamp(Math.floor((speedBest * 100) / 18), 0, 100);
  const willpowerStat = clamp(Math.min(14, bestStreak) * 5 + Math.min(3, bossesDefeatedCount) * 10, 0, 100);

  const world1CompletedCount = [1, 2, 3, 4, 5].filter((n) => completedNums.has(n)).length;
  const world2CompletedCount = [6, 7, 8, 9, 10].filter((n) => completedNums.has(n)).length;
  const world3CompletedCount = [11, 12, 13, 14, 15].filter((n) => completedNums.has(n)).length;

  return {
    mathPower: total,
    breakdown: {
      xpPower,
      masteryPower,
      streakPower,
      bossPower,
      speedPower,
      accuracyPower,
      achievementPower,
      total,
    },
    rankTier,
    progressToNextTier,
    pointsToNextTier,
    healthCurrent,
    healthMax,
    healthPercent,
    calculationStat,
    precisionStat,
    speedStat,
    willpowerStat,
    currentLevel: clamp(profile.currentLevel, 1, 15),
    totalXp: Math.max(0, profile.totalXp),
    bestStreakDays: Math.max(0, bestStreak),
    speedRunBestScore: speedBest,
    accuracyPercent,
    totalAttempted: Math.max(0, profile.totalAttempted),
    completedLevels,
    masteredLevels,
    totalStars,
    bossesDefeatedCount,
    achievementsCount: achievements.length,
    world1CompletedCount,
    world2CompletedCount,
    world3CompletedCount,
    world1Done: world1CompletedCount === 5,
    world2Done: world2CompletedCount === 5,
    world3Done: world3CompletedCount === 5,
  };
}
