/**
 * Furby Boom ComAir Ultrasonic Audio Engine
 * Based on the GeneralPlus ComAir protocol reverse-engineered in Hacksby (iafan) & furbys_playroom.
 *
 * Encodes 10-bit commands (0..1023) into two ultrasonic FSK audio packets (~16.4 - 18.6 kHz)
 * played through standard Android/mobile device speakers using the Web Audio API.
 */

const CHECKSUMS = [
  // First packet (higher 5 bits: 0..31)
  '0000', '0110', '0210', '0300', '1023', '1133', '1233', '1323',
  '0120', '0201', '0330', '1021', '1103', '1222', '1313', '2021',
  '0220', '0330', '1000', '1110', '1203', '1313', '2000', '2110',
  '0300', '1011', '1120', '1201', '1323', '2011', '2120', '2201',
  // Second packet (lower 5 bits + 32: 32..63)
  '1033', '1123', '1223', '1333', '2033', '2123', '2223', '2333',
  '1113', '1232', '1303', '2031', '2113', '2232', '2303', '3012',
  '1213', '1303', '2010', '2100', '2213', '2303', '3033', '3123',
  '1333', '2001', '2130', '2211', '2333', '3022', '3113', '3232'
];

// Non-monotonic frequency mapping (critical for physical Furby hardware!)
const FREQ_MAP = {
  '0': 16386,
  '1': 16943,
  'X': 17500, // Central framing/separator tone
  '3': 18057,
  '2': 18614
};

const COMAIR_SAMPLE_RATE = 44100;
const TOP_FREQ = COMAIR_SAMPLE_RATE / 2;
const BASE_FREQ_LENGTH = 0.016;        // 16 ms hold length per symbol
const XFADE_LENGTH = 0.004;            // 4 ms crossfade length between symbols
const LEAD_SILENCE_GAP_LENGTH = 0.005; // 5 ms silence before/after full command
const LEAD_LENGTH = 0.005;             // 5 ms ramp in/out of a packet
const SILENCE_GAP_LENGTH = 0.5 - LEAD_LENGTH * 2; // 490 ms gap between packets
const XFADE_VOLUME_SAMPLES = 220;
const LEAD_XFADE_VOLUME_SAMPLES = COMAIR_SAMPLE_RATE * LEAD_LENGTH;
const TWO_PI = 2 * Math.PI;

function byteToQuad(byteVal) {
  // Prefix with binary '11' -> 8-bit number (192..255) -> 4 quaternary digits
  const full = 0b11000000 | (byteVal & 0b00111111);
  return full.toString(4).padStart(4, '0');
}

function buildPacketDigits(byteVal) {
  return byteToQuad(byteVal) + CHECKSUMS[byteVal] + '1032';
}

