import type { AppLanguageCode, UserProfile } from './types';

export const APP_LANGUAGES: Array<{
  code: AppLanguageCode;
  displayLabel: string;
  shortLabel: string;
  isArabic: boolean;
}> = [
  { code: 'ar', displayLabel: 'العربية', shortLabel: 'ع', isArabic: true },
  { code: 'fr', displayLabel: 'Français', shortLabel: 'FR', isArabic: false },
  { code: 'en', displayLabel: 'English', shortLabel: 'EN', isArabic: false },
];

export function nextLanguage(lang: AppLanguageCode): AppLanguageCode {
  if (lang === 'ar') return 'fr';
  if (lang === 'fr') return 'en';
  return 'ar';
}

export function languageShortLabel(lang: AppLanguageCode): string {
  return APP_LANGUAGES.find((l) => l.code === lang)?.shortLabel ?? 'ع';
}

export function isArabicLanguage(lang: AppLanguageCode): boolean {
  return lang === 'ar';
}

export function tr(lang: AppLanguageCode, ar: string, fr: string, en: string): string {
  if (lang === 'ar') return ar;
  if (lang === 'fr') return fr;
  return en;
}

export function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const STREAK_BONUS_MILESTONES = [
  { day: 1, bonusXp: 10 },
  { day: 2, bonusXp: 15 },
  { day: 3, bonusXp: 25 },
  { day: 4, bonusXp: 25 },
  { day: 5, bonusXp: 35 },
  { day: 6, bonusXp: 35 },
  { day: 7, bonusXp: 50 },
];

export function bonusXpForStreakDay(streakDays: number): number {
  if (streakDays <= 0) return 0;
  if (streakDays === 1) return 10;
  if (streakDays === 2) return 15;
  if (streakDays <= 4) return 25;
  if (streakDays <= 6) return 35;
  return 50;
}

export function nextDayBonusXp(streakDays: number): number {
  return bonusXpForStreakDay(Math.max(0, streakDays) + 1);
}

export function isBonusReadyToClaim(profile: UserProfile, today = todayIso()): boolean {
  return profile.streakDays >= 1 && profile.lastStreakBonusDate !== today;
}

export function isBonusClaimedToday(profile: UserProfile, today = todayIso()): boolean {
  return profile.streakDays >= 1 && profile.lastStreakBonusDate === today;
}

