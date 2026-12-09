let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!sharedCtx || sharedCtx.state === "closed") {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

type ToneOptions = {
  freq: number;
  startOffset: number;
  duration: number;
  gain: number;
  type?: OscillatorType;
  harmonicGain?: number;
};

function scheduleTone(
  ctx: AudioContext,
  baseTime: number,
  {
    freq,
    startOffset,
    duration,
    gain,
    type = "triangle",
    harmonicGain = 0.22,
  }: ToneOptions,
) {
  const start = baseTime + startOffset;
  const end = start + duration;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, start);
  master.gain.linearRampToValueAtTime(gain, start + 0.014);
  master.gain.exponentialRampToValueAtTime(0.0001, end);
  master.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  osc.connect(master);
  osc.start(start);
  osc.stop(end + 0.02);

  if (harmonicGain > 0) {
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(harmonicGain, start);
    overtoneGain.connect(master);

    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, start);
    overtone.connect(overtoneGain);
    overtone.start(start);
    overtone.stop(end + 0.02);
  }
}

/**
 * Plays a layered, musical success cue synchronized with the
 * base-score -> multiplier -> multiplied-total reveal.
 * Higher multipliers add brighter upper harmonics.
 */
export function playSuccessSound(mult: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + 0.01;

    // Beat 1: Crisp confirmation interval when the answer locks in (C5 -> E5)
    scheduleTone(ctx, now, {
      freq: 523.25,
      startOffset: 0,
      duration: 0.22,
      gain: 0.14,
      type: "triangle",
    });
    scheduleTone(ctx, now, {
      freq: 659.25,
      startOffset: 0.09,
      duration: 0.24,
      gain: 0.15,
      type: "triangle",
    });

    // Beat 2: Multiplier snap cue (G5) matching the × mult entrance (~300ms)
    scheduleTone(ctx, now, {
      freq: 783.99,
      startOffset: 0.3,
      duration: 0.28,
      gain: 0.16,
      type: "triangle",
    });

    // Beat 3: Resolution chime when the multiplied score lands (~620ms)
    scheduleTone(ctx, now, {
      freq: 1046.5,
      startOffset: 0.62,
      duration: 0.52,
      gain: 0.17,
      type: "sine",
      harmonicGain: 0.18,
    });

    // Extra harmonic sparkle for 2x+ and peak octave triad for 3x/4x
    if (mult >= 2) {
      scheduleTone(ctx, now, {
        freq: 1318.51,
        startOffset: 0.68,
        duration: 0.48,
        gain: 0.11,
        type: "sine",
        harmonicGain: 0.1,
      });
    }

    if (mult >= 3) {
      scheduleTone(ctx, now, {
        freq: 1567.98,
        startOffset: 0.74,
        duration: 0.54,
        gain: 0.09,
        type: "sine",
        harmonicGain: 0.08,
      });
    }

    if (mult >= 4) {
      scheduleTone(ctx, now, {
        freq: 2093.0,
        startOffset: 0.81,
        duration: 0.6,
        gain: 0.075,
        type: "sine",
        harmonicGain: 0,
      });
    }
  } catch {
    // Ignore audio errors on locked devices
  }
}

/**
 * Plays a gentle, non-harsh muted cue when the player's guess is incorrect.
 */
export function playWrongSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + 0.01;
    scheduleTone(ctx, now, {
      freq: 311.13,
      startOffset: 0,
      duration: 0.18,
      gain: 0.11,
      type: "sine",
      harmonicGain: 0,
    });
    scheduleTone(ctx, now, {
      freq: 246.94,
      startOffset: 0.13,
      duration: 0.28,
      gain: 0.11,
      type: "sine",
      harmonicGain: 0,
    });
  } catch {
    // Ignore audio errors
  }
}

/**
 * Plays a subtle downward marimba tap when stepping down the multiplier
 * via "Kurang Yakin".
 */
export function playMultStepSound(nextMult: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + 0.01;
    // Pitch maps subtly to remaining multiplier so each drop sounds distinct
    const pitchMap: Record<number, number> = {
      3: 440.0,
      2: 392.0,
      1.5: 349.23,
      1: 311.13,
    };
    const freq = pitchMap[nextMult] ?? 349.23;

    scheduleTone(ctx, now, {
      freq,
      startOffset: 0,
      duration: 0.14,
      gain: 0.09,
      type: "triangle",
      harmonicGain: 0.08,
    });
  } catch {
    // Ignore audio errors
  }
}
