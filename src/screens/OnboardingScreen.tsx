import React, { useState } from 'react';
import { Compass, Flag, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AgeGroupKey } from '../data/types';
import { ageGroupLabel, ageGroupSubtitle, goalOptionLabel } from '../data/localizedContent';
import { tr } from '../data/localization';
import {
  ChunkyButton,
  ChunkyProgressBar,
  LanguageTogglePill,
  PikoMascotAvatar,
} from '../components/GameComponents';
import { CharacterPickerGrid } from '../components/CharacterPickerGrid';

const AGE_GROUPS: Array<{ key: AgeGroupKey; emoji: string }> = [
  { key: 'child', emoji: '🧒' },
  { key: 'teen', emoji: '🎒' },
  { key: 'university', emoji: '🎓' },
  { key: 'adult', emoji: '💼' },
  { key: 'beginner', emoji: '🌱' },
];

const GOALS = [30, 50, 100];

export function OnboardingScreen() {
  const { profile, lang, strings, cycleLanguage, equipCharacter, completeOnboarding, playTap } = useApp();
  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [ageGroup, setAgeGroup] = useState<AgeGroupKey>(profile?.ageGroup ?? 'beginner');
  const [goalXp, setGoalXp] = useState<number>(profile?.dailyGoalXp ?? 50);

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 pt-5 pb-3">
        <ChunkyProgressBar progress={(step + 1) / 3} height={10} className="flex-1" />
        <LanguageTogglePill lang={lang} onClick={cycleLanguage} />
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-4">
        <div className="mb-5 flex items-center gap-3">
          <PikoMascotAvatar
            mood={step === 2 ? 'EXCITED' : step === 1 ? 'THINKING' : 'HAPPY'}
            size={64}
          />
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-primary-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--rtm-on-primary-soft)]">
              <Sparkles className="h-3 w-3" />
              <span>{step + 1}/3</span>
            </span>
            <h1 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[var(--rtm-ink)]">
              {step === 0
                ? strings.onboardingNameTitle
                : step === 1
                  ? strings.onboardingGoalTitle
                  : strings.onboardingStartTitle}
            </h1>
          </div>
        </div>

        <p className="text-sm font-semibold text-[var(--rtm-ink-secondary)] mb-5">
          {step === 0
            ? strings.onboardingNameSubtitle
            : step === 1
              ? strings.onboardingGoalSubtitle
              : strings.onboardingStartSubtitle}
        </p>

        {step === 0 && (
          <div className="animate-fade-up space-y-5 flex-1">
            <div>
              <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-1.5">
                {strings.onboardingNameLabel}
              </label>
              <input
                type="text"
                maxLength={40}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3.5 text-base font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[var(--rtm-ink-secondary)] mb-2">
                {tr(lang, 'اختر شخصيتك', 'Choisis ton personnage', 'Choose your character')}
              </label>
              <CharacterPickerGrid
                compact
                selectedId={profile?.equippedCharacter ?? 'piko_cat'}
                profile={profile}
                lang={lang}
                mode="picker"
                onSelect={equipCharacter}
                onLockedClick={equipCharacter}
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {AGE_GROUPS.map((g) => {
                const selected = ageGroup === g.key;
                return (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => {
                      playTap();
                      setAgeGroup(g.key);
                    }}
                    className={`rtm-btn-3d flex items-center gap-3 rounded-2xl border-2 p-3.5 text-start cursor-pointer transition ${
                      selected
                        ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)]'
                        : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)] hover:bg-[var(--rtm-surface-variant)]'
                    }`}
                  >
                    <span className="text-2xl">{g.emoji}</span>
                    <div>
                      <div className="font-display font-bold text-sm text-[var(--rtm-ink)]">
                        {ageGroupLabel(g.key, lang)}
                      </div>
                      <div className="text-xs text-[var(--rtm-ink-secondary)]">
                        {ageGroupSubtitle(g.key, lang)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <ChunkyButton
                variant="primary"
                size="lg"
                fullWidth
                disabled={!displayName.trim()}
                onClick={() => {
                  playTap();
                  setStep(1);
                }}
              >
                {strings.btnContinue}
              </ChunkyButton>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-up space-y-3 flex-1">
            {GOALS.map((xp) => {
              const selected = goalXp === xp;
              const desc =
                xp === 30
                  ? tr(lang, '5 دقائق يومياً', '5 minutes par jour', '5 minutes a day')
                  : xp === 50
                    ? tr(lang, '10 دقائق يومياً • موصى به', '10 minutes • Recommandé', '10 minutes • Recommended')
                    : tr(lang, '20 دقيقة يومياً للتحدي', '20 minutes • Intensif', '20 minutes • Challenge');
              return (
                <button
                  key={xp}
                  type="button"
                  onClick={() => {
                    playTap();
                    setGoalXp(xp);
                  }}
                  className={`rtm-btn-3d flex w-full items-center justify-between rounded-2xl border-2 p-4 cursor-pointer transition ${
                    selected
                      ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)]'
                      : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)] hover:bg-[var(--rtm-surface-variant)]'
                  }`}
                >
                  <div className="text-start">
                    <div className="font-display font-bold text-base text-[var(--rtm-ink)]">
                      {goalOptionLabel(xp, lang)}
                    </div>
                    <div className="text-xs text-[var(--rtm-ink-secondary)] mt-0.5">{desc}</div>
                  </div>
                  <span className="text-2xl">{xp === 30 ? '🌿' : xp === 50 ? '🔥' : '🚀'}</span>
                </button>
              );
            })}

            <div className="pt-4 flex gap-3">
              <ChunkyButton variant="surface" size="lg" onClick={() => setStep(0)}>
                {tr(lang, 'رجوع', 'Retour', 'Back')}
              </ChunkyButton>
              <ChunkyButton
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  playTap();
                  setStep(2);
                }}
              >
                {strings.btnContinue}
              </ChunkyButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-up space-y-4 flex-1">
            <div className="rtm-card overflow-hidden">
              <img
                src="/assets/images/img_placement_compass_1798460445357.jpg"
                alt="Placement test"
                className="h-44 w-full object-cover"
              />
              <div className="p-4 flex flex-col gap-3">
                <ChunkyButton
                  variant="sky"
                  size="lg"
                  fullWidth
                  onClick={() => completeOnboarding(displayName, ageGroup, goalXp, true)}
                >
                  <Compass className="h-5 w-5" />
                  <span>{strings.btnTakePlacement}</span>
                </ChunkyButton>
                <ChunkyButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => completeOnboarding(displayName, ageGroup, goalXp, false)}
                >
                  <Flag className="h-5 w-5" />
                  <span>{strings.btnStartZero}</span>
                </ChunkyButton>
              </div>
            </div>
            <ChunkyButton variant="ghost" fullWidth onClick={() => setStep(1)}>
              {tr(lang, 'رجوع', 'Retour', 'Back')}
            </ChunkyButton>
          </div>
        )}
      </main>
    </div>
  );
}
