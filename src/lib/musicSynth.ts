// Synthesizes a gentle, romantic dreamy music-box & warm piano melody using Web Audio API.
// Zero external audio network requests — guaranteed to play smoothly offline and on Vercel.

export type MusicTrackId = "musicbox" | "lullaby";

interface NoteEvent {
  freq: number;
  duration: number;
  delay: number;
  velocity?: number;
}

// Gentle F-major / D-minor dreamy waltz arpeggios & melody
const TRACKS: Record<MusicTrackId, { name: string; bpm: number; notes: number[] }> = {
  musicbox: {
    name: "Blush Waltz (Paattu Petti)",
    bpm: 78,
    // C5, E5, G5, B5, A5, G5, E5, D5 ...
    notes: [
      523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33,
      523.25, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, 659.25,
      440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25,
      493.88, 587.33, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33,
    ],
  },
  lullaby: {
    name: "Pookkal Isai (Soft Chimes)",
    bpm: 66,
    notes: [
      440.0, 554.37, 659.25, 880.0, 830.61, 659.25, 554.37, 493.88,
      392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 440.0,
      349.23, 440.0, 523.25, 698.46, 659.25, 523.25, 440.0, 392.0,
      392.0, 493.88, 659.25, 783.99, 739.99, 659.25, 587.33, 493.88,
    ],
  },
};

class DreamyMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private playing = false;
  private volume = 0.35;
  private track: MusicTrackId = "musicbox";
  private customAudio: HTMLAudioElement | null = null;
  private customUrl: string | null = null;

  private ensureContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  private playBellNote(ev: NoteEvent) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + ev.delay;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = this.track === "musicbox" ? "sine" : "triangle";
    osc.frequency.setValueAtTime(ev.freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(ev.freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.12, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);

    const peak = (ev.velocity ?? 0.24) * (this.track === "musicbox" ? 1 : 0.85);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + ev.duration);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + ev.duration + 0.05);
    harmonic.stop(now + ev.duration + 0.05);
  }

  private scheduleTick = () => {
    if (!this.playing) return;
    const config = TRACKS[this.track];
    const freq = config.notes[this.step % config.notes.length];
    const beatSec = 60 / config.bpm;

    // Melody bell note
    this.playBellNote({
      freq,
      duration: beatSec * 2.1,
      delay: 0,
      velocity: 0.22,
    });

    // Warm root pad note every 4 steps
    if (this.step % 4 === 0) {
      this.playBellNote({
        freq: freq / 2,
        duration: beatSec * 3.8,
        delay: 0.01,
        velocity: 0.14,
      });
    }

    this.step += 1;
    this.timerId = window.setTimeout(this.scheduleTick, beatSec * 650);
  };

  public start() {
    if (this.customAudio && this.customUrl) {
      this.customAudio.volume = this.volume;
      this.customAudio.play().catch(() => {});
      this.playing = true;
      return;
    }
    this.ensureContext();
    if (this.playing) return;
    this.playing = true;
    this.scheduleTick();
  }

  public pause() {
    this.playing = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.pause();
      return false;
    }
    this.start();
    return true;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
  }

  public setTrack(trackId: MusicTrackId) {
    this.clearCustomAudio();
    this.track = trackId;
    this.step = 0;
  }

  public setCustomAudio(url: string) {
    this.pause();
    if (this.customUrl && this.customUrl.startsWith("blob:")) {
      URL.revokeObjectURL(this.customUrl);
    }
    this.customUrl = url;
    this.customAudio = new Audio(url);
    this.customAudio.loop = true;
    this.customAudio.volume = this.volume;
    this.start();
  }

  public clearCustomAudio() {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.customUrl && this.customUrl.startsWith("blob:")) {
      URL.revokeObjectURL(this.customUrl);
    }
    this.customUrl = null;
  }

  public getTrackName(): string {
    if (this.customAudio) return "Unnoda Paattu ♪";
    return TRACKS[this.track].name;
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const musicEngine = new DreamyMusicEngine();
