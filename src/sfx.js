// Lightweight Web Audio Retro RPG Sound Engine for Lutik 64px Vertical Slice

class SliceSfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  beep(freq, dur, type = 'triangle', gainVal = 0.06, slideTo = null, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainVal, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  noise(dur, filterFreq = 1200, gainVal = 0.05, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = filterFreq;
    const g = ctx.createGain();
    const t0 = ctx.currentTime + delay;
    g.gain.setValueAtTime(gainVal, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(ctx.destination);
    src.start(t0);
  }

  playSlash()   { this.noise(0.09, 2200, 0.06); this.beep(310, 0.08, 'sawtooth', 0.04, 140); }
  playBow()     { this.beep(520, 0.09, 'triangle', 0.05, 190); this.noise(0.05, 3200, 0.03); }
  playCast()    { this.beep(480, 0.14, 'sine', 0.055, 880); this.beep(720, 0.12, 'triangle', 0.035, 1040, 0.04); }
  playHit(crit) { this.noise(0.07, crit ? 900 : 1400, crit ? 0.08 : 0.055); this.beep(crit ? 210 : 155, 0.09, 'square', crit ? 0.06 : 0.04, 72); }
  playMine()    { this.beep(1180, 0.06, 'square', 0.04, 860); this.noise(0.05, 3400, 0.04); }
  playChop()    { this.noise(0.08, 700, 0.07); this.beep(160, 0.07, 'triangle', 0.05, 85); }
  playSplash()  { this.noise(0.16, 1500, 0.06); this.beep(420, 0.09, 'sine', 0.03, 240); }
  playForage()  { this.noise(0.07, 2600, 0.035); this.beep(640, 0.06, 'sine', 0.03, 780); }
  playCook()    { this.noise(0.18, 2200, 0.05); this.beep(523, 0.09, 'triangle', 0.05, undefined, 0.08); this.beep(659, 0.12, 'triangle', 0.055, undefined, 0.17); }
  playCoin()    { this.beep(988, 0.06, 'triangle', 0.055); this.beep(1318, 0.12, 'triangle', 0.055, undefined, 0.06); }
  playHeal()    { this.beep(523, 0.1, 'sine', 0.05); this.beep(659, 0.1, 'sine', 0.05, undefined, 0.08); this.beep(784, 0.16, 'sine', 0.055, undefined, 0.16); }
  playLevelUp() { [523, 659, 784, 1046].forEach((f, i) => this.beep(f, i === 3 ? 0.28 : 0.11, 'triangle', 0.065, undefined, i * 0.09)); }
  playDash()    { this.noise(0.11, 1800, 0.05); this.beep(260, 0.09, 'sine', 0.03, 520); }
}

export const sfx = new SliceSfx();
