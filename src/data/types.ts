export type AppLanguageCode = 'ar' | 'fr' | 'en';

export type AppThemeSkinKey =
  | 'emerald'
  | 'ocean'
  | 'sunset'
  | 'galaxy'
  | 'pink'
  | 'midnight'
  | 'desert_gold'
  | 'vip_imperial';

export type AgeGroupKey = 'child' | 'teen' | 'university' | 'adult' | 'beginner';

export type LearningStageKey = 'LEARN' | 'UNDERSTAND' | 'PRACTICE' | 'CHALLENGE' | 'MASTERY';

export type ExerciseTypeKey =
  | 'MULTIPLE_CHOICE'
  | 'NUMERIC_INPUT'
  | 'TRUE_FALSE'
  | 'FILL_BLANK'
  | 'MATCH_PAIRS'
  | 'ARRANGE_STEPS'
  | 'FIND_MISTAKE';

export type PikoMood =
  | 'HAPPY'
  | 'THINKING'
  | 'CELEBRATING'
  | 'SURPRISED'
  | 'ENCOURAGING'
  | 'EXCITED';

export type ShopItemCategory = 'HAT' | 'THEME' | 'POWERUP';

export type CharacterId =
  | 'piko_cat'
  | 'raven'
  | 'pink_rabbit'
  | 'atlas_lion'
  | 'astro_girl'
  | 'sage_fox'
  | 'prof_owl'
  | 'dino_kid'
  | 'dragon_vip'
  | 'phoenix_vip';

export type AuraId =
  | 'none'
  | 'aura_mint'
  | 'aura_sky'
  | 'aura_peach'
  | 'aura_bronze'
  | 'aura_silver'
  | 'aura_electric'
  | 'aura_emerald_fire'
  | 'aura_galaxy'
  | 'aura_legend_nova'
  | 'aura_vip_royal';

export type AuraSource = 'shop' | 'achievement' | 'vip';

export type RankingPeriod = 'daily' | 'weekly' | 'level';

export type BotPersonality = 'striker' | 'steady' | 'spurt' | 'weekend' | 'casual';

export type TitleRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type HeroRankKey =
  | 'rookie'
  | 'apprentice'
  | 'scholar'
  | 'champion'
  | 'master'
  | 'grandmaster';

export interface ReferralFriend {
  id: string;
  name: string;
  code: string;
  joinedAt: number;
  reachedLevel: number;
  rewardClaimed: boolean;
}

export interface UserProfile {
  id: string;
  userId: string;
  displayName: string;
  ageGroup: AgeGroupKey;
  onboardingCompleted: boolean;
  placementCompleted: boolean;
  startingLevel: number;
  currentLevel: number;
  totalXp: number;
  dailyGoalXp: number;
  todayXp: number;
  streakDays: number;
  bestStreakDays: number;
  lastActiveDate: string;
  hearts: number;
  maxHearts: number;
  totalCorrect: number;
  totalAttempted: number;
  preferredLanguage: AppLanguageCode;
  lastStreakBonusDate: string;
  streakBonusXpTotal: number;
  coins: number;
  equippedHat: string;
  equippedCharacter?: CharacterId;
  equippedAura?: AuraId;
  equippedTheme: AppThemeSkinKey;
  equippedTitle: string;
  ownedItemsCsv: string;
  activeDaysCsv: string;
  bossesDefeatedCsv: string;
  speedRunBestScore: number;
  speedRunBestStreak: number;
  missionsDate: string;
  missionsLessonsDone: number;
  missionsQuestionsSolved: number;
  missionsReviewsDone: number;
  missionsClaimedCsv: string;
  weekKey: string;
  weeklyXp: number;
  vipExpiresAt?: number;
  vipTrialUsed?: boolean;
  vipFreeDaysStacked?: number;
  streakFreezes?: number;
  inviteCode?: string;
  referredByCode?: string;
  referrals?: ReferralFriend[];
}

export interface LevelProgress {
  id: string;
  levelNumber: number;
  worldNumber: number;
  unlocked: boolean;
  completed: boolean;
  mastered: boolean;
  bestScore: number;
  attempts: number;
  stars: number;
  xpEarned: number;
  currentStage: number;
}

