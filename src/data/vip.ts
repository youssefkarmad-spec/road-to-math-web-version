import type { AppLanguageCode, AppThemeSkinKey, UserProfile } from './types';
import { tr } from './localization';

export const DAY_MS = 24 * 60 * 60 * 1000;
export const HOUR_MS = 60 * 60 * 1000;

export const VIP_DAYS_PER_REFERRAL = 3;
export const VIP_MAX_STACK_DAYS = 30; // 1 month max stackable via invites
export const VIP_MAX_REWARDED_FRIENDS = Math.floor(VIP_MAX_STACK_DAYS / VIP_DAYS_PER_REFERRAL); // 10 friends
export const VIP_REFERRAL_TARGET_LEVEL = 15;
export const VIP_TRIAL_DAYS = 3;
export const VIP_MONTHLY_FREEZES = 3;

export function isVipActive(profile: UserProfile | null | undefined, now = Date.now()): boolean {
  if (!profile?.vipExpiresAt) return false;
  return profile.vipExpiresAt > now;
}

export function vipRemainingMs(profile: UserProfile | null | undefined, now = Date.now()): number {
  if (!profile?.vipExpiresAt) return 0;
  return Math.max(0, profile.vipExpiresAt - now);
}

export function vipRemainingLabel(
  profile: UserProfile | null | undefined,
  lang: AppLanguageCode,
  now = Date.now()
): string {
  const ms = vipRemainingMs(profile, now);
  if (ms <= 0) return tr(lang, 'غير مفعّل', 'Inactif', 'Inactive');
  const days = Math.floor(ms / DAY_MS);
  const hours = Math.floor((ms % DAY_MS) / HOUR_MS);
  if (days > 0) {
    return tr(lang, `${days} يوم و ${hours} س`, `${days} j ${hours} h`, `${days}d ${hours}h`);
  }
  const mins = Math.max(1, Math.floor((ms % HOUR_MS) / (60 * 1000)));
  if (hours > 0) {
    return tr(lang, `${hours} ساعة و ${mins} د`, `${hours} h ${mins} min`, `${hours}h ${mins}m`);
  }
  return tr(lang, `${mins} دقيقة`, `${mins} min`, `${mins}m`);
}

export function vipStackedDays(profile: UserProfile | null | undefined): number {
  return Math.min(VIP_MAX_STACK_DAYS, Math.max(0, profile?.vipFreeDaysStacked ?? 0));
}

export function vipRemainingStackDays(profile: UserProfile | null | undefined): number {
  return Math.max(0, VIP_MAX_STACK_DAYS - vipStackedDays(profile));
}

export function coinsMultiplier(profile: UserProfile | null | undefined, now = Date.now()): number {
  return isVipActive(profile, now) ? 2 : 1;
}

export function effectiveThemeForProfile(
  profile: UserProfile | null | undefined,
  now = Date.now()
): AppThemeSkinKey {
  if (!profile) return 'emerald';
  if (profile.equippedTheme === 'vip_imperial' && !isVipActive(profile, now)) {
    return 'emerald';
  }
  return profile.equippedTheme;
}

export function generateInviteCode(userId: string): string {
  const clean = userId.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  const suffix = `${clean.slice(-3)}${hash.toString(36).toUpperCase().slice(0, 6)}`
    .replace(/[^A-Z0-9]/g, 'X')
    .slice(0, 6)
    .padEnd(6, '7');
  return `RTM-${suffix}`;
}

export function ensureInviteCode(profile: UserProfile): string {
  return profile.inviteCode && /^RTM-[A-Z0-9]{6}$/.test(profile.inviteCode)
    ? profile.inviteCode
    : generateInviteCode(profile.userId);
}

export function buildInviteUrl(code: string): string {
  if (typeof window === 'undefined') return `?ref=${code}`;
  return `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(code)}`;
}

export function normalizeInviteCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidInviteCode(raw: string): boolean {
  return /^RTM-[A-Z0-9]{4,10}$/.test(normalizeInviteCode(raw));
}
