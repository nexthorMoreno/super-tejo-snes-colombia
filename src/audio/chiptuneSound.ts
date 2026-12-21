/**
 * 16-bit Retro SNES Web Audio Synthesizer
 * Generates authentic retro sound effects and Colombian chiptune rhythm
 * without external audio dependencies.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  public isMusicPlaying: boolean = false;
  private musicInterval: number | null = null;
  private currentStep: number = 0;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Metal Tejo Flying Whoosh
  public playTejoFly() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.4);
      osc.frequency.exponentialRampToValueAtTime(330, ctx.currentTime + 0.8);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.85);
    } catch {
      // Audio fallback
    }
  }

  // Heavy Clay Thud (Impact on Caja de Greda)
  public playClayThud() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);

      // Add a small noise burst for clay splatter
      this.playNoiseBurst(0.12, 0.2, 300);
    } catch {}
  }

  // Metallic Bocín Clink (Tejo hits the steel ring)
  public playBocinClink() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'square';
      osc2.type = 'sine';

      osc1.frequency.setValueAtTime(1320, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(1280, ctx.currentTime + 0.4);

      osc2.frequency.setValueAtTime(2640, ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(2560, ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.45);
      osc2.stop(ctx.currentTime + 0.45);
    } catch {}
  }

  // Explosive Gunpowder Mecha Blast (BOOM + screen shake)
  public playMechaExplosion() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();

      // 1. Deep Sub-Bass Thump
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(180, ctx.currentTime);
      bassOsc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.6);

      bassGain.gain.setValueAtTime(0.8, ctx.currentTime);
      bassGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);

      bassOsc.connect(bassGain);
      bassGain.connect(ctx.destination);
      bassOsc.start();
      bassOsc.stop(ctx.currentTime + 0.65);

      // 2. White Noise Gunpowder Blast
      const bufferSize = ctx.sampleRate * 0.7;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.7);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.7, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      noise.start();
      noise.stop(ctx.currentTime + 0.7);
    } catch {}
  }

  // Triumphant Fanfare for Moñona (9 points!)
  public playMononaFanfare() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]; // C5, E5, G5, C6, E6, G6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0.25, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.26);
      });
    } catch {}
  }

  // Menu Select Beep
  public playMenuBeep() {
    if (this.isMuted) return;
    try {
      const ctx = this.initCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {}
  }

  // Crowd cheer noise
  public playCheer() {
    if (this.isMuted) return;
    try {
      this.playNoiseBurst(0.8, 0.25, 1800);
    } catch {}
  }

  private playNoiseBurst(duration: number, volume: number, cutoff: number) {
    if (!this.ctx) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    whiteNoise.start();
    whiteNoise.stop(this.ctx.currentTime + duration);
  }

  // 16-bit SNES Colombian Cumbia Chiptune BGM Loop
  public toggleMusic(forceState?: boolean): boolean {
    const nextState = forceState !== undefined ? forceState : !this.isMusicPlaying;
    if (!nextState) {
      if (this.musicInterval) {
        clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
      this.isMusicPlaying = false;
      return false;
    }

    try {
      const ctx = this.initCtx();
      this.isMusicPlaying = true;

      // Cumbia Bambuco 16-step retro pattern (C - G - Am - F)
      const bassPattern = [
        130.81, 0, 130.81, 196.00, // C3, _, C3, G3
        196.00, 0, 196.00, 146.83, // G3, _, G3, D3
        110.00, 0, 110.00, 164.81, // A2, _, A2, E3
        174.61, 0, 174.61, 130.81  // F3, _, F3, C3
      ];

      const melodyPattern = [
        523.25, 659.25, 783.99, 659.25,
        392.00, 523.25, 659.25, 523.25,
        440.00, 523.25, 659.25, 523.25,
        349.23, 440.00, 523.25, 392.00
      ];

      this.currentStep = 0;
      const stepTimeMs = 155; // ~193 BPM 16th notes / 96 BPM 8th cumbia swing

      this.musicInterval = window.setInterval(() => {
        if (this.isMuted || !this.isMusicPlaying) return;
        const now = ctx.currentTime;
        const step = this.currentStep % 16;

        // 1. Bassline (triangle wave)
        const bassNote = bassPattern[step];
        if (bassNote > 0) {
          const bassOsc = ctx.createOscillator();
          const bassGain = ctx.createGain();
          bassOsc.type = 'triangle';
          bassOsc.frequency.setValueAtTime(bassNote, now);
          bassGain.gain.setValueAtTime(0.14, now);
          bassGain.gain.exponentialRampToValueAtTime(0.005, now + 0.14);
          bassOsc.connect(bassGain);
          bassGain.connect(ctx.destination);
          bassOsc.start(now);
          bassOsc.stop(now + 0.15);
        }

        // 2. Melody Lead (pulse / square with high-pass)
        if (step % 2 === 0) {
          const melNote = melodyPattern[step];
          const melOsc = ctx.createOscillator();
          const melGain = ctx.createGain();
          melOsc.type = 'square';
          melOsc.frequency.setValueAtTime(melNote, now);
          melGain.gain.setValueAtTime(0.06, now);
          melGain.gain.exponentialRampToValueAtTime(0.002, now + 0.18);
          melOsc.connect(melGain);
          melGain.connect(ctx.destination);
          melOsc.start(now);
          melOsc.stop(now + 0.19);
        }

        // 3. Guache / Güiro scraper noise (rhythmic cumbia scratch)
        if (step % 2 === 1) {
          this.playNoiseBurst(0.04, 0.03, 4000);
        }

        this.currentStep++;
      }, stepTimeMs);

      return true;
    } catch {
      return false;
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
  }
}

export const soundEngine = new SoundEngine();