class FurbyComAir {
  constructor() {
    this.ctx = null;
    this.volume = 1.0;
    this.sfxEnabled = true;
    this.audibleConfirm = false;
    this.isTransmitting = false;
    this.queue = [];
    this.keepAliveTimer = null;
    this.keepAliveActive = false;
    this.onTransmitStateChange = null;
    this.sfxBusyUntil = 0;
    this.pendingSfx = [];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      try {
        this.ctx = new AudioCtx({ sampleRate: COMAIR_SAMPLE_RATE });
      } catch (_) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * Generates a 44.1 kHz AudioBuffer using the exact Hacksby / Furby's Playroom ComAir PCM synth.
   */
  synthesizeCommandBuffer(command) {
    const cmd = Math.max(0, Math.min(1023, Math.floor(command)));
    const ctx = this.ensureContext();

    const p1Digits = buildPacketDigits(cmd >> 5);
    const p2Digits = buildPacketDigits((cmd & 31) + 32);

    const out = [];
    const pushSilence = (lengthSeconds) => {
      const n = Math.round(lengthSeconds * COMAIR_SAMPLE_RATE);
      for (let i = 0; i < n; i++) out.push(0);
    };

    const pushSine = (hz1, hz2raw, lengthSeconds, fadeInSamples, fadeOutSamples) => {
      const hz2 = (hz1 + hz2raw) / 2;
      const lengthSamples = Math.round(lengthSeconds * COMAIR_SAMPLE_RATE);

      for (let pos = 0; pos < lengthSamples; pos++) {
        const time = pos / COMAIR_SAMPLE_RATE;
        const hz = (pos / (lengthSamples - 1)) * (hz2 - hz1) + hz1;
        const phase = TWO_PI * time * hz;

        let vol = this.volume;
        if (fadeInSamples > 0 && pos < fadeInSamples) {
          vol *= pos / (fadeInSamples + 1);
        }
        if (fadeOutSamples > 0 && lengthSamples - 1 - pos < fadeOutSamples) {
          vol *= (lengthSamples - 1 - pos) / (fadeOutSamples + 1);
        }

        out.push(Math.sin(phase) * vol);
      }
    };

    const pushPacket = (digits) => {
      const symbols = ['', ...digits.split(''), ''].join('X');
      const chars = symbols.split('');
      const maxIdx = chars.length - 1;

      pushSine(TOP_FREQ, FREQ_MAP[chars[0]], LEAD_LENGTH, LEAD_XFADE_VOLUME_SAMPLES, XFADE_VOLUME_SAMPLES);

      for (let i = 0; i <= maxIdx; i++) {
        const f = FREQ_MAP[chars[i]];
        pushSine(f, f, BASE_FREQ_LENGTH, XFADE_VOLUME_SAMPLES, XFADE_VOLUME_SAMPLES);
        if (i < maxIdx) {
          pushSine(f, FREQ_MAP[chars[i + 1]], XFADE_LENGTH, XFADE_VOLUME_SAMPLES, XFADE_VOLUME_SAMPLES);
        }
      }

      pushSine(FREQ_MAP[chars[maxIdx]], TOP_FREQ, LEAD_LENGTH, XFADE_VOLUME_SAMPLES, LEAD_XFADE_VOLUME_SAMPLES);
    };

    pushSilence(LEAD_SILENCE_GAP_LENGTH);
    pushPacket(p1Digits);
    pushSilence(SILENCE_GAP_LENGTH);
    pushPacket(p2Digits);
    pushSilence(LEAD_SILENCE_GAP_LENGTH);

    const buffer = ctx.createBuffer(1, out.length, COMAIR_SAMPLE_RATE);
    buffer.getChannelData(0).set(out);
    return buffer;
  }

  /**
   * Sends a Furby ComAir command (queued so packets never collide)
   */
  sendCommand(command, label = '') {
    return new Promise((resolve) => {
      this.queue.push({ command, label, resolve });
      if (!this.isTransmitting) {
        this._processQueue();
      }
    });
  }

  async _processQueue() {
    if (this.queue.length === 0) {
      this.isTransmitting = false;
      if (this.onTransmitStateChange) this.onTransmitStateChange(false, null);
      if (this.pendingSfx.length > 0) {
        const queued = this.pendingSfx.splice(0);
        queued.forEach((t) => this.playSfx(t));
      }
      return;
    }

    this.isTransmitting = true;
    const item = this.queue.shift();
    if (this.onTransmitStateChange) {
      this.onTransmitStateChange(true, item);
    }

    try {
      const ctx = this.ensureContext();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Let any active audible SFX finish (+60 ms for mobile speaker AGC to settle) before transmitting ultrasonic ComAir
      const waitSfxMs = Math.max(0, (this.sfxBusyUntil - ctx.currentTime) * 1000 + 60);
      if (this.sfxBusyUntil > ctx.currentTime && waitSfxMs > 0) {
        await new Promise((r) => setTimeout(r, Math.min(waitSfxMs, 900)));
      }

      const buffer = this.synthesizeCommandBuffer(item.command);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);

      await new Promise((done) => {
        source.onended = done;
        source.start();
      });

      if (this.audibleConfirm) {
        this._playSfxNow('ping');
      }
    } catch (err) {
      console.error('ComAir transmit error:', err);
    }

    item.resolve();
    // Small breathing pause before next queued command
    setTimeout(() => this._processQueue(), 120);
  }

