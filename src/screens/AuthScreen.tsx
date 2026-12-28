import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Flame,
  Layers,
  Languages,
  Lock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tr } from '../data/localization';
import { ChunkyButton, LanguageTogglePill, PikoMascotAvatar } from '../components/GameComponents';

type AuthMode = 'signin' | 'signup';

function mapAuthError(lang: 'ar' | 'fr' | 'en', code?: string, fallback?: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return tr(
        lang,
        'هذا البريد الإلكتروني مسجّل مسبقاً. سجّل الدخول بدلاً من ذلك.',
        'Cet e-mail est déjà utilisé. Connecte-toi à la place.',
        'This email is already registered. Please sign in instead.'
      );
    case 'auth/invalid-email':
      return tr(
        lang,
        'صيغة البريد الإلكتروني غير صحيحة.',
        'Adresse e-mail invalide.',
        'Please enter a valid email address.'
      );
    case 'auth/weak-password':
      return tr(
        lang,
        'كلمة المرور ضعيفة (6 أحرف على الأقل).',
        'Mot de passe trop court (6 caractères minimum).',
        'Password is too weak (at least 6 characters).'
      );
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return tr(
        lang,
        'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
        'E-mail ou mot de passe incorrect.',
        'Incorrect email or password.'
      );
    case 'auth/too-many-requests':
      return tr(
        lang,
        'محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة.',
        'Trop de tentatives. Réessaie dans un instant.',
        'Too many attempts. Please wait a moment and try again.'
      );
    case 'auth/operation-not-allowed':
      return tr(
        lang,
        'تسجيل الدخول بالبريد الإلكتروني غير مفعّل بعد في Firebase Console.',
        'La connexion par e-mail n’est pas encore activée dans Firebase Console.',
        'Email/Password sign-in is not enabled yet in Firebase Console.'
      );
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return tr(
        lang,
        'تم إغلاق نافذة تسجيل الدخول.',
        'Fenêtre de connexion fermée.',
        'Sign-in window was closed.'
      );
    case 'auth/popup-blocked':
      return tr(
        lang,
        'المتصفح منع النافذة المنبثقة. اسمح بالنوافذ المنبثقة وحاول مجدداً.',
        'Le navigateur a bloqué la fenêtre. Autorise les pop-ups.',
        'Your browser blocked the popup. Please allow popups and try again.'
      );
    case 'auth/network-request-failed':
      return tr(
        lang,
        'تحقق من اتصالك بالإنترنت وحاول مجدداً.',
        'Vérifie ta connexion Internet et réessaie.',
        'Check your internet connection and try again.'
      );
    default:
      return (
        fallback ||
        tr(
          lang,
          'تعذّر إتمام العملية. حاول مرة أخرى.',
          'Une erreur est survenue. Réessaie.',
          'Could not complete sign-in. Please try again.'
        )
      );
  }
}

