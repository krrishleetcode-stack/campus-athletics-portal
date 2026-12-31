(() => {
  'use strict';
  const root = document.createElement('div');
  root.id = 'lbg-root';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<div class="lbg-beam lbg-left"></div><div class="lbg-beam lbg-right"></div><canvas></canvas>';
  document.body.prepend(root);

  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ANGLE = -0.45; // radians, rising to the right
  const COS = Math.cos(ANGLE), SIN = Math.sin(ANGLE);
  let w = 0, h = 0, streaks = [], frame = 0, last = 0;

  function makeStreak() {
    return {
      x: Math.random() * (w + 300) - 300,
      y: Math.random() * (h + 300),
      len: 60 + Math.random() * 200,
      speed: 5 + Math.random() * 10,
      width: 1 + Math.random() * 1.5,
      alpha: 0.12 + Math.random() * 0.25,
      color: Math.random() < 0.65 ? '56,189,248' : '245,158,11'
    };
  }

  function paint(step) {
    ctx.clearRect(0, 0, w, h);
    for (const s of streaks) {
      s.x += COS * s.speed * step;
      s.y += SIN * s.speed * step;
      if (s.x > w || s.y < -100) { // re-enter from the left or bottom
        Object.assign(s, makeStreak());
        if (Math.random() < 0.5) s.x = -s.len;
        else s.y = h + 100;
      }
      const x2 = s.x + COS * s.len, y2 = s.y + SIN * s.len;
      const g = ctx.createLinearGradient(s.x, s.y, x2, y2);
      g.addColorStop(0, `rgba(${s.color},0)`);
      g.addColorStop(1, `rgba(${s.color},${s.alpha})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  function loop(now) {
    const step = last ? Math.min((now - last) / 16.67, 3) : 1;
    last = now;
    paint(step);
    frame = requestAnimationFrame(loop);
  }

  function start() {
    cancelAnimationFrame(frame);
    last = 0;
    if (still.matches) paint(0);
    else frame = requestAnimationFrame(loop);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = root.clientWidth;
    h = root.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(14, Math.min(40, Math.round(w / 45)));
    streaks = Array.from({ length: count }, makeStreak);
    start();
  }

  window.addEventListener('resize', resize);
  still.addEventListener('change', start);
  resize();
})();
