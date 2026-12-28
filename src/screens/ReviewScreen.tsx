import React, { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isExerciseAnswerCorrect, type ReviewItem } from '../data/types';
import { reviewExplanation, reviewOptionOrValue, reviewPrompt } from '../data/localizedQuestions';
import { termLabel } from '../data/localizedContent';
import { tr } from '../data/localization';
import { streamTutorExplain } from '../utils/tutorApi';
import { ChunkyButton, LtrMathBox, PikoMascotAvatar } from '../components/GameComponents';

export function ReviewScreen() {
  const { state, lang, strings, resolveReview, playTap, playWrong, showToast } = useApp();
  const [tab, setTab] = useState<'pending' | 'resolved'>('pending');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [aiTexts, setAiTexts] = useState<Record<string, string>>({});
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);

  const pending = state.reviews.filter((r) => !r.resolved);
  const resolved = state.reviews.filter((r) => r.resolved);
  const list = tab === 'pending' ? pending : resolved;

  const handleVerify = (item: ReviewItem) => {
    const val = (inputs[item.id] ?? '').trim();
    if (!val) return;
    if (isExerciseAnswerCorrect({ correctAnswer: item.correctAnswer }, val)) {
      resolveReview(item.id);
      setInputs((prev) => ({ ...prev, [item.id]: '' }));
    } else {
      playWrong();
      showToast(strings.reviewTryAgainHint(reviewOptionOrValue(item, item.correctAnswer, lang)), 'error');
    }
  };

  const handleAskPiko = async (item: ReviewItem) => {
    if (aiLoadingId) return;
    playTap();
    setAiLoadingId(item.id);
    setAiTexts((prev) => ({ ...prev, [item.id]: '' }));
    try {
      await streamTutorExplain(
        {
          questionPrompt: reviewPrompt(item, lang),
          expression: item.expression,
          userAnswer: reviewOptionOrValue(item, item.userAnswer, lang),
          correctAnswer: reviewOptionOrValue(item, item.correctAnswer, lang),
          termFr: termLabel(item.termFr, lang),
          language: lang,
        },
        (partial) => setAiTexts((prev) => ({ ...prev, [item.id]: partial }))
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach PIKO AI right now.';
      setAiTexts((prev) => ({ ...prev, [item.id]: msg }));
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 pb-28 md:pb-12">
      <div className="flex items-center gap-3">
        <PikoMascotAvatar mood={pending.length === 0 ? 'CELEBRATING' : 'THINKING'} size={56} />
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--rtm-ink)]">
            {strings.reviewTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--rtm-ink-secondary)]">
            {strings.reviewSubtitle}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[var(--rtm-surface-variant)] p-1.5">
        <button
          type="button"
          onClick={() => {
            playTap();
            setTab('pending');
          }}
          className={`rounded-xl py-2.5 text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            tab === 'pending'
              ? 'bg-[var(--rtm-surface)] text-[var(--rtm-ink)] shadow-sm'
              : 'text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-ink)]'
          }`}
        >
          {strings.reviewPendingTab(pending.length)}
        </button>
        <button
          type="button"
          onClick={() => {
            playTap();
            setTab('resolved');
          }}
          className={`rounded-xl py-2.5 text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            tab === 'resolved'
              ? 'bg-[var(--rtm-surface)] text-[var(--rtm-ink)] shadow-sm'
              : 'text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-ink)]'
          }`}
        >
          {strings.reviewResolvedTab(resolved.length)}
        </button>
      </div>

      {list.length === 0 ? (
        <div className="rtm-card p-8 text-center">
          <div className="flex justify-center mb-3">
            <PikoMascotAvatar mood="HAPPY" size={76} />
          </div>
          <h3 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
            {tab === 'pending' ? strings.reviewEmptyPendingTitle : strings.reviewEmptyResolvedTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[var(--rtm-ink-secondary)]">
            {tab === 'pending' ? strings.reviewEmptyPendingBody : strings.reviewEmptyResolvedBody}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((item) => (
            <div key={item.id} className="rtm-card p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-surface-variant)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--rtm-ink-secondary)]">
                  {strings.levelWord} {item.levelNumber} • {termLabel(item.termFr, lang)}
                </span>
                {item.resolved ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--rtm-primary-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--rtm-primary)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{strings.resolvedBadge}</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-[var(--rtm-coral-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--rtm-on-coral-soft)]">
                    {strings.missedCountLabel(item.mistakeCount)}
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base font-extrabold text-[var(--rtm-ink)]">
                {reviewPrompt(item, lang)}
              </p>

              {item.expression && (
                <div className="rounded-xl bg-[var(--rtm-surface-variant)] px-3 py-2.5 text-center">
                  <LtrMathBox className="text-lg font-extrabold text-[var(--rtm-ink)]">
                    {item.expression}
                  </LtrMathBox>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-[var(--rtm-coral)]">
                  {strings.previousAnswerLabel}:{' '}
                  <LtrMathBox>{reviewOptionOrValue(item, item.userAnswer, lang) || '-'}</LtrMathBox>
                </span>
                {item.resolved && (
                  <span className="text-[var(--rtm-primary)]">
                    {strings.wrongAnswerPrefix}:{' '}
                    <LtrMathBox>{reviewOptionOrValue(item, item.correctAnswer, lang)}</LtrMathBox>
                  </span>
                )}
              </div>

              <p className="rounded-xl bg-[var(--rtm-primary-soft)]/50 px-3 py-2 text-xs font-semibold text-[var(--rtm-ink)]">
                {reviewExplanation(item, lang)}
              </p>

              {!item.resolved && (
                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    dir="ltr"
                    value={inputs[item.id] ?? ''}
                    onChange={(e) => setInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    placeholder={strings.reviewInputLabel}
                    className="w-full rounded-xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] px-3 py-2.5 text-center font-display text-lg font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)]"
                  />
                  <div className="flex flex-wrap gap-2">
                    <ChunkyButton
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      disabled={!(inputs[item.id] ?? '').trim()}
                      onClick={() => handleVerify(item)}
                    >
                      {strings.reviewVerifyBtn}
                    </ChunkyButton>
                    <ChunkyButton
                      variant="surface"
                      size="sm"
                      disabled={aiLoadingId === item.id}
                      onClick={() => handleAskPiko(item)}
                    >
                      <Sparkles className="h-4 w-4 text-[var(--rtm-sky)]" />
                      <span>
                        {aiLoadingId === item.id
                          ? tr(lang, 'جاري الشرح...', 'En cours...', 'Thinking...')
                          : strings.askPikoReviewBtn}
                      </span>
                    </ChunkyButton>
                  </div>
                </div>
              )}

              {aiTexts[item.id] && (
                <div className="rounded-xl border border-[var(--rtm-sky)]/40 bg-[var(--rtm-sky-soft)]/50 p-3 text-xs sm:text-sm font-semibold text-[var(--rtm-ink)] whitespace-pre-wrap">
                  {aiTexts[item.id]}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
