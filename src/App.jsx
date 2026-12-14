import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Activity,
  Sliders,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  BookOpen,
  HelpCircle,
  Monitor,
  Smartphone,
  Check,
  X,
  Zap,
  Radio,
  Download,
  Eye,
  Cpu,
  Layers,
  Maximize2
} from 'lucide-react';

/**
 * ============================================================================
 * SCOPELAB DSO — OSCILLOSCOPE, ANALOG ELECTRONICS & SIGNALS VIRTUAL LAB
 * Single-File Self-Contained Virtual Lab for Phones, Laptops & Smartboards
 * ============================================================================
 */

const SCOPE_THEMES = {
  midnight: {
    id: 'midnight',
    name: 'DSO Midnight Phosphor',
    isLight: false,
    bg: '#05090E',
    screenBg: '#060C13',
    panel: '#0B121C',
    panelAlt: '#111B29',
    border: '#1E2D42',
    gridLine: 'rgba(148, 163, 184, 0.14)',
    gridCenter: 'rgba(148, 163, 184, 0.34)',
    ch1: '#FACC15',
    ch1Glow: 'rgba(250, 204, 21, 0.45)',
    ch2: '#38BDF8',
    ch2Glow: 'rgba(56, 189, 248, 0.45)',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    text: '#E6F0FA',
    muted: '#7F94B0'
  },
  cro: {
    id: 'cro',
    name: 'Classic Analog CRO Green',
    isLight: false,
    bg: '#040D08',
    screenBg: '#05120B',
    panel: '#0A1A11',
    panelAlt: '#102619',
    border: '#1D422C',
    gridLine: 'rgba(34, 197, 94, 0.16)',
    gridCenter: 'rgba(34, 197, 94, 0.38)',
    ch1: '#FDE047',
    ch1Glow: 'rgba(253, 224, 71, 0.4)',
    ch2: '#22C55E',
    ch2Glow: 'rgba(34, 197, 94, 0.5)',
    accent: '#22C55E',
    accentSoft: 'rgba(34, 197, 94, 0.16)',
    text: '#E4FCEB',
    muted: '#749C84'
  },
  whiteboard: {
    id: 'whiteboard',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    bg: '#F8FAFC',
    screenBg: '#FFFFFF',
    panel: '#F1F5F9',
    panelAlt: '#E2E8F0',
    border: '#CBD5E1',
    gridLine: 'rgba(15, 23, 42, 0.11)',
    gridCenter: 'rgba(15, 23, 42, 0.32)',
    ch1: '#D97706',
    ch1Glow: 'rgba(217, 119, 6, 0.25)',
    ch2: '#0284C7',
    ch2Glow: 'rgba(2, 132, 199, 0.25)',
    accent: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    text: '#0F172A',
    muted: '#475569'
  },
  amber: {
    id: 'amber',
    name: 'Amber Lab Instrument',
    isLight: false,
    bg: '#090704',
    screenBg: '#0E0A05',
    panel: '#151009',
    panelAlt: '#21180D',
    border: '#3D2E18',
    gridLine: 'rgba(245, 158, 11, 0.15)',
    gridCenter: 'rgba(245, 158, 11, 0.36)',
    ch1: '#F59E0B',
    ch1Glow: 'rgba(245, 158, 11, 0.45)',
    ch2: '#34D399',
    ch2Glow: 'rgba(52, 211, 153, 0.4)',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    text: '#FFF7E8',
    muted: '#9E8766'
  }
};

const VOLTS_PER_DIV_STEPS = [0.2, 0.5, 1.0, 2.0, 5.0, 10.0];
const TIME_PER_DIV_MS_STEPS = [0.05, 0.1, 0.25, 0.5, 1.0, 2.0, 5.0, 10.0];

/**
 * ============================================================================
 * 10 PRE-BUILT ELECTRONICS & COMMUNICATION SYLLABUS EXPERIMENTS (5 UNITS)
 * ============================================================================
 */
const SYLLABUS_EXPERIMENTS = [
  {
    id: 'exp01',
    unit: 'Unit 1 — Diode Circuits & Rectifiers',
    title: 'Exp 01: Half-Wave Rectifier (1N4007)',
    shortTitle: 'Exp 01: Half-Wave Rectifier',
    defaultWave: 'sine',
    defaultFreq: 100,
    defaultAmp: 5.0,
    defaultOffset: 0.0,
    params: [
      { key: 'rl', label: 'Load Resistor RL', min: 1, max: 20, step: 0.5, defaultVal: 4.7, unit: 'kΩ' },
      { key: 'vd', label: 'Diode Drop Vd', min: 0, max: 1.0, step: 0.1, defaultVal: 0.7, unit: 'V' }
    ],
    theory:
      'During the positive half-cycle of the AC input (CH1), the 1N4007 silicon diode becomes forward-biased once Vin exceeds the 0.7V barrier potential, delivering a pulsating positive half-wave across RL (CH2). During the negative half-cycle, the diode is reverse-biased (open circuit), blocking current completely.',
    formulas: [
      'Vout(peak) = Vp − Vd  (Vd ≈ 0.7V for Si)',
      'Vdc(avg) = Vout(peak) / π  ≈ 0.318 × Vout(peak)',
      'Ripple Factor (γ) = 1.21   |   Max Efficiency = 40.6%'
    ]
  },
  {
    id: 'exp02',
    unit: 'Unit 1 — Diode Circuits & Rectifiers',
    title: 'Exp 02: Full-Wave Bridge Rectifier + Capacitor Filter',
    shortTitle: 'Exp 02: Bridge Rectifier + Filter',
    defaultWave: 'sine',
    defaultFreq: 60,
    defaultAmp: 6.0,
    defaultOffset: 0.0,
    params: [
      { key: 'cap', label: 'Filter Capacitor C', min: 0, max: 100, step: 2, defaultVal: 12, unit: 'µF' },
      { key: 'rl', label: 'Load Resistor RL', min: 0.5, max: 10, step: 0.5, defaultVal: 2.2, unit: 'kΩ' }
    ],
    theory:
      'Four diodes arranged in a bridge conduct in opposite pairs on both positive and negative half-cycles, producing a 2×f pulsating output minus two diode drops (2 × 0.7V = 1.4V). Increasing the shunt Filter Capacitor C charges quickly to the peak voltage and discharges slowly through RL, smoothing AC ripple into steady DC.',
    formulas: [
      'Vout(peak) = Vp − 2·Vd  (≈ Vp − 1.4V)',
      'Ripple Frequency fr = 2 × fin',
      'Peak-to-Peak Ripple Vr(pp) ≈ Vout(peak) / (2 · fin · RL · C)'
    ]
  },
  {
    id: 'exp03',
    unit: 'Unit 1 — Diode Circuits & Rectifiers',
    title: 'Exp 03: Positive/Negative Diode Clipper & Clamper',
    shortTitle: 'Exp 03: Diode Clipper & Clamper',
    defaultWave: 'sine',
    defaultFreq: 500,
    defaultAmp: 5.0,
    defaultOffset: 0.0,
    params: [
      {
        key: 'mode',
        label: 'Circuit Mode',
        min: 0,
        max: 2,
        step: 1,
        defaultVal: 0,
        unit: '',
        options: ['Positive Clipper', 'Dual Limiter', 'Positive Clamper']
      },
      { key: 'vref', label: 'Bias Reference Vref', min: 0.5, max: 4.5, step: 0.25, defaultVal: 2.0, unit: 'V' }
    ],
    theory:
      'A Diode Clipper slices off portions of an input waveform exceeding a set DC reference voltage (Vref + 0.7V) without distorting the remaining signal. A Diode Clamper uses a series capacitor and shunt diode to shift the entire AC waveform upward onto a positive DC level so its negative peak sits at −0.7V.',
    formulas: [
      'Positive Clip Level: Vmax = +(Vref + 0.7V)',
      'Dual Clip Range: −(Vref + 0.7V) ≤ Vout ≤ +(Vref + 0.7V)',
      'Positive Clamper Shift: Vout(t) = Vin(t) + (Vp − 0.7V)'
    ]
  },
  {
    id: 'exp04',
    unit: 'Unit 2 — Passive RC & RLC Filters',
    title: 'Exp 04: RC Low-Pass Filter (Cutoff Frequency)',
    shortTitle: 'Exp 04: RC Low-Pass Filter',
    defaultWave: 'sine',
    defaultFreq: 1600,
    defaultAmp: 4.0,
    defaultOffset: 0.0,
    params: [
      { key: 'res', label: 'Series Resistor R', min: 0.5, max: 10, step: 0.5, defaultVal: 1.0, unit: 'kΩ' },
      { key: 'cap', label: 'Shunt Capacitor C', min: 0.01, max: 0.5, step: 0.01, defaultVal: 0.1, unit: 'µF' }
    ],
    theory:
      'Capacitive reactance Xc = 1/(2πfC) decreases as frequency rises, shunting high-frequency signals to ground while passing low frequencies. At the −3 dB cutoff frequency fc = 1/(2πRC), output amplitude drops to 0.707 × Vin and CH2 lags CH1 by exactly −45°.',
    formulas: [
      'Cutoff Frequency: fc = 1 / (2π · R · C)',
      'Voltage Gain: |H(f)| = 1 / √(1 + (f / fc)²)',
      'Phase Shift: φ = −arctan(f / fc)  (−45° at f = fc)'
    ]
  },
  {
    id: 'exp05',
    unit: 'Unit 2 — Passive RC & RLC Filters',
    title: 'Exp 05: RC High-Pass Filter & Differentiator',
    shortTitle: 'Exp 05: RC High-Pass Filter',
    defaultWave: 'sine',
    defaultFreq: 1600,
    defaultAmp: 4.0,
    defaultOffset: 0.0,
    params: [
      { key: 'res', label: 'Shunt Resistor R', min: 0.5, max: 10, step: 0.5, defaultVal: 1.0, unit: 'kΩ' },
      { key: 'cap', label: 'Series Capacitor C', min: 0.01, max: 0.5, step: 0.01, defaultVal: 0.1, unit: 'µF' }
    ],
    theory:
      'By placing the capacitor in series and resistor to ground, DC and low frequencies are blocked while high frequencies pass to CH2. At the cutoff frequency fc = 1/(2πRC), gain equals 0.707 (−3 dB) with a +45° phase lead. Feeding a Square wave produces sharp positive/negative differentiation spikes!',
    formulas: [
      'Cutoff Frequency: fc = 1 / (2π · R · C)',
      'Voltage Gain: |H(f)| = (f / fc) / √(1 + (f / fc)²)',
      'Phase Lead: φ = +arctan(fc / f)  (+45° at f = fc)'
    ]
  },
  {
    id: 'exp06',
    unit: 'Unit 2 — Passive RC & RLC Filters',
    title: 'Exp 06: Series RLC Band-Pass Resonance',
    shortTitle: 'Exp 06: RLC Band-Pass Resonance',
    defaultWave: 'sine',
    defaultFreq: 3180,
    defaultAmp: 4.0,
    defaultOffset: 0.0,
    params: [
      { key: 'ind', label: 'Inductor L', min: 2, max: 40, step: 1, defaultVal: 10, unit: 'mH' },
      { key: 'cap', label: 'Capacitor C', min: 0.05, max: 1.0, step: 0.05, defaultVal: 0.25, unit: 'µF' },
      { key: 'res', label: 'Resistor R', min: 10, max: 200, step: 10, defaultVal: 40, unit: 'Ω' }
    ],
    theory:
      'In a series RLC circuit with output taken across R, inductive reactance XL = 2πfL and capacitive reactance Xc = 1/(2πfC) cancel each other completely at the resonant frequency fr = 1/(2π√LC). At resonance, impedance is purely resistive (Z = R), output reaches maximum (0 dB), and phase shift is 0°.',
    formulas: [
      'Resonant Frequency: fr = 1 / (2π · √(L · C))',
      'Quality Factor: Q = (1 / R) · √(L / C)',
      'Bandwidth: BW = fr / Q = R / (2π · L)'
    ]
  },
  {
    id: 'exp07',
    unit: 'Unit 3 — Operational Amplifiers (IC 741)',
    title: 'Exp 07: Inverting & Non-Inverting Op-Amp (IC 741)',
    shortTitle: 'Exp 07: IC 741 Inverting/Non-Inv Amp',
    defaultWave: 'sine',
    defaultFreq: 500,
    defaultAmp: 2.0,
    defaultOffset: 0.0,
    params: [
      {
        key: 'topo',
        label: 'Op-Amp Topology',
        min: 0,
        max: 1,
        step: 1,
        defaultVal: 0,
        unit: '',
        options: ['Inverting (−Rf/Rin)', 'Non-Inverting (1+Rf/Rin)']
      },
      { key: 'rin', label: 'Input Resistor Rin', min: 1, max: 10, step: 0.5, defaultVal: 2.0, unit: 'kΩ' },
      { key: 'rf', label: 'Feedback Resistor Rf', min: 1, max: 30, step: 1, defaultVal: 6.0, unit: 'kΩ' }
    ],
    theory:
      'An IC 741 Operational Amplifier uses negative feedback to establish precise closed-loop voltage gain. In Inverting mode, CH2 is 180° out of phase with CH1 (Av = −Rf/Rin). In Non-Inverting mode, CH2 stays in phase (Av = 1 + Rf/Rin). If |Av × Vin| exceeds ±12V supply rails, saturation clipping occurs.',
    formulas: [
      'Inverting Gain: Av = −Rf / Rin  (Phase = 180°)',
      'Non-Inverting Gain: Av = 1 + (Rf / Rin)  (Phase = 0°)',
      'IC 741 Rail Saturation Limit: ±Vsat ≈ ±12.0 V'
    ]
  },
  {
    id: 'exp08',
    unit: 'Unit 3 — Operational Amplifiers (IC 741)',
    title: 'Exp 08: Op-Amp Integrator (Square to Triangle Wave)',
    shortTitle: 'Exp 08: Op-Amp Integrator',
    defaultWave: 'square',
    defaultFreq: 500,
    defaultAmp: 3.0,
    defaultOffset: 0.0,
    params: [
      { key: 'res', label: 'Input Resistor R', min: 1, max: 20, step: 0.5, defaultVal: 5.0, unit: 'kΩ' },
      { key: 'cap', label: 'Feedback Capacitor C', min: 0.01, max: 0.5, step: 0.01, defaultVal: 0.1, unit: 'µF' }
    ],
    theory:
      'Replacing the Op-Amp feedback resistor with a capacitor C produces an analog Integrator whose output voltage is proportional to the negative time integral of the input. Feeding a constant-amplitude Square wave (CH1) causes linear capacitor charging/discharging ramps, generating a clean Triangle wave on CH2!',
    formulas: [
      'Vout(t) = −(1 / (R · C)) ∫ Vin(t) dt',
      'Triangle Peak (Square Input): Vp(out) = Vp(in) / (4 · f · R · C)',
      'Time Constant: τ = R · C'
    ]
  },
  {
    id: 'exp09',
    unit: 'Unit 4 — Analog & Digital Communication',
    title: 'Exp 09: Amplitude Modulation (AM Wave & Envelope)',
    shortTitle: 'Exp 09: Amplitude Modulation (AM)',
    defaultWave: 'sine',
    defaultFreq: 200,
    defaultAmp: 3.0,
    defaultOffset: 0.0,
    params: [
      { key: 'modIndex', label: 'Modulation Index (m)', min: 0.2, max: 1.5, step: 0.05, defaultVal: 0.8, unit: '' },
      { key: 'ratio', label: 'Carrier Ratio (fc/fm)', min: 8, max: 24, step: 2, defaultVal: 14, unit: '×' }
    ],
    theory:
      'In Amplitude Modulation (AM), the instantaneous amplitude of a high-frequency carrier wave varies linearly with the low-frequency message signal (CH1). Modulation index m = Am/Ac controls envelope depth: m < 1 gives clean under-modulation, m = 1 gives 100% modulation, and m > 1 causes envelope phase-reversal distortion.',
    formulas: [
      's(t) = Ac · [1 + m · sin(2π · fm · t)] · sin(2π · fc · t)',
      'Modulation Index: m = (Vmax − Vmin) / (Vmax + Vmin)',
      'Transmission Bandwidth: BW = 2 × fm'
    ]
  },
  {
    id: 'exp10',
    unit: 'Unit 4 — Analog & Digital Communication',
    title: 'Exp 10: Digital Modulation (ASK, FSK & BPSK)',
    shortTitle: 'Exp 10: Digital ASK / FSK / BPSK',
    defaultWave: 'square',
    defaultFreq: 250,
    defaultAmp: 4.0,
    defaultOffset: 0.0,
    params: [
      {
        key: 'scheme',
        label: 'Keying Scheme',
        min: 0,
        max: 2,
        step: 1,
        defaultVal: 2,
        unit: '',
        options: ['ASK (Amplitude)', 'FSK (Frequency)', 'BPSK (180° Phase)']
      },
      { key: 'cyclesPerBit', label: 'Carrier Cycles / Bit', min: 2, max: 6, step: 1, defaultVal: 3, unit: 'cyc' }
    ],
    theory:
      'Digital carrier modulation maps the 8-bit binary sequence [1 0 1 1 0 0 1 0] (CH1) onto a sinusoidal RF carrier (CH2). ASK switches carrier amplitude between HIGH and LOW; FSK switches between two distinct frequencies (f1 and f0); BPSK inverts carrier phase by 180° at every 1↔0 bit transition.',
    formulas: [
      'ASK: s(t) = A·b(t)·sin(2π·fc·t)',
      'FSK: f = f1 for bit "1",  f = f0 for bit "0"',
      'BPSK: s(t) = +A·sin(2π·fc·t) ["1"],  −A·sin(2π·fc·t) ["0"]'
    ]
  }
];

