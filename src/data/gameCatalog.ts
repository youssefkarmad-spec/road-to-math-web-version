import type {
  AppThemeSkinKey,
  BossBattleDef,
  DailyMissionDef,
  ShopItemDef,
  SpeedRunQuestion,
  UserProfile,
} from './types';

export const SHOP_ITEMS: ShopItemDef[] = [
  { id: 'crown', category: 'HAT', titleDarija: 'Taj D-Dahab', titleAr: 'تاج الذهب', subtitleDarija: 'Gold crown for PIKO', subtitleAr: 'تاج ذهبي لبيكو', priceCoins: 60, badgeEmoji: '👑' },
  { id: 'grad', category: 'HAT', titleDarija: 'Qabba3at T-Takharroj', titleAr: 'قبعة التخرج', subtitleDarija: 'Math scholar cap', subtitleAr: 'قبعة باحث الرياضيات', priceCoins: 45, badgeEmoji: '🎓' },
  { id: 'wizard', category: 'HAT', titleDarija: 'Qabba3at S-Sahir', titleAr: 'قبعة الساحر', subtitleDarija: 'Algebra wizard hat', subtitleAr: 'قبعة ساحر الجبر', priceCoins: 80, badgeEmoji: '🎩' },
  { id: 'star', category: 'HAT', titleDarija: 'Najmat L-Batal', titleAr: 'نجمة البطل', subtitleDarija: 'Glowing hero star', subtitleAr: 'نجمة البطل المضيئة', priceCoins: 35, badgeEmoji: '⭐' },
  { id: 'emerald', category: 'THEME', titleDarija: 'Zomorrod Maroc', titleAr: 'زمرد المغرب', subtitleDarija: 'Classic green road', subtitleAr: 'اللون الأخضر الكلاسيكي', priceCoins: 0, badgeEmoji: '🌿' },
  { id: 'pink', category: 'THEME', titleDarija: 'Ward Sakura', titleAr: 'الوردي المشرق', subtitleDarija: 'Sweet rose pink theme', subtitleAr: 'ثيم وردي لطيف ومشرق', priceCoins: 0, badgeEmoji: '🌸' },
  { id: 'midnight', category: 'THEME', titleDarija: 'Layl Hadi', titleAr: 'الوضع الليلي', subtitleDarija: 'Sleek dark midnight mode', subtitleAr: 'وضع ليلي داكن ومريح للعين', priceCoins: 0, badgeEmoji: '🌙' },
  { id: 'desert_gold', category: 'THEME', titleDarija: 'Dhahab Sahra', titleAr: 'ذهب الصحراء', subtitleDarija: 'Warm Moroccan Sahara gold', subtitleAr: 'ثيم ذهبي من وحي الصحراء', priceCoins: 0, badgeEmoji: '🏜️' },
  { id: 'ocean', category: 'THEME', titleDarija: 'Bahr Atlas', titleAr: 'بحر الأطلس', subtitleDarija: 'Crisp ocean blue', subtitleAr: 'أزرق المحيط الهادئ', priceCoins: 50, badgeEmoji: '🌊' },
  { id: 'sunset', category: 'THEME', titleDarija: 'Ghouroub Marrakech', titleAr: 'غروب مراكش', subtitleDarija: 'Warm coral sunset', subtitleAr: 'غروب مرجاني دافئ', priceCoins: 50, badgeEmoji: '🌅' },
  { id: 'galaxy', category: 'THEME', titleDarija: 'Majarra (Galaxy)', titleAr: 'مجرة الرياضيات', subtitleDarija: 'Violet cosmos theme', subtitleAr: 'ثيم المجرة البنفسجي', priceCoins: 90, badgeEmoji: '🌌' },
  { id: 'vip_imperial', category: 'THEME', titleDarija: 'Imperial Crown VIP', titleAr: 'الإمبراطور الملكي VIP', subtitleDarija: 'Legendary gold & amethyst theme (VIP)', subtitleAr: 'ثيم أسطوري بالذهب والياقوت الأرجواني — حصري لأعضاء VIP', priceCoins: 0, badgeEmoji: '👑' },
  { id: 'hearts_refill', category: 'POWERUP', titleDarija: '3ammer 5 Qoloub', titleAr: 'ملء 5 قلوب', subtitleDarija: 'Instant full hearts!', subtitleAr: 'إعادة ملء القلوب فوراً', priceCoins: 20, badgeEmoji: '❤️' },
];

export const DAILY_MISSIONS: DailyMissionDef[] = [
  { id: 'lessons_2', titleDarija: 'Kmmel 2 dorous l-youm', titleAr: 'أكمل درسين اليوم', target: 2, rewardXp: 35, rewardCoins: 30 },
  { id: 'questions_10', titleDarija: 'Jaweb 3la 10 as2ila', titleAr: 'أجب عن 10 أسئلة', target: 10, rewardXp: 25, rewardCoins: 20 },
  { id: 'reviews_2', titleDarija: 'Salla7 2 akhta2 f Review', titleAr: 'صحح خطأين في المراجعة', target: 2, rewardXp: 20, rewardCoins: 15 },
];

