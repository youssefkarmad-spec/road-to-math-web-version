import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Send, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { TutorMessage } from '../data/types';
import { tr } from '../data/localization';
import { streamTutorChat } from '../utils/tutorApi';
import { ChunkyButton, PikoMascotAvatar } from '../components/GameComponents';

function welcomeMessage(lang: 'ar' | 'fr' | 'en'): TutorMessage {
  return {
    id: 'welcome',
    fromUser: false,
    text: tr(
      lang,
      'مرحباً! أنا بيكو 🦉 معلّم الرياضيات الذكي. اسألني أي سؤال في الجمع، الطرح، الضرب، القسمة، الكسور أو النسبة المئوية وسأشرحه لك خطوة بخطوة!',
      "Salut ! Je suis PIKO 🦉 ton tuteur de maths IA. Pose-moi n'importe quelle question (fractions, décimaux, %, calculs) et je t'expliquerai pas à pas !",
      "Hi! I'm PIKO 🦉 your AI math tutor. Ask me anything about addition, decimals, fractions, percentages, or word problems and I'll walk you through it step by step!"
    ),
  };
}

export function AiTutorScreen() {
  const { profile, lang, goBack, playTap } = useApp();
  const [messages, setMessages] = useState<TutorMessage[]>(() => [welcomeMessage(lang)]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts = [
    tr(lang, 'كيف أجمع كسرين؟', 'Comment additionner 2 fractions ?', 'How do I add fractions?'),
    tr(lang, 'اشرح لي 15% من 200', 'Explique 15% de 200', 'Explain 15% of 200'),
    tr(lang, 'حيلة لضرب الأعداد في 9', 'Astuce pour multiplier par 9', 'Trick for multiplying by 9'),
    tr(lang, 'ما هي أولوية العمليات؟', 'Quelle est la priorité des opérations ?', 'What is order of operations?'),
  ];

  const send = async (textOverride?: string) => {
    const prompt = (textOverride ?? input).trim();
    if (!prompt || loading) return;
    playTap();
    setInput('');
    const userMsg: TutorMessage = { id: `u_${Date.now()}`, fromUser: true, text: prompt };
    const botId = `b_${Date.now() + 1}`;
    const placeholder: TutorMessage = { id: botId, fromUser: false, text: '' };
    const historySnapshot = [...messages, userMsg];
    setMessages([...historySnapshot, placeholder]);
    setLoading(true);

    try {
      await streamTutorChat(historySnapshot, prompt, lang, (partial) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === botId ? { ...m, text: partial, isError: false } : m))
        );
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach PIKO AI Tutor right now.';
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, text: msg, isError: true } : m))
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-[var(--rtm-bg)]">
      <header className="shrink-0 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goBack}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <PikoMascotAvatar mood={loading ? 'THINKING' : 'HAPPY'} hat={profile?.equippedHat} size={36} />
            <div>
              <h1 className="font-display text-sm sm:text-base font-extrabold text-[var(--rtm-ink)] leading-tight">
                {tr(lang, 'بيكو — معلّم الرياضيات', 'PIKO — Tuteur Math IA', 'PIKO — AI Math Tutor')}
              </h1>
              <p className="text-[11px] font-bold text-[var(--rtm-primary)]">
                {loading
                  ? tr(lang, 'يفكر...', 'Réfléchit...', 'Thinking...')
                  : tr(lang, 'متصل للمساعدة', 'Prêt à aider', 'Ready to help')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playTap();
              setMessages([welcomeMessage(lang)]);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] cursor-pointer hover:text-[var(--rtm-coral)]"
            title={tr(lang, 'مسح المحادثة', 'Effacer', 'Clear chat')}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-3 sm:px-5 py-4">
        <div className="mx-auto max-w-2xl space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-end gap-2 ${m.fromUser ? 'justify-end' : 'justify-start'}`}
            >
              {!m.fromUser && (
                <PikoMascotAvatar mood={m.isError ? 'SURPRISED' : 'HAPPY'} size={30} />
              )}
              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm font-semibold leading-relaxed whitespace-pre-wrap shadow-xs ${
                  m.fromUser
                    ? 'bg-[var(--rtm-primary)] text-[var(--rtm-on-primary)]'
                    : m.isError
                      ? 'bg-[var(--rtm-coral-soft)] border border-[var(--rtm-coral)]/40 text-[var(--rtm-on-coral-soft)]'
                      : 'bg-[var(--rtm-surface)] border border-[var(--rtm-border)] text-[var(--rtm-ink)]'
                }`}
              >
                {m.text || (
                  <span className="inline-flex gap-1 py-1">
                    <span className="h-2 w-2 rounded-full bg-[var(--rtm-ink-secondary)] animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-[var(--rtm-ink-secondary)] animate-bounce [animation-delay:120ms]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--rtm-ink-secondary)] animate-bounce [animation-delay:240ms]" />
                  </span>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Quick Prompts & Composer */}
      <div className="shrink-0 border-t border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-3 sm:px-5 py-3">
        <div className="mx-auto max-w-2xl space-y-2.5">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                disabled={loading}
                onClick={() => send(p)}
                className="shrink-0 rounded-full border border-[var(--rtm-border)] bg-[var(--rtm-surface-variant)] px-3 py-1.5 text-xs font-bold text-[var(--rtm-ink)] hover:border-[var(--rtm-primary)] cursor-pointer transition disabled:opacity-50"
              >
                {p}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={tr(
                lang,
                'اكتب سؤال الرياضيات هنا...',
                'Pose ta question de maths ici...',
                'Ask a math question...'
              )}
              className="flex-1 rounded-2xl border-2 border-[var(--rtm-border)] bg-[var(--rtm-bg)] px-4 py-2.5 text-sm font-bold text-[var(--rtm-ink)] outline-none focus:border-[var(--rtm-primary)]"
            />
            <ChunkyButton
              type="submit"
              variant="primary"
              size="md"
              disabled={!input.trim() || loading}
              className="px-4"
            >
              <Send className="h-4 w-4 rtl:rotate-180" />
            </ChunkyButton>
          </form>
        </div>
      </div>
    </div>
  );
}
