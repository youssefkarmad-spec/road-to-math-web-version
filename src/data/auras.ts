import type {
  AppLanguageCode,
  AuraId,
  AuraSource,
  LevelProgress,
  TitleRarity,
  UserProfile,
} from './types';
import { parseCsvSet } from './gameCatalog';
import { tr } from './localization';
import { isVipActive } from './vip';

export interface AuraDef {
  id: Exclude<AuraId, 'none'>;
  source: AuraSource;
  rarity: TitleRarity;
  priceCoins: number;
  emoji: string;
  ringGradient: string;
  glowColor: string;
  animated?: boolean;
  fastSpin?: boolean;
  requiredLevel?: number;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  hintAr: string;
  hintFr: string;
  hintEn: string;
}

export const AURA_FRAMES: AuraDef[] = [
  // 3 Common Shop Frames
  {
    id: 'aura_mint',
    source: 'shop',
    rarity: 'common',
    priceCoins: 40,
    emoji: '🌿',
    ringGradient: 'linear-gradient(135deg, #2ed57f, #16a34a, #86efac)',
    glowColor: 'rgba(46, 213, 127, 0.45)',
    nameAr: 'هالة النعناع',
    nameFr: 'Aura Menthe',
    nameEn: 'Mint Aura',
    hintAr: 'متوفرة في المتجر',
    hintFr: 'Disponible en boutique',
    hintEn: 'Available in Shop',
  },
  {
    id: 'aura_sky',
    source: 'shop',
    rarity: 'common',
    priceCoins: 50,
    emoji: '💧',
    ringGradient: 'linear-gradient(135deg, #38bdf8, #0284c7, #bae6fd)',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    nameAr: 'نسيم السماء',
    nameFr: 'Brise Céleste',
    nameEn: 'Sky Breeze',
    hintAr: 'متوفرة في المتجر',
    hintFr: 'Disponible en boutique',
    hintEn: 'Available in Shop',
  },
  {
    id: 'aura_peach',
    source: 'shop',
    rarity: 'common',
    priceCoins: 60,
    emoji: '🍑',
    ringGradient: 'linear-gradient(135deg, #fb923c, #f43f5e, #fde68a)',
    glowColor: 'rgba(251, 146, 60, 0.45)',
    nameAr: 'غروب المرجان',
    nameFr: 'Corail Doux',
    nameEn: 'Coral Sunset',
    hintAr: 'متوفرة في المتجر',
    hintFr: 'Disponible en boutique',
    hintEn: 'Available in Shop',
  },

  // 1 VIP Frame (locked until VIP is added)
  {
    id: 'aura_vip_royal',
    source: 'vip',
    rarity: 'legendary',
    priceCoins: 0,
    emoji: '💎',
    ringGradient: 'conic-gradient(from 0deg, #facc15, #f59e0b, #a855f7, #ec4899, #fde047, #facc15)',
    glowColor: 'rgba(250, 204, 21, 0.65)',
    animated: true,
    fastSpin: true,
    nameAr: 'الهالة الملكية VIP',
    nameFr: 'Aura Royale VIP',
    nameEn: 'Royal VIP Aura',
    hintAr: 'حصري لأعضاء VIP',
    hintFr: 'Exclusif aux membres VIP',
    hintEn: 'Exclusive to VIP members',
  },

  // 6 Achievement / Level-based Frames (Common -> Legendary)
  {
    id: 'aura_bronze',
    source: 'achievement',
    rarity: 'common',
    priceCoins: 0,
    emoji: '🥉',
    requiredLevel: 2,
    ringGradient: 'linear-gradient(135deg, #d97706, #92400e, #fbbf24)',
    glowColor: 'rgba(217, 119, 6, 0.42)',
    nameAr: 'إطار المستكشف',
    nameFr: 'Cadre Explorateur',
    nameEn: 'Explorer Ring',
    hintAr: 'إنجاز: صل إلى المستوى 2',
    hintFr: 'Succès : Atteins le niveau 2',
    hintEn: 'Achievement: Reach Level 2',
  },
  {
    id: 'aura_silver',
    source: 'achievement',
    rarity: 'rare',
    priceCoins: 0,
    emoji: '🥈',
    requiredLevel: 5,
    ringGradient: 'linear-gradient(135deg, #e2e8f0, #64748b, #f8fafc, #94a3b8)',
    glowColor: 'rgba(148, 163, 184, 0.55)',
    nameAr: 'بريق الفضة',
    nameFr: 'Éclat d’Argent',
    nameEn: 'Silver Scholar',
    hintAr: 'إنجاز: صل إلى المستوى 5',
    hintFr: 'Succès : Atteins le niveau 5',
    hintEn: 'Achievement: Reach Level 5',
  },
  {
    id: 'aura_electric',
    source: 'achievement',
    rarity: 'rare',
    priceCoins: 0,
    emoji: '⚡',
    requiredLevel: 8,
    ringGradient: 'conic-gradient(from 0deg, #06b6d4, #3b82f6, #67e8f9, #1d4ed8, #06b6d4)',
    glowColor: 'rgba(6, 182, 212, 0.58)',
    animated: true,
    nameAr: 'نبض البرق',
    nameFr: 'Impulsion Éclair',
    nameEn: 'Lightning Pulse',
    hintAr: 'إنجاز: صل إلى المستوى 8',
    hintFr: 'Succès : Atteins le niveau 8',
    hintEn: 'Achievement: Reach Level 8',
  },
  {
    id: 'aura_emerald_fire',
    source: 'achievement',
    rarity: 'epic',
    priceCoins: 0,
    emoji: '🔥',
    requiredLevel: 10,
    ringGradient: 'conic-gradient(from 0deg, #10b981, #facc15, #059669, #34d399, #10b981)',
    glowColor: 'rgba(16, 185, 129, 0.62)',
    animated: true,
    nameAr: 'شعلة الزمرد',
    nameFr: 'Flamme Émeraude',
    nameEn: 'Emerald Flame',
    hintAr: 'إنجاز: صل إلى المستوى 10',
    hintFr: 'Succès : Atteins le niveau 10',
    hintEn: 'Achievement: Reach Level 10',
  },
  {
    id: 'aura_galaxy',
    source: 'achievement',
    rarity: 'epic',
    priceCoins: 0,
    emoji: '🌌',
    requiredLevel: 13,
    ringGradient: 'conic-gradient(from 0deg, #7c3aed, #ec4899, #38bdf8, #4f46e5, #7c3aed)',
    glowColor: 'rgba(124, 58, 237, 0.65)',
    animated: true,
    nameAr: 'سديم المجرة',
    nameFr: 'Nébuleuse Galactique',
    nameEn: 'Cosmic Nebula',
    hintAr: 'إنجاز: صل إلى المستوى 13',
    hintFr: 'Succès : Atteins le niveau 13',
    hintEn: 'Achievement: Reach Level 13',
  },
  {
    id: 'aura_legend_nova',
    source: 'achievement',
    rarity: 'legendary',
    priceCoins: 0,
    emoji: '🌟',
    requiredLevel: 15,
    ringGradient: 'conic-gradient(from 0deg, #fde047, #f97316, #ef4444, #facc15, #fff7ed, #fde047)',
    glowColor: 'rgba(249, 115, 22, 0.72)',
    animated: true,
    fastSpin: true,
    nameAr: 'أسطورة الشمس',
    nameFr: 'Légende Solaire',
    nameEn: 'Solar Legend',
    hintAr: 'إنجاز: صل إلى المستوى 15 أو اهزم الزعماء الـ 3',
    hintFr: 'Succès : Atteins le niveau 15 ou bats les 3 boss',
    hintEn: 'Achievement: Reach Level 15 or defeat all 3 bosses',
  },
];

