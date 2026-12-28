import React, { Suspense, lazy } from 'react';
import { BarChart3, Crown, Gamepad2, Map, RotateCcw, Settings, ShoppingBag, User } from 'lucide-react';
import { AppProvider, useApp, type MainTab } from './context/AppContext';
import {
  HeartsRefillModal,
  PikoMascotAvatar,
  StreakBonusCelebrationModal,
  ToastHost,
  TopGamificationBar,
} from './components/GameComponents';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthScreen } from './screens/AuthScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomePathScreen } from './screens/HomePathScreen';
import { tr } from './data/localization';

// Lazy-load secondary tabs & full-screen routes so initial mobile/PC bundle stays tiny
const PlayArcadeScreen = lazy(() =>
  import('./screens/PlayArcadeScreen').then((m) => ({ default: m.PlayArcadeScreen }))
);
const ReviewScreen = lazy(() =>
  import('./screens/ReviewScreen').then((m) => ({ default: m.ReviewScreen }))
);
const ProgressDashboardScreen = lazy(() =>
  import('./screens/ProgressDashboardScreen').then((m) => ({ default: m.ProgressDashboardScreen }))
);
const PlacementTestScreen = lazy(() =>
  import('./screens/PlacementTestScreen').then((m) => ({ default: m.PlacementTestScreen }))
);
const LessonPlayerScreen = lazy(() =>
  import('./screens/LessonPlayerScreen').then((m) => ({ default: m.LessonPlayerScreen }))
);
const BossBattleScreen = lazy(() =>
  import('./screens/BossBattleScreen').then((m) => ({ default: m.BossBattleScreen }))
);
const SpeedRunScreen = lazy(() =>
  import('./screens/SpeedRunScreen').then((m) => ({ default: m.SpeedRunScreen }))
);
const MathShopScreen = lazy(() =>
  import('./screens/MathShopScreen').then((m) => ({ default: m.MathShopScreen }))
);
const CharacterProfileScreen = lazy(() =>
  import('./screens/CharacterProfileScreen').then((m) => ({ default: m.CharacterProfileScreen }))
);
const AiTutorScreen = lazy(() =>
  import('./screens/AiTutorScreen').then((m) => ({ default: m.AiTutorScreen }))
);
const LeaderboardScreen = lazy(() =>
  import('./screens/LeaderboardScreen').then((m) => ({ default: m.LeaderboardScreen }))
);
const VipMembershipScreen = lazy(() =>
  import('./screens/VipMembershipScreen').then((m) => ({ default: m.VipMembershipScreen }))
);
const AboutScreen = lazy(() =>
  import('./screens/AboutScreen').then((m) => ({ default: m.AboutScreen }))
);
const SettingsScreen = lazy(() =>
  import('./screens/SettingsScreen').then((m) => ({ default: m.SettingsScreen }))
);

function ScreenLoader() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center p-6">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[var(--rtm-primary-soft)] border-t-[var(--rtm-primary)]" />
    </div>
  );
}

