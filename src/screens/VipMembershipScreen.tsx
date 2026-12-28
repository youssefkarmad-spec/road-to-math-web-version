import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Coins,
  Copy,
  Crown,
  Gift,
  Infinity as InfinityIcon,
  Palette,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tr } from '../data/localization';
import {
  VIP_DAYS_PER_REFERRAL,
  VIP_MAX_REWARDED_FRIENDS,
  VIP_MAX_STACK_DAYS,
  VIP_MONTHLY_FREEZES,
  VIP_REFERRAL_TARGET_LEVEL,
  buildInviteUrl,
  ensureInviteCode,
  vipRemainingLabel,
  vipRemainingStackDays,
  vipStackedDays,
} from '../data/vip';
import { ChunkyButton, ChunkyProgressBar, PikoMascotAvatar } from '../components/GameComponents';
import { VipBadge } from '../components/VipBadge';
import { CHARACTERS, characterName } from '../data/characters';

export function VipMembershipScreen() {
  const {
    profile,
    lang,
    isVip,
    pendingRefCode,
    redeemInviteCode,
    claimReferralReward,
    equipCharacter,
    showToast,
    navigate,
    goBack,
    playTap,
  } = useApp();

  const [codeInput, setCodeInput] = useState(pendingRefCode || '');
  const [copiedType, setCopiedType] = useState<'code' | 'link' | null>(null);

  useEffect(() => {
    if (pendingRefCode && !codeInput) {
      setCodeInput(pendingRefCode);
    }
  }, [pendingRefCode, codeInput]);

  if (!profile) return null;

  const inviteCode = ensureInviteCode(profile);
  const inviteUrl = buildInviteUrl(inviteCode);
  const stackedDays = vipStackedDays(profile);
  const remainingStackDays = vipRemainingStackDays(profile);
  const rewardedFriends = Math.floor(stackedDays / VIP_DAYS_PER_REFERRAL);
  const referrals = profile.referrals ?? [];

  const copyText = async (value: string, type: 'code' | 'link') => {
    playTap();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(type);
      showToast(
        type === 'code'
          ? tr(lang, 'تم نسخ رمز الدعوة!', 'Code copié !', 'Invite code copied!')
          : tr(lang, 'تم نسخ رابط الدعوة!', 'Lien copié !', 'Invite link copied!'),
        'success'
      );
      window.setTimeout(() => setCopiedType(null), 1800);
    } catch {
      showToast(value, 'info');
    }
  };

  const perks = [
    {
      icon: <InfinityIcon className="h-5 w-5 text-rose-400" />,
      title: tr(lang, 'قلوب لا محدودة (∞)', 'Cœurs illimités (∞)', 'Unlimited Hearts (∞)'),
      desc: tr(
        lang,
        'تعلّم بحرية دون خسارة القلوب عند الخطأ.',
        'Apprends librement sans jamais perdre de cœurs.',
        'Learn freely — wrong answers never deduct hearts.'
      ),
    },
    {
      icon: <Coins className="h-5 w-5 text-amber-400" />,
      title: tr(lang, 'مضاعفة العملات ×2', 'Pièces doublées ×2', '2× Coin Rewards'),
      desc: tr(
        lang,
        'اربح ضعف العملات في الدروس والمهام والسرعة والزعماء.',
        'Gagne 2× plus de pièces dans chaque défi.',
        'Earn double coins from lessons, missions, bosses & Speed Run.'
      ),
    },
    {
      icon: <Shield className="h-5 w-5 text-sky-400" />,
      title: tr(lang, `دروع حماية السلسلة (${VIP_MONTHLY_FREEZES})`, `Boucliers de série (${VIP_MONTHLY_FREEZES})`, `Streak Freeze Shields (${VIP_MONTHLY_FREEZES})`),
      desc: tr(
        lang,
        'تحفظ سلسلتك تلقائياً إذا فاتك يوم واحد.',
        'Protège automatiquement ta série si tu rates un jour.',
        'Automatically saves your streak if you miss a day.'
      ),
    },
    {
      icon: <Palette className="h-5 w-5 text-purple-400" />,
      title: tr(lang, 'ثيم الإمبراطور الملكي VIP', 'Thème Impérial Royal VIP', 'Imperial Crown VIP Theme'),
      desc: tr(
        lang,
        'خلفية ذهبية أرجوانية متحركة متاحة فوراً لـ VIP.',
        'Thème or et améthyste animé débloqué immédiatement.',
        'Animated gold & royal amethyst theme unlocked instantly.'
      ),
    },
    {
      icon: <Sparkles className="h-5 w-5 text-yellow-400" />,
      title: tr(lang, 'الهالة الملكية VIP', 'Aura Royale VIP', 'Royal VIP Aura Frame'),
      desc: tr(
        lang,
        'إطار ذهبي متوهج يدور حول صورة بطلك في كل مكان.',
        'Cadre doré lumineux animé autour de ton avatar.',
        'Glowing spinning royal frame around your avatar everywhere.'
      ),
    },
    {
      icon: <Crown className="h-5 w-5 text-amber-300" />,
      title: tr(lang, 'شارة VIP الذهبية', 'Badge VIP doré', 'Golden VIP Badge'),
      desc: tr(
        lang,
        'تظهر بجانب اسمك في الشريط العلوي والملف والترتيب.',
        'Affiché à côté de ton nom sur le profil et le classement.',
        'Shown next to your name on your header, profile & Leaderboard.'
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)]/98 px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goBack}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <Crown className="h-5 w-5 text-amber-500" />
            <h1 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
              {tr(lang, 'عضوية VIP الملكية', 'Abonnement VIP Royal', 'Royal VIP Membership')}
            </h1>
          </div>
          {isVip && <VipBadge />}
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-5 pb-14">
        {/* Royal Hero Status Card */}
        <section className="rtm-vip-theme-card rounded-3xl p-5 sm:p-6 text-white shadow-xl">
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-start">
            <PikoMascotAvatar
              mood={isVip ? 'CELEBRATING' : 'HAPPY'}
              hat={profile.equippedHat}
              character={profile.equippedCharacter}
              aura="aura_vip_royal"
              size={84}
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <VipBadge />
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold border ${
                  isVip
                    ? 'bg-emerald-400/20 text-emerald-200 border-emerald-300/50'
                    : 'bg-white/15 text-amber-100 border-white/25'
                }`}>
                  {isVip
                    ? tr(lang, `مفعّل • ${vipRemainingLabel(profile, lang)}`, `Actif • ${vipRemainingLabel(profile, lang)}`, `Active • ${vipRemainingLabel(profile, lang)}`)
                    : tr(lang, 'غير مفعّل حالياً', 'Pas encore actif', 'Not active yet')}
                </span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-amber-100">
                {isVip
                  ? tr(lang, 'أنت عضو VIP أسطوري! 👑', 'Tu es membre VIP légendaire ! 👑', 'You are a Legendary VIP! 👑')
                  : tr(lang, 'افتح القوة الكاملة لـ VIP', 'Débloque la puissance VIP', 'Unlock Full Royal VIP Power')}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-purple-100/90">
                {tr(
                  lang,
                  `لا يُمنح VIP مباشرة عند الدعوة: يجب أن يدخل صديقك رمز الإحالة الخاص بك ويصل إلى المستوى ${VIP_REFERRAL_TARGET_LEVEL}، عندها فقط تحصل على ${VIP_DAYS_PER_REFERRAL} أيام VIP مجانية (تُكدّس حتى ${VIP_MAX_STACK_DAYS} يوماً / شهر واحد)!`,
                  `Le VIP n’est pas offert immédiatement : ton ami doit entrer ton code de parrainage et atteindre le niveau ${VIP_REFERRAL_TARGET_LEVEL}. Alors seulement tu gagnes ${VIP_DAYS_PER_REFERRAL} jours VIP (cumulables jusqu’à ${VIP_MAX_STACK_DAYS} j / 1 mois) !`,
                  `No instant VIP on invite: your friend must enter your referral code AND reach Level ${VIP_REFERRAL_TARGET_LEVEL}. Only then do you earn ${VIP_DAYS_PER_REFERRAL} free days of VIP (stackable up to ${VIP_MAX_STACK_DAYS} days / 1 month)!`
                )}
              </p>
            </div>
          </div>

          {/* 3-Step Strict Rule */}
          <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
            {[
              { step: '1', label: tr(lang, 'شارك رمزك', 'Partage ton code', 'Share code') },
              { step: '2', label: tr(lang, 'صاحبك يدخل الرمز', 'Il entre le code', 'Friend enters it') },
              { step: '3', label: tr(lang, `يوصل LVL ${VIP_REFERRAL_TARGET_LEVEL} ← +${VIP_DAYS_PER_REFERRAL}ي VIP`, `Niv ${VIP_REFERRAL_TARGET_LEVEL} → +${VIP_DAYS_PER_REFERRAL}j VIP`, `Hits LVL ${VIP_REFERRAL_TARGET_LEVEL} → +${VIP_DAYS_PER_REFERRAL}d VIP`) },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-amber-200/25 bg-black/25 px-2 py-2 text-center"
              >
                <div className="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-amber-300 text-[10px] font-black text-[#2b1600]">
                  {s.step}
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-extrabold text-amber-100 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-4 flex flex-col sm:flex-row gap-2.5">
            {isVip ? (
              <>
                <ChunkyButton variant="yellow" fullWidth onClick={() => navigate({ name: 'SHOP' })}>
                  <Palette className="h-4 w-4" />
                  <span>{tr(lang, 'تفعيل ثيم VIP في المتجر', 'Équiper le thème VIP', 'Equip VIP Theme in Shop')}</span>
                </ChunkyButton>
                <ChunkyButton variant="surface" fullWidth onClick={() => navigate({ name: 'PROFILE' })}>
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>{tr(lang, 'تفعيل الهالة الملكية', 'Équiper l’aura VIP', 'Equip Royal Aura')}</span>
                </ChunkyButton>
              </>
            ) : (
              <ChunkyButton variant="yellow" fullWidth onClick={() => copyText(inviteUrl, 'link')}>
                {copiedType === 'link' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{tr(lang, 'نسخ رابط الدعوة لأصدقائك', 'Copier le lien d’invitation', 'Copy Invite Link for Friends')}</span>
              </ChunkyButton>
            )}
          </div>
        </section>

        {/* Free 3 Days VIP Invite Tracker */}
        <section className="rtm-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--rtm-yellow-soft)] text-[var(--rtm-on-yellow-soft)]">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
                  {tr(lang, 'دعوة الأصدقاء = VIP مجاني', 'Invite des amis = VIP gratuit', 'Invite Friends = Free VIP')}
                </h3>
                <p className="text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
                  {tr(
                    lang,
                    `صديق واحد يصل للمستوى ${VIP_REFERRAL_TARGET_LEVEL} = +${VIP_DAYS_PER_REFERRAL} أيام VIP • حتى ${VIP_MAX_STACK_DAYS} يوماً (شهر كامل)`,
                    `1 ami au niveau ${VIP_REFERRAL_TARGET_LEVEL} = +${VIP_DAYS_PER_REFERRAL} jours VIP • Max ${VIP_MAX_STACK_DAYS} j (1 mois)`,
                    `1 friend reaches Level ${VIP_REFERRAL_TARGET_LEVEL} = +${VIP_DAYS_PER_REFERRAL} VIP days • Max ${VIP_MAX_STACK_DAYS} days (1 month)`
                  )}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[var(--rtm-primary-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
              {stackedDays}/{VIP_MAX_STACK_DAYS} {tr(lang, 'يوم', 'j', 'd')}
            </span>
          </div>

          {/* Stack Progress Bar */}
          <div className="rounded-2xl bg-[var(--rtm-surface-variant)]/70 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[var(--rtm-ink)]">
                {tr(lang, 'رصيد التكديس المجاني', 'Cumul VIP gratuit', 'Free VIP Stack Progress')}
              </span>
              <span className="text-[var(--rtm-primary)]">
                {rewardedFriends}/{VIP_MAX_REWARDED_FRIENDS} {tr(lang, 'أصدقاء', 'amis', 'friends')}
              </span>
            </div>
            <ChunkyProgressBar progress={stackedDays / VIP_MAX_STACK_DAYS} color="var(--rtm-yellow)" height={10} />
            <p className="text-[11px] font-semibold text-[var(--rtm-ink-secondary)]">
              {remainingStackDays > 0
                ? tr(
                    lang,
                    `يمكنك جمع حتى ${remainingStackDays} يوماً إضافياً مجاناً عبر دعوة الأصدقاء.`,
                    `Tu peux encore cumuler ${remainingStackDays} jours gratuits en invitant des amis.`,
                    `You can stack up to ${remainingStackDays} more free VIP days from invites.`
                  )
                : tr(
                    lang,
                    'ممتاز! وصلت للحد الأقصى للتكديس (30 يوماً / شهر واحد).',
                    'Bravo ! Limite maximale atteinte (30 jours / 1 mois).',
                    'Awesome! You reached the full 30-day (1 month) stacking cap.'
                  )}
            </p>
          </div>

          {/* Personal Invite Code & Link */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--rtm-border)] bg-[var(--rtm-surface)] p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold text-[var(--rtm-ink-secondary)] uppercase">
                  {tr(lang, 'رمز الدعوة الخاص بك', 'Ton code', 'Your Invite Code')}
                </div>
                <div className="font-display text-base font-extrabold text-[var(--rtm-ink)] tracking-wider truncate" dir="ltr">
                  {inviteCode}
                </div>
              </div>
              <ChunkyButton size="sm" variant="surface" onClick={() => copyText(inviteCode, 'code')}>
                {copiedType === 'code' ? <Check className="h-4 w-4 text-[var(--rtm-primary)]" /> : <Copy className="h-4 w-4" />}
              </ChunkyButton>
            </div>

            <div className="rounded-2xl border border-[var(--rtm-border)] bg-[var(--rtm-surface)] p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold text-[var(--rtm-ink-secondary)] uppercase">
                  {tr(lang, 'رابط الدعوة', 'Lien à partager', 'Shareable Link')}
                </div>
                <div className="text-xs font-bold text-[var(--rtm-ink-secondary)] truncate" dir="ltr">
                  {inviteUrl}
                </div>
              </div>
              <ChunkyButton size="sm" variant="yellow" onClick={() => copyText(inviteUrl, 'link')}>
                {copiedType === 'link' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{tr(lang, 'نسخ', 'Copier', 'Copy')}</span>
              </ChunkyButton>
            </div>
          </div>

          {/* Redeem Friend Invite Code */}
          <div className="rounded-2xl border border-dashed border-[var(--rtm-border)] p-3.5 space-y-2.5">
            <div className="text-xs font-extrabold text-[var(--rtm-ink)]">
              {tr(lang, 'هل دعاك صديق؟ أدخل رمزه (+25 عملة)', 'Invité par un ami ? Entre son code (+25 pièces)', 'Invited by a friend? Redeem code (+25 coins)')}
            </div>
            {profile.referredByCode ? (
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rtm-primary-soft)] px-3 py-1 text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
                  <Check className="h-3.5 w-3.5" />
                  <span dir="ltr">{profile.referredByCode}</span>
                  <span>• {tr(lang, 'تم تسجيل الرمز', 'Code enregistré', 'Code linked')}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
                    <span>
                      {profile.currentLevel >= VIP_REFERRAL_TARGET_LEVEL
                        ? tr(lang, 'ممتاز! وصلت للمستوى 15 وحقّق صاحبك +3 أيام VIP!', 'Bravo ! Niveau 15 atteint, ton ami débloque +3 j VIP !', 'Awesome! You reached Level 15 — your friend earned +3d VIP!')
                        : tr(lang, `تقدّمك نحو المستوى ${VIP_REFERRAL_TARGET_LEVEL} لتفعيل مكافأة صاحبك (+${VIP_DAYS_PER_REFERRAL} أيام VIP)`, `Ta progression vers le niveau ${VIP_REFERRAL_TARGET_LEVEL} pour offrir +${VIP_DAYS_PER_REFERRAL}j VIP à ton ami`, `Your progress to Level ${VIP_REFERRAL_TARGET_LEVEL} to unlock your friend’s +${VIP_DAYS_PER_REFERRAL}d VIP`)}
                    </span>
                    <span className="font-extrabold text-[var(--rtm-primary)] shrink-0 ms-2">
                      {Math.min(profile.currentLevel, VIP_REFERRAL_TARGET_LEVEL)}/{VIP_REFERRAL_TARGET_LEVEL}
                    </span>
                  </div>
                  <ChunkyProgressBar progress={profile.currentLevel / VIP_REFERRAL_TARGET_LEVEL} height={6} />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="RTM-ABC123"
                  dir="ltr"
                  className="flex-1 rounded-xl border border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-3 py-2 text-sm font-bold text-[var(--rtm-ink)] placeholder:text-[var(--rtm-ink-secondary)]/60 focus:border-[var(--rtm-primary)] focus:outline-none"
                />
                <ChunkyButton size="sm" variant="primary" disabled={!codeInput.trim()} onClick={() => redeemInviteCode(codeInput)}>
                  {tr(lang, 'تفعيل', 'Valider', 'Apply')}
                </ChunkyButton>
              </div>
            )}
          </div>

          {/* Friends Tracker */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--rtm-ink)]">
              <Users className="h-4 w-4 text-[var(--rtm-primary)]" />
              <span>{tr(lang, 'الأصدقاء المدعوّون', 'Amis invités', 'Invited Friends')} ({referrals.length})</span>
            </div>
            {referrals.length === 0 ? (
              <div className="rounded-2xl bg-[var(--rtm-surface-variant)]/60 p-4 text-center text-xs font-semibold text-[var(--rtm-ink-secondary)]">
                {tr(
                  lang,
                  'لا يوجد أصدقاء مدعوّون بعد. شارك رابطك بالأعلى؛ بمجرد ربط الحسابات السحابية سيتم التحقق تلقائياً من وصول أصدقائك للمستوى 15 وإضافة +3 أيام VIP لحسابك.',
                  'Aucun ami invité pour le moment. Partage ton lien ci-dessus ; la vérification automatique du niveau 15 se synchronisera avec les comptes en ligne.',
                  'No invited friends yet. Share your link above — automatic Level 15 verification and +3 VIP day drops will sync once online accounts are connected.'
                )}
              </div>
            ) : (
              <div className="space-y-2">
                {referrals.map((f) => {
                  const eligible = f.reachedLevel >= VIP_REFERRAL_TARGET_LEVEL;
                  return (
                    <div
                      key={f.id}
                      className="rounded-2xl border border-[var(--rtm-border)] bg-[var(--rtm-surface)] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[var(--rtm-ink)] truncate">{f.name}</span>
                          <span className="text-xs font-extrabold text-[var(--rtm-primary)]">
                            LVL {Math.min(f.reachedLevel, VIP_REFERRAL_TARGET_LEVEL)}/{VIP_REFERRAL_TARGET_LEVEL}
                          </span>
                        </div>
                        <ChunkyProgressBar progress={f.reachedLevel / VIP_REFERRAL_TARGET_LEVEL} height={6} />
                      </div>
                      {f.rewardClaimed ? (
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-primary-soft)] text-[var(--rtm-primary)]">
                          <Check className="h-4 w-4" />
                        </span>
                      ) : eligible ? (
                        <ChunkyButton
                          size="sm"
                          variant="yellow"
                          disabled={remainingStackDays <= 0}
                          onClick={() => claimReferralReward(f.id)}
                        >
                          +{Math.min(VIP_DAYS_PER_REFERRAL, remainingStackDays)}d VIP
                        </ChunkyButton>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Exclusive VIP Heroes Showcase */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
              🐉 {tr(lang, 'شخصيات VIP الحصرية', 'Héros exclusifs VIP', 'Exclusive VIP Heroes')}
            </h3>
            <VipBadge compact />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {CHARACTERS.filter((c) => c.vipOnly).map((hero) => {
              const active = profile.equippedCharacter === hero.id && isVip;
              return (
                <div
                  key={hero.id}
                  className="rtm-vip-theme-card rounded-3xl p-4 text-center text-white flex flex-col items-center gap-2.5"
                >
                  <div className="relative z-10">
                    <PikoMascotAvatar
                      mood="HAPPY"
                      hat={profile.equippedHat}
                      character={hero.id}
                      aura="aura_vip_royal"
                      size={78}
                    />
                  </div>
                  <div className="relative z-10">
                    <div className="font-display text-sm font-extrabold text-amber-100">
                      {hero.emoji} {characterName(hero, lang)}
                    </div>
                    <div className="text-[10px] font-bold text-purple-100/85 mt-0.5">
                      {tr(lang, 'أسطوري • حصري VIP', 'Légendaire • Exclusif VIP', 'Legendary • VIP Only')}
                    </div>
                  </div>
                  <div className="relative z-10 w-full mt-1">
                    {active ? (
                      <ChunkyButton size="sm" fullWidth variant="surface" disabled>
                        <Check className="h-3.5 w-3.5 text-[var(--rtm-primary)]" />
                        <span>{tr(lang, 'مفعّل', 'Actif', 'Active')}</span>
                      </ChunkyButton>
                    ) : isVip ? (
                      <ChunkyButton size="sm" fullWidth variant="yellow" onClick={() => equipCharacter(hero.id)}>
                        <Crown className="h-3.5 w-3.5" />
                        <span>{tr(lang, 'تفعيل', 'Équiper', 'Equip')}</span>
                      </ChunkyButton>
                    ) : (
                      <ChunkyButton size="sm" fullWidth variant="surface" disabled>
                        <Crown className="h-3.5 w-3.5 text-amber-500" />
                        <span>{tr(lang, 'يُفتح مع VIP', 'Débloqué avec VIP', 'Unlocks with VIP')}</span>
                      </ChunkyButton>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* VIP Perks Grid */}
        <section className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            👑 {tr(lang, 'مميزات عضوية VIP', 'Avantages VIP', 'VIP Membership Perks')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {perks.map((perk) => (
              <div key={perk.title} className="rtm-card p-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-surface-variant)]">
                  {perk.icon}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold text-[var(--rtm-ink)]">
                    {perk.title}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--rtm-ink-secondary)] leading-snug">
                    {perk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