export interface AppStrings {
  language: AppLanguageCode;
  appTitle: string;
  badgeMaroc: string;
  authTagline: string;
  authCardTitle: string;
  authCardSubtitle: string;
  authFooter: string;
  continueWithGoogle: string;
  featureLang: string;
  featureLevels: string;
  featureXp: string;
  navRoad: string;
  navPlay: string;
  navReview: string;
  navProgress: string;
  navProfile: string;
  navShop: string;
  navSettings: string;
  onboardingNameTitle: string;
  onboardingNameSubtitle: string;
  onboardingNameLabel: string;
  onboardingGoalTitle: string;
  onboardingGoalSubtitle: string;
  onboardingStartTitle: string;
  onboardingStartSubtitle: string;
  btnTakePlacement: string;
  btnStartZero: string;
  btnContinue: string;
  dailyGoalTitle: string;
  placementBannerTitle: string;
  placementBannerSubtitle: string;
  placementBannerCta: string;
  startBadge: string;
  upcomingWorldsTitle: string;
  upcomingWorldsSubtitle: string;
  soonLabel: string;
  heartsDialogTitle: string;
  heartsDialogBody: string;
  heartsDialogBalancedBody: (coins: number) => string;
  refillHeartsCta: string;
  refillHeartsCostCta: string;
  closeLabel: string;
  streakBonusTitle: string;
  streakBonusReadySubtitle: (days: number, xp: number) => string;
  streakBonusClaimedTitle: string;
  streakBonusClaimedSubtitle: (nextXp: number) => string;
  streakBonusLockedTitle: string;
  streakBonusLockedSubtitle: string;
  streakBonusClaimBtn: (xp: number) => string;
  streakCelebrationTitle: string;
  streakCelebrationBody: (days: number, xp: number) => string;
  streakDayShort: (day: number) => string;
  streakNextRewardLabel: (xp: number) => string;
  streakBonusTotalLabel: string;
  levelWord: string;
  worldWord: string;
  stagesSummary: string;
  bestScoreLabel: (score: number, bonus: number) => string;
  rewardBonusLabel: (bonus: number) => string;
  btnStartLesson: string;
  btnPracticeAgain: string;
  btnLocked: string;
  btnCheckAnswer: string;
  btnSeeExamples: string;
  btnStartPractice: string;
  btnFinishLevel: string;
  btnContinueRoad: string;
  stageLearnTitle: string;
  stageUnderstandTitle: string;
  workedExamplesHeading: string;
  explainHeading: string;
  frenchTermPrefix: string;
  resultPrefix: string;
  correctToast: (xp: number) => string;
  wrongAnswerPrefix: string;
  numericInputLabel: string;
  fillBlankLabel: string;
  numericInputPlaceholder: string;
  levelCompletePass: (levelNum: number) => string;
  levelCompleteRetry: string;
  accuracyLabel: string;
  xpEarnedLabel: string;
  coinsLabel: string;
  exitLessonTitle: string;
  exitLessonBody: string;
  stayLabel: string;
  leaveLabel: string;
  outOfHeartsTitle: string;
  outOfHeartsBody: string;
  placementLabel: string;
  placementNext: string;
  placementSeeResult: string;
  placementDoneTitle: string;
  placementDoneSubtitle: (correct: number, total: number) => string;
  startingLevelBadge: string;
  startMyRoadBtn: string;
  placementCorrectPrefix: string;
  placementWrongPrefix: string;
  reviewTitle: string;
  reviewSubtitle: string;
  reviewPendingTab: (count: number) => string;
  reviewResolvedTab: (count: number) => string;
  reviewEmptyPendingTitle: string;
  reviewEmptyPendingBody: string;
  reviewEmptyResolvedTitle: string;
  reviewEmptyResolvedBody: string;
  resolvedBadge: string;
  missedCountLabel: (count: number) => string;
  previousAnswerLabel: string;
  reviewInputLabel: string;
  reviewVerifyBtn: string;
  reviewTryAgainHint: (answer: string) => string;
  askPikoReviewBtn: string;
  askPikoLessonBtn: string;
  bestStreakLabel: (days: number) => string;
  metricStreak: string;
  metricTotalXp: string;
  metricAccuracy: string;
  metricLevelsDone: string;
  metricCoins: string;
  metricBossSpeed: string;
  languageSectionTitle: string;
  soundHapticsTitle: string;
  soundEffectsLabel: string;
  hapticFeedbackLabel: string;
  dailyGoalSectionTitle: string;
  worldsProgressTitle: string;
  achievementsTitle: string;
  btnRetakePlacement: string;
  btnAboutContact: string;
  btnSignOut: string;
  signOutDialogTitle: string;
  signOutDialogBody: string;
  cancelLabel: string;
  leagueDivisionBannerTitle: string;
  leagueDivisionBannerBody: (realCount: number, botCount: number) => string;
}