export const BOSSES: BossBattleDef[] = [
  {
    worldNumber: 1,
    nameDarija: 'Tinnin L-Jam3 (Sum Dragon)',
    nameAr: 'تنين الجمع',
    realmEn: 'Addition Kingdom',
    realmAr: 'مملكة الجمع',
    rewardXp: 80,
    rewardCoins: 45,
    questions: [
      { id: 'b1_1', targetLevel: 1, termFr: 'Addition', promptDarija: 'Ch7al kat-sawi 47 + 36 ?', expression: '47 + 36 = ?', options: ['73', '83', '81', '93'], correctAnswer: '83', explanationDarija: '40 + 30 = 70, 7 + 6 = 13 → 83.' },
      { id: 'b1_2', targetLevel: 2, termFr: 'Soustraction', promptDarija: '100 − 43 = ?', expression: '100 − 43', options: ['57', '67', '53', '63'], correctAnswer: '57', explanationDarija: '43 + 7 = 50, + 50 = 100 → 57.' },
      { id: 'b1_3', targetLevel: 3, termFr: 'Multiplication', promptDarija: '9 × 8 = ?', expression: '9 × 8', options: ['63', '72', '81', '64'], correctAnswer: '72', explanationDarija: '9 × 8 = 72.' },
      { id: 'b1_4', targetLevel: 4, termFr: 'Division', promptDarija: '84 ÷ 7 = ?', expression: '84 ÷ 7', options: ['11', '12', '13', '14'], correctAnswer: '12', explanationDarija: '7 × 12 = 84.' },
      { id: 'b1_5', targetLevel: 5, termFr: 'Priorité', promptDarija: '5 + 4 × 6 = ?', expression: '5 + 4 × 6', options: ['54', '29', '34', '24'], correctAnswer: '29', explanationDarija: '4 × 6 = 24, ba3d + 5 = 29.' },
    ],
  },
  {
    worldNumber: 2,
    nameDarija: 'Akhtabout L-Fasila',
    nameAr: 'أخطبوط الفاصلة',
    realmEn: 'Decimal Harbor',
    realmAr: 'ميناء الأعداد العشرية',
    rewardXp: 95,
    rewardCoins: 55,
    questions: [
      { id: 'b2_1', targetLevel: 6, termFr: 'Décimaux', promptDarija: '0,5 + 0,75 = ?', expression: '0,5 + 0,75', options: ['1,25', '1,15', '0,80', '1,35'], correctAnswer: '1,25', explanationDarija: '0,50 + 0,75 = 1,25.' },
      { id: 'b2_2', targetLevel: 7, termFr: 'Comparaison', promptDarija: 'Chmen 3adad sgher?', expression: '3,09  vs  3,9', options: ['3,09', '3,9', 'Égaux (=)'], correctAnswer: '3,09', explanationDarija: '3,09 < 3,90.' },
      { id: 'b2_3', targetLevel: 8, termFr: 'Soustraction', promptDarija: '5,4 − 1,8 = ?', expression: '5,4 − 1,8', options: ['3,6', '4,6', '3,4', '4,2'], correctAnswer: '3,6', explanationDarija: '5,4 − 1,0 = 4,4; − 0,8 = 3,6.' },
      { id: 'b2_4', targetLevel: 9, termFr: 'Multiplication', promptDarija: '1,2 × 10 = ?', expression: '1,2 × 10', options: ['0,12', '12', '120', '1,20'], correctAnswer: '12', explanationDarija: 'Move comma 1 step right → 12.' },
      { id: 'b2_5', targetLevel: 10, termFr: 'Division', promptDarija: '6 ÷ 0,5 = ?', expression: '6 ÷ 0,5', options: ['3', '6,5', '12', '30'], correctAnswer: '12', explanationDarija: 'Dividing by 0,5 multiplies by 2 → 12!' },
    ],
  },
  {
    worldNumber: 3,
    nameDarija: 'Fir3awn L-Kousour',
    nameAr: 'فرعون الكسور',
    realmEn: 'Fraction Island',
    realmAr: 'جزيرة الكسور',
    rewardXp: 120,
    rewardCoins: 70,
    questions: [
      { id: 'b3_1', targetLevel: 11, termFr: 'Fractions', promptDarija: 'Ch7al hiya 2/3 mn 24 ?', expression: '2/3 × 24', options: ['12', '14', '16', '18'], correctAnswer: '16', explanationDarija: '24 ÷ 3 = 8, 8 × 2 = 16.' },
      { id: 'b3_2', targetLevel: 12, termFr: 'Simplifier', promptDarija: 'Ikhtazel 12/18:', expression: '12/18 = ?', options: ['2/3', '3/4', '4/6', '1/2'], correctAnswer: '2/3', explanationDarija: 'Divide numerator & denominator by 6 → 2/3.' },
      { id: 'b3_3', targetLevel: 13, termFr: 'Addition fractions', promptDarija: '1/4 + 2/4 = ?', expression: '1/4 + 2/4', options: ['3/8', '3/4', '1/2', '2/8'], correctAnswer: '3/4', explanationDarija: 'Same denominator: (1+2)/4 = 3/4.' },
      { id: 'b3_4', targetLevel: 14, termFr: 'Pourcentage', promptDarija: '15% de 200 DH = ?', expression: '15% × 200', options: ['15 DH', '20 DH', '30 DH', '45 DH'], correctAnswer: '30 DH', explanationDarija: '10% = 20, 5% = 10 → 30 DH.' },
      { id: 'b3_5', targetLevel: 15, termFr: 'Proportionnalité', promptDarija: '4 stilo b 20 DH. Ch7al 7 stilo?', expression: '4 → 20 | 7 → ?', options: ['28 DH', '32 DH', '35 DH', '40 DH'], correctAnswer: '35 DH', explanationDarija: '1 stilo = 5 DH → 7 × 5 = 35 DH.' },
    ],
  },
];

