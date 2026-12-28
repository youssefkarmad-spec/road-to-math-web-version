import type {
  AchievementDef,
  AgeGroupKey,
  AppLanguageCode,
  BossBattleDef,
  DailyMissionDef,
  LearningStageKey,
  MathWorld,
  PikoMood,
  ShopItemDef,
} from './types';
import { tr } from './localization';

const TERM_AR: Record<string, string> = {
  Addition: 'الجمع',
  'La somme': 'المجموع',
  "Problème d'addition": 'مسألة جمع',
  Soustraction: 'الطرح',
  'La différence': 'الفرق',
  'Problème de soustraction': 'مسألة طرح',
  Vérification: 'التحقق',
  'Nombre manquant': 'العدد الناقص',
  Multiplication: 'الضرب',
  'Le produit': 'الجداء',
  Problème: 'مسألة',
  Propriétés: 'الخصائص',
  Associer: 'المطابقة',
  Division: 'القسمة',
  'Le quotient': 'خارج القسمة',
  'Problème de division': 'مسألة قسمة',
  'Division euclidienne': 'القسمة الإقليدية',
  "Trouver l'erreur": 'اكتشف الخطأ',
  'Priorité des opérations': 'أولوية العمليات',
  Priorité: 'الأولوية',
  Parenthèses: 'الأقواس',
  'Gauche à droite': 'من اليسار إلى اليمين',
  'Ordonner les étapes': 'ترتيب الخطوات',
  'Notation décimale': 'الكتابة العشرية',
  Dixièmes: 'الأعشار',
  Centièmes: 'الأجزاء من مئة',
  'Zéros inutiles': 'الأصفار الزائدة',
  Décomposition: 'التفكيك',
  'Vrai ou Faux': 'صحيح أم خطأ',
  'Comparer les décimaux': 'مقارنة الأعداد العشرية',
  Comparaison: 'المقارنة',
  'Ordre croissant': 'الترتيب التصاعدي',
  Intercalation: 'الحصر',
  Arrondi: 'التقريب',
  'Addition & Soustraction décimales': 'الجمع والطرح العشريان',
  'Addition décimale': 'الجمع العشري',
  'Soustraction décimale': 'الطرح العشري',
  'Problème (DH)': 'مسألة (د.م)',
  'Multiplication décimale': 'الضرب العشري',
  'Multiplier par 10': 'الضرب في 10',
  'Multiplier par 100': 'الضرب في 100',
  'Division décimale': 'القسمة العشرية',
  'Diviser par 10': 'القسمة على 10',
  'Diviser par 100': 'القسمة على 100',
  'Quotient décimal': 'خارج عشري',
  'Comprendre les fractions': 'فهم الكسور',
  Fractions: 'الكسور',
  Dénominateur: 'المقام',
  'Complément à 1': 'المكمّل إلى 1',
  "Fraction d'un nombre": 'كسر من عدد',
  'Écriture décimale': 'الكتابة العشرية',
  'Fractions équivalentes': 'الكسور المتكافئة',
  'Fraction équivalente': 'كسر متكافئ',
  Simplifier: 'الاختزال',
  Équivalence: 'التكافؤ',
  Irréductible: 'غير قابل للاختزال',
  'Opérations sur les fractions': 'العمليات على الكسور',
  'Addition de fractions': 'جمع الكسور',
  'Addition fractions': 'جمع الكسور',
  'Même dénominateur': 'نفس المقام',
  'Division de fractions': 'قسمة الكسور',
  Pourcentages: 'النسبة المئوية',
  Pourcentage: 'النسبة المئوية',
  'Moitié (50%)': 'النصف (50%)',
  Réduction: 'التخفيض',
  Conversion: 'التحويل',
  Proportionnalité: 'التناسب',
  Vitesse: 'السرعة',
  'Règle de trois': 'القاعدة الثلاثية',
  Échelle: 'المقياس',
  'Nombres décimaux': 'الأعداد العشرية',
  Décimaux: 'الأعداد العشرية',
};