export function AuthScreen() {
  const {
    lang,
    strings,
    cycleLanguage,
    signIn,
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    sendPasswordReset,
    showToast,
    state,
  } = useApp();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [name, setName] = useState(state.profile?.displayName ?? '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [showGuestInput, setShowGuestInput] = useState(false);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg(mapAuthError(lang, 'auth/invalid-email'));
      return;
    }
    if (password.length < 6) {
      setErrorMsg(mapAuthError(lang, 'auth/weak-password'));
      return;
    }
    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setErrorMsg(
          tr(
            lang,
            'كلمتا المرور غير متطابقتين.',
            'Les mots de passe ne correspondent pas.',
            'Passwords do not match.'
          )
        );
        return;
      }
      if (!name.trim()) {
        setErrorMsg(
          tr(
            lang,
            'أدخل اسمك للمتابعة.',
            'Entre ton prénom pour continuer.',
            'Please enter your display name.'
          )
        );
        return;
      }
    }

    setBusy(true);
    const res =
      mode === 'signup'
        ? await signUpWithEmail(trimmedEmail, password, name.trim())
        : await signInWithEmail(trimmedEmail, password);
    setBusy(false);

    if (!res.ok) {
      setErrorMsg(mapAuthError(lang, res.errorCode, res.errorMessage));
    } else if (mode === 'signup') {
      showToast(
        tr(
          lang,
          'تم إنشاء حسابك وحفظه في السحابة!',
          'Compte créé et sauvegardé dans le cloud !',
          'Account created & saved to the cloud!'
        ),
        'success'
      );
    }
  };

  const handleGoogle = async () => {
    setErrorMsg('');
    setInfoMsg('');
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (!res.ok && res.errorCode !== 'auth/popup-closed-by-user') {
      setErrorMsg(mapAuthError(lang, res.errorCode, res.errorMessage));
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg('');
    setInfoMsg('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg(
        tr(
          lang,
          'اكتب بريدك الإلكتروني أولاً لإرسال رابط استعادة كلمة المرور.',
          'Entre d’abord ton e-mail pour recevoir le lien de réinitialisation.',
          'Enter your email first to receive a password reset link.'
        )
      );
      return;
    }
    setBusy(true);
    const res = await sendPasswordReset(trimmedEmail);
    setBusy(false);
    if (res.ok) {
      setInfoMsg(
        tr(
          lang,
          'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.',
          'Lien de réinitialisation envoyé à ton adresse e-mail.',
          'Password reset link sent to your email inbox.'
        )
      );
    } else {
      setErrorMsg(mapAuthError(lang, res.errorCode, res.errorMessage));
    }
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(name.trim() || tr(lang, 'متعلّم', 'Apprenant', 'Learner'));
  };

  return (
    <div className="min-h-dvh bg-[var(--rtm-bg)] flex flex-col">
      <div className="rtm-hero-gradient relative overflow-hidden px-4 pt-5 pb-14 sm:pb-18 text-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wide backdrop-blur-sm">
            <span>🇲🇦</span>
            <span>{strings.badgeMaroc}</span>
          </div>
          <LanguageTogglePill lang={lang} onClick={cycleLanguage} light />
        </div>

        <div className="mx-auto mt-6 flex max-w-xl flex-col items-center text-center">
          <div className="animate-bounce-soft rounded-full bg-white/15 p-2 shadow-xl backdrop-blur-sm">
            <PikoMascotAvatar mood="HAPPY" size={96} />
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight drop-shadow-sm">
            {strings.appTitle}
          </h1>
          <p className="mt-2 max-w-md text-sm sm:text-base font-semibold text-white/90">
            {strings.authTagline}
          </p>

          <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm flex flex-col items-center gap-1">
              <Languages className="h-5 w-5 text-[var(--rtm-yellow)]" />
              <span className="text-[11px] font-extrabold">{strings.featureLang}</span>
            </div>
            <div className="rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm flex flex-col items-center gap-1">
              <Layers className="h-5 w-5 text-[var(--rtm-yellow)]" />
              <span className="text-[11px] font-extrabold">{strings.featureLevels}</span>
            </div>
            <div className="rounded-2xl bg-white/15 p-2.5 backdrop-blur-sm flex flex-col items-center gap-1">
              <Flame className="h-5 w-5 text-[var(--rtm-yellow)]" />
              <span className="text-[11px] font-extrabold">{strings.featureXp}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="relative -mt-9 mx-auto w-full max-w-md px-4 pb-10 flex-1">
        <div className="rtm-card animate-fade-up p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-2 text-[var(--rtm-primary)] font-extrabold text-xs uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>PIKO</span>
          </div>
          <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--rtm-ink)]">
            {mode === 'signup'
              ? tr(lang, 'إنشاء حساب جديد', 'Créer un compte', 'Create Your Account')
              : tr(lang, 'تسجيل الدخول', 'Connexion', 'Sign In')}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--rtm-ink-secondary)]">
            {tr(
              lang,
              'احفظ تقدمك وأبطالك وعملاتك على جميع أجهزتك.',
              'Sauvegarde ta progression, tes héros et tes pièces sur tous tes appareils.',
              'Save your progress, heroes, and coins across all your devices.'
            )}
          </p>

          {/* Sign In / Sign Up Switcher */}
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--rtm-surface-variant)] p-1">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer transition ${
                mode === 'signin'
                  ? 'bg-[var(--rtm-surface)] text-[var(--rtm-primary)] shadow-xs'
                  : 'text-[var(--rtm-ink-secondary)]'
              }`}
            >
              {tr(lang, 'تسجيل الدخول', 'Connexion', 'Sign In')}
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer transition ${
                mode === 'signup'
                  ? 'bg-[var(--rtm-surface)] text-[var(--rtm-primary)] shadow-xs'
                  : 'text-[var(--rtm-ink-secondary)]'
              }`}
            >
              {tr(lang, 'حساب جديد', 'Inscription', 'Sign Up')}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-3 rounded-xl border border-[var(--rtm-coral)]/40 bg-[var(--rtm-coral-soft)] px-3 py-2.5 text-xs font-bold text-[var(--rtm-on-coral-soft)]">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="mt-3 rounded-xl border border-[var(--rtm-primary)]/40 bg-[var(--rtm-primary-soft)] px-3 py-2.5 text-xs font-bold text-[var(--rtm-on-primary-soft)]">
              {infoMsg}
            </div>
          )}

          <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-1">
                  {strings.onboardingNameLabel}
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[var(--rtm-ink-secondary)]" />
                  <input
                    type="text"
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tr(lang, 'مثال: يوسف، سلمى...', 'ex. Youssef, Salma...', 'e.g. Youssef, Salma...')}
                    className="w-full rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] ps-10 pe-4 py-2.5 text-sm font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)] transition"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-1">
                {tr(lang, 'البريد الإلكتروني', 'Adresse e-mail', 'Email')}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[var(--rtm-ink-secondary)]" />
                <input
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] ps-10 pe-4 py-2.5 text-sm font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-1">
                {tr(lang, 'كلمة المرور', 'Mot de passe', 'Password')}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[var(--rtm-ink-secondary)]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] ps-10 pe-10 py-2.5 text-sm font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-[var(--rtm-ink-secondary)] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-1">
                  {tr(lang, 'تأكيد كلمة المرور', 'Confirmer le mot de passe', 'Confirm Password')}
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[var(--rtm-ink-secondary)]" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    dir="ltr"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] ps-10 pe-4 py-2.5 text-sm font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)] transition"
                  />
                </div>
              </div>
            )}

            {mode === 'signin' && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={busy}
                  className="text-xs font-extrabold text-[var(--rtm-sky)] hover:underline cursor-pointer"
                >
                  {tr(lang, 'نسيت كلمة المرور؟', 'Mot de passe oublié ?', 'Forgot password?')}
                </button>
              </div>
            )}

            <ChunkyButton type="submit" variant="primary" size="lg" fullWidth disabled={busy}>
              {busy
                ? tr(lang, 'جارٍ التحقق...', 'Chargement...', 'Please wait...')
                : mode === 'signup'
                  ? tr(lang, 'إنشاء الحساب', 'Créer mon compte', 'Create Account')
                  : tr(lang, 'دخول', 'Se connecter', 'Sign In')}
            </ChunkyButton>
          </form>

          {/* Divider */}
          <div className="my-4 flex items-center gap-3 text-[11px] font-extrabold text-[var(--rtm-ink-secondary)]">
            <span className="h-px flex-1 bg-[var(--rtm-border)]" />
            <span>{tr(lang, 'أو', 'OU', 'OR')}</span>
            <span className="h-px flex-1 bg-[var(--rtm-border)]" />
          </div>

          <ChunkyButton
            type="button"
            variant="surface"
            size="md"
            fullWidth
            disabled={busy}
            onClick={handleGoogle}
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>{strings.continueWithGoogle}</span>
          </ChunkyButton>

          {/* Optional guest play */}
          {!showGuestInput ? (
            <button
              type="button"
              onClick={() => setShowGuestInput(true)}
              className="mt-3 w-full text-center text-xs font-extrabold text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-ink)] cursor-pointer py-1"
            >
              {tr(lang, 'المتابعة كضيف (حفظ محلي فقط)', 'Continuer en invité (local)', 'Continue as Guest (local only)')}
            </button>
          ) : (
            <form onSubmit={handleGuestSubmit} className="mt-3 rounded-2xl bg-[var(--rtm-surface-variant)]/70 p-3 space-y-2">
              <input
                type="text"
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={tr(lang, 'اسمك المستعار...', 'Ton pseudo...', 'Your nickname...')}
                className="w-full rounded-xl border border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-3 py-2 text-xs font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)]"
              />
              <ChunkyButton type="submit" variant="sky" size="sm" fullWidth>
                {tr(lang, 'ابدأ كضيف', 'Jouer en invité', 'Start as Guest')}
              </ChunkyButton>
            </form>
          )}
        </div>

        <p className="mt-5 text-center text-xs font-bold text-[var(--rtm-ink-secondary)]">
          {strings.authFooter}
        </p>
      </main>
    </div>
  );
}
