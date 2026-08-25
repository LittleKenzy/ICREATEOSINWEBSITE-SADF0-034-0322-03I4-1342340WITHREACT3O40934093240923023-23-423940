// Cyberpunk Web Audio API Procedural Sound FX Engine
// Generates realistic sci-fi UI sound effects directly without external mp3 files

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const playSound = (type = 'click', volume = 0.3) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, now);
    masterGain.connect(ctx.destination);

    switch (type) {
      case 'click': {
        // High-tech click blip
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.04);

        masterGain.gain.setValueAtTime(volume * 0.4, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.04);
        break;
      }

      case 'open': {
        // Sci-fi window opening chime
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc2.type = 'sine';

        osc1.frequency.setValueAtTime(300, now);
        osc1.frequency.exponentialRampToValueAtTime(880, now + 0.12);

        osc2.frequency.setValueAtTime(450, now);
        osc2.frequency.exponentialRampToValueAtTime(1320, now + 0.15);

        masterGain.gain.setValueAtTime(volume * 0.5, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc1.connect(masterGain);
        osc2.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.12);
        osc2.stop(now + 0.15);
        break;
      }

      case 'close': {
        // Sci-fi window closing note
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);

        masterGain.gain.setValueAtTime(volume * 0.3, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      }

      case 'levelup': {
        // Fanfare Cyber Level-up chord
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);

          noteGain.gain.setValueAtTime(volume * 0.6, now + idx * 0.06);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);

          osc.connect(noteGain);
          noteGain.connect(ctx.destination);

          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.3);
        });
        break;
      }

      case 'terminal_beep': {
        // High pitched terminal character beep
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1050, now);

        masterGain.gain.setValueAtTime(volume * 0.15, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.02);
        break;
      }

      case 'error': {
        // Error buzz
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.setValueAtTime(110, now + 0.05);

        masterGain.gain.setValueAtTime(volume * 0.6, now);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.15);
        break;
      }

      default:
        break;
    }
  } catch (err) {
    console.warn('Audio FX play error:', err);
  }
};
