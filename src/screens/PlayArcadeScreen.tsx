import React from 'react';
import {
  Bot,
  ChevronRight,
  ShoppingBag,
  Swords,
  Timer,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOSSES, parseCsvSet } from '../data/gameCatalog';
import { bossName, bossRealm } from '../data/localizedContent';
import { tr } from '../data/localization';
import { ChunkyButton, DailyMissionsCard, PikoMascotAvatar } from '../components/GameComponents';

export function PlayArcadeScreen() {
  const { profile, lang, navigate, claimMission, playTap } = useApp();
  if (!profile) return null;

  const defeated = parseCsvSet(profile.bossesDefeatedCsv);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-3 sm:px-5 py-4 pb-28 md:pb-12">
      {/* Hero Banner */}
      <div className="rtm-hero-gradient rounded-3xl p-5 text-white shadow-lg flex items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-extrabold">
            🎮 {tr(lang, 'ساحة التحديات', 'Arcade Math', 'Math Arcade')}
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold">
            {tr(lang, 'العب، تحدَّ وتقدّم!', 'Joue, défie et progresse !', 'Play, Challenge & Level Up!')}
          </h1>
          <p className="mt-1 text-xs font-semibold text-white/85">
            {tr(
              lang,
              'اربح نقاط XP وعملات إضافية من التحديات السريعة ومعارك الزعماء.',
              'Gagne des XP et des pièces bonus dans les défis rapides et contre les boss.',
              'Earn bonus XP and coins from speed runs, bosses, and daily quests.'
            )}
          </p>
        </div>
        <PikoMascotAvatar mood="EXCITED" hat={profile.equippedHat} size={68} />
      </div>

      {/* Speed Run Featured Card */}
      <div className="rtm-card p-5 border-2 border-[var(--rtm-yellow)]/50">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-yellow)] text-[#3b2800]">
              <Timer className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
                {tr(lang, 'تحدي السرعة (60 ثانية)', 'Chrono 60 Secondes', 'Speed Run (60s)')}
              </h2>
              <p className="text-xs text-[var(--rtm-ink-secondary)] mt-0.5">
                {tr(
                  lang,
                  `أفضل نتيجة: ${profile.speedRunBestScore}  •  أفضل سلسلة: ${profile.speedRunBestStreak}`,
                  `Record : ${profile.speedRunBestScore}  •  Meilleure série : ${profile.speedRunBestStreak}`,
                  `Best Score: ${profile.speedRunBestScore}  •  Best Combo: ${profile.speedRunBestStreak}`
                )}
              </p>
            </div>
          </div>
          <ChunkyButton
            variant="yellow"
            size="sm"
            onClick={() => {
              playTap();
              navigate({ name: 'SPEED_RUN' });
            }}
          >
            {tr(lang, 'ابدأ', 'Jouer', 'Start')}
          </ChunkyButton>
        </div>
      </div>

      {/* Boss Battles */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-extrabold text-[var(--rtm-ink)] flex items-center gap-2">
          <Swords className="h-5 w-5 text-[var(--rtm-coral)]" />
          <span>{tr(lang, 'معارك الزعماء', 'Combats de Boss', 'Boss Battles')}</span>
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {BOSSES.map((boss) => {
            const isDefeated = defeated.has(`world_${boss.worldNumber}`);
            return (
              <button
                key={boss.worldNumber}
                type="button"
                onClick={() => {
                  playTap();
                  navigate({ name: 'BOSS', worldNumber: boss.worldNumber });
                }}
                className="rtm-card rtm-btn-3d flex w-full items-center justify-between gap-3 p-4 text-start cursor-pointer hover:border-[var(--rtm-coral)]/50 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                      isDefeated ? 'bg-[var(--rtm-primary-soft)]' : 'bg-[var(--rtm-coral-soft)]'
                    }`}
                  >
                    {boss.worldNumber === 1 ? '🐉' : boss.worldNumber === 2 ? '🐙' : '👑'}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm sm:text-base text-[var(--rtm-ink)] truncate">
                        {bossName(boss, lang)}
                      </span>
                      {isDefeated && (
                        <span className="rounded-full bg-[var(--rtm-primary-soft)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--rtm-primary)] shrink-0">
                          {tr(lang, 'مهزوم', 'Vaincu', 'Defeated')}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[var(--rtm-ink-secondary)]">
                      {bossRealm(boss, lang)} • +{boss.rewardXp} XP • +{boss.rewardCoins} 🪙
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-[var(--rtm-ink-secondary)] shrink-0 rtl:rotate-180" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Hub shortcuts: AI Tutor, Math Shop, Weekly Leaderboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => {
            playTap();
            navigate({ name: 'AI_TUTOR' });
          }}
          className="rtm-card rtm-btn-3d p-4 text-start cursor-pointer hover:border-[var(--rtm-sky)]/60 transition flex sm:flex-col items-center sm:items-start gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-sky-soft)] text-[var(--rtm-sky)]">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[var(--rtm-ink)]">
              {tr(lang, 'المعلّم الذكي بيكو', 'Tuteur IA PIKO', 'PIKO AI Tutor')}
            </div>
            <div className="text-[11px] text-[var(--rtm-ink-secondary)]">
              {tr(lang, 'اسأل أي سؤال رياضيات', 'Pose tes questions', 'Ask any math question')}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playTap();
            navigate({ name: 'SHOP' });
          }}
          className="rtm-card rtm-btn-3d p-4 text-start cursor-pointer hover:border-[var(--rtm-yellow)]/60 transition flex sm:flex-col items-center sm:items-start gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-yellow-soft)] text-[var(--rtm-on-yellow-soft)]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[var(--rtm-ink)]">
              {tr(lang, 'متجر الرياضيات', 'Boutique Math', 'Math Shop')}
            </div>
            <div className="text-[11px] text-[var(--rtm-ink-secondary)]">
              {tr(lang, 'قبعات، ثيمات وقلوب', 'Chapeaux, thèmes et vies', 'Hats, themes & hearts')}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playTap();
            navigate({ name: 'LEADERBOARD' });
          }}
          className="rtm-card rtm-btn-3d p-4 text-start cursor-pointer hover:border-[var(--rtm-primary)]/60 transition flex sm:flex-col items-center sm:items-start gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--rtm-primary-soft)] text-[var(--rtm-primary)]">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[var(--rtm-ink)]">
              {tr(lang, 'دوري الأبطال', 'Classement', 'Leaderboard')}
            </div>
            <div className="text-[11px] text-[var(--rtm-ink-secondary)]">
              {tr(lang, 'ترتيب 20 متنافساً', 'Top 20 cette semaine', 'Compete with 20 learners')}
            </div>
          </div>
        </button>
      </div>

      <DailyMissionsCard profile={profile} lang={lang} onClaim={claimMission} />
    </div>
  );
}
