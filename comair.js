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

const SYMBOL_DURATION_S = 0.016; // 16 ms steady tone per symbol (Hacksby / ComAir spec)
const RAMP_DURATION_S = 0.004;   // 4 ms smooth frequency transition between symbols (20 ms total/symbol)
const LEAD_FADE_S = 0.005;       // 5 ms smooth fade-in/fade-out at packet edges
const PACKET_GAP_S = 0.500;      // 500 ms silence between packet 1 & packet 2

function byteToQuad(byteVal) {
  // Prefix with binary '11' -> 8-bit number (192..255) -> 4 quaternary digits
  const full = 0b11000000 | (byteVal & 0b00111111);
  return full.toString(4).padStart(4, '0');
}

function buildPacketSymbols(byteVal) {
  const payload = byteToQuad(byteVal) + CHECKSUMS[byteVal] + '1032';
  // Interleave framing tone 'X' around every quaternary symbol: X d0 X d1 ... X d11 X
  const symbols = ['X'];
  for (let i = 0; i < payload.length; i++) {
    symbols.push(payload[i], 'X');
  }
  return symbols;
}

class FurbyComAir {
  constructor() {
    this.ctx = null;
    this.volume = 0.9;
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
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Generates a phase-continuous Float32Array AudioBuffer for a 10-bit Furby command (0..1023)
   */
  synthesizeCommandBuffer(command) {
    const cmd = Math.max(0, Math.min(1023, Math.floor(command)));
    const ctx = this.ensureContext();
    const sr = ctx.sampleRate;

    const p1Symbols = buildPacketSymbols(cmd >> 5);
    const p2Symbols = buildPacketSymbols((cmd & 31) + 32);

    const symSamples = Math.round(SYMBOL_DURATION_S * sr);
    const rampSamples = Math.round(RAMP_DURATION_S * sr);
    const leadFadeSamples = Math.round(LEAD_FADE_S * sr);
    const gapSamples = Math.round(PACKET_GAP_S * sr);
    const padSamples = Math.round(0.02 * sr);

    const packetSampleCount = (count) => count * symSamples + Math.max(0, count - 1) * rampSamples;
    const p1Len = packetSampleCount(p1Symbols.length);
    const p2Len = packetSampleCount(p2Symbols.length);
    const totalSamples = padSamples + p1Len + gapSamples + p2Len + padSamples;

    const buffer = ctx.createBuffer(1, totalSamples, sr);
    const data = buffer.getChannelData(0);

    const writePacket = (symbols, startOffset) => {
      let phase = 0;
      let pos = startOffset;

      const writeSegment = (freqStart, freqEnd, numSamples, fadeMode = 'none') => {
        for (let i = 0; i < numSamples; i++) {
          const t = numSamples > 1 ? i / (numSamples - 1) : 0;
          const freq = freqStart === freqEnd
            ? freqStart
            : freqStart + (freqEnd - freqStart) * (0.5 - 0.5 * Math.cos(Math.PI * t));

          phase += (2 * Math.PI * freq) / sr;
          if (phase > 2 * Math.PI) phase -= 2 * Math.PI;

          let env = 1.0;
          if (fadeMode === 'in' && i < leadFadeSamples) {
            env = 0.5 - 0.5 * Math.cos((Math.PI * i) / leadFadeSamples);
          } else if (fadeMode === 'out' && i >= numSamples - leadFadeSamples) {
            const rem = numSamples - 1 - i;
            env = 0.5 - 0.5 * Math.cos((Math.PI * rem) / leadFadeSamples);
          }

          data[pos++] = Math.sin(phase) * env * this.volume;
        }
      };

      for (let sIdx = 0; sIdx < symbols.length; sIdx++) {
        const curFreq = FREQ_MAP[symbols[sIdx]];
        const fadeMode = sIdx === 0 ? 'in' : (sIdx === symbols.length - 1 ? 'out' : 'none');
        writeSegment(curFreq, curFreq, symSamples, fadeMode);

        if (sIdx < symbols.length - 1) {
          const nextFreq = FREQ_MAP[symbols[sIdx + 1]];
          writeSegment(curFreq, nextFreq, rampSamples, 'none');
        }
      }
    };

    writePacket(p1Symbols, padSamples);
    writePacket(p2Symbols, padSamples + p1Len + gapSamples);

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
