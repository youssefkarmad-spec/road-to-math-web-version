import React, { useMemo, useState } from 'react';
import { ArrowLeft, Heart, Swords } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOSSES, parseCsvSet } from '../data/gameCatalog';
import { bossName, bossRealm } from '../data/localizedContent';
import { questionExplanation, questionOptionLabel, questionPrompt } from '../data/localizedQuestions';
import { tr } from '../data/localization';
import {
  ChunkyButton,
  ChunkyProgressBar,
  LtrMathBox,
  PikoMascotAvatar,
} from '../components/GameComponents';

export function BossBattleScreen({ worldNumber }: { worldNumber: number }) {
  const { profile, lang, completeBoss, goBack, playTap, playCorrect, playWrong, playVictory, playDefeat } = useApp();
  const boss = useMemo(
    () => BOSSES.find((b) => b.worldNumber === worldNumber) ?? BOSSES[0],
    [worldNumber]
  );

  const [qIdx, setQIdx] = useState(0);
  const [bossHp, setBossHp] = useState(boss.questions.length);
  const [playerHp, setPlayerHp] = useState(3);
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<'playing' | 'victory' | 'defeat'>('playing');
  const [reward, setReward] = useState<{ xpGain: number; coinGain: number }>({ xpGain: 0, coinGain: 0 });
  const [alreadyDefeated] = useState(() =>
    profile ? parseCsvSet(profile.bossesDefeatedCsv).has(`world_${boss.worldNumber}`) : false
  );

  const q = boss.questions[qIdx];
  const answered = selected !== null;
  const isRight = selected === q?.correctAnswer;
  const emoji = boss.worldNumber === 1 ? '🐉' : boss.worldNumber === 2 ? '🐙' : '👑';

  const handleSelect = (opt: string) => {
    if (answered || status !== 'playing') return;
    setSelected(opt);
    if (opt === q.correctAnswer) {
      playCorrect();
      setBossHp((hp) => Math.max(0, hp - 1));
    } else {
      playWrong();
      setPlayerHp((hp) => Math.max(0, hp - 1));
    }
  };

  const handleNext = () => {
    playTap();
    if (bossHp === 0) {
      const res = completeBoss(boss);
      setReward(res);
      playVictory();
      setStatus('victory');
      return;
    }
    if (playerHp === 0) {
      playDefeat();
      setStatus('defeat');
      return;
    }
    if (qIdx + 1 < boss.questions.length) {
      setQIdx((i) => i + 1);
      setSelected(null);
    } else {
      const res = completeBoss(boss);
      setReward(res);
      playVictory();
      setStatus('victory');
    }
  };

  const handleRetry = () => {
    playTap();
    setQIdx(0);
    setBossHp(boss.questions.length);
    setPlayerHp(3);
    setSelected(null);
    setStatus('playing');
  };

  if (status !== 'playing') {
    const won = status === 'victory';
    return (
      <div className="min-h-screen bg-[var(--rtm-bg)] flex items-center justify-center p-4">
        <div className="rtm-card animate-fade-up w-full max-w-md p-6 text-center shadow-2xl">
          <div className="flex justify-center">
            <PikoMascotAvatar mood={won ? 'CELEBRATING' : 'ENCOURAGING'} size={94} className={won ? 'animate-bounce-soft' : ''} />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
            {won
              ? tr(lang, `انتصرت على ${bossName(boss, lang)}!`, `${bossName(boss, lang)} vaincu !`, `You Defeated ${bossName(boss, lang)}!`)
              : tr(lang, 'حاول مرة أخرى!', 'Réessaie !', 'Try Again!')}
          </h2>
          {won && (
            <div className="mt-4 rounded-2xl bg-[var(--rtm-primary-soft)] p-4">
              <div className="font-display text-xl font-extrabold text-[var(--rtm-primary)]">
                +{reward.xpGain} XP  •  +{reward.coinGain} 🪙
              </div>
              {alreadyDefeated && (
                <div className="mt-1 text-xs font-bold text-[var(--rtm-on-primary-soft)]">
                  {tr(lang, 'فوز متكرر (مكافأة 50%)', 'Victoire répétée (récompense 50%)', 'Repeat victory (50% reward)')}
                </div>
              )}
            </div>
          )}
          <div className="mt-6 flex flex-col gap-2.5">
            {!won && (
              <ChunkyButton variant="coral" size="lg" fullWidth onClick={handleRetry}>
                {tr(lang, 'إعادة المعركة', 'Recommencer', 'Retry Battle')}
              </ChunkyButton>
            )}
            <ChunkyButton variant="primary" size="lg" fullWidth onClick={goBack}>
              {tr(lang, 'العودة', 'Retour', 'Back')}
            </ChunkyButton>
          </div>
        </div>
      </div>
    );
  }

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
          <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[var(--rtm-coral)]">
            <Swords className="h-4 w-4" />
            <span>{bossName(boss, lang)}</span>
          </span>
          <div className="flex items-center gap-0.5">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`h-5 w-5 ${i < playerHp ? 'text-[var(--rtm-coral)] fill-[var(--rtm-coral)]' : 'text-[var(--rtm-locked)]'}`}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-5 space-y-5">
        {/* Boss Health Card */}
        <div className="rtm-card p-4 border-2 border-[var(--rtm-coral)]/40">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                <span className="text-[var(--rtm-ink)]">{bossRealm(boss, lang)}</span>
                <span className="text-[var(--rtm-coral)]">HP {bossHp}/{boss.questions.length}</span>
              </div>
              <ChunkyProgressBar
                progress={bossHp / boss.questions.length}
                color="var(--rtm-coral)"
                height={12}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="rtm-card p-5 text-center space-y-3">
          <span className="text-xs font-extrabold text-[var(--rtm-ink-secondary)]">
            {qIdx + 1}/{boss.questions.length}
          </span>
          <p className="text-base sm:text-lg font-extrabold text-[var(--rtm-ink)]">
            {questionPrompt(q, lang)}
          </p>
          <div className="rounded-2xl bg-[var(--rtm-surface-variant)] px-4 py-4">
            <LtrMathBox className="text-2xl font-extrabold text-[var(--rtm-ink)]">
              {q.expression}
            </LtrMathBox>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const picked = selected === opt;
            const correct = opt === q.correctAnswer;
            let cls = 'bg-[var(--rtm-surface)] border-[var(--rtm-border)] text-[var(--rtm-ink)] hover:border-[var(--rtm-coral)]';
            if (answered) {
              if (correct) cls = 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)] text-[var(--rtm-on-primary-soft)]';
              else if (picked) cls = 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)] text-[var(--rtm-on-coral-soft)]';
              else cls = 'bg-[var(--rtm-surface-variant)] border-transparent opacity-60 text-[var(--rtm-ink-secondary)]';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(opt)}
                className={`rtm-btn-3d rounded-2xl border-2 px-4 py-4 font-bold text-base ${answered ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
              >
                <LtrMathBox>{questionOptionLabel(q, opt, lang)}</LtrMathBox>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`animate-fade-up rounded-2xl p-4 border-2 space-y-3 ${isRight ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)]/40 text-[var(--rtm-on-primary-soft)]' : 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)]/40 text-[var(--rtm-on-coral-soft)]'}`}>
            <p className="text-sm font-extrabold">
              {isRight ? tr(lang, 'ضربة مباشرة! -1 HP للزعيم!', 'Coup direct ! -1 HP au boss !', 'Direct hit! -1 Boss HP!') : `${tr(lang, 'تلقيت ضربة! الإجابة', 'Touché ! Réponse', 'Ouch! Answer')}: ${questionOptionLabel(q, q.correctAnswer, lang)}`}
            </p>
            <p className="text-xs font-semibold">{questionExplanation(q, lang)}</p>
            <ChunkyButton variant={isRight ? 'primary' : 'coral'} fullWidth onClick={handleNext}>
              {bossHp === 0 || playerHp === 0 || qIdx + 1 === boss.questions.length
                ? tr(lang, 'عرض النتيجة', 'Voir le résultat', 'See Result')
                : tr(lang, 'الهجوم التالي', 'Attaque suivante', 'Next Attack')}
            </ChunkyButton>
          </div>
        )}
      </main>
    </div>
  );
}
