// Neural Beats Procedural Audio & Noise Generator Engine
// Provides zero-dependency synth ambient music loops, digital rain focus noise, & Web Audio analyzer for spectrum visualizer.

class NeuralAudioEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.masterGain = null;
    this.rainGain = null;
    this.synthGain = null;
    
    this.isPlayingMusic = false;
    this.isPlayingRain = false;

    this.rainSource = null;
    this.synthInterval = null;
    this.currentTrackIndex = 0;

    this.tracks = [
      { id: 'synth_ambient', title: 'CYBER-NEURAL AMBIENT', genre: 'Synth Ambient', bpm: 80, mode: 'synth' },
      { id: 'matrix_pulse', title: 'MATRIX CODE STREAM v4', genre: 'Cyber Pulse', bpm: 110, mode: 'synth' },
      { id: 'lofi_cyber', title: 'NEON RAIN LO-FI', genre: 'Chill Synth', bpm: 70, mode: 'synth' },
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Master Analyser Node for Visualizer
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.analyser.smoothingTimeConstant = 0.8;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.7;

    this.synthGain = this.ctx.createGain();
    this.synthGain.gain.value = 0.6;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0;

    this.synthGain.connect(this.masterGain);
    this.rainGain.connect(this.masterGain);
    this.masterGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
  }

  resumeCtx() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // --- DIGITAL RAIN FOCUS NOISE GENERATOR ---
  startRain(volume = 0.5) {
    this.resumeCtx();
    if (this.isPlayingRain) {
      this.setRainVolume(volume);
      return;
    }

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // Generate Pink / Rain Noise
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.11; // scale down
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter for Rain sound
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    whiteNoise.connect(filter);
    filter.connect(this.rainGain);
    whiteNoise.start();

    this.rainSource = whiteNoise;
    this.isPlayingRain = true;
    this.setRainVolume(volume);
  }

  stopRain() {
    if (this.rainSource) {
      try {
        this.rainSource.stop();
      } catch (e) {}
      this.rainSource = null;
    }
    this.isPlayingRain = false;
  }

  setRainVolume(vol) {
    if (this.rainGain && this.ctx) {
      this.rainGain.gain.setValueAtTime(vol, this.ctx.currentTime);
    }
  }

  // --- SYNTHWAVE / AMBIENT PROCEDURAL PLAYER ---
  toggleMusic() {
    this.resumeCtx();
    if (this.isPlayingMusic) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isPlayingMusic;
  }

  startMusic() {
    this.resumeCtx();
    this.stopMusic();

    this.isPlayingMusic = true;
    const track = this.tracks[this.currentTrackIndex];
    const bpm = track.bpm;
    const stepTime = (60 / bpm) * 1000 / 2; // 8th notes

    // Cyberpunk synth chords & arpeggios scale frequencies (Minor Pentatonic / Dorian)
    const scale = [130.81, 146.83, 155.56, 174.61, 196.00, 233.08, 261.63, 293.66, 311.13, 349.23, 392.00];
    let step = 0;

    this.synthInterval = setInterval(() => {
      if (!this.isPlayingMusic || !this.ctx) return;
      const now = this.ctx.currentTime;

      // Bass note on beats 0, 4, 8, 12
      if (step % 4 === 0) {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'sawtooth';
        const bassFreq = scale[step % scale.length] / 2;
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        bassGain.gain.setValueAtTime(0.2, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + (stepTime / 1000) * 2);

        bassOsc.connect(bassGain);
        bassGain.connect(this.synthGain);

        bassOsc.start(now);
        bassOsc.stop(now + (stepTime / 1000) * 2);
      }

      // Arpeggio note
      const arpOsc = this.ctx.createOscillator();
      const arpGain = this.ctx.createGain();
      arpOsc.type = 'triangle';
      const arpFreq = scale[(step * 3 + this.currentTrackIndex * 2) % scale.length];
      arpOsc.frequency.setValueAtTime(arpFreq, now);

      arpGain.gain.setValueAtTime(0.15, now);
      arpGain.gain.exponentialRampToValueAtTime(0.001, now + (stepTime / 1000) * 0.9);

      arpOsc.connect(arpGain);
      arpGain.connect(this.synthGain);

      arpOsc.start(now);
      arpOsc.stop(now + (stepTime / 1000) * 0.9);

      step = (step + 1) % 16;
    }, stepTime);
  }

  stopMusic() {
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    this.isPlayingMusic = false;
  }

  setMasterVolume(vol) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(vol, this.ctx.currentTime);
    }
  }

  nextTrack() {
    this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
    if (this.isPlayingMusic) {
      this.startMusic();
    }
    return this.tracks[this.currentTrackIndex];
  }

  prevTrack() {
    this.currentTrackIndex = (this.currentTrackIndex - 1 + this.tracks.length) % this.tracks.length;
    if (this.isPlayingMusic) {
      this.startMusic();
    }
    return this.tracks[this.currentTrackIndex];
  }

  getFrequencyData(array) {
    if (this.analyser) {
      this.analyser.getByteFrequencyData(array);
    } else {
      array.fill(0);
    }
  }
}

export const neuralAudio = new NeuralAudioEngine();