export const ARABIC_STRINGS: AppStrings = {
  language: 'ar',
  appTitle: 'الطريق إلى الرياضيات — نسخة الويب',
  badgeMaroc: 'المغرب  •  العربية  •  Français  •  English',
  authTagline: 'تعلم الرياضيات من الصفر خطوة بخطوة بطريقة ممتعة!',
  authCardTitle: 'ابدأ رحلتك الآن!',
  authCardSubtitle: 'أنشئ ملفك المحلي لحفظ مستواك ونقاط XP وسلسلة أيامك على هذا الجهاز.',
  authFooter: 'تعلم من الصفر. تقدم خطوة بخطوة. أتقن الرياضيات.',
  continueWithGoogle: 'ابدأ التعلم الآن',
  featureLang: 'عربي / FR / EN',
  featureLevels: '15 مستوى',
  featureXp: 'مكافأة السلسلة',
  navRoad: 'الطريق',
  navPlay: 'إلعب',
  navReview: 'المراجعة',
  navProgress: 'تقدمي',
  navProfile: 'ملف البطل',
  navShop: 'المتجر',
  navSettings: 'الإعدادات',
  onboardingNameTitle: 'مرحباً بك! ما اسمك؟',
  onboardingNameSubtitle: 'أدخل اسمك واختر فئتك لنخصص لك مسار التعلم المناسب.',
  onboardingNameLabel: 'الاسم',
  onboardingGoalTitle: 'ما هو هدفك اليومي؟',
  onboardingGoalSubtitle: 'اختر هدفاً يومياً من نقاط XP لبناء عادة تعليمية قوية!',
  onboardingStartTitle: 'من أين تريد أن تبدأ؟',
  onboardingStartSubtitle:
    'اجتز اختبار تحديد المستوى من 8 أسئلة لنفتح لك مستواك المناسب، أو ابدأ من المستوى الأول!',
  btnTakePlacement: 'اختبار تحديد المستوى (دقيقتان)',
  btnStartZero: 'ابدأ من الصفر (المستوى 1)',
  btnContinue: 'متابعة',
  dailyGoalTitle: 'الهدف اليومي',
  placementBannerTitle: 'هل لديك أساس في الرياضيات؟',
  placementBannerSubtitle: 'اجتز اختبار تحديد المستوى لفتح مستويات أعلى فوراً.',
  placementBannerCta: 'اختبار',
  startBadge: 'ابدأ',
  upcomingWorldsTitle: 'قريباً — العوالم القادمة (4–10)',
  upcomingWorldsSubtitle: 'أكمل العوالم 1 إلى 3 لتكون مستعداً للمراحل المتقدمة!',
  soonLabel: 'قريباً',
  heartsDialogTitle: 'القلوب',
  heartsDialogBody: 'كل إجابة خاطئة تنقص قلباً واحداً. يمكنك إعادة ملء قلوبك في أي وقت لمواصلة التعلم!',
  heartsDialogBalancedBody: (coins) =>
    `تحتاج 20 عملة لإعادة ملء القلوب (5/5). لديك الآن ${coins} عملة.\n\nنصيحة: راجع خطأ في قسم المراجعة لتربح +1 قلب مجاناً!`,
  refillHeartsCta: 'إعادة ملء القلوب (5/5)',
  refillHeartsCostCta: 'ملء بـ 20 عملة',
  closeLabel: 'إغلاق',
  streakBonusTitle: 'مكافأة السلسلة اليومية!',
  streakBonusReadySubtitle: (days, xp) => `سلسلة ${days} أيام متتالية! استلم مكافأتك +${xp} XP الآن.`,
  streakBonusClaimedTitle: 'تم استلام مكافأة اليوم!',
  streakBonusClaimedSubtitle: (nextXp) => `عُد غداً لتحصل على +${nextXp} XP إضافية!`,
  streakBonusLockedTitle: 'مكافأة السلسلة اليومية',
  streakBonusLockedSubtitle: 'أجب على تمرين واحد اليوم لفتح مكافأة +10 XP اليومية!',
  streakBonusClaimBtn: (xp) => `استلم +${xp} XP`,
  streakCelebrationTitle: 'مبروك! مكافأة الاستمرارية!',
  streakCelebrationBody: (days, xp) => `حافظت على ${days} أيام متتالية من التدريب! ربحت +${xp} XP إضافية!`,
  streakDayShort: (day) => `ي${day}`,
  streakNextRewardLabel: (xp) => `غداً: +${xp} XP`,
  streakBonusTotalLabel: 'نقاط مكافآت السلسلة',
  levelWord: 'المستوى',
  worldWord: 'العالم',
  stagesSummary: '5 مراحل: تعلم ← افهم ← تمرن ← تحدي ← إتقان',
  bestScoreLabel: (score, bonus) => `أفضل نتيجة: ${score}%  •  مكافأة +${bonus} XP`,
  rewardBonusLabel: (bonus) => `المكافأة: +${bonus} XP عند الإكمال`,
  btnStartLesson: 'ابدأ الدرس',
  btnPracticeAgain: 'تمرن مجدداً',
  btnLocked: 'مغلق',
  btnCheckAnswer: 'تحقق من الإجابة',
  btnSeeExamples: 'شاهد الأمثلة ←',
  btnStartPractice: 'ابدأ التمرين ←',
  btnFinishLevel: 'إنهاء المستوى',
  btnContinueRoad: 'العودة إلى الطريق',
  stageLearnTitle: 'المرحلة 1: تعلم',
  stageUnderstandTitle: 'المرحلة 2: افهم  •  أمثلة مشروحة',
  workedExamplesHeading: 'أمثلة محلولة خطوة بخطوة',
  explainHeading: 'شرح مبسط',
  frenchTermPrefix: 'الموضوع',
  resultPrefix: 'النتيجة',
  correctToast: (xp) => `أحسنت! +${xp} XP`,
  wrongAnswerPrefix: 'الإجابة الصحيحة',
  numericInputLabel: 'اكتب إجابتك هنا',
  fillBlankLabel: 'الرقم الناقص',
  numericInputPlaceholder: 'مثال: 42 أو 3.5',
  levelCompletePass: (n) => `مبروك! أكملت المستوى ${n}!`,
  levelCompleteRetry: 'عمل جيد! أعد المحاولة لإتقان الدرس',
  accuracyLabel: 'الدقة',
  xpEarnedLabel: 'نقاط XP',
  coinsLabel: 'العملات',
  exitLessonTitle: 'الخروج من الدرس؟',
  exitLessonBody: 'إذا خرجت الآن ستحتاج لإعادة هذا المستوى من البداية.',
  stayLabel: 'البقاء',
  leaveLabel: 'خروج',
  outOfHeartsTitle: 'نفدت القلوب!',
  outOfHeartsBody: 'لا بأس! الأخطاء تساعدنا على التعلم. يمكنك إعادة الملء بـ 20 عملة أو مراجعة خطأ لكسب قلب.',
  placementLabel: 'تحديد المستوى',
  placementNext: 'السؤال التالي',
  placementSeeResult: 'اعرض مستواي المقترح',
  placementDoneTitle: 'مبروك! مستواك جاهز',
  placementDoneSubtitle: (c, t) => `أجبت بشكل صحيح على ${c} من ${t} أسئلة!`,
  startingLevelBadge: 'مستوى البداية',
  startMyRoadBtn: 'ابدأ طريقي!',
  placementCorrectPrefix: 'أحسنت! إجابة صحيحة!',
  placementWrongPrefix: 'لا بأس! الإجابة الصحيحة',
  reviewTitle: 'مراجعة الأخطاء',
  reviewSubtitle: 'صحح الأسئلة التي أخطأت فيها واربح +5 XP و +1 قلب!',
  reviewPendingTab: (c) => `للمراجعة (${c})`,
  reviewResolvedTab: (c) => `تم تصحيحها (${c})`,
  reviewEmptyPendingTitle: 'ممتاز! ليس لديك أي أخطاء للمراجعة!',
  reviewEmptyPendingBody: 'كل سؤال تخطئ فيه أثناء الدروس سيظهر هنا لتتقنه لاحقاً.',
  reviewEmptyResolvedTitle: 'لم تصحح أي خطأ بعد!',
  reviewEmptyResolvedBody: 'أجب على أحد الأسئلة في تبويب المراجعة ليظهر هنا.',
  resolvedBadge: 'تم التصحيح',
  missedCountLabel: (c) => `أخطأت ${c} مرات`,
  previousAnswerLabel: 'إجابتك السابقة',
  reviewInputLabel: 'اكتب الإجابة الصحيحة',
  reviewVerifyBtn: 'تحقق وصحح (+5 XP)',
  reviewTryAgainHint: (ans) => `قريب! راجع الشرح أعلاه (تلميح: ${ans})`,
  askPikoReviewBtn: 'اطلب من بيكو شرحاً بالذكاء الاصطناعي',
  askPikoLessonBtn: 'اطلب من بيكو شرحاً (AI)',
  bestStreakLabel: (d) => `أفضل سلسلة: ${d} أيام`,
  metricStreak: 'أيام متتالية',
  metricTotalXp: 'مجموع XP',
  metricAccuracy: 'الدقة',
  metricLevelsDone: 'مستويات مكتملة',
  metricCoins: 'العملات',
  metricBossSpeed: 'زعماء / سرعة',
  languageSectionTitle: 'اللغة',
  soundHapticsTitle: 'الصوت والاهتزاز',
  soundEffectsLabel: 'المؤثرات الصوتية',
  hapticFeedbackLabel: 'الاهتزاز التفاعلي',
  dailyGoalSectionTitle: 'الهدف اليومي لنقاط XP',
  worldsProgressTitle: 'التقدم في العوالم',
  achievementsTitle: 'الإنجازات',
  btnRetakePlacement: 'إعادة اختبار تحديد المستوى',
  btnAboutContact: 'حول التطبيق والتواصل',
  btnSignOut: 'تسجيل الخروج',
  signOutDialogTitle: 'تسجيل الخروج؟',
  signOutDialogBody: 'سيبقى تقدمك محفوظاً على هذا المتصفح ويمكنك العودة في أي وقت.',
  cancelLabel: 'إلغاء',
  leagueDivisionBannerTitle: 'دوري الأبطال الأسبوعي (20 متنافساً)',
  leagueDivisionBannerBody: () =>
    'تنافس مع 20 متعلماً في مجموعتك واجمع أكبر قدر من النقاط للوصول إلى قمة الترتيب هذا الأسبوع!',
};

