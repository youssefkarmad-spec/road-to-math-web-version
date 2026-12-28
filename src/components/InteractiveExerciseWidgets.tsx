import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Check, RotateCcw } from 'lucide-react';
import type { AppLanguageCode, MathExercise } from '../data/types';
import { exerciseOptionLabel, exerciseStepLabel } from '../data/localizedQuestions';
import { tr } from '../data/localization';
import { LtrMathBox } from './GameComponents';

interface Props {
  exercise: MathExercise;
  lang: AppLanguageCode;
  answered: boolean;
  isCorrect: boolean | null;
  value: string;
  onChange: (value: string) => void;
  onAutoComplete?: (answer: string) => void;
  onTap?: () => void;
}

function stableShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function InteractiveExerciseWidget({
  exercise,
  lang,
  answered,
  isCorrect,
  value,
  onChange,
  onAutoComplete,
  onTap,
}: Props) {
  if (exercise.type === 'NUMERIC_INPUT' || exercise.type === 'FILL_BLANK') {
    return (
      <div className="space-y-3">
        <label className="block text-xs font-extrabold uppercase tracking-wide text-[var(--rtm-ink-secondary)]">
          {exercise.type === 'FILL_BLANK'
            ? tr(lang, 'الرقم الناقص', 'Nombre manquant', 'Missing number')
            : tr(lang, 'اكتب إجابتك هنا', 'Entrez votre réponse', 'Write your answer')}
        </label>
        <input
          type="text"
          inputMode="decimal"
          dir="ltr"
          disabled={answered}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={tr(lang, 'مثال: 42 أو 3.5', 'ex. 42 ou 3,5', 'e.g. 42 or 3.5')}
          className={`w-full rounded-2xl border-2 px-4 py-4 text-center font-display text-2xl font-bold outline-none transition ${
            answered
              ? isCorrect
                ? 'border-[var(--rtm-primary)] bg-[var(--rtm-primary-soft)] text-[var(--rtm-on-primary-soft)]'
                : 'border-[var(--rtm-coral)] bg-[var(--rtm-coral-soft)] text-[var(--rtm-on-coral-soft)]'
              : 'border-[var(--rtm-border)] bg-[var(--rtm-surface)] text-[var(--rtm-ink)] focus:border-[var(--rtm-primary)]'
          }`}
        />
      </div>
    );
  }

  if (exercise.type === 'MATCH_PAIRS') {
    return (
      <MatchPairsWidget
        exercise={exercise}
        lang={lang}
        answered={answered}
        onComplete={(ans) => {
          onChange(ans);
          onAutoComplete?.(ans);
        }}
        onTap={onTap}
      />
    );
  }

  if (exercise.type === 'ARRANGE_STEPS') {
    return (
      <ArrangeStepsWidget
        exercise={exercise}
        lang={lang}
        answered={answered}
        onChange={onChange}
        onTap={onTap}
      />
    );
  }

  // MULTIPLE_CHOICE, TRUE_FALSE, FIND_MISTAKE
  const options = exercise.options ?? [];
  const isTrueFalse = exercise.type === 'TRUE_FALSE';

  return (
    <div className={`grid gap-3 ${isTrueFalse ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
      {options.map((opt) => {
        const selected = value === opt;
        const isRightOption = opt === exercise.correctAnswer;
        let cls =
          'bg-[var(--rtm-surface)] border-[var(--rtm-border)] text-[var(--rtm-ink)] hover:border-[var(--rtm-primary)] hover:bg-[var(--rtm-surface-variant)]';
        let shadow = '0 3px 0 var(--rtm-border)';

        if (answered) {
          if (isRightOption) {
            cls = 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)] text-[var(--rtm-on-primary-soft)]';
            shadow = '0 3px 0 var(--rtm-primary-shadow)';
          } else if (selected && !isCorrect) {
            cls = 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)] text-[var(--rtm-on-coral-soft)]';
            shadow = '0 3px 0 var(--rtm-coral-shadow)';
          } else {
            cls = 'bg-[var(--rtm-surface-variant)] border-transparent text-[var(--rtm-ink-secondary)] opacity-65';
            shadow = 'none';
          }
        } else if (selected) {
          cls = 'bg-[var(--rtm-sky-soft)] border-[var(--rtm-sky)] text-[var(--rtm-ink)]';
          shadow = '0 3px 0 var(--rtm-sky-shadow)';
        }

        const label = exerciseOptionLabel(exercise.id, opt, lang);
        const looksLikeMath = /^[\d\s+\-−×÷*/=.,()<>%]+$/.test(label.trim());

        return (
          <button
            key={opt}
            type="button"
            disabled={answered}
            onClick={() => {
              onTap?.();
              onChange(opt);
            }}
            style={{ boxShadow: shadow }}
            className={`rtm-btn-3d flex min-h-[58px] items-center justify-center rounded-2xl border-2 px-4 py-3 text-center text-base font-extrabold transition ${
              answered ? 'cursor-default' : 'cursor-pointer'
            } ${cls}`}
          >
            {looksLikeMath ? <LtrMathBox>{label}</LtrMathBox> : <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}

function MatchPairsWidget({
  exercise,
  lang,
  answered,
  onComplete,
  onTap,
}: {
  exercise: MathExercise;
  lang: AppLanguageCode;
  answered: boolean;
  onComplete: (answer: string) => void;
  onTap?: () => void;
}) {
  const pairs = useMemo(() => exercise.pairs ?? [], [exercise.pairs]);
  const rightItems = useMemo(
    () => stableShuffle(pairs.map((p) => p[1]), `${exercise.id}_right`),
    [pairs, exercise.id]
  );

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<Set<string>>(() => new Set());
  const [matchedRights, setMatchedRights] = useState<Set<string>>(() => new Set());
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);

  useEffect(() => {
    setSelectedLeft(null);
    setMatchedLefts(new Set());
    setMatchedRights(new Set());
    setWrongPair(null);
  }, [exercise.id]);

  const handleRightClick = (right: string) => {
    if (answered || !selectedLeft || matchedRights.has(right)) return;
    const match = pairs.find((p) => p[0] === selectedLeft && p[1] === right);
    if (match) {
      onTap?.();
      const nextL = new Set(matchedLefts);
      nextL.add(selectedLeft);
      const nextR = new Set(matchedRights);
      nextR.add(right);
      setMatchedLefts(nextL);
      setMatchedRights(nextR);
      setSelectedLeft(null);
      setWrongPair(null);
      if (nextL.size === pairs.length) {
        onComplete(exercise.correctAnswer);
      }
    } else {
      setWrongPair({ left: selectedLeft, right });
      window.setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 550);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold text-[var(--rtm-ink-secondary)] text-center">
        {tr(
          lang,
          'اضغط على بطاقة من اليمين ثم ما يناسبها من اليسار',
          'Touchez un élément puis sa correspondance',
          'Tap an item on the left, then its match on the right'
        )}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          {pairs.map(([left]) => {
            const matched = matchedLefts.has(left);
            const active = selectedLeft === left;
            const wrong = wrongPair?.left === left;
            return (
              <button
                key={left}
                type="button"
                disabled={matched || answered}
                onClick={() => {
                  onTap?.();
                  setSelectedLeft(active ? null : left);
                }}
                className={`rtm-btn-3d w-full rounded-2xl border-2 px-3 py-3 text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                  matched
                    ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)] text-[var(--rtm-on-primary-soft)] cursor-default'
                    : wrong
                      ? 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)] text-[var(--rtm-on-coral-soft)]'
                      : active
                        ? 'bg-[var(--rtm-sky-soft)] border-[var(--rtm-sky)] text-[var(--rtm-ink)] cursor-pointer'
                        : 'bg-[var(--rtm-surface)] border-[var(--rtm-border)] text-[var(--rtm-ink)] cursor-pointer hover:bg-[var(--rtm-surface-variant)]'
                }`}
              >
                {matched && <Check className="h-4 w-4 shrink-0" />}
                <LtrMathBox>{left}</LtrMathBox>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightItems.map((right) => {
            const matched = matchedRights.has(right);
            const wrong = wrongPair?.right === right;
            return (
              <button
                key={right}
                type="button"
                disabled={matched || answered}
                onClick={() => handleRightClick(right)}
                className={`rtm-btn-3d w-full rounded-2xl border-2 px-3 py-3 text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                  matched
                    ? 'bg-[var(--rtm-primary-soft)] border-[var(--rtm-primary)] text-[var(--rtm-on-primary-soft)] cursor-default'
                    : wrong
                      ? 'bg-[var(--rtm-coral-soft)] border-[var(--rtm-coral)] text-[var(--rtm-on-coral-soft)]'
                      : selectedLeft
                        ? 'bg-[var(--rtm-surface)] border-[var(--rtm-sky)]/60 text-[var(--rtm-ink)] cursor-pointer hover:bg-[var(--rtm-sky-soft)]/50'
                        : 'bg-[var(--rtm-surface)] border-[var(--rtm-border)] text-[var(--rtm-ink)] cursor-pointer'
                }`}
              >
                {matched && <Check className="h-4 w-4 shrink-0" />}
                <LtrMathBox>{right}</LtrMathBox>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ArrangeStepsWidget({
  exercise,
  lang,
  answered,
  onChange,
  onTap,
}: {
  exercise: MathExercise;
  lang: AppLanguageCode;
  answered: boolean;
  onChange: (value: string) => void;
  onTap?: () => void;
}) {
  const canonicalSteps = useMemo(() => exercise.orderedSteps ?? [], [exercise.orderedSteps]);
  const initialOrder = useMemo(() => {
    const shuffled = stableShuffle(canonicalSteps, `${exercise.id}_steps`);
    if (shuffled.join('|') === canonicalSteps.join('|') && shuffled.length > 1) {
      return [...shuffled.slice(1), shuffled[0]];
    }
    return shuffled;
  }, [canonicalSteps, exercise.id]);

  const [order, setOrder] = useState<string[]>(initialOrder);

  useEffect(() => {
    setOrder(initialOrder);
    onChange(initialOrder.join('|'));
  }, [initialOrder]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (idx: number, delta: number) => {
    const nextIdx = idx + delta;
    if (answered || nextIdx < 0 || nextIdx >= order.length) return;
    onTap?.();
    const copy = [...order];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setOrder(copy);
    onChange(copy.join('|'));
  };

  const reset = () => {
    if (answered) return;
    onTap?.();
    setOrder(initialOrder);
    onChange(initialOrder.join('|'));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[var(--rtm-ink-secondary)]">
          {tr(
            lang,
            'رتّب الخطوات من الأولى إلى الأخيرة',
            'Ordonnez les étapes de la première à la dernière',
            'Arrange the steps from first to last'
          )}
        </span>
        {!answered && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{tr(lang, 'إعادة', 'Reset', 'Reset')}</span>
          </button>
        )}
      </div>

      {order.map((step, idx) => (
        <div
          key={step}
          className="flex items-center gap-2 rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-surface)] p-3"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--rtm-primary-soft)] text-xs font-extrabold text-[var(--rtm-on-primary-soft)]">
            {idx + 1}
          </span>
          <span className="flex-1 text-sm font-bold text-[var(--rtm-ink)]">
            {exerciseStepLabel(exercise.id, step, lang)}
          </span>
          {!answered && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] disabled:opacity-35 cursor-pointer hover:brightness-95"
                aria-label="Move up"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={idx === order.length - 1}
                onClick={() => move(idx, 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] disabled:opacity-35 cursor-pointer hover:brightness-95"
                aria-label="Move down"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
