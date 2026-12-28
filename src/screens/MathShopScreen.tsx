import React, { useEffect } from 'react';
import { ArrowLeft, Check, Crown, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOP_ITEMS, THEME_PREVIEW_COLORS, parseCsvSet } from '../data/gameCatalog';
import { shopItemSubtitle, shopItemTitle } from '../data/localizedContent';
import { tr } from '../data/localization';
import type { AppThemeSkinKey, ShopItemDef } from '../data/types';
import { ChunkyButton, CoinsBadge, PikoMascotAvatar } from '../components/GameComponents';
import { CharacterPickerGrid } from '../components/CharacterPickerGrid';
import { AuraPickerGrid } from '../components/AuraPickerGrid';
import { AURA_FRAMES, isAuraUnlocked } from '../data/auras';

export function MathShopScreen({ embedded = false }: { embedded?: boolean }) {
  const {
    profile,
    state,
    lang,
    isVip,
    previewTheme,
    setPreviewTheme,
    buyOrEquipItem,
    buyOrEquipCharacter,
    buyOrEquipAura,
    navigate,
    playTap,
    goBack,
  } = useApp();

  useEffect(() => {
    return () => {
      setPreviewTheme(null);
    };
  }, [setPreviewTheme]);

  if (!profile) return null;

  const activeChar = profile.equippedCharacter ?? 'piko_cat';
  const rawAura = profile.equippedAura ?? 'none';
  const activeAura = isAuraUnlocked(profile, state.levels, rawAura) ? rawAura : 'none';
  const shopAuras = AURA_FRAMES.filter((a) => a.source === 'shop' || a.source === 'vip');

  const owned = parseCsvSet(profile.ownedItemsCsv);
  const hats = SHOP_ITEMS.filter((i) => i.category === 'HAT');
  const vipTheme = SHOP_ITEMS.find((i) => i.id === 'vip_imperial');
  const themes = SHOP_ITEMS.filter((i) => i.category === 'THEME' && i.id !== 'vip_imperial');
  const powerups = SHOP_ITEMS.filter((i) => i.category === 'POWERUP');
  const isPreviewingVip = previewTheme === 'vip_imperial';

  const renderItem = (item: ShopItemDef) => {
    const isOwned = owned.has(item.id) || item.priceCoins === 0;
    const isEquipped =
      (item.category === 'HAT' && profile.equippedHat === item.id) ||
      (item.category === 'THEME' && profile.equippedTheme === item.id);
    const isPowerup = item.category === 'POWERUP';
    const themeColors =
      item.category === 'THEME' ? THEME_PREVIEW_COLORS[item.id as AppThemeSkinKey] : null;
    const cantAfford = !isOwned && profile.coins < item.priceCoins;
    const fullHearts = item.id === 'hearts_refill' && profile.hearts >= 5;

    return (
      <div key={item.id} className="rtm-card p-4 flex flex-col justify-between gap-3">
        <div className="flex items-start gap-3">
          {themeColors ? (
            <div className="flex h-12 w-12 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--rtm-border)]">
              <div className="h-full w-1/2" style={{ backgroundColor: themeColors[0] }} />
              <div className="flex h-full w-1/2 flex-col">
                <div className="h-1/2 w-full" style={{ backgroundColor: themeColors[1] }} />
                <div className="h-1/2 w-full" style={{ backgroundColor: themeColors[2] }} />
              </div>
            </div>
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-surface-variant)] text-2xl">
              {item.badgeEmoji}
            </div>
          )}
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm text-[var(--rtm-ink)] truncate">
              {shopItemTitle(item, lang)}
            </h3>
            <p className="text-xs text-[var(--rtm-ink-secondary)] mt-0.5">
              {shopItemSubtitle(item, lang)}
            </p>
          </div>
        </div>

        <ChunkyButton
          size="sm"
          fullWidth
          variant={isEquipped ? 'surface' : isPowerup ? 'coral' : isOwned ? 'sky' : 'yellow'}
          disabled={isEquipped || fullHearts || (isPowerup && profile.coins < item.priceCoins) || cantAfford}
          onClick={() => buyOrEquipItem(item)}
        >
          {isEquipped ? (
            <>
              <Check className="h-4 w-4 text-[var(--rtm-primary)]" />
              <span>{tr(lang, 'مفعّل', 'Équipé', 'Equipped')}</span>
            </>
          ) : fullHearts ? (
            <span>{tr(lang, 'القلوب ممتلئة', 'Déjà plein', 'Hearts Full')}</span>
          ) : isPowerup ? (
            <span>{item.priceCoins} 🪙</span>
          ) : isOwned ? (
            <span>{tr(lang, 'تفعيل', 'Équiper', 'Equip')}</span>
          ) : (
            <span>
              {tr(lang, 'شراء', 'Acheter', 'Buy')} • {item.priceCoins} 🪙
            </span>
          )}
        </ChunkyButton>
      </div>
    );
  };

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
                {tr(lang, 'متجر الرياضيات', 'Boutique Math', 'Math Shop')}
              </h1>
            </div>
            <CoinsBadge coins={profile.coins} />
          </div>
        </header>
      )}

      <main className={`mx-auto w-full max-w-2xl space-y-6 px-3 sm:px-5 py-4 ${embedded ? 'pb-28 md:pb-12' : 'pb-12'}`}>
        {/* Live Hero Preview */}
        <div className="rtm-hero-gradient rounded-3xl p-5 text-white flex items-center gap-4 shadow-lg">
          <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} character={activeChar} aura={activeAura} size={78} />
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">
              {tr(lang, 'معاينة مباشرة', 'Aperçu en direct', 'Live Preview')}
            </div>
            <h2 className="font-display text-xl font-extrabold mt-0.5">
              {tr(lang, 'اختر شخصيتك والثيم!', 'Choisis ton héros et ton thème !', 'Pick Your Hero & Theme!')}
            </h2>
            <p className="text-xs font-semibold text-white/85 mt-1">
              {tr(
                lang,
                `رصيدك الحالي: ${profile.coins} عملة  •  القلوب: ${profile.hearts}/5`,
                `Solde : ${profile.coins} pièces  •  Cœurs : ${profile.hearts}/5`,
                `Balance: ${profile.coins} coins  •  Hearts: ${profile.hearts}/5`
              )}
            </p>
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
              🦸 {tr(lang, 'الشخصيات', 'Personnages', 'Characters')}
            </h2>
            <span className="text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
              {tr(lang, 'القط مجاني • 7 بـ 150 🪙 • 2 VIP', 'Chat gratuit • 7 à 150 🪙 • 2 VIP', 'Cat free • 7×150 🪙 • 2 VIP')}
            </span>
          </div>
          <CharacterPickerGrid
            selectedId={activeChar}
            profile={profile}
            lang={lang}
            mode="shop"
            onSelect={buyOrEquipCharacter}
            onLockedVipClick={() => navigate({ name: 'VIP' })}
          />
        </section>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
              ✨ {tr(lang, 'إطارات وهالات الصورة', 'Auras & Cadres', 'Avatar Aura Frames')}
            </h2>
            <span className="text-[11px] font-bold text-[var(--rtm-ink-secondary)]">
              {isVip
                ? tr(lang, '3 عادية + 1 VIP مفعّل', '3 communs + 1 VIP débloqué', '3 common + 1 VIP unlocked')
                : tr(lang, '3 عادية + 1 حصري VIP', '3 communs + 1 exclusif VIP', '3 common + 1 VIP exclusive')}
            </span>
          </div>
          <AuraPickerGrid
            items={shopAuras}
            selectedId={activeAura}
            profile={profile}
            levels={state.levels}
            lang={lang}
            mode="shop"
            onSelect={buyOrEquipAura}
            onLockedVipClick={() => navigate({ name: 'VIP' })}
          />
          <p className="text-[11px] font-semibold text-[var(--rtm-ink-secondary)]">
            {tr(
              lang,
              '💡 6 إطارات أخرى (من العادي إلى الأسطوري) تُفتح بالإنجازات عند التقدم في المستويات داخل ملف البطل.',
              '💡 6 autres cadres (du commun au légendaire) se débloquent en montant de niveau dans le Profil du Héros.',
              '💡 6 more frames (Common to Legendary) unlock via level achievements inside Hero Profile.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            🎨 {tr(lang, 'الألوان والثيمات', 'Thèmes visuels', 'Visual Themes')}
          </h2>

          {vipTheme && (
            <div className="rtm-vip-theme-card rounded-3xl p-4 sm:p-5 text-white">
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="rtm-vip-swatch flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-200/80 shadow-lg">
                  <Crown className="h-8 w-8 text-[#2b1600] drop-shadow-xs" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 px-2 py-0.5 text-[10px] font-black text-[#2b1600] shadow-xs">
                      <Crown className="h-3 w-3" />
                      VIP
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-400/20 px-2 py-0.5 text-[10px] font-extrabold text-amber-200">
                      <Sparkles className="h-3 w-3" />
                      {tr(lang, 'أسطوري', 'Légendaire', 'Legendary')}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-amber-100 leading-tight">
                    {shopItemTitle(vipTheme, lang)}
                  </h3>
                  <p className="text-xs font-semibold text-purple-100/90">
                    {shopItemSubtitle(vipTheme, lang)}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    {THEME_PREVIEW_COLORS.vip_imperial.map((hex) => (
                      <span
                        key={hex}
                        className="h-4 w-4 rounded-full border border-white/60 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                    <span className="text-[10px] font-bold text-amber-200/90 ms-1">
                      {tr(lang, 'خلفية متحركة + إضاءة ذهبية', 'Fond animé + lueur dorée', 'Animated glow + 24k gold')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant={isPreviewingVip ? 'coral' : 'yellow'}
                  onClick={() => {
                    playTap();
                    setPreviewTheme(isPreviewingVip ? null : 'vip_imperial');
                  }}
                >
                  {isPreviewingVip ? (
                    <>
                      <EyeOff className="h-4 w-4" />
                      <span>{tr(lang, 'إيقاف المعاينة', 'Arrêter l’aperçu', 'Stop Preview')}</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" />
                      <span>{tr(lang, 'معاينة الثيم مباشرة', 'Tester en direct', 'Live Preview')}</span>
                    </>
                  )}
                </ChunkyButton>

                <ChunkyButton
                  size="sm"
                  fullWidth
                  variant={isVip && profile.equippedTheme === 'vip_imperial' ? 'surface' : isVip ? 'primary' : 'surface'}
                  disabled={isVip && profile.equippedTheme === 'vip_imperial'}
                  onClick={() => (isVip ? buyOrEquipItem(vipTheme) : navigate({ name: 'VIP' }))}
                >
                  {isVip && profile.equippedTheme === 'vip_imperial' ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--rtm-primary)]" />
                      <span>{tr(lang, 'مفعّل', 'Équipé', 'Equipped')}</span>
                    </>
                  ) : isVip ? (
                    <>
                      <Crown className="h-4 w-4" />
                      <span>{tr(lang, 'تفعيل ثيم VIP', 'Équiper VIP', 'Equip VIP Theme')}</span>
                    </>
                  ) : (
                    <>
                      <Crown className="h-4 w-4 text-amber-500" />
                      <span>{tr(lang, 'احصل على VIP مجاناً', 'Obtenir VIP gratuit', 'Get Free VIP')}</span>
                    </>
                  )}
                </ChunkyButton>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{themes.map(renderItem)}</div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            👑 {tr(lang, 'قبعات بيكو', 'Chapeaux de PIKO', 'PIKO Hats')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{hats.map(renderItem)}</div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            ❤️ {tr(lang, 'التعزيزات', 'Bonus', 'Power-ups')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{powerups.map(renderItem)}</div>
        </section>
      </main>
    </div>
  );
}
