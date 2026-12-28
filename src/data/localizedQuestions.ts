import type {
  AppLanguageCode,
  LocalizedExerciseText,
  LocalizedQuestionText,
  MathExercise,
  PlacementQuestion,
  ReviewItem,
} from './types';
import { commonOptionLabel } from './localizedContent';

const tfAr = { 'Vrai (صحيح)': 'صحيح', 'Faux (خطأ)': 'خطأ' };
const tfFr = { 'Vrai (صحيح)': 'Vrai', 'Faux (خطأ)': 'Faux' };
const tfEn = { 'Vrai (صحيح)': 'True', 'Faux (خطأ)': 'False' };

const EXERCISES_L10N: Record<string, Record<AppLanguageCode, LocalizedExerciseText>> = {
  // World 1
  l1_p1: {
    ar: { prompt: 'كم يساوي 9 + 6 ؟', explanation: '9 + 1 = 10، والباقي 5 من 6. إذن 10 + 5 = 15!' },
    fr: { prompt: 'Combien font 9 + 6 ?', explanation: '9 + 1 = 10, il reste 5 de 6. Donc 10 + 5 = 15 !' },
    en: { prompt: 'What is 9 + 6?', explanation: '9 + 1 = 10, and 5 left from 6. So 10 + 5 = 15!' },
  },
  l1_p2: {
    ar: { prompt: 'اكتب مجموع 17 + 15:', explanation: '10 + 10 = 20، و 7 + 5 = 12. إذن 20 + 12 = 32.' },
    fr: { prompt: 'Calculez la somme de 17 + 15 :', explanation: '10 + 10 = 20 et 7 + 5 = 12. Donc 20 + 12 = 32.' },
    en: { prompt: 'Type the sum of 17 + 15:', explanation: '10 + 10 = 20 and 7 + 5 = 12. So 20 + 12 = 32.' },
  },
  l1_c1: {
    ar: { prompt: 'اشتريت شاياً بـ 35 درهم ونعناعاً بـ 17 درهم. كم دفعت في المجموع؟', explanation: '35 + 15 = 50، ونضيف 2 المتبقية = 52 درهم!', optionLabels: { '42 DH': '42 د.م', '52 DH': '52 د.م', '53 DH': '53 د.م', '48 DH': '48 د.م' } },
    fr: { prompt: 'Vous achetez du thé à 35 DH et de la menthe à 17 DH. Combien payez-vous au total ?', explanation: '35 + 15 = 50, puis + 2 = 52 DH !' },
    en: { prompt: 'You buy tea for 35 DH and mint for 17 DH. How much do you pay in total?', explanation: '35 + 15 = 50, plus the remaining 2 = 52 DH!' },
  },
  l1_m1: {
    ar: { prompt: 'اختبار الإتقان: كم يساوي 48 + 26 ؟', explanation: '48 + 2 = 50، والباقي 24. إذن 50 + 24 = 74!' },
    fr: { prompt: 'Test de maîtrise : combien font 48 + 26 ?', explanation: '48 + 2 = 50, il reste 24. Donc 50 + 24 = 74 !' },
    en: { prompt: 'Mastery check: What is 48 + 26?', explanation: '48 + 2 = 50, with 24 left. So 50 + 24 = 74!' },
  },
  l1_m2: {
    ar: { prompt: 'في مباراة كرة قدم كان هناك 120 مشجعاً وانضم إليهم 45. كم أصبح عددهم؟', explanation: '120 + 40 = 160، ونضيف 5 = 165 مشجعاً.' },
    fr: { prompt: 'À un match, il y a 120 supporters et 45 autres arrivent. Combien sont-ils ?', explanation: '120 + 40 = 160, puis + 5 = 165 supporters.' },
    en: { prompt: 'At a match there are 120 fans, and 45 more arrive. How many fans are there now?', explanation: '120 + 40 = 160, plus 5 = 165 fans.' },
  },
  l1_tf1: {
    ar: { prompt: 'هل العبارة صحيحة أم خاطئة؟', explanation: '18 + 20 = 38، و 38 + 5 = 43. إذن العبارة صحيحة!', optionLabels: tfAr },
    fr: { prompt: 'Vrai ou Faux ?', explanation: "18 + 20 = 38 et 38 + 5 = 43. C'est donc Vrai !", optionLabels: tfFr },
    en: { prompt: 'True or False?', explanation: "18 + 20 = 38 and 38 + 5 = 43. So it's True!", optionLabels: tfEn },
  },
  l2_p1: {
    ar: { prompt: 'كم يساوي 23 − 8 ؟', explanation: '23 − 3 = 20، ثم ننقص 5: 20 − 5 = 15.' },
    fr: { prompt: 'Combien font 23 − 8 ?', explanation: '23 − 3 = 20, puis − 5 : 20 − 5 = 15.' },
    en: { prompt: 'What is 23 − 8?', explanation: '23 − 3 = 20, then subtract 5: 20 − 5 = 15.' },
  },
  l2_p2: {
    ar: { prompt: 'احسب الفرق: 50 − 19', explanation: '50 − 20 = 30، ثم نضيف 1 (لأننا طرحنا 20 بدل 19) = 31.' },
    fr: { prompt: 'Calculez la différence : 50 − 19', explanation: '50 − 20 = 30, puis + 1 = 31.' },
    en: { prompt: 'Find the difference: 50 − 19', explanation: '50 − 20 = 30, then + 1 (since we subtracted 20 instead of 19) = 31.' },
  },
  l2_c1: {
    ar: { prompt: 'لديك 100 درهم واشتريت كتاباً بـ 46 درهم. كم يعيد لك البائع؟', explanation: '46 + 4 = 50، و 50 + 50 = 100. إذن الباقي 54 درهم!', optionLabels: { '44 DH': '44 د.م', '54 DH': '54 د.م', '56 DH': '56 د.م', '64 DH': '64 د.م' } },
    fr: { prompt: 'Vous avez 100 DH et achetez un livre à 46 DH. Combien vous rend le libraire ?', explanation: '46 + 4 = 50, puis 50 + 50 = 100. Il reste donc 54 DH !' },
    en: { prompt: 'You have 100 DH and buy a book for 46 DH. How much change do you get back?', explanation: '46 + 4 = 50, and 50 + 50 = 100. So the change is 54 DH!' },
  },
  l2_m1: {
    ar: { prompt: 'كم يساوي 84 − 37 ؟', explanation: '84 − 30 = 54، ثم 54 − 7 = 47.' },
    fr: { prompt: 'Combien font 84 − 37 ?', explanation: '84 − 30 = 54, puis 54 − 7 = 47.' },
    en: { prompt: 'What is 84 − 37?', explanation: '84 − 30 = 54, then 54 − 7 = 47.' },
  },
  l2_m2: {
    ar: { prompt: 'إذا كان a − 14 = 29، فكم قيمة a ؟', explanation: 'نستعمل العملية العكسية: 29 + 14 = 43!' },
    fr: { prompt: 'Si a − 14 = 29, quelle est la valeur de a ?', explanation: 'Opération inverse : 29 + 14 = 43 !' },
    en: { prompt: 'If a − 14 = 29, what is a?', explanation: 'Use the inverse operation: 29 + 14 = 43!' },
  },
  l2_fb1: {
    ar: { prompt: 'املأ الفراغ بالعدد المناسب:', explanation: '40 − 17 = 23! للتحقق: 40 − 23 = 17.' },
    fr: { prompt: 'Complétez le nombre manquant :', explanation: '40 − 17 = 23 ! Vérification : 40 − 23 = 17.' },
    en: { prompt: 'Fill in the blank:', explanation: '40 − 17 = 23! Check: 40 − 23 = 17.' },
  },
  l3_p1: {
    ar: { prompt: 'كم يساوي 7 × 8 ؟', explanation: '7 × 8 = 56. تذكر التسلسل: 5، 6، 7، 8 ← 56 = 7 × 8!' },
    fr: { prompt: 'Combien font 7 × 8 ?', explanation: '7 × 8 = 56. Astuce : 5, 6, 7, 8 → 56 = 7 × 8 !' },
    en: { prompt: 'What is 7 × 8?', explanation: '7 × 8 = 56. Trick: 5, 6, 7, 8 → 56 = 7 × 8!' },
  },
  l3_p2: {
    ar: { prompt: 'احسب الجداء: 13 × 4', explanation: 'نفكّك 13 إلى 10 + 3: (10 × 4) + (3 × 4) = 40 + 12 = 52.' },
    fr: { prompt: 'Calculez le produit : 13 × 4', explanation: '(10 × 4) + (3 × 4) = 40 + 12 = 52.' },
    en: { prompt: 'Compute the product: 13 × 4', explanation: '(10 × 4) + (3 × 4) = 40 + 12 = 52.' },
  },
  l3_c1: {
    ar: { prompt: 'في كل صندوق 6 برتقالات. لدينا 9 صناديق. كم برتقالة لدينا؟', explanation: '9 × 6 = (10 × 6) − 6 = 60 − 6 = 54 برتقالة!' },
    fr: { prompt: "Chaque caisse contient 6 oranges. Nous avons 9 caisses. Combien d'oranges ?", explanation: '9 × 6 = (10 × 6) − 6 = 60 − 6 = 54 oranges !' },
    en: { prompt: 'Each box holds 6 oranges. We have 9 boxes. How many oranges in total?', explanation: '9 × 6 = (10 × 6) − 6 = 60 − 6 = 54 oranges!' },
  },
  l3_m1: {
    ar: { prompt: 'احسب: 16 × 5', explanation: 'نصف 16 هو 8، ثم نضرب في 10 = 80!' },
    fr: { prompt: 'Calculez : 16 × 5', explanation: 'La moitié de 16 est 8, puis × 10 = 80 !' },
    en: { prompt: 'Compute: 16 × 5', explanation: 'Half of 16 is 8, then × 10 = 80!' },
  },
  l3_m2: {
    ar: { prompt: 'كم يساوي 24 × 0 + 12 × 1 ؟', explanation: '24 × 0 = 0 و 12 × 1 = 12، إذن 0 + 12 = 12.' },
    fr: { prompt: 'Combien font 24 × 0 + 12 × 1 ?', explanation: '24 × 0 = 0 et 12 × 1 = 12, donc 0 + 12 = 12.' },
    en: { prompt: 'What is 24 × 0 + 12 × 1?', explanation: '24 × 0 = 0 and 12 × 1 = 12, so 0 + 12 = 12.' },
  },
  l3_mp1: {
    ar: { prompt: 'صِل كل عملية بنتيجتها:', explanation: '6 × 3 = 18، 4 × 7 = 28، 9 × 5 = 45. أحسنت!' },
    fr: { prompt: 'Associez chaque opération à son résultat :', explanation: '6 × 3 = 18, 4 × 7 = 28, 9 × 5 = 45. Bravo !' },
    en: { prompt: 'Match each multiplication with its result:', explanation: '6 × 3 = 18, 4 × 7 = 28, 9 × 5 = 45. Well done!' },
  },
  l4_p1: {
    ar: { prompt: 'كم يساوي 36 ÷ 6 ؟', explanation: '6 × 6 = 36، إذن خارج القسمة هو 6!' },
    fr: { prompt: 'Combien font 36 ÷ 6 ?', explanation: '6 × 6 = 36, donc le quotient est 6 !' },
    en: { prompt: 'What is 36 ÷ 6?', explanation: '6 × 6 = 36, so the quotient is 6!' },
  },
  l4_p2: {
    ar: { prompt: 'احسب خارج القسمة: 72 ÷ 8', explanation: '8 × 9 = 72، إذن الجواب هو 9.' },
    fr: { prompt: 'Calculez le quotient : 72 ÷ 8', explanation: '8 × 9 = 72, donc la réponse est 9.' },
    en: { prompt: 'Find the quotient: 72 ÷ 8', explanation: '8 × 9 = 72, so the answer is 9.' },
  },
  l4_c1: {
    ar: { prompt: 'نريد توزيع 85 درهم على 5 أطفال بالتساوي. كم يأخذ كل واحد؟', explanation: '50 ÷ 5 = 10 و 35 ÷ 5 = 7. إذن 10 + 7 = 17 درهم!', optionLabels: { '15 DH': '15 د.م', '16 DH': '16 د.م', '17 DH': '17 د.م', '18 DH': '18 د.م' } },
    fr: { prompt: 'On partage 85 DH équitablement entre 5 enfants. Combien reçoit chacun ?', explanation: '50 ÷ 5 = 10 et 35 ÷ 5 = 7. Donc 10 + 7 = 17 DH !' },
    en: { prompt: 'We split 85 DH equally among 5 kids. How much does each get?', explanation: '50 ÷ 5 = 10 and 35 ÷ 5 = 7. So 10 + 7 = 17 DH!' },
  },
  l4_m1: {
    ar: { prompt: 'ما هو الباقي في القسمة 29 ÷ 4 ؟', explanation: '4 × 7 = 28، إذن الباقي هو 29 − 28 = 1.' },
    fr: { prompt: 'Quel est le reste de 29 ÷ 4 ?', explanation: '4 × 7 = 28, donc le reste est 29 − 28 = 1.' },
    en: { prompt: 'What is the remainder of 29 ÷ 4?', explanation: '4 × 7 = 28, so the remainder is 29 − 28 = 1.' },
  },
  l4_m2: {
    ar: { prompt: 'احسب: 96 ÷ 4', explanation: '80 ÷ 4 = 20 و 16 ÷ 4 = 4. إذن 20 + 4 = 24!' },
    fr: { prompt: 'Calculez : 96 ÷ 4', explanation: '80 ÷ 4 = 20 et 16 ÷ 4 = 4. Donc 20 + 4 = 24 !' },
    en: { prompt: 'Compute: 96 ÷ 4', explanation: '80 ÷ 4 = 20 and 16 ÷ 4 = 4. So 20 + 4 = 24!' },
  },
  l4_fm1: {
    ar: { prompt: 'اكتشف الخطأ في هذه الخطوات:', explanation: '50 ÷ 5 = 10 (وليس 5!). إذن 10 + 3 = 13.' },
    fr: { prompt: "Trouvez l'erreur dans ces étapes :", explanation: '50 ÷ 5 = 10 (et pas 5 !). Donc 10 + 3 = 13.' },
    en: { prompt: 'Find the mistake in these steps:', explanation: '50 ÷ 5 = 10 (not 5!). So 10 + 3 = 13.' },
  },
  l5_p1: {
    ar: { prompt: 'كم يساوي 5 + 4 × 3 ؟', explanation: 'ابدأ بالضرب: 4 × 3 = 12، ثم أضف 5: 5 + 12 = 17.' },
    fr: { prompt: 'Combien font 5 + 4 × 3 ?', explanation: 'Commencez par 4 × 3 = 12, puis ajoutez 5 : 5 + 12 = 17.' },
    en: { prompt: 'What is 5 + 4 × 3?', explanation: 'Start with 4 × 3 = 12, then add 5: 5 + 12 = 17.' },
  },
  l5_p2: {
    ar: { prompt: 'احسب: (10 − 4) × 3', explanation: 'داخل القوس: 10 − 4 = 6. ثم 6 × 3 = 18.' },
    fr: { prompt: 'Calculez : (10 − 4) × 3', explanation: 'Dans la parenthèse : 10 − 4 = 6. Puis 6 × 3 = 18.' },
    en: { prompt: 'Compute: (10 − 4) × 3', explanation: 'Inside parentheses: 10 − 4 = 6. Then 6 × 3 = 18.' },
  },
  l5_c1: {
    ar: { prompt: 'احسب: 20 − 12 ÷ 3 + 2', explanation: '12 ÷ 3 = 4. ثم من اليسار لليمين: 20 − 4 + 2 = 18!' },
    fr: { prompt: 'Calculez : 20 − 12 ÷ 3 + 2', explanation: '12 ÷ 3 = 4. Puis de gauche à droite : 20 − 4 + 2 = 18 !' },
    en: { prompt: 'Compute: 20 − 12 ÷ 3 + 2', explanation: '12 ÷ 3 = 4. Then left to right: 20 − 4 + 2 = 18!' },
  },
  l5_m1: {
    ar: { prompt: 'اختبار العالم 1: 2 × (8 + 5) − 6', explanation: 'الأقواس أولاً: 8 + 5 = 13 ← 2 × 13 = 26 ← 26 − 6 = 20!' },
    fr: { prompt: 'Défi du Monde 1 : 2 × (8 + 5) − 6', explanation: '8 + 5 = 13 → 2 × 13 = 26 → 26 − 6 = 20 !' },
    en: { prompt: 'World 1 Mastery: 2 × (8 + 5) − 6', explanation: '8 + 5 = 13 → 2 × 13 = 26 → 26 − 6 = 20!' },
  },
  l5_m2: {
    ar: { prompt: 'كم يساوي 18 ÷ 3 × 2 ؟', explanation: '÷ و × لهما نفس الأولوية، نبدأ من اليسار: 18 ÷ 3 = 6، ثم 6 × 2 = 12.' },
    fr: { prompt: 'Combien font 18 ÷ 3 × 2 ?', explanation: '÷ et × ont la même priorité, on lit de gauche à droite : 18 ÷ 3 = 6, puis 6 × 2 = 12.' },
    en: { prompt: 'What is 18 ÷ 3 × 2?', explanation: '÷ and × share priority, go left to right: 18 ÷ 3 = 6, then 6 × 2 = 12.' },
  },
  l5_as1: {
    ar: { prompt: 'رتّب الخطوات بالترتيب الصحيح لحساب العبارة:', explanation: '1) الأقواس: 5−2=3، 2) الضرب: 4×3=12، 3) الجمع: 3+12=15!' },
    fr: { prompt: "Ordonnez les étapes pour calculer l'expression :", explanation: '1) Parenthèses : 5−2=3, 2) Multiplication : 4×3=12, 3) Addition : 3+12=15 !' },
    en: { prompt: 'Arrange the steps in order to evaluate:', explanation: '1) Parentheses: 5−2=3, 2) Multiply: 4×3=12, 3) Add: 3+12=15!' },
  },
  // World 2
  l6_p1: {
    ar: { prompt: 'في العدد 15,82 ما هو رقم الأعشار؟', explanation: 'أول رقم بعد الفاصلة هو رقم الأعشار: 8!' },
    fr: { prompt: 'Dans le nombre 15,82, quel est le chiffre des dixièmes ?', explanation: 'Le premier chiffre après la virgule est celui des dixièmes : 8 !' },
    en: { prompt: 'In 15.82, which digit is in the tenths place?', explanation: 'The first digit after the decimal point is the tenths place: 8!' },
  },
  l6_p2: {
    ar: { prompt: 'أي عدد يساوي 2,5 ؟', explanation: 'الصفر في نهاية الجزء العشري لا يغير القيمة: 2,5 = 2,50.' },
    fr: { prompt: 'Quel nombre est égal à 2,5 ?', explanation: 'Un zéro à la fin après la virgule ne change pas la valeur : 2,5 = 2,50.' },
    en: { prompt: 'Which number equals 2.5?', explanation: 'A trailing zero after the decimal point does not change the value: 2.5 = 2.50.' },
  },
  l6_c1: {
    ar: { prompt: 'اكتب بالفاصلة: 7 + 3/10 + 5/100', explanation: '7 آحاد، 3 أعشار، 5 أجزاء من مئة ← 7,35!' },
    fr: { prompt: 'Écrivez sous forme décimale : 7 + 3/10 + 5/100', explanation: '7 unités, 3 dixièmes, 5 centièmes → 7,35 !' },
    en: { prompt: 'Write as a decimal: 7 + 3/10 + 5/100', explanation: '7 ones, 3 tenths, 5 hundredths → 7.35!' },
  },
  l6_m1: {
    ar: { prompt: 'اكتب بالأرقام: 3 آحاد و 4 أعشار', explanation: '3 آحاد + 4 أعشار = 3,4 (أو 3.4).' },
    fr: { prompt: 'Écrivez en chiffres : 3 unités et 4 dixièmes', explanation: '3 unités + 4 dixièmes = 3,4 (ou 3.4).' },
    en: { prompt: 'Write in digits: 3 ones and 4 tenths', explanation: '3 ones + 4 tenths = 3.4.' },
  },
  l6_m2: {
    ar: { prompt: 'في العدد 0,09 ما هي مرتبة الرقم 9؟', explanation: 'الرقم الثاني بعد الفاصلة هو الأجزاء من مئة (9/100).', optionLabels: { Unités: 'آحاد', Dixièmes: 'أعشار', Centièmes: 'أجزاء من مئة', Millièmes: 'أجزاء من ألف' } },
    fr: { prompt: 'Dans 0,09, quel est le rang du chiffre 9 ?', explanation: 'Le deuxième chiffre après la virgule est celui des centièmes (9/100).' },
    en: { prompt: 'In 0.09, what is the place value of 9?', explanation: 'The second digit after the decimal point is the hundredths place (9/100).', optionLabels: { Unités: 'Ones', Dixièmes: 'Tenths', Centièmes: 'Hundredths', Millièmes: 'Thousandths' } },
  },
  l6_tf1: {
    ar: { prompt: 'هل العبارة صحيحة أم خاطئة؟', explanation: 'الصفر في نهاية الجزء العشري لا يغير القيمة: 2,5 = 2,50!', optionLabels: tfAr },
    fr: { prompt: 'Vrai ou Faux ?', explanation: 'Le zéro à la fin après la virgule ne change pas la valeur : 2,5 = 2,50 !', optionLabels: tfFr },
    en: { prompt: 'True or False?', explanation: "A trailing zero after the decimal doesn't change the value: 2.5 = 2.50!", optionLabels: tfEn },
  },
  l7_p1: {
    ar: { prompt: 'أي عدد هو الأكبر: 5,6 أم 5,45 ؟', explanation: '5,6 = 5,60 و 60 أكبر من 45. إذن 5,6 هو الأكبر!', optionLabels: { 'Égaux (=)': 'متساويان (=)' } },
    fr: { prompt: 'Quel nombre est le plus grand : 5,6 ou 5,45 ?', explanation: '5,6 = 5,60 et 60 > 45. Donc 5,6 est plus grand !' },
    en: { prompt: 'Which number is larger: 5.6 or 5.45?', explanation: '5.6 = 5.60, and 60 > 45. So 5.6 is larger!', optionLabels: { 'Égaux (=)': 'Equal (=)' } },
  },
  l7_p2: {
    ar: { prompt: 'أي عدد هو الأصغر بين هذه الأعداد؟', explanation: '0,05 = 5 أجزاء من مئة، أصغر من 0,15 و 0,50 و 0,55.' },
    fr: { prompt: 'Quel est le plus petit nombre ?', explanation: '0,05 = 5 centièmes, plus petit que 0,15, 0,50 et 0,55.' },
    en: { prompt: 'Which number is the smallest?', explanation: '0.05 = 5 hundredths, smaller than 0.15, 0.50, and 0.55.' },
  },
  l7_c1: {
    ar: { prompt: 'أي عدد يقع بين 2,3 و 2,4 ؟', explanation: '2,30 < 2,35 < 2,40! أضف صفراً لتتضح المقارنة.' },
    fr: { prompt: 'Quel nombre est compris entre 2,3 et 2,4 ?', explanation: '2,30 < 2,35 < 2,40 ! Ajoutez un zéro pour mieux comparer.' },
    en: { prompt: 'Which number lies between 2.3 and 2.4?', explanation: '2.30 < 2.35 < 2.40! Adding a zero makes it clear.' },
  },
  l7_m1: {
    ar: { prompt: 'اختر العلامة الصحيحة: 7,08 ___ 7,8', explanation: '7,08 < 7,80 لأن 8 أجزاء من مئة أصغر من 80 جزءاً من مئة.' },
    fr: { prompt: 'Choisissez le bon signe : 7,08 ___ 7,8', explanation: '7,08 < 7,80 car 8 centièmes < 80 centièmes.' },
    en: { prompt: 'Choose the correct sign: 7.08 ___ 7.8', explanation: '7.08 < 7.80 because 8 hundredths < 80 hundredths.' },
  },
  l7_m2: {
    ar: { prompt: 'ما هو العدد الصحيح الأقرب إلى 6,8 ؟', explanation: 'بما أن 8 ≥ 5، نقرب نحو الأعلى: 7!' },
    fr: { prompt: "Quel est l'entier le plus proche de 6,8 ?", explanation: 'Comme 8 ≥ 5, on arrondit au-dessus : 7 !' },
    en: { prompt: 'Which whole number is closest to 6.8?', explanation: 'Since 8 ≥ 5, we round up to 7!' },
  },
  l7_fb1: {
    ar: { prompt: 'املأ الفراغ بالعدد المناسب:', explanation: '5,0 − 3,4 = 1,6! للتحقق: 3,4 + 1,6 = 5,0.' },
    fr: { prompt: 'Complétez le nombre manquant :', explanation: '5,0 − 3,4 = 1,6 ! Vérification : 3,4 + 1,6 = 5,0.' },
    en: { prompt: 'Fill in the blank:', explanation: '5.0 − 3.4 = 1.6! Check: 3.4 + 1.6 = 5.0.' },
  },
  l8_p1: {
    ar: { prompt: 'احسب: 2,5 + 1,3', explanation: '2 + 1 = 3 و 0,5 + 0,3 = 0,8 ← 3,8.' },
    fr: { prompt: 'Calculez : 2,5 + 1,3', explanation: '2 + 1 = 3 et 0,5 + 0,3 = 0,8 → 3,8.' },
    en: { prompt: 'Compute: 2.5 + 1.3', explanation: '2 + 1 = 3 and 0.5 + 0.3 = 0.8 → 3.8.' },
  },
  l8_p2: {
    ar: { prompt: 'كم يساوي 5 − 1,6 ؟', explanation: '1,6 + 0,4 = 2، ثم 2 + 3 = 5 ← 3,4!' },
    fr: { prompt: 'Combien font 5 − 1,6 ?', explanation: '1,6 + 0,4 = 2, puis 2 + 3 = 5 → 3,4 !' },
    en: { prompt: 'What is 5 − 1.6?', explanation: '1.6 + 0.4 = 2, and 2 + 3 = 5 → 3.4!' },
  },
  l8_c1: {
    ar: { prompt: 'اشتريت قهوة بـ 12,50 درهم وكرواسان بـ 4,75 درهم. كم المجموع؟', explanation: '12 + 4 = 16، و 0,50 + 0,75 = 1,25 ← 17,25 درهم!', optionLabels: { '16,25 DH': '16,25 د.م', '17,25 DH': '17,25 د.م', '17,15 DH': '17,15 د.م', '16,75 DH': '16,75 د.م' } },
    fr: { prompt: 'Vous achetez un café à 12,50 DH et un croissant à 4,75 DH. Quel est le total ?', explanation: '12 + 4 = 16 et 0,50 + 0,75 = 1,25 → 17,25 DH !' },
    en: { prompt: 'You buy coffee for 12.50 DH and a croissant for 4.75 DH. What is the total?', explanation: '12 + 4 = 16 and 0.50 + 0.75 = 1.25 → 17.25 DH!' },
  },
  l8_m1: {
    ar: { prompt: 'احسب: 8,4 − 2,75', explanation: '8,40 − 2,40 = 6,00، ثم 6,00 − 0,35 = 5,65!' },
    fr: { prompt: 'Calculez : 8,4 − 2,75', explanation: '8,40 − 2,40 = 6,00, puis 6,00 − 0,35 = 5,65 !' },
    en: { prompt: 'Compute: 8.4 − 2.75', explanation: '8.40 − 2.40 = 6.00, then 6.00 − 0.35 = 5.65!' },
  },
  l8_m2: {
    ar: { prompt: 'احسب: 6,25 + 3,75', explanation: '0,25 + 0,75 = 1، و 6 + 3 + 1 = 10!' },
    fr: { prompt: 'Calculez : 6,25 + 3,75', explanation: '0,25 + 0,75 = 1, puis 6 + 3 + 1 = 10 !' },
    en: { prompt: 'Compute: 6.25 + 3.75', explanation: '0.25 + 0.75 = 1, and 6 + 3 + 1 = 10!' },
  },
  l8_mp1: {
    ar: { prompt: 'صِل كل عملية بنتيجتها:', explanation: '1,5 + 2,5 = 4، 5 − 1,2 = 3,8، 0,6 + 0,7 = 1,3. ممتاز!' },
    fr: { prompt: 'Associez chaque opération à son résultat :', explanation: '1,5+2,5 = 4, 5−1,2 = 3,8, 0,6+0,7 = 1,3. Bravo !' },
    en: { prompt: 'Match each operation with its result:', explanation: '1.5+2.5 = 4, 5−1.2 = 3.8, 0.6+0.7 = 1.3. Great!' },
  },
  l9_p1: {
    ar: { prompt: 'احسب: 4,2 × 10', explanation: 'الفاصلة تتحرك خانة واحدة نحو اليمين: 42!' },
    fr: { prompt: 'Calculez : 4,2 × 10', explanation: "La virgule se déplace d'un rang vers la droite : 42 !" },
    en: { prompt: 'Compute: 4.2 × 10', explanation: 'Move the decimal point one place right: 42!' },
  },
  l9_p2: {
    ar: { prompt: 'كم يساوي 0,3 × 0,4 ؟', explanation: '3 × 4 = 12، ورقمان بعد الفاصلة ← 0,12.' },
    fr: { prompt: 'Combien font 0,3 × 0,4 ?', explanation: '3 × 4 = 12, avec deux chiffres après la virgule → 0,12.' },
    en: { prompt: 'What is 0.3 × 0.4?', explanation: '3 × 4 = 12, with two decimal places → 0.12.' },
  },
  l9_c1: {
    ar: { prompt: 'كيلوغرام التفاح بـ 12,5 درهم. اشتريت 4 كغ. كم دفعت؟', explanation: '12 × 4 = 48 و 0,5 × 4 = 2. إذن 48 + 2 = 50 درهم!', optionLabels: { '48 DH': '48 د.م', '50 DH': '50 د.م', '52 DH': '52 د.م', '45 DH': '45 د.م' } },
    fr: { prompt: '1 kg de pommes coûte 12,5 DH. Vous achetez 4 kg. Combien payez-vous ?', explanation: '12 × 4 = 48 et 0,5 × 4 = 2. Donc 48 + 2 = 50 DH !' },
    en: { prompt: '1 kg of apples costs 12.5 DH. You buy 4 kg. How much do you pay?', explanation: '12 × 4 = 48 and 0.5 × 4 = 2. So 48 + 2 = 50 DH!' },
  },
  l9_m1: {
    ar: { prompt: 'احسب: 0,07 × 100', explanation: 'الفاصلة تتحرك خانتين نحو اليمين: 7!' },
    fr: { prompt: 'Calculez : 0,07 × 100', explanation: 'La virgule se déplace de deux rangs vers la droite : 7 !' },
    en: { prompt: 'Compute: 0.07 × 100', explanation: 'Move the decimal point two places right: 7!' },
  },
  l9_m2: {
    ar: { prompt: 'كم يساوي 2,5 × 0,2 ؟', explanation: '25 × 2 = 50، ورقمان بعد الفاصلة ← 0,50 = 0,5!' },
    fr: { prompt: 'Combien font 2,5 × 0,2 ?', explanation: '25 × 2 = 50, deux chiffres après la virgule → 0,50 = 0,5 !' },
    en: { prompt: 'What is 2.5 × 0.2?', explanation: '25 × 2 = 50, two decimal places → 0.50 = 0.5!' },
  },
  l9_fm1: {
    ar: { prompt: 'اكتشف الخطأ في هذه الخطوات:', explanation: 'هناك رقمان بعد الفاصلة: 0,20 (= 0,2)، وليس 2,0!' },
    fr: { prompt: "Trouvez l'erreur dans ces étapes :", explanation: 'Il y a deux chiffres après la virgule : 0,20 (= 0,2), pas 2,0 !' },
    en: { prompt: 'Find the mistake in these steps:', explanation: 'There are two decimal places: 0.20 (= 0.2), not 2.0!' },
  },
  l10_p1: {
    ar: { prompt: 'احسب: 32 ÷ 10', explanation: 'الفاصلة تتحرك خانة واحدة نحو اليسار: 3,2.' },
    fr: { prompt: 'Calculez : 32 ÷ 10', explanation: "La virgule se déplace d'un rang vers la gauche : 3,2." },
    en: { prompt: 'Compute: 32 ÷ 10', explanation: 'Move the decimal point one place left: 3.2.' },
  },
  l10_p2: {
    ar: { prompt: 'كم يساوي 10 ÷ 0,5 ؟', explanation: '10 ÷ 0,5 = 100 ÷ 5 = 20 (القسمة على النصف = × 2)!' },
    fr: { prompt: 'Combien font 10 ÷ 0,5 ?', explanation: '10 ÷ 0,5 = 100 ÷ 5 = 20 (diviser par un demi = × 2) !' },
    en: { prompt: 'What is 10 ÷ 0.5?', explanation: '10 ÷ 0.5 = 100 ÷ 5 = 20 (dividing by half = × 2)!' },
  },
  l10_c1: {
    ar: { prompt: 'قسمنا 15 درهم على 4 أصدقاء بالتساوي. كم يأخذ كل واحد؟', explanation: '12 ÷ 4 = 3، والباقي 3 ÷ 4 = 0,75 ← 3,75 درهم!', optionLabels: { '3,25 DH': '3,25 د.م', '3,50 DH': '3,50 د.م', '3,75 DH': '3,75 د.م', '4,25 DH': '4,25 د.م' } },
    fr: { prompt: 'On partage 15 DH entre 4 amis. Combien reçoit chacun ?', explanation: '12 ÷ 4 = 3, et le reste 3 ÷ 4 = 0,75 → 3,75 DH !' },
    en: { prompt: 'We split 15 DH equally among 4 friends. How much does each get?', explanation: '12 ÷ 4 = 3, and the remaining 3 ÷ 4 = 0.75 → 3.75 DH!' },
  },
  l10_m1: {
    ar: { prompt: 'اختبار العالم 2: 6,4 ÷ 0,8', explanation: 'اضرب البسط والمقام في 10: 64 ÷ 8 = 8!' },
    fr: { prompt: 'Défi du Monde 2 : 6,4 ÷ 0,8', explanation: 'Multipliez par 10 : 64 ÷ 8 = 8 !' },
    en: { prompt: 'World 2 Mastery: 6.4 ÷ 0.8', explanation: 'Multiply both by 10: 64 ÷ 8 = 8!' },
  },
  l10_m2: {
    ar: { prompt: 'احسب: 125 ÷ 100', explanation: 'حرّك الفاصلة خانتين نحو اليسار: 1,25!' },
    fr: { prompt: 'Calculez : 125 ÷ 100', explanation: 'Déplacez la virgule de deux rangs vers la gauche : 1,25 !' },
    en: { prompt: 'Compute: 125 ÷ 100', explanation: 'Move the decimal point two places left: 1.25!' },
  },
  l10_as1: {
    ar: { prompt: 'رتّب الخطوات لحساب القسمة العشرية:', explanation: 'نضرب الطرفين في 10 للتخلص من الفاصلة: 64 ÷ 8 = 8!' },
    fr: { prompt: 'Ordonnez les étapes pour effectuer la division :', explanation: 'Multipliez par 10 pour enlever la virgule : 64 ÷ 8 = 8 !' },
    en: { prompt: 'Arrange the steps to compute the division:', explanation: 'Multiply both by 10 to clear the decimal: 64 ÷ 8 = 8!' },
  },
  // World 3
  l11_p1: {
    ar: { prompt: 'في الكسر 5/8، ما هو المقام؟', explanation: 'العدد في الأسفل هو المقام (8)، وفي الأعلى هو البسط (5).' },
    fr: { prompt: 'Dans la fraction 5/8, quel est le dénominateur ?', explanation: 'Le nombre du bas est le dénominateur (8). Celui du haut est le numérateur (5).' },
    en: { prompt: 'In the fraction 5/8, what is the denominator?', explanation: 'The bottom number is the denominator (8). The top is the numerator (5).' },
  },
  l11_p2: {
    ar: { prompt: 'أكلت 2/5 من خبزة. كم بقي؟', explanation: '1 = 5/5. إذن 5/5 − 2/5 = 3/5!' },
    fr: { prompt: "Vous mangez 2/5 d'un pain. Combien en reste-t-il ?", explanation: '1 = 5/5. Donc 5/5 − 2/5 = 3/5 !' },
    en: { prompt: 'You ate 2/5 of a loaf. How much is left?', explanation: '1 = 5/5. So 5/5 − 2/5 = 3/5!' },
  },
  l11_c1: {
    ar: { prompt: 'كم يساوي ربع (1/4) العدد 20 ؟', explanation: 'اقسم 20 على 4: 20 ÷ 4 = 5!' },
    fr: { prompt: 'Combien font 1/4 de 20 ?', explanation: 'Divisez 20 par 4 : 20 ÷ 4 = 5 !' },
    en: { prompt: 'What is 1/4 of 20?', explanation: 'Divide 20 by 4: 20 ÷ 4 = 5!' },
  },
  l11_m1: {
    ar: { prompt: 'كم يساوي 3/4 من العدد 12 ؟', explanation: '12 ÷ 4 = 3، ثم 3 × 3 = 9!' },
    fr: { prompt: 'Combien font 3/4 de 12 ?', explanation: '12 ÷ 4 = 3, puis 3 × 3 = 9 !' },
    en: { prompt: 'What is 3/4 of 12?', explanation: '12 ÷ 4 = 3, then 3 × 3 = 9!' },
  },
  l11_m2: {
    ar: { prompt: 'كم يساوي الكسر 1/4 بالكتابة العشرية؟', explanation: '1 ÷ 4 = 0,25 (ربع).' },
    fr: { prompt: "Quelle est l'écriture décimale de 1/4 ?", explanation: '1 ÷ 4 = 0,25 (un quart).' },
    en: { prompt: 'What is 1/4 as a decimal?', explanation: '1 ÷ 4 = 0.25 (one quarter).' },
  },
  l11_tf1: {
    ar: { prompt: 'هل العبارة صحيحة أم خاطئة؟', explanation: '3 ÷ 4 = 0,75 (ثلاثة أرباع). إذن العبارة صحيحة!', optionLabels: tfAr },
    fr: { prompt: 'Vrai ou Faux ?', explanation: "3 ÷ 4 = 0,75 (trois quarts). C'est donc Vrai !", optionLabels: tfFr },
    en: { prompt: 'True or False?', explanation: "3 ÷ 4 = 0.75 (three quarters). So it's True!", optionLabels: tfEn },
  },
  l12_p1: {
    ar: { prompt: 'اختزل الكسر 6/8:', explanation: 'اقسم البسط والمقام على 2: 6÷2=3 و 8÷2=4 ← 3/4!' },
    fr: { prompt: 'Simplifiez la fraction 6/8 :', explanation: 'Divisez par 2 : 6÷2=3 et 8÷2=4 → 3/4 !' },
    en: { prompt: 'Simplify the fraction 6/8:', explanation: 'Divide top and bottom by 2: 6÷2=3 and 8÷2=4 → 3/4!' },
  },
  l12_p2: {
    ar: { prompt: 'أي كسر يساوي 1/2 ؟', explanation: '1 × 4 = 4 و 2 × 4 = 8 ← 4/8 = 1/2.' },
    fr: { prompt: 'Quelle fraction est équivalente à 1/2 ?', explanation: '1×4 = 4 et 2×4 = 8 → 4/8 = 1/2.' },
    en: { prompt: 'Which fraction equals 1/2?', explanation: '1×4 = 4 and 2×4 = 8 → 4/8 = 1/2.' },
  },
  l12_c1: {
    ar: { prompt: 'اكتب 15/20 في أبسط صورة:', explanation: 'اقسم على 5: 15÷5=3 و 20÷5=4 ← 3/4!' },
    fr: { prompt: 'Écrivez 15/20 sous forme irréductible :', explanation: 'Divisez par 5 : 15÷5=3 et 20÷5=4 → 3/4 !' },
    en: { prompt: 'Write 15/20 in lowest terms:', explanation: 'Divide by 5: 15÷5=3 and 20÷5=4 → 3/4!' },
  },
  l12_m1: {
    ar: { prompt: 'إذا كان 2/3 = x/12، فكم قيمة x ؟', explanation: '3 × 4 = 12، إذن نضرب البسط في 4: 2 × 4 = 8!' },
    fr: { prompt: 'Si 2/3 = x/12, combien vaut x ?', explanation: '3 × 4 = 12, donc 2 × 4 = 8 !' },
    en: { prompt: 'If 2/3 = x/12, what is x?', explanation: '3 × 4 = 12, so multiply the top by 4: 2 × 4 = 8!' },
  },
  l12_m2: {
    ar: { prompt: 'اختزل الكسر 12/18:', explanation: 'اقسم على 6: 12÷6=2 و 18÷6=3 ← 2/3.' },
    fr: { prompt: 'Simplifiez 12/18 :', explanation: 'Divisez par 6 : 12÷6=2 et 18÷6=3 → 2/3.' },
    en: { prompt: 'Simplify 12/18:', explanation: 'Divide by 6: 12÷6=2 and 18÷6=3 → 2/3.' },
  },
  l12_fb1: {
    ar: { prompt: 'املأ الفراغ لتتساوى الكسور:', explanation: '2 × 5 = 10، إذن نضرب البسط في 5: 1 × 5 = 5!' },
    fr: { prompt: 'Complétez la fraction équivalente :', explanation: '2 × 5 = 10, donc 1 × 5 = 5 !' },
    en: { prompt: 'Fill in the blank:', explanation: '2 × 5 = 10, so multiply top by 5: 1 × 5 = 5!' },
  },
  l13_p1: {
    ar: { prompt: 'كم يساوي 2/7 + 3/7 ؟', explanation: 'نفس المقام 7: اجمع البسطين 2 + 3 = 5 ← 5/7!' },
    fr: { prompt: 'Combien font 2/7 + 3/7 ?', explanation: 'Même dénominateur 7 : 2 + 3 = 5 → 5/7 !' },
    en: { prompt: 'What is 2/7 + 3/7?', explanation: 'Same denominator 7: add tops 2 + 3 = 5 → 5/7!' },
  },
  l13_p2: {
    ar: { prompt: 'احسب: 1/2 + 1/4', explanation: '1/2 = 2/4. إذن 2/4 + 1/4 = 3/4.' },
    fr: { prompt: 'Calculez : 1/2 + 1/4', explanation: '1/2 = 2/4. Donc 2/4 + 1/4 = 3/4.' },
    en: { prompt: 'Compute: 1/2 + 1/4', explanation: '1/2 = 2/4. So 2/4 + 1/4 = 3/4.' },
  },
  l13_c1: {
    ar: { prompt: 'احسب الجداء: 2/3 × 1/4', explanation: '2/12، وبالاختزال على 2 ← 1/6!' },
    fr: { prompt: 'Calculez le produit : 2/3 × 1/4', explanation: '2/12, simplifié par 2 → 1/6 !' },
    en: { prompt: 'Compute the product: 2/3 × 1/4', explanation: '2/12, simplified by 2 → 1/6!' },
  },
  l13_m1: {
    ar: { prompt: 'احسب: 5/6 − 1/3', explanation: '1/3 = 2/6. إذن 5/6 − 2/6 = 3/6 = 1/2!' },
    fr: { prompt: 'Calculez : 5/6 − 1/3', explanation: '1/3 = 2/6. Donc 5/6 − 2/6 = 3/6 = 1/2 !' },
    en: { prompt: 'Compute: 5/6 − 1/3', explanation: '1/3 = 2/6. So 5/6 − 2/6 = 3/6 = 1/2!' },
  },
  l13_m2: {
    ar: { prompt: 'احسب: 1/2 ÷ 1/4 (تلميح: اضرب في المقلوب)', explanation: 'نضرب في المقلوب: 1/2 × 4/1 = 4/2 = 2!' },
    fr: { prompt: "Calculez : 1/2 ÷ 1/4 (astuce : multipliez par l'inverse)", explanation: '1/2 × 4/1 = 4/2 = 2 !' },
    en: { prompt: 'Compute: 1/2 ÷ 1/4 (hint: multiply by the reciprocal)', explanation: '1/2 × 4/1 = 4/2 = 2!' },
  },
  l13_mp1: {
    ar: { prompt: 'صِل كل عملية بنتيجتها:', explanation: '1/2+1/2 = 1، 1/4+1/4 = 1/2، 3/5−1/5 = 2/5!' },
    fr: { prompt: 'Associez chaque opération à son résultat :', explanation: '1/2+1/2 = 1, 1/4+1/4 = 1/2, 3/5−1/5 = 2/5 !' },
    en: { prompt: 'Match each fraction operation to its result:', explanation: '1/2+1/2 = 1, 1/4+1/4 = 1/2, 3/5−1/5 = 2/5!' },
  },
  l14_p1: {
    ar: { prompt: 'كم تساوي 10% من 150 درهم؟', explanation: '10% تعني ÷ 10: 150 ÷ 10 = 15 درهم!' },
    fr: { prompt: 'Combien font 10% de 150 DH ?', explanation: '10% revient à diviser par 10 : 150 ÷ 10 = 15 DH !' },
    en: { prompt: 'What is 10% of 150 DH?', explanation: '10% means ÷ 10: 150 ÷ 10 = 15 DH!' },
  },
  l14_p2: {
    ar: { prompt: 'كم تساوي 50% من 64 ؟', explanation: '50% هي النصف (1/2): 64 ÷ 2 = 32.' },
    fr: { prompt: 'Combien font 50% de 64 ?', explanation: "50% c'est la moitié (1/2) : 64 ÷ 2 = 32." },
    en: { prompt: 'What is 50% of 64?', explanation: '50% is half (1/2): 64 ÷ 2 = 32.' },
  },
  l14_c1: {
    ar: { prompt: 'حذاء سعره 400 درهم عليه تخفيض 25%. ما السعر الجديد؟', explanation: '25% من 400 = 100 درهم. إذن 400 − 100 = 300 درهم!', optionLabels: { '300 DH': '300 د.م', '325 DH': '325 د.م', '350 DH': '350 د.م', '100 DH': '100 د.م' } },
    fr: { prompt: 'Des chaussures coûtent 400 DH avec une remise de −25%. Quel est le nouveau prix ?', explanation: '25% de 400 = 100 DH. Donc 400 − 100 = 300 DH !' },
    en: { prompt: 'Shoes cost 400 DH with a 25% discount. What is the new price?', explanation: '25% of 400 = 100 DH. So 400 − 100 = 300 DH!' },
  },
  l14_m1: {
    ar: { prompt: 'كم تساوي 20% من 80 ؟', explanation: '10% من 80 = 8 ← إذن 20% = 2 × 8 = 16!' },
    fr: { prompt: 'Combien font 20% de 80 ?', explanation: '10% de 80 = 8 → 20% = 2 × 8 = 16 !' },
    en: { prompt: 'What is 20% of 80?', explanation: '10% of 80 = 8 → 20% = 2 × 8 = 16!' },
  },
  l14_m2: {
    ar: { prompt: 'كم يساوي الكسر 3/4 كنسبة مئوية (%)؟', explanation: 'نحول إلى عدد عشري ثم نسبة مئوية: 3/4 = 0,75 = 75/100 = 75%!' },
    fr: { prompt: 'Combien fait 3/4 en pourcentage (%) ?', explanation: '3/4 = 0,75 = 75/100 = 75% !' },
    en: { prompt: 'What is 3/4 as a percentage?', explanation: '3/4 = 0.75 = 75/100 = 75%!' },
  },
  l14_fm1: {
    ar: { prompt: 'اكتشف الخطأ في هذه الخطوات:', explanation: '10% من 150 = 15، إذن 20% = 2 × 15 = 30 (وليس 20)!' },
    fr: { prompt: "Trouvez l'erreur dans ces étapes :", explanation: '10% de 150 = 15, donc 20% = 2 × 15 = 30 (pas 20) !' },
    en: { prompt: 'Find the mistake in these steps:', explanation: '10% of 150 = 15, so 20% = 2 × 15 = 30 (not 20)!' },
  },
  l15_p1: {
    ar: { prompt: 'قلمان بـ 10 دراهم. كم ثمن 5 أقلام؟', explanation: 'القلم الواحد = 10 ÷ 2 = 5 درهم. إذن 5 × 5 = 25 درهم!' },
    fr: { prompt: '2 stylos coûtent 10 DH. Combien coûtent 5 stylos ?', explanation: '1 stylo = 10 ÷ 2 = 5 DH. Donc 5 × 5 = 25 DH !' },
    en: { prompt: '2 pens cost 10 DH. How much do 5 pens cost?', explanation: '1 pen = 10 ÷ 2 = 5 DH. So 5 × 5 = 25 DH!' },
  },
  l15_p2: {
    ar: { prompt: 'سيارة تقطع 120 كم في ساعتين. كم تقطع في ساعة واحدة؟', explanation: '120 ÷ 2 = 60 كم/س.', optionLabels: { '50 km': '50 كم', '60 km': '60 كم', '70 km': '70 كم', '80 km': '80 كم' } },
    fr: { prompt: 'Une voiture parcourt 120 km en 2 heures. Combien en 1 heure ?', explanation: '120 ÷ 2 = 60 km/h.' },
    en: { prompt: 'A car travels 120 km in 2 hours. How far in 1 hour?', explanation: '120 ÷ 2 = 60 km/h.' },
  },
  l15_c1: {
    ar: { prompt: 'وصفة لـ 4 أشخاص تحتاج 600غ دقيق. كم نحتاج لـ 6 أشخاص؟', explanation: 'للشخص الواحد: 600 ÷ 4 = 150غ. لـ 6 أشخاص: 150 × 6 = 900غ!', optionLabels: { '800 g': '800 غ', '900 g': '900 غ', '1000 g': '1000 غ', '750 g': '750 غ' } },
    fr: { prompt: 'Une recette pour 4 personnes utilise 600 g de farine. Combien pour 6 personnes ?', explanation: 'Pour 1 personne : 600 ÷ 4 = 150 g. Pour 6 : 150 × 6 = 900 g !' },
    en: { prompt: 'A recipe for 4 people uses 600 g of flour. How much for 6 people?', explanation: 'Per person: 600 ÷ 4 = 150 g. For 6 people: 150 × 6 = 900 g!' },
  },
  l15_m1: {
    ar: { prompt: 'اختبار الإتقان: 4 كغ بـ 28 درهم ← كم ثمن 7 كغ؟', explanation: '1 كغ = 28 ÷ 4 = 7 درهم. إذن 7 × 7 = 49 درهم!' },
    fr: { prompt: 'Test de maîtrise : 4 kg à 28 DH → combien pour 7 kg ?', explanation: '1 kg = 28 ÷ 4 = 7 DH. Donc 7 × 7 = 49 DH !' },
    en: { prompt: 'Mastery check: 4 kg cost 28 DH → how much for 7 kg?', explanation: '1 kg = 28 ÷ 4 = 7 DH. So 7 × 7 = 49 DH!' },
  },
  l15_m2: {
    ar: { prompt: 'على الخريطة: 1 سم = 50 كم. المسافة بين الدار البيضاء ومراكش 4,8 سم. كم المسافة الحقيقية؟', explanation: '4,8 × 50 = 48 × 5 = 240 كم! مبروك، أكملت العالم 3!', optionLabels: { '200 km': '200 كم', '220 km': '220 كم', '240 km': '240 كم', '260 km': '260 كم' } },
    fr: { prompt: 'Sur une carte, 1 cm = 50 km. Entre Casablanca et Marrakech il y a 4,8 cm. Quelle est la distance réelle ?', explanation: '4,8 × 50 = 48 × 5 = 240 km ! Bravo, vous avez terminé le Monde 3 !' },
    en: { prompt: 'On a map, 1 cm = 50 km. Casablanca to Marrakech is 4.8 cm. What is the real distance?', explanation: '4.8 × 50 = 48 × 5 = 240 km! Congrats, you completed World 3!' },
  },
  l15_as1: {
    ar: { prompt: 'رتّب الخطوات لإيجاد ثمن 5 كغ:', explanation: 'أولاً نجد ثمن 1 كغ (6 درهم)، ثم نضرب في 5 (30 درهم)!', stepLabels: { '1 kg = 18 ÷ 3 = 6 DH': '1 كغ = 18 ÷ 3 = 6 د.م', '5 kg = 5 × 6': '5 كغ = 5 × 6', 'Natija = 30 DH': 'النتيجة = 30 د.م' } },
    fr: { prompt: 'Ordonnez les étapes pour trouver le prix de 5 kg :', explanation: "D'abord trouvez le prix d'1 kg (6 DH), puis multipliez par 5 (30 DH) !", stepLabels: { 'Natija = 30 DH': 'Résultat = 30 DH' } },
    en: { prompt: 'Arrange the steps to find the price of 5 kg:', explanation: 'First find the price of 1 kg (6 DH), then multiply by 5 (30 DH)!', stepLabels: { 'Natija = 30 DH': 'Result = 30 DH' } },
  },
};