  /**
   * Keep-Alive mode: sends command 820 every 38 seconds so physical Furby stays tuned to the app
   */
  toggleKeepAlive(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !this.keepAliveActive;
    this.keepAliveActive = next;

    if (this.keepAliveTimer) {
      clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }

    if (this.keepAliveActive) {
      this.sendCommand(820, 'Probuzení / Keep-Alive');
      this.keepAliveTimer = setInterval(() => {
        if (!this.isTransmitting && this.queue.length === 0) {
          this.sendCommand(820, 'Keep-Alive');
        }
      }, 38000);
    }

    return this.keepAliveActive;
  }

  /**
   * Playful synthesized UI sound effects for kids (independent of ultrasonic ComAir)
   */
  playSfx(type) {
    if (!this.sfxEnabled) return;
    if (this.isTransmitting) {
      if (this.pendingSfx.length < 3) this.pendingSfx.push(type);
      return;
    }
    this._playSfxNow(type);
  }

  _playSfxNow(type) {
    if (!this.sfxEnabled) return;
    try {
      const ctx = this.ensureContext();
      const now = ctx.currentTime;

      const tone = (freqStart, freqEnd, dur, wave = 'sine', gainVal = 0.16, delay = 0) => {
        this.sfxBusyUntil = Math.max(this.sfxBusyUntil, now + delay + dur + 0.03);
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freqStart, now + delay);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + delay + dur);
        g.gain.setValueAtTime(0.001, now + delay);
        g.gain.linearRampToValueAtTime(gainVal, now + delay + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.02);
      };

      switch (type) {
        case 'pop':
          tone(420, 760, 0.09, 'sine', 0.14);
          break;
        case 'ping':
          tone(880, 1320, 0.08, 'triangle', 0.1);
          break;
        case 'eat':
          tone(300, 520, 0.09, 'triangle', 0.16, 0);
          tone(360, 620, 0.09, 'triangle', 0.16, 0.11);
          tone(480, 820, 0.14, 'sine', 0.18, 0.22);
          break;
        case 'yuck':
          tone(340, 150, 0.22, 'sawtooth', 0.1, 0);
          tone(220, 110, 0.24, 'sawtooth', 0.1, 0.18);
          break;
        case 'splash':
          tone(500, 900, 0.12, 'sine', 0.12, 0);
          tone(700, 420, 0.16, 'sine', 0.12, 0.08);
          break;
        case 'flush':
          tone(380, 120, 0.55, 'sawtooth', 0.09, 0);
          tone(520, 200, 0.45, 'triangle', 0.09, 0.1);
          break;
        case 'spray':
          tone(1800, 2600, 0.16, 'triangle', 0.08, 0);
          tone(2200, 1400, 0.14, 'sine', 0.08, 0.12);
          break;
        case 'xray':
          tone(640, 960, 0.15, 'sine', 0.1, 0);
          tone(960, 640, 0.15, 'sine', 0.1, 0.18);
          tone(800, 1200, 0.2, 'sine', 0.12, 0.36);
          break;
        case 'fanfare':
          tone(523.25, 523.25, 0.12, 'triangle', 0.16, 0);
          tone(659.25, 659.25, 0.12, 'triangle', 0.16, 0.12);
          tone(783.99, 783.99, 0.12, 'triangle', 0.16, 0.24);
          tone(1046.5, 1046.5, 0.35, 'triangle', 0.2, 0.36);
          break;
        case 'giggle':
          tone(520, 740, 0.08, 'sine', 0.15, 0);
          tone(600, 860, 0.08, 'sine', 0.15, 0.1);
          tone(680, 980, 0.12, 'sine', 0.15, 0.2);
          break;
      }
    } catch (_) {
      // Ignore audio errors when user hasn't interacted yet
    }
  }
}

window.FurbyComAir = FurbyComAir;