const TERM_EN: Record<string, string> = {
  Addition: 'Addition',
  'La somme': 'Sum',
  "Problème d'addition": 'Addition Problem',
  Soustraction: 'Subtraction',
  'La différence': 'Difference',
  'Problème de soustraction': 'Subtraction Problem',
  Vérification: 'Verification',
  'Nombre manquant': 'Missing Number',
  Multiplication: 'Multiplication',
  'Le produit': 'Product',
  Problème: 'Word Problem',
  Propriétés: 'Properties',
  Associer: 'Match Pairs',
  Division: 'Division',
  'Le quotient': 'Quotient',
  'Problème de division': 'Division Problem',
  'Division euclidienne': 'Euclidean Division',
  "Trouver l'erreur": 'Find the Mistake',
  'Priorité des opérations': 'Order of Operations',
  Priorité: 'Priority',
  Parenthèses: 'Parentheses',
  'Gauche à droite': 'Left to Right',
  'Ordonner les étapes': 'Order the Steps',
  'Notation décimale': 'Decimal Notation',
  Dixièmes: 'Tenths',
  Centièmes: 'Hundredths',
  'Zéros inutiles': 'Trailing Zeros',
  Décomposition: 'Decomposition',
  'Vrai ou Faux': 'True or False',
  'Comparer les décimaux': 'Comparing Decimals',
  Comparaison: 'Comparison',
  'Ordre croissant': 'Ascending Order',
  Intercalation: 'Between Decimals',
  Arrondi: 'Rounding',
  'Addition & Soustraction décimales': 'Decimal + and −',
  'Addition décimale': 'Decimal Addition',
  'Soustraction décimale': 'Decimal Subtraction',
  'Problème (DH)': 'Problem (DH)',
  'Multiplication décimale': 'Decimal Multiplication',
  'Multiplier par 10': 'Multiply by 10',
  'Multiplier par 100': 'Multiply by 100',
  'Division décimale': 'Decimal Division',
  'Diviser par 10': 'Divide by 10',
  'Diviser par 100': 'Divide by 100',
  'Quotient décimal': 'Decimal Quotient',
  'Comprendre les fractions': 'Understanding Fractions',
  Fractions: 'Fractions',
  Dénominateur: 'Denominator',
  'Complément à 1': 'Complement to 1',
  "Fraction d'un nombre": 'Fraction of a Number',
  'Écriture décimale': 'Decimal Form',
  'Fractions équivalentes': 'Equivalent Fractions',
  'Fraction équivalente': 'Equivalent Fraction',
  Simplifier: 'Simplify',
  Équivalence: 'Equivalence',
  Irréductible: 'Lowest Terms',
  'Opérations sur les fractions': 'Fraction Operations',
  'Addition de fractions': 'Adding Fractions',
  'Addition fractions': 'Adding Fractions',
  'Même dénominateur': 'Common Denominator',
  'Division de fractions': 'Dividing Fractions',
  Pourcentages: 'Percentages',
  Pourcentage: 'Percentage',
  'Moitié (50%)': 'Half (50%)',
  Réduction: 'Discount',
  Conversion: 'Conversion',
  Proportionnalité: 'Proportions',
  Vitesse: 'Speed',
  'Règle de trois': 'Rule of Three',
  Échelle: 'Scale',
  'Nombres décimaux': 'Decimals',
  Décimaux: 'Decimals',
};

export function commonOptionLabel(canonical: string, lang: AppLanguageCode): string {
  switch (canonical) {
    case 'Vrai (صحيح)':
      return tr(lang, 'صحيح', 'Vrai', 'True');
    case 'Faux (خطأ)':
      return tr(lang, 'خطأ', 'Faux', 'False');
    case 'Égaux (=)':
      return tr(lang, 'متساويان (=)', 'Égaux (=)', 'Equal (=)');
    case 'Unités':
      return tr(lang, 'الوحدات', 'Unités', 'Ones');
    case 'Dixièmes':
      return tr(lang, 'الأعشار', 'Dixièmes', 'Tenths');
    case 'Centièmes':
      return tr(lang, 'الأجزاء من مئة', 'Centièmes', 'Hundredths');
    case 'Millièmes':
      return tr(lang, 'الأجزاء من ألف', 'Millièmes', 'Thousandths');
    default:
      if (lang === 'ar') {
        return canonical.replace(/ DH/g, ' د.م').replace(/ km/g, ' كم').replace(/ g/g, ' غ');
      }
      return canonical;
  }
}

