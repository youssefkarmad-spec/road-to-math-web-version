import React from 'react';
import { Check, Crown, Flame, Globe, Heart, Infinity as InfinityIcon, Lock, Sparkles, X } from 'lucide-react';
import type { AppLanguageCode, AuraId, CharacterId, DailyMissionDef, PikoMood, UserProfile } from '../data/types';
import {
  STREAK_BONUS_MILESTONES,
  bonusXpForStreakDay,
  isBonusClaimedToday,
  isBonusReadyToClaim,
  languageShortLabel,
  nextDayBonusXp,
  todayIso,
  tr,
  type AppStrings,
} from '../data/localization';
import { DAILY_MISSIONS, isMissionClaimed, missionProgress, parseCsvSet } from '../data/gameCatalog';
import { missionTitle } from '../data/localizedContent';
import { hatEmoji } from '../data/characterCatalog';
import { characterImage, isCharacterOwned } from '../data/characters';
import { auraById, isAuraUnlocked } from '../data/auras';
import { VipBadge } from './VipBadge';
import { useApp } from '../context/AppContext';

export function pikoImageForMood(mood: PikoMood): string {
  switch (mood) {
    case 'THINKING':
    case 'SURPRISED':
      return '/assets/images/img_piko_thinking_1798462213253.jpg';
    case 'CELEBRATING':
    case 'EXCITED':
      return '/assets/images/img_piko_celebrating_1798462214270.jpg';
    case 'HAPPY':
    case 'ENCOURAGING':
    default:
      return '/assets/images/img_piko_happy_1798462212966.jpg';
  }
}

export interface ChunkyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'yellow' | 'coral' | 'sky' | 'navy' | 'ghost' | 'surface';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function ChunkyButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  children,
  ...props
}: ChunkyButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs rounded-xl min-h-[38px]'
      : size === 'lg'
        ? 'px-6 py-3.5 text-base rounded-2xl min-h-[54px]'
        : 'px-5 py-2.5 text-sm rounded-2xl min-h-[46px]';

  let styleVars = '';
  let shadowStyle: React.CSSProperties = {};
  if (disabled) {
    styleVars = 'bg-[var(--rtm-locked)] text-[var(--rtm-ink-secondary)] opacity-80 cursor-not-allowed';
    shadowStyle = { boxShadow: '0 4px 0 var(--rtm-locked-shadow)' };
  } else if (variant === 'primary') {
    styleVars = 'bg-[var(--rtm-primary)] text-[var(--rtm-on-primary)] hover:brightness-105 cursor-pointer';
    shadowStyle = { boxShadow: '0 4px 0 var(--rtm-primary-shadow)' };
  } else if (variant === 'yellow') {
    styleVars = 'bg-[var(--rtm-yellow)] text-[#3b2800] hover:brightness-105 cursor-pointer';
    shadowStyle = { boxShadow: '0 4px 0 var(--rtm-yellow-shadow)' };
  } else if (variant === 'coral') {
    styleVars = 'bg-[var(--rtm-coral)] text-white hover:brightness-105 cursor-pointer';
    shadowStyle = { boxShadow: '0 4px 0 var(--rtm-coral-shadow)' };
  } else if (variant === 'sky') {
    styleVars = 'bg-[var(--rtm-sky)] text-white hover:brightness-105 cursor-pointer';
    shadowStyle = { boxShadow: '0 4px 0 var(--rtm-sky-shadow)' };
  } else if (variant === 'navy') {
    styleVars = 'bg-[var(--rtm-navy)] text-[var(--rtm-on-navy)] hover:brightness-110 cursor-pointer';
    shadowStyle = { boxShadow: '0 4px 0 rgba(0,0,0,0.28)' };
  } else if (variant === 'surface') {
    styleVars = 'bg-[var(--rtm-surface)] text-[var(--rtm-ink)] border-2 border-[var(--rtm-border)] hover:bg-[var(--rtm-surface-variant)] cursor-pointer';
    shadowStyle = { boxShadow: '0 3px 0 var(--rtm-border)' };
  } else {
    styleVars = 'bg-transparent text-[var(--rtm-ink-secondary)] hover:bg-[var(--rtm-surface-variant)] cursor-pointer';
  }

  return (
    <button
      disabled={disabled}
      style={shadowStyle}
      className={`rtm-btn-3d inline-flex items-center justify-center gap-2 font-bold select-none ${sizeClass} ${styleVars} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ChunkyProgressBar({
  progress,
  color = 'var(--rtm-primary)',
  trackColor = 'var(--rtm-surface-variant)',
  height = 12,
  className = '',
}: {
  progress: number;
  color?: string;
  trackColor?: string;
  height?: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));
  return (
    <div
      className={`w-full overflow-hidden rounded-full ${className}`}
      style={{ height, backgroundColor: trackColor }}
    >
      <div
        className="h-full rounded-full transition-all duration-300 ease-out"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

export function LtrMathBox({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block font-display ${className}`}
      style={{ unicodeBidi: 'isolate' }}
    >
      {children}
    </span>
  );
}

