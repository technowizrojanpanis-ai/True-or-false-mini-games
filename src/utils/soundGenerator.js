// Sound Generator Utility for Quiz Game
// Loads MP3 files from sounds folder with fallback to Web Audio API

export const generateCorrectSound = () => {
  try {
    const audio = new Audio('/sounds/tama.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Fallback: generate beep sound if file not found
      generateCorrectBeep();
    });
  } catch (err) {
    generateCorrectBeep();
  }
};

export const generateIncorrectSound = () => {
  try {
    const audio = new Audio('/sounds/mali.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Fallback: generate beep sound if file not found
      generateIncorrectBeep();
    });
  } catch (err) {
    generateIncorrectBeep();
  }
};

const generateCorrectBeep = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const duration = 0.3;
    const now = audioContext.currentTime;

    // Create oscillator for the correct sound (ascending tone)
    const osc1 = audioContext.createOscillator();
    const gain1 = audioContext.createGain();
    osc1.connect(gain1);
    gain1.connect(audioContext.destination);

    // First beep - 800 Hz
    osc1.frequency.setValueAtTime(600, now);
    osc1.frequency.linearRampToValueAtTime(900, now + duration / 2);
    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc1.start(now);
    osc1.stop(now + duration);
  } catch (err) {
    console.log('Audio context not available');
  }
};

const generateIncorrectBeep = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const duration = 0.5;
    const now = audioContext.currentTime;

    // Create oscillator for the incorrect sound (descending tone)
    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const gain1 = audioContext.createGain();
    const gain2 = audioContext.createGain();
    
    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(audioContext.destination);
    gain2.connect(audioContext.destination);

    // First buzz - 400 Hz
    osc1.frequency.setValueAtTime(400, now);
    osc1.frequency.linearRampToValueAtTime(200, now + duration / 2);
    gain1.gain.setValueAtTime(0.2, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    // Second buzz - 250 Hz (creates a double buzz effect)
    osc2.frequency.setValueAtTime(250, now + duration / 2);
    osc2.frequency.linearRampToValueAtTime(150, now + duration);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.2, now + duration / 2);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc1.start(now);
    osc1.stop(now + duration / 2);
    osc2.start(now + duration / 2);
    osc2.stop(now + duration);
  } catch (err) {
    console.log('Audio context not available');
  }
};
