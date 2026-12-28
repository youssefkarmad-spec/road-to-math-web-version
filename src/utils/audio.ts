type SfxName = 'tap' | 'correct' | 'wrong' | 'combo' | 'coin' | 'victory' | 'defeat';

const cache = new Map<SfxName, HTMLAudioElement>();

function getAudio(name: SfxName): HTMLAudioElement {
  let el = cache.get(name);
  if (!el) {
    el = new Audio(`/assets/sfx/sfx_${name}.wav`);
    el.preload = 'auto';
    cache.set(name, el);
  }
  return el;
}

export function playSfx(name: SfxName, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const audio = getAudio(name);
    audio.currentTime = 0;
    audio.volume = name === 'tap' ? 0.35 : 0.55;
    void audio.play().catch(() => {
      // Autoplay policies may block sound before user gesture
    });
  } catch {
    // Ignore audio errors
  }
}

export function triggerHaptic(pattern: number | number[], enabled: boolean): void {
  if (!enabled || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore
  }
}

export const feedback = {
  tap: (sound: boolean, haptics: boolean) => {
    playSfx('tap', sound);
    triggerHaptic(12, haptics);
  },
  correct: (sound: boolean, haptics: boolean) => {
    playSfx('correct', sound);
    triggerHaptic([18, 30, 18], haptics);
  },
  wrong: (sound: boolean, haptics: boolean) => {
    playSfx('wrong', sound);
    triggerHaptic([60, 40, 60], haptics);
  },
  combo: (sound: boolean, haptics: boolean) => {
    playSfx('combo', sound);
    triggerHaptic([15, 20, 25], haptics);
  },
  coin: (sound: boolean, haptics: boolean) => {
    playSfx('coin', sound);
    triggerHaptic(20, haptics);
  },
  victory: (sound: boolean, haptics: boolean) => {
    playSfx('victory', sound);
    triggerHaptic([25, 35, 25, 35, 45], haptics);
  },
  defeat: (sound: boolean, haptics: boolean) => {
    playSfx('defeat', sound);
    triggerHaptic([80, 50, 80], haptics);
  },
};
