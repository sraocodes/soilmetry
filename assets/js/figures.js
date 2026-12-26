// Moving sketches. Nothing runs unless it is on screen, and never faster than 30 frames a second.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = Math.random;

  function sim(fig) {
    const kind = fig.dataset.fig, cv = fig.querySelector('canvas'), g = cv.getContext('2d');
    const slider = fig.querySelector('input'), out = fig.querySelector('output');
    let W, H, S, wet = slider.value / 100, list = [], due = 0, seed = 11, drops = [], grains = [];
    const fixed = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 240; i++) drops.push([fixed(), fixed(), fixed()]);
    for (let i = 0; i < 130; i++) grains.push([fixed(), fixed(), 2 + fixed() * 5]);

    function size() {
      const cw = cv.clientWidth || 700, d = Math.min(devicePixelRatio || 1, 2);
      W = cw < 520 ? 430 : 760; H = cw < 520 ? 340 : 380; S = H * .5;
      cv.width = cw * d; cv.height = cw * H / W * d;
      g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    }
    const escape = () => rnd() < .88 - .66 * wet;

    function add() {
      const ok = escape();
      if (kind === 'gamma') {
        const x = W * (.12 + rnd() * .76), y = S + 25 + rnd() * (H - S - 45);
        const tx = ok ? W / 2 + (rnd() - .5) * 60 : W * rnd(), a = Math.atan2(62 - y, tx - x);
        list.push({ x, y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, ok, a: 1, end: S + 8 + rnd() * (y - S - 14) });
      } else {
        list.push({ x: W * (.08 + rnd() * .84), y: -8, vx: (rnd() - .5) * 70, vy: 210, ok, a: 1, hits: 2 + (rnd() * 3 | 0), next: S + 15 + rnd() * 60, t: 0 });
      }
    }
    function step(dt) {
      due += dt;
      const every = kind === 'gamma' ? .1 : .15;
      while (due > every) { due -= every; add(); }
      for (const p of list) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (kind === 'gamma') {
          if (!p.ok && p.y < p.end) { p.vx = p.vy = 0; p.a -= dt * 3; }
          if (p.y < 74) p.a -= dt * 7;
        } else if (!p.up && p.y > p.next) {
          p.t -= dt;
          if (p.t <= 0) {
            p.in = true; p.t = .22;
            if (p.hits-- > 0) {
              const a = rnd() * 6.28, v = p.ok ? 170 : 170 * Math.pow(.42, 4 - Math.min(4, p.hits + 1));
              p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v * .6 + 12;
              p.next = -1; if (p.y > H - 25) p.vy = -Math.abs(p.vy);
            } else if (p.ok) {
              p.up = true;
              const a = Math.atan2(90 - p.y, W / 2 + (rnd() - .5) * W * .7 - p.x);
              p.vx = Math.cos(a) * 200; p.vy = Math.sin(a) * 200;
            } else { p.vx *= .1; p.vy *= .1; p.slow = true; }
          }
          if (p.in && p.y < S + 10 && !p.up) p.vy = Math.abs(p.vy) + 10;
        }
        if (p.slow) p.a -= dt * .9;
        if (p.up && p.y < 60) p.a -= dt * 4;
      }
      list = list.filter(p => p.a > 0 && p.x > -20 && p.x < W + 20 && p.y > -20 && p.y < H + 20);
    }
    function draw() {
      const mix = (a, b) => Math.round(a + (b - a) * wet);
      g.globalAlpha = 1;
      g.fillStyle = '#e8f2f8'; g.fillRect(0, 0, W, S);
      g.fillStyle = 'rgb(' + mix(205, 134) + ',' + mix(166, 96) + ',' + mix(122, 66) + ')'; g.fillRect(0, S, W, H - S);
      g.fillStyle = 'rgba(70,38,16,.18)';
      for (const [x, y, r] of grains) { g.beginPath(); g.arc(x * W, S + 12 + y * (H - S - 16), r, 0, 7); g.fill(); }
      g.fillStyle = '#5fc0f0';
      for (const [x, y, k] of drops) if (k < wet) { g.beginPath(); g.arc(x * W, S + 12 + y * (H - S - 16), 3.6, 0, 7); g.fill(); }
      g.fillStyle = '#3f8f2c'; g.fillRect(0, S - 3, W, 6);
      g.fillStyle = '#222';
      if (kind === 'neutron') g.fillRect(W / 2 - 3, 78, 6, S - 78);
      g.fillRect(W / 2 - 38, 42, 76, 36);
      g.fillStyle = '#fff'; g.font = '600 14px Inter,sans-serif'; g.textAlign = 'center';
      g.fillText('sensor', W / 2, 65);
      for (const p of list) {
        g.globalAlpha = Math.max(0, Math.min(1, p.a));
        if (kind === 'gamma') {
          const v = Math.hypot(p.vx, p.vy);
          g.strokeStyle = '#e06a00'; g.lineWidth = 2.6; g.beginPath();
          if (v) for (let i = 0; i <= 13; i++) {
            const s = i * 2, k = Math.sin(i * 1.3) * 3.4, x = p.x - p.vx / v * s - p.vy / v * k, y = p.y - p.vy / v * s + p.vx / v * k;
            i ? g.lineTo(x, y) : g.moveTo(x, y);
          } else g.arc(p.x, p.y, 6, 0, 7);
          g.stroke();
        } else {
          g.fillStyle = p.slow ? '#6b7f8c' : '#0a4f86'; g.strokeStyle = '#fff'; g.lineWidth = 1.6;
          g.beginPath(); g.arc(p.x, p.y, 5.6, 0, 7); g.fill(); g.stroke();
        }
      }
      g.globalAlpha = 1;
    }
    const word = () => { out.textContent = wet < .3 ? 'many' : wet < .65 ? 'fewer' : 'few'; };
    const settle = () => { list = []; for (let i = 0; i < 90; i++) step(.035); draw(); };
    size(); word(); settle();
    let paused = still;
    slider.addEventListener('input', () => { wet = slider.value / 100; word(); paused ? settle() : draw(); });
    addEventListener('resize', () => { size(); draw(); });
    let on = false, last = 0;
    const tick = t => {
      if (!on) return;
      requestAnimationFrame(tick);
      if (t - last < 32) return;
      step(Math.min(.05, (t - last) / 1000)); last = t; draw();
    };
    return { play() { paused = false; if (!on) { on = true; last = performance.now(); requestAnimationFrame(tick); } }, stop() { on = false; }, pause() { paused = true; } };
  }

  document.querySelectorAll('[data-fig]').forEach(fig => {
    const css = { play() { fig.classList.add('on'); }, stop() { fig.classList.remove('on'); }, pause() {} };
    const m = fig.querySelector('canvas') ? sim(fig) : css, b = fig.querySelector('button');
    let want = !still, seen = false;
    const label = () => { if (b) b.textContent = want ? 'Pause' : 'Play'; };
    const go = () => { want && seen && !document.hidden ? m.play() : m.stop(); };
    if (b) b.addEventListener('click', () => { want = !want; if (!want) m.pause(); label(); go(); });
    label();
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }).observe(fig);
    document.addEventListener('visibilitychange', go);
  });
})();