function AppShell() {
  const {
    profile,
    lang,
    strings,
    isVip,
    screen,
    activeTab,
    pendingReviewsCount,
    toasts,
    streakCelebration,
    showHeartsModal,
    authReady,
    setShowHeartsModal,
    dismissStreakCelebration,
    cycleLanguage,
    selectTab,
    navigate,
    refillHeartsWithCoins,
    playTap,
  } = useApp();

  if (!authReady) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--rtm-bg)]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--rtm-primary-soft)] border-t-[var(--rtm-primary)]" />
      </div>
    );
  }

  // Auth gate
  if (!profile) {
    return (
      <>
        <AuthScreen />
        <ToastHost toasts={toasts} />
      </>
    );
  }

  // Onboarding gate
  if (!profile.onboardingCompleted) {
    return (
      <>
        <OnboardingScreen />
        <ToastHost toasts={toasts} />
      </>
    );
  }

  const navItems: Array<{ tab: MainTab; label: string; icon: React.ReactNode; badge?: number }> = [
    { tab: 'ROAD', label: strings.navRoad, icon: <Map className="h-5 w-5" /> },
    { tab: 'PLAY', label: strings.navPlay, icon: <Gamepad2 className="h-5 w-5" /> },
    {
      tab: 'REVIEW',
      label: strings.navReview,
      icon: <RotateCcw className="h-5 w-5" />,
      badge: pendingReviewsCount,
    },
    { tab: 'PROGRESS', label: strings.navProgress, icon: <BarChart3 className="h-5 w-5" /> },
    { tab: 'PROFILE', label: strings.navProfile, icon: <User className="h-5 w-5" /> },
    { tab: 'SHOP', label: strings.navShop, icon: <ShoppingBag className="h-5 w-5" /> },
    { tab: 'SETTINGS', label: strings.navSettings, icon: <Settings className="h-5 w-5" /> },
  ];

  // Full-screen routes
  let content: React.ReactNode;
  if (screen.name === 'PLACEMENT') {
    content = <PlacementTestScreen />;
  } else if (screen.name === 'LESSON') {
    content = <LessonPlayerScreen levelNumber={screen.levelNumber} />;
  } else if (screen.name === 'BOSS') {
    content = <BossBattleScreen worldNumber={screen.worldNumber} />;
  } else if (screen.name === 'SPEED_RUN') {
    content = <SpeedRunScreen />;
  } else if (screen.name === 'SHOP') {
    content = <MathShopScreen />;
  } else if (screen.name === 'PROFILE') {
    content = <CharacterProfileScreen />;
  } else if (screen.name === 'AI_TUTOR') {
    content = <AiTutorScreen />;
  } else if (screen.name === 'LEADERBOARD') {
    content = <LeaderboardScreen />;
  } else if (screen.name === 'VIP') {
    content = <VipMembershipScreen />;
  } else if (screen.name === 'ABOUT') {
    content = <AboutScreen />;
  } else {
    // Main Tabbed Shell
    content = (
      <div className="flex min-h-dvh bg-[var(--rtm-bg)]">
        {/* Desktop Sidebar NavigationRail */}
        <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col md:border-e md:border-[var(--rtm-border)] md:bg-[var(--rtm-surface)] md:sticky md:top-0 md:h-dvh md:p-4">
          <div className="flex items-center gap-2.5 px-2 pb-5">
            <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} size={40} />
            <div className="min-w-0">
              <div className="font-display text-sm font-extrabold text-[var(--rtm-primary)] truncate">
                {strings.appTitle}
              </div>
              <div className="text-[11px] font-bold text-[var(--rtm-ink-secondary)] truncate">
                {profile.displayName}
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar">
            {navItems.map((item) => {
              const active = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => selectTab(item.tab)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-sm font-extrabold cursor-pointer transition ${
                    active
                      ? 'bg-[var(--rtm-primary-soft)] text-[var(--rtm-on-primary-soft)] border-2 border-[var(--rtm-primary)]/40'
                      : 'text-[var(--rtm-ink-secondary)] hover:bg-[var(--rtm-surface-variant)] hover:text-[var(--rtm-ink)] border-2 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="rounded-full bg-[var(--rtm-coral)] px-2 py-0.5 text-[11px] font-extrabold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => navigate({ name: 'VIP' })}
            className="rtm-vip-theme-card mt-3 rounded-2xl p-3 text-start text-white cursor-pointer hover:brightness-110 transition"
          >
            <div className="relative z-10 flex items-center gap-2.5">
              <Crown className="h-5 w-5 text-amber-300 shrink-0" />
              <div className="min-w-0">
                <div className="font-display text-xs font-extrabold text-amber-100 truncate">
                  {isVip ? tr(lang, 'عضوية VIP مفعّلة', 'VIP Actif', 'VIP Active') : tr(lang, 'عضوية VIP الملكية', 'VIP Royal', 'Royal VIP')}
                </div>
                <div className="text-[10px] font-semibold text-purple-100/85 truncate">
                  {tr(lang, 'قلوب ∞ • 2× عملات', 'Cœurs ∞ • 2× pièces', '∞ Hearts • 2× Coins')}
                </div>
              </div>
            </div>
          </button>
        </aside>

        {/* Main Column */}
        <div className="flex flex-1 flex-col min-w-0">
          <TopGamificationBar
            profile={profile}
            lang={lang}
            isVip={isVip}
            onLanguageToggle={cycleLanguage}
            onHeartsClick={() => {
              playTap();
              setShowHeartsModal(true);
            }}
            onCoinsClick={() => {
              selectTab('SHOP');
            }}
            onProfileClick={() => {
              selectTab('PROFILE');
            }}
            onVipClick={() => {
              playTap();
              navigate({ name: 'VIP' });
            }}
          />

          <main className="flex-1">
            <Suspense fallback={<ScreenLoader />}>
              {activeTab === 'ROAD' && <HomePathScreen />}
              {activeTab === 'PLAY' && <PlayArcadeScreen />}
              {activeTab === 'REVIEW' && <ReviewScreen />}
              {activeTab === 'PROGRESS' && <ProgressDashboardScreen />}
              {activeTab === 'PROFILE' && <CharacterProfileScreen embedded />}
              {activeTab === 'SHOP' && <MathShopScreen embedded />}
              {activeTab === 'SETTINGS' && <SettingsScreen />}
            </Suspense>
          </main>

          {/* Mobile Bottom Navigation Bar */}
          <nav className="rtm-safe-bottom md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--rtm-border)] bg-[var(--rtm-surface)]/98">
            <div className="no-scrollbar mx-auto flex max-w-xl overflow-x-auto h-16 px-1">
              {navItems.map((item) => {
                const active = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => selectTab(item.tab)}
                    className={`relative flex flex-1 min-w-[54px] flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold cursor-pointer transition ${
                      active ? 'text-[var(--rtm-primary)]' : 'text-[var(--rtm-ink-secondary)]'
                    }`}
                  >
                    <span className="relative">
                      {item.icon}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="absolute -top-1.5 -end-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--rtm-coral)] px-1 text-[10px] font-extrabold text-white">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="truncate max-w-full px-0.5">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    );
  }

  return (
    <>
      <ErrorBoundary>
        <Suspense fallback={<ScreenLoader />}>{content}</Suspense>
      </ErrorBoundary>
      <HeartsRefillModal
        open={showHeartsModal}
        profile={profile}
        strings={strings}
        lang={lang}
        isVip={isVip}
        onRefill={() => {
          refillHeartsWithCoins();
        }}
        onOpenVip={() => {
          setShowHeartsModal(false);
          navigate({ name: 'VIP' });
        }}
        onClose={() => setShowHeartsModal(false)}
      />
      <StreakBonusCelebrationModal
        open={Boolean(streakCelebration)}
        days={streakCelebration?.days ?? 0}
        xpAwarded={streakCelebration?.xpAwarded ?? 0}
        strings={strings}
        onClose={dismissStreakCelebration}
      />
      <ToastHost toasts={toasts} />
    </>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