export function LanguageTogglePill({
  lang,
  onClick,
  light = false,
}: {
  lang: AppLanguageCode;
  onClick: () => void;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
        light
          ? 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
          : 'bg-[var(--rtm-surface)] text-[var(--rtm-ink)] border border-[var(--rtm-border)] hover:bg-[var(--rtm-surface-variant)]'
      }`}
      title="Switch language"
    >
      <Globe className="h-3.5 w-3.5" />
      <span>{languageShortLabel(lang)}</span>
    </button>
  );
}

export const PikoMascotAvatar = React.memo(function PikoMascotAvatar({
  mood = 'HAPPY',
  hat = 'none',
  character,
  aura,
  size = 56,
  className = '',
}: {
  mood?: PikoMood;
  hat?: string;
  character?: CharacterId;
  aura?: AuraId;
  size?: number;
  className?: string;
}) {
  const { profile, state } = useApp();
  const rawChar = character ?? profile?.equippedCharacter ?? 'piko_cat';
  const activeChar =
    character || !profile || isCharacterOwned(profile, rawChar) ? rawChar : 'piko_cat';
  const isCustomPortrait =
    activeChar !== 'piko_cat' && activeChar !== 'dragon_vip' && activeChar !== 'phoenix_vip';

  const rawAura: AuraId = aura ?? profile?.equippedAura ?? 'none';
  const activeAura: AuraId =
    aura !== undefined
      ? aura
      : profile && isAuraUnlocked(profile, state.levels, rawAura)
        ? rawAura
        : 'none';
  const auraDef = auraById(activeAura);
  const ringWidth = size >= 72 ? 5 : size >= 48 ? 4 : 3;
  const spinClass = auraDef?.fastSpin
    ? 'animate-aura-spin-fast'
    : auraDef?.animated
      ? 'animate-aura-spin'
      : '';
  const pulseClass =
    auraDef && (auraDef.rarity === 'epic' || auraDef.rarity === 'legendary')
      ? 'animate-aura-pulse'
      : '';
  const emoji = hatEmoji(hat);

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {auraDef ? (
        <div
          className={`relative h-full w-full rounded-full ${pulseClass}`}
          style={{
            boxShadow:
              size >= 48
                ? `0 0 18px ${auraDef.glowColor}, 0 0 6px ${auraDef.glowColor}`
                : `0 0 10px ${auraDef.glowColor}`,
          }}
        >
          {/* Rotating gradient aura ring (keeps portrait upright) */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div
              className={`h-full w-full ${spinClass}`}
              style={{ background: auraDef.ringGradient }}
            />
          </div>
          {/* Upright circular avatar inset inside the aura */}
          <div
            className="absolute overflow-hidden rounded-full bg-white border-[1.5px] border-white/90"
            style={{ inset: ringWidth }}
          >
            <img
              src={characterImage(activeChar, mood)}
              alt="Hero mascot"
              decoding="async"
              className={`h-full w-full object-cover ${isCustomPortrait ? 'scale-[1.16]' : ''}`}
            />
          </div>
        </div>
      ) : (
        <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-[var(--rtm-primary)] bg-white shadow-sm">
          <img
            src={characterImage(activeChar, mood)}
            alt="Hero mascot"
            decoding="async"
            className={`h-full w-full object-cover ${isCustomPortrait ? 'scale-[1.16]' : ''}`}
          />
        </div>
      )}
      {emoji && (
        <span
          className="absolute -top-2 left-1/2 -translate-x-1/2 select-none drop-shadow-sm leading-none z-10"
          style={{ fontSize: Math.max(16, Math.round(size * 0.42)) }}
          aria-hidden="true"
        >
          {emoji}
        </span>
      )}
    </div>
  );
});

export function CoinsBadge({
  coins,
  onClick,
}: {
  coins: number;
  onClick?: () => void;
}) {
  const content = (
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-yellow-soft)] text-[var(--rtm-on-yellow-soft)] border border-[var(--rtm-yellow)]/50 px-2.5 py-1 text-xs font-extrabold">
      <span aria-hidden="true">🪙</span>
      <span>{coins}</span>
    </span>
  );
  if (!onClick) return content;
  return (
    <button type="button" onClick={onClick} className="cursor-pointer hover:brightness-95 transition">
      {content}
    </button>
  );
}

export function TopGamificationBar({
  profile,
  lang,
  isVip = false,
  onLanguageToggle,
  onHeartsClick,
  onCoinsClick,
  onProfileClick,
  onVipClick,
}: {
  profile: UserProfile;
  lang: AppLanguageCode;
  isVip?: boolean;
  onLanguageToggle: () => void;
  onHeartsClick: () => void;
  onCoinsClick: () => void;
  onProfileClick?: () => void;
  onVipClick?: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)]/98">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-5">
        <button
          type="button"
          onClick={onProfileClick}
          className="flex items-center gap-2 min-w-0 cursor-pointer group"
        >
          <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} size={34} />
          <span className="hidden sm:inline font-display font-bold text-sm text-[var(--rtm-ink)] truncate group-hover:text-[var(--rtm-primary)] transition">
            {profile.displayName}
          </span>
          {isVip && <VipBadge compact className="hidden sm:inline-flex" />}
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {onVipClick && (
            <button
              type="button"
              onClick={onVipClick}
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 px-2.5 py-1 text-[11px] font-black text-[#2b1600] shadow-xs cursor-pointer hover:brightness-105 transition"
              title="VIP Membership"
            >
              <Crown className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">VIP</span>
            </button>
          )}

          <div className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-yellow-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--rtm-on-yellow-soft)]">
            <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
            <span>{profile.streakDays}</span>
          </div>

          <button
            type="button"
            onClick={onHeartsClick}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold cursor-pointer hover:brightness-95 transition ${
              isVip
                ? 'bg-gradient-to-r from-amber-300/30 to-rose-400/30 text-[var(--rtm-ink)] border border-amber-400/60'
                : 'bg-[var(--rtm-coral-soft)] text-[var(--rtm-on-coral-soft)]'
            }`}
          >
            <Heart className="h-3.5 w-3.5 text-[var(--rtm-coral)] fill-[var(--rtm-coral)]" />
            {isVip ? <InfinityIcon className="h-3.5 w-3.5 text-amber-500" /> : <span>{profile.hearts}</span>}
          </button>

          <CoinsBadge coins={profile.coins} onClick={onCoinsClick} />

          <LanguageTogglePill lang={lang} onClick={onLanguageToggle} />
        </div>
      </div>
    </header>
  );
}

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  confirmVariant = 'coral',
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
  confirmVariant?: 'primary' | 'coral' | 'yellow' | 'sky';
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="rtm-card animate-fade-up w-full max-w-sm p-6 shadow-xl">
        <h3 className="font-display text-lg font-bold text-[var(--rtm-ink)]">{title}</h3>
        <p className="mt-2 text-sm text-[var(--rtm-ink-secondary)] whitespace-pre-line">{body}</p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <ChunkyButton variant="surface" size="sm" onClick={onCancel}>
            {cancelLabel}
          </ChunkyButton>
          <ChunkyButton variant={confirmVariant} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </ChunkyButton>
        </div>
      </div>
    </div>
  );
}

