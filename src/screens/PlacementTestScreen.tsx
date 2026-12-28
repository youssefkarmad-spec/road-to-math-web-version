import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Compass, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLACEMENT_QUESTIONS, computeStartingLevel } from '../data/curriculum';
import { questionExplanation, questionOptionLabel, questionPrompt } from '../data/localizedQuestions';
import { termLabel } from '../data/localizedContent';
import { tr } from '../data/localization';
import {
  ChunkyButton,
  ChunkyProgressBar,
  LtrMathBox,
  PikoMascotAvatar,
} from '../components/GameComponents';

export function PlacementTestScreen() {
  const { lang, strings, submitPlacement, goBack, playTap, playCorrect, playWrong } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = PLACEMENT_QUESTIONS.length;
  const q = PLACEMENT_QUESTIONS[index];
  const answered = selected !== null;
  const isRight = selected === q?.correctAnswer;

  const handleSelect = (opt: string) => {
    if (answered) return;
    setSelected(opt);
    if (opt === q.correctAnswer) {
      playCorrect();
      setCorrectCount((c) => c + 1);
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    playTap();
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      const startLevel = computeStartingLevel(correctCount);
      const bonusXp = 20 + correctCount * 5;
      submitPlacement(startLevel, bonusXp);
      setFinished(true);
    }
  };

  if (finished) {
    const startLevel = computeStartingLevel(correctCount);
    const bonusXp = 20 + correctCount * 5;
    return (
      <div className="min-h-screen bg-[var(--rtm-bg)] flex items-center justify-center p-4">
        <div className="rtm-card animate-fade-up w-full max-w-md p-6 text-center shadow-xl">
          <div className="flex justify-center">
            <PikoMascotAvatar mood="CELEBRATING" size={92} className="animate-bounce-soft" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
            {strings.placementDoneTitle}
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-[var(--rtm-ink-secondary)]">
            {strings.placementDoneSubtitle(correctCount, total)}
          </p>

          <div className="mt-5 rounded-2xl bg-[var(--rtm-primary-soft)] p-4 border-2 border-[var(--rtm-primary)]/30">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--rtm-on-primary-soft)]">
              {strings.startingLevelBadge}
            </div>
            <div className="mt-1 font-display text-4xl font-extrabold text-[var(--rtm-primary)]">
              {strings.levelWord} {startLevel}
            </div>
            <div className="mt-2 inline-flex items-center gap-3 text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
              <span>+{bonusXp} XP</span>
              <span>•</span>
              <span>+25 🪙</span>
            </div>
          </div>

          <div className="mt-6">
            <ChunkyButton variant="primary" size="lg" fullWidth onClick={goBack}>
              {strings.startMyRoadBtn}
            </ChunkyButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <button
            type="button"
            onClick={goBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer hover:brightness-95"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <ChunkyProgressBar progress={(index + (answered ? 1 : 0)) / total} height={10} className="flex-1" />
          <span className="text-xs font-extrabold text-[var(--rtm-ink-secondary)] shrink-0">
            {index + 1}/{total}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rtm-sky-soft)] px-3 py-1 text-xs font-extrabold text-[var(--rtm-sky)]">
            <Compass className="h-3.5 w-3.5" />
            <span>{strings.placementLabel}</span>
          </span>
          <span className="text-xs font-bold text-[var(--rtm-ink-secondary)]">
            {termLabel(q.termFr, lang)}
          </span>
        </div>

        <div className="rtm-card p-5 text-center">
          <p className="text-base sm:text-lg font-extrabold text-[var(--rtm-ink)]">
            {questionPrompt(q, lang)}
          </p>
          <div className="mt-4 rounded-2xl bg-[var(--rtm-surface-variant)] px-4 py-5">
            <LtrMathBox className="text-2xl sm:text-3xl font-extrabold text-[var(--rtm-ink)]">
              {q.expression}
            </LtrMathBox>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isPicked = selected === opt;
            const isCorrectOpt = opt === q.correctAnswer;
            let cls =
              'bg-[var(--rtm-surface)] border-[var(--rtm-border)] text-[var(--rtm-ink)] hover:border-[var(--rtm-primary)]';
            if (answered) {
              if (isCorrectOpt) {
                cls = 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)] text-[var(--rtm-on-primary-soft)]';
              } else if (isPicked) {
                cls = 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)] text-[var(--rtm-on-coral-soft)]';
              } else {
                cls = 'bg-[var(--rtm-surface-variant)] border-transparent text-[var(--rtm-ink-secondary)] opacity-60';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(opt)}
                className={`rtm-btn-3d rounded-2xl border-2 px-4 py-4 font-bold text-base transition ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                } ${cls}`}
              >
                <LtrMathBox>{questionOptionLabel(q, opt, lang)}</LtrMathBox>
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`animate-fade-up mt-5 rounded-2xl p-4 border-2 ${
              isRight
                ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)]/40 text-[var(--rtm-on-primary-soft)]'
                : 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)]/40 text-[var(--rtm-on-coral-soft)]'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm">
              {isRight ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
              <span>
                {isRight
                  ? strings.placementCorrectPrefix
                  : `${strings.placementWrongPrefix}: ${questionOptionLabel(q, q.correctAnswer, lang)}`}
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm font-semibold">
              {questionExplanation(q, lang)}
            </p>
            <div className="mt-4">
              <ChunkyButton
                variant={isRight ? 'primary' : 'coral'}
                fullWidth
                onClick={handleNext}
              >
                {index + 1 < total ? strings.placementNext : strings.placementSeeResult}
              </ChunkyButton>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <span className="text-xs font-bold text-[var(--rtm-ink-secondary)]">
            {tr(lang, `إجابات صحيحة حتى الآن: ${correctCount}`, `Bonnes réponses : ${correctCount}`, `Correct so far: ${correctCount}`)}
          </span>
        </div>
      </main>
    </div>
  );
}
