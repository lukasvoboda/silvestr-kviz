// Výtahová hudba: vlastní bossa nova hraná přímo v prohlížeči, žádný soubor ani autorská práva.
const Music = (() => {
  let ac, out, mus, noise, timer, step = 0, next = 0, on = true, vol = 0.6;
  const f = m => 440 * 2 ** ((m - 69) / 12);
  // akord: [bas, tóny]
  const CH = [[36, [64, 67, 71, 74]], [45, [64, 67, 72, 76]], [38, [65, 69, 72, 76]], [43, [65, 69, 71, 76]],
              [40, [62, 67, 71, 74]], [45, [61, 67, 70, 76]], [38, [65, 69, 72, 77]], [43, [65, 68, 71, 74]]];
  const MEL = [
    [[0, 79], [3, 76], [6, 74], [8, 76], [12, 71]], [[2, 72], [4, 74], [6, 76], [10, 72]],
    [[0, 77], [3, 76], [6, 74], [8, 72], [12, 69]], [[2, 71], [4, 74], [7, 77], [10, 76]],
    [[0, 79], [2, 78], [3, 79], [8, 83], [12, 79]], [[0, 81], [4, 79], [6, 76], [10, 73]],
    [[0, 74], [3, 77], [6, 81], [10, 79], [13, 77]], [[0, 76], [4, 74], [6, 71], [8, 72]]];
  function tone(m, t, len, g, type = 'sine', dest = mus) {
    const o = ac.createOscillator(), a = ac.createGain();
    o.type = type; o.frequency.value = f(m);
    a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + 0.012); a.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(a).connect(dest); o.start(t); o.stop(t + len + 0.02);
  }
  function shake(t, g, hp) {
    const s = ac.createBufferSource(), a = ac.createGain(), b = ac.createBiquadFilter();
    s.buffer = noise; b.type = 'highpass'; b.frequency.value = hp;
    a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    s.connect(b).connect(a).connect(mus); s.start(t); s.stop(t + 0.06);
  }
  function tick() {
    const d = 60 / 104 / 4;
    if (next < ac.currentTime - 0.5) next = ac.currentTime + 0.05; // po uspání karty
    while (next < ac.currentTime + 0.4) {
      const s = step % 16, bar = Math.floor(step / 16) % 16, [b, ch] = CH[bar % 8], t = next;
      if (s === 0 || s === 8) tone(b, t, 0.5, 0.3, 'triangle');
      if (s === 6 || s === 14) tone(b + 7, t, 0.28, 0.2, 'triangle');
      if ([0, 3, 6, 10, 13].includes(s)) ch.forEach((m, i) => tone(m - 12, t + i * 0.006, 0.42, 0.05, 'triangle'));
      if (s % 2 === 0) shake(t, s % 4 === 0 ? 0.035 : 0.018, 7000);
      if ([3, 6, 10, 12].includes(s)) shake(t, 0.05, 2500);
      for (const [p, m] of MEL[bar % 8]) if (p === s && bar !== 11) { const x = bar > 7 ? m - 12 : m; tone(x, t, 0.9, 0.1); tone(x + 12, t, 0.35, 0.025); }
      step++; next += d;
    }
  }
  return {
    start() {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        out = ac.createGain(); out.connect(ac.destination);
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800;
        mus = ac.createGain(); mus.gain.value = on ? vol : 0; mus.connect(lp).connect(out);
        noise = ac.createBuffer(1, ac.sampleRate * 0.1, ac.sampleRate);
        const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
        next = ac.currentTime + 0.1; timer = setInterval(tick, 100);
      }
      ac.resume();
    },
    get running() { return !!ac && ac.state === 'running'; },
    get on() { return on; },
    toggle() { on = !on; if (ac) mus.gain.setTargetAtTime(on ? vol : 0, ac.currentTime, 0.1); return on; },
    // cinknutí výtahu, tiknutí a fanfára
    ding() { if (ac) { const t = ac.currentTime; tone(88, t, 1.4, 0.25, 'sine', out); tone(84, t + 0.28, 1.8, 0.25, 'sine', out); } },
    tick() { if (ac) tone(96, ac.currentTime, 0.06, 0.12, 'square', out); },
    win() { if (ac) [72, 76, 79, 84, 88, 91].forEach((m, i) => tone(m, ac.currentTime + i * 0.12, 1.2, 0.16, 'triangle', out)); },
  };
})();