/**
 * ============================================================================
 * WEB AUDIO API OSCILLATOR TONE SYNTHESIZER (MUTED BY DEFAULT)
 * ============================================================================
 */
class ScopeAudioSynth {
  constructor() {
    this.ctx = null;
    this.osc = null;
    this.gain = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.osc = this.ctx.createOscillator();
      this.gain = this.ctx.createGain();
      this.osc.type = 'sine';
      this.osc.frequency.value = 220;
      this.gain.gain.value = 0;
      this.osc.connect(this.gain);
      this.gain.connect(this.ctx.destination);
      this.osc.start();
    }
  }

  update(enabled, freqHz, waveType, isRunning) {
    this.enabled = enabled;
    if (!enabled) {
      if (this.gain && this.ctx) {
        this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
      }
      return;
    }
    this.init();
    if (!this.ctx || !this.osc || !this.gain) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const safeType = ['sine', 'square', 'triangle', 'sawtooth'].includes(waveType)
      ? waveType
      : 'sine';
    if (this.osc.type !== safeType) {
      this.osc.type = safeType;
    }
    const clampedFreq = Math.min(1200, Math.max(90, freqHz));
    this.osc.frequency.setTargetAtTime(clampedFreq, this.ctx.currentTime, 0.03);
    this.gain.gain.setTargetAtTime(isRunning ? 0.025 : 0, this.ctx.currentTime, 0.04);
  }

  dispose() {
    if (this.osc) {
      try {
        this.osc.stop();
      } catch {
        // Ignore already stopped
      }
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
  }
}

/**
 * ============================================================================
 * 256-POINT RADIX-2 FFT SPECTRUM ENGINE (FOR LIVE FREQUENCY ANALYZER MODE)
 * ============================================================================
 */
function computeFftMagnitudes(samples) {
  const N = 256;
  const real = new Float64Array(N);
  const imag = new Float64Array(N);

  // Copy & apply Hann window to prevent spectral leakage
  for (let i = 0; i < N; i++) {
    const srcIdx = Math.min(samples.length - 1, Math.floor((i / N) * samples.length));
    const hann = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));
    real[i] = (samples[srcIdx] || 0) * hann;
    imag[i] = 0;
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 0; i < N; i++) {
    if (i < j) {
      const tmpR = real[i];
      real[i] = real[j];
      real[j] = tmpR;
      const tmpI = imag[i];
      imag[i] = imag[j];
      imag[j] = tmpI;
    }
    let m = N >> 1;
    while (m >= 1 && j >= m) {
      j -= m;
      m >>= 1;
    }
    j += m;
  }

  // Butterfly stages
  for (let size = 2; size <= N; size <<= 1) {
    const half = size >> 1;
    const stepAngle = (-2 * Math.PI) / size;
    for (let i = 0; i < N; i += size) {
      for (let k = 0; k < half; k++) {
        const angle = k * stepAngle;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const tr = cosA * real[i + k + half] - sinA * imag[i + k + half];
        const ti = sinA * real[i + k + half] + cosA * imag[i + k + half];
        real[i + k + half] = real[i + k] - tr;
        imag[i + k + half] = imag[i + k] - ti;
        real[i + k] += tr;
        imag[i + k] += ti;
      }
    }
  }

  // Return first N/2 positive frequency bins (normalized peak voltage)
  const mags = new Float64Array(N / 2);
  for (let k = 0; k < N / 2; k++) {
    const mag = (2 / N) * Math.hypot(real[k], imag[k]) * 2.0; // *2 compensates Hann coherent gain
    mags[k] = k === 0 ? mag * 0.5 : mag;
  }
  return mags;
}

/**
 * ============================================================================
 * ANALOG & DIGITAL SIGNAL SIMULATION ENGINE (ALL 10 EXPERIMENTS)
 * ============================================================================
 */
function evalBaseWaveform(t, waveType, freq, vp, offset) {
  const phase = freq * t;
  const angle = 2 * Math.PI * phase;
  let ac = 0;
  if (waveType === 'square') {
    ac = Math.sin(angle) >= 0 ? vp : -vp;
  } else if (waveType === 'triangle') {
    ac = vp * (2 / Math.PI) * Math.asin(Math.sin(angle));
  } else if (waveType === 'sawtooth') {
    ac = vp * (2 * (phase - Math.floor(0.5 + phase)));
  } else {
    ac = vp * Math.sin(angle);
  }
  return offset + ac;
}