export const THEME_PREVIEW_COLORS: Record<AppThemeSkinKey, [string, string, string]> = {
  emerald: ['#1CB064', '#14264B', '#DCF7E9'],
  ocean: ['#0284C7', '#0F3D5E', '#E0F2FE'],
  sunset: ['#EA580C', '#4A1D4B', '#FFEDD5'],
  galaxy: ['#7C3AED', '#1E1B4B', '#EDE9FE'],
  pink: ['#DB2777', '#831843', '#FCE7F3'],
  midnight: ['#38BDF8', '#0F172A', '#1E293B'],
  desert_gold: ['#D97706', '#78350F', '#FEF3C7'],
  vip_imperial: ['#FACC15', '#1E0B36', '#A855F7'],
};

export function parseCsvSet(csv: string): Set<string> {
  return new Set(
    csv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

export function joinCsvSet(items: Iterable<string>): string {
  return Array.from(new Set(Array.from(items).map((s) => s.trim()).filter(Boolean)))
    .sort()
    .join(',');
}

export function appendActiveDay(existingCsv: string, today: string): string {
  const set = parseCsvSet(existingCsv);
  set.add(today);
  return Array.from(set).sort().slice(-45).join(',');
}

function randInt(min: number, maxExclusive: number): number {
  return Math.floor(Math.random() * (maxExclusive - min)) + min;
}

export function generateSpeedRunQuestion(round: number): SpeedRunQuestion {
  const tier = round < 4 ? 0 : round < 9 ? 1 : 2;
  let expression = '';
  let ans = 0;
  let difficultyLabel = 'Easy';

  if (tier === 0) {
    const a = randInt(3, 18);
    const b = randInt(2, 14);
    if (Math.random() < 0.5) {
      expression = `${a} + ${b} = ?`;
      ans = a + b;
    } else {
      const hi = Math.max(a, b) + 5;
      const lo = Math.min(a, b);
      expression = `${hi} − ${lo} = ?`;
      ans = hi - lo;
    }
    difficultyLabel = 'Easy';
  } else if (tier === 1) {
    const a = randInt(3, 12);
    const b = randInt(3, 12);
    expression = `${a} × ${b} = ?`;
    ans = a * b;
    difficultyLabel = 'Medium';
  } else {
    if (Math.random() < 0.5) {
      const divisor = randInt(3, 10);
      const quotient = randInt(4, 15);
      expression = `${divisor * quotient} ÷ ${divisor} = ?`;
      ans = quotient;
      difficultyLabel = 'Fast!';
    } else {
      const a = randInt(2, 9);
      const b = randInt(2, 6);
      const c = randInt(2, 12);
      expression = `${c} + ${a} × ${b} = ?`;
      ans = c + a * b;
      difficultyLabel = 'Pro!';
    }
  }

  const distractors = new Set<number>();
  while (distractors.size < 3) {
    const rawDelta = randInt(-8, 9);
    const delta = rawDelta === 0 ? 2 : rawDelta;
    const candidate = Math.max(0, ans + delta);
    if (candidate !== ans) distractors.add(candidate);
  }
  const options = [ans, ...Array.from(distractors)]
    .map(String)
    .sort(() => Math.random() - 0.5);

  return { expression, options, correctAnswer: String(ans), difficultyLabel };
}

export function missionProgress(profile: UserProfile, missionId: string, today: string): number {
  if (profile.missionsDate !== today) return 0;
  if (missionId === 'lessons_2') return profile.missionsLessonsDone;
  if (missionId === 'questions_10') return profile.missionsQuestionsSolved;
  if (missionId === 'reviews_2') return profile.missionsReviewsDone;
  return 0;
}

export function isMissionClaimed(profile: UserProfile, missionId: string, today: string): boolean {
  if (profile.missionsDate !== today) return false;
  return parseCsvSet(profile.missionsClaimedCsv).has(missionId);
}
