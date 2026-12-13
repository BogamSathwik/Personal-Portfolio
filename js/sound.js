// Sound kit (Web Audio, all synthesized — no audio files needed).
// Sounds are created on first interaction (browsers require a user gesture),
// playback rate is randomised a little each time so repeats never sound
// mechanical, and the mute choice persists in localStorage.

let ctx = null, master = null, muted = false;
try { muted = localStorage.getItem('portfolio-muted') === '1'; } catch { /* storage unavailable */ }

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  return ctx;
}
const ready = () => ctx && ctx.state === 'running' && !muted;
function unlock() { const c = ensure(); if (c && c.state === 'suspended') c.resume(); }
['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));

const vary = (spread) => 1 - spread / 2 + Math.random() * spread;

function tone({ type = 'sine', from, to = from, dur = 0.1, gain = 0.3, delay = 0 }) {
  if (!ready()) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.03);
}

// short filtered noise burst (for ticks / needle clicks)
function noiseHit({ dur = 0.03, gain = 0.2, freq = 3000, delay = 0 }) {
  if (!ready()) return;
  const t = ctx.currentTime + delay;
  const len = Math.max(1, (ctx.sampleRate * dur) | 0);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t);
}

export const sfx = {
  tick()   { noiseHit({ dur: 0.025, gain: 0.16 * vary(0.2), freq: 3800 }); },
  click()  { tone({ from: 520 * vary(0.08), to: 240, dur: 0.07, gain: 0.22 }); noiseHit({ dur: 0.02, gain: 0.10, freq: 2500 }); },
  close()  { tone({ from: 380, to: 180, dur: 0.09, gain: 0.16 }); },
  swap()   { tone({ from: 300 * vary(0.06), to: 620, dur: 0.10, gain: 0.20 }); },
  boop()   { tone({ from: 220, to: 480, dur: 0.12, gain: 0.28 }); tone({ from: 440, to: 880, dur: 0.10, gain: 0.10, delay: 0.02 }); },
  needle(down) { noiseHit({ dur: 0.04, gain: 0.3, freq: down ? 1800 : 2600 }); if (down) tone({ from: 160, to: 90, dur: 0.06, gain: 0.12, delay: 0.015 }); },
  // rising bubble pop as each menu arrow draws itself; i raises the pitch
  pop(i = 0) { const base = 340 * Math.pow(1.122, i * 2); tone({ from: base, to: base * 1.9, dur: 0.09, gain: 0.20 }); },
};

export function isMuted() { return muted; }
export function setMuted(v) {
  muted = !!v;
  try { localStorage.setItem('portfolio-muted', muted ? '1' : '0'); } catch { /* ignore */ }
  if (master) master.gain.value = muted ? 0 : 0.5;
}
