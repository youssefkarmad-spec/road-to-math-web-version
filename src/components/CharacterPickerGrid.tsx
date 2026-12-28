import React from 'react';
import { Check, Crown, Lock } from 'lucide-react';
import type { AppLanguageCode, CharacterId, UserProfile } from '../data/types';
import {
  CHARACTERS,
  characterAudience,
  characterImage,
  characterName,
  isCharacterOwned,
} from '../data/characters';
import { tr } from '../data/localization';
import { ChunkyButton } from './GameComponents';

export const CharacterPickerGrid = React.memo(function CharacterPickerGrid({
  selectedId,
  profile,
  lang,
  mode = 'picker',
  onSelect,
  onLockedClick,
  onLockedVipClick,
  compact = false,
}: {
  selectedId: CharacterId;
  profile: Pick<UserProfile, 'ownedItemsCsv' | 'coins' | 'vipExpiresAt'> | null;
  lang: AppLanguageCode;
  mode?: 'shop' | 'picker';
  onSelect: (id: CharacterId) => void;
  onLockedClick?: (id: CharacterId) => void;
  onLockedVipClick?: (id: CharacterId) => void;
  compact?: boolean;
}) {
  return (
    <div className={`grid ${compact ? 'grid-cols-4 gap-2' : 'grid-cols-2 sm:grid-cols-4 gap-3'}`}>
      {CHARACTERS.map((char) => {
        const selected = selectedId === char.id;
        const isVipChar = Boolean(char.vipOnly);
        const owned = profile
          ? isCharacterOwned(profile, char.id)
          : !isVipChar && char.priceCoins <= 0;
        const locked = !owned;
        const canAfford = (profile?.coins ?? 0) >= char.priceCoins;
        const needsZoom = char.id !== 'piko_cat' && !isVipChar;

        const handleClick = () => {
          if (owned) {
            onSelect(char.id);
          } else if (isVipChar) {
            if (onLockedVipClick) onLockedVipClick(char.id);
            else onSelect(char.id);
          } else if (mode === 'shop') {
            onSelect(char.id);
          } else {
            onLockedClick?.(char.id);
          }
        };

        return (
          <div
            key={char.id}
            className={`relative flex flex-col items-center justify-between rounded-2xl border-2 text-center transition ${
              compact ? 'p-2' : 'p-3'
            } ${
              selected
                ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)] shadow-sm'
                : isVipChar
                  ? 'border-amber-400/70 bg-gradient-to-b from-amber-500/12 to-purple-600/15 shadow-xs'
                  : locked
                    ? 'border-[var(--rtm-border)] bg-[var(--rtm-surface-variant)]/65'
                    : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)]'
            }`}
          >
            {selected && (
              <span className="absolute top-1.5 end-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--rtm-primary)] text-[var(--rtm-on-primary)]">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
            )}
            {isVipChar && !selected && (
              <span className="absolute top-1.5 end-1.5 z-10 inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 px-1.5 py-0.5 text-[9px] font-black text-[#2b1600] shadow-xs">
                <Crown className="h-2.5 w-2.5" />
                <span>VIP</span>
              </span>
            )}
            {locked && !isVipChar && (
              <span className="absolute top-1.5 end-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--rtm-navy)] text-white shadow-xs">
                <Lock className="h-3 w-3" />
              </span>
            )}

            <button
              type="button"
              onClick={handleClick}
              className="flex w-full flex-col items-center cursor-pointer"
            >
              <div
                className={`overflow-hidden rounded-full border-2 ${
                  selected
                    ? 'border-[var(--rtm-primary)]'
                    : isVipChar
                      ? 'border-amber-400/80 shadow-[0_0_12px_rgba(250,204,21,0.35)]'
                      : 'border-[var(--rtm-border)]'
                } ${compact ? 'h-12 w-12' : 'h-16 w-16'} ${locked && !isVipChar ? 'opacity-70 grayscale-[35%]' : ''}`}
                style={{ backgroundColor: char.accentBg }}
              >
                <img
                  src={characterImage(char.id, 'HAPPY')}
                  alt={characterName(char, lang)}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${needsZoom ? 'scale-[1.16]' : ''}`}
                />
              </div>
              <div
                className={`mt-2 font-display font-extrabold text-[var(--rtm-ink)] leading-tight ${
                  compact ? 'text-[10px] truncate w-full' : 'text-xs'
                }`}
              >
                {characterName(char, lang)}
              </div>
              {!compact && (
                <div className={`mt-0.5 text-[10px] font-bold ${isVipChar ? 'text-amber-500 dark:text-amber-300' : 'text-[var(--rtm-ink-secondary)]'}`}>
                  {characterAudience(char, lang)}
                </div>
              )}
              {compact && (
                <div className="mt-0.5 text-[9px] font-extrabold text-[var(--rtm-ink-secondary)]">
                  {isVipChar ? 'VIP' : owned ? tr(lang, 'مجاني', 'Gratuit', 'Free') : `${char.priceCoins} 🪙`}
                </div>
              )}
            </button>

            {!compact && (
              <div className="mt-2.5 w-full">
                {selected ? (
                  <ChunkyButton size="sm" fullWidth variant="surface" disabled>
                    <Check className="h-3.5 w-3.5 text-[var(--rtm-primary)]" />
                    <span>{tr(lang, 'مفعّل', 'Actif', 'Active')}</span>
                  </ChunkyButton>
                ) : owned ? (
                  <ChunkyButton size="sm" fullWidth variant={isVipChar ? 'yellow' : 'sky'} onClick={() => onSelect(char.id)}>
                    {isVipChar && <Crown className="h-3.5 w-3.5" />}
                    <span>{tr(lang, 'تفعيل', 'Équiper', 'Equip')}</span>
                  </ChunkyButton>
                ) : isVipChar ? (
                  <ChunkyButton
                    size="sm"
                    fullWidth
                    variant="surface"
                    onClick={() => (onLockedVipClick ? onLockedVipClick(char.id) : onSelect(char.id))}
                  >
                    <Crown className="h-3.5 w-3.5 text-amber-500" />
                    <span>{tr(lang, 'حصري VIP', 'VIP requis', 'VIP Only')}</span>
                  </ChunkyButton>
                ) : mode === 'shop' ? (
                  <ChunkyButton
                    size="sm"
                    fullWidth
                    variant="yellow"
                    disabled={!canAfford}
                    onClick={() => onSelect(char.id)}
                  >
                    {tr(lang, 'شراء', 'Acheter', 'Buy')} • {char.priceCoins} 🪙
                  </ChunkyButton>
                ) : (
                  <ChunkyButton
                    size="sm"
                    fullWidth
                    variant="surface"
                    onClick={() => onLockedClick?.(char.id)}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>{char.priceCoins} 🪙</span>
                  </ChunkyButton>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});
