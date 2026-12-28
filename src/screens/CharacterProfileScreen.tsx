import React from 'react';
import { ArrowLeft, Check, Crown, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HERO_TITLES,
  computeCharacterStats,
  rankLabel,
  rarityLabel,
  titleById,
  titleHint,
  titleLabel,
} from '../data/characterCatalog';
import { tr } from '../data/localization';
import type { TitleRarity } from '../data/types';
import { ChunkyButton, ChunkyProgressBar, PikoMascotAvatar } from '../components/GameComponents';
import { CharacterPickerGrid } from '../components/CharacterPickerGrid';
import { AuraPickerGrid } from '../components/AuraPickerGrid';
import { VipBadge } from '../components/VipBadge';
import { characterById, characterName } from '../data/characters';
import { AURA_FRAMES, isAuraUnlocked } from '../data/auras';
import { vipRemainingLabel } from '../data/vip';

function rarityClass(r: TitleRarity): string {
  switch (r) {
    case 'legendary': return 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40';
    case 'epic': return 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/40';
    case 'rare': return 'bg-sky-500/20 text-sky-600 dark:text-sky-300 border-sky-500/40';
    default: return 'bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] border-[var(--rtm-border)]';
  }
}

export function CharacterProfileScreen({ embedded = false }: { embedded?: boolean }) {
  const { profile, state, lang, isVip, equipTitle, equipCharacter, equipAura, selectTab, navigate, goBack } = useApp();
  if (!profile) return null;

  const stats = computeCharacterStats(profile, state.levels, state.achievements);
  const equippedTitleDef = titleById(profile.equippedTitle);
  const activeCharDef = characterById(profile.equippedCharacter);
  const rawAura = profile.equippedAura ?? 'none';
  const activeAura = isAuraUnlocked(profile, state.levels, rawAura) ? rawAura : 'none';
  const unlockedAurasCount = AURA_FRAMES.filter((a) => isAuraUnlocked(profile, state.levels, a.id)).length;

  const statBars = [
    { label: tr(lang, 'الحساب', 'Calcul', 'Calculation'), val: stats.calculationStat, color: 'var(--rtm-primary)' },
    { label: tr(lang, 'الدقة', 'Précision', 'Precision'), val: stats.precisionStat, color: 'var(--rtm-sky)' },
    { label: tr(lang, 'السرعة', 'Vitesse', 'Speed'), val: stats.speedStat, color: 'var(--rtm-yellow)' },
    { label: tr(lang, 'الإرادة', 'Volonté', 'Willpower'), val: stats.willpowerStat, color: 'var(--rtm-coral)' },
  ];

  const breakdownRows = [
    { label: 'XP', val: stats.breakdown.xpPower },
    { label: tr(lang, 'الإتقان والنجوم', 'Maîtrise & Étoiles', 'Mastery & Stars'), val: stats.breakdown.masteryPower },
    { label: tr(lang, 'السلسلة', 'Série', 'Streak'), val: stats.breakdown.streakPower },
    { label: tr(lang, 'الزعماء', 'Boss', 'Bosses'), val: stats.breakdown.bossPower },
    { label: tr(lang, 'السرعة', 'Chrono', 'Speed Run'), val: stats.breakdown.speedPower },
    { label: tr(lang, 'الدقة', 'Précision', 'Accuracy'), val: stats.breakdown.accuracyPower },
    { label: tr(lang, 'الإنجازات', 'Succès', 'Achievements'), val: stats.breakdown.achievementPower },
  ];

  return (
    <div className={embedded ? 'flex flex-col' : 'min-h-screen bg-[var(--rtm-bg)] flex flex-col'}>
      {!embedded && (
        <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goBack}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <h1 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
                {tr(lang, 'ملف البطل', 'Profil du Héros', 'Hero Profile')}
              </h1>
            </div>
            <ChunkyButton
              variant="surface"
              size="sm"
              onClick={() => navigate({ name: 'SHOP', returnToProfile: true })}
            >
              <ShoppingBag className="h-4 w-4 text-[var(--rtm-yellow-shadow)]" />
              <span>{tr(lang, 'المتجر', 'Boutique', 'Shop')}</span>
            </ChunkyButton>
          </div>
        </header>
      )}

      <main className={`mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 ${embedded ? 'pb-28 md:pb-12' : 'pb-12'}`}>
        {/* Hero Banner */}
        <div className="rtm-hero-gradient rounded-3xl p-6 text-white text-center shadow-lg">
          <div className="flex justify-center">
            <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} character={activeCharDef.id} aura={activeAura} size={92} />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
            <h2 className="font-display text-2xl font-extrabold">{profile.displayName}</h2>
            {isVip && <VipBadge />}
          </div>
          <p className="mt-0.5 text-xs font-bold text-white/85">
            {activeCharDef.emoji} {characterName(activeCharDef, lang)}
          </p>
          <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
            <span>{equippedTitleDef.emoji}</span>
            <span>{titleLabel(equippedTitleDef, lang)}</span>
          </div>
          <div className="mt-4 rounded-2xl bg-black/20 p-3.5 text-start">
            <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
              <span>
                {stats.rankTier.emoji} {rankLabel(stats.rankTier, lang)}
              </span>
              <span>
                {tr(lang, 'قوة الرياضيات', 'Puissance', 'Math Power')}: {stats.mathPower}
              </span>
            </div>
            <ChunkyProgressBar
              progress={stats.progressToNextTier}
              color="var(--rtm-yellow)"
              trackColor="rgba(255,255,255,0.22)"
              height={10}
            />
            {stats.pointsToNextTier > 0 && (
              <p className="mt-1.5 text-[11px] font-semibold text-white/85">
                {tr(
                  lang,
                  `باقي ${stats.pointsToNextTier} نقطة للرتبة التالية`,
                  `Plus que ${stats.pointsToNextTier} pts pour le rang suivant`,
                  `${stats.pointsToNextTier} pts to next rank tier`
                )}
              </p>
            )}
          </div>
        </div>

        {/* Royal VIP Card */}
        <div className="rtm-vip-theme-card rounded-3xl p-4 text-white flex flex-wrap items-center justify-between gap-3">
          <div className="relative z-10 min-w-0">
            <div className="flex items-center gap-1.5">
              <VipBadge compact />
              <span className="text-xs font-extrabold text-amber-100">
                {isVip
                  ? vipRemainingLabel(profile, lang)
                  : tr(lang, 'قلوب ∞ • 2× عملات', 'Cœurs ∞ • 2× pièces', '∞ Hearts • 2× Coins')}
              </span>
            </div>
            <p className="text-xs font-semibold text-purple-100/90 mt-1">
              {tr(
                lang,
                '3 أيام VIP بعد ما يدخل صديقك رمزك ويصل للمستوى 15 (حتى شهر كامل).',
                '3 j VIP dès que ton ami entre ton code et atteint le niv. 15 (max 1 mois).',
                '3 days VIP after your friend enters your code & reaches Level 15 (max 1 month).'
              )}
            </p>
          </div>
          <ChunkyButton size="sm" variant="yellow" className="relative z-10" onClick={() => navigate({ name: 'VIP' })}>
            <Crown className="h-4 w-4" />
            <span>{isVip ? tr(lang, 'إدارة VIP', 'Gérer VIP', 'Manage VIP') : tr(lang, 'اكتشف VIP', 'Voir VIP', 'Open VIP')}</span>
          </ChunkyButton>
        </div>

        {/* 4 Core Stats */}
        <div className="rtm-card p-4 sm:p-5 space-y-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            📊 {tr(lang, 'إحصائيات البطل', 'Attributs', 'Hero Stats')}
          </h3>
          {statBars.map((s) => (
            <div key={s.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-[var(--rtm-ink)]">{s.label}</span>
                <span className="text-[var(--rtm-ink-secondary)]">{s.val}/100</span>
              </div>
              <ChunkyProgressBar progress={s.val / 100} color={s.color} height={10} />
            </div>
          ))}
        </div>

        {/* Math Power Breakdown */}
        <div className="rtm-card p-4 sm:p-5 space-y-2.5">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            ⚡ {tr(lang, 'تفصيل قوة الرياضيات', 'Détail de la Puissance', 'Math Power Breakdown')}
          </h3>
          {breakdownRows.map((r) => (
            <div key={r.label} className="flex items-center justify-between text-xs font-bold py-1 border-b border-[var(--rtm-border)] last:border-b-0">
              <span className="text-[var(--rtm-ink-secondary)]">{r.label}</span>
              <span className="font-extrabold text-[var(--rtm-ink)]">+{r.val}</span>
            </div>
          ))}
        </div>

        {/* Choose Character */}
        <div className="rtm-card p-4 sm:p-5 space-y-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            🦸 {tr(lang, 'اختر شخصيتك', 'Choisis ton personnage', 'Choose Your Character')}
          </h3>
          <CharacterPickerGrid
            selectedId={activeCharDef.id}
            profile={profile}
            lang={lang}
            mode="picker"
            onSelect={equipCharacter}
            onLockedClick={() => {
              if (embedded) selectTab('SHOP');
              else navigate({ name: 'SHOP', returnToProfile: true });
            }}
            onLockedVipClick={() => navigate({ name: 'VIP' })}
          />
        </div>

        {/* Avatar Aura Frames (10) */}
        <div className="rtm-card p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
                ✨ {tr(lang, 'إطارات وهالات الصورة', 'Auras & Cadres', 'Avatar Aura Frames')} ({unlockedAurasCount}/{AURA_FRAMES.length})
              </h3>
              <p className="text-[11px] font-semibold text-[var(--rtm-ink-secondary)] mt-0.5">
                {isVip
                  ? tr(lang, '3 في المتجر • 1 VIP مفعّل • 6 إنجازات بالمستويات', '3 en boutique • 1 VIP débloqué • 6 par niveaux', '3 in Shop • 1 VIP unlocked • 6 level achievements')
                  : tr(lang, '3 في المتجر • 1 حصري VIP • 6 إنجازات بالمستويات', '3 en boutique • 1 exclusif VIP • 6 par niveaux', '3 in Shop • 1 VIP exclusive • 6 level achievements')}
              </p>
            </div>
            {activeAura !== 'none' && (
              <ChunkyButton size="sm" variant="surface" onClick={() => equipAura('none')}>
                {tr(lang, 'إزالة الإطار', 'Retirer', 'Remove')}
              </ChunkyButton>
            )}
          </div>
          <AuraPickerGrid
            items={AURA_FRAMES}
            selectedId={activeAura}
            profile={profile}
            levels={state.levels}
            lang={lang}
            mode="picker"
            onSelect={equipAura}
            onLockedShopClick={() => {
              if (embedded) selectTab('SHOP');
              else navigate({ name: 'SHOP', returnToProfile: true });
            }}
            onLockedVipClick={() => navigate({ name: 'VIP' })}
          />
        </div>

        {/* Shop shortcut for hats & themes */}
        <div className="rtm-card p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-extrabold text-[var(--rtm-ink)]">
              {tr(lang, 'المتجر • القبعات والثيمات', 'Boutique • Chapeaux & Thèmes', 'Shop • Hats & Themes')}
            </h3>
            <p className="text-xs text-[var(--rtm-ink-secondary)] mt-0.5">
              {tr(
                lang,
                'تجد كل الثيمات والقبعات داخل المتجر.',
                'Retrouve tous les thèmes et chapeaux dans la boutique.',
                'Find all visual themes and hats inside the shop.'
              )}
            </p>
          </div>
          <ChunkyButton
            variant="yellow"
            size="sm"
            onClick={() => (embedded ? selectTab('SHOP') : navigate({ name: 'SHOP', returnToProfile: true }))}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{tr(lang, 'المتجر', 'Boutique', 'Shop')}</span>
          </ChunkyButton>
        </div>

        {/* 10 Unlockable Titles */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            🏅 {tr(lang, 'الألقاب القابلة للفتح', 'Titres à débloquer', 'Unlockable Titles')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HERO_TITLES.map((t) => {
              const unlocked = t.unlockRule(stats);
              const equipped = profile.equippedTitle === t.id;
              const prog = Math.max(0, Math.min(1, t.progress(stats)));
              return (
                <div
                  key={t.id}
                  className={`rtm-card p-4 space-y-2.5 ${unlocked ? '' : 'opacity-75'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl">{unlocked ? t.emoji : '🔒'}</span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[var(--rtm-ink)] truncate">
                          {titleLabel(t, lang)}
                        </div>
                        <span className={`inline-block mt-0.5 rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${rarityClass(t.rarity)}`}>
                          {rarityLabel(t.rarity, lang)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--rtm-ink-secondary)]">
                    {titleHint(t, lang)}
                  </p>
                  {!unlocked ? (
                    <ChunkyProgressBar progress={prog} height={6} />
                  ) : (
                    <ChunkyButton
                      size="sm"
                      fullWidth
                      variant={equipped ? 'surface' : 'primary'}
                      disabled={equipped}
                      onClick={() => equipTitle(t.id)}
                    >
                      {equipped ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--rtm-primary)]" />
                          <span>{tr(lang, 'مفعّل', 'Équipé', 'Equipped')}</span>
                        </>
                      ) : (
                        <span>{tr(lang, 'تفعيل اللقب', 'Équiper', 'Equip Title')}</span>
                      )}
                    </ChunkyButton>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
