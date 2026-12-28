import type { AppLanguageCode, LessonExample, LocalizedExampleText, MathLevel } from './types';

interface LevelMetaText {
  title: string;
  intro: string;
  ruleTitle: string;
  ruleFormula: string;
  tip: string;
  examples: LocalizedExampleText[];
}

const LEVELS_META: Record<number, Record<AppLanguageCode, LevelMetaText>> = {
  1: {
    ar: {
      title: 'الجمع',
      intro: 'الجمع هو إضافة عدد إلى عدد آخر لمعرفة المجموع. ابدأ دائماً بالوحدات ثم العشرات!',
      ruleTitle: 'قاعدة: المجموع',
      ruleFormula: 'a + b = b + a  (الترتيب لا يغيّر النتيجة)',
      tip: 'حيلة: ابدأ بالعدد الأكبر وأضف إليه الأصغر ليكون الحساب أسهل!',
      examples: [
        { title: 'الإكمال إلى 10', steps: ['العدد 8 يحتاج 2 ليصبح 10', 'نقسّم 7 إلى 2 + 5', '10 + 5 = 15'], result: '15' },
        { title: 'الجمع بالدرهم', steps: ['اجمع العشرات: 20 + 10 = 30', 'اجمع الوحدات: 4 + 8 = 12', '30 + 12 = 42 د.م'], result: '42' },
      ],
    },
    fr: {
      title: 'Addition',
      intro: "L'addition consiste à réunir deux nombres pour trouver leur somme. Commence toujours par les unités, puis les dizaines !",
      ruleTitle: 'Règle : La somme',
      ruleFormula: "a + b = b + a  (l'ordre ne change pas le résultat)",
      tip: "Astuce : pars du plus grand nombre et ajoute le plus petit, c'est plus rapide !",
      examples: [
        { title: 'Complément à 10', steps: ['8 a besoin de 2 pour faire 10', 'Décompose 7 en 2 + 5', '10 + 5 = 15'], result: '15' },
        { title: 'Addition en dirhams', steps: ['Additionne les dizaines : 20 + 10 = 30', 'Additionne les unités : 4 + 8 = 12', '30 + 12 = 42 DH'], result: '42' },
      ],
    },
    en: {
      title: 'Addition',
      intro: 'Addition means combining two numbers to find their total sum. Always start with the ones place, then the tens!',
      ruleTitle: 'Rule: The Sum',
      ruleFormula: "a + b = b + a  (order doesn't change the sum)",
      tip: 'Tip: start from the bigger number and add the smaller one for faster mental math!',
      examples: [
        { title: 'Make 10 First', steps: ['8 needs 2 more to make 10', 'Split 7 into 2 + 5', '10 + 5 = 15'], result: '15' },
        { title: 'Adding Dirhams', steps: ['Add the tens: 20 + 10 = 30', 'Add the ones: 4 + 8 = 12', '30 + 12 = 42 DH'], result: '42' },
      ],
    },
  },
  2: {
    ar: {
      title: 'الطرح',
      intro: 'الطرح هو إنقاص عدد من عدد آخر لمعرفة الفرق أو الباقي.',
      ruleTitle: 'قاعدة: الفرق',
      ruleFormula: 'a − b = c  ⟺  c + b = a',
      tip: 'للتحقق من إجابتك، اجمع النتيجة مع العدد الذي طرحته!',
      examples: [
        { title: 'طريقة القفز', steps: ['اطرح 10: 42 − 10 = 32', 'اطرح 5: 32 − 5 = 27'], result: '27' },
        { title: 'الباقي من 100 د.م', steps: ['37 + 3 = 40', '40 + 60 = 100', '3 + 60 = 63'], result: '63' },
      ],
    },
    fr: {
      title: 'Soustraction',
      intro: "La soustraction consiste à enlever un nombre d'un autre pour trouver la différence ou le reste.",
      ruleTitle: 'Règle : La différence',
      ruleFormula: 'a − b = c  ⟺  c + b = a',
      tip: 'Pour vérifier ta réponse, additionne le résultat et le nombre soustrait !',
      examples: [
        { title: 'Méthode des sauts', steps: ['Enlève 10 : 42 − 10 = 32', 'Enlève 5 : 32 − 5 = 27'], result: '27' },
        { title: 'Rendre la monnaie sur 100 DH', steps: ['37 + 3 = 40', '40 + 60 = 100', '3 + 60 = 63'], result: '63' },
      ],
    },
    en: {
      title: 'Subtraction',
      intro: 'Subtraction means taking one number away from another to find the difference or what remains.',
      ruleTitle: 'Rule: The Difference',
      ruleFormula: 'a − b = c  ⟺  c + b = a',
      tip: 'To double-check your answer, add the result back to the number you subtracted!',
      examples: [
        { title: 'Jump Strategy', steps: ['Subtract 10: 42 − 10 = 32', 'Subtract 5: 32 − 5 = 27'], result: '27' },
        { title: 'Change from 100 DH', steps: ['37 + 3 = 40', '40 + 60 = 100', '3 + 60 = 63'], result: '63' },
      ],
    },
  },
  3: {
    ar: {
      title: 'الضرب',
      intro: 'الضرب هو جمع متكرر! بدل كتابة 4 + 4 + 4 نكتب 3 × 4، وتسمى النتيجة الجداء.',
      ruleTitle: 'قاعدة: الجداء',
      ruleFormula: 'a × b = b × a   |   a × 0 = 0   |   a × 1 = a',
      tip: 'فكّك الأعداد الكبيرة: 12 × 5 = (10 × 5) + (2 × 5) = 50 + 10 = 60.',
      examples: [
        { title: 'مفهوم الضرب', steps: ['6 + 6 = 12', '12 + 12 = 24'], result: '24' },
        { title: 'التفكيك لضرب أسهل', steps: ['10 × 3 = 30', '4 × 3 = 12', '30 + 12 = 42'], result: '42' },
      ],
    },
    fr: {
      title: 'Multiplication',
      intro: "La multiplication est une addition répétée ! Au lieu d'écrire 4 + 4 + 4, on écrit 3 × 4. Le résultat s'appelle le produit.",
      ruleTitle: 'Règle : Le produit',
      ruleFormula: 'a × b = b × a   |   a × 0 = 0   |   a × 1 = a',
      tip: 'Décompose les grands nombres : 12 × 5 = (10 × 5) + (2 × 5) = 50 + 10 = 60.',
      examples: [
        { title: 'Sens de la multiplication', steps: ['6 + 6 = 12', '12 + 12 = 24'], result: '24' },
        { title: 'Décomposition', steps: ['10 × 3 = 30', '4 × 3 = 12', '30 + 12 = 42'], result: '42' },
      ],
    },
    en: {
      title: 'Multiplication',
      intro: 'Multiplication is repeated addition! Instead of writing 4 + 4 + 4, write 3 × 4. The result is called the product.',
      ruleTitle: 'Rule: The Product',
      ruleFormula: 'a × b = b × a   |   a × 0 = 0   |   a × 1 = a',
      tip: 'Break up bigger numbers: 12 × 5 = (10 × 5) + (2 × 5) = 50 + 10 = 60.',
      examples: [
        { title: 'What Multiplication Means', steps: ['6 + 6 = 12', '12 + 12 = 24'], result: '24' },
        { title: 'Break It Apart', steps: ['10 × 3 = 30', '4 × 3 = 12', '30 + 12 = 42'], result: '42' },
      ],
    },
  },
  4: {
    ar: {
      title: 'القسمة',
      intro: 'القسمة تعني التوزيع بالتساوي. 20 ÷ 4 تعني: كم مرة يوجد 4 داخل 20؟',
      ruleTitle: 'قاعدة: خارج القسمة',
      ruleFormula: 'a ÷ b = c  ⟺  c × b = a  (b ≠ 0)',
      tip: 'لا يمكن القسمة على صفر في الرياضيات! دائماً b ≠ 0.',
      examples: [
        { title: 'التوزيع بالتساوي', steps: ['ما العدد الذي × 6 = 24؟', '4 × 6 = 24', 'النتيجة هي 4'], result: '4' },
        { title: 'قسمة مع باقٍ', steps: ['5 × 3 = 15 (الأقرب إلى 17)', 'الباقي: 17 − 15 = 2'], result: '3 (الباقي 2)' },
      ],
    },
    fr: {
      title: 'Division',
      intro: 'La division consiste à partager en parts égales. 20 ÷ 4 signifie : combien de fois 4 tient-il dans 20 ?',
      ruleTitle: 'Règle : Le quotient',
      ruleFormula: 'a ÷ b = c  ⟺  c × b = a  (b ≠ 0)',
      tip: 'On ne peut jamais diviser par 0 ! Toujours b ≠ 0.',
      examples: [
        { title: 'Partage équitable', steps: ['Quel nombre × 6 = 24 ?', '4 × 6 = 24', 'Le résultat est 4'], result: '4' },
        { title: 'Division avec reste', steps: ['5 × 3 = 15 (le plus proche de 17)', 'Reste : 17 − 15 = 2'], result: '3 (reste 2)' },
      ],
    },
    en: {
      title: 'Division',
      intro: 'Division means sharing into equal parts. 20 ÷ 4 asks: how many times does 4 fit inside 20?',
      ruleTitle: 'Rule: The Quotient',
      ruleFormula: 'a ÷ b = c  ⟺  c × b = a  (b ≠ 0)',
      tip: 'You can never divide by 0 in math! Always b ≠ 0.',
      examples: [
        { title: 'Equal Sharing', steps: ['Which number × 6 = 24?', '4 × 6 = 24', 'So the answer is 4'], result: '4' },
        { title: 'Division with Remainder', steps: ['5 × 3 = 15 (closest to 17)', 'Remainder: 17 − 15 = 2'], result: '3 (rem 2)' },
      ],
    },
  },
  5: {
    ar: {
      title: 'أولوية العمليات',
      intro: 'عندما تحتوي العبارة على + و − و × و ÷ وأقواس، نتبع ترتيباً ثابتاً للحصول على نفس النتيجة دائماً!',
      ruleTitle: 'الترتيب الصحيح',
      ruleFormula: '1. ( ) الأقواس  ←  2. × و ÷  ←  3. + و −',
      tip: 'الضرب والقسمة دائماً قبل الجمع والطرح، إلا إذا وُجدت أقواس!',
      examples: [
        { title: 'بدون أقواس', steps: ['ابدأ بالضرب: 3 × 4 = 12', 'ثم الجمع: 2 + 12 = 14'], result: '14' },
        { title: 'مع الأقواس', steps: ['ابدأ داخل الأقواس: 2 + 3 = 5', 'ثم الضرب: 5 × 4 = 20'], result: '20' },
      ],
    },
    fr: {
      title: 'Priorité des opérations',
      intro: 'Quand une expression contient +, −, ×, ÷ et des parenthèses, on suit un ordre précis pour obtenir toujours le même résultat !',
      ruleTitle: 'Ordre (PEMDAS)',
      ruleFormula: '1. ( ) Parenthèses  →  2. × et ÷  →  3. + et −',
      tip: 'Multiplication et division toujours avant addition et soustraction, sauf avec des parenthèses !',
      examples: [
        { title: 'Sans parenthèses', steps: ['Commence par × : 3 × 4 = 12', 'Puis + : 2 + 12 = 14'], result: '14' },
        { title: 'Avec parenthèses', steps: ["D'abord les parenthèses : 2 + 3 = 5", 'Puis × : 5 × 4 = 20'], result: '20' },
      ],
    },
    en: {
      title: 'Order of Operations',
      intro: 'When an expression has +, −, ×, ÷, and parentheses, we follow a fixed order so everyone gets the same answer!',
      ruleTitle: 'Order (PEMDAS)',
      ruleFormula: '1. ( ) Parentheses  →  2. × and ÷  →  3. + and −',
      tip: 'Always multiply and divide before adding and subtracting, unless parentheses come first!',
      examples: [
        { title: 'No Parentheses', steps: ['Multiply first: 3 × 4 = 12', 'Then add: 2 + 12 = 14'], result: '14' },
        { title: 'With Parentheses', steps: ['Inside parentheses first: 2 + 3 = 5', 'Then multiply: 5 × 4 = 20'], result: '20' },
      ],
    },
  },
  6: {
    ar: {
      title: 'الأعداد العشرية',
      intro: 'الأعداد العشرية تحتوي على فاصلة تفصل بين الجزء الصحيح (قبل الفاصلة) والجزء العشري (بعد الفاصلة).',
      ruleTitle: 'قاعدة: المراتب',
      ruleFormula: '12,34 → 12 (صحيح) | 3 (أعشار) | 4 (أجزاء من مئة)',
      tip: 'إضافة الصفر في آخر الجزء العشري لا تغيّر القيمة: 2,5 = 2,50 = 2,500!',
      examples: [
        { title: 'قراءة عدد عشري', steps: ['4 هي الوحدات', '7 هي الأعشار', '5 هي الأجزاء من مئة'], result: '4 وحدات و 75 جزءاً من مئة' },
        { title: 'الأصفار في الأخير', steps: ['4 أعشار = 40 جزءاً من مئة', 'إضافة صفر في النهاية لا تغيّر القيمة'], result: 'متساويان (=)' },
      ],
    },
    fr: {
      title: 'Notation décimale',
      intro: 'Les nombres décimaux ont une virgule qui sépare la partie entière (avant) et la partie décimale (après).',
      ruleTitle: 'Règle : Les rangs',
      ruleFormula: '12,34 → 12 (entière) | 3 (dixièmes) | 4 (centièmes)',
      tip: 'Ajouter des zéros à la fin après la virgule ne change rien : 2,5 = 2,50 = 2,500 !',
      examples: [
        { title: 'Lire un décimal', steps: ['4 est le chiffre des unités', '7 est celui des dixièmes', '5 est celui des centièmes'], result: '4 unités et 75 centièmes' },
        { title: 'Zéro inutile', steps: ['4 dixièmes = 40 centièmes', 'Ajouter ou retirer un 0 à la fin ne change pas la valeur'], result: 'Égaux (=)' },
      ],
    },
    en: {
      title: 'Decimal Notation',
      intro: 'Decimal numbers use a decimal mark to separate the whole part (left) from the fractional part (right).',
      ruleTitle: 'Rule: Place Values',
      ruleFormula: '12,34 → 12 (whole) | 3 (tenths) | 4 (hundredths)',
      tip: "Trailing zeros after the decimal don't change the value: 2,5 = 2,50 = 2,500!",
      examples: [
        { title: 'Reading a Decimal', steps: ['4 is in the ones place', '7 is in the tenths place', '5 is in the hundredths place'], result: '4 and 75 hundredths' },
        { title: 'Trailing Zeros', steps: ['4 tenths = 40 hundredths', 'Adding or dropping a final 0 keeps the same value'], result: 'Equal (=)' },
      ],
    },
  },
  7: {
    ar: {
      title: 'مقارنة الأعداد العشرية',
      intro: 'لمقارنة عددين عشريين، قارن الجزء الصحيح أولاً. إن تساويا، أضف أصفاراً ليصبح نفس عدد الأرقام بعد الفاصلة!',
      ruleTitle: 'قاعدة: المقارنة',
      ruleFormula: '3,2 = 3,20  >  3,15  (لأن 20 > 15)',
      tip: 'انتبه! 3,9 أكبر من 3,45 لأن 3,9 = 3,90 و 90 > 45.',
      examples: [
        { title: 'مقارنة سهلة', steps: ['اكتب 4,8 برقمين: 4,80', 'قارن 80 و 25: 80 > 25'], result: '4,8 > 4,25' },
        { title: 'بين 0 و 1', steps: ['0,7 = 0,70', '07 < 70'], result: '0,07 < 0,7' },
      ],
    },
    fr: {
      title: 'Comparer les décimaux',
      intro: "Pour comparer deux décimaux, compare d'abord la partie entière. Si elles sont égales, ajoute des zéros pour avoir le même nombre de chiffres après la virgule !",
      ruleTitle: 'Règle : Comparaison',
      ruleFormula: '3,2 = 3,20  >  3,15  (car 20 > 15)',
      tip: 'Attention ! 3,9 est plus grand que 3,45 car 3,9 = 3,90 et 90 > 45.',
      examples: [
        { title: 'Comparaison facile', steps: ['Écris 4,8 avec 2 chiffres : 4,80', 'Compare 80 et 25 : 80 > 25'], result: '4,8 > 4,25' },
        { title: 'Entre 0 et 1', steps: ['0,7 = 0,70', '07 < 70'], result: '0,07 < 0,7' },
      ],
    },
    en: {
      title: 'Comparing Decimals',
      intro: 'To compare two decimals, compare the whole parts first. If they tie, pad with trailing zeros to match lengths!',
      ruleTitle: 'Rule: Comparison',
      ruleFormula: '3,2 = 3,20  >  3,15  (since 20 > 15)',
      tip: 'Watch out! 3,9 is greater than 3,45 because 3,9 = 3,90 and 90 > 45.',
      examples: [
        { title: 'Easy Comparison', steps: ['Write 4,8 with 2 decimals: 4,80', 'Compare 80 and 25: 80 > 25'], result: '4,8 > 4,25' },
        { title: 'Between 0 and 1', steps: ['0,7 = 0,70', '07 < 70'], result: '0,07 < 0,7' },
      ],
    },
  },
  8: {
    ar: {
      title: 'جمع وطرح الأعداد العشرية',
      intro: 'السر الوحيد: ضع الفاصلة تحت الفاصلة! ثم احسب كالأعداد العادية.',
      ruleTitle: 'قاعدة: محاذاة الفواصل',
      ruleFormula: '12,50 + 3,75 = 16,25',
      tip: 'أكمل بالأصفار حتى لا تخطئ في الطرح: 5 − 1,4 = 5,0 − 1,4 = 3,6.',
      examples: [
        { title: 'جمع أعداد عشرية', steps: ['اكتب: 3,40 + 1,85', '40 + 85 = 125 جزءاً من مئة = 1,25', '3 + 1 + 1,25 = 5,25'], result: '5,25' },
        { title: 'الطرح بالدرهم', steps: ['10 − 2 = 8', '8,00 − 0,35 = 7,65'], result: '7,65' },
      ],
    },
    fr: {
      title: 'Addition & Soustraction',
      intro: "Le seul secret : aligne bien les virgules l'une sous l'autre ! Puis calcule comme avec des entiers.",
      ruleTitle: 'Règle : Aligner les virgules',
      ruleFormula: '12,50 + 3,75 = 16,25',
      tip: 'Complète avec des zéros pour éviter les erreurs : 5 − 1,4 = 5,0 − 1,4 = 3,6.',
      examples: [
        { title: 'Addition décimale', steps: ['Écris : 3,40 + 1,85', '40 + 85 = 125 centièmes = 1,25', '3 + 1 + 1,25 = 5,25'], result: '5,25' },
        { title: 'Soustraction en DH', steps: ['10 − 2 = 8', '8,00 − 0,35 = 7,65'], result: '7,65' },
      ],
    },
    en: {
      title: 'Decimal + and −',
      intro: 'The only secret: line up the decimal marks vertically! Then add or subtract just like whole numbers.',
      ruleTitle: 'Rule: Line Up Decimals',
      ruleFormula: '12,50 + 3,75 = 16,25',
      tip: "Add trailing zeros so you don't slip up: 5 − 1,4 = 5,0 − 1,4 = 3,6.",
      examples: [
        { title: 'Adding Decimals', steps: ['Write: 3,40 + 1,85', '40 + 85 = 125 hundredths = 1,25', '3 + 1 + 1,25 = 5,25'], result: '5,25' },
        { title: 'Subtracting Dirhams', steps: ['10 − 2 = 8', '8,00 − 0,35 = 7,65'], result: '7,65' },
      ],
    },
  },
  9: {
    ar: {
      title: 'ضرب الأعداد العشرية',
      intro: 'اضرب الأعداد بدون فاصلة أولاً، ثم أرجع الفاصلة بعد مجموع عدد الأرقام التي كانت بعدها!',
      ruleTitle: 'قاعدة: الضرب في 10 و 100',
      ruleFormula: '× 10 → نحرّك الفاصلة لليمين برقم  |  × 100 → برقمين',
      tip: 'مثال 0,2 × 0,3: نحسب 2 × 3 = 6، مع رقمين بعد الفاصلة ← 0,06!',
      examples: [
        { title: 'الضرب في 10', steps: ['نحرّك الفاصلة لليمين مرة واحدة'], result: '34,5' },
        { title: 'ضرب عددين عشريين', steps: ['4 × 5 = 20', 'رقمان بعد الفاصلة ← 0,20 = 0,2'], result: '0,2' },
      ],
    },
    fr: {
      title: 'Multiplication décimale',
      intro: 'Enlève les virgules, multiplie normalement, puis replace la virgule avec le total de chiffres après la virgule !',
      ruleTitle: 'Règle : Multiplier par 10, 100',
      ruleFormula: '× 10 → décale de 1 rang à droite  |  × 100 → de 2 rangs',
      tip: 'Exemple 0,2 × 0,3 : 2 × 3 = 6, avec 2 chiffres après la virgule → 0,06 !',
      examples: [
        { title: 'Multiplier par 10', steps: ["On décale la virgule d'un rang vers la droite"], result: '34,5' },
        { title: 'Deux décimaux', steps: ['4 × 5 = 20', 'Deux chiffres après la virgule → 0,20 = 0,2'], result: '0,2' },
      ],
    },
    en: {
      title: 'Decimal Multiplication',
      intro: 'Ignore the decimals, multiply normally, then place the decimal back with the total count of decimal digits!',
      ruleTitle: 'Rule: Multiply by 10, 100',
      ruleFormula: '× 10 → shift right 1 place  |  × 100 → shift right 2 places',
      tip: 'Example 0,2 × 0,3: 2 × 3 = 6, with 2 decimal digits → 0,06!',
      examples: [
        { title: 'Multiply by 10', steps: ['Move the decimal 1 place to the right'], result: '34,5' },
        { title: 'Two Decimals', steps: ['4 × 5 = 20', '2 decimal places → 0,20 = 0,2'], result: '0,2' },
      ],
    },
  },
  10: {
    ar: {
      title: 'قسمة الأعداد العشرية',
      intro: 'عند القسمة على 10 أو 100 نحرّك الفاصلة لليسار! وعند القسمة على عدد عشري نضرب الطرفين في 10 أو 100 لإزالة الفاصلة.',
      ruleTitle: 'قاعدة: القسمة على 10 و 100',
      ruleFormula: '÷ 10 → الفاصلة لليسار برقم  |  6 ÷ 0,5 = 60 ÷ 5 = 12',
      tip: 'القسمة على 0,5 تساوي الضرب في 2! لأن النصف يتكرر مرتين في الواحد.',
      examples: [
        { title: 'القسمة على 10', steps: ['حرّك الفاصلة لليسار برقم واحد'], result: '4,56' },
        { title: 'القسمة على عدد عشري', steps: ['اضرب البسط والمقام في 10: 80 ÷ 2', '80 ÷ 2 = 40'], result: '40' },
      ],
    },
    fr: {
      title: 'Division décimale',
      intro: 'Diviser par 10 ou 100 décale la virgule à gauche ! Pour diviser par un décimal, multiplie les deux par 10 ou 100.',
      ruleTitle: 'Règle : Diviser par 10, 100',
      ruleFormula: '÷ 10 → virgule à gauche de 1  |  6 ÷ 0,5 = 60 ÷ 5 = 12',
      tip: 'Diviser par 0,5 revient à multiplier par 2 !',
      examples: [
        { title: 'Diviser par 10', steps: ["Décale la virgule d'un rang vers la gauche"], result: '4,56' },
        { title: 'Diviser par un décimal', steps: ['Multiplie les deux par 10 : 80 ÷ 2', '80 ÷ 2 = 40'], result: '40' },
      ],
    },
    en: {
      title: 'Decimal Division',
      intro: 'Dividing by 10 or 100 shifts the decimal left! To divide by a decimal, multiply both numbers by 10 or 100 first.',
      ruleTitle: 'Rule: Divide by 10, 100',
      ruleFormula: '÷ 10 → shift left 1 place  |  6 ÷ 0,5 = 60 ÷ 5 = 12',
      tip: 'Dividing by 0,5 is the same as multiplying by 2!',
      examples: [
        { title: 'Divide by 10', steps: ['Shift the decimal 1 place to the left'], result: '4,56' },
        { title: 'Dividing by a Decimal', steps: ['Multiply both by 10: 80 ÷ 2', '80 ÷ 2 = 40'], result: '40' },
      ],
    },
  },
  11: {
    ar: {
      title: 'فهم الكسور',
      intro: 'الكسر a/b يبيّن كم جزءاً أخذنا (البسط = a) من مجموع الأجزاء المتساوية (المقام = b).',
      ruleTitle: 'قاعدة: البسط / المقام',
      ruleFormula: '3/4 = 3 أجزاء من أصل 4 (= 0,75)',
      tip: 'تخيّل بيتزا مقسّمة إلى 4 قطع: إذا أكلت 1/4 يبقى 3/4!',
      examples: [
        { title: 'نصف البيتزا', steps: ['نصف 1 هو 1 ÷ 2', '1 ÷ 2 = 0,5'], result: '0,5' },
        { title: 'كسور مشهورة', steps: ['1/4 = 0,25', '3 × 0,25 = 0,75'], result: '0,75' },
      ],
    },
    fr: {
      title: 'Comprendre les fractions',
      intro: "Une fraction a/b indique combien de parts on prend (numérateur = a) sur le total de parts égales (dénominateur = b).",
      ruleTitle: 'Règle : Numérateur / Dénominateur',
      ruleFormula: '3/4 = 3 parts prises sur 4 (= 0,75)',
      tip: 'Imagine une pizza coupée en 4 : si tu manges 1/4, il reste 3/4 !',
      examples: [
        { title: 'Une moitié', steps: ['La moitié de 1 est 1 ÷ 2', '1 ÷ 2 = 0,5'], result: '0,5' },
        { title: 'Fractions courantes', steps: ['1/4 = 0,25', '3 × 0,25 = 0,75'], result: '0,75' },
      ],
    },
    en: {
      title: 'Understanding Fractions',
      intro: 'A fraction a/b shows how many parts we take (numerator = a) out of equal parts in total (denominator = b).',
      ruleTitle: 'Rule: Numerator / Denominator',
      ruleFormula: '3/4 = 3 parts out of 4 (= 0,75)',
      tip: 'Picture a pizza cut into 4 slices: eat 1/4, and 3/4 is left!',
      examples: [
        { title: 'Half a Pizza', steps: ['Half of 1 is 1 ÷ 2', '1 ÷ 2 = 0,5'], result: '0,5' },
        { title: 'Common Fractions', steps: ['1/4 = 0,25', '3 × 0,25 = 0,75'], result: '0,75' },
      ],
    },
  },
  12: {
    ar: {
      title: 'اختزال الكسور',
      intro: 'إذا ضربنا أو قسمنا البسط والمقام على نفس العدد لا تتغيّر قيمة الكسر! هذا هو الاختزال.',
      ruleTitle: 'قاعدة: الاختزال',
      ruleFormula: '(a ÷ k) / (b ÷ k) = a / b',
      tip: 'ابحث عن أكبر عدد يقسم البسط والمقام معاً!',
      examples: [
        { title: 'الاختزال على 2', steps: ['اقسم البسط على 2: 4 ÷ 2 = 2', 'اقسم المقام على 2: 6 ÷ 2 = 3'], result: '2/3' },
        { title: 'الاختزال على 3', steps: ['6 ÷ 3 = 2', '9 ÷ 3 = 3'], result: '2/3' },
      ],
    },
    fr: {
      title: 'Simplifier les fractions',
      intro: "Multiplier ou diviser le haut et le bas par le même nombre ne change pas la valeur d'une fraction !",
      ruleTitle: 'Règle : Simplification',
      ruleFormula: '(a ÷ k) / (b ÷ k) = a / b',
      tip: 'Cherche le plus grand nombre qui divise le haut et le bas (PGCD) !',
      examples: [
        { title: 'Simplifier par 2', steps: ['Haut ÷ 2 : 4 ÷ 2 = 2', 'Bas ÷ 2 : 6 ÷ 2 = 3'], result: '2/3' },
        { title: 'Simplifier par 3', steps: ['6 ÷ 3 = 2', '9 ÷ 3 = 3'], result: '2/3' },
      ],
    },
    en: {
      title: 'Simplifying Fractions',
      intro: "Multiplying or dividing both top and bottom by the same number keeps the fraction's value unchanged!",
      ruleTitle: 'Rule: Simplification',
      ruleFormula: '(a ÷ k) / (b ÷ k) = a / b',
      tip: 'Look for the largest number that divides both top and bottom (GCD)!',
      examples: [
        { title: 'Simplify by 2', steps: ['Top ÷ 2: 4 ÷ 2 = 2', 'Bottom ÷ 2: 6 ÷ 2 = 3'], result: '2/3' },
        { title: 'Simplify by 3', steps: ['6 ÷ 3 = 2', '9 ÷ 3 = 3'], result: '2/3' },
      ],
    },
  },
  13: {
    ar: {
      title: 'العمليات على الكسور',
      intro: 'في الجمع والطرح يجب توحيد المقام! وفي الضرب نضرب البسط في البسط والمقام في المقام.',
      ruleTitle: 'قاعدة: الجمع والضرب',
      ruleFormula: 'a/c + b/c = (a+b)/c   |   (a/b) × (c/d) = (a×c)/(b×d)',
      tip: 'إن لم يكن المقامان متساويين، وحّدهما قبل الجمع أو الطرح!',
      examples: [
        { title: 'جمع بمقام موحّد', steps: ['حوّل 1/2 إلى 2/4', '2/4 + 1/4 = 3/4'], result: '3/4' },
        { title: 'ضرب الكسور', steps: ['2 × 3 = 6', '3 × 5 = 15', 'اختزل على 3: 6/15 = 2/5'], result: '2/5' },
      ],
    },
    fr: {
      title: 'Opérations sur les fractions',
      intro: 'Pour additionner ou soustraire, il faut le même dénominateur ! Pour multiplier : haut × haut et bas × bas.',
      ruleTitle: 'Règle : + et ×',
      ruleFormula: 'a/c + b/c = (a+b)/c   |   (a/b) × (c/d) = (a×c)/(b×d)',
      tip: "Trouve d'abord un dénominateur commun avant d'additionner !",
      examples: [
        { title: 'Même dénominateur', steps: ['Transforme 1/2 en 2/4', '2/4 + 1/4 = 3/4'], result: '3/4' },
        { title: 'Multiplier deux fractions', steps: ['2 × 3 = 6', '3 × 5 = 15', 'Simplifie par 3 : 6/15 = 2/5'], result: '2/5' },
      ],
    },
    en: {
      title: 'Fraction Operations',
      intro: 'To add or subtract, you need the same denominator! To multiply: top × top and bottom × bottom.',
      ruleTitle: 'Rule: + and ×',
      ruleFormula: 'a/c + b/c = (a+b)/c   |   (a/b) × (c/d) = (a×c)/(b×d)',
      tip: 'Always find a common denominator before adding or subtracting!',
      examples: [
        { title: 'Common Denominator', steps: ['Rewrite 1/2 as 2/4', '2/4 + 1/4 = 3/4'], result: '3/4' },
        { title: 'Multiplying Fractions', steps: ['2 × 3 = 6', '3 × 5 = 15', 'Simplify by 3: 6/15 = 2/5'], result: '2/5' },
      ],
    },
  },
  14: {
    ar: {
      title: 'النسبة المئوية (%)',
      intro: 'النسبة المئوية (%) تعني "من مئة". إذن 25% = 25/100 = 0,25 = 1/4، وهي مفيدة جداً في التخفيضات!',
      ruleTitle: 'قاعدة: حساب p% من عدد',
      ruleFormula: 'p% من N = (p ÷ 100) × N',
      tip: '10% سهلة جداً: اقسم على 10 فقط! و 20% = 2 × 10%!',
      examples: [
        { title: 'تخفيض 20% على قميص', steps: ['10% من 200 = 20 د.م', '20% = 2 × 20 = 40 د.م'], result: 'تخفيض 40 د.م' },
        { title: '25% = الربع (1/4)', steps: ['80 ÷ 4 = 20'], result: '20' },
      ],
    },
    fr: {
      title: 'Pourcentages (%)',
      intro: 'Un pourcentage (%) signifie « sur 100 ». 25% = 25/100 = 0,25 = 1/4. Très utile pour calculer les soldes !',
      ruleTitle: "Règle : Calculer p% d'un nombre",
      ruleFormula: 'p% de N = (p ÷ 100) × N',
      tip: '10% est super facile : divise par 10 ! Et 20% = 2 × 10% !',
      examples: [
        { title: 'Solde −20% sur une chemise', steps: ['10% de 200 = 20 DH', '20% = 2 × 20 = 40 DH'], result: '40 DH de réduction' },
        { title: '25% = un quart (1/4)', steps: ['80 ÷ 4 = 20'], result: '20' },
      ],
    },
    en: {
      title: 'Percentages (%)',
      intro: 'Percent (%) means "out of 100". So 25% = 25/100 = 0,25 = 1/4 — super useful for shopping discounts!',
      ruleTitle: 'Rule: Find p% of a Number',
      ruleFormula: 'p% of N = (p ÷ 100) × N',
      tip: '10% is super easy: just divide by 10! And 20% = 2 × 10%!',
      examples: [
        { title: '20% Off a Shirt', steps: ['10% of 200 = 20 DH', '20% = 2 × 20 = 40 DH'], result: '40 DH discount' },
        { title: '25% = One Quarter (1/4)', steps: ['80 ÷ 4 = 20'], result: '20' },
      ],
    },
  },
  15: {
    ar: {
      title: 'التناسب',
      intro: 'التناسب يعني أن مقدارين يتغيّران بنفس النسبة. نستخدم القاعدة الثلاثية لحساب القيمة المطلوبة!',
      ruleTitle: 'قاعدة: القاعدة الثلاثية',
      ruleFormula: 'إذا كان a → b و c → x، فإن x = (b × c) ÷ a',
      tip: 'احسب ثمن الوحدة الواحدة أولاً، ثم اضرب في العدد المطلوب!',
      examples: [
        { title: 'المرور إلى الوحدة', steps: ['1 كغ = 18 ÷ 3 = 6 د.م', '5 كغ = 5 × 6 = 30 د.م'], result: '30 د.م' },
        { title: 'السرعة والمسافة', steps: ['80 × 3 = 240 كم'], result: '240 كم' },
      ],
    },
    fr: {
      title: 'Proportionnalité',
      intro: 'Deux grandeurs sont proportionnelles quand elles évoluent dans le même rapport. On utilise la règle de trois !',
      ruleTitle: 'Règle : Règle de trois',
      ruleFormula: 'Si a → b et c → x, alors  x = (b × c) ÷ a',
      tip: "Trouve le prix d'une seule unité (passage à l'unité), puis multiplie !",
      examples: [
        { title: "Passage à l'unité", steps: ['1 kg = 18 ÷ 3 = 6 DH', '5 kg = 5 × 6 = 30 DH'], result: '30 DH' },
        { title: 'Vitesse et distance', steps: ['80 × 3 = 240 km'], result: '240 km' },
      ],
    },
    en: {
      title: 'Proportions',
      intro: 'Two quantities are proportional when they grow by the same ratio. Use the rule of three to solve them!',
      ruleTitle: 'Rule: Rule of Three',
      ruleFormula: 'If a → b and c → x, then  x = (b × c) ÷ a',
      tip: 'Find the cost of 1 unit first (unit rate), then multiply by how many you need!',
      examples: [
        { title: 'Unit Rate Method', steps: ['1 kg = 18 ÷ 3 = 6 DH', '5 kg = 5 × 6 = 30 DH'], result: '30 DH' },
        { title: 'Speed & Distance', steps: ['80 × 3 = 240 km'], result: '240 km' },
      ],
    },
  },
};

export function levelTitle(level: MathLevel, lang: AppLanguageCode): string {
  return LEVELS_META[level.number]?.[lang]?.title ?? level.termFr;
}

export function levelIntro(level: MathLevel, lang: AppLanguageCode): string {
  return LEVELS_META[level.number]?.[lang]?.intro ?? level.introDarija;
}

export function levelKeyRuleTitle(level: MathLevel, lang: AppLanguageCode): string {
  return LEVELS_META[level.number]?.[lang]?.ruleTitle ?? level.keyRuleTitle;
}

export function levelKeyRuleFormula(level: MathLevel, lang: AppLanguageCode): string {
  return LEVELS_META[level.number]?.[lang]?.ruleFormula ?? level.keyRuleFormula;
}

export function levelTip(level: MathLevel, lang: AppLanguageCode): string {
  return LEVELS_META[level.number]?.[lang]?.tip ?? level.tipDarija;
}

export function localizedExample(
  levelNumber: number,
  index: number,
  fallback: LessonExample,
  lang: AppLanguageCode
): LocalizedExampleText {
  return (
    LEVELS_META[levelNumber]?.[lang]?.examples[index] ?? {
      title: fallback.titleDarija,
      steps: fallback.steps,
      result: fallback.result,
    }
  );
}