export const FRENCH_STRINGS: AppStrings = {
  language: 'fr',
  appTitle: 'Road to Math Web Version',
  badgeMaroc: 'MAROC  •  العربية  •  FRANÇAIS  •  ENGLISH',
  authTagline: "Apprenez les mathématiques pas à pas, de zéro jusqu'à la maîtrise !",
  authCardTitle: 'Commencez votre aventure !',
  authCardSubtitle: 'Créez votre profil local pour sauvegarder votre niveau, vos XP et votre progression sur cet appareil.',
  authFooter: 'Apprendre de zéro. Progresser pas à pas. Maîtriser les maths.',
  continueWithGoogle: 'Commencer maintenant',
  featureLang: 'AR / FR / EN',
  featureLevels: '15 Niveaux',
  featureXp: 'Bonus Série',
  navRoad: 'Parcours',
  navPlay: 'Jouer',
  navReview: 'Révision',
  navProgress: 'Progrès',
  navProfile: 'Héros',
  navShop: 'Boutique',
  navSettings: 'Paramètres',
  onboardingNameTitle: 'Bienvenue ! Quel est votre nom ?',
  onboardingNameSubtitle: 'Indiquez votre prénom et votre profil pour personnaliser votre parcours.',
  onboardingNameLabel: 'Prénom / Pseudo',
  onboardingGoalTitle: 'Quel est votre objectif quotidien ?',
  onboardingGoalSubtitle: 'Choisissez un objectif XP réaliste pour garder une bonne régularité !',
  onboardingStartTitle: 'Par où voulez-vous commencer ?',
  onboardingStartSubtitle: 'Passez le test de niveau (8 questions) pour débloquer votre niveau, ou commencez au Niveau 1 !',
  btnTakePlacement: 'Test de niveau (2 min)',
  btnStartZero: 'Commencer de zéro (Niveau 1)',
  btnContinue: 'Continuer',
  dailyGoalTitle: 'Objectif du jour',
  placementBannerTitle: 'Déjà des bases en maths ?',
  placementBannerSubtitle: 'Passez le test pour débloquer des niveaux supérieurs.',
  placementBannerCta: 'TEST',
  startBadge: 'DÉPART',
  upcomingWorldsTitle: 'Bientôt — Prochains Mondes (4–10)',
  upcomingWorldsSubtitle: 'Terminez les Mondes 1 à 3 pour vous préparer à la suite !',
  soonLabel: 'Bientôt',
  heartsDialogTitle: 'Cœurs',
  heartsDialogBody: 'Chaque erreur retire un cœur. Rechargez vos cœurs pour continuer à apprendre !',
  heartsDialogBalancedBody: (coins) =>
    `La recharge complète coûte 20 pièces (5/5). Vous avez ${coins} pièces.\n\nAstuce : corrigez une erreur dans Révision pour gagner +1 cœur gratuitement !`,
  refillHeartsCta: 'Recharger (5/5)',
  refillHeartsCostCta: 'Recharger (20 🪙)',
  closeLabel: 'Fermer',
  streakBonusTitle: 'Bonus de série quotidien !',
  streakBonusReadySubtitle: (days, xp) => `Série de ${days} jours ! Récupérez votre bonus de +${xp} XP.`,
  streakBonusClaimedTitle: 'Bonus du jour récupéré !',
  streakBonusClaimedSubtitle: (nextXp) => `Revenez demain pour +${nextXp} XP bonus !`,
  streakBonusLockedTitle: 'Bonus de série quotidien',
  streakBonusLockedSubtitle: "Faites 1 exercice aujourd'hui pour débloquer +10 XP bonus !",
  streakBonusClaimBtn: (xp) => `Réclamer +${xp} XP`,
  streakCelebrationTitle: 'Bravo ! Bonus de régularité !',
  streakCelebrationBody: (days, xp) => `Vous avez tenu ${days} jours consécutifs ! Voici +${xp} XP bonus !`,
  streakDayShort: (day) => `J${day}`,
  streakNextRewardLabel: (xp) => `Demain : +${xp} XP`,
  streakBonusTotalLabel: 'XP bonus de série',
  levelWord: 'NIVEAU',
  worldWord: 'MONDE',
  stagesSummary: '5 Étapes : Apprendre → Comprendre → Pratiquer → Défi → Maîtrise',
  bestScoreLabel: (score, bonus) => `Meilleur score : ${score}%  •  Bonus +${bonus} XP`,
  rewardBonusLabel: (bonus) => `Récompense : +${bonus} XP à la fin`,
  btnStartLesson: 'Commencer',
  btnPracticeAgain: "S'entraîner encore",
  btnLocked: 'Verrouillé',
  btnCheckAnswer: 'Vérifier',
  btnSeeExamples: 'Voir les exemples →',
  btnStartPractice: 'Passer aux exercices →',
  btnFinishLevel: 'Terminer le niveau',
  btnContinueRoad: 'Retour au parcours',
  stageLearnTitle: 'Étape 1 : Apprendre',
  stageUnderstandTitle: 'Étape 2 : Comprendre  •  Exemples illustrés',
  workedExamplesHeading: 'Exemples résolus pas à pas',
  explainHeading: 'Explication simple',
  frenchTermPrefix: 'Notions',
  resultPrefix: 'Résultat',
  correctToast: (xp) => `Bravo ! +${xp} XP`,
  wrongAnswerPrefix: 'Bonne réponse',
  numericInputLabel: 'Entrez votre réponse',
  fillBlankLabel: 'Nombre manquant',
  numericInputPlaceholder: 'ex. 42 ou 3,5',
  levelCompletePass: (n) => `Bravo ! Niveau ${n} réussi !`,
  levelCompleteRetry: 'Bien joué ! Réessayez pour maîtriser',
  accuracyLabel: 'PRÉCISION',
  xpEarnedLabel: 'XP GAGNÉS',
  coinsLabel: 'Pièces',
  exitLessonTitle: 'Quitter la leçon ?',
  exitLessonBody: 'Si vous quittez maintenant, il faudra recommencer ce niveau.',
  stayLabel: 'Rester',
  leaveLabel: 'Quitter',
  outOfHeartsTitle: 'Plus de cœurs !',
  outOfHeartsBody: 'Pas de souci ! Rechargez pour 20 pièces ou corrigez une erreur dans Révision pour gagner +1 cœur.',
  placementLabel: 'Test de niveau',
  placementNext: 'Question suivante',
  placementSeeResult: 'Voir mon niveau',
  placementDoneTitle: 'Bravo ! Votre niveau est prêt',
  placementDoneSubtitle: (c, t) => `Vous avez répondu correctement à ${c} / ${t} questions !`,
  startingLevelBadge: 'NIVEAU DE DÉPART',
  startMyRoadBtn: 'Démarrer mon parcours !',
  placementCorrectPrefix: 'Bravo ! Exact !',
  placementWrongPrefix: 'Pas grave ! Réponse',
  reviewTitle: 'Révision des erreurs',
  reviewSubtitle: 'Corrigez vos erreurs pour gagner +5 XP et +1 cœur !',
  reviewPendingTab: (c) => `À revoir (${c})`,
  reviewResolvedTab: (c) => `Corrigées (${c})`,
  reviewEmptyPendingTitle: 'Excellent ! Aucune erreur à revoir !',
  reviewEmptyPendingBody: 'Chaque erreur pendant une leçon apparaîtra ici pour vous permettre de progresser.',
  reviewEmptyResolvedTitle: "Aucune erreur corrigée pour l'instant",
  reviewEmptyResolvedBody: "Corrigez un exercice dans l'onglet À revoir pour le voir ici.",
  resolvedBadge: 'Corrigée',
  missedCountLabel: (c) => `${c}× ratée`,
  previousAnswerLabel: 'Votre réponse précédente',
  reviewInputLabel: 'Tapez la bonne réponse',
  reviewVerifyBtn: 'Vérifier et corriger (+5 XP)',
  reviewTryAgainHint: (ans) => `Presque ! Relisez l'explication (indice : ${ans})`,
  askPikoReviewBtn: "Demander à PIKO (IA) d'expliquer",
  askPikoLessonBtn: 'Demander à PIKO (IA)',
  bestStreakLabel: (d) => `Meilleure série : ${d} j`,
  metricStreak: 'Jours consécutifs',
  metricTotalXp: 'Total XP',
  metricAccuracy: 'Précision',
  metricLevelsDone: 'Niveaux réussis',
  metricCoins: 'Pièces',
  metricBossSpeed: 'Boss / Vitesse',
  languageSectionTitle: 'Langue',
  soundHapticsTitle: 'Son et vibrations',
  soundEffectsLabel: 'Effets sonores',
  hapticFeedbackLabel: 'Vibrations haptiques',
  dailyGoalSectionTitle: 'Objectif quotidien XP',
  worldsProgressTitle: 'Progression par Monde',
  achievementsTitle: 'Succès',
  btnRetakePlacement: 'Refaire le test de niveau',
  btnAboutContact: 'À propos et contact',
  btnSignOut: 'Se déconnecter',
  signOutDialogTitle: 'Se déconnecter ?',
  signOutDialogBody: 'Votre progression reste sauvegardée localement sur ce navigateur.',
  cancelLabel: 'Annuler',
  leagueDivisionBannerTitle: 'Ligue des champions de la semaine (20 participants)',
  leagueDivisionBannerBody: () =>
    'Affrontez 20 apprenants de votre groupe et accumulez un maximum de points pour monter sur le podium !',
};

