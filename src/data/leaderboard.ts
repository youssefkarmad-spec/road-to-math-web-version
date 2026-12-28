import type { BotPersonality, LeaderboardEntry, RankedEntry, RankingPeriod, UserProfile } from './types';
import { todayIso } from './localization';

export interface BotContenderDef {
  id: string;
  baseName: string;
  equippedHat: string;
  currentLevel: number;
  baseTotalXp: number;
  streakDays: number;
  personality: BotPersonality;
  weeklyTargetXp: number;
  dailyTargetXp: number;
}

export const LEAGUE_DIVISION_SIZE = 20;
export const LEVEL_SCORE_MULTIPLIER = 100_000_000;
export const MAX_XP_FOR_SCORE = 99_999_999;

export const BOT_CANDIDATES: BotContenderDef[] = [
  { id: 'bot_knowledge_king', baseName: 'KnowledgeKing', equippedHat: 'crown', currentLevel: 9, baseTotalXp: 4200, streakDays: 12, personality: 'striker', weeklyTargetXp: 1250, dailyTargetXp: 180 },
  { id: 'bot_smart_fox', baseName: 'SmartFox', equippedHat: 'wizard', currentLevel: 7, baseTotalXp: 3100, streakDays: 8, personality: 'steady', weeklyTargetXp: 980, dailyTargetXp: 140 },
  { id: 'bot_atlas_eagle', baseName: 'AtlasEagle', equippedHat: 'grad', currentLevel: 8, baseTotalXp: 3800, streakDays: 14, personality: 'spurt', weeklyTargetXp: 1120, dailyTargetXp: 160 },
  { id: 'bot_noor_math', baseName: 'Noor M.', equippedHat: 'star', currentLevel: 6, baseTotalXp: 2600, streakDays: 9, personality: 'steady', weeklyTargetXp: 890, dailyTargetXp: 130 },
  { id: 'bot_math_rider', baseName: 'MathRider', equippedHat: 'none', currentLevel: 7, baseTotalXp: 2900, streakDays: 6, personality: 'weekend', weeklyTargetXp: 920, dailyTargetXp: 135 },
  { id: 'bot_algebra_ace', baseName: 'AlgebraAce', equippedHat: 'grad', currentLevel: 8, baseTotalXp: 3500, streakDays: 11, personality: 'striker', weeklyTargetXp: 1050, dailyTargetXp: 150 },
  { id: 'bot_amine_logic', baseName: 'Amine L.', equippedHat: 'crown', currentLevel: 5, baseTotalXp: 2100, streakDays: 5, personality: 'casual', weeklyTargetXp: 680, dailyTargetXp: 100 },
  { id: 'bot_formula_pro', baseName: 'FormulaPro', equippedHat: 'wizard', currentLevel: 6, baseTotalXp: 2450, streakDays: 7, personality: 'spurt', weeklyTargetXp: 840, dailyTargetXp: 120 },
  { id: 'bot_yasmine_learn', baseName: 'Yasmine K.', equippedHat: 'star', currentLevel: 7, baseTotalXp: 2850, streakDays: 10, personality: 'steady', weeklyTargetXp: 910, dailyTargetXp: 130 },
  { id: 'bot_zayd_calc', baseName: 'Zayd C.', equippedHat: 'grad', currentLevel: 6, baseTotalXp: 2300, streakDays: 4, personality: 'weekend', weeklyTargetXp: 760, dailyTargetXp: 110 },
  { id: 'bot_brainy_piko', baseName: 'BrainyPiko', equippedHat: 'wizard', currentLevel: 5, baseTotalXp: 1950, streakDays: 6, personality: 'casual', weeklyTargetXp: 620, dailyTargetXp: 90 },
  { id: 'bot_houda_solver', baseName: 'Houda M.', equippedHat: 'star', currentLevel: 5, baseTotalXp: 1800, streakDays: 5, personality: 'steady', weeklyTargetXp: 710, dailyTargetXp: 100 },
  { id: 'bot_rayan_num', baseName: 'Rayan N.', equippedHat: 'none', currentLevel: 4, baseTotalXp: 1550, streakDays: 3, personality: 'spurt', weeklyTargetXp: 590, dailyTargetXp: 85 },
  { id: 'bot_salma_prime', baseName: 'Salma P.', equippedHat: 'crown', currentLevel: 6, baseTotalXp: 2200, streakDays: 7, personality: 'striker', weeklyTargetXp: 820, dailyTargetXp: 115 },
  { id: 'bot_tariq_geo', baseName: 'Tariq G.', equippedHat: 'grad', currentLevel: 4, baseTotalXp: 1400, streakDays: 4, personality: 'weekend', weeklyTargetXp: 550, dailyTargetXp: 80 },
  { id: 'bot_inas_matrix', baseName: 'Inas M.', equippedHat: 'star', currentLevel: 5, baseTotalXp: 1700, streakDays: 5, personality: 'casual', weeklyTargetXp: 510, dailyTargetXp: 75 },
  { id: 'bot_bilal_frac', baseName: 'Bilal F.', equippedHat: 'none', currentLevel: 3, baseTotalXp: 1100, streakDays: 3, personality: 'steady', weeklyTargetXp: 460, dailyTargetXp: 65 },
  { id: 'bot_nadia_stats', baseName: 'Nadia S.', equippedHat: 'wizard', currentLevel: 4, baseTotalXp: 1350, streakDays: 4, personality: 'spurt', weeklyTargetXp: 490, dailyTargetXp: 70 },
  { id: 'bot_karim_sigma', baseName: 'Karim B.', equippedHat: 'grad', currentLevel: 4, baseTotalXp: 1250, streakDays: 2, personality: 'weekend', weeklyTargetXp: 470, dailyTargetXp: 65 },
  { id: 'bot_leila_vector', baseName: 'Leila V.', equippedHat: 'none', currentLevel: 3, baseTotalXp: 980, streakDays: 2, personality: 'casual', weeklyTargetXp: 410, dailyTargetXp: 60 },
];

