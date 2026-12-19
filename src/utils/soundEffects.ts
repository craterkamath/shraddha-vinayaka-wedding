let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      sharedCtx = new Ctx();
    }
  }
  if (sharedCtx && sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/**
 * Synthesizes a warm, resonant bronze Chola temple bell chime using inharmonic partials.
 */
export function playTempleBell(pitchMultiplier = 1): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const baseFreq = 528 * pitchMultiplier;
  const partials = [
    { ratio: 1, gain: 0.22, decay: 2.6 },
    { ratio: 1.5, gain: 0.14, decay: 2.0 },
    { ratio: 2.02, gain: 0.12, decay: 1.6 },
    { ratio: 2.98, gain: 0.07, decay: 1.1 },
    { ratio: 4.15, gain: 0.04, decay: 0.7 },
  ];

  partials.forEach(({ ratio, gain, decay }) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * ratio, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gain, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  });
}

/**
 * Plays an auspicious Carnatic Raga Mohanam swara (Sa, Ri2, Ga3, Pa, Dha2) as each Kuthuvilakku wick is lit.
 */
export function playLampSparkle(wickIndex: number, allLit = false): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const mohanamFreqs = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
  const now = ctx.currentTime;
  const freq = mohanamFreqs[wickIndex % mohanamFreqs.length];

  const osc = ctx.createOscillator();
  const shimmer = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = 'triangle';
  shimmer.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  shimmer.frequency.setValueAtTime(freq * 2, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

  osc.connect(env);
  shimmer.connect(env);
  env.connect(ctx.destination);
  osc.start(now);
  shimmer.start(now);
  osc.stop(now + 1.3);
  shimmer.stop(now + 1.3);

  if (allLit) {
    [0, 2, 3, 5].forEach((idx, step) => {
      setTimeout(() => {
        playTempleBell(mohanamFreqs[idx] / 440);
      }, step * 110);
    });
  }
}

export function playPetalShimmer(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [587.33, 659.25, 739.99, 880, 987.77];
  notes.forEach((f, idx) => {
    const start = ctx.currentTime + idx * 0.055;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, start);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(0.08, start + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.6);
  });
}

let ambientTimer: number | null = null;

/**
 * Royalty-free procedural Carnatic Raga Mohanam gentle veena & tanpura loop
 * used automatically if the external MP3 file is unavailable on a public host.
 */
export function startCarnaticAmbientFallback(): void {
  stopCarnaticAmbientFallback();
  const ctx = getAudioContext();
  if (!ctx) return;

  // Mohanam phrase notes (D4, E4, F#4, A4, B4, D5, B4, A4, F#4, E4)
  const melody = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 493.88, 440.0, 369.99, 329.63];
  let step = 0;

  const playPluck = () => {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;
    const freq = melody[step % melody.length];

    // Soft tanpura drone on Sa & Pa every 4 beats
    if (step % 4 === 0) {
      [146.83, 220.0].forEach((droneFreq) => {
        const dOsc = c.createOscillator();
        const dGain = c.createGain();
        dOsc.type = 'sine';
        dOsc.frequency.setValueAtTime(droneFreq, now);
        dGain.gain.setValueAtTime(0.0001, now);
        dGain.gain.exponentialRampToValueAtTime(0.045, now + 0.4);
        dGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
        dOsc.connect(dGain);
        dGain.connect(c.destination);
        dOsc.start(now);
        dOsc.stop(now + 2.7);
      });
    }

    const osc = c.createOscillator();
    const overtone = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    overtone.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.15);
    overtone.stop(now + 1.15);
    step += 1;
  };

  playPluck();
  ambientTimer = window.setInterval(playPluck, 680);
}

export function stopCarnaticAmbientFallback(): void {
  if (ambientTimer !== null) {
    window.clearInterval(ambientTimer);
    ambientTimer = null;
  }
}

