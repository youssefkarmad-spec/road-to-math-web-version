import React from 'react';
import { Check, Crown, Lock } from 'lucide-react';
import type {
  AppLanguageCode,
  AuraId,
  LevelProgress,
  TitleRarity,
  UserProfile,
} from '../data/types';
import {
  auraHint,
  auraName,
  auraProgress,
  isAuraUnlocked,
  type AuraDef,
} from '../data/auras';
import { rarityLabel } from '../data/characterCatalog';
import { tr } from '../data/localization';
import { ChunkyButton, ChunkyProgressBar, PikoMascotAvatar } from './GameComponents';

function auraRarityClass(r: TitleRarity): string {
  switch (r) {
    case 'legendary':
      return 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40';
    case 'epic':
      return 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/40';
    case 'rare':
      return 'bg-sky-500/20 text-sky-600 dark:text-sky-300 border-sky-500/40';
    default:
      return 'bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] border-[var(--rtm-border)]';
  }
}

export const AuraPickerGrid = React.memo(function AuraPickerGrid({
  items,
  selectedId,
  profile,
  levels,
  lang,
  mode = 'picker',
  onSelect,
  onLockedShopClick,
  onLockedVipClick,
}: {
  items: AuraDef[];
  selectedId: AuraId;
  profile: UserProfile;
  levels: LevelProgress[];
  lang: AppLanguageCode;
  mode?: 'shop' | 'picker';
  onSelect: (id: AuraId) => void;
  onLockedShopClick?: () => void;
  onLockedVipClick?: () => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {items.map((def) => {
        const isVip = def.source === 'vip';
        const isShop = def.source === 'shop';
        const isAch = def.source === 'achievement';
        const unlocked = isAuraUnlocked(profile, levels, def.id);
        const selected = selectedId === def.id && unlocked;
        const canAfford = profile.coins >= def.priceCoins;
        const prog = isAch ? auraProgress(profile, levels, def) : 0;

        const handleAvatarClick = () => {
          if (selected) return;
          if (unlocked || (isShop && mode === 'shop')) {
            onSelect(def.id);
            return;
          }
          if (isVip) {
            if (onLockedVipClick) onLockedVipClick();
            else onSelect(def.id);
            return;
          }
          if (isShop && mode === 'picker') {
            onLockedShopClick?.();
            return;
          }
          onSelect(def.id);
        };

        return (
          <div
            key={def.id}
            className={`relative flex flex-col items-center justify-between rounded-2xl border-2 p-3 text-center transition ${
              selected
                ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)] shadow-sm'
                : isVip
                  ? 'border-amber-400/60 bg-gradient-to-b from-amber-500/10 to-purple-500/10'
                  : !unlocked
                    ? 'border-[var(--rtm-border)] bg-[var(--rtm-surface-variant)]/65'
                    : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)]'
            }`}
          >
            {selected && (
              <span className="absolute top-1.5 end-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--rtm-primary)] text-[var(--rtm-on-primary)]">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
            )}
            {isVip && !selected && (
              <span className="absolute top-1.5 end-1.5 z-10 inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-amber-400 to-purple-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-xs">
                <Crown className="h-2.5 w-2.5" />
                <span>VIP</span>
              </span>
            )}
            {!unlocked && !isVip && (
              <span className="absolute top-1.5 end-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--rtm-navy)] text-white shadow-xs">
                <Lock className="h-3 w-3" />
              </span>
            )}

            <button
              type="button"
              onClick={handleAvatarClick}
              className="flex w-full flex-col items-center cursor-pointer"
            >
              <div className="my-1">
                <PikoMascotAvatar
                  mood="HAPPY"
                  hat={profile.equippedHat}
                  character={profile.equippedCharacter}
                  aura={def.id}
                  size={62}
                />
              </div>

              <div className="mt-1.5 font-display text-xs font-extrabold text-[var(--rtm-ink)] leading-tight">
                {def.emoji} {auraName(def, lang)}
              </div>

              <span
                className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[9px] font-extrabold ${auraRarityClass(def.rarity)}`}
              >
                {rarityLabel(def.rarity, lang)}
              </span>

              <p className="mt-1 text-[10px] font-semibold text-[var(--rtm-ink-secondary)] leading-snug min-h-[26px]">
                {auraHint(def, lang)}
              </p>

              {isAch && !unlocked && (
                <div className="mt-1 w-full">
                  <ChunkyProgressBar progress={prog} height={5} />
                </div>
              )}
            </button>

            <div className="mt-2.5 w-full">
              {selected ? (
                <ChunkyButton size="sm" fullWidth variant="surface" disabled>
                  <Check className="h-3.5 w-3.5 text-[var(--rtm-primary)]" />
                  <span>{tr(lang, 'مفعّل', 'Actif', 'Active')}</span>
                </ChunkyButton>
              ) : unlocked ? (
                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant={isVip ? 'yellow' : 'sky'}
                  onClick={() => onSelect(def.id)}
                >
                  {isVip && <Crown className="h-3.5 w-3.5" />}
                  <span>{tr(lang, 'تفعيل', 'Équiper', 'Equip')}</span>
                </ChunkyButton>
              ) : isVip ? (
                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant="surface"
                  onClick={() => (onLockedVipClick ? onLockedVipClick() : onSelect(def.id))}
                >
                  <Crown className="h-3.5 w-3.5 text-amber-500" />
                  <span>{tr(lang, 'حصري VIP', 'VIP requis', 'VIP Only')}</span>
                </ChunkyButton>
              ) : isShop && mode === 'shop' ? (
                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant="yellow"
                  disabled={!canAfford}
                  onClick={() => onSelect(def.id)}
                >
                  {tr(lang, 'شراء', 'Acheter', 'Buy')} • {def.priceCoins} 🪙
                </ChunkyButton>
              ) : isShop ? (
                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant="surface"
                  onClick={() => onLockedShopClick?.()}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{def.priceCoins} 🪙</span>
                </ChunkyButton>
              ) : (
                <ChunkyButton size="sm" fullWidth variant="surface" disabled>
                  <Lock className="h-3.5 w-3.5" />
                  <span>
                    {def.id === 'aura_legend_nova'
                      ? tr(lang, 'Lv.15 / 3 زعماء', 'Niv.15 / 3 boss', 'Lv.15 / 3 Boss')
                      : tr(lang, `المستوى ${def.requiredLevel}`, `Niveau ${def.requiredLevel}`, `Level ${def.requiredLevel}`)}
                  </span>
                </ChunkyButton>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
});