export function termLabel(termFr: string, lang: AppLanguageCode): string {
  if (lang === 'fr') return termFr;
  if (lang === 'ar') return TERM_AR[termFr] ?? termFr;
  return TERM_EN[termFr] ?? termFr;
}

export function stageLabel(stage: LearningStageKey, lang: AppLanguageCode): string {
  switch (stage) {
    case 'LEARN':
      return tr(lang, 'تعلّم', 'Apprendre', 'Learn');
    case 'UNDERSTAND':
      return tr(lang, 'افهم', 'Comprendre', 'Understand');
    case 'PRACTICE':
      return tr(lang, 'تدرّب', 'Pratique', 'Practice');
    case 'CHALLENGE':
      return tr(lang, 'تحدّي', 'Défi', 'Challenge');
    case 'MASTERY':
      return tr(lang, 'إتقان', 'Maîtrise', 'Mastery');
  }
}

export function ageGroupLabel(group: AgeGroupKey, lang: AppLanguageCode): string {
  switch (group) {
    case 'child':
      return tr(lang, 'طفل / صغير', 'Enfant', 'Child');
    case 'teen':
      return tr(lang, 'إعدادي / ثانوي', 'Collège / Lycée', 'Middle / High School');
    case 'university':
      return tr(lang, 'جامعي', 'Université', 'University');
    case 'adult':
      return tr(lang, 'راشد', 'Adulte', 'Adult');
    case 'beginner':
    default:
      return tr(lang, 'مبتدئ من الصفر', 'Débutant de zéro', 'Complete Beginner');
  }
}

export function ageGroupSubtitle(group: AgeGroupKey, lang: AppLanguageCode): string {
  switch (group) {
    case 'child':
      return tr(lang, 'من 6 إلى 11 سنة', '6 à 11 ans', 'Ages 6–11');
    case 'teen':
      return tr(lang, 'تلميذ الإعدادي أو الثانوي', 'Collégien ou Lycéen', 'Teen learner');
    case 'university':
      return tr(lang, 'طالب جامعي', 'Étudiant universitaire', 'University student');
    case 'adult':
      return tr(lang, 'لتطوير المهارات اليومية', 'Perfectionnement quotidien', 'Improving everyday skills');
    case 'beginner':
    default:
      return tr(lang, 'نبدأ خطوة بخطوة بسهولة', 'Apprendre pas à pas depuis zéro', 'Start step by step from zero');
  }
}

export function worldTitle(world: MathWorld, lang: AppLanguageCode): string {
  switch (world.number) {
    case 1:
      return tr(lang, 'مملكة الجمع • الحساب', "Royaume de l'Addition", 'Addition Kingdom');
    case 2:
      return tr(lang, 'ميناء الفاصلة • العشرية', 'Port des Décimaux', 'Decimal Harbor');
    case 3:
      return tr(lang, 'جزيرة الكسور • النسب', 'Île des Fractions', 'Fraction Island');
    case 4:
      return tr(lang, 'قمم القوى والجذور', 'Sommets des Puissances', 'Power Peaks');
    case 5:
      return tr(lang, 'مدينة الجبر', "Cité de l'Algèbre", 'Algebra City');
    case 6:
      return tr(lang, 'عالم الهندسة', 'Monde de la Géométrie', 'Geometry World');
    case 7:
      return tr(lang, 'قلعة المعادلات', 'Forteresse des Équations', 'Equation Fortress');
    case 8:
      return tr(lang, 'غابة الدوال', 'Forêt des Fonctions', 'Function Forest');
    case 9:
      return tr(lang, 'جبل النهايات', 'Crête des Limites', 'Limit Ridge');
    case 10:
      return tr(lang, 'مجرة التفاضل والتكامل', 'Galaxie du Calcul', 'Calculus Galaxy');
    default:
      return world.titleFr;
  }
}