function simulateExperimentSignals({
  expId,
  waveType,
  freq,
  amp,
  offset,
  params,
  timeSpanSec,
  phaseOffsetSec,
  numSamples = 512
}) {
  const ch1 = new Float64Array(numSamples);
  const ch2 = new Float64Array(numSamples);
  const dt = timeSpanSec / Math.max(1, numSamples - 1);

  const clamp741 = (v) => Math.max(-12.0, Math.min(12.0, v));

  // Analytical metrics returned alongside buffers
  let phaseDeg = 0;
  let theoreticalGain = 1;
  let calcSummary = [];

  if (expId === 'exp01') {
    // Exp 01: Half-Wave Rectifier (1N4007)
    const vd = params.vd ?? 0.7;
    const rl = params.rl ?? 4.7;
    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const vin = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = vin;
      ch2[i] = vin > vd ? vin - vd : 0;
    }
    const vPeakOut = Math.max(0, amp + offset - vd);
    const vdc = vPeakOut / Math.PI;
    theoreticalGain = amp > 0 ? vPeakOut / amp : 0;
    calcSummary = [
      `Vout(peak) = ${vPeakOut.toFixed(2)} V`,
      `Vdc(avg) = ${vdc.toFixed(2)} V`,
      `Load Current Ipk = ${(vPeakOut / rl).toFixed(2)} mA`
    ];
  } else if (expId === 'exp02') {
    // Exp 02: Full-Wave Bridge Rectifier + Capacitor Filter
    const capUf = params.cap ?? 12;
    const rlK = params.rl ?? 2.2;
    const vdBridge = 1.4; // Two silicon diodes in series
    const rcTau = rlK * 1000 * (capUf * 1e-6);

    // Pre-warm capacitor state over 2 full input cycles before window starts
    const period = 1 / Math.max(1, freq);
    const warmupSteps = 240;
    const warmupDt = (2 * period) / warmupSteps;
    let vCap = 0;
    for (let w = 0; w < warmupSteps; w++) {
      const tw = phaseOffsetSec - 2 * period + w * warmupDt;
      const vinW = evalBaseWaveform(tw, waveType, freq, amp, offset);
      const vRectW = Math.max(0, Math.abs(vinW) - vdBridge);
      if (capUf <= 0.1) {
        vCap = vRectW;
      } else {
        vCap = vCap * Math.exp(-warmupDt / Math.max(1e-6, rcTau));
        if (vRectW > vCap) vCap = vRectW;
      }
    }

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const vin = evalBaseWaveform(t, waveType, freq, amp, offset);
      const vRect = Math.max(0, Math.abs(vin) - vdBridge);
      ch1[i] = vin;
      if (capUf <= 0.1) {
        ch2[i] = vRect;
      } else {
        vCap = vCap * Math.exp(-dt / Math.max(1e-6, rcTau));
        if (vRect > vCap) vCap = vRect;
        ch2[i] = vCap;
      }
    }

    const vPeakRect = Math.max(0, amp - vdBridge);
    const vrpp =
      capUf <= 0.1
        ? vPeakRect
        : Math.min(vPeakRect, vPeakRect / Math.max(1, 2 * freq * rcTau));
    theoreticalGain = amp > 0 ? vPeakRect / amp : 0;
    calcSummary = [
      `Rectified Peak = ${vPeakRect.toFixed(2)} V`,
      `Ripple Vr(pp) = ${vrpp.toFixed(2)} V`,
      `Time Constant τ = ${(rcTau * 1000).toFixed(1)} ms`
    ];
  } else if (expId === 'exp03') {
    // Exp 03: Positive/Negative Diode Clipper & Clamper
    const mode = Math.round(params.mode ?? 0);
    const vref = params.vref ?? 2.0;
    const clipLevel = vref + 0.7;
    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const vin = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = vin;
      if (mode === 0) {
        // Positive Clipper
        ch2[i] = Math.min(vin, clipLevel);
      } else if (mode === 1) {
        // Dual Symmetrical Limiter
        ch2[i] = Math.max(-clipLevel, Math.min(clipLevel, vin));
      } else {
        // Positive Clamper: shifts negative peak to -0.7V
        const shift = Math.max(0, amp - 0.7);
        ch2[i] = vin + shift;
      }
    }
    calcSummary =
      mode === 2
        ? [
            `DC Clamp Shift = +${Math.max(0, amp - 0.7).toFixed(2)} V`,
            `Lower Peak = -0.70 V`,
            `Upper Peak = +${(2 * amp - 0.7).toFixed(2)} V`
          ]
        : [
            `Clip Threshold = ±${clipLevel.toFixed(2)} V`,
            `Bias Vref = ${vref.toFixed(2)} V`,
            `Mode: ${mode === 0 ? 'Positive Clipper' : 'Dual Limiter'}`
          ];
  } else if (expId === 'exp04') {
    // Exp 04: RC Low-Pass Filter
    const rOhm = (params.res ?? 1.0) * 1000;
    const cFarad = (params.cap ?? 0.1) * 1e-6;
    const fc = 1 / (2 * Math.PI * rOhm * cFarad);
    const ratio = freq / fc;
    const mag = 1 / Math.sqrt(1 + ratio * ratio);
    const phiRad = -Math.atan(ratio);
    phaseDeg = (phiRad * 180) / Math.PI;
    theoreticalGain = mag;

    // Exact linear RC time-step integration so even square/triangle waves filter authentically!
    const tau = rOhm * cFarad;
    let y = evalBaseWaveform(phaseOffsetSec - 2 / Math.max(1, freq), waveType, freq, amp, offset) * mag;
    const preSteps = 200;
    const preDt = (2 / Math.max(1, freq)) / preSteps;
    for (let p = 0; p < preSteps; p++) {
      const tp = phaseOffsetSec - 2 / Math.max(1, freq) + p * preDt;
      const u = evalBaseWaveform(tp, waveType, freq, amp, offset);
      const alpha = preDt / (tau + preDt);
      y = y + alpha * (u - y);
    }

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const u = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = u;
      if (waveType === 'sine') {
        ch2[i] = offset + amp * mag * Math.sin(2 * Math.PI * freq * t + phiRad);
      } else {
        const alpha = dt / (tau + dt);
        y = y + alpha * (u - y);
        ch2[i] = y;
      }
    }

    calcSummary = [
      `Cutoff Freq fc = ${fc >= 1000 ? `${(fc / 1000).toFixed(2)} kHz` : `${fc.toFixed(1)} Hz`}`,
      `Gain |H(f)| = ${mag.toFixed(3)} (${(20 * Math.log10(Math.max(1e-4, mag))).toFixed(1)} dB)`,
      `Phase Shift = ${phaseDeg.toFixed(1)}°`
    ];
  } else if (expId === 'exp05') {
    // Exp 05: RC High-Pass Filter & Differentiator
    const rOhm = (params.res ?? 1.0) * 1000;
    const cFarad = (params.cap ?? 0.1) * 1e-6;
    const fc = 1 / (2 * Math.PI * rOhm * cFarad);
    const ratio = freq / fc;
    const mag = ratio / Math.sqrt(1 + ratio * ratio);
    const phiRad = Math.atan(fc / Math.max(0.01, freq));
    phaseDeg = (phiRad * 180) / Math.PI;
    theoreticalGain = mag;

    const tau = rOhm * cFarad;
    let prevU = evalBaseWaveform(phaseOffsetSec - 2 / Math.max(1, freq), waveType, freq, amp, offset);
    let y = 0;
    const preSteps = 200;
    const preDt = (2 / Math.max(1, freq)) / preSteps;
    for (let p = 0; p < preSteps; p++) {
      const tp = phaseOffsetSec - 2 / Math.max(1, freq) + p * preDt;
      const u = evalBaseWaveform(tp, waveType, freq, amp, offset);
      const alpha = tau / (tau + preDt);
      y = alpha * (y + u - prevU);
      prevU = u;
    }

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const u = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = u;
      if (waveType === 'sine') {
        ch2[i] = amp * mag * Math.sin(2 * Math.PI * freq * t + phiRad);
      } else {
        const alpha = tau / (tau + dt);
        y = alpha * (y + u - prevU);
        prevU = u;
        ch2[i] = y;
      }
    }

    calcSummary = [
      `Cutoff Freq fc = ${fc >= 1000 ? `${(fc / 1000).toFixed(2)} kHz` : `${fc.toFixed(1)} Hz`}`,
      `Gain |H(f)| = ${mag.toFixed(3)} (${(20 * Math.log10(Math.max(1e-4, mag))).toFixed(1)} dB)`,
      `Phase Lead = +${phaseDeg.toFixed(1)}°`
    ];
  } else if (expId === 'exp06') {
    // Exp 06: Series RLC Band-Pass Resonance
    const lHenry = (params.ind ?? 10) * 1e-3;
    const cFarad = (params.cap ?? 0.25) * 1e-6;
    const rOhm = params.res ?? 40;
    const fr = 1 / (2 * Math.PI * Math.sqrt(lHenry * cFarad));
    const w = 2 * Math.PI * freq;
    const xl = w * lHenry;
    const xc = 1 / Math.max(1e-9, w * cFarad);
    const xNet = xl - xc;
    const zMag = Math.hypot(rOhm, xNet);
    const mag = rOhm / zMag;
    const phiRad = -Math.atan2(xNet, rOhm);
    phaseDeg = (phiRad * 180) / Math.PI;
    theoreticalGain = mag;
    const qFactor = (1 / rOhm) * Math.sqrt(lHenry / cFarad);

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const u = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = u;
      ch2[i] = amp * mag * Math.sin(2 * Math.PI * freq * t + phiRad);
    }

    calcSummary = [
      `Resonant Freq fr = ${fr >= 1000 ? `${(fr / 1000).toFixed(2)} kHz` : `${fr.toFixed(1)} Hz`}`,
      `Quality Factor Q = ${qFactor.toFixed(2)}`,
      `Net Reactance X = ${xNet.toFixed(1)} Ω`
    ];
  } else if (expId === 'exp07') {
    // Exp 07: Inverting & Non-Inverting Op-Amp (IC 741)
    const topo = Math.round(params.topo ?? 0);
    const rin = params.rin ?? 2.0;
    const rf = params.rf ?? 6.0;
    const gain = topo === 0 ? -(rf / rin) : 1 + rf / rin;
    phaseDeg = topo === 0 ? 180 : 0;
    theoreticalGain = Math.abs(gain);

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const u = evalBaseWaveform(t, waveType, freq, amp, offset);
      ch1[i] = u;
      ch2[i] = clamp741(gain * u);
    }

    const rawPeak = Math.abs(gain * (amp + Math.abs(offset)));
    calcSummary = [
      `Voltage Gain Av = ${gain >= 0 ? `+${gain.toFixed(2)}` : gain.toFixed(2)} V/V`,
      `Phase Shift = ${phaseDeg}°`,
      rawPeak > 12 ? 'Status: ±12V Rail Clipping Active!' : 'Status: Linear Active Region'
    ];
  } else if (expId === 'exp08') {
    // Exp 08: Op-Amp Integrator (Square to Triangle Wave)
    const rOhm = (params.res ?? 5.0) * 1000;
    const cFarad = (params.cap ?? 0.1) * 1e-6;
    const rc = rOhm * cFarad;
    // Scale factor tuned cleanly for visible triangle output across 100Hz-5kHz
    const effScale = Math.min(12, 1 / Math.max(0.15, 4 * freq * rc));

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const u = evalBaseWaveform(t, waveType, freq, amp, 0);
      ch1[i] = u + offset;
      // Analytical periodic integral of zero-mean input waveform
      const phase = freq * t;
      const frac = phase - Math.floor(phase); // 0..1
      let integNorm = 0;
      if (waveType === 'square') {
        // Integral of square wave (+1 on [0,0.5), -1 on [0.5,1)) is a triangle wave
        integNorm = frac < 0.5 ? 1 - 4 * frac : -3 + 4 * frac;
      } else if (waveType === 'sine') {
        integNorm = Math.cos(2 * Math.PI * phase);
      } else {
        integNorm = -Math.sin(2 * Math.PI * phase);
      }
      ch2[i] = clamp741(amp * effScale * integNorm);
    }

    phaseDeg = -90;
    theoreticalGain = effScale;
    calcSummary = [
      `Time Constant τ = ${(rc * 1000).toFixed(2)} ms`,
      `Triangle Vp = ${Math.min(12, amp * effScale).toFixed(2)} V`,
      `Output Phase = −90° Lag`
    ];
  } else if (expId === 'exp09') {
    // Exp 09: Amplitude Modulation (AM Wave & Envelope)
    const m = params.modIndex ?? 0.8;
    const ratio = params.ratio ?? 14;
    const fc = freq * ratio;
    const ac = Math.max(1.5, amp);

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const modNorm = Math.sin(2 * Math.PI * freq * t);
      ch1[i] = offset + amp * modNorm;
      const envelope = 1 + m * modNorm;
      ch2[i] = (ac / (1 + Math.max(1, m))) * 1.45 * envelope * Math.sin(2 * Math.PI * fc * t);
    }

    theoreticalGain = 1;
    calcSummary = [
      `Modulation Index m = ${m.toFixed(2)} (${(m * 100).toFixed(0)}%)`,
      `Carrier fc = ${fc >= 1000 ? `${(fc / 1000).toFixed(2)} kHz` : `${fc.toFixed(0)} Hz`}`,
      m > 1.0 ? 'Warning: Over-Modulation (m > 1)!' : 'Clean Envelope (m ≤ 1.0)'
    ];
  } else if (expId === 'exp10') {
    // Exp 10: Digital Modulation (ASK, FSK & BPSK)
    const scheme = Math.round(params.scheme ?? 2);
    const cyclesPerBit = Math.round(params.cyclesPerBit ?? 3);
    const bits = [1, 0, 1, 1, 0, 0, 1, 0];
    const bitRate = freq * 2;
    const fc = bitRate * cyclesPerBit;

    for (let i = 0; i < numSamples; i++) {
      const t = phaseOffsetSec + i * dt;
      const bitIndex = Math.floor(t * bitRate) & 7;
      const bit = bits[bitIndex];
      ch1[i] = bit === 1 ? amp : 0;

      if (scheme === 0) {
        // ASK
        const carrierAmp = bit === 1 ? amp : amp * 0.12;
        ch2[i] = carrierAmp * Math.sin(2 * Math.PI * fc * t);
      } else if (scheme === 1) {
        // FSK
        const fUse = bit === 1 ? fc * 1.8 : fc * 0.75;
        ch2[i] = amp * Math.sin(2 * Math.PI * fUse * t);
      } else {
        // BPSK (180 degree phase shift)
        const pol = bit === 1 ? 1 : -1;
        ch2[i] = pol * amp * Math.sin(2 * Math.PI * fc * t);
      }
    }

    phaseDeg = scheme === 2 ? 180 : 0;
    theoreticalGain = 1;
    calcSummary = [
      `Bit Pattern: 10110010 (8-Bit NRZ)`,
      `Bit Rate Rb = ${bitRate.toFixed(0)} bps`,
      `Carrier fc = ${fc >= 1000 ? `${(fc / 1000).toFixed(2)} kHz` : `${fc.toFixed(0)} Hz`}`
    ];
  }

  // Compute empirical Vpp, Vmin, Vmax, and Vrms from simulated buffers
  let ch1Min = Infinity;
  let ch1Max = -Infinity;
  let ch1SqSum = 0;
  let ch2Min = Infinity;
  let ch2Max = -Infinity;
  let ch2SqSum = 0;

  for (let i = 0; i < numSamples; i++) {
    const v1 = ch1[i];
    const v2 = ch2[i];
    if (v1 < ch1Min) ch1Min = v1;
    if (v1 > ch1Max) ch1Max = v1;
    ch1SqSum += v1 * v1;

    if (v2 < ch2Min) ch2Min = v2;
    if (v2 > ch2Max) ch2Max = v2;
    ch2SqSum += v2 * v2;
  }

  const ch1Vpp = Math.max(0, ch1Max - ch1Min);
  const ch2Vpp = Math.max(0, ch2Max - ch2Min);
  const ch1Vrms = Math.sqrt(ch1SqSum / numSamples);
  const ch2Vrms = Math.sqrt(ch2SqSum / numSamples);
  const gainRatio = ch1Vpp > 1e-4 ? ch2Vpp / ch1Vpp : theoreticalGain;
  const gainDb = 20 * Math.log10(Math.max(1e-4, gainRatio));

  return {
    ch1,
    ch2,
    metrics: {
      ch1Vpp,
      ch1Vrms,
      ch2Vpp,
      ch2Vrms,
      freq,
      phaseDeg,
      gainRatio,
      gainDb,
      calcSummary
    }
  };
}

