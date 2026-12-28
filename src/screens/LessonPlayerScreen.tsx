import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Heart,
  Lightbulb,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { levelByNumber } from '../data/curriculum';
import { isExerciseAnswerCorrect } from '../data/types';
import {
  levelIntro,
  levelKeyRuleFormula,
  levelKeyRuleTitle,
  levelTip,
  levelTitle,
  localizedExample,
} from '../data/localizedLevels';
import { exerciseExplanation, exerciseOptionLabel, exercisePrompt } from '../data/localizedQuestions';
import { stageLabel, termLabel } from '../data/localizedContent';
import { tr } from '../data/localization';
import { streamTutorExplain } from '../utils/tutorApi';
import {
  ChunkyButton,
  ChunkyProgressBar,
  ConfirmDialog,
  LtrMathBox,
  PikoMascotAvatar,
} from '../components/GameComponents';
import { InteractiveExerciseWidget } from '../components/InteractiveExerciseWidgets';

type Phase = 'LEARN' | 'UNDERSTAND' | 'PRACTICE' | 'RESULT';

export function LessonPlayerScreen({ levelNumber }: { levelNumber: number }) {
  const {
    profile,
    lang,
    strings,
    isVip,
    recordAttempt,
    finishLevel,
    refillHeartsWithCoins,
    goBack,
    selectTab,
    playTap,
    playCorrect,
    playWrong,
    playVictory,
    playDefeat,
    showToast,
  } = useApp();

  const level = useMemo(() => levelByNumber(levelNumber), [levelNumber]);
  const [phase, setPhase] = useState<Phase>('LEARN');
  const [exIdx, setExIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showOutOfHearts, setShowOutOfHearts] = useState(false);
  const [aiExplain, setAiExplain] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);

  const exercises = level.exercises;
  const currentEx = exercises[exIdx];
  const totalSteps = 2 + exercises.length;
  const completedSteps =
    phase === 'LEARN' ? 0 : phase === 'UNDERSTAND' ? 1 : phase === 'PRACTICE' ? 2 + exIdx + (answered ? 1 : 0) : totalSteps;

  if (!profile) return null;

  const evaluateAnswer = (rawAnswer: string) => {
    if (answered || !currentEx) return;
    const right = isExerciseAnswerCorrect(currentEx, rawAnswer);
    setAnswered(true);
    setIsCorrect(right);
    recordAttempt(level.number, currentEx, rawAnswer, right);
    if (right) {
      playCorrect();
      setCorrectCount((c) => c + 1);
      setEarnedXp((x) => x + currentEx.xpReward);
      showToast(strings.correctToast(currentEx.xpReward), 'success');
    } else {
      playWrong();
      if (!isVip && profile.hearts <= 1) {
        setShowOutOfHearts(true);
      }
    }
  };

  const handleAskPiko = async () => {
    if (!currentEx || aiLoading) return;
    playTap();
    setAiLoading(true);
    setAiExplain('');
    try {
      await streamTutorExplain(
        {
          questionPrompt: exercisePrompt(currentEx, lang),
          expression: currentEx.expression,
          userAnswer: inputVal || '-',
          correctAnswer: exerciseOptionLabel(currentEx.id, currentEx.correctAnswer, lang),
          termFr: termLabel(currentEx.termFr, lang),
          language: lang,
        },
        (partial) => setAiExplain(partial)
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach PIKO AI right now.';
      setAiExplain(msg);
    } finally {
      setAiLoading(false);
    }
  };

  const handleNextExercise = () => {
    playTap();
    setAiExplain('');
    setInputVal('');
    setAnswered(false);
    setIsCorrect(null);

    if (exIdx + 1 < exercises.length) {
      setExIdx((i) => i + 1);
    } else {
      const scorePercent = Math.round((correctCount * 100) / Math.max(1, exercises.length));
      const bonus = scorePercent >= 50 ? level.xpBonus : 5;
      finishLevel(level, scorePercent, bonus);
      setEarnedXp((x) => x + bonus);
      if (scorePercent >= 50) playVictory();
      else playDefeat();
      setPhase('RESULT');
    }
  };

  if (phase === 'RESULT') {
    const scorePercent = Math.round((correctCount * 100) / Math.max(1, exercises.length));
    const passed = scorePercent >= 50;
    const stars = scorePercent >= 90 ? 3 : scorePercent >= 70 ? 2 : scorePercent >= 50 ? 1 : 0;
    const coins = (passed ? 20 + stars * 5 : 5) * (isVip ? 2 : 1);

    return (
      <div className="min-h-screen bg-[var(--rtm-bg)] flex items-center justify-center p-4">
        <div className="rtm-card animate-fade-up w-full max-w-md p-6 text-center shadow-xl">
          <div className="flex justify-center">
            <PikoMascotAvatar
              mood={passed ? 'CELEBRATING' : 'ENCOURAGING'}
              hat={profile.equippedHat}
              size={96}
              className={passed ? 'animate-bounce-soft' : ''}
            />
          </div>

          <div className="mt-4 flex justify-center gap-1.5">
            {[0, 1, 2].map((s) => (
              <Star
                key={s}
                className={`h-8 w-8 ${
                  s < stars
                    ? 'text-[var(--rtm-yellow)] fill-[var(--rtm-yellow)]'
                    : 'text-[var(--rtm-locked)]'
                }`}
              />
            ))}
          </div>

          <h2 className="mt-3 font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
            {passed ? strings.levelCompletePass(level.number) : strings.levelCompleteRetry}
          </h2>
          <p className="mt-1 text-sm font-bold text-[var(--rtm-ink-secondary)]">
            {levelTitle(level, lang)}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-[var(--rtm-primary-soft)] p-3">
              <div className="text-[10px] font-extrabold text-[var(--rtm-on-primary-soft)]">
                {strings.accuracyLabel}
              </div>
              <div className="font-display text-xl font-extrabold text-[var(--rtm-primary)] mt-0.5">
                {scorePercent}%
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--rtm-sky-soft)] p-3">
              <div className="text-[10px] font-extrabold text-[var(--rtm-sky)]">
                {strings.xpEarnedLabel}
              </div>
              <div className="font-display text-xl font-extrabold text-[var(--rtm-sky)] mt-0.5">
                +{earnedXp}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--rtm-yellow-soft)] p-3">
              <div className="text-[10px] font-extrabold text-[var(--rtm-on-yellow-soft)]">
                {strings.coinsLabel}
              </div>
              <div className="font-display text-xl font-extrabold text-[var(--rtm-on-yellow-soft)] mt-0.5">
                +{coins}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <ChunkyButton variant="primary" size="lg" fullWidth onClick={goBack}>
              {strings.btnContinueRoad}
            </ChunkyButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <button
            type="button"
            onClick={() => setShowExitConfirm(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer hover:brightness-95"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <ChunkyProgressBar progress={completedSteps / totalSteps} height={10} className="flex-1" />
          <div className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-coral-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--rtm-on-coral-soft)] shrink-0">
            <Heart className="h-3.5 w-3.5 text-[var(--rtm-coral)] fill-[var(--rtm-coral)]" />
            <span>{isVip ? '∞' : profile.hearts}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-5 pb-10">
        {phase === 'LEARN' && (
          <div className="animate-fade-up space-y-4">
            <div className="flex items-center gap-3">
              <PikoMascotAvatar mood="HAPPY" hat={profile.equippedHat} size={58} />
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-primary-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--rtm-on-primary-soft)]">
                  <BookOpen className="h-3 w-3" />
                  <span>{strings.stageLearnTitle}</span>
                </span>
                <h1 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[var(--rtm-ink)]">
                  {strings.levelWord} {level.number}: {levelTitle(level, lang)}
                </h1>
              </div>
            </div>

            <div className="rtm-card p-5 space-y-4">
              <p className="text-sm sm:text-base font-bold leading-relaxed text-[var(--rtm-ink)]">
                {levelIntro(level, lang)}
              </p>

              <div className="rounded-2xl bg-[var(--rtm-primary-soft)] p-4 border border-[var(--rtm-primary)]/30">
                <div className="text-xs font-extrabold text-[var(--rtm-on-primary-soft)] uppercase">
                  {levelKeyRuleTitle(level, lang)}
                </div>
                <div className="mt-2 rounded-xl bg-[var(--rtm-surface)] px-3 py-3 text-center">
                  <LtrMathBox className="text-lg font-extrabold text-[var(--rtm-primary)]">
                    {levelKeyRuleFormula(level, lang)}
                  </LtrMathBox>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-[var(--rtm-yellow-soft)] p-3.5 text-[var(--rtm-on-yellow-soft)]">
                <Lightbulb className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-bold">{levelTip(level, lang)}</p>
              </div>
            </div>

            <ChunkyButton
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                playTap();
                setPhase('UNDERSTAND');
              }}
            >
              {strings.btnSeeExamples}
            </ChunkyButton>
          </div>
        )}

        {phase === 'UNDERSTAND' && (
          <div className="animate-fade-up space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rtm-sky-soft)] px-3 py-1 text-xs font-extrabold text-[var(--rtm-sky)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{strings.stageUnderstandTitle}</span>
            </span>

            <h2 className="font-display text-xl font-extrabold text-[var(--rtm-ink)]">
              {strings.workedExamplesHeading}
            </h2>

            <div className="space-y-3">
              {level.examples.map((ex, i) => {
                const loc = localizedExample(level.number, i, ex, lang);
                return (
                  <div key={i} className="rtm-card p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base text-[var(--rtm-ink)]">
                        {loc.title}
                      </span>
                      <span className="rounded-xl bg-[var(--rtm-surface-variant)] px-3 py-1">
                        <LtrMathBox className="text-sm font-extrabold text-[var(--rtm-primary)]">
                          {ex.expression}
                        </LtrMathBox>
                      </span>
                    </div>
                    <ol className="space-y-2">
                      {loc.steps.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-center gap-2.5 rounded-xl bg-[var(--rtm-surface-variant)]/70 px-3 py-2 text-sm font-bold text-[var(--rtm-ink)]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-primary)] text-[11px] font-extrabold text-[var(--rtm-on-primary)]">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="flex items-center justify-between rounded-xl bg-[var(--rtm-primary-soft)] px-3 py-2 text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
                      <span>{strings.resultPrefix}</span>
                      <LtrMathBox className="text-base">{loc.result}</LtrMathBox>
                    </div>
                  </div>
                );
              })}
            </div>

            <ChunkyButton
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                playTap();
                setPhase('PRACTICE');
              }}
            >
              {strings.btnStartPractice}
            </ChunkyButton>
          </div>
        )}

        {phase === 'PRACTICE' && currentEx && (
          <div className="animate-fade-up space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rtm-primary-soft)] px-3 py-1 text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
                <span>{stageLabel(currentEx.stage, lang)}</span>
                <span>•</span>
                <span>
                  {exIdx + 1}/{exercises.length}
                </span>
              </span>
              <span className="text-xs font-bold text-[var(--rtm-ink-secondary)]">
                {termLabel(currentEx.termFr, lang)}  •  +{currentEx.xpReward} XP
              </span>
            </div>

            <div className="rtm-card p-5 text-center space-y-3">
              <p className="text-base sm:text-lg font-extrabold text-[var(--rtm-ink)]">
                {exercisePrompt(currentEx, lang)}
              </p>
              {currentEx.expression && (
                <div className="rounded-2xl bg-[var(--rtm-surface-variant)] px-4 py-4">
                  <LtrMathBox className="text-xl sm:text-2xl font-extrabold text-[var(--rtm-ink)]">
                    {currentEx.expression}
                  </LtrMathBox>
                </div>
              )}
            </div>

            <InteractiveExerciseWidget
              exercise={currentEx}
              lang={lang}
              answered={answered}
              isCorrect={isCorrect}
              value={inputVal}
              onChange={setInputVal}
              onAutoComplete={(ans) => evaluateAnswer(ans)}
              onTap={playTap}
            />

            {!answered && currentEx.type !== 'MATCH_PAIRS' && (
              <ChunkyButton
                variant="primary"
                size="lg"
                fullWidth
                disabled={!inputVal.trim()}
                onClick={() => evaluateAnswer(inputVal)}
              >
                {strings.btnCheckAnswer}
              </ChunkyButton>
            )}

            {answered && (
              <div
                className={`animate-fade-up rounded-2xl border-2 p-4 space-y-3 ${
                  isCorrect
                    ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)]/40 text-[var(--rtm-on-primary-soft)]'
                    : 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)]/40 text-[var(--rtm-on-coral-soft)]'
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  {isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                  <span>
                    {isCorrect
                      ? strings.correctToast(currentEx.xpReward)
                      : `${strings.wrongAnswerPrefix}: ${exerciseOptionLabel(currentEx.id, currentEx.correctAnswer, lang)}`}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold">
                  {exerciseExplanation(currentEx, lang)}
                </p>

                {!isCorrect && (
                  <div className="space-y-2">
                    <ChunkyButton
                      variant="surface"
                      size="sm"
                      disabled={aiLoading}
                      onClick={handleAskPiko}
                    >
                      <Sparkles className="h-4 w-4 text-[var(--rtm-sky)]" />
                      <span>
                        {aiLoading
                          ? tr(lang, 'بيكو يفكر...', 'PIKO réfléchit...', 'PIKO is thinking...')
                          : strings.askPikoLessonBtn}
                      </span>
                    </ChunkyButton>
                    {aiExplain && (
                      <div className="rounded-xl bg-[var(--rtm-surface)] p-3 text-xs sm:text-sm font-semibold text-[var(--rtm-ink)] border border-[var(--rtm-border)] whitespace-pre-wrap">
                        {aiExplain}
                      </div>
                    )}
                  </div>
                )}

                <ChunkyButton
                  variant={isCorrect ? 'primary' : 'coral'}
                  size="lg"
                  fullWidth
                  onClick={handleNextExercise}
                >
                  {exIdx + 1 < exercises.length
                    ? tr(lang, 'السؤال التالي', 'Question suivante', 'Next Question')
                    : strings.btnFinishLevel}
                </ChunkyButton>
              </div>
            )}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={showExitConfirm}
        title={strings.exitLessonTitle}
        body={strings.exitLessonBody}
        confirmLabel={strings.leaveLabel}
        cancelLabel={strings.stayLabel}
        onConfirm={() => {
          setShowExitConfirm(false);
          goBack();
        }}
        onCancel={() => setShowExitConfirm(false)}
      />

      {showOutOfHearts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="rtm-card animate-fade-up w-full max-w-sm p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--rtm-coral-soft)]">
              <Heart className="h-8 w-8 text-[var(--rtm-coral)]" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[var(--rtm-ink)]">
              {strings.outOfHeartsTitle}
            </h3>
            <p className="mt-2 text-sm text-[var(--rtm-ink-secondary)]">
              {strings.outOfHeartsBody}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <ChunkyButton
                variant="coral"
                fullWidth
                disabled={profile.coins < 20}
                onClick={() => {
                  if (refillHeartsWithCoins()) setShowOutOfHearts(false);
                }}
              >
                {strings.refillHeartsCostCta}
              </ChunkyButton>
              <ChunkyButton
                variant="sky"
                fullWidth
                onClick={() => {
                  setShowOutOfHearts(false);
                  selectTab('REVIEW');
                }}
              >
                {strings.navReview}
              </ChunkyButton>
              <ChunkyButton
                variant="ghost"
                fullWidth
                onClick={() => setShowOutOfHearts(false)}
              >
                {strings.closeLabel}
              </ChunkyButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