export interface ReviewItem {
  id: string;
  levelNumber: number;
  questionId: string;
  promptDarija: string;
  expression: string;
  termFr: string;
  userAnswer: string;
  correctAnswer: string;
  explanationDarija: string;
  mistakeCount: number;
  resolved: boolean;
}

export interface UserAchievement {
  id: string;
  code: string;
  title: string;
  xpBonus: number;
}

export interface LessonExample {
  titleDarija: string;
  expression: string;
  steps: string[];
  result: string;
}

export interface MathExercise {
  id: string;
  stage: LearningStageKey;
  type: ExerciseTypeKey;
  promptDarija: string;
  expression: string;
  termFr: string;
  options?: string[];
  correctAnswer: string;
  acceptedAlternatives?: string[];
  explanationDarija: string;
  xpReward: number;
  pairs?: Array<[string, string]>;
  orderedSteps?: string[];
}

export interface MathLevel {
  number: number;
  worldNumber: number;
  titleDarija: string;
  termFr: string;
  symbol: string;
  introDarija: string;
  keyRuleTitle: string;
  keyRuleFormula: string;
  tipDarija: string;
  examples: LessonExample[];
  exercises: MathExercise[];
  xpBonus: number;
}

export interface MathWorld {
  number: number;
  titleDarija: string;
  titleFr: string;
  subtitle: string;
  levelNumbers: number[];
  isAvailableInMvp: boolean;
}

export interface PlacementQuestion {
  id: string;
  targetLevel: number;
  termFr: string;
  promptDarija: string;
  expression: string;
  options: string[];
  correctAnswer: string;
  explanationDarija: string;
}

export interface AchievementDef {
  code: string;
  title: string;
  subtitleDarija: string;
  xpBonus: number;
}

export interface ShopItemDef {
  id: string;
  category: ShopItemCategory;
  titleDarija: string;
  titleAr: string;
  subtitleDarija: string;
  subtitleAr: string;
  priceCoins: number;
  badgeEmoji: string;
}

export interface DailyMissionDef {
  id: string;
  titleDarija: string;
  titleAr: string;
  target: number;
  rewardXp: number;
  rewardCoins: number;
}

export interface BossBattleDef {
  worldNumber: number;
  nameDarija: string;
  nameAr: string;
  realmEn: string;
  realmAr: string;
  rewardXp: number;
  rewardCoins: number;
  questions: PlacementQuestion[];
}

export interface SpeedRunQuestion {
  expression: string;
  options: string[];
  correctAnswer: string;
  difficultyLabel: string;
}

export interface TutorMessage {
  id: string;
  fromUser: boolean;
  text: string;
  isError?: boolean;
}

export interface LocalizedExerciseText {
  prompt: string;
  explanation: string;
  optionLabels?: Record<string, string>;
  pairLabels?: Record<string, string>;
  stepLabels?: Record<string, string>;
}

export interface LocalizedExampleText {
  title: string;
  steps: string[];
  result: string;
}

export interface LocalizedQuestionText {
  prompt: string;
  explanation: string;
  optionLabels?: Record<string, string>;
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  displayName: string;
  equippedHat: string;
  currentLevel: number;
  totalXp: number;
  points: number;
  levelScore: number;
  streakDays: number;
  isBot: boolean;
  botArchetype: string;
}

export interface RankedEntry {
  rank: number;
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
}

export interface AppPreferences {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  darkMode: boolean;
}

export interface PersistedAppState {
  signedInUserId: string | null;
  profile: UserProfile | null;
  levels: LevelProgress[];
  reviews: ReviewItem[];
  achievements: UserAchievement[];
  prefs: AppPreferences;
}

export function normalizeMathInput(raw: string): string {
  const value = raw
    .trim()
    .replace(/,/g, '.')
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .toLowerCase();
  if (/^-?\d+\.0+$/.test(value)) {
    return value.slice(0, value.indexOf('.'));
  }
  return value;
}

export function isExerciseAnswerCorrect(
  exercise: Pick<MathExercise, 'correctAnswer' | 'acceptedAlternatives'>,
  input: string
): boolean {
  const normalized = normalizeMathInput(input);
  if (!normalized) return false;
  const targets = [exercise.correctAnswer, ...(exercise.acceptedAlternatives ?? [])].map(
    normalizeMathInput
  );
  return targets.includes(normalized);
}
