import type { AchievementDef, MathLevel, MathWorld, PlacementQuestion } from './types';

export const WORLDS: MathWorld[] = [
  { number: 1, titleDarija: 'Addition Kingdom • L-7isab', titleFr: 'Arithmétique de base', subtitle: 'Addition, soustraction, ×, ÷, priorité', levelNumbers: [1, 2, 3, 4, 5], isAvailableInMvp: true },
  { number: 2, titleDarija: 'Decimal Harbor • L-Fasila', titleFr: 'Nombres décimaux', subtitle: 'Fasila, moqarana, +, −, ×, ÷', levelNumbers: [6, 7, 8, 9, 10], isAvailableInMvp: true },
  { number: 3, titleDarija: 'Fraction Island • L-Kousour', titleFr: 'Fractions & Pourcentages', subtitle: 'Kousour, ikhtizal, %, tanasub', levelNumbers: [11, 12, 13, 14, 15], isAvailableInMvp: true },
  { number: 4, titleDarija: 'Power Peaks • L-Qiwa', titleFr: 'Puissances & Racines', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 5, titleDarija: 'Algebra City • L-Jabr', titleFr: 'Algèbre', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 6, titleDarija: 'Geometry World • L-Handasa', titleFr: 'Géométrie', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 7, titleDarija: 'Equation Fortress • L-Mo3adalat', titleFr: 'Équations & Inéquations', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 8, titleDarija: 'Function Forest • D-Dawal', titleFr: 'Fonctions', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 9, titleDarija: 'Limit Ridge • N-Nihayat', titleFr: 'Limites & Continuité', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
  { number: 10, titleDarija: 'Calculus Galaxy • T-Takamol', titleFr: 'Dérivées & Intégrales', subtitle: 'Coming soon', levelNumbers: [], isAvailableInMvp: false },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  { code: 'first_lesson', title: 'Bidaya Zwinna', subtitleDarija: 'Kmmel awwal mostawa (Level 1)', xpBonus: 20 },
  { code: 'placement_done', title: 'Mssir L-Kharita', subtitleDarija: 'Saliti ikhtibar t-taqyeem', xpBonus: 20 },
  { code: 'world_1_master', title: 'Batal L-7isab', subtitleDarija: 'Master World 1 (Levels 1–5)', xpBonus: 50 },
  { code: 'world_2_master', title: 'Khabir L-Fasila', subtitleDarija: 'Master World 2 (Levels 6–10)', xpBonus: 60 },
  { code: 'world_3_master', title: 'Malik L-Kousour', subtitleDarija: 'Master World 3 (Levels 11–15)', xpBonus: 75 },
  { code: 'streak_3', title: 'Nar 3 Ayam', subtitleDarija: 'Hafed 3la streak dyal 3 ayam', xpBonus: 30 },
  { code: 'streak_7', title: 'Batal 7 Ayam', subtitleDarija: 'Hafed 3la streak dyal 7 ayam', xpBonus: 75 },
  { code: 'xp_250', title: 'Najm 250 XP', subtitleDarija: 'Jma3 250 XP f l-majmou3', xpBonus: 35 },
  { code: 'review_hero', title: 'Mouraji3 Dki', subtitleDarija: 'Salla7 awwal khata2 f Review', xpBonus: 15 },
  { code: 'answers_100', title: '100 Jawab S7i7', subtitleDarija: 'Jawb s7i7 3la 100 so2al', xpBonus: 80 },
  { code: 'boss_slayer', title: 'Qahir L-Boss', subtitleDarija: 'Rba7 awwal Boss Battle', xpBonus: 60 },
  { code: 'speed_demon', title: 'Sari3 L-7isab', subtitleDarija: 'Jib 8+ f Speed Run', xpBonus: 45 },
  { code: 'coin_collector', title: 'Jam3 D-Dahab', subtitleDarija: 'Jma3 200 coins f r-rasid', xpBonus: 30 },
  { code: 'shop_stylist', title: 'Style PIKO', subtitleDarija: 'Chri awwal item mn Shop', xpBonus: 25 },
];

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  { id: 'pt_1', targetLevel: 1, termFr: 'Addition', promptDarija: 'N-bdaw sahla! Ch7al kat-sawi 18 + 14 ?', expression: '18 + 14 = ?', options: ['28', '32', '34', '36'], correctAnswer: '32', explanationDarija: '18 + 10 = 28, w zid 4 = 32.' },
  { id: 'pt_2', targetLevel: 3, termFr: 'Multiplication', promptDarija: 'Ch7al kat-sawi 8 × 7 ?', expression: '8 × 7 = ?', options: ['48', '54', '56', '63'], correctAnswer: '56', explanationDarija: '8 × 7 = 56.' },
  { id: 'pt_3', targetLevel: 5, termFr: 'Priorité des opérations', promptDarija: 'Radd balek l-tartib! 4 + 3 × 5 = ?', expression: '4 + 3 × 5', options: ['35', '19', '23', '15'], correctAnswer: '19', explanationDarija: 'D-darb qbel l-jam3: 3 × 5 = 15, ba3d 4 + 15 = 19.' },
  { id: 'pt_4', targetLevel: 7, termFr: 'Nombres décimaux', promptDarija: 'Chmen 3adad kber: 4,7 awla 4,38 ?', expression: '4,7  vs  4,38', options: ['4,7', '4,38', 'Égaux (=)'], correctAnswer: '4,7', explanationDarija: '4,7 = 4,70, w 70 > 38.' },
  { id: 'pt_5', targetLevel: 9, termFr: 'Multiplication décimale', promptDarija: 'Ch7al kat-sawi 2,5 × 0,4 ?', expression: '2,5 × 0,4', options: ['10', '1', '0,1', '0,8'], correctAnswer: '1', explanationDarija: '25 × 4 = 100, m3a jouj arqam ba3d l-fasila → 1,00 = 1.' },
  { id: 'pt_6', targetLevel: 11, termFr: 'Fractions', promptDarija: 'Ch7al hiya 3/4 mn 20 ?', expression: '3/4 × 20', options: ['12', '15', '16', '10'], correctAnswer: '15', explanationDarija: '20 ÷ 4 = 5, w 5 × 3 = 15.' },
  { id: 'pt_7', targetLevel: 14, termFr: 'Pourcentages', promptDarija: 'Solde −20% 3la 250 DH. Ch7al hiya t-takhfid?', expression: '20% de 250 DH', options: ['25 DH', '40 DH', '50 DH', '60 DH'], correctAnswer: '50 DH', explanationDarija: '10% mn 250 = 25 → 20% = 50 DH.' },
  { id: 'pt_8', targetLevel: 15, termFr: 'Proportionnalité', promptDarija: '3 kg b 24 DH. Ch7al taman dyal 5 kg?', expression: '3 → 24 | 5 → ?', options: ['35 DH', '40 DH', '42 DH', '45 DH'], correctAnswer: '40 DH', explanationDarija: '1 kg = 8 DH → 5 × 8 = 40 DH!' },
];

