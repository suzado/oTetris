let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.15,
) {
  const ac = getCtx();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime);
  osc.stop(ac.currentTime + duration);
}

function playNotes(
  notes: [number, number][],
  type: OscillatorType = 'square',
  volume = 0.12,
) {
  const ac = getCtx();
  let offset = 0;
  for (const [freq, dur] of notes) {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ac.currentTime + offset);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + offset + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime + offset);
    osc.stop(ac.currentTime + offset + dur);
    offset += dur * 0.8;
  }
}

export const sounds = {
  move() {
    playTone(200, 0.05, 'square', 0.06);
  },
  rotate() {
    playTone(400, 0.08, 'square', 0.08);
  },
  hardDrop() {
    playTone(150, 0.15, 'triangle', 0.2);
  },
  lock() {
    playTone(180, 0.1, 'triangle', 0.1);
  },
  lineClear(count: number) {
    if (count === 4) {
      // Tetris!
      playNotes(
        [[523, 0.08], [659, 0.08], [784, 0.08], [1047, 0.15]],
        'square',
        0.15,
      );
    } else {
      playNotes(
        [[440, 0.06], [660, 0.06], [880, 0.1]],
        'square',
        0.12,
      );
    }
  },
  levelUp() {
    playNotes(
      [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.2]],
      'triangle',
      0.15,
    );
  },
  gameOver() {
    playNotes(
      [[440, 0.2], [370, 0.2], [311, 0.2], [262, 0.4]],
      'sawtooth',
      0.1,
    );
  },
};
