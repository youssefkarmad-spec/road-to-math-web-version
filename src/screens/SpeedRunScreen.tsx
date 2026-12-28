import React, { useEffect, useState } from 'react';
import { ArrowLeft, Flame, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateSpeedRunQuestion } from '../data/gameCatalog';
import { speedRunDifficulty } from '../data/localizedContent';
import { tr } from '../data/localization';
import type { SpeedRunQuestion } from '../data/types';
import { ChunkyButton, ChunkyProgressBar, LtrMathBox, PikoMascotAvatar } from '../components/GameComponents';

const ROUND_SECONDS = 60;

export function SpeedRunScreen() {
  const { profile, lang, finishSpeedRun, goBack, playTap, playCorrect, playWrong, playCombo, playVictory } = useApp();
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [question, setQuestion] = useState<SpeedRunQuestion>(() => generateSpeedRunQuestion(0));
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null);
  const [reward, setReward] = useState({ xpGain: 0, coinGain: 0 });

  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      const res = finishSpeedRun(score, bestCombo);
      setReward(res);
      playVictory();
      setPhase('done');
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, timeLeft, score, bestCombo, finishSpeedRun, playVictory]);

  const start = () => {
    playTap();
    setTimeLeft(ROUND_SECONDS);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setQuestion(generateSpeedRunQuestion(0));
    setFlash(null);
    setPhase('playing');
  };

  const pick = (opt: string) => {
    if (phase !== 'playing' || flash) return;
    if (opt === question.correctAnswer) {
      const nextScore = score + 1;
      const nextCombo = combo + 1;
      if (nextCombo >= 3) playCombo();
      else playCorrect();
      setScore(nextScore);
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setFlash('correct');
      window.setTimeout(() => {
        setFlash(null);
        setQuestion(generateSpeedRunQuestion(nextScore));
      }, 200);
    } else {
      playWrong();
      setCombo(0);
      setFlash('wrong');
      window.setTimeout(() => {
        setFlash(null);
        setQuestion(generateSpeedRunQuestion(score));
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[var(--rtm-ink)]">
            <Timer className="h-4 w-4 text-[var(--rtm-yellow-shadow)]" />
            <span>{tr(lang, 'تحدي السرعة', 'Chrono 60s', 'Speed Run')}</span>
          </span>
          <span className="rounded-full bg-[var(--rtm-yellow-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--rtm-on-yellow-soft)]">
            {score}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-6">
        {phase === 'ready' && (
          <div className="rtm-card animate-fade-up p-6 text-center shadow-lg">
            <div className="flex justify-center">
              <PikoMascotAvatar mood="EXCITED" size={88} className="animate-bounce-soft" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
              {tr(lang, 'سباق 60 ثانية!', 'Course de 60 secondes !', '60-Second Speed Run!')}
            </h1>
            <p className="mt-2 text-sm text-[var(--rtm-ink-secondary)]">
              {tr(
                lang,
                'أجب على أكبر عدد ممكن من العمليات قبل نفاد الوقت! الصعوبة ترتفع كلما تقدمت.',
                'Résous un maximum de calculs avant la fin du chrono ! La difficulté augmente vite.',
                'Solve as many math problems as you can in 60 seconds! Difficulty ramps up as you score.'
              )}
            </p>
            <div className="mt-4 rounded-xl bg-[var(--rtm-surface-variant)] p-3 text-xs font-bold text-[var(--rtm-ink)]">
              {tr(
                lang,
                `أفضل نتيجة: ${profile?.speedRunBestScore ?? 0}  •  أفضل سلسلة: ${profile?.speedRunBestStreak ?? 0}`,
                `Record : ${profile?.speedRunBestScore ?? 0}  •  Série : ${profile?.speedRunBestStreak ?? 0}`,
                `Best Score: ${profile?.speedRunBestScore ?? 0}  •  Best Combo: ${profile?.speedRunBestStreak ?? 0}`
              )}
            </div>
            <div className="mt-6">
              <ChunkyButton variant="yellow" size="lg" fullWidth onClick={start}>
                {tr(lang, 'انطلق الآن!', 'C’est parti !', 'Go!')}
              </ChunkyButton>
            </div>
          </div>
        )}

        {phase === 'playing' && (
          <div className="space-y-5">
            <div className="rtm-card p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className={timeLeft <= 10 ? 'text-[var(--rtm-coral)]' : 'text-[var(--rtm-ink)]'}>
                  ⏱️ {timeLeft}s
                </span>
                <div className="flex items-center gap-2">
                  {combo >= 2 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--rtm-yellow-soft)] px-2 py-0.5 text-[var(--rtm-on-yellow-soft)]">
                      <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
                      <span>x{combo}</span>
                    </span>
                  )}
                  <span className="rounded-full bg-[var(--rtm-sky-soft)] px-2 py-0.5 text-[var(--rtm-sky)]">
                    {speedRunDifficulty(question.difficultyLabel, lang)}
                  </span>
                </div>
              </div>
              <ChunkyProgressBar
                progress={timeLeft / ROUND_SECONDS}
                color={timeLeft <= 10 ? 'var(--rtm-coral)' : 'var(--rtm-yellow)'}
                height={10}
              />
            </div>

            <div
              className={`rtm-card p-8 text-center transition border-2 ${
                flash === 'correct'
                  ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)]'
                  : flash === 'wrong'
                    ? 'border-[var(--rtm-coral)] bg-[var(--rtm-coral-soft)]'
                    : 'border-[var(--rtm-border)]'
              }`}
            >
              <LtrMathBox className="text-3xl sm:text-4xl font-extrabold text-[var(--rtm-ink)]">
                {question.expression}
              </LtrMathBox>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => pick(opt)}
                  className="rtm-btn-3d rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-surface)] py-5 font-display text-2xl font-extrabold text-[var(--rtm-ink)] hover:border-[var(--rtm-yellow)] cursor-pointer"
                  style={{ boxShadow: '0 4px 0 var(--rtm-border)' }}
                >
                  <LtrMathBox>{opt}</LtrMathBox>
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className="rtm-card animate-fade-up p-6 text-center shadow-xl">
            <div className="flex justify-center">
              <PikoMascotAvatar mood="CELEBRATING" size={90} className="animate-bounce-soft" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
              {tr(lang, 'انتهى الوقت!', 'Temps écoulé !', "Time's Up!")}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[var(--rtm-primary-soft)] p-3.5">
                <div className="text-[11px] font-extrabold text-[var(--rtm-on-primary-soft)]">
                  {tr(lang, 'النتيجة', 'Score', 'Score')}
                </div>
                <div className="font-display text-2xl font-extrabold text-[var(--rtm-primary)]">{score}</div>
              </div>
              <div className="rounded-2xl bg-[var(--rtm-yellow-soft)] p-3.5">
                <div className="text-[11px] font-extrabold text-[var(--rtm-on-yellow-soft)]">
                  {tr(lang, 'أفضل سلسلة', 'Combo max', 'Best Combo')}
                </div>
                <div className="font-display text-2xl font-extrabold text-[var(--rtm-on-yellow-soft)]">{bestCombo}</div>
              </div>
            </div>
            <div className="mt-3 text-sm font-extrabold text-[var(--rtm-sky)]">
              +{reward.xpGain} XP  •  +{reward.coinGain} 🪙
            </div>
            <div className="mt-6 flex flex-col gap-2.5">
              <ChunkyButton variant="yellow" size="lg" fullWidth onClick={start}>
                {tr(lang, 'العب مجدداً', 'Rejouer', 'Play Again')}
              </ChunkyButton>
              <ChunkyButton variant="surface" fullWidth onClick={goBack}>
                {tr(lang, 'العودة', 'Retour', 'Back')}
              </ChunkyButton>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