export function HeartsRefillModal({
  open,
  profile,
  strings,
  lang = 'ar',
  isVip = false,
  onRefill,
  onOpenVip,
  onClose,
}: {
  open: boolean;
  profile: UserProfile;
  strings: AppStrings;
  lang?: AppLanguageCode;
  isVip?: boolean;
  onRefill: () => void;
  onOpenVip?: () => void;
  onClose: () => void;
}) {
  if (!open) return null;
  const full = profile.hearts >= 5;
  const canAfford = profile.coins >= 20;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="rtm-card animate-fade-up w-full max-w-sm p-6 text-center shadow-xl">
        <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${isVip ? 'bg-gradient-to-br from-amber-300/35 to-rose-400/35 border border-amber-400/60' : 'bg-[var(--rtm-coral-soft)]'}`}>
          {isVip ? (
            <InfinityIcon className="h-8 w-8 text-amber-500" />
          ) : (
            <Heart className="h-8 w-8 text-[var(--rtm-coral)] fill-[var(--rtm-coral)]" />
          )}
        </div>
        <h3 className="font-display text-xl font-bold text-[var(--rtm-ink)]">
          {isVip
            ? tr(lang, 'قلوب لا محدودة (VIP)', 'Cœurs illimités (VIP)', 'Unlimited Hearts (VIP)')
            : `${strings.heartsDialogTitle} (${profile.hearts}/5)`}
        </h3>
        {!isVip && (
          <div className="mt-2 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Heart
                key={i}
                className={`h-5 w-5 ${
                  i < profile.hearts
                    ? 'text-[var(--rtm-coral)] fill-[var(--rtm-coral)]'
                    : 'text-[var(--rtm-locked)]'
                }`}
              />
            ))}
          </div>
        )}
        <p className="mt-3 text-sm text-[var(--rtm-ink-secondary)] whitespace-pre-line">
          {isVip
            ? tr(
                lang,
                'عضوية VIP مفعّلة! لن تخسر أي قلب عند الخطأ في الدروس.',
                'Ton VIP est actif ! Tu ne perds aucun cœur en cas d’erreur.',
                'Your VIP is active! Wrong answers never deduct hearts.'
              )
            : full
              ? strings.heartsDialogBody
              : strings.heartsDialogBalancedBody(profile.coins)}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          {!isVip && !full && (
            <ChunkyButton
              variant="coral"
              fullWidth
              disabled={!canAfford}
              onClick={onRefill}
            >
              {strings.refillHeartsCostCta}
            </ChunkyButton>
          )}
          {!isVip && onOpenVip && (
            <ChunkyButton variant="yellow" fullWidth onClick={onOpenVip}>
              <Crown className="h-4 w-4" />
              <span>{tr(lang, 'احصل على قلوب ∞ (VIP مجاني)', 'Obtenir cœurs ∞ (VIP gratuit)', 'Get ∞ Hearts (Free VIP)')}</span>
            </ChunkyButton>
          )}
          <ChunkyButton variant="surface" fullWidth onClick={onClose}>
            {strings.closeLabel}
          </ChunkyButton>
        </div>
      </div>
    </div>
  );
}

export function StreakBonusCelebrationModal({
  open,
  days,
  xpAwarded,
  strings,
  onClose,
}: {
  open: boolean;
  days: number;
  xpAwarded: number;
  strings: AppStrings;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="rtm-card animate-fade-up w-full max-w-sm p-6 text-center shadow-2xl border-2 border-[var(--rtm-yellow)]">
        <div className="mx-auto mb-3 flex justify-center">
          <PikoMascotAvatar mood="CELEBRATING" size={86} className="animate-bounce-soft" />
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-yellow-soft)] px-3 py-1 text-xs font-extrabold text-[var(--rtm-on-yellow-soft)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>+{xpAwarded} XP</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-bold text-[var(--rtm-ink)]">
          {strings.streakCelebrationTitle}
        </h3>
        <p className="mt-2 text-sm text-[var(--rtm-ink-secondary)]">
          {strings.streakCelebrationBody(days, xpAwarded)}
        </p>
        <div className="mt-5">
          <ChunkyButton variant="yellow" fullWidth onClick={onClose}>
            {strings.btnContinue}
          </ChunkyButton>
        </div>
      </div>
    </div>
  );
}

export function DailyStreakBonusCard({
  profile,
  strings,
  onClaim,
}: {
  profile: UserProfile;
  strings: AppStrings;
  onClaim: () => void;
}) {
  const ready = isBonusReadyToClaim(profile);
  const claimed = isBonusClaimedToday(profile);
  const todayBonus = bonusXpForStreakDay(profile.streakDays);
  const nextBonus = nextDayBonusXp(profile.streakDays);
  const activeDaySlot = Math.min(7, Math.max(0, profile.streakDays % 7 === 0 && profile.streakDays > 0 ? 7 : profile.streakDays % 7));

  return (
    <div className="rtm-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${ready ? 'bg-[var(--rtm-yellow)] text-[#3b2800]' : 'bg-[var(--rtm-yellow-soft)] text-[var(--rtm-on-yellow-soft)]'}`}>
            <Flame className="h-6 w-6 fill-current" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-[var(--rtm-ink)]">
              {claimed ? strings.streakBonusClaimedTitle : ready ? strings.streakBonusTitle : strings.streakBonusLockedTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--rtm-ink-secondary)] mt-0.5">
              {claimed
                ? strings.streakBonusClaimedSubtitle(nextBonus)
                : ready
                  ? strings.streakBonusReadySubtitle(profile.streakDays, todayBonus)
                  : strings.streakBonusLockedSubtitle}
            </p>
          </div>
        </div>

        {ready && (
          <ChunkyButton variant="yellow" size="sm" onClick={onClaim}>
            {strings.streakBonusClaimBtn(todayBonus)}
          </ChunkyButton>
        )}
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {STREAK_BONUS_MILESTONES.map((m) => {
          const isReached = profile.streakDays > 0 && (profile.streakDays >= 7 || m.day <= activeDaySlot);
          const isTodayTarget = ready && m.day === activeDaySlot;
          return (
            <div
              key={m.day}
              className={`flex flex-col items-center justify-center rounded-xl py-2 px-1 text-center border transition ${
                isTodayTarget
                  ? 'bg-[var(--rtm-yellow)] border-[var(--rtm-yellow-shadow)] text-[#3b2800] font-extrabold'
                  : isReached
                    ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)]/40 text-[var(--rtm-on-primary-soft)]'
                    : 'bg-[var(--rtm-surface-variant)] border-transparent text-[var(--rtm-ink-secondary)]'
              }`}
            >
              <span className="text-[10px] font-bold">{strings.streakDayShort(m.day)}</span>
              <span className="text-[11px] font-extrabold mt-0.5">
                {isReached && !isTodayTarget ? <Check className="h-3.5 w-3.5 mx-auto" /> : `+${m.bonusXp}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DailyMissionsCard({
  profile,
  lang,
  onClaim,
}: {
  profile: UserProfile;
  lang: AppLanguageCode;
  onClaim: (mission: DailyMissionDef) => void;
}) {
  const today = todayIso();
  return (
    <div className="rtm-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-display font-bold text-sm sm:text-base text-[var(--rtm-ink)]">
          🎯 {tr(lang, 'المهام اليومية', 'Missions du jour', 'Daily Missions')}
        </h3>
        <span className="text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
          {DAILY_MISSIONS.filter((m) => isMissionClaimed(profile, m.id, today)).length}/{DAILY_MISSIONS.length}
        </span>
      </div>

      <div className="space-y-3">
        {DAILY_MISSIONS.map((m) => {
          const current = Math.min(m.target, missionProgress(profile, m.id, today));
          const done = current >= m.target;
          const claimed = isMissionClaimed(profile, m.id, today);
          return (
            <div
              key={m.id}
              className="rounded-xl bg-[var(--rtm-surface-variant)]/70 p-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-[var(--rtm-ink)] truncate">
                    {missionTitle(m, lang)}
                  </span>
                  <span className="text-xs font-extrabold text-[var(--rtm-ink-secondary)] shrink-0">
                    {current}/{m.target}
                  </span>
                </div>
                <ChunkyProgressBar
                  progress={current / m.target}
                  height={8}
                  color={done ? 'var(--rtm-yellow)' : 'var(--rtm-primary)'}
                  className="mt-2"
                />
                <div className="mt-1.5 flex items-center gap-2 text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
                  <span>+{m.rewardXp} XP</span>
                  <span>•</span>
                  <span>+{m.rewardCoins} 🪙</span>
                </div>
              </div>
              {claimed ? (
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-primary-soft)] text-[var(--rtm-primary)]">
                  <Check className="h-4 w-4" />
                </span>
              ) : done ? (
                <ChunkyButton variant="yellow" size="sm" onClick={() => onClaim(m)}>
                  {tr(lang, 'استلم', 'Prendre', 'Claim')}
                </ChunkyButton>
              ) : (
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-surface)] text-[var(--rtm-locked-shadow)] border border-[var(--rtm-border)]">
                  <Lock className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StreakCalendarCard({
  profile,
  lang,
}: {
  profile: UserProfile;
  lang: AppLanguageCode;
}) {
  const activeSet = parseCsvSet(profile.activeDaysCsv);
  const days: Array<{ iso: string; dayNum: number; active: boolean; isToday: boolean }> = [];
  const now = new Date();
  const todayStr = todayIso();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    days.push({ iso, dayNum: d.getDate(), active: activeSet.has(iso), isToday: iso === todayStr });
  }

  return (
    <div className="rtm-card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-bold text-sm sm:text-base text-[var(--rtm-ink)]">
          📅 {tr(lang, 'سجل آخر 14 يوماً', 'Activité sur 14 jours', 'Last 14 Days')}
        </h3>
        <span className="text-xs font-bold text-[var(--rtm-primary)]">
          {days.filter((d) => d.active).length}/14
        </span>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((d) => (
          <div
            key={d.iso}
            className={`flex h-10 items-center justify-center rounded-xl text-xs font-extrabold border transition ${
              d.active
                ? 'bg-[var(--rtm-primary)] border-[var(--rtm-primary-shadow)] text-[var(--rtm-on-primary)]'
                : 'bg-[var(--rtm-surface-variant)] border-transparent text-[var(--rtm-ink-secondary)]'
            } ${d.isToday ? 'ring-2 ring-[var(--rtm-yellow)] ring-offset-1 ring-offset-[var(--rtm-surface)]' : ''}`}
          >
            {d.dayNum}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToastHost({
  toasts,
}: {
  toasts: Array<{ id: number; text: string; tone: 'success' | 'error' | 'info' | 'coin' }>;
}) {
  if (toasts.length === 0) return null;
  return (
    <div className="pointer-events-none fixed bottom-20 md:bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 px-4 w-full max-w-md">
      {toasts.map((t) => {
        const toneClass =
          t.tone === 'success'
            ? 'bg-[var(--rtm-primary)] text-[var(--rtm-on-primary)]'
            : t.tone === 'error'
              ? 'bg-[var(--rtm-coral)] text-white'
              : t.tone === 'coin'
                ? 'bg-[var(--rtm-yellow)] text-[#3b2800]'
                : 'bg-[var(--rtm-navy)] text-[var(--rtm-on-navy)]';
        return (
          <div
            key={t.id}
            className={`animate-fade-up inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold shadow-lg ${toneClass}`}
          >
            {t.tone === 'error' && <X className="h-4 w-4 shrink-0" />}
            {t.tone === 'success' && <Check className="h-4 w-4 shrink-0" />}
            {t.tone === 'coin' && <span aria-hidden="true">🪙</span>}
            <span>{t.text}</span>
          </div>
        );
      })}
    </div>
  );
}
