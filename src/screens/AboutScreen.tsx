import React from 'react';
import { ArrowLeft, Copy, ExternalLink, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tr } from '../data/localization';
import { PikoMascotAvatar } from '../components/GameComponents';

const CONTACT_LINKS = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@elreec',
    href: 'https://t.me/elreec',
    color: '#0088CC',
    bg: '#E3F4FD',
    emoji: '✈️',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+212 760 882 426',
    href: 'https://wa.me/212760882426',
    color: '#1E9E52',
    bg: '#E4F8EC',
    emoji: '💬',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@KARMAD_YOUSSEF',
    href: 'https://www.instagram.com/karmad_youssef/',
    color: '#D62976',
    bg: '#FDE8F1',
    emoji: '📸',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@youssefkarmad-spec',
    href: 'https://github.com/youssefkarmad-spec',
    color: '#24292F',
    bg: '#ECEFF1',
    emoji: '💻',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'youssefkarmad@gmail.com',
    href: 'mailto:youssefkarmad@gmail.com',
    color: '#D93025',
    bg: '#FDECEA',
    emoji: '✉️',
  },
];

export function AboutScreen() {
  const { lang, strings, goBack, showToast, playTap } = useApp();

  const copy = async (text: string) => {
    playTap();
    try {
      await navigator.clipboard.writeText(text);
      showToast(tr(lang, 'تم النسخ!', 'Copié !', 'Copied!'), 'success');
    } catch {
      showToast(text, 'info');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--rtm-bg)] flex flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--rtm-border)] bg-[var(--rtm-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5">
          <button
            type="button"
            onClick={goBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink)] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
          <h1 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
            {strings.btnAboutContact}
          </h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl space-y-5 px-4 py-5 pb-12">
        <div className="rtm-hero-gradient rounded-3xl p-6 text-white text-center shadow-lg">
          <div className="flex justify-center">
            <PikoMascotAvatar mood="HAPPY" size={86} />
          </div>
          <h2 className="mt-3 font-display text-2xl font-extrabold">{strings.appTitle}</h2>
          <p className="mt-1 text-xs font-bold text-white/85">{strings.badgeMaroc}</p>
          <p className="mt-3 text-sm font-semibold text-white/90">
            {tr(
              lang,
              'تطبيق تعليمي ممتع لتعلم الرياضيات من الصفر حتى الإتقان بالعربية والفرنسية والإنجليزية.',
              'Une application ludique pour apprendre les mathématiques de zéro en arabe, français et anglais.',
              'A gamified math learning app built to help learners master math step by step in Arabic, French, and English.'
            )}
          </p>
        </div>

        <section className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-[var(--rtm-ink)]">
            {tr(lang, 'التواصل مع المطور', 'Contacter le développeur', 'Developer Contact')}
          </h3>

          <div className="space-y-2.5">
            {CONTACT_LINKS.map((link) => (
              <div key={link.id} className="rtm-card p-3.5 flex items-center justify-between gap-3">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
                    style={{ backgroundColor: link.bg, color: link.color }}
                  >
                    {link.id === 'email' ? <Mail className="h-5 w-5" /> : link.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[var(--rtm-ink)] group-hover:text-[var(--rtm-primary)] transition">
                      {link.label}
                    </div>
                    <div dir="ltr" className="text-xs font-semibold text-[var(--rtm-ink-secondary)] truncate text-start">
                      {link.handle}
                    </div>
                  </div>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copy(link.handle)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] cursor-pointer hover:text-[var(--rtm-primary)]"
                    aria-label={`Copy ${link.label}`}
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--rtm-surface-variant)] text-[var(--rtm-ink-secondary)] hover:text-[var(--rtm-primary)]"
                    aria-label={`Open ${link.label}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