export const MVP_LEVELS: MathLevel[] = [
  // World 1
  {
    number: 1, worldNumber: 1, titleDarija: 'L-Jam3 (Addition)', termFr: 'Addition', symbol: '+',
    introDarija: 'L-jam3 houwa fach kan-zidou raqm 3la raqm bach n-3rfou l-majmou3.',
    keyRuleTitle: 'Qaa3ida: La somme', keyRuleFormula: 'a + b = b + a', tipDarija: 'Bda mn raqm l-kbir!',
    examples: [
      { titleDarija: 'Complément à 10', expression: '8 + 7', steps: ['8 + 2 = 10', '7 = 2 + 5', '10 + 5 = 15'], result: '15' },
      { titleDarija: 'Jam3 b d-dirham', expression: '24 DH + 18 DH', steps: ['20 + 10 = 30', '4 + 8 = 12', '30 + 12 = 42 DH'], result: '42' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l1_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: 'Ch7al kat-sawi 9 + 6 ?', expression: '9 + 6 = ?', termFr: 'Addition', options: ['13', '14', '15', '16'], correctAnswer: '15', explanationDarija: '9 + 1 = 10, 10 + 5 = 15!', xpReward: 10 },
      { id: 'l1_p2', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '17 + 15 = ?', expression: '17 + 15 = ?', termFr: 'La somme', correctAnswer: '32', explanationDarija: '20 + 12 = 32.', xpReward: 10 },
      { id: 'l1_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '35 + 17 = ?', expression: '35 + 17 = ?', termFr: "Problème d'addition", options: ['42 DH', '52 DH', '53 DH', '48 DH'], correctAnswer: '52 DH', acceptedAlternatives: ['52'], explanationDarija: '35 + 15 + 2 = 52 DH!', xpReward: 15 },
      { id: 'l1_tf1', stage: 'CHALLENGE', type: 'TRUE_FALSE', promptDarija: 'Vrai ou Faux?', expression: '18 + 25 = 43', termFr: 'Vrai ou Faux', options: ['Vrai (صحيح)', 'Faux (خطأ)'], correctAnswer: 'Vrai (صحيح)', explanationDarija: '18 + 25 = 43.', xpReward: 12 },
      { id: 'l1_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '48 + 26 = ?', expression: '48 + 26 = ?', termFr: 'Addition', correctAnswer: '74', explanationDarija: '50 + 24 = 74!', xpReward: 15 },
      { id: 'l1_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '120 + 45 = ?', expression: '120 + 45 = ?', termFr: 'Addition', options: ['155', '160', '165', '175'], correctAnswer: '165', explanationDarija: '120 + 40 + 5 = 165.', xpReward: 15 },
    ],
  },
  {
    number: 2, worldNumber: 1, titleDarija: 'T-Tar7 (Soustraction)', termFr: 'Soustraction', symbol: '−',
    introDarija: 'T-tar7 houwa fach kan-nqsou raqm mn raqm akhor.',
    keyRuleTitle: 'Qaa3ida: La différence', keyRuleFormula: 'a − b = c  ⟺  c + b = a', tipDarija: 'Jma3 natija m3a raqm li nqsti!',
    examples: [
      { titleDarija: 'Saut', expression: '42 − 15', steps: ['42 − 10 = 32', '32 − 5 = 27'], result: '27' },
      { titleDarija: '100 DH', expression: '100 − 37', steps: ['37 + 3 = 40', '40 + 60 = 100', '3 + 60 = 63'], result: '63' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l2_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '23 − 8 = ?', expression: '23 − 8 = ?', termFr: 'Soustraction', options: ['14', '15', '16', '17'], correctAnswer: '15', explanationDarija: '23 − 3 − 5 = 15.', xpReward: 10 },
      { id: 'l2_p2', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '50 − 19 = ?', expression: '50 − 19 = ?', termFr: 'La différence', correctAnswer: '31', explanationDarija: '50 − 20 + 1 = 31.', xpReward: 10 },
      { id: 'l2_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '100 − 46 = ?', expression: '100 − 46 = ?', termFr: 'Problème de soustraction', options: ['44 DH', '54 DH', '56 DH', '64 DH'], correctAnswer: '54 DH', acceptedAlternatives: ['54'], explanationDarija: '46 + 54 = 100 DH!', xpReward: 15 },
      { id: 'l2_fb1', stage: 'CHALLENGE', type: 'FILL_BLANK', promptDarija: '40 − [ ___ ] = 17', expression: '40 − [ ___ ] = 17', termFr: 'Nombre manquant', correctAnswer: '23', explanationDarija: '40 − 17 = 23!', xpReward: 15 },
      { id: 'l2_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '84 − 37 = ?', expression: '84 − 37 = ?', termFr: 'Soustraction', correctAnswer: '47', explanationDarija: '84 − 30 − 7 = 47.', xpReward: 15 },
      { id: 'l2_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: 'a − 14 = 29', expression: 'a − 14 = 29', termFr: 'Vérification', options: ['15', '33', '43', '45'], correctAnswer: '43', explanationDarija: '29 + 14 = 43!', xpReward: 15 },
    ],
  },
  {
    number: 3, worldNumber: 1, titleDarija: 'D-Darb (Multiplication)', termFr: 'Multiplication', symbol: '×',
    introDarija: 'D-darb houwa jam3 mkerrer.',
    keyRuleTitle: 'Qaa3ida: Le produit', keyRuleFormula: 'a × b = b × a | a × 0 = 0 | a × 1 = a', tipDarija: '9arreb l-a3dad!',
    examples: [
      { titleDarija: 'Mafhoum d-darb', expression: '6 × 4', steps: ['6 + 6 = 12', '12 + 12 = 24'], result: '24' },
      { titleDarija: 'Décomposition', expression: '14 × 3', steps: ['10 × 3 = 30', '4 × 3 = 12', '30 + 12 = 42'], result: '42' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l3_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '7 × 8 = ?', expression: '7 × 8 = ?', termFr: 'Multiplication', options: ['48', '54', '56', '64'], correctAnswer: '56', explanationDarija: '7 × 8 = 56.', xpReward: 10 },
      { id: 'l3_p2', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '13 × 4 = ?', expression: '13 × 4 = ?', termFr: 'Le produit', correctAnswer: '52', explanationDarija: '40 + 12 = 52.', xpReward: 10 },
      { id: 'l3_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '9 × 6 = ?', expression: '9 × 6 = ?', termFr: 'Problème', options: ['45', '54', '56', '63'], correctAnswer: '54', explanationDarija: '60 − 6 = 54.', xpReward: 15 },
      { id: 'l3_mp1', stage: 'CHALLENGE', type: 'MATCH_PAIRS', promptDarija: 'Associe les paires', expression: 'Table de ×', termFr: 'Associer', pairs: [['6 × 3', '18'], ['4 × 7', '28'], ['9 × 5', '45']], correctAnswer: 'matched', explanationDarija: '6×3 = 18, 4×7 = 28, 9×5 = 45.', xpReward: 20 },
      { id: 'l3_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '16 × 5 = ?', expression: '16 × 5 = ?', termFr: 'Multiplication', correctAnswer: '80', explanationDarija: '8 × 10 = 80.', xpReward: 15 },
      { id: 'l3_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '24 × 0 + 12 × 1', expression: '24 × 0 + 12 × 1', termFr: 'Propriétés', options: ['0', '12', '24', '36'], correctAnswer: '12', explanationDarija: '0 + 12 = 12.', xpReward: 15 },
    ],
  },
  {
    number: 4, worldNumber: 1, titleDarija: 'L-Qisma (Division)', termFr: 'Division', symbol: '÷',
    introDarija: 'L-qisma kat-3ni n-farqou b t-tasawi.',
    keyRuleTitle: 'Qaa3ida: Le quotient', keyRuleFormula: 'a ÷ b = c  ⟺  c × b = a  (b ≠ 0)', tipDarija: 'b ≠ 0!',
    examples: [
      { titleDarija: 'Partage', expression: '24 ÷ 6', steps: ['4 × 6 = 24'], result: '4' },
      { titleDarija: 'Reste', expression: '17 ÷ 5', steps: ['5 × 3 = 15', '17 − 15 = 2'], result: '3 (reste 2)' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l4_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '36 ÷ 6 = ?', expression: '36 ÷ 6 = ?', termFr: 'Division', options: ['5', '6', '7', '8'], correctAnswer: '6', explanationDarija: '6 × 6 = 36.', xpReward: 10 },
      { id: 'l4_p2', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '72 ÷ 8 = ?', expression: '72 ÷ 8 = ?', termFr: 'Le quotient', correctAnswer: '9', explanationDarija: '8 × 9 = 72.', xpReward: 10 },
      { id: 'l4_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '85 ÷ 5 = ?', expression: '85 ÷ 5 = ?', termFr: 'Problème de division', options: ['15 DH', '16 DH', '17 DH', '18 DH'], correctAnswer: '17 DH', acceptedAlternatives: ['17'], explanationDarija: '10 + 7 = 17 DH.', xpReward: 15 },
      { id: 'l4_fm1', stage: 'CHALLENGE', type: 'FIND_MISTAKE', promptDarija: "Trouve l'erreur", expression: '50 ÷ 5 + 3 = ?', termFr: "Trouver l'erreur", options: ['50 ÷ 5 = 10', '50 ÷ 5 = 5', '10 + 3 = 13'], correctAnswer: '50 ÷ 5 = 5', explanationDarija: '50 ÷ 5 = 10 (not 5!).', xpReward: 15 },
      { id: 'l4_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: 'Reste 29 ÷ 4', expression: '29 ÷ 4 → reste ?', termFr: 'Division euclidienne', correctAnswer: '1', explanationDarija: '4 × 7 = 28 → reste 1.', xpReward: 15 },
      { id: 'l4_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '96 ÷ 4 = ?', expression: '96 ÷ 4 = ?', termFr: 'Division', options: ['22', '23', '24', '26'], correctAnswer: '24', explanationDarija: '20 + 4 = 24.', xpReward: 15 },
    ],
  },
  {
    number: 5, worldNumber: 1, titleDarija: 'Tartib L-3amaliyat', termFr: 'Priorité des opérations', symbol: '( )',
    introDarija: 'PEMDAS: aqwas, darb/qisma, jam3/tar7.',
    keyRuleTitle: 'Tartib (PEMDAS)', keyRuleFormula: '1. ( ) → 2. × et ÷ → 3. + et −', tipDarija: '× et ÷ qbel + et −!',
    examples: [
      { titleDarija: 'Sans parenthèses', expression: '2 + 3 × 4', steps: ['3 × 4 = 12', '2 + 12 = 14'], result: '14' },
      { titleDarija: 'Avec parenthèses', expression: '(2 + 3) × 4', steps: ['2 + 3 = 5', '5 × 4 = 20'], result: '20' },
    ],
    xpBonus: 40,
    exercises: [
      { id: 'l5_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '5 + 4 × 3 = ?', expression: '5 + 4 × 3 = ?', termFr: 'Priorité', options: ['27', '17', '12', '19'], correctAnswer: '17', explanationDarija: '5 + 12 = 17.', xpReward: 10 },
      { id: 'l5_p2', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '(10 − 4) × 3 = ?', expression: '(10 − 4) × 3 = ?', termFr: 'Parenthèses', correctAnswer: '18', explanationDarija: '6 × 3 = 18.', xpReward: 10 },
      { id: 'l5_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '20 − 12 ÷ 3 + 2', expression: '20 − 12 ÷ 3 + 2', termFr: 'Priorité des opérations', options: ['18', '14', '4', '16'], correctAnswer: '18', explanationDarija: '20 − 4 + 2 = 18.', xpReward: 15 },
      { id: 'l5_as1', stage: 'CHALLENGE', type: 'ARRANGE_STEPS', promptDarija: 'Ordonne les étapes', expression: '3 + 4 × (5 − 2)', termFr: 'Ordonner les étapes', orderedSteps: ['5 − 2 = 3', '4 × 3 = 12', '3 + 12 = 15'], correctAnswer: '5 − 2 = 3|4 × 3 = 12|3 + 12 = 15', explanationDarija: 'Parenthèses → × → +.', xpReward: 20 },
      { id: 'l5_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '2 × (8 + 5) − 6', expression: '2 × (8 + 5) − 6', termFr: 'Priorité', correctAnswer: '20', explanationDarija: '2 × 13 − 6 = 20.', xpReward: 20 },
      { id: 'l5_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '18 ÷ 3 × 2', expression: '18 ÷ 3 × 2', termFr: 'Gauche à droite', options: ['3', '6', '12', '9'], correctAnswer: '12', explanationDarija: '6 × 2 = 12.', xpReward: 20 },
    ],
  },
  // World 2
  {
    number: 6, worldNumber: 2, titleDarija: 'L-Fasila (Décimaux)', termFr: 'Notation décimale', symbol: '0,5',
    introDarija: 'Partie entière et partie décimale.',
    keyRuleTitle: 'Les rangs', keyRuleFormula: '12,34 → 12 | 3 (dixièmes) | 4 (centièmes)', tipDarija: '2,5 = 2,50',
    examples: [
      { titleDarija: 'Lire un décimal', expression: '4,75', steps: ['4 unités', '7 dixièmes', '5 centièmes'], result: '4 unités et 75 centièmes' },
      { titleDarija: 'Zéro inutile', expression: '3,4 = 3,40', steps: ['4 dixièmes = 40 centièmes'], result: 'Égaux (=)' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l6_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: 'Dixièmes dans 15,82', expression: '15,82', termFr: 'Dixièmes', options: ['1', '5', '8', '2'], correctAnswer: '8', explanationDarija: '8 est le chiffre des dixièmes.', xpReward: 10 },
      { id: 'l6_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '2,5 = ?', expression: '2,5 = ?', termFr: 'Zéros inutiles', options: ['2,05', '2,50', '25,0', '0,25'], correctAnswer: '2,50', explanationDarija: '2,5 = 2,50.', xpReward: 10 },
      { id: 'l6_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '7 + 3/10 + 5/100', expression: '7 + 0,3 + 0,05', termFr: 'Décomposition', options: ['7,35', '7,53', '7,035', '73,5'], correctAnswer: '7,35', acceptedAlternatives: ['7.35'], explanationDarija: '7,35.', xpReward: 15 },
      { id: 'l6_tf1', stage: 'CHALLENGE', type: 'TRUE_FALSE', promptDarija: 'Vrai ou Faux?', expression: '2,5 = 2,50', termFr: 'Vrai ou Faux', options: ['Vrai (صحيح)', 'Faux (خطأ)'], correctAnswer: 'Vrai (صحيح)', explanationDarija: '2,5 = 2,50.', xpReward: 12 },
      { id: 'l6_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '3 + 0,4 = ?', expression: '3 + 0,4 = ?', termFr: 'Notation décimale', correctAnswer: '3.4', acceptedAlternatives: ['3,4'], explanationDarija: '3,4.', xpReward: 15 },
      { id: 'l6_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: 'Rang de 9 dans 0,09', expression: '0,09', termFr: 'Centièmes', options: ['Unités', 'Dixièmes', 'Centièmes', 'Millièmes'], correctAnswer: 'Centièmes', explanationDarija: 'Centièmes (9/100).', xpReward: 15 },
    ],
  },
  {
    number: 7, worldNumber: 2, titleDarija: 'Moqarana (Comparer)', termFr: 'Comparer les décimaux', symbol: '<',
    introDarija: 'Ajoute des zéros pour comparer.',
    keyRuleTitle: 'Comparaison', keyRuleFormula: '3,2 = 3,20 > 3,15', tipDarija: '3,9 = 3,90 > 3,45.',
    examples: [
      { titleDarija: 'Comparaison', expression: '4,8 vs 4,25', steps: ['4,80 vs 4,25', '80 > 25'], result: '4,8 > 4,25' },
      { titleDarija: 'Entre 0 et 1', expression: '0,07 vs 0,7', steps: ['0,7 = 0,70', '07 < 70'], result: '0,07 < 0,7' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l7_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '5,6 ? 5,45', expression: '5,6  ?  5,45', termFr: 'Comparaison', options: ['5,6', '5,45', 'Égaux (=)'], correctAnswer: '5,6', explanationDarija: '5,60 > 5,45.', xpReward: 10 },
      { id: 'l7_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: 'Plus petit ?', expression: 'Min ?', termFr: 'Ordre croissant', options: ['0,5', '0,05', '0,15', '0,55'], correctAnswer: '0,05', explanationDarija: '0,05.', xpReward: 10 },
      { id: 'l7_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '2,3 < ? < 2,4', expression: '2,3 < ? < 2,4', termFr: 'Intercalation', options: ['2,29', '2,35', '2,41', '2,03'], correctAnswer: '2,35', explanationDarija: '2,30 < 2,35 < 2,40.', xpReward: 15 },
      { id: 'l7_fb1', stage: 'CHALLENGE', type: 'FILL_BLANK', promptDarija: '3,4 + [ ___ ] = 5,0', expression: '3,4 + [ ___ ] = 5,0', termFr: 'Nombre manquant', correctAnswer: '1.6', acceptedAlternatives: ['1,6'], explanationDarija: '5,0 − 3,4 = 1,6.', xpReward: 15 },
      { id: 'l7_m1', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '7,08 ___ 7,8', expression: '7,08 ___ 7,8', termFr: 'Comparaison', options: ['<', '>', '='], correctAnswer: '<', explanationDarija: '7,08 < 7,80.', xpReward: 15 },
      { id: 'l7_m2', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: 'Arrondi de 6,8', expression: 'Arrondi de 6,8', termFr: 'Arrondi', correctAnswer: '7', explanationDarija: '8 ≥ 5 → 7.', xpReward: 15 },
    ],
  },
  {
    number: 8, worldNumber: 2, titleDarija: 'Jam3 w Tar7 b L-Fasila', termFr: 'Addition & Soustraction décimales', symbol: '+/−',
    introDarija: 'Aligne les virgules!',
    keyRuleTitle: 'Aligner les virgules', keyRuleFormula: '12,50 + 3,75 = 16,25', tipDarija: '5 − 1,4 = 5,0 − 1,4 = 3,6.',
    examples: [
      { titleDarija: 'Addition', expression: '3,4 + 1,85', steps: ['3,40 + 1,85'], result: '5,25' },
      { titleDarija: 'Soustraction', expression: '10,00 − 2,35', steps: ['10 − 2 = 8', '8 − 0,35 = 7,65'], result: '7,65' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l8_p1', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '2,5 + 1,3 = ?', expression: '2,5 + 1,3 = ?', termFr: 'Addition décimale', correctAnswer: '3.8', acceptedAlternatives: ['3,8'], explanationDarija: '3,8.', xpReward: 10 },
      { id: 'l8_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '5,0 − 1,6 = ?', expression: '5,0 − 1,6 = ?', termFr: 'Soustraction décimale', options: ['3,4', '3,6', '4,4', '4,6'], correctAnswer: '3,4', acceptedAlternatives: ['3.4'], explanationDarija: '3,4.', xpReward: 10 },
      { id: 'l8_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '12,50 + 4,75', expression: '12,50 + 4,75', termFr: 'Problème (DH)', options: ['16,25 DH', '17,25 DH', '17,15 DH', '16,75 DH'], correctAnswer: '17,25 DH', acceptedAlternatives: ['17.25', '17,25'], explanationDarija: '17,25 DH.', xpReward: 15 },
      { id: 'l8_mp1', stage: 'CHALLENGE', type: 'MATCH_PAIRS', promptDarija: 'Associe les paires', expression: 'Décimaux +/−', termFr: 'Associer', pairs: [['1,5 + 2,5', '4'], ['5 − 1,2', '3,8'], ['0,6 + 0,7', '1,3']], correctAnswer: 'matched', explanationDarija: '4, 3,8, 1,3.', xpReward: 20 },
      { id: 'l8_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '8,40 − 2,75 = ?', expression: '8,40 − 2,75 = ?', termFr: 'Soustraction décimale', correctAnswer: '5.65', acceptedAlternatives: ['5,65'], explanationDarija: '5,65.', xpReward: 15 },
      { id: 'l8_m2', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '6,25 + 3,75 = ?', expression: '6,25 + 3,75 = ?', termFr: 'Addition décimale', correctAnswer: '10', acceptedAlternatives: ['10,0', '10.0', '10,00'], explanationDarija: '10.', xpReward: 15 },
    ],
  },
  {
    number: 9, worldNumber: 2, titleDarija: 'Darb b L-Fasila', termFr: 'Multiplication décimale', symbol: '×,',
    introDarija: 'Multiplie puis replace la virgule.',
    keyRuleTitle: '× 10, 100', keyRuleFormula: '× 10 → droite 1 | × 100 → droite 2', tipDarija: '0,2 × 0,3 = 0,06.',
    examples: [
      { titleDarija: '× 10', expression: '3,45 × 10', steps: ['Déplace à droite'], result: '34,5' },
      { titleDarija: 'Deux décimaux', expression: '0,4 × 0,5', steps: ['4 × 5 = 20', '2 décimales'], result: '0,2' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l9_p1', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '4,2 × 10 = ?', expression: '4,2 × 10 = ?', termFr: 'Multiplier par 10', correctAnswer: '42', explanationDarija: '42.', xpReward: 10 },
      { id: 'l9_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '0,3 × 0,4 = ?', expression: '0,3 × 0,4 = ?', termFr: 'Multiplication décimale', options: ['1,2', '0,12', '0,012', '12'], correctAnswer: '0,12', acceptedAlternatives: ['0.12'], explanationDarija: '0,12.', xpReward: 10 },
      { id: 'l9_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '12,5 × 4 = ?', expression: '12,5 × 4 = ?', termFr: 'Problème', options: ['48 DH', '50 DH', '52 DH', '45 DH'], correctAnswer: '50 DH', acceptedAlternatives: ['50'], explanationDarija: '50 DH.', xpReward: 15 },
      { id: 'l9_fm1', stage: 'CHALLENGE', type: 'FIND_MISTAKE', promptDarija: "Trouve l'erreur", expression: '0,4 × 0,5 = ?', termFr: "Trouver l'erreur", options: ['4 × 5 = 20', '0,4 × 0,5 = 0,20', '0,4 × 0,5 = 2,0'], correctAnswer: '0,4 × 0,5 = 2,0', explanationDarija: '0,20 (= 0,2).', xpReward: 15 },
      { id: 'l9_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '0,07 × 100 = ?', expression: '0,07 × 100 = ?', termFr: 'Multiplier par 100', correctAnswer: '7', explanationDarija: '7.', xpReward: 15 },
      { id: 'l9_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '2,5 × 0,2 = ?', expression: '2,5 × 0,2 = ?', termFr: 'Multiplication décimale', options: ['5', '0,5', '0,05', '2,7'], correctAnswer: '0,5', acceptedAlternatives: ['0.5', '0.50', '0,50'], explanationDarija: '0,5.', xpReward: 15 },
    ],
  },
  {
    number: 10, worldNumber: 2, titleDarija: 'Qisma b L-Fasila', termFr: 'Division décimale', symbol: '÷,',
    introDarija: '÷ 10 décale la virgule à gauche.',
    keyRuleTitle: '÷ 10, 100', keyRuleFormula: '÷ 10 → gauche 1 | 6 ÷ 0,5 = 60 ÷ 5 = 12', tipDarija: '÷ 0,5 = × 2.',
    examples: [
      { titleDarija: '÷ 10', expression: '45,6 ÷ 10', steps: ['Déplace à gauche'], result: '4,56' },
      { titleDarija: 'Par un décimal', expression: '8 ÷ 0,2', steps: ['80 ÷ 2'], result: '40' },
    ],
    xpBonus: 45,
    exercises: [
      { id: 'l10_p1', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '32 ÷ 10 = ?', expression: '32 ÷ 10 = ?', termFr: 'Diviser par 10', correctAnswer: '3.2', acceptedAlternatives: ['3,2'], explanationDarija: '3,2.', xpReward: 10 },
      { id: 'l10_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '10 ÷ 0,5 = ?', expression: '10 ÷ 0,5 = ?', termFr: 'Division décimale', options: ['5', '20', '15', '2'], correctAnswer: '20', explanationDarija: '20.', xpReward: 10 },
      { id: 'l10_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '15 ÷ 4 = ?', expression: '15 ÷ 4 = ?', termFr: 'Quotient décimal', options: ['3,25 DH', '3,50 DH', '3,75 DH', '4,25 DH'], correctAnswer: '3,75 DH', acceptedAlternatives: ['3.75', '3,75'], explanationDarija: '3,75 DH.', xpReward: 15 },
      { id: 'l10_as1', stage: 'CHALLENGE', type: 'ARRANGE_STEPS', promptDarija: 'Ordonne les étapes', expression: '6,4 ÷ 0,8', termFr: 'Ordonner les étapes', orderedSteps: ['6,4 × 10 = 64', '0,8 × 10 = 8', '64 ÷ 8 = 8'], correctAnswer: '6,4 × 10 = 64|0,8 × 10 = 8|64 ÷ 8 = 8', explanationDarija: '64 ÷ 8 = 8.', xpReward: 20 },
      { id: 'l10_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '6,4 ÷ 0,8 = ?', expression: '6,4 ÷ 0,8 = ?', termFr: 'Division décimale', correctAnswer: '8', explanationDarija: '8.', xpReward: 20 },
      { id: 'l10_m2', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '125 ÷ 100 = ?', expression: '125 ÷ 100 = ?', termFr: 'Diviser par 100', correctAnswer: '1.25', acceptedAlternatives: ['1,25'], explanationDarija: '1,25.', xpReward: 20 },
    ],
  },
  // World 3
  {
    number: 11, worldNumber: 3, titleDarija: 'Fhem L-Kousour (Fractions)', termFr: 'Comprendre les fractions', symbol: '½',
    introDarija: 'a/b: a numérateur, b dénominateur.',
    keyRuleTitle: 'Numérateur / Dénominateur', keyRuleFormula: '3/4 = 0,75', tipDarija: 'Pizza de 4 parts.',
    examples: [
      { titleDarija: 'Moitié', expression: '1/2 = 0,5', steps: ['1 ÷ 2 = 0,5'], result: '0,5' },
      { titleDarija: '3/4', expression: '3/4', steps: ['1/4 = 0,25', '3 × 0,25 = 0,75'], result: '0,75' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l11_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: 'Dénominateur de 5/8', expression: '5 / 8', termFr: 'Dénominateur', options: ['5', '8', '13', '3'], correctAnswer: '8', explanationDarija: '8.', xpReward: 10 },
      { id: 'l11_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '1 − 2/5 = ?', expression: '1 − 2/5 = ?', termFr: 'Complément à 1', options: ['1/5', '2/5', '3/5', '4/5'], correctAnswer: '3/5', explanationDarija: '5/5 − 2/5 = 3/5.', xpReward: 10 },
      { id: 'l11_c1', stage: 'CHALLENGE', type: 'NUMERIC_INPUT', promptDarija: '1/4 × 20 = ?', expression: '1/4 × 20 = ?', termFr: "Fraction d'un nombre", correctAnswer: '5', explanationDarija: '20 ÷ 4 = 5.', xpReward: 15 },
      { id: 'l11_tf1', stage: 'CHALLENGE', type: 'TRUE_FALSE', promptDarija: 'Vrai ou Faux?', expression: '3/4 = 0,75', termFr: 'Vrai ou Faux', options: ['Vrai (صحيح)', 'Faux (خطأ)'], correctAnswer: 'Vrai (صحيح)', explanationDarija: '3/4 = 0,75.', xpReward: 12 },
      { id: 'l11_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '3/4 × 12 = ?', expression: '3/4 × 12 = ?', termFr: "Fraction d'un nombre", correctAnswer: '9', explanationDarija: '3 × 3 = 9.', xpReward: 15 },
      { id: 'l11_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '1/4 = ?', expression: '1/4 = ?', termFr: 'Écriture décimale', options: ['0,2', '0,25', '0,4', '0,5'], correctAnswer: '0,25', acceptedAlternatives: ['0.25'], explanationDarija: '0,25.', xpReward: 15 },
    ],
  },
  {
    number: 12, worldNumber: 3, titleDarija: 'Ikhtizal (Simplifier)', termFr: 'Fractions équivalentes', symbol: '≈',
    introDarija: 'Divise haut et bas par le même nombre.',
    keyRuleTitle: 'Simplification', keyRuleFormula: '(a ÷ k) / (b ÷ k) = a / b', tipDarija: 'Cherche le PGCD!',
    examples: [
      { titleDarija: 'Par 2', expression: '4/6', steps: ['4 ÷ 2 = 2', '6 ÷ 2 = 3'], result: '2/3' },
      { titleDarija: 'Par 3', expression: '6/9', steps: ['6 ÷ 3 = 2', '9 ÷ 3 = 3'], result: '2/3' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l12_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '6/8 = ?', expression: '6/8 = ?', termFr: 'Simplifier', options: ['2/3', '3/4', '1/2', '3/8'], correctAnswer: '3/4', explanationDarija: '3/4.', xpReward: 10 },
      { id: 'l12_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '1/2 = ?', expression: '1/2 = ?', termFr: 'Équivalence', options: ['3/5', '4/8', '2/6', '5/12'], correctAnswer: '4/8', explanationDarija: '4/8 = 1/2.', xpReward: 10 },
      { id: 'l12_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '15/20 = ?', expression: '15/20 = ?', termFr: 'Irréductible', options: ['3/4', '5/4', '3/5', '1/4'], correctAnswer: '3/4', explanationDarija: '3/4.', xpReward: 15 },
      { id: 'l12_fb1', stage: 'CHALLENGE', type: 'FILL_BLANK', promptDarija: '1/2 = [ ___ ] / 10', expression: '1/2 = [ ___ ] / 10', termFr: 'Fraction équivalente', correctAnswer: '5', explanationDarija: '1 × 5 = 5.', xpReward: 15 },
      { id: 'l12_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '2/3 = x/12', expression: '2/3 = x/12', termFr: 'Fraction équivalente', correctAnswer: '8', explanationDarija: '2 × 4 = 8.', xpReward: 15 },
      { id: 'l12_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '12/18 = ?', expression: '12/18 = ?', termFr: 'Simplifier', options: ['2/3', '3/4', '4/6', '1/2'], correctAnswer: '2/3', explanationDarija: '2/3.', xpReward: 15 },
    ],
  },
  {
    number: 13, worldNumber: 3, titleDarija: '3amaliyat 3la L-Kousour', termFr: 'Opérations sur les fractions', symbol: 'a/b',
    introDarija: 'Même dénominateur pour + et −.',
    keyRuleTitle: '+ et ×', keyRuleFormula: 'a/c + b/c = (a+b)/c | (a/b)×(c/d) = (a×c)/(b×d)', tipDarija: 'Dénominateur commun!',
    examples: [
      { titleDarija: 'Addition', expression: '1/2 + 1/4', steps: ['2/4 + 1/4 = 3/4'], result: '3/4' },
      { titleDarija: 'Multiplication', expression: '2/3 × 3/5', steps: ['6/15 = 2/5'], result: '2/5' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l13_p1', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '2/7 + 3/7 = ?', expression: '2/7 + 3/7 = ?', termFr: 'Addition de fractions', options: ['5/14', '5/7', '6/7', '1/7'], correctAnswer: '5/7', explanationDarija: '5/7.', xpReward: 10 },
      { id: 'l13_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '1/2 + 1/4 = ?', expression: '1/2 + 1/4 = ?', termFr: 'Même dénominateur', options: ['2/6', '3/4', '2/4', '1/8'], correctAnswer: '3/4', explanationDarija: '3/4.', xpReward: 10 },
      { id: 'l13_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '2/3 × 1/4 = ?', expression: '2/3 × 1/4 = ?', termFr: 'Multiplication', options: ['1/6', '2/7', '3/12', '1/3'], correctAnswer: '1/6', explanationDarija: '2/12 = 1/6.', xpReward: 15 },
      { id: 'l13_mp1', stage: 'CHALLENGE', type: 'MATCH_PAIRS', promptDarija: 'Associe les paires', expression: 'Fractions +/−', termFr: 'Associer', pairs: [['1/2 + 1/2', '1'], ['1/4 + 1/4', '1/2'], ['3/5 − 1/5', '2/5']], correctAnswer: 'matched', explanationDarija: '1, 1/2, 2/5.', xpReward: 20 },
      { id: 'l13_m1', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '5/6 − 1/3 = ?', expression: '5/6 − 1/3 = ?', termFr: 'Soustraction', options: ['4/3', '1/2', '4/6', '2/6'], correctAnswer: '1/2', explanationDarija: '3/6 = 1/2.', xpReward: 15 },
      { id: 'l13_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '1/2 ÷ 1/4 = ?', expression: '1/2 ÷ 1/4 = ?', termFr: 'Division de fractions', options: ['1/8', '1/2', '2', '4'], correctAnswer: '2', explanationDarija: '1/2 × 4 = 2.', xpReward: 20 },
    ],
  },
  {
    number: 14, worldNumber: 3, titleDarija: 'N-Nisba L-Mi2awiya (%)', termFr: 'Pourcentages', symbol: '%',
    introDarija: 'p% signifie sur 100.',
    keyRuleTitle: 'p% de N', keyRuleFormula: 'p% de N = (p ÷ 100) × N', tipDarija: '10% = ÷ 10.',
    examples: [
      { titleDarija: 'Solde 20%', expression: '20% de 200 DH', steps: ['10% = 20 DH', '20% = 40 DH'], result: '40 DH' },
      { titleDarija: '25%', expression: '25% de 80', steps: ['80 ÷ 4 = 20'], result: '20' },
    ],
    xpBonus: 25,
    exercises: [
      { id: 'l14_p1', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '10% × 150 = ?', expression: '10% × 150 = ?', termFr: 'Pourcentage', correctAnswer: '15', explanationDarija: '150 ÷ 10 = 15.', xpReward: 10 },
      { id: 'l14_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '50% de 64 = ?', expression: '50% de 64 = ?', termFr: 'Moitié (50%)', options: ['16', '24', '32', '48'], correctAnswer: '32', explanationDarija: '32.', xpReward: 10 },
      { id: 'l14_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '400 − 25% de 400', expression: '400 − 25% de 400', termFr: 'Réduction', options: ['300 DH', '325 DH', '350 DH', '100 DH'], correctAnswer: '300 DH', acceptedAlternatives: ['300'], explanationDarija: '300 DH.', xpReward: 15 },
      { id: 'l14_fm1', stage: 'CHALLENGE', type: 'FIND_MISTAKE', promptDarija: "Trouve l'erreur", expression: '20% de 150 = ?', termFr: "Trouver l'erreur", options: ['10% de 150 = 15', '20% = 2 × 10%', '20% de 150 = 20'], correctAnswer: '20% de 150 = 20', explanationDarija: '2 × 15 = 30.', xpReward: 15 },
      { id: 'l14_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '20% × 80 = ?', expression: '20% × 80 = ?', termFr: 'Pourcentage', correctAnswer: '16', explanationDarija: '16.', xpReward: 15 },
      { id: 'l14_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '3/4 = ? %', expression: '3/4 = ? %', termFr: 'Conversion', options: ['34%', '50%', '75%', '80%'], correctAnswer: '75%', acceptedAlternatives: ['75'], explanationDarija: '75%.', xpReward: 20 },
    ],
  },
  {
    number: 15, worldNumber: 3, titleDarija: 'T-Tanasub (Proportions)', termFr: 'Proportionnalité', symbol: '∝',
    introDarija: 'Utilise la règle de trois!',
    keyRuleTitle: 'Règle de trois', keyRuleFormula: 'x = (b × c) ÷ a', tipDarija: "Passage à l'unité.",
    examples: [
      { titleDarija: "Passage à l'unité", expression: '3 kg b 18 DH → 5 kg ?', steps: ['1 kg = 6 DH', '5 kg = 30 DH'], result: '30 DH' },
      { titleDarija: 'Vitesse', expression: '80 km / 1 h → 3 h ?', steps: ['80 × 3 = 240 km'], result: '240 km' },
    ],
    xpBonus: 60,
    exercises: [
      { id: 'l15_p1', stage: 'PRACTICE', type: 'NUMERIC_INPUT', promptDarija: '2 → 10 | 5 → ?', expression: '2 → 10 | 5 → ?', termFr: 'Proportionnalité', correctAnswer: '25', explanationDarija: '5 × 5 = 25.', xpReward: 10 },
      { id: 'l15_p2', stage: 'PRACTICE', type: 'MULTIPLE_CHOICE', promptDarija: '120 km ÷ 2 h', expression: '120 km ÷ 2 h', termFr: 'Vitesse', options: ['50 km', '60 km', '70 km', '80 km'], correctAnswer: '60 km', acceptedAlternatives: ['60'], explanationDarija: '60 km/h.', xpReward: 10 },
      { id: 'l15_c1', stage: 'CHALLENGE', type: 'MULTIPLE_CHOICE', promptDarija: '4 → 600g | 6 → ?', expression: '4 → 600g | 6 → ?', termFr: 'Règle de trois', options: ['800 g', '900 g', '1000 g', '750 g'], correctAnswer: '900 g', acceptedAlternatives: ['900'], explanationDarija: '150 × 6 = 900 g.', xpReward: 20 },
      { id: 'l15_as1', stage: 'CHALLENGE', type: 'ARRANGE_STEPS', promptDarija: 'Ordonne les étapes', expression: '3 kg b 18 DH → 5 kg ?', termFr: 'Règle de trois', orderedSteps: ['1 kg = 18 ÷ 3 = 6 DH', '5 kg = 5 × 6', 'Natija = 30 DH'], correctAnswer: '1 kg = 18 ÷ 3 = 6 DH|5 kg = 5 × 6|Natija = 30 DH', explanationDarija: '30 DH.', xpReward: 20 },
      { id: 'l15_m1', stage: 'MASTERY', type: 'NUMERIC_INPUT', promptDarija: '4 → 28 | 7 → ?', expression: '4 → 28 | 7 → ?', termFr: 'Proportionnalité', correctAnswer: '49', explanationDarija: '7 × 7 = 49.', xpReward: 20 },
      { id: 'l15_m2', stage: 'MASTERY', type: 'MULTIPLE_CHOICE', promptDarija: '4,8 × 50 km', expression: '4,8 × 50 km', termFr: 'Échelle', options: ['200 km', '220 km', '240 km', '260 km'], correctAnswer: '240 km', acceptedAlternatives: ['240'], explanationDarija: '240 km!', xpReward: 25 },
    ],
  },
];

export function levelByNumber(num: number): MathLevel {
  return MVP_LEVELS.find((l) => l.number === num) ?? MVP_LEVELS[0];
}

export function worldByNumber(num: number): MathWorld {
  return WORLDS.find((w) => w.number === num) ?? WORLDS[0];
}

export function computeStartingLevel(correctCount: number): number {
  if (correctCount <= 1) return 1;
  if (correctCount === 2) return 2;
  if (correctCount === 3) return 4;
  if (correctCount === 4) return 6;
  if (correctCount === 5) return 8;
  if (correctCount === 6) return 10;
  if (correctCount === 7) return 12;
  return 14;
}