const SPECIAL_L10N: Record<string, Record<AppLanguageCode, LocalizedQuestionText>> = {
  pt_1: {
    ar: { prompt: 'لنبدأ بسؤال سهل! كم يساوي 18 + 14 ؟', explanation: '18 + 10 = 28، ثم نضيف 4 فنحصل على 32.' },
    fr: { prompt: 'Commençons facilement ! Combien font 18 + 14 ?', explanation: '18 + 10 = 28, puis + 4 = 32.' },
    en: { prompt: "Let's start easy! What is 18 + 14?", explanation: '18 + 10 = 28, plus 4 equals 32.' },
  },
  pt_2: {
    ar: { prompt: 'كم يساوي 8 × 7 ؟', explanation: 'الناتج هو: 8 × 7 = 56.' },
    fr: { prompt: 'Combien font 8 × 7 ?', explanation: '8 × 7 = 56.' },
    en: { prompt: 'What is 8 × 7?', explanation: '8 × 7 = 56.' },
  },
  pt_3: {
    ar: { prompt: 'انتبه لأولوية العمليات! كم يساوي 4 + 3 × 5 ؟', explanation: 'الضرب قبل الجمع: 3 × 5 = 15، ثم 4 + 15 = 19.' },
    fr: { prompt: 'Attention à la priorité ! Combien font 4 + 3 × 5 ?', explanation: 'Multiplication avant addition : 3 × 5 = 15, puis 4 + 15 = 19.' },
    en: { prompt: 'Watch the order of operations! What is 4 + 3 × 5?', explanation: 'Multiply before adding: 3 × 5 = 15, then 4 + 15 = 19.' },
  },
  pt_4: {
    ar: { prompt: 'أي عدد أكبر: 4,7 أم 4,38 ؟', explanation: '4,7 = 4,70، و 70 أكبر من 38.', optionLabels: { 'Égaux (=)': 'متساويان (=)' } },
    fr: { prompt: 'Quel nombre est le plus grand : 4,7 ou 4,38 ?', explanation: '4,7 = 4,70 et 70 > 38.', optionLabels: { 'Égaux (=)': 'Égaux (=)' } },
    en: { prompt: 'Which number is larger: 4.7 or 4.38?', explanation: '4.7 = 4.70, and 70 > 38.', optionLabels: { 'Égaux (=)': 'Equal (=)' } },
  },
  pt_5: {
    ar: { prompt: 'كم يساوي 2,5 × 0,4 ؟', explanation: '25 × 4 = 100، مع رقمين بعد الفاصلة ← 1,00 = 1.' },
    fr: { prompt: 'Combien font 2,5 × 0,4 ?', explanation: '25 × 4 = 100, avec deux chiffres après la virgule → 1,00 = 1.' },
    en: { prompt: 'What is 2.5 × 0.4?', explanation: '25 × 4 = 100, with two decimal places → 1.00 = 1.' },
  },
  pt_6: {
    ar: { prompt: 'كم تساوي ثلاثة أرباع (3/4) من 20 ؟', explanation: '20 ÷ 4 = 5، ثم 5 × 3 = 15.' },
    fr: { prompt: 'Combien font les 3/4 de 20 ?', explanation: '20 ÷ 4 = 5, puis 5 × 3 = 15.' },
    en: { prompt: 'What is 3/4 of 20?', explanation: '20 ÷ 4 = 5, then 5 × 3 = 15.' },
  },
  pt_7: {
    ar: { prompt: 'تخفيض 20% على 250 درهم. كم قيمة التخفيض؟', explanation: '10% من 250 = 25 ← إذن 20% = 50 درهم.', optionLabels: { '25 DH': '25 د.م', '40 DH': '40 د.م', '50 DH': '50 د.م', '60 DH': '60 د.م' } },
    fr: { prompt: 'Une remise de 20% sur 250 DH. Quel est le montant de la remise ?', explanation: '10% de 250 = 25 → 20% = 50 DH.' },
    en: { prompt: 'A 20% discount on 250 DH. How much is the discount?', explanation: '10% of 250 = 25 → 20% = 50 DH.' },
  },
  pt_8: {
    ar: { prompt: '3 كغ بـ 24 درهم. كم ثمن 5 كغ؟', explanation: 'ثمن 1 كغ = 8 درهم ← 5 × 8 = 40 درهم!', optionLabels: { '35 DH': '35 د.م', '40 DH': '40 د.م', '42 DH': '42 د.م', '45 DH': '45 د.م' } },
    fr: { prompt: '3 kg coûtent 24 DH. Combien coûtent 5 kg ?', explanation: '1 kg = 8 DH → 5 × 8 = 40 DH !' },
    en: { prompt: '3 kg cost 24 DH. How much do 5 kg cost?', explanation: '1 kg = 8 DH → 5 × 8 = 40 DH!' },
  },
  b1_1: {
    ar: { prompt: 'كم يساوي 47 + 36 ؟', explanation: '40 + 30 = 70، و 7 + 6 = 13 ← 83.' },
    fr: { prompt: 'Combien font 47 + 36 ?', explanation: '40 + 30 = 70 et 7 + 6 = 13 → 83.' },
    en: { prompt: 'What is 47 + 36?', explanation: '40 + 30 = 70 and 7 + 6 = 13 → 83.' },
  },
  b1_2: {
    ar: { prompt: 'احسب: 100 − 43', explanation: '43 + 7 = 50، ثم + 50 = 100 ← 57.' },
    fr: { prompt: 'Calculez : 100 − 43', explanation: '43 + 7 = 50, puis + 50 = 100 → 57.' },
    en: { prompt: 'Compute: 100 − 43', explanation: '43 + 7 = 50, plus 50 = 100 → 57.' },
  },
  b1_3: {
    ar: { prompt: 'احسب: 9 × 8', explanation: 'جداء 9 في 8 يساوي 72.' },
    fr: { prompt: 'Calculez : 9 × 8', explanation: '9 × 8 = 72.' },
    en: { prompt: 'Compute: 9 × 8', explanation: '9 × 8 = 72.' },
  },
  b1_4: {
    ar: { prompt: 'احسب: 84 ÷ 7', explanation: 'لأن 7 × 12 = 84، إذن الناتج 12.' },
    fr: { prompt: 'Calculez : 84 ÷ 7', explanation: '7 × 12 = 84.' },
    en: { prompt: 'Compute: 84 ÷ 7', explanation: '7 × 12 = 84.' },
  },
  b1_5: {
    ar: { prompt: 'احسب: 5 + 4 × 6', explanation: '4 × 6 = 24، ثم + 5 = 29.' },
    fr: { prompt: 'Calculez : 5 + 4 × 6', explanation: '4 × 6 = 24, puis + 5 = 29.' },
    en: { prompt: 'Compute: 5 + 4 × 6', explanation: '4 × 6 = 24, then + 5 = 29.' },
  },
  b2_1: {
    ar: { prompt: 'احسب: 0,5 + 0,75', explanation: 'نوحد الخانات: 0,50 + 0,75 = 1,25.' },
    fr: { prompt: 'Calculez : 0,5 + 0,75', explanation: '0,50 + 0,75 = 1,25.' },
    en: { prompt: 'Compute: 0.5 + 0.75', explanation: '0.50 + 0.75 = 1.25.' },
  },
  b2_2: {
    ar: { prompt: 'أي عدد أصغر؟', explanation: '3,09 أصغر من 3,90.', optionLabels: { 'Égaux (=)': 'متساويان (=)' } },
    fr: { prompt: 'Quel nombre est le plus petit ?', explanation: '3,09 < 3,90.', optionLabels: { 'Égaux (=)': 'Égaux (=)' } },
    en: { prompt: 'Which number is smaller?', explanation: '3.09 < 3.90.', optionLabels: { 'Égaux (=)': 'Equal (=)' } },
  },
  b2_3: {
    ar: { prompt: 'احسب: 5,4 − 1,8', explanation: '5,4 − 1,0 = 4,4؛ ثم − 0,8 = 3,6.' },
    fr: { prompt: 'Calculez : 5,4 − 1,8', explanation: '5,4 − 1,0 = 4,4 ; puis − 0,8 = 3,6.' },
    en: { prompt: 'Compute: 5.4 − 1.8', explanation: '5.4 − 1.0 = 4.4; then − 0.8 = 3.6.' },
  },
  b2_4: {
    ar: { prompt: 'احسب: 1,2 × 10', explanation: 'نُحرّك الفاصلة خانة واحدة نحو اليمين ← 12.' },
    fr: { prompt: 'Calculez : 1,2 × 10', explanation: "Déplacez la virgule d'un rang vers la droite → 12." },
    en: { prompt: 'Compute: 1.2 × 10', explanation: 'Move the decimal point 1 place right → 12.' },
  },
  b2_5: {
    ar: { prompt: 'احسب: 6 ÷ 0,5', explanation: 'القسمة على 0,5 تساوي الضرب في 2 ← 12!' },
    fr: { prompt: 'Calculez : 6 ÷ 0,5', explanation: 'Diviser par 0,5 revient à multiplier par 2 → 12 !' },
    en: { prompt: 'Compute: 6 ÷ 0.5', explanation: 'Dividing by 0.5 is the same as multiplying by 2 → 12!' },
  },
  b3_1: {
    ar: { prompt: 'كم تساوي 2/3 من 24 ؟', explanation: '24 ÷ 3 = 8، ثم 8 × 2 = 16.' },
    fr: { prompt: 'Combien font 2/3 de 24 ?', explanation: '24 ÷ 3 = 8, puis 8 × 2 = 16.' },
    en: { prompt: 'What is 2/3 of 24?', explanation: '24 ÷ 3 = 8, then 8 × 2 = 16.' },
  },
  b3_2: {
    ar: { prompt: 'اختزل الكسر 12/18:', explanation: 'اقسم البسط والمقام على 6 ← 2/3.' },
    fr: { prompt: 'Simplifiez la fraction 12/18 :', explanation: 'Divisez le numérateur et le dénominateur par 6 → 2/3.' },
    en: { prompt: 'Simplify the fraction 12/18:', explanation: 'Divide top and bottom by 6 → 2/3.' },
  },
  b3_3: {
    ar: { prompt: 'احسب: 1/4 + 2/4', explanation: 'نفس المقام: (1 + 2)/4 = 3/4.' },
    fr: { prompt: 'Calculez : 1/4 + 2/4', explanation: 'Même dénominateur : (1 + 2)/4 = 3/4.' },
    en: { prompt: 'Compute: 1/4 + 2/4', explanation: 'Same denominator: (1 + 2)/4 = 3/4.' },
  },
  b3_4: {
    ar: { prompt: 'كم تساوي 15% من 200 درهم؟', explanation: '10% = 20 و 5% = 10 ← المجموع 30 درهم.', optionLabels: { '15 DH': '15 د.م', '20 DH': '20 د.م', '30 DH': '30 د.م', '45 DH': '45 د.م' } },
    fr: { prompt: 'Combien font 15% de 200 DH ?', explanation: '10% = 20 et 5% = 10 → 30 DH.' },
    en: { prompt: 'What is 15% of 200 DH?', explanation: '10% = 20 and 5% = 10 → 30 DH.' },
  },
  b3_5: {
    ar: { prompt: '4 أقلام بـ 20 درهم. كم ثمن 7 أقلام؟', explanation: 'القلم الواحد بـ 5 درهم ← 7 × 5 = 35 درهم.', optionLabels: { '28 DH': '28 د.م', '32 DH': '32 د.م', '35 DH': '35 د.م', '40 DH': '40 د.م' } },
    fr: { prompt: '4 stylos coûtent 20 DH. Combien coûtent 7 stylos ?', explanation: '1 stylo = 5 DH → 7 × 5 = 35 DH.' },
    en: { prompt: '4 pens cost 20 DH. How much do 7 pens cost?', explanation: '1 pen = 5 DH → 7 × 5 = 35 DH.' },
  },
};