export function worldSubtitle(world: MathWorld, lang: AppLanguageCode): string {
  switch (world.number) {
    case 1:
      return tr(lang, 'الجمع، الطرح، الضرب، القسمة، الأولوية', 'Addition, soustraction, ×, ÷, priorité', 'Addition, subtraction, ×, ÷, order');
    case 2:
      return tr(lang, 'الفاصلة، المقارنة، +، −، ×، ÷', 'Virgule, comparaison, +, −, ×, ÷', 'Decimals, comparison, +, −, ×, ÷');
    case 3:
      return tr(lang, 'الكسور، الاختزال، النسبة المئوية، التناسب', 'Fractions, simplification, %, proportions', 'Fractions, simplify, %, proportions');
    default:
      return tr(lang, 'قريباً', 'Bientôt disponible', 'Coming soon');
  }
}

export function achievementTitle(def: AchievementDef, lang: AppLanguageCode): string {
  switch (def.code) {
    case 'first_lesson': return tr(lang, 'بداية موفّقة', 'Bon départ', 'Great Start');
    case 'placement_done': return tr(lang, 'مستكشف الخريطة', 'Explorateur', 'Path Explorer');
    case 'world_1_master': return tr(lang, 'بطل الحساب', "Champion d'arithmétique", 'Arithmetic Hero');
    case 'world_2_master': return tr(lang, 'خبير الفاصلة', 'Expert des décimaux', 'Decimal Expert');
    case 'world_3_master': return tr(lang, 'ملك الكسور', 'Roi des fractions', 'Fraction Master');
    case 'streak_3': return tr(lang, 'شعلة 3 أيام', 'Série de 3 jours', '3-Day Streak');
    case 'streak_7': return tr(lang, 'بطل 7 أيام', 'Champion 7 jours', '7-Day Hero');
    case 'xp_250': return tr(lang, 'نجم 250 XP', 'Étoile 250 XP', '250 XP Star');
    case 'review_hero': return tr(lang, 'مراجع ذكي', 'Réviseur futé', 'Smart Reviewer');
    case 'answers_100': return tr(lang, '100 إجابة صحيحة', '100 bonnes réponses', '100 Correct Answers');
    case 'boss_slayer': return tr(lang, 'قاهر الزعيم', 'Vainqueur de boss', 'Boss Slayer');
    case 'speed_demon': return tr(lang, 'سريع الحساب', 'Calcul éclair', 'Speed Demon');
    case 'coin_collector': return tr(lang, 'جامع الذهب', "Collecteur d'or", 'Coin Collector');
    case 'shop_stylist': return tr(lang, 'أناقة بيكو', 'Style de PIKO', 'PIKO Stylist');
    default: return def.title;
  }
}

export function achievementSubtitle(def: AchievementDef, lang: AppLanguageCode): string {
  switch (def.code) {
    case 'first_lesson': return tr(lang, 'أكمل المستوى الأول', 'Termine le niveau 1', 'Complete Level 1');
    case 'placement_done': return tr(lang, 'أنهِ اختبار تحديد المستوى', 'Termine le test de niveau', 'Finish the placement test');
    case 'world_1_master': return tr(lang, 'أتقن العالم 1 (1–5)', 'Maîtrise le Monde 1 (1–5)', 'Master World 1 (1–5)');
    case 'world_2_master': return tr(lang, 'أتقن العالم 2 (6–10)', 'Maîtrise le Monde 2 (6–10)', 'Master World 2 (6–10)');
    case 'world_3_master': return tr(lang, 'أتقن العالم 3 (11–15)', 'Maîtrise le Monde 3 (11–15)', 'Master World 3 (11–15)');
    case 'streak_3': return tr(lang, 'حافظ على سلسلة 3 أيام', 'Garde une série de 3 jours', 'Keep a 3-day streak');
    case 'streak_7': return tr(lang, 'حافظ على سلسلة 7 أيام', 'Garde une série de 7 jours', 'Keep a 7-day streak');
    case 'xp_250': return tr(lang, 'اجمع 250 XP', 'Accumule 250 XP', 'Earn 250 total XP');
    case 'review_hero': return tr(lang, 'صحح أول خطأ في المراجعة', 'Corrige ta 1re erreur', 'Fix your first mistake');
    case 'answers_100': return tr(lang, 'أجب صحيحاً على 100 سؤال', 'Réussir 100 questions', 'Answer 100 correctly');
    case 'boss_slayer': return tr(lang, 'اهزم أول زعيم', 'Bats ton premier boss', 'Win your first Boss Battle');
    case 'speed_demon': return tr(lang, 'حقق 8+ في تحدي السرعة', 'Obtiens 8+ en Chrono', 'Score 8+ in Speed Run');
    case 'coin_collector': return tr(lang, 'اجمع 200 عملة', 'Accumule 200 pièces', 'Collect 200 coins');
    case 'shop_stylist': return tr(lang, 'اشترِ أول عنصر من المتجر', 'Achète un article', 'Buy your first shop item');
    default: return def.subtitleDarija;
  }
}