/**
 * ============================================================================
 * DYNAMIC LAB CIRCUIT SCHEMATIC SVG RENDERER
 * ============================================================================
 */
function CircuitSchematicSvg({ expId, params, theme, smartboardMode }) {
  const strokeMain = theme.text;
  const strokeAccent = theme.accent;
  const ch1Col = theme.ch1;
  const ch2Col = theme.ch2;
  const mutedCol = theme.muted;

  const fontSize = smartboardMode ? 12 : 10.5;

  return (
    <svg
      viewBox="0 0 360 155"
      className="w-full h-36 sm:h-40 block"
      role="img"
      aria-label="Live Electronic Circuit Schematic"
    >
      {/* Background Subtle Frame */}
      <rect
        x="4"
        y="4"
        width="352"
        height="147"
        rx="10"
        fill={theme.screenBg}
        stroke={theme.border}
        strokeWidth="1.2"
      />

      {/* CH1 Input Probe Marker (Left) */}
      <circle cx="34" cy="78" r="5" fill={ch1Col} />
      <text
        x="34"
        y="62"
        textAnchor="middle"
        fill={ch1Col}
        fontSize={fontSize}
        fontWeight="800"
        fontFamily="monospace"
      >
        CH1 IN
      </text>

      {/* CH2 Output Probe Marker (Right) */}
      <circle cx="326" cy="78" r="5" fill={ch2Col} />
      <text
        x="326"
        y="62"
        textAnchor="middle"
        fill={ch2Col}
        fontSize={fontSize}
        fontWeight="800"
        fontFamily="monospace"
      >
        CH2 OUT
      </text>

      {/* Ground Bus at Bottom */}
      <line x1="34" y1="128" x2="326" y2="128" stroke={mutedCol} strokeWidth="1.5" />
      <line x1="172" y1="128" x2="188" y2="128" stroke={strokeMain} strokeWidth="2" />
      <line x1="175" y1="133" x2="185" y2="133" stroke={strokeMain} strokeWidth="1.8" />
      <line x1="178" y1="138" x2="182" y2="138" stroke={strokeMain} strokeWidth="1.5" />

      {/* UNIT 1: DIODE RECTIFIERS & CLIPPERS */}
      {expId === 'exp01' && (
        <g>
          {/* Series Diode 1N4007 */}
          <line x1="39" y1="78" x2="125" y2="78" stroke={strokeMain} strokeWidth="2" />
          <polygon
            points="125,65 125,91 153,78"
            fill={strokeAccent}
            fillOpacity="0.25"
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <line x1="153" y1="65" x2="153" y2="91" stroke={strokeAccent} strokeWidth="2.5" />
          <text
            x="139"
            y="54"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            1N4007 ({(params.vd ?? 0.7).toFixed(1)}V)
          </text>
          <line x1="153" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Shunt Load Resistor RL */}
          <line x1="245" y1="78" x2="245" y2="88" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="236"
            y="88"
            width="18"
            height="30"
            rx="3"
            fill={theme.panelAlt}
            stroke={strokeMain}
            strokeWidth="1.8"
          />
          <line x1="245" y1="118" x2="245" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="275"
            y="107"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            RL={(params.rl ?? 4.7).toFixed(1)}kΩ
          </text>
        </g>
      )}

      {expId === 'exp02' && (
        <g>
          {/* Bridge Rectifier Diamond */}
          <line x1="39" y1="78" x2="96" y2="78" stroke={strokeMain} strokeWidth="2" />
          <polygon
            points="132,46 168,78 132,110 96,78"
            fill={strokeAccent}
            fillOpacity="0.16"
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <text
            x="132"
            y="82"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            4×1N4007
          </text>
          <line x1="168" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Filter Capacitor C */}
          <line x1="212" y1="78" x2="212" y2="97" stroke={strokeMain} strokeWidth="2" />
          <line x1="200" y1="97" x2="224" y2="97" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="200" y1="105" x2="224" y2="105" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="212" y1="105" x2="212" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="194"
            y="119"
            textAnchor="end"
            fill={ch2Col}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            C={(params.cap ?? 12).toFixed(0)}µF
          </text>

          {/* Load Resistor RL */}
          <line x1="274" y1="78" x2="274" y2="88" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="266"
            y="88"
            width="16"
            height="28"
            rx="3"
            fill={theme.panelAlt}
            stroke={strokeMain}
            strokeWidth="1.8"
          />
          <line x1="274" y1="116" x2="274" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="290"
            y="106"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            RL={(params.rl ?? 2.2).toFixed(1)}k
          </text>
        </g>
      )}

      {expId === 'exp03' && (
        <g>
          <line x1="39" y1="78" x2="110" y2="78" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="110"
            y="69"
            width="44"
            height="18"
            rx="4"
            fill={theme.panelAlt}
            stroke={strokeMain}
            strokeWidth="1.8"
          />
          <text
            x="132"
            y="82"
            textAnchor="middle"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            1kΩ
          </text>
          <line x1="154" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Shunt Clipper / Clamper Branch */}
          <line x1="220" y1="78" x2="220" y2="90" stroke={strokeMain} strokeWidth="2" />
          <polygon
            points="209,90 231,90 220,108"
            fill={strokeAccent}
            fillOpacity="0.25"
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <line x1="209" y1="108" x2="231" y2="108" stroke={strokeAccent} strokeWidth="2.5" />
          <line x1="220" y1="108" x2="220" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="242"
            y="104"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            Vref={(params.vref ?? 2.0).toFixed(2)}V
          </text>
        </g>
      )}

      {/* UNIT 2: PASSIVE RC & RLC FILTERS */}
      {expId === 'exp04' && (
        <g>
          {/* Series Resistor R */}
          <line x1="39" y1="78" x2="105" y2="78" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="105"
            y="68"
            width="56"
            height="20"
            rx="4"
            fill={theme.panelAlt}
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <text
            x="133"
            y="82"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            R={(params.res ?? 1.0).toFixed(1)}kΩ
          </text>
          <line x1="161" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Shunt Capacitor C */}
          <line x1="236" y1="78" x2="236" y2="97" stroke={strokeMain} strokeWidth="2" />
          <line x1="222" y1="97" x2="250" y2="97" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="222" y1="105" x2="250" y2="105" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="236" y1="105" x2="236" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="258"
            y="105"
            fill={ch2Col}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            C={(params.cap ?? 0.1).toFixed(2)}µF
          </text>
        </g>
      )}

      {expId === 'exp05' && (
        <g>
          {/* Series Capacitor C */}
          <line x1="39" y1="78" x2="124" y2="78" stroke={strokeMain} strokeWidth="2" />
          <line x1="124" y1="64" x2="124" y2="92" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="133" y1="64" x2="133" y2="92" stroke={ch2Col} strokeWidth="2.8" />
          <text
            x="128"
            y="54"
            textAnchor="middle"
            fill={ch2Col}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            C={(params.cap ?? 0.1).toFixed(2)}µF
          </text>
          <line x1="133" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Shunt Resistor R */}
          <line x1="236" y1="78" x2="236" y2="88" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="227"
            y="88"
            width="18"
            height="30"
            rx="3"
            fill={theme.panelAlt}
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <line x1="236" y1="118" x2="236" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="254"
            y="107"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            R={(params.res ?? 1.0).toFixed(1)}kΩ
          </text>
        </g>
      )}

      {expId === 'exp06' && (
        <g>
          {/* Series L + C */}
          <line x1="39" y1="78" x2="78" y2="78" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="78"
            y="68"
            width="52"
            height="20"
            rx="8"
            fill={theme.panelAlt}
            stroke={strokeAccent}
            strokeWidth="2"
          />
          <text
            x="104"
            y="82"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            L={(params.ind ?? 10).toFixed(0)}mH
          </text>
          <line x1="130" y1="78" x2="156" y2="78" stroke={strokeMain} strokeWidth="2" />
          <line x1="156" y1="64" x2="156" y2="92" stroke={ch2Col} strokeWidth="2.8" />
          <line x1="164" y1="64" x2="164" y2="92" stroke={ch2Col} strokeWidth="2.8" />
          <text
            x="160"
            y="54"
            textAnchor="middle"
            fill={ch2Col}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            C={(params.cap ?? 0.25).toFixed(2)}µF
          </text>
          <line x1="164" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Output Resistor R */}
          <line x1="244" y1="78" x2="244" y2="88" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="235"
            y="88"
            width="18"
            height="30"
            rx="3"
            fill={theme.panelAlt}
            stroke={strokeMain}
            strokeWidth="1.8"
          />
          <line x1="244" y1="118" x2="244" y2="128" stroke={strokeMain} strokeWidth="2" />
          <text
            x="260"
            y="107"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            R={(params.res ?? 40).toFixed(0)}Ω
          </text>
        </g>
      )}

      {/* UNIT 3: IC 741 OP-AMP CIRCUITS */}
      {(expId === 'exp07' || expId === 'exp08') && (
        <g>
          {/* Input Resistor Rin */}
          <line x1="39" y1="78" x2="76" y2="78" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="76"
            y="69"
            width="46"
            height="18"
            rx="4"
            fill={theme.panelAlt}
            stroke={strokeMain}
            strokeWidth="1.8"
          />
          <text
            x="99"
            y="82"
            textAnchor="middle"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="700"
            fontFamily="monospace"
          >
            {expId === 'exp07'
              ? `${(params.rin ?? 2.0).toFixed(1)}k`
              : `${(params.res ?? 5.0).toFixed(1)}k`}
          </text>
          <line x1="122" y1="78" x2="155" y2="78" stroke={strokeMain} strokeWidth="2" />

          {/* Feedback Path (Rf or Cf) */}
          <line x1="138" y1="78" x2="138" y2="34" stroke={strokeAccent} strokeWidth="1.8" />
          <line x1="138" y1="34" x2="165" y2="34" stroke={strokeAccent} strokeWidth="1.8" />
          <rect
            x="165"
            y="24"
            width="54"
            height="20"
            rx="4"
            fill={theme.panelAlt}
            stroke={strokeAccent}
            strokeWidth="1.8"
          />
          <text
            x="192"
            y="38"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            {expId === 'exp07'
              ? `Rf=${(params.rf ?? 6.0).toFixed(0)}k`
              : `C=${(params.cap ?? 0.1).toFixed(2)}µ`}
          </text>
          <line x1="219" y1="34" x2="254" y2="34" stroke={strokeAccent} strokeWidth="1.8" />
          <line x1="254" y1="34" x2="254" y2="78" stroke={strokeAccent} strokeWidth="1.8" />

          {/* Op-Amp Triangle IC 741 */}
          <polygon
            points="155,54 155,108 232,81"
            fill={strokeAccent}
            fillOpacity="0.16"
            stroke={strokeAccent}
            strokeWidth="2.2"
          />
          <text
            x="184"
            y="84"
            textAnchor="middle"
            fill={strokeMain}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            IC 741
          </text>
          <line x1="232" y1="81" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />
        </g>
      )}

      {/* UNIT 4: AM & DIGITAL MODULATION BLOCK DIAGRAMS */}
      {(expId === 'exp09' || expId === 'exp10') && (
        <g>
          <line x1="39" y1="78" x2="112" y2="78" stroke={strokeMain} strokeWidth="2" />
          <rect
            x="112"
            y="50"
            width="136"
            height="56"
            rx="10"
            fill={strokeAccent}
            fillOpacity="0.16"
            stroke={strokeAccent}
            strokeWidth="2.2"
          />
          <text
            x="180"
            y="74"
            textAnchor="middle"
            fill={strokeAccent}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="monospace"
          >
            {expId === 'exp09' ? 'AM BALANCED MOD' : 'DIGITAL RF KEYER'}
          </text>
          <text
            x="180"
            y="92"
            textAnchor="middle"
            fill={strokeMain}
            fontSize={fontSize - 1}
            fontWeight="700"
            fontFamily="monospace"
          >
            {expId === 'exp09'
              ? `m = ${(params.modIndex ?? 0.8).toFixed(2)}`
              : ['ASK', 'FSK', 'BPSK'][Math.round(params.scheme ?? 2)]}
          </text>
          <line x1="248" y1="78" x2="321" y2="78" stroke={strokeMain} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

/**
 * ============================================================================
 * MAIN REACT COMPONENT: SCOPELAB DSO VIRTUAL LAB
 * ============================================================================
 */
export default function App() {
  // Persistent Theme & Smartboard Mode
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('scopelab_theme');
      return saved && SCOPE_THEMES[saved] ? saved : 'midnight';
    } catch {
      return 'midnight';
    }
  });

  const [smartboardMode, setSmartboardMode] = useState(() => {
    try {
      return localStorage.getItem('scopelab_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showQuickBanner, setShowQuickBanner] = useState(() => {
    try {
      return localStorage.getItem('scopelab_banner_dismissed') !== 'true';
    } catch {
      return true;
    }
  });

  // Active Experiment & Circuit Component Sliders (Start on Exp 02 so live AC + DC ripple appear immediately)
  const [activeExpId, setActiveExpId] = useState('exp02');
  const [paramValues, setParamValues] = useState(() => {
    const initial = {};
    SYLLABUS_EXPERIMENTS.forEach((exp) => {
      exp.params.forEach((p) => {
        initial[`${exp.id}_${p.key}`] = p.defaultVal;
      });
    });
    return initial;
  });

  // Function Generator Controls
  const [waveType, setWaveType] = useState('sine');
  const [freqHz, setFreqHz] = useState(60);
  const [peakAmp, setPeakAmp] = useState(6.0);
  const [dcOffset, setDcOffset] = useState(0.0);

  // DSO Scope Controls
  const [displayMode, setDisplayMode] = useState('yt'); // 'yt' | 'fft' | 'xy'
  const [ch1Enabled, setCh1Enabled] = useState(true);
  const [ch2Enabled, setCh2Enabled] = useState(true);
  const [ch1VoltsDiv, setCh1VoltsDiv] = useState(2.0);
  const [ch2VoltsDiv, setCh2VoltsDiv] = useState(2.0);
  const [timeDivMs, setTimeDivMs] = useState(5.0);
  const [triggerLevel, setTriggerLevel] = useState(0.0);
  const [isRunning, setIsRunning] = useState(true);
  const [singlePulse, setSinglePulse] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  // Responsive Mobile Tab & Instructions Modal
  const [mobileTab, setMobileTab] = useState('scope'); // 'scope' | 'controls' | 'theory' | 'measure'
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // Live Pointer Cursor on Oscilloscope Screen
  const [cursorReadout, setCursorReadout] = useState(null);

  // Refs for 60FPS High-DPI Canvas & Web Audio
  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const audioRef = useRef(null);
  const phaseScrollRef = useRef(0);

  if (!audioRef.current) {
    audioRef.current = new ScopeAudioSynth();
  }

  useEffect(() => {
    try {
      localStorage.setItem('scopelab_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  useEffect(() => {
    try {
      localStorage.setItem('scopelab_smartboard', String(smartboardMode));
    } catch {
      // Ignore storage errors
    }
  }, [smartboardMode]);

  useEffect(() => {
    audioRef.current?.update(soundOn, freqHz, waveType, isRunning);
  }, [soundOn, freqHz, waveType, isRunning]);

  useEffect(() => {
    return () => audioRef.current?.dispose();
  }, []);

  const theme = SCOPE_THEMES[themeKey] || SCOPE_THEMES.midnight;

  const activeExp = useMemo(
    () => SYLLABUS_EXPERIMENTS.find((e) => e.id === activeExpId) || SYLLABUS_EXPERIMENTS[1],
    [activeExpId]
  );

  // Extract current experiment's active parameter dictionary
  const currentExpParams = useMemo(() => {
    const obj = {};
    activeExp.params.forEach((p) => {
      obj[p.key] = paramValues[`${activeExp.id}_${p.key}`] ?? p.defaultVal;
    });
    return obj;
  }, [activeExp, paramValues]);

  // Select a Syllabus Experiment & configure optimal Function Generator & DSO scales
  const selectExperiment = useCallback((expId) => {
    const exp = SYLLABUS_EXPERIMENTS.find((e) => e.id === expId) || SYLLABUS_EXPERIMENTS[0];
    setActiveExpId(exp.id);
    setWaveType(exp.defaultWave);
    setFreqHz(exp.defaultFreq);
    setPeakAmp(exp.defaultAmp);
    setDcOffset(exp.defaultOffset);
    setIsRunning(true);

    // Auto-frame Time/Div and Volts/Div for crisp classroom display
    const periodMs = 1000 / Math.max(1, exp.defaultFreq);
    const targetTimeDiv = (periodMs * 3.2) / 10;
    const bestTime =
      TIME_PER_DIV_MS_STEPS.find((s) => s >= targetTimeDiv) ||
      TIME_PER_DIV_MS_STEPS[TIME_PER_DIV_MS_STEPS.length - 1];
    setTimeDivMs(bestTime);

    const bestV =
      VOLTS_PER_DIV_STEPS.find((v) => v * 3.2 >= exp.defaultAmp) ||
      VOLTS_PER_DIV_STEPS[VOLTS_PER_DIV_STEPS.length - 1];
    setCh1VoltsDiv(bestV);
    setCh2VoltsDiv(bestV);
  }, []);

  // AUTOSET: Automatically scales Time/Div, CH1 Volts/Div, and CH2 Volts/Div to fit screen
  const handleAutoset = useCallback(() => {
    const periodMs = 1000 / Math.max(1, freqHz);
    const idealTimeDiv = (periodMs * 3.0) / 10;
    const bestTime =
      TIME_PER_DIV_MS_STEPS.find((s) => s >= idealTimeDiv) ||
      TIME_PER_DIV_MS_STEPS[TIME_PER_DIV_MS_STEPS.length - 1];
    setTimeDivMs(bestTime);

    const spanSec = (bestTime / 1000) * 10;
    const sim = simulateExperimentSignals({
      expId: activeExp.id,
      waveType,
      freq: freqHz,
      amp: peakAmp,
      offset: dcOffset,
      params: currentExpParams,
      timeSpanSec: spanSec,
      phaseOffsetSec: 0,
      numSamples: 256
    });

    const maxV1 = Math.max(0.5, sim.metrics.ch1Vpp * 0.65);
    const maxV2 = Math.max(0.5, sim.metrics.ch2Vpp * 0.65);
    const bestV1 =
      VOLTS_PER_DIV_STEPS.find((v) => v * 3.4 >= maxV1) ||
      VOLTS_PER_DIV_STEPS[VOLTS_PER_DIV_STEPS.length - 1];
    const bestV2 =
      VOLTS_PER_DIV_STEPS.find((v) => v * 3.4 >= maxV2) ||
      VOLTS_PER_DIV_STEPS[VOLTS_PER_DIV_STEPS.length - 1];
    setCh1VoltsDiv(bestV1);
    setCh2VoltsDiv(bestV2);
    setTriggerLevel(dcOffset);
  }, [activeExp.id, freqHz, waveType, peakAmp, dcOffset, currentExpParams]);

  // Download High-DPI Oscilloscope Screen PNG
  const handleSaveScopePng = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `ScopeLab_DSO_${activeExp.id.toUpperCase()}_${displayMode.toUpperCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [activeExp.id, displayMode]);

  // Precompute steady metrics for Right Measurements & Theory Panels
  const steadySimulation = useMemo(() => {
    const timeSpanSec = (timeDivMs / 1000) * 10;
    return simulateExperimentSignals({
      expId: activeExp.id,
      waveType,
      freq: freqHz,
      amp: peakAmp,
      offset: dcOffset,
      params: currentExpParams,
      timeSpanSec,
      phaseOffsetSec: 0,
      numSamples: 512
    });
  }, [activeExp.id, waveType, freqHz, peakAmp, dcOffset, currentExpParams, timeDivMs]);

  /**
   * ==========================================================================
   * 60FPS HIGH-DPI HTML5 OSCILLOSCOPE CANVAS RENDER LOOP
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (isRunning) {
        // Gentle real-time sweep drift for live oscilloscope feel
        phaseScrollRef.current += dt * 0.35;
      }

      const canvas = canvasRef.current;
      const wrap = canvasWrapRef.current;
      if (canvas && wrap) {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(260, Math.floor(rect.width));
        const height = Math.max(200, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // 1. Oscilloscope Phosphor Background
          ctx.fillStyle = theme.screenBg;
          ctx.fillRect(0, 0, width, height);

          const padL = width < 480 ? 34 : 46;
          const padR = 14;
          const padT = 26;
          const padB = 26;
          const plotW = Math.max(120, width - padL - padR);
          const plotH = Math.max(100, height - padT - padB);

          // 2. Authentic 10x8 Division Graticule Grid
          const cols = 10;
          const rows = 8;
          for (let c = 0; c <= cols; c++) {
            const gx = padL + (c / cols) * plotW;
            ctx.strokeStyle = c === 5 ? theme.gridCenter : theme.gridLine;
            ctx.lineWidth = c === 5 ? 1.4 : 1;
            ctx.beginPath();
            ctx.moveTo(gx, padT);
            ctx.lineTo(gx, padT + plotH);
            ctx.stroke();
          }

          for (let r = 0; r <= rows; r++) {
            const gy = padT + (r / rows) * plotH;
            ctx.strokeStyle = r === 4 ? theme.gridCenter : theme.gridLine;
            ctx.lineWidth = r === 4 ? 1.4 : 1;
            ctx.beginPath();
            ctx.moveTo(padL, gy);
            ctx.lineTo(padL + plotW, gy);
            ctx.stroke();
          }

          // Center cross tick marks
          ctx.strokeStyle = theme.gridCenter;
          ctx.lineWidth = 1;
          const midX = padL + plotW / 2;
          const midY = padT + plotH / 2;
          for (let tIdx = 1; tIdx < 50; tIdx++) {
            const tx = padL + (tIdx / 50) * plotW;
            ctx.beginPath();
            ctx.moveTo(tx, midY - 3);
            ctx.lineTo(tx, midY + 3);
            ctx.stroke();
          }
          for (let tIdx = 1; tIdx < 40; tIdx++) {
            const ty = padT + (tIdx / 40) * plotH;
            ctx.beginPath();
            ctx.moveTo(midX - 3, ty);
            ctx.lineTo(midX + 3, ty);
            ctx.stroke();
          }

          // Simulate current frame signals
          const timeSpanSec = (timeDivMs / 1000) * 10;
          const phaseOffsetSec =
            activeExp.id === 'exp10'
              ? 0
              : (phaseScrollRef.current % 1) / Math.max(1, freqHz);

          const sim = simulateExperimentSignals({
            expId: activeExp.id,
            waveType,
            freq: freqHz,
            amp: peakAmp,
            offset: dcOffset,
            params: currentExpParams,
            timeSpanSec,
            phaseOffsetSec,
            numSamples: 512
          });

          const traceWidth = smartboardMode ? 3.2 : 2.2;

          if (displayMode === 'yt') {
            // ================================================================
            // MODE 1: Y-T TIME DOMAIN DUAL-CHANNEL TRACE
            // ================================================================
            const voltsToY = (volts, voltsPerDiv) => {
              const divsFromCenter = volts / Math.max(0.05, voltsPerDiv);
              return midY - (divsFromCenter / 4) * (plotH / 2);
            };

            // Trigger Level Horizontal Dashed Guide
            const trigY = Math.max(
              padT,
              Math.min(padT + plotH, voltsToY(triggerLevel, ch1VoltsDiv))
            );
            ctx.save();
            ctx.strokeStyle = theme.ch1;
            ctx.globalAlpha = 0.45;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(padL, trigY);
            ctx.lineTo(padL + plotW, trigY);
            ctx.stroke();
            ctx.restore();

            // Clip waveform drawing inside graticule box
            ctx.save();
            ctx.beginPath();
            ctx.rect(padL, padT, plotW, plotH);
            ctx.clip();

            // Draw CH1 (Yellow)
            if (ch1Enabled) {
              ctx.save();
              ctx.strokeStyle = theme.ch1;
              ctx.shadowColor = theme.ch1Glow;
              ctx.shadowBlur = smartboardMode ? 10 : 6;
              ctx.lineWidth = traceWidth;
              ctx.beginPath();
              for (let i = 0; i < sim.ch1.length; i++) {
                const px = padL + (i / (sim.ch1.length - 1)) * plotW;
                const py = voltsToY(sim.ch1[i], ch1VoltsDiv);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();
              ctx.restore();
            }

            // Draw CH2 (Cyan)
            if (ch2Enabled) {
              ctx.save();
              ctx.strokeStyle = theme.ch2;
              ctx.shadowColor = theme.ch2Glow;
              ctx.shadowBlur = smartboardMode ? 10 : 6;
              ctx.lineWidth = traceWidth;
              ctx.beginPath();
              for (let i = 0; i < sim.ch2.length; i++) {
                const px = padL + (i / (sim.ch2.length - 1)) * plotW;
                const py = voltsToY(sim.ch2[i], ch2VoltsDiv);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();
              ctx.restore();
            }

            ctx.restore();

            // Left Voltage Axis Labels
            ctx.fillStyle = theme.muted;
            ctx.font = smartboardMode
              ? '700 11px ui-monospace, SFMono-Regular, Menlo, monospace'
              : '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(`+${(ch1VoltsDiv * 4).toFixed(1)}V`, padL - 5, padT + 4);
            ctx.fillText(`0V`, padL - 5, midY);
            ctx.fillText(`-${(ch1VoltsDiv * 4).toFixed(1)}V`, padL - 5, padT + plotH - 4);
          } else if (displayMode === 'fft') {
            // ================================================================
            // MODE 2: FFT SPECTRUM ANALYZER (FREQUENCY DOMAIN)
            // ================================================================
            const sampleRate = 512 / Math.max(1e-6, timeSpanSec);
            const nyquist = sampleRate / 2;
            const mags1 = computeFftMagnitudes(sim.ch1);
            const mags2 = computeFftMagnitudes(sim.ch2);

            const maxBins = Math.min(64, mags1.length);
            const maxFreqShown = (maxBins / mags1.length) * nyquist;
            const maxRefV = Math.max(1, ch1VoltsDiv * 3.5, ch2VoltsDiv * 3.5);

            ctx.save();
            ctx.beginPath();
            ctx.rect(padL, padT, plotW, plotH);
            ctx.clip();

            const binW = plotW / maxBins;
            let peakBin2 = 1;
            let peakVal2 = 0;

            for (let b = 0; b < maxBins; b++) {
              const bx = padL + b * binW;
              if (mags2[b] > peakVal2 && b > 0) {
                peakVal2 = mags2[b];
                peakBin2 = b;
              }

              if (ch1Enabled) {
                const h1 = Math.min(plotH, (mags1[b] / maxRefV) * plotH * 0.9);
                ctx.fillStyle = theme.ch1;
                ctx.globalAlpha = 0.55;
                ctx.fillRect(bx + 1, padT + plotH - h1, Math.max(2, binW * 0.45), h1);
              }
              if (ch2Enabled) {
                const h2 = Math.min(plotH, (mags2[b] / maxRefV) * plotH * 0.9);
                ctx.fillStyle = theme.ch2;
                ctx.globalAlpha = 0.85;
                ctx.fillRect(
                  bx + binW * 0.45,
                  padT + plotH - h2,
                  Math.max(2, binW * 0.45),
                  h2
                );
              }
            }
            ctx.globalAlpha = 1;

            // Annotate Fundamental Peak Frequency
            const peakFreqHz = (peakBin2 / mags2.length) * nyquist;
            const peakPx = padL + (peakBin2 + 0.5) * binW;
            const peakPy = Math.max(
              padT + 18,
              padT + plotH - Math.min(plotH, (peakVal2 / maxRefV) * plotH * 0.9) - 8
            );
            ctx.fillStyle = theme.ch2;
            ctx.font = '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(
              `PEAK: ${peakFreqHz >= 1000 ? `${(peakFreqHz / 1000).toFixed(2)} kHz` : `${peakFreqHz.toFixed(0)} Hz`}`,
              Math.min(padL + plotW - 45, Math.max(padL + 45, peakPx)),
              peakPy
            );

            ctx.restore();

            // Frequency Axis Labels
            ctx.fillStyle = theme.muted;
            ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'left';
            ctx.fillText('0 Hz', padL, padT + plotH + 14);
            ctx.textAlign = 'right';
            ctx.fillText(
              maxFreqShown >= 1000
                ? `${(maxFreqShown / 1000).toFixed(1)} kHz`
                : `${maxFreqShown.toFixed(0)} Hz`,
              padL + plotW,
              padT + plotH + 14
            );
          } else {
            // ================================================================
            // MODE 3: X-Y LISSAJOUS PHASE & FREQUENCY PORTRAIT
            // ================================================================
            ctx.save();
            ctx.beginPath();
            ctx.rect(padL, padT, plotW, plotH);
            ctx.clip();

            const radiusX = plotW * 0.42;
            const radiusY = plotH * 0.42;
            const scaleX = radiusX / Math.max(0.2, ch1VoltsDiv * 3.2);
            const scaleY = radiusY / Math.max(0.2, ch2VoltsDiv * 3.2);

            ctx.strokeStyle = theme.ch2;
            ctx.shadowColor = theme.ch2Glow;
            ctx.shadowBlur = 10;
            ctx.lineWidth = traceWidth + 0.4;
            ctx.beginPath();

            let lastLx = midX;
            let lastLy = midY;
            for (let i = 0; i < sim.ch1.length; i++) {
              const lx = midX + sim.ch1[i] * scaleX;
              const ly = midY - sim.ch2[i] * scaleY;
              if (i === 0) ctx.moveTo(lx, ly);
              else ctx.lineTo(lx, ly);
              lastLx = lx;
              lastLy = ly;
            }
            ctx.stroke();

            // Glowing live beam dot
            ctx.fillStyle = theme.ch1;
            ctx.shadowColor = theme.ch1Glow;
            ctx.beginPath();
            ctx.arc(lastLx, lastLy, 4.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            ctx.fillStyle = theme.muted;
            ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(
              `X-AXIS: CH1 (${ch1VoltsDiv}V/div)   vs   Y-AXIS: CH2 (${ch2VoltsDiv}V/div)`,
              midX,
              padT + plotH + 14
            );
          }

          // Top Graticule Status Bar Overlay
          ctx.font = smartboardMode
            ? '800 12px ui-monospace, SFMono-Regular, Menlo, monospace'
            : '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.fillStyle = theme.ch1;
          ctx.fillText(`CH1: ${ch1VoltsDiv.toFixed(1)}V/div`, padL, 14);

          ctx.fillStyle = theme.ch2;
          ctx.fillText(`CH2: ${ch2VoltsDiv.toFixed(1)}V/div`, padL + (width < 460 ? 105 : 135), 14);

          ctx.textAlign = 'right';
          ctx.fillStyle = theme.text;
          ctx.fillText(
            `${displayMode === 'yt' ? `TIME: ${timeDivMs}ms/div` : displayMode === 'fft' ? 'FFT SPECTRUM' : 'X-Y LISSAJOUS'} • ${isRunning ? 'RUN' : 'STOP'}`,
            padL + plotW,
            14
          );

          // Bottom Graticule Scale Readout for Y-T mode
          if (displayMode === 'yt') {
            ctx.fillStyle = theme.muted;
            ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'left';
            ctx.fillText('0.0 ms', padL, padT + plotH + 14);
            ctx.textAlign = 'right';
            ctx.fillText(`${(timeDivMs * 10).toFixed(2)} ms`, padL + plotW, padT + plotH + 14);
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    theme,
    smartboardMode,
    activeExp.id,
    waveType,
    freqHz,
    peakAmp,
    dcOffset,
    currentExpParams,
    displayMode,
    ch1Enabled,
    ch2Enabled,
    ch1VoltsDiv,
    ch2VoltsDiv,
    timeDivMs,
    triggerLevel,
    isRunning,
    singlePulse
  ]);

  // Interactive Pointer Cursor Inspection on Oscilloscope Screen
  const handleCanvasPointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) {
      setCursorReadout(null);
      return;
    }
    const timeMs = relX * timeDivMs * 10;
    const voltsCh1 = (0.5 - relY) * 8 * ch1VoltsDiv;
    setCursorReadout({
      timeMs: timeMs.toFixed(2),
      volts: voltsCh1.toFixed(2)
    });
  };

  const dismissBanner = () => {
    setShowQuickBanner(false);
    try {
      localStorage.setItem('scopelab_banner_dismissed', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-dvh w-screen overflow-hidden flex flex-col font-sans select-none"
    >
      {/* ====================================================================
          TOP HEADER BAR (BRAND, DSO RUN/STOP/SINGLE/AUTOSET/PNG, SMARTBOARD)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-13 shrink-0 border-b px-2.5 sm:px-4 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Activity className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-bold tracking-tight">ScopeLab DSO</span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold hidden sm:inline"
              >
                100 MHz
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10.5px] hidden md:block">
              Oscilloscope, Analog Electronics &amp; Signals Virtual Lab
            </div>
          </div>
        </div>

        {/* DSO Trigger & Capture Cluster */}
        <div
          style={{
            backgroundColor: theme.panelAlt,
            borderColor: theme.border
          }}
          className="flex items-center gap-1 p-1 rounded-lg border shrink-0"
        >
          <button
            type="button"
            onClick={() => setIsRunning((r) => !r)}
            style={{
              backgroundColor: isRunning ? '#16A34A' : '#DC2626',
              color: '#FFFFFF'
            }}
            className="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'RUN' : 'STOP'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              phaseScrollRef.current += 0.12;
              setSinglePulse((s) => s + 1);
              setIsRunning(false);
            }}
            title="Capture Single Trigger Sweep"
            style={{ color: theme.text }}
            className="px-2 py-1 rounded text-[11px] font-bold hover:opacity-80 hidden sm:inline"
          >
            SINGLE
          </button>

          <button
            type="button"
            onClick={handleAutoset}
            title="Auto-scale Time/Div and Volts/Div to fit signal"
            style={{
              backgroundColor: theme.accentSoft,
              color: theme.accent
            }}
            className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>AUTOSET</span>
          </button>

          <button
            type="button"
            onClick={handleSaveScopePng}
            title="Download Oscilloscope Screen PNG"
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border,
              color: theme.text
            }}
            className="px-2 py-1 rounded border text-[11px] font-bold flex items-center gap-1 hover:opacity-90 hidden md:flex"
          >
            <Download className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            <span>Save Scope PNG</span>
          </button>
        </div>

        {/* Right Controls: Smartboard Mode, Themes, Audio, Instructions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSmartboardMode((s) => !s)}
            title="Enlarge traces, graticule labels & fonts for classroom smartboards"
            style={{
              backgroundColor: smartboardMode ? theme.accent : theme.panelAlt,
              borderColor: smartboardMode ? theme.accent : theme.border,
              color: smartboardMode ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Smartboard Mode</span>
          </button>

          {/* 4 Theme Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-lg border"
          >
            {Object.values(SCOPE_THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.isLight ? '#FFFFFF' : t.ch2,
                  borderColor: t.isLight ? '#0284C7' : 'transparent',
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-4 h-4 rounded-xs border transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Web Audio Synthesizer Toggle (Muted by Default) */}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            title="Toggle Signal Audio Tone"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-lg border hidden sm:flex"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Built-In Lab Guide Button */}
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Instructions</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MOBILE / TABLET TAB SWITCHER (<lg SCREENS ONLY)
      ==================================================================== */}
      <nav
        style={{
          backgroundColor: theme.panelAlt,
          borderColor: theme.border
        }}
        className="lg:hidden shrink-0 border-b px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {[
          { id: 'scope', label: '1. DSO Screen', icon: Activity },
          { id: 'controls', label: '2. Controls & Labs', icon: Sliders },
          { id: 'theory', label: '3. Circuit & Theory', icon: Cpu },
          { id: 'measure', label: '4. Measurements', icon: Eye }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? theme.accent : theme.panel,
                color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text,
                borderColor: active ? theme.accent : theme.border
              }}
              className="py-1.5 px-1 rounded-md border text-[11px] font-bold flex items-center justify-center gap-1 truncate"
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MAIN 3-ZONE VIRTUAL LAB WORKSPACE
      ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* ==================================================================
            ZONE 1: LEFT SYLLABUS EXPERIMENTS (10) & CIRCUIT COMPONENT SLIDERS
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'controls' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-r flex-col overflow-hidden`}
        >
          {/* Interactive Circuit Component Sliders (Always Visible at Top of Left Panel) */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="p-3 border-b shrink-0 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
                <Sliders className="w-3.5 h-3.5" />
                <span>Circuit Component Knobs</span>
              </div>
              <button
                type="button"
                onClick={() => selectExperiment(activeExp.id)}
                title="Reset Experiment Parameters"
                style={{ color: theme.muted }}
                className="text-[10.5px] font-bold flex items-center gap-1 hover:opacity-80"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {activeExp.params.map((p) => {
              const stateKey = `${activeExp.id}_${p.key}`;
              const val = paramValues[stateKey] ?? p.defaultVal;
              return (
                <div key={p.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{p.label}</span>
                    <span
                      style={{ color: theme.accent }}
                      className="font-mono font-bold tabular-nums"
                    >
                      {p.options
                        ? p.options[Math.round(val)] || val
                        : `${Number(val).toFixed(p.step < 0.1 ? 2 : p.step < 1 ? 1 : 0)} ${p.unit}`}
                    </span>
                  </div>
                  {p.options ? (
                    <div className="grid grid-cols-3 gap-1">
                      {p.options.map((optLabel, idx) => {
                        const selected = Math.round(val) === idx;
                        return (
                          <button
                            key={optLabel}
                            type="button"
                            onClick={() =>
                              setParamValues((prev) => ({ ...prev, [stateKey]: idx }))
                            }
                            style={{
                              backgroundColor: selected ? theme.accent : theme.panel,
                              color: selected
                                ? theme.isLight
                                  ? '#FFFFFF'
                                  : theme.bg
                                : theme.text,
                              borderColor: selected ? theme.accent : theme.border
                            }}
                            className="py-1 px-1.5 rounded border text-[10px] font-bold truncate"
                          >
                            {optLabel.split(' ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      type="range"
                      min={p.min}
                      max={p.max}
                      step={p.step}
                      value={val}
                      onChange={(e) =>
                        setParamValues((prev) => ({
                          ...prev,
                          [stateKey]: parseFloat(e.target.value)
                        }))
                      }
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* 10 Pre-Built Syllabus Lab Experiments List */}
          <div
            style={{ borderColor: theme.border, color: theme.muted }}
            className="px-3 py-1.5 border-b text-[10.5px] font-bold flex items-center justify-between shrink-0"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>SYLLABUS LAB EXPERIMENTS (10)</span>
            </span>
            <span>4 UNITS</span>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {SYLLABUS_EXPERIMENTS.map((exp, idx) => {
              const isSelected = exp.id === activeExpId;
              const showUnitBanner =
                idx === 0 || SYLLABUS_EXPERIMENTS[idx - 1].unit !== exp.unit;
              return (
                <React.Fragment key={exp.id}>
                  {showUnitBanner && (
                    <div
                      style={{ color: theme.accent }}
                      className="text-[10.5px] font-extrabold uppercase tracking-wider pt-1 px-1"
                    >
                      {exp.unit}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      selectExperiment(exp.id);
                      setMobileTab('scope');
                    }}
                    style={{
                      backgroundColor: isSelected ? theme.accentSoft : theme.panelAlt,
                      borderColor: isSelected ? theme.accent : theme.border,
                      color: isSelected ? theme.accent : theme.text
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl border transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-bold leading-snug">{exp.title}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </aside>

        {/* ==================================================================
            ZONE 2: CENTER HIGH-DPI DSO SCREEN + FUNCTION GENERATOR DECK
        ================================================================== */}
        <main
          className={`${
            mobileTab === 'scope' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden`}
        >
          {/* DSO Display Mode & Vertical/Horizontal Scale Controls Strip */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="shrink-0 border-b px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]"
          >
            {/* 3 DSO Display Modes: Y-T Time Domain, FFT Spectrum, X-Y Lissajous */}
            <div
              style={{
                backgroundColor: theme.panel,
                borderColor: theme.border
              }}
              className="flex items-center gap-1 p-0.5 rounded-lg border"
            >
              {[
                { id: 'yt', label: 'Y-T Time Domain' },
                { id: 'fft', label: 'FFT Spectrum' },
                { id: 'xy', label: 'X-Y Lissajous' }
              ].map((m) => {
                const active = displayMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDisplayMode(m.id)}
                    style={{
                      backgroundColor: active ? theme.accent : 'transparent',
                      color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
                    }}
                    className="px-2 py-1 rounded text-[11px] font-bold transition-colors"
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            {/* CH1 / CH2 Toggle & Volts/Div + Time/Div Selectors */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCh1Enabled((v) => !v)}
                style={{
                  backgroundColor: ch1Enabled ? 'rgba(250, 204, 21, 0.18)' : theme.panel,
                  borderColor: ch1Enabled ? theme.ch1 : theme.border,
                  color: ch1Enabled ? theme.ch1 : theme.muted
                }}
                className="px-2 py-1 rounded border font-mono font-bold"
              >
                CH1 {ch1Enabled ? 'ON' : 'OFF'}
              </button>

              <select
                value={ch1VoltsDiv}
                onChange={(e) => setCh1VoltsDiv(parseFloat(e.target.value))}
                aria-label="CH1 Volts per Division"
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.ch1
                }}
                className="px-1.5 py-1 rounded border font-mono font-bold focus:outline-none"
              >
                {VOLTS_PER_DIV_STEPS.map((v) => (
                  <option key={v} value={v}>
                    {v.toFixed(1)}V/div
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setCh2Enabled((v) => !v)}
                style={{
                  backgroundColor: ch2Enabled ? 'rgba(56, 189, 248, 0.18)' : theme.panel,
                  borderColor: ch2Enabled ? theme.ch2 : theme.border,
                  color: ch2Enabled ? theme.ch2 : theme.muted
                }}
                className="px-2 py-1 rounded border font-mono font-bold"
              >
                CH2 {ch2Enabled ? 'ON' : 'OFF'}
              </button>

              <select
                value={ch2VoltsDiv}
                onChange={(e) => setCh2VoltsDiv(parseFloat(e.target.value))}
                aria-label="CH2 Volts per Division"
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.ch2
                }}
                className="px-1.5 py-1 rounded border font-mono font-bold focus:outline-none"
              >
                {VOLTS_PER_DIV_STEPS.map((v) => (
                  <option key={v} value={v}>
                    {v.toFixed(1)}V/div
                  </option>
                ))}
              </select>

              <select
                value={timeDivMs}
                onChange={(e) => setTimeDivMs(parseFloat(e.target.value))}
                aria-label="Time per Division"
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="px-1.5 py-1 rounded border font-mono font-bold focus:outline-none"
              >
                {TIME_PER_DIV_MS_STEPS.map((ms) => (
                  <option key={ms} value={ms}>
                    {ms}ms/div
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 60fps High-DPI Oscilloscope Canvas */}
          <div
            ref={canvasWrapRef}
            onPointerMove={handleCanvasPointerMove}
            onPointerLeave={() => setCursorReadout(null)}
            className="relative flex-1 min-h-0 overflow-hidden cursor-crosshair"
          >
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Dismissible Classroom Quick-Start Banner */}
            {showQuickBanner && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.accent
                }}
                className="absolute top-7 left-3 right-3 sm:right-auto sm:max-w-xl px-3 py-2 rounded-xl border shadow-lg flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <span className="truncate">
                    Adjust <strong>Filter Capacitor C</strong> or{' '}
                    <strong>Input Frequency</strong> to watch <strong>CH2 (Cyan)</strong> respond
                    live!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={dismissBanner}
                  style={{ color: theme.muted }}
                  className="p-1 rounded hover:opacity-80 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Live Pointer Cursor Voltage/Time Readout */}
            {cursorReadout && displayMode === 'yt' && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="absolute bottom-7 right-3 px-2.5 py-1 rounded-lg border font-mono text-[10.5px] font-bold pointer-events-none"
              >
                Cursor: t = {cursorReadout.timeMs} ms • V = {cursorReadout.volts} V
              </div>
            )}
          </div>

          {/* ================================================================
              BOTTOM FUNCTION GENERATOR CONTROL DECK
          ================================================================ */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="shrink-0 border-t px-3 py-2.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.ch1 }}>
                <Radio className="w-3.5 h-3.5" />
                <span>Function Generator (CH1 Source)</span>
              </div>

              {/* Waveform Selector Buttons */}
              <div className="flex items-center gap-1">
                {[
                  { id: 'sine', label: 'Sine' },
                  { id: 'square', label: 'Square' },
                  { id: 'triangle', label: 'Triangle' },
                  { id: 'sawtooth', label: 'Sawtooth' }
                ].map((w) => {
                  const active = waveType === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWaveType(w.id)}
                      style={{
                        backgroundColor: active ? theme.ch1 : theme.panelAlt,
                        color: active ? '#05090E' : theme.text,
                        borderColor: active ? theme.ch1 : theme.border
                      }}
                      className="px-2 py-0.5 rounded border text-[11px] font-bold"
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequency, Peak Amplitude, DC Offset & Trigger Sliders */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
              <div className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span style={{ color: theme.muted }}>Freq (Hz)</span>
                  <span style={{ color: theme.ch1 }} className="font-mono tabular-nums">
                    {freqHz >= 1000 ? `${(freqHz / 1000).toFixed(2)}k` : `${freqHz}Hz`}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="5000"
                  step="10"
                  value={freqHz}
                  onChange={(e) => setFreqHz(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span style={{ color: theme.muted }}>Amplitude</span>
                  <span style={{ color: theme.ch1 }} className="font-mono tabular-nums">
                    {peakAmp.toFixed(1)} Vp
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={peakAmp}
                  onChange={(e) => setPeakAmp(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span style={{ color: theme.muted }}>DC Offset</span>
                  <span style={{ color: theme.text }} className="font-mono tabular-nums">
                    {dcOffset >= 0 ? `+${dcOffset.toFixed(1)}V` : `${dcOffset.toFixed(1)}V`}
                  </span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.5"
                  value={dcOffset}
                  onChange={(e) => setDcOffset(parseFloat(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span style={{ color: theme.muted }}>Trigger Lvl</span>
                  <span style={{ color: theme.accent }} className="font-mono tabular-nums">
                    {triggerLevel.toFixed(1)} V
                  </span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="6"
                  step="0.5"
                  value={triggerLevel}
                  onChange={(e) => setTriggerLevel(parseFloat(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </main>

        {/* ==================================================================
            ZONE 3: RIGHT LIVE SCHEMATIC, REAL-TIME MEASUREMENTS & THEORY PANEL
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'theory' || mobileTab === 'measure' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-l flex-col overflow-hidden`}
        >
          {/* Right Header */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="h-10 shrink-0 border-b px-3 flex items-center justify-between text-xs font-bold"
          >
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>Circuit Schematic, Metrics &amp; Theory</span>
            </div>
            <span
              style={{
                backgroundColor: theme.accentSoft,
                color: theme.accent
              }}
              className="px-2 py-0.5 rounded text-[10px] font-bold"
            >
              {activeExp.id.toUpperCase()}
            </span>
          </div>

          <div
            className={`flex-1 overflow-y-auto p-3 space-y-3 ${
              smartboardMode ? 'text-sm' : 'text-xs'
            }`}
          >
            {/* 1. Dynamic SVG Circuit Schematic */}
            <div
              className={`${
                mobileTab === 'measure' ? 'hidden lg:block' : 'block'
              } space-y-1`}
            >
              <div style={{ color: theme.muted }} className="text-[10.5px] font-bold">
                LIVE CIRCUIT SCHEMATIC &amp; PROBE POINTS
              </div>
              <CircuitSchematicSvg
                expId={activeExp.id}
                params={currentExpParams}
                theme={theme}
                smartboardMode={smartboardMode}
              />
            </div>

            {/* 2. Real-Time Oscilloscope Measurements Table */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className={`${
                mobileTab === 'theory' ? 'hidden lg:block' : 'block'
              } rounded-xl border overflow-hidden`}
            >
              <div
                style={{ borderColor: theme.border }}
                className="px-3 py-1.5 border-b font-bold flex items-center justify-between"
              >
                <span>Real-Time DSO Measurements</span>
                <span style={{ color: theme.accent }} className="font-mono text-[10.5px]">
                  {freqHz >= 1000 ? `${(freqHz / 1000).toFixed(2)} kHz` : `${freqHz} Hz`}
                </span>
              </div>

              <div className="p-2 grid grid-cols-2 gap-1.5 font-mono">
                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.ch1 }} className="text-[10px] font-sans font-bold">
                    CH1 Input (Vpp / Vrms)
                  </div>
                  <div className="font-extrabold">
                    {steadySimulation.metrics.ch1Vpp.toFixed(2)}V /{' '}
                    {steadySimulation.metrics.ch1Vrms.toFixed(2)}V
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.ch2 }} className="text-[10px] font-sans font-bold">
                    CH2 Output (Vpp / Vrms)
                  </div>
                  <div className="font-extrabold">
                    {steadySimulation.metrics.ch2Vpp.toFixed(2)}V /{' '}
                    {steadySimulation.metrics.ch2Vrms.toFixed(2)}V
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[10px] font-sans font-bold">
                    Voltage Gain (dB)
                  </div>
                  <div style={{ color: theme.accent }} className="font-extrabold">
                    {steadySimulation.metrics.gainRatio.toFixed(2)}× (
                    {steadySimulation.metrics.gainDb.toFixed(1)} dB)
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[10px] font-sans font-bold">
                    Phase Shift (CH2−CH1)
                  </div>
                  <div className="font-extrabold">
                    {steadySimulation.metrics.phaseDeg >= 0
                      ? `+${steadySimulation.metrics.phaseDeg.toFixed(1)}°`
                      : `${steadySimulation.metrics.phaseDeg.toFixed(1)}°`}
                  </div>
                </div>
              </div>

              {/* Live Experiment-Specific Calculated Numbers */}
              <div
                style={{
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.border
                }}
                className="px-3 py-2 border-t font-mono text-[11px] space-y-0.5"
              >
                {steadySimulation.metrics.calcSummary.map((line) => (
                  <div key={line} style={{ color: theme.accent }} className="font-bold">
                    • {line}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. "How It Works" Theory & Engineering Formulas */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className={`${
                mobileTab === 'measure' ? 'hidden lg:block' : 'block'
              } p-3 rounded-xl border space-y-2`}
            >
              <div className="font-bold" style={{ color: theme.accent }}>
                How It Works — {activeExp.title}
              </div>
              <p style={{ color: theme.muted }} className="leading-relaxed">
                {activeExp.theory}
              </p>

              <div
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.border
                }}
                className="p-2.5 rounded-lg border font-mono text-[11px] space-y-1"
              >
                <div style={{ color: theme.muted }} className="font-sans font-bold text-[10px]">
                  KEY ENGINEERING FORMULAS
                </div>
                {activeExp.formulas.map((f) => (
                  <div key={f} className="font-bold">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ====================================================================
          BUILT-IN "? INSTRUCTIONS / LAB GUIDE" MODAL
      ==================================================================== */}
      {instructionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-b flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-sm sm:text-base font-bold">
                  ScopeLab DSO — Teacher &amp; Student Lab Guide
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-1.5 rounded-lg border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 text-xs sm:text-sm leading-relaxed">
              {[
                {
                  title: '1. Choose Any of the 10 Syllabus Lab Experiments',
                  body: 'Select an experiment from the left Syllabus list (or tap "2. Controls & Labs" on mobile) across Diode Rectifiers & Clippers, RC/RLC Filters, IC 741 Operational Amplifiers, and AM/ASK/FSK/BPSK Communication.'
                },
                {
                  title: '2. Adjust Function Generator & Circuit Component Knobs',
                  body: 'Use the bottom Function Generator deck to switch waveforms (Sine, Square, Triangle, Sawtooth), Frequency (Hz), Peak Amplitude (Vp), and DC Offset. Use the left Circuit Component Knobs (R, C, L, Rf, Modulation Index m) to see real-time circuit responses on CH2 (Cyan).'
                },
                {
                  title: '3. Use AUTOSET, RUN/STOP, SINGLE & Save Scope PNG',
                  body: 'Click AUTOSET in the top bar anytime to scale Volts/div and Time/div automatically so both CH1 and CH2 fit the 10×8 grid cleanly. Click Save Scope PNG to download a high-resolution image of the oscilloscope display for lab reports.'
                },
                {
                  title: '4. Switch Between Y-T Time Domain, FFT Spectrum & X-Y Lissajous',
                  body: 'Use the mode tabs above the DSO screen: Y-T Time Domain shows dual-channel voltage vs. time; FFT Spectrum displays fundamental and harmonic peaks in Hz; X-Y Lissajous plots CH1 vs. CH2 to visualize phase ellipses.'
                },
                {
                  title: '5. Classroom Smartboard Mode & Light Theme',
                  body: 'Click "Smartboard Mode" in the top bar to thicken phosphor traces and enlarge labels, and pick the white swatch for "Classroom Whiteboard Light" on bright lecture hall projectors.'
                }
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-xl border space-y-1"
                >
                  <div className="font-bold" style={{ color: theme.accent }}>
                    {item.title}
                  </div>
                  <p style={{ color: theme.muted }}>{item.body}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-t flex items-center justify-between shrink-0"
            >
              <div style={{ color: theme.muted }} className="text-xs flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Responsive across Phones, Laptops &amp; Classroom Smartboards</span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold"
              >
                Start DSO Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}