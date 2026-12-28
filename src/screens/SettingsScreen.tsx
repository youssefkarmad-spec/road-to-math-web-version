import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Info,
  LogOut,
  Mail,
  Moon,
  Palette,
  Settings,
  Sun,
  Volume2,
  VolumeX,
  Vibrate,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { goalOptionLabel } from '../data/localizedContent';
import { APP_LANGUAGES, tr } from '../data/localization';
import { ChunkyButton, ConfirmDialog } from '../components/GameComponents';

export function SettingsScreen() {
  const {
    profile,
    state,
    lang,
    strings,
    effectiveDark,
    authUser,
    resendVerificationEmail,
    showToast,
    setLanguage,
    setDailyGoal,
    toggleSound,
    toggleHaptics,
    toggleDarkMode,
    selectTab,
    navigate,
    signOut,
    playTap,
  } = useApp();

  const [showSignOut, setShowSignOut] = useState(false);
  const [sendingVerify, setSendingVerify] = useState(false);

  if (!profile) return null;

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 pb-28 md:pb-12">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-primary-soft)] text-[var(--rtm-primary)]">
          <Settings className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
            {strings.navSettings}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--rtm-ink-secondary)]">
            {tr(
              lang,
              'خصّص اللغة، الهدف اليومي، الصوت والوضع الليلي.',
              'Personnalise la langue, ton objectif, le son et le mode sombre.',
              'Customize language, daily goal, sound, and dark mode.'
            )}
          </p>
        </div>
      </div>

      {/* Account */}
      <div className="rtm-card p-4 sm:p-5">
        <h3 className="font-display text-sm font-extrabold text-[var(--rtm-ink)] mb-2">
          {tr(lang, 'حسابك', 'Ton compte', 'Your Account')}
        </h3>
        {authUser ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--rtm-primary-soft)] text-[var(--rtm-primary)]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div dir="ltr" className="text-sm font-extrabold text-[var(--rtm-ink)] truncate">
                  {authUser.email || profile.displayName}
                </div>
                <div className="text-xs font-bold text-[var(--rtm-ink-secondary)] flex items-center gap-1">
                  {authUser.emailVerified || authUser.isGoogle ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--rtm-primary)]" />
                      <span>{tr(lang, 'محفوظ ومؤكّد في السحابة', 'Vérifié et sauvegardé', 'Verified & saved to cloud')}</span>
                    </>
                  ) : (
                    <span>{tr(lang, 'في انتظار تأكيد البريد الإلكتروني', 'E-mail en attente de vérification', 'Email pending verification')}</span>
                  )}
                </div>
              </div>
            </div>
            {!authUser.emailVerified && !authUser.isGoogle && (
              <ChunkyButton
                size="sm"
                variant="surface"
                disabled={sendingVerify}
                onClick={async () => {
                  setSendingVerify(true);
                  const res = await resendVerificationEmail();
                  setSendingVerify(false);
                  showToast(
                    res.ok
                      ? tr(lang, 'تم إرسال رابط التأكيد!', 'Lien de vérification envoyé !', 'Verification email sent!')
                      : tr(lang, 'تعذّر الإرسال الآن، حاول لاحقاً.', 'Échec de l’envoi, réessaie plus tard.', 'Could not send right now.'),
                    res.ok ? 'success' : 'error'
                  );
                }}
              >
                {tr(lang, 'إرسال التأكيد', 'Renvoyer', 'Verify Email')}
              </ChunkyButton>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold text-[var(--rtm-ink-secondary)]">
              {tr(
                lang,
                'تستعمل حساب ضيف محلي. سجّل الخروج لإنشاء حساب وحفظ تقدمك.',
                'Compte invité local. Déconnecte-toi pour créer un compte cloud.',
                'Using a local guest profile. Sign out to create an email account and sync progress.'
              )}
            </p>
          </div>
        )}
      </div>

      {/* Language */}
      <div className="rtm-card p-4 sm:p-5">
        <h3 className="font-display text-sm font-extrabold text-[var(--rtm-ink)] mb-3">
          {strings.languageSectionTitle}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {APP_LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLanguage(l.code)}
              className={`rounded-xl border-2 py-2.5 text-xs font-extrabold cursor-pointer transition ${
                lang === l.code
                  ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)] text-[var(--rtm-on-primary-soft)]'
                  : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)] text-[var(--rtm-ink)]'
              }`}
            >
              {l.displayLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Goal */}
      <div className="rtm-card p-4 sm:p-5">
        <h3 className="font-display text-sm font-extrabold text-[var(--rtm-ink)] mb-3">
          {strings.dailyGoalSectionTitle}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[30, 50, 100].map((xp) => (
            <button
              key={xp}
              type="button"
              onClick={() => setDailyGoal(xp)}
              className={`rounded-xl border-2 py-2 px-2 text-xs font-extrabold cursor-pointer transition ${
                profile.dailyGoalXp === xp
                  ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)] text-[var(--rtm-on-primary-soft)]'
                  : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)] text-[var(--rtm-ink)]'
              }`}
            >
              {goalOptionLabel(xp, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Sound, Haptics & Dark Mode */}
      <div className="rtm-card p-4 sm:p-5 space-y-2.5">
        <h3 className="font-display text-sm font-extrabold text-[var(--rtm-ink)] mb-1">
          {strings.soundHapticsTitle}
        </h3>
        <button
          type="button"
          onClick={toggleSound}
          className="flex w-full items-center justify-between rounded-xl bg-[var(--rtm-surface-variant)] px-4 py-3 text-sm font-bold text-[var(--rtm-ink)] cursor-pointer hover:brightness-95 transition"
        >
          <span className="inline-flex items-center gap-2.5">
            {state.prefs.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--rtm-primary)]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[var(--rtm-ink-secondary)]" />
            )}
            <span>{strings.soundEffectsLabel}</span>
          </span>
          <span
            className={`text-xs font-extrabold ${
              state.prefs.soundEnabled ? 'text-[var(--rtm-primary)]' : 'text-[var(--rtm-ink-secondary)]'
            }`}
          >
            {state.prefs.soundEnabled ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleHaptics}
          className="flex w-full items-center justify-between rounded-xl bg-[var(--rtm-surface-variant)] px-4 py-3 text-sm font-bold text-[var(--rtm-ink)] cursor-pointer hover:brightness-95 transition"
        >
          <span className="inline-flex items-center gap-2.5">
            <Vibrate className="h-4 w-4 text-[var(--rtm-primary)]" />
            <span>{strings.hapticFeedbackLabel}</span>
          </span>
          <span
            className={`text-xs font-extrabold ${
              state.prefs.hapticsEnabled ? 'text-[var(--rtm-primary)]' : 'text-[var(--rtm-ink-secondary)]'
            }`}
          >
            {state.prefs.hapticsEnabled ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleDarkMode}
          className="flex w-full items-center justify-between rounded-xl bg-[var(--rtm-surface-variant)] px-4 py-3 text-sm font-bold text-[var(--rtm-ink)] cursor-pointer hover:brightness-95 transition"
        >
          <span className="inline-flex items-center gap-2.5">
            {effectiveDark ? (
              <Moon className="h-4 w-4 text-[var(--rtm-sky)]" />
            ) : (
              <Sun className="h-4 w-4 text-amber-500" />
            )}
            <span>{tr(lang, 'الوضع الليلي', 'Mode sombre', 'Dark Mode')}</span>
          </span>
          <span
            className={`text-xs font-extrabold ${
              effectiveDark ? 'text-[var(--rtm-sky)]' : 'text-[var(--rtm-ink-secondary)]'
            }`}
          >
            {effectiveDark ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Shortcuts & Account */}
      <div className="rtm-card p-4 sm:p-5 space-y-2.5">
        <ChunkyButton
          variant="surface"
          fullWidth
          onClick={() => {
            selectTab('SHOP');
          }}
        >
          <Palette className="h-4 w-4 text-[var(--rtm-primary)]" />
          <span>{tr(lang, 'الثيمات والألوان (في المتجر)', 'Thèmes (dans la Boutique)', 'Themes (in Shop)')}</span>
        </ChunkyButton>
        <ChunkyButton
          variant="surface"
          fullWidth
          onClick={() => {
            playTap();
            navigate({ name: 'PLACEMENT' });
          }}
        >
          <Compass className="h-4 w-4 text-[var(--rtm-sky)]" />
          <span>{strings.btnRetakePlacement}</span>
        </ChunkyButton>
        <ChunkyButton
          variant="surface"
          fullWidth
          onClick={() => {
            playTap();
            navigate({ name: 'ABOUT' });
          }}
        >
          <Info className="h-4 w-4 text-[var(--rtm-sky)]" />
          <span>{strings.btnAboutContact}</span>
        </ChunkyButton>
        <ChunkyButton variant="coral" fullWidth onClick={() => setShowSignOut(true)}>
          <LogOut className="h-4 w-4" />
          <span>{strings.btnSignOut}</span>
        </ChunkyButton>
      </div>

      <ConfirmDialog
        open={showSignOut}
        title={strings.signOutDialogTitle}
        body={strings.signOutDialogBody}
        confirmLabel={strings.btnSignOut}
        cancelLabel={strings.cancelLabel}
        onConfirm={() => {
          setShowSignOut(false);
          signOut();
        }}
        onCancel={() => setShowSignOut(false)}
      />
    </div>
  );
}