export function goalOptionLabel(xp: number, lang: AppLanguageCode): string {
  if (xp === 30) return tr(lang, '30 XP • خفيف', '30 XP • Léger', '30 XP • Casual');
  if (xp === 50) return tr(lang, '50 XP • منتظم', '50 XP • Régulier', '50 XP • Regular');
  if (xp === 100) return tr(lang, '100 XP • جاد', '100 XP • Sérieux', '100 XP • Serious');
  return `${xp} XP`;
}

export function pikoMoodLabel(mood: PikoMood, lang: AppLanguageCode): string {
  switch (mood) {
    case 'HAPPY': return tr(lang, 'سعيد', 'Content', 'Happy');
    case 'THINKING': return tr(lang, 'يفكر', 'Réfléchit', 'Thinking');
    case 'CELEBRATING': return tr(lang, 'يحتفل', 'Fête', 'Celebrating');
    case 'SURPRISED': return tr(lang, 'مندهش', 'Surpris', 'Surprised');
    case 'ENCOURAGING': return tr(lang, 'يشجعك', 'Encourage', 'Encouraging');
    case 'EXCITED': return tr(lang, 'متحمس', 'Excité', 'Excited');
  }
}

export function shopItemTitle(item: ShopItemDef, lang: AppLanguageCode): string {
  switch (item.id) {
    case 'crown': return tr(lang, 'تاج الذهب', "Couronne d'or", 'Gold Crown');
    case 'grad': return tr(lang, 'قبعة التخرج', 'Chapeau de diplômé', 'Scholar Cap');
    case 'wizard': return tr(lang, 'قبعة الساحر', 'Chapeau de sorcier', 'Wizard Hat');
    case 'star': return tr(lang, 'نجمة البطل', 'Étoile de héros', 'Hero Star');
    case 'emerald': return tr(lang, 'زمرد المغرب', 'Émeraude du Maroc', 'Morocco Emerald');
    case 'pink': return tr(lang, 'الوردي المشرق', 'Rose Sakura', 'Sakura Pink');
    case 'midnight': return tr(lang, 'الوضع الليلي', 'Nuit Sombre', 'Midnight Dark');
    case 'desert_gold': return tr(lang, 'ذهب الصحراء', 'Or du Sahara', 'Sahara Gold');
    case 'ocean': return tr(lang, 'بحر الأطلس', 'Océan Atlantique', 'Atlas Ocean');
    case 'sunset': return tr(lang, 'غروب مراكش', 'Coucher de Marrakech', 'Marrakech Sunset');
    case 'galaxy': return tr(lang, 'مجرة الرياضيات', 'Galaxie Math', 'Math Galaxy');
    case 'vip_imperial': return tr(lang, 'الإمبراطور الملكي VIP', 'Impérial Royal VIP', 'Imperial Crown VIP');
    case 'hearts_refill': return tr(lang, 'ملء 5 قلوب', 'Recharger 5 cœurs', 'Refill 5 Hearts');
    default: return item.titleAr;
  }
}