export const ENGLISH_STRINGS: AppStrings = {
  language: 'en',
  appTitle: 'Road to Math Web Version',
  badgeMaroc: 'MOROCCO  •  العربية  •  FRANÇAIS  •  ENGLISH',
  authTagline: 'Learn math from scratch, step by step, in a fun way!',
  authCardTitle: 'Start your journey now!',
  authCardSubtitle: 'Create your local profile to save your level, XP, streaks, and progress on this device.',
  authFooter: 'Learn from zero. Progress step by step. Master mathematics.',
  continueWithGoogle: 'Start Learning',
  featureLang: 'AR / FR / EN',
  featureLevels: '15 Levels',
  featureXp: 'Streak Bonus',
  navRoad: 'Road',
  navPlay: 'Play',
  navReview: 'Review',
  navProgress: 'Progress',
  navProfile: 'Profile',
  navShop: 'Shop',
  navSettings: 'Settings',
  onboardingNameTitle: "Welcome! What's your name?",
  onboardingNameSubtitle: 'Enter your name and age group so we can personalize your learning path.',
  onboardingNameLabel: 'Display Name',
  onboardingGoalTitle: 'What is your daily goal?',
  onboardingGoalSubtitle: 'Pick a realistic daily XP goal to build a strong learning streak!',
  onboardingStartTitle: 'Where would you like to start?',
  onboardingStartSubtitle: 'Take our quick 8-question placement test to unlock your level — or start fresh from Level 1!',
  btnTakePlacement: 'Take Placement Test (2 min)',
  btnStartZero: 'Start from Zero (Level 1)',
  btnContinue: 'Continue',
  dailyGoalTitle: 'Daily Goal',
  placementBannerTitle: 'Already know some math?',
  placementBannerSubtitle: 'Take the placement test to unlock higher levels right away.',
  placementBannerCta: 'TEST',
  startBadge: 'START',
  upcomingWorldsTitle: 'Coming Soon — Worlds 4–10',
  upcomingWorldsSubtitle: 'Complete Worlds 1–3 to get ready for the next chapters!',
  soonLabel: 'Soon',
  heartsDialogTitle: 'Hearts',
  heartsDialogBody: 'Each mistake costs one heart. Refill your hearts anytime to keep learning!',
  heartsDialogBalancedBody: (coins) =>
    `A full refill costs 20 coins (5/5). You currently have ${coins} coins.\n\nTip: Fix a mistake in Review to earn +1 heart for free!`,
  refillHeartsCta: 'Refill Hearts (5/5)',
  refillHeartsCostCta: 'Refill (20 🪙)',
  closeLabel: 'Close',
  streakBonusTitle: 'Daily Streak Bonus!',
  streakBonusReadySubtitle: (days, xp) => `Day ${days} streak! Claim your +${xp} XP bonus now.`,
  streakBonusClaimedTitle: "Today's Bonus Claimed!",
  streakBonusClaimedSubtitle: (nextXp) => `Come back tomorrow for +${nextXp} bonus XP!`,
  streakBonusLockedTitle: 'Daily Streak Bonus',
  streakBonusLockedSubtitle: 'Solve 1 exercise today to unlock your +10 XP daily bonus!',
  streakBonusClaimBtn: (xp) => `Claim +${xp} XP`,
  streakCelebrationTitle: 'Awesome! Streak Bonus!',
  streakCelebrationBody: (days, xp) => `You kept a ${days}-day streak! Here is +${xp} bonus XP!`,
  streakDayShort: (day) => `D${day}`,
  streakNextRewardLabel: (xp) => `Next: +${xp} XP`,
  streakBonusTotalLabel: 'Streak Bonus XP',
  levelWord: 'LEVEL',
  worldWord: 'WORLD',
  stagesSummary: '5 Stages: Learn → Understand → Practice → Challenge → Mastery',
  bestScoreLabel: (score, bonus) => `Best Score: ${score}%  •  +${bonus} XP Bonus`,
  rewardBonusLabel: (bonus) => `Reward: +${bonus} XP completion bonus`,
  btnStartLesson: 'Start Lesson',
  btnPracticeAgain: 'Practice Again',
  btnLocked: 'Locked',
  btnCheckAnswer: 'Check Answer',
  btnSeeExamples: 'See Examples →',
  btnStartPractice: 'Start Practice →',
  btnFinishLevel: 'Finish Level',
  btnContinueRoad: 'Continue on Road',
  stageLearnTitle: 'Stage 1: Learn',
  stageUnderstandTitle: 'Stage 2: Understand  •  Worked Examples',
  workedExamplesHeading: 'Worked Examples',
  explainHeading: 'Simple Explanation',
  frenchTermPrefix: 'Topic',
  resultPrefix: 'Result',
  correctToast: (xp) => `Great job! +${xp} XP`,
  wrongAnswerPrefix: 'Correct answer',
  numericInputLabel: 'Write your answer',
  fillBlankLabel: 'Missing number',
  numericInputPlaceholder: 'e.g. 42 or 3.5',
  levelCompletePass: (n) => `Awesome! Level ${n} Complete!`,
  levelCompleteRetry: 'Good effort! Try again to master it',
  accuracyLabel: 'ACCURACY',
  xpEarnedLabel: 'XP EARNED',
  coinsLabel: 'Coins',
  exitLessonTitle: 'Leave this lesson?',
  exitLessonBody: "If you leave now, you'll restart this level from the beginning.",
  stayLabel: 'Stay',
  leaveLabel: 'Leave',
  outOfHeartsTitle: 'Out of Hearts!',
  outOfHeartsBody: 'No worries! Refill for 20 coins or fix a mistake in Review to earn +1 heart.',
  placementLabel: 'Placement',
  placementNext: 'Next Question',
  placementSeeResult: 'See My Starting Level',
  placementDoneTitle: 'Congrats! Your Level is Ready',
  placementDoneSubtitle: (c, t) => `You answered ${c} / ${t} correctly!`,
  startingLevelBadge: 'STARTING LEVEL',
  startMyRoadBtn: 'Start My Road!',
  placementCorrectPrefix: 'Great! Correct!',
  placementWrongPrefix: 'No worries! Answer',
  reviewTitle: 'Mistake Review',
  reviewSubtitle: 'Fix the questions you missed to earn +5 XP and +1 heart!',
  reviewPendingTab: (c) => `To Review (${c})`,
  reviewResolvedTab: (c) => `Resolved (${c})`,
  reviewEmptyPendingTitle: 'Awesome! Zero mistakes to review!',
  reviewEmptyPendingBody: 'Whenever you miss an exercise during a lesson, it appears here so you can master it.',
  reviewEmptyResolvedTitle: 'No mistakes resolved yet!',
  reviewEmptyResolvedBody: 'Solve a mistake from To Review to see it celebrated here.',
  resolvedBadge: 'Resolved',
  missedCountLabel: (c) => `${c}× missed`,
  previousAnswerLabel: 'Your previous answer',
  reviewInputLabel: 'Type the correct answer',
  reviewVerifyBtn: 'Verify & Resolve (+5 XP)',
  reviewTryAgainHint: (ans) => `Close! Check the explanation above (hint: ${ans})`,
  askPikoReviewBtn: 'Ask PIKO (AI) to explain',
  askPikoLessonBtn: 'Ask PIKO (AI)',
  bestStreakLabel: (d) => `Best streak: ${d} days`,
  metricStreak: 'Day Streak',
  metricTotalXp: 'Total XP',
  metricAccuracy: 'Accuracy',
  metricLevelsDone: 'Levels Done',
  metricCoins: 'Coins',
  metricBossSpeed: 'Boss / Speed',
  languageSectionTitle: 'Language',
  soundHapticsTitle: 'Sound & Haptics',
  soundEffectsLabel: 'Sound effects',
  hapticFeedbackLabel: 'Haptic feedback',
  dailyGoalSectionTitle: 'Daily XP Goal',
  worldsProgressTitle: 'Worlds Progress',
  achievementsTitle: 'Achievements',
  btnRetakePlacement: 'Retake Placement Test',
  btnAboutContact: 'About & Contact',
  btnSignOut: 'Sign Out',
  signOutDialogTitle: 'Sign Out?',
  signOutDialogBody: 'Your progress stays safely stored in this browser so you can return anytime.',
  cancelLabel: 'Cancel',
  leagueDivisionBannerTitle: 'Weekly Champions League (20 Competitors)',
  leagueDivisionBannerBody: () =>
    'Compete with 20 learners in your group and earn maximum XP to reach the top this week!',
};

export function stringsFor(language: AppLanguageCode): AppStrings {
  if (language === 'fr') return FRENCH_STRINGS;
  if (language === 'en') return ENGLISH_STRINGS;
  return ARABIC_STRINGS;
}
