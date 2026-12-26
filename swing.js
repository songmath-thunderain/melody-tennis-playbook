/* The swing figure. Every joint follows a smooth curve through the key positions in SWINGS,
   so the whole stroke moves without stopping. Usage: const s = makeSwing(svg, 'forehand', onChange). */
function makeSwing(svg, stroke, onChange) {
  const S = SWINGS[stroke], F = S.frames, N = F.length, two = stroke === 'backhand', flip = S.net === 'left';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const END = S.at[N - 1], HOLD = END + .7, LOOP = HOLD + .9, TC = S.at[S.contact];
  const T = [...S.at, HOLD, LOOP], K = [...F, F[N - 1], F[0]];

  /* One list of numbers per key position. The racquet is stored as angle and length so it swings around the hand. */
  const handOf = f => two ? [(f.back[2][0] + f.front[2][0]) / 2, (f.back[2][1] + f.front[2][1]) / 2] : f.back[2];
  let last = null;
  const V = K.map(f => {
    const h = handOf(f), dx = f.r[0] - h[0], dy = f.r[1] - h[1];
    let a = Math.atan2(dy, dx);
    if (last !== null) a += Math.round((last - a) / (2 * Math.PI)) * 2 * Math.PI;
    last = a;
    return [f.neck, f.hip, f.back, f.front, f.feet, f.knees].flat(3).concat(a, Math.hypot(dx, dy));
  });
  /* Slopes that never overshoot a key position. */
  const M = V.map((v, i) => v.map((_, c) => {
    if (!i || i === V.length - 1) return 0;
    const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i], s0 = (v[c] - V[i - 1][c]) / h0, s1 = (V[i + 1][c] - v[c]) / h1;
    if (s0 * s1 <= 0) return 0;
    const w0 = 2 * h1 + h0, w1 = h1 + 2 * h0;
    return (w0 + w1) / (w0 / s0 + w1 / s1);
  }));
  function pose(t) {
    let i = 0; while (i < T.length - 2 && t > T[i + 1]) i++;
    const h = T[i + 1] - T[i], u = Math.min(1, Math.max(0, (t - T[i]) / h)), u2 = u * u, u3 = u2 * u;
    const v = V[i].map((p, c) => (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * h * M[i][c] + (3 * u2 - 2 * u3) * V[i + 1][c] + (u3 - u2) * h * M[i + 1][c]);
    let n = 0; const pt = () => [v[n++], v[n++]], pts = k => Array.from({length: k}, pt);
    const p = {neck: pt(), hip: pt(), back: pts(3), front: pts(3), feet: pts(2), knees: pts(2)};
    [0, 1].forEach(j => { // lift a foot while it travels
      if (Math.abs(K[i + 1].feet[j][0] - K[i].feet[j][0]) > 6) { const l = Math.sin(Math.PI * u) * 9; p.feet[j][1] -= l; p.knees[j][1] -= l * .5; }
    });
    p.hand = handOf(p); p.a = v[n]; const L = v[n + 1];
    p.r = [p.hand[0] + Math.cos(p.a) * L, p.hand[1] + Math.sin(p.a) * L];
    return p;
  }
  const path = Array.from({length: 97}, (_, i) => pose(END * i / 96).r.map(n => n.toFixed(1)).join());
  function ball(t) {
    const c = F[S.contact].ball, d = t - TC;
    if (d < -.8 || d > .5) return '';
    let p;
    if (d < -.3) { const u = (d + .8) / .5; p = [350 - 56 * u, 80 + 170 * u * u]; }
    else if (d < 0) { const u = (d + .3) / .3; p = [294 + (c[0] - 294) * u, 250 + (c[1] - 250) * (1 - (1 - u) * (1 - u))]; }
    else { const u = d / .5; p = [c[0] + (365 - c[0]) * u, c[1] - 130 * u + 40 * u * u]; }
    return `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#e6f24a" stroke="#33182b" stroke-width="1.5"/>`;
  }
  const line = (pts, c, w) => `<polyline points="${pts.map(p => p.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  function figure(p) {
    const skin = '#f3c39c', shade = '#dda57d', hair = '#33182b', [nx, ny] = p.neck, [hx, hy] = p.hip, C = Math.cos(p.a), D = Math.sin(p.a);
    const racquet = line([[p.hand[0] - C * 9, p.hand[1] - D * 9], [p.r[0] - C * 22, p.r[1] - D * 22]], hair, 5)
      + `<g transform="translate(${p.r}) rotate(${p.a * 180 / Math.PI})"><ellipse rx="23" ry="17" fill="#fff" fill-opacity=".35" stroke="${hair}" stroke-width="4.5"/><path d="M-20 -6H20M-20 6H20M-8 -15V15M8 -15V15" stroke="#fff" stroke-width="1.2"/></g>`;
    const leg = (i, c) => line([[hx + (i ? 7 : -7), hy + 8], p.knees[i], p.feet[i]], c, 13) + line([p.feet[i], [p.feet[i][0] + 12, p.feet[i][1] + 2]], '#fff', 11);
    return `<ellipse cx="${hx}" cy="259" rx="72" ry="7" fill="#7f2917" opacity=".55"/>` + leg(0, shade) + leg(1, skin)
      + `<path d="M${nx - 20} ${ny - 34}q-24 12 -16 40" fill="none" stroke="${hair}" stroke-width="11" stroke-linecap="round"/>`
      + line(p.back, shade, 11)
      + `<path d="M${p.back[0]}Q${nx} ${ny} ${p.front[0]}L${hx + 17} ${hy + 4}H${hx - 17}Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>`
      + `<path d="M${hx - 19} ${hy - 4}H${hx + 19}L${hx + 32} ${hy + 28}H${hx - 32}Z" fill="#5a2350" stroke="#5a2350" stroke-width="5" stroke-linejoin="round"/>`
      + line([[nx, ny + 4], [nx, ny - 14]], shade, 11)
      + `<circle cx="${nx}" cy="${ny - 30}" r="21" fill="${skin}"/><path d="M${nx - 22} ${ny - 28}a22 22 0 0 1 44 -3q-20 2 -26 -8q-6 9 -18 11z" fill="${hair}"/><path d="M${nx - 21} ${ny - 38}q21 -10 42 0" fill="none" stroke="#e6f24a" stroke-width="6"/>`
      + `<circle cx="${nx + 3}" cy="${ny - 27}" r="2.2" fill="${hair}"/><circle cx="${nx + 13}" cy="${ny - 27}" r="2.2" fill="${hair}"/><path d="M${nx + 3} ${ny - 19}q5 5 10 0" fill="none" stroke="${hair}" stroke-width="2" stroke-linecap="round"/>`
      + racquet + line(p.front, skin, 11) + line(p.back.slice(1), shade, 11);
  }
  let t = 0, step = -1, raf = 0, timer = 0, playing = false, speed = .7;
  const say = () => {
    let i = N - 1; if (t > HOLD + .45) i = 0; else while (i && t < S.at[i] - .03) i--;
    const changed = i !== step; step = i;
    if (changed) svg.setAttribute('aria-label', `${stroke}. ${F[i].t}. ${F[i].d}`);
    onChange({i, changed, playing, pos: Math.min(1, t / END), frame: F[i]});
  };
  function draw() {
    const k = Math.round(96 * Math.min(1, t / END));
    const trail = t <= HOLD ? path.slice(Math.max(0, k - 34), k + 1).join(' ') : '';
    svg.innerHTML = `<g ${flip ? 'transform="translate(340) scale(-1 1)"' : ''}><path d="M0 259H340" stroke="#fff" stroke-width="3"/><path d="M322 259V196" stroke="#fff" stroke-width="5"/><path d="M322 196H340M322 208H340M322 220H340M322 232H340M322 244H340M331 196V259" stroke="#fff" stroke-width="1.5"/>
      <polyline points="${path.join(' ')}" fill="none" stroke="#e6f24a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11" opacity=".75"/><polyline points="${trail}" fill="none" stroke="#e6f24a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>${figure(pose(t))}${ball(t)}</g><text x="${flip ? 20 : 320}" y="188" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">Net</text>`;
    say();
  }
  const halt = () => { cancelAnimationFrame(raf); clearTimeout(timer); playing = false; };
  const api = {
    stop() { halt(); draw(); },
    play() {
      halt(); playing = true;
      if (calm) { // reduced motion: show one position at a time
        let i = step >= N - 1 ? 0 : Math.max(0, step);
        const next = () => { t = S.at[i]; draw(); i = (i + 1) % N; timer = setTimeout(next, 1400); };
        return next();
      }
      let was = performance.now();
      const tick = now => { t += Math.min(.05, Math.max(0, now - was) / 1000) * speed; was = now; if (t >= LOOP) t -= LOOP; draw(); raf = requestAnimationFrame(tick); };
      say(); raf = requestAnimationFrame(tick);
    },
    toggle() { playing ? api.stop() : api.play(); },
    speed(v) { speed = v; },
    at(pos) { halt(); t = pos * END; draw(); },
    go(i) { // glide to one position
      halt(); if (t > END) t = t > HOLD + .45 ? 0 : END;
      const from = t, to = S.at[i], t0 = performance.now(), ms = calm ? 0 : 250 + 350 * Math.abs(to - from);
      const tick = now => {
        const u = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1, e = u * u * (3 - 2 * u);
        t = from + (to - from) * e; draw(); if (u < 1) raf = requestAnimationFrame(tick);
      };
      tick(t0);
    },
    pose, end: END, loop: LOOP
  };
  draw();
  return api;
}