export function shopItemSubtitle(item: ShopItemDef, lang: AppLanguageCode): string {
  switch (item.id) {
    case 'crown': return tr(lang, 'تاج ذهبي لبيكو', 'Couronne dorée pour PIKO', 'Golden crown for PIKO');
    case 'grad': return tr(lang, 'قبعة باحث الرياضيات', 'Toque de mathématicien', 'Math scholar cap');
    case 'wizard': return tr(lang, 'قبعة ساحر الجبر', "Chapeau de mage d'algèbre", 'Algebra wizard hat');
    case 'star': return tr(lang, 'نجمة البطل المضيئة', 'Étoile brillante de héros', 'Glowing hero star');
    case 'emerald': return tr(lang, 'اللون الأخضر الكلاسيكي', 'Thème vert classique', 'Classic green road');
    case 'pink': return tr(lang, 'ثيم وردي لطيف ومشرق', 'Thème rose doux et lumineux', 'Sweet rose pink theme');
    case 'midnight': return tr(lang, 'وضع ليلي داكن ومريح للعين', 'Mode sombre élégant et reposant', 'Sleek dark midnight mode');
    case 'desert_gold': return tr(lang, 'ثيم ذهبي دافئ من وحي الصحراء', 'Thème doré inspiré du Sahara', 'Warm Moroccan Sahara gold');
    case 'ocean': return tr(lang, 'أزرق المحيط الهادئ', 'Thème bleu océan', 'Crisp ocean blue');
    case 'sunset': return tr(lang, 'غروب مرجاني دافئ', 'Thème corail chaleureux', 'Warm coral sunset');
    case 'galaxy': return tr(lang, 'ثيم المجرة البنفسجي', 'Thème cosmos violet', 'Violet cosmos theme');
    case 'vip_imperial': return tr(lang, 'ثيم أسطوري بالذهب والياقوت الأرجواني — حصري لأعضاء VIP', 'Thème légendaire or et améthyste — exclusif aux VIP', 'Legendary gold & royal amethyst — exclusive to VIP');
    case 'hearts_refill': return tr(lang, 'إعادة ملء القلوب فوراً', 'Recharge immédiate !', 'Instant full hearts!');
    default: return item.subtitleAr;
  }
}

export function missionTitle(mission: DailyMissionDef, lang: AppLanguageCode): string {
  switch (mission.id) {
    case 'lessons_2': return tr(lang, 'أكمل درسين اليوم', "Termine 2 leçons aujourd'hui", 'Complete 2 lessons today');
    case 'questions_10': return tr(lang, 'أجب عن 10 أسئلة', 'Réponds à 10 questions', 'Answer 10 questions');
    case 'reviews_2': return tr(lang, 'صحح خطأين في المراجعة', 'Corrige 2 erreurs', 'Fix 2 review mistakes');
    default: return mission.titleAr;
  }
}

export function bossName(boss: BossBattleDef, lang: AppLanguageCode): string {
  switch (boss.worldNumber) {
    case 1: return tr(lang, 'تنين الجمع', "Dragon de l'Addition", 'Sum Dragon');
    case 2: return tr(lang, 'أخطبوط الفاصلة', 'Pieuvre des Décimaux', 'Decimal Octopus');
    case 3: return tr(lang, 'فرعون الكسور', 'Pharaon des Fractions', 'Fraction Pharaoh');
    default: return boss.nameAr;
  }
}

export function bossRealm(boss: BossBattleDef, lang: AppLanguageCode): string {
  switch (boss.worldNumber) {
    case 1: return tr(lang, 'مملكة الجمع', "Royaume de l'Addition", 'Addition Kingdom');
    case 2: return tr(lang, 'ميناء الأعداد العشرية', 'Port des Décimaux', 'Decimal Harbor');
    case 3: return tr(lang, 'جزيرة الكسور', 'Île des Fractions', 'Fraction Island');
    default: return boss.realmEn;
  }
}

export function speedRunDifficulty(label: string, lang: AppLanguageCode): string {
  switch (label) {
    case 'Easy': return tr(lang, 'سهل', 'Facile', 'Easy');
    case 'Medium': return tr(lang, 'متوسط', 'Moyen', 'Medium');
    case 'Fast!': return tr(lang, 'سريع!', 'Rapide !', 'Fast!');
    case 'Pro!': return tr(lang, 'محترف!', 'Pro !', 'Pro!');
    default: return label;
  }
}
