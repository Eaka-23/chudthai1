// Lightweight Web Audio API Thai pentatonic chimes (C, D, E, G, A)
class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration = 0.14,
    type: OscillatorType = 'triangle',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSelect() {
    this.playTone(587.33, 0.12, 'triangle', 0.07); // D5
    this.playTone(783.99, 0.14, 'sine', 0.05, 0.04); // G5
  }

  playColor() {
    this.playTone(659.25, 0.11, 'sine', 0.06); // E5
    this.playTone(880.0, 0.15, 'triangle', 0.05, 0.035); // A5
  }

  playSubmit() {
    // Thai ranat-like ascending pentatonic flourish
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.18, 'triangle', 0.07, i * 0.065);
    });
  }

  playWinFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.28, 'triangle', 0.09, i * 0.09);
    });
  }

  playFinish() {
    this.playTone(523.25, 0.18, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.22, 'triangle', 0.07, 0.09);
  }
}

export const soundFX = new SoundEngine();