export function auraById(id: AuraId | string | undefined): AuraDef | undefined {
  if (!id || id === 'none') return undefined;
  return AURA_FRAMES.find((a) => a.id === id);
}

export function auraOwnedKey(id: Exclude<AuraId, 'none'>): string {
  return `aura_${id}`;
}

export function auraName(def: AuraDef, lang: AppLanguageCode): string {
  return tr(lang, def.nameAr, def.nameFr, def.nameEn);
}

export function auraHint(def: AuraDef, lang: AppLanguageCode): string {
  return tr(lang, def.hintAr, def.hintFr, def.hintEn);
}

export function auraProgress(
  profile: UserProfile,
  levels: LevelProgress[],
  def: AuraDef
): number {
  if (def.source !== 'achievement') return 0;
  const maxUnlocked = Math.max(
    profile.currentLevel,
    ...levels.filter((l) => l.completed || l.unlocked).map((l) => l.levelNumber),
    1
  );
  const bosses = parseCsvSet(profile.bossesDefeatedCsv).size;
  if (def.id === 'aura_legend_nova') {
    return Math.min(1, Math.max(maxUnlocked / 15, bosses / 3));
  }
  return Math.min(1, maxUnlocked / Math.max(1, def.requiredLevel ?? 1));
}

export function isAuraUnlocked(
  profile: UserProfile,
  levels: LevelProgress[],
  id: AuraId
): boolean {
  if (id === 'none') return true;
  const def = auraById(id);
  if (!def) return false;
  if (def.source === 'vip') return isVipActive(profile);
  if (def.source === 'shop') {
    return parseCsvSet(profile.ownedItemsCsv).has(auraOwnedKey(def.id));
  }
  return auraProgress(profile, levels, def) >= 1;
}
