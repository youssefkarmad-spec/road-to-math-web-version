import type { AppLanguageCode, CharacterId, PikoMood, UserProfile } from './types';
import { tr } from './localization';
import { parseCsvSet } from './gameCatalog';
import { isVipActive } from './vip';

export interface CharacterDef {
  id: CharacterId;
  emoji: string;
  image: string;
  priceCoins: number;
  vipOnly?: boolean;
  moodImages?: Partial<Record<'happy' | 'thinking' | 'celebrating', string>>;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  audienceAr: string;
  audienceFr: string;
  audienceEn: string;
  accentBg: string;
}

export const CHARACTER_PRICE_COINS = 150;

export const DEFAULT_CHARACTER_ID: CharacterId = 'piko_cat';

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'piko_cat',
    emoji: '🐱',
    image: '/assets/images/img_piko_happy_1798462212966.jpg',
    priceCoins: 0,
    moodImages: {
      happy: '/assets/images/img_piko_happy_1798462212966.jpg',
      thinking: '/assets/images/img_piko_thinking_1798462213253.jpg',
      celebrating: '/assets/images/img_piko_celebrating_1798462214270.jpg',
    },
    nameAr: 'بيكو القط',
    nameFr: 'PIKO le Chat',
    nameEn: 'PIKO the Cat',
    audienceAr: 'كلاسيكي • للجميع',
    audienceFr: 'Classique • Tous',
    audienceEn: 'Classic • All Ages',
    accentBg: '#DCF7E9',
  },
  {
    id: 'raven',
    emoji: '🐦‍⬛',
    image: '/assets/images/char_raven_1798477104024.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'ريفن الغراب',
    nameFr: 'Raven',
    nameEn: 'Raven',
    audienceAr: 'شباب ومغامرون',
    audienceFr: 'Ados & Cool',
    audienceEn: 'Teens & Cool',
    accentBg: '#E4EAF5',
  },
  {
    id: 'pink_rabbit',
    emoji: '🐰',
    image: '/assets/images/char_pink_rabbit_1798477104445.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'الأرنب الوردي',
    nameFr: 'Lapin Rose',
    nameEn: 'Pink Rabbit',
    audienceAr: 'بنات وأطفال',
    audienceFr: 'Filles & Mignon',
    audienceEn: 'Girls & Cute',
    accentBg: '#FCE7F3',
  },
  {
    id: 'atlas_lion',
    emoji: '🦁',
    image: '/assets/images/char_atlas_lion_1798477105041.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'أسد الأطلس',
    nameFr: "Lion de l'Atlas",
    nameEn: 'Atlas Lion',
    audienceAr: 'أولاد وأبطال',
    audienceFr: 'Garçons & Héros',
    audienceEn: 'Boys & Heroes',
    accentBg: '#FEF3C7',
  },
  {
    id: 'astro_girl',
    emoji: '👩‍🚀',
    image: '/assets/images/char_astro_girl_1798477106139.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'نوفا رائدة الفضاء',
    nameFr: 'Nova Astronaute',
    nameEn: 'Nova Explorer',
    audienceAr: 'بنات ومستكشفات',
    audienceFr: 'Exploratrices',
    audienceEn: 'Girls & Space',
    accentBg: '#DFF0FF',
  },
  {
    id: 'sage_fox',
    emoji: '🦊',
    image: '/assets/images/char_sage_fox_1798477106005.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'كيكو الثعلب الذكي',
    nameFr: 'Kiko le Renard',
    nameEn: 'Kiko the Fox',
    audienceAr: 'تلاميذ وطلبة',
    audienceFr: 'Étudiants',
    audienceEn: 'Students & Teens',
    accentBg: '#FFEDD5',
  },
  {
    id: 'prof_owl',
    emoji: '🦉',
    image: '/assets/images/char_prof_owl_1798477105670.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'الأستاذ بومة',
    nameFr: 'Prof. Hibou',
    nameEn: 'Professor Owl',
    audienceAr: 'كبار ورجال ونساء',
    audienceFr: 'Adultes & Pros',
    audienceEn: 'Adults & Mentors',
    accentBg: '#FFF4C2',
  },
  {
    id: 'dino_kid',
    emoji: '🦕',
    image: '/assets/images/char_dino_kid_1798477106782.jpg',
    priceCoins: CHARACTER_PRICE_COINS,
    nameAr: 'تيكو الديناصور',
    nameFr: 'Tiko le Dino',
    nameEn: 'Tiko the Dino',
    audienceAr: 'أطفال صغار',
    audienceFr: 'Petits Enfants',
    audienceEn: 'Little Kids',
    accentBg: '#DCF7E9',
  },
  {
    id: 'dragon_vip',
    emoji: '🐉',
    image: '/assets/images/char_dragon_vip_1798479102572.jpg',
    priceCoins: 0,
    vipOnly: true,
    nameAr: 'التنين الملكي',
    nameFr: 'Dragon Royal',
    nameEn: 'Royal Dragon',
    audienceAr: 'أسطوري • حصري VIP',
    audienceFr: 'Légendaire • Exclusif VIP',
    audienceEn: 'Legendary • VIP Only',
    accentBg: '#2D1154',
  },
  {
    id: 'phoenix_vip',
    emoji: '🔥',
    image: '/assets/images/char_phoenix_vip_1798479102208.jpg',
    priceCoins: 0,
    vipOnly: true,
    nameAr: 'طائر العنقاء',
    nameFr: 'Phénix Royal',
    nameEn: 'Royal Phoenix',
    audienceAr: 'أسطوري • حصري VIP',
    audienceFr: 'Légendaire • Exclusif VIP',
    audienceEn: 'Legendary • VIP Only',
    accentBg: '#3D1438',
  },
];

export function characterById(id: CharacterId | string | undefined): CharacterDef {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
}

export function characterImage(id: CharacterId | string | undefined, mood: PikoMood = 'HAPPY'): string {
  const def = characterById(id);
  if (def.moodImages) {
    if ((mood === 'THINKING' || mood === 'SURPRISED') && def.moodImages.thinking) {
      return def.moodImages.thinking;
    }
    if ((mood === 'CELEBRATING' || mood === 'EXCITED') && def.moodImages.celebrating) {
      return def.moodImages.celebrating;
    }
    if (def.moodImages.happy) return def.moodImages.happy;
  }
  return def.image;
}

export function characterName(def: CharacterDef, lang: AppLanguageCode): string {
  return tr(lang, def.nameAr, def.nameFr, def.nameEn);
}

export function characterAudience(def: CharacterDef, lang: AppLanguageCode): string {
  return tr(lang, def.audienceAr, def.audienceFr, def.audienceEn);
}

export function characterOwnedKey(id: CharacterId): string {
  return `char_${id}`;
}

export function isCharacterOwned(
  profile: Pick<UserProfile, 'ownedItemsCsv' | 'vipExpiresAt'>,
  id: CharacterId
): boolean {
  const def = characterById(id);
  if (def.vipOnly) return isVipActive(profile as UserProfile);
  if (def.priceCoins <= 0) return true;
  return parseCsvSet(profile.ownedItemsCsv).has(characterOwnedKey(id));
}
