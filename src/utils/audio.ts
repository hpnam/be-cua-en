let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(text: string, rate = 0.9, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  utterance.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang === 'en-US' && /Google|Samantha|Karen|Aria|Zira|Natural/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-GB' && /Google|Serena|Daniel/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en-'));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  if (onEnd) {
    utterance.onend = () => onEnd();
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);
}

export function speakSequence(texts: string[], rate = 0.85, onStep?: (index: number) => void, onDone?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onDone) onDone();
    return;
  }

  stopSpeaking();
  let current = 0;

  const next = () => {
    if (current >= texts.length) {
      if (onDone) onDone();
      return;
    }
    if (onStep) onStep(current);
    const text = texts[current];
    current += 1;
    speakEnglish(text, rate, () => {
      window.setTimeout(next, 550);
    });
  };

  next();
}

export function playChime(type: 'correct' | 'wrong' | 'complete', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, start: number, duration: number, volume = 0.08, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.exponentialRampToValueAtTime(volume, now + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + duration + 0.05);
  };

  if (type === 'correct') {
    playNote(523.25, 0, 0.16, 0.08); // C5
    playNote(659.25, 0.08, 0.22, 0.08); // E5
  } else if (type === 'wrong') {
    playNote(260, 0, 0.18, 0.06, 'triangle');
    playNote(210, 0.1, 0.24, 0.05, 'triangle');
  } else {
    playNote(523.25, 0, 0.18, 0.08); // C5
    playNote(659.25, 0.1, 0.18, 0.08); // E5
    playNote(783.99, 0.2, 0.2, 0.08); // G5
    playNote(1046.5, 0.32, 0.4, 0.09); // C6
  }
}