export function currentWeekKey(date: Date = new Date()): string {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function isIsoDateInWeek(isoDate: string, targetWeekKey: string): boolean {
  if (isoDate.length !== 10) return false;
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  return currentWeekKey(parsed) === targetWeekKey;
}

export function computeLevelScore(currentLevel: number, totalXp: number): number {
  const safeLevel = Math.max(1, Math.min(15, currentLevel));
  const safeXp = Math.max(0, Math.min(MAX_XP_FOR_SCORE, totalXp));
  return safeLevel * LEVEL_SCORE_MULTIPLIER + safeXp;
}

export function computeWeeklyXp(
  profile: UserProfile,
  xpGain: number,
  weekKey = currentWeekKey(),
  today = todayIso()
): [string, number] {
  const safeGain = Math.max(0, xpGain);
  let base = 0;
  if (profile.weekKey === weekKey) {
    base = Math.max(0, profile.weeklyXp);
  } else if (!profile.weekKey && profile.lastActiveDate === today && isIsoDateInWeek(today, weekKey)) {
    base = Math.max(0, profile.todayXp);
  }
  return [weekKey, Math.min(10_000_000, base + safeGain)];
}

function calculateWeeklyPoints(bot: BotContenderDef, now: Date): number {
  const jsDay = now.getDay();
  const isoDay = jsDay === 0 ? 7 : jsDay;
  const elapsedHours = (isoDay - 1) * 24 + now.getHours() + now.getMinutes() / 60;
  const fraction = Math.max(0.02, Math.min(1, elapsedHours / 168));
  let curve = fraction;
  if (bot.personality === 'striker') curve = Math.pow(fraction, 0.68);
  else if (bot.personality === 'weekend') curve = Math.pow(fraction, 1.85);
  else if (bot.personality === 'spurt') {
    const wave = 0.5 + 0.5 * Math.sin(fraction * Math.PI * 5);
    curve = Math.max(0.02, Math.min(1, fraction * 0.75 + wave * 0.25 * fraction));
  } else if (bot.personality === 'casual') curve = Math.pow(fraction, 1.15) * 0.85;
  return Math.max(15, Math.min(bot.weeklyTargetXp, Math.round(bot.weeklyTargetXp * curve)));
}

function calculateDailyPoints(bot: BotContenderDef, now: Date): number {
  const dayFraction = Math.max(0.04, Math.min(1, (now.getHours() + now.getMinutes() / 60) / 24));
  let curve = dayFraction;
  if (bot.personality === 'striker') curve = Math.pow(dayFraction, 0.75);
  else if (bot.personality === 'weekend') curve = Math.pow(dayFraction, 1.4);
  else if (bot.personality === 'spurt') curve = Math.pow(dayFraction, 0.85);
  else if (bot.personality === 'casual') curve = Math.pow(dayFraction, 1.1) * 0.8;
  return Math.max(10, Math.min(bot.dailyTargetXp, Math.round(bot.dailyTargetXp * curve)));
}

export function buildLeaderboardRanked(
  profile: UserProfile,
  period: RankingPeriod,
  now = new Date()
): RankedEntry[] {
  const today = todayIso();
  const wk = currentWeekKey(now);
  const myPoints =
    period === 'daily'
      ? profile.lastActiveDate === today
        ? profile.todayXp
        : 0
      : period === 'weekly'
        ? profile.weekKey === wk
          ? profile.weeklyXp
          : profile.lastActiveDate === today
            ? profile.todayXp
            : 0
        : profile.totalXp;

  const myEntry: LeaderboardEntry = {
    id: profile.userId,
    userId: profile.userId,
    displayName: profile.displayName,
    equippedHat: profile.equippedHat,
    currentLevel: profile.currentLevel,
    totalXp: profile.totalXp,
    points: myPoints,
    levelScore: computeLevelScore(profile.currentLevel, profile.totalXp),
    streakDays: profile.streakDays,
    isBot: false,
    botArchetype: '',
  };

  const botEntries: LeaderboardEntry[] = BOT_CANDIDATES.filter(
    (b) => b.baseName.toLowerCase() !== profile.displayName.toLowerCase()
  )
    .slice(0, LEAGUE_DIVISION_SIZE - 1)
    .map((bot) => {
      const pts =
        period === 'daily'
          ? calculateDailyPoints(bot, now)
          : period === 'weekly'
            ? calculateWeeklyPoints(bot, now)
            : bot.baseTotalXp;
      const computedXp = bot.baseTotalXp + pts;
      return {
        id: bot.id,
        userId: bot.id,
        displayName: bot.baseName,
        equippedHat: bot.equippedHat,
        currentLevel: bot.currentLevel,
        totalXp: computedXp,
        points: pts,
        levelScore: computeLevelScore(bot.currentLevel, computedXp),
        streakDays: bot.streakDays,
        isBot: true,
        botArchetype: bot.personality,
      };
    });

  const all = [myEntry, ...botEntries];
  all.sort((a, b) => {
    if (period === 'level') {
      return (
        b.currentLevel - a.currentLevel ||
        b.totalXp - a.totalXp ||
        b.streakDays - a.streakDays ||
        a.displayName.localeCompare(b.displayName)
      );
    }
    return (
      b.points - a.points ||
      b.currentLevel - a.currentLevel ||
      b.totalXp - a.totalXp ||
      a.displayName.localeCompare(b.displayName)
    );
  });

  return all.map((entry, idx) => ({
    rank: idx + 1,
    entry,
    isCurrentUser: entry.userId === profile.userId,
  }));
}
