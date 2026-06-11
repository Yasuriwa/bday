// Web Audio API Birthday Music Box Synthesizer
// Plays a beautiful, polyphonic waltz arrangement of "Happy Birthday"
// Optimized to prevent stuttering under high CPU load.

class MusicBox {
  private ctx: AudioContext | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private currentTimeout: any = null;
  private isMuted = false;
  private masterGainNode: GainNode | null = null;

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)({
        latencyHint: 'playback' // Crucial for preventing audio glitching/stuttering during animations
      });
    }
  }

  play() {
    // Always clean up any existing playback first to prevent overlapping/double play
    this.stop();

    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const ctx = this.ctx;

    // Master volume (gentle so it doesn't distort)
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.12, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGainNode = masterGain;

    // Lowpass filter to give a warm, antique, music box resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.connect(masterGain);

    // Create Ping-Pong Delay for space
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.38;
    delayR.delayTime.value = 0.52;

    const feedbackL = ctx.createGain();
    const feedbackR = ctx.createGain();
    feedbackL.gain.value = 0.35;
    feedbackR.gain.value = 0.35;

    // Connect feedback loop cross-channel for true ping-pong
    delayL.connect(feedbackL);
    feedbackL.connect(delayR);

    delayR.connect(feedbackR);
    feedbackR.connect(delayL);

    // Output to main filter
    delayL.connect(filter);
    delayR.connect(filter);

    // Synthesizer direct outputs
    const synthGain = ctx.createGain();
    synthGain.connect(filter);
    synthGain.connect(delayL);
    synthGain.connect(delayR);

    // Frequencies (Hz)
    const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, Bb4 = 466.16, C5 = 523.25;
    const F3 = 174.61, C3 = 130.81, G3 = 196.00, Bb3 = 233.08;

    // Melody: [Note, Beats]
    const melody = [
      [C4, 0.75], [C4, 0.25], [D4, 1.0], [C4, 1.0], [F4, 1.0], [E4, 2.0],
      [C4, 0.75], [C4, 0.25], [D4, 1.0], [C4, 1.0], [G4, 1.0], [F4, 2.0],
      [C4, 0.75], [C4, 0.25], [C5, 1.0], [A4, 1.0], [F4, 1.0], [E4, 1.0], [D4, 2.0],
      [Bb4, 0.75], [Bb4, 0.25], [A4, 1.0], [F4, 1.0], [G4, 1.0], [F4, 2.5]
    ];

    let time = ctx.currentTime + 0.3;
    const tempo = 96; // Peaceful, steady tempo
    const beatDuration = 60 / tempo;

    // Optimized melody play (uses 2 oscillators instead of 3)
    const playMelodyNote = (freq: number, startTime: number, duration: number, volume = 0.2) => {
      if (!ctx || this.isMuted) return;

      const oscRoot = ctx.createOscillator();
      const oscBell = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscRoot.type = 'triangle'; // Warm, flute-like body
      oscBell.type = 'sine';      // High chime bell

      oscRoot.frequency.setValueAtTime(freq, startTime);
      oscBell.frequency.setValueAtTime(freq * 4.0, startTime); // 2 octaves up for bell-like shimmer

      // Gain envelope
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      oscRoot.connect(gainNode);
      oscBell.connect(gainNode);
      gainNode.connect(synthGain);

      oscRoot.start(startTime);
      oscBell.start(startTime);

      oscRoot.stop(startTime + duration + 0.1);
      oscBell.stop(startTime + duration + 0.1);

      this.activeOscillators.push(oscRoot, oscBell);
    };

    // Optimized accompaniment play (uses only 1 oscillator for background chords)
    const playAccompanimentNote = (freq: number, startTime: number, duration: number, volume = 0.1) => {
      if (!ctx || this.isMuted) return;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine'; // Pure background pad note

      osc.frequency.setValueAtTime(freq, startTime);

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.03); // Softer attack
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gainNode);
      gainNode.connect(synthGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);

      this.activeOscillators.push(osc);
    };

    // Schedule Melody (Right Hand)
    let currentBeat = 0;
    melody.forEach(([freq, beats]) => {
      const startTime = time + currentBeat * beatDuration;
      const duration = Math.max(1.8, beats * beatDuration * 1.6);
      playMelodyNote(freq, startTime, duration, 0.22);
      currentBeat += beats;
    });

    // Schedule Waltz Chords/Arpeggios (Left Hand)
    // There are 8 bars total of 3 beats each (plus 1 beat pickup)
    for (let bar = 0; bar < 8; bar++) {
      let root = F3;
      let third = A4;
      let fifth = C4;

      if (bar === 0) continue; // skip first bar pickup
      else if (bar === 1) { root = F3; third = A4; fifth = C4; } // F Major
      else if (bar === 2) { root = C3; third = E4; fifth = G3; } // C Major
      else if (bar === 3) { root = C3; third = E4; fifth = G3; } // C Major
      else if (bar === 4) { root = F3; third = A4; fifth = C4; } // F Major
      else if (bar === 5) { root = F3; third = A4; fifth = C4; } // F Major
      else if (bar === 6) { root = Bb3; third = D4; fifth = F4; } // Bb Major
      else if (bar === 7) { root = F3; third = A4; fifth = C4; } // F Major
      
      const barStartTime = time + (bar * 3 - 1) * beatDuration;

      // Beat 1: Root Bass Note (very resonant)
      playAccompanimentNote(root, barStartTime, beatDuration * 2.8, 0.12);
      
      // Beat 2: Harmony chord note 1
      playAccompanimentNote(fifth, barStartTime + beatDuration, beatDuration * 1.8, 0.08);
      
      // Beat 3: Harmony chord note 2
      playAccompanimentNote(third, barStartTime + beatDuration * 2, beatDuration * 1.8, 0.07);
    }

    const totalTime = currentBeat * beatDuration;

    // Loop after complete song
    this.currentTimeout = setTimeout(() => {
      this.play();
    }, (totalTime + 2.5) * 1000);
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGainNode && this.ctx) {
      this.masterGainNode.gain.setValueAtTime(this.isMuted ? 0 : 0.12, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  getMutedStatus(): boolean {
    return this.isMuted;
  }

  stop() {
    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
      this.currentTimeout = null;
    }
    
    // Disconnect master gain to instantly cut off any ringing delays/reverbs
    if (this.masterGainNode) {
      try {
        this.masterGainNode.disconnect();
      } catch (e) {
        // Already disconnected
      }
      this.masterGainNode = null;
    }

    // Stop and disconnect all scheduled oscillators
    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {
        // Already stopped/disconnected
      }
    });
    this.activeOscillators = [];
  }
}

export const musicBox = new MusicBox();