export function exercisePrompt(ex: MathExercise, lang: AppLanguageCode): string {
  return EXERCISES_L10N[ex.id]?.[lang]?.prompt ?? ex.promptDarija;
}

export function exerciseExplanation(ex: MathExercise, lang: AppLanguageCode): string {
  return EXERCISES_L10N[ex.id]?.[lang]?.explanation ?? ex.explanationDarija;
}

export function exerciseOptionLabel(exId: string, canonical: string, lang: AppLanguageCode): string {
  return EXERCISES_L10N[exId]?.[lang]?.optionLabels?.[canonical] ?? commonOptionLabel(canonical, lang);
}

export function exerciseStepLabel(exId: string, canonical: string, lang: AppLanguageCode): string {
  return EXERCISES_L10N[exId]?.[lang]?.stepLabels?.[canonical] ?? canonical;
}

export function questionPrompt(q: PlacementQuestion, lang: AppLanguageCode): string {
  return SPECIAL_L10N[q.id]?.[lang]?.prompt ?? q.promptDarija;
}

export function questionExplanation(q: PlacementQuestion, lang: AppLanguageCode): string {
  return SPECIAL_L10N[q.id]?.[lang]?.explanation ?? q.explanationDarija;
}

export function questionOptionLabel(q: PlacementQuestion, canonical: string, lang: AppLanguageCode): string {
  return SPECIAL_L10N[q.id]?.[lang]?.optionLabels?.[canonical] ?? commonOptionLabel(canonical, lang);
}

export function reviewPrompt(item: ReviewItem, lang: AppLanguageCode): string {
  return EXERCISES_L10N[item.questionId]?.[lang]?.prompt ?? item.promptDarija;
}

export function reviewExplanation(item: ReviewItem, lang: AppLanguageCode): string {
  return EXERCISES_L10N[item.questionId]?.[lang]?.explanation ?? item.explanationDarija;
}

export function reviewOptionOrValue(item: ReviewItem, value: string, lang: AppLanguageCode): string {
  return EXERCISES_L10N[item.questionId]?.[lang]?.optionLabels?.[value] ?? commonOptionLabel(value, lang);
}
