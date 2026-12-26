{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tip = x => typeof x === 'string' ? x : `${x.t} <time>${x.d}</time>`;
const ul = a => `<ul>${a.map(x => `<li>${tip(x)}</li>`).join('')}</ul>`;
const drillBy = id => DRILLS.find(d => d.id === id);
let raf = 0, timer = 0;
const halt = () => { cancelAnimationFrame(raf); clearTimeout(timer); };

/* Suggested drills can be hidden. The choice stays on this device. */
const KEY = 'melody.hiddenDrills';
let hidden = new Set();
try { hidden = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...hidden])); } catch (e) {} };
const shown = d => d && !(d.src === 'added' && hidden.has(d.id));

const card = d => `<li><button data-go="drill-${d.id}"><small>${d.shot}${d.src === 'added' ? ', suggested' : ''}</small><b>${d.name}</b><span>${d.sum}</span></button></li>`;
const cards = list => `<ul class="list">${list.filter(shown).map(card).join('')}</ul>`;

/* ---------- Swing figure ---------- */
let swing = 'forehand', frame = 0, playing = false;
const mix = (a, b, t) => typeof a === 'number' ? a + (b - a) * t : a.map((v, i) => mix(v, b[i], t));
const JOINTS = ['neck', 'hip', 'back', 'front', 'r', 'feet', 'knees'];
const blend = (a, b, t) => Object.fromEntries(JOINTS.map(k => [k, mix(a[k], b[k], t)]));
const line = (pts, c, w) => `<polyline points="${pts.map(p => p.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function trail(frames) { // smooth path of the racquet head through the given positions
  const p = frames.map(f => f.r); let s = `M${p[0]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
    s += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c}`;
  }
  return `<path d="${s}" fill="none" stroke="#e6f24a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>`;
}
function body(p, ball) {
  const skin = '#f3c39c', shade = '#dda57d', hair = '#33182b';
  const [nx, ny] = p.neck, [hx, hy] = p.hip, hand = mix(p.back[2], p.front[2], swing === 'backhand' ? .5 : 0);
  const dx = p.r[0] - hand[0], dy = p.r[1] - hand[1], L = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx) * 180 / Math.PI;
  const throat = [p.r[0] - dx / L * 22, p.r[1] - dy / L * 22], butt = [hand[0] - dx / L * 9, hand[1] - dy / L * 9];
  const racquet = line([butt, throat], '#33182b', 5) + `<g transform="translate(${p.r}) rotate(${ang})"><ellipse rx="23" ry="17" fill="#fff" fill-opacity=".35" stroke="#33182b" stroke-width="4.5"/><path d="M-20 -6H20M-20 6H20M-8 -15V15M8 -15V15" stroke="#fff" stroke-width="1.2"/></g>`;
  const leg = (i, c) => line([[hx + (i ? 7 : -7), hy + 8], p.knees[i], p.feet[i]], c, 13) + line([p.feet[i], [p.feet[i][0] + 12, p.feet[i][1] + 2]], '#fff', 11);
  return `<ellipse cx="${hx}" cy="259" rx="72" ry="7" fill="#7f2917" opacity=".55"/>` + leg(0, shade) + leg(1, skin)
    + `<path d="M${nx - 30} ${ny - 26}q-16 10 -10 32" fill="none" stroke="${hair}" stroke-width="11" stroke-linecap="round"/>`
    + line(p.back, shade, 11)
    + `<path d="M${p.back[0]}Q${nx} ${ny} ${p.front[0]}L${hx + 17} ${hy + 4}H${hx - 17}Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>`
    + `<path d="M${hx - 19} ${hy - 4}H${hx + 19}L${hx + 32} ${hy + 28}H${hx - 32}Z" fill="#5a2350" stroke="#5a2350" stroke-width="5" stroke-linejoin="round"/>`
    + line([[nx, ny + 4], [nx, ny - 14]], shade, 11)
    + `<circle cx="${nx}" cy="${ny - 30}" r="21" fill="${skin}"/><path d="M${nx - 22} ${ny - 28}a22 22 0 0 1 44 -3q-20 2 -26 -8q-6 9 -18 11z" fill="${hair}"/><path d="M${nx - 21} ${ny - 38}q21 -10 42 0" fill="none" stroke="#e6f24a" stroke-width="6"/>`
    + racquet + line(p.front, skin, 11) + line(p.back.slice(1), shade, 11)
    + (ball ? `<circle cx="${ball[0]}" cy="${ball[1]}" r="8" fill="#e6f24a" stroke="#33182b" stroke-width="1.5"/>` : '');
}
function drawSwing(pose, ball) {
  const s = SWINGS[swing], flip = s.net === 'left';
  $('fig').innerHTML = `<g ${flip ? 'transform="translate(340) scale(-1 1)"' : ''}><path d="M0 259H340" stroke="#fff" stroke-width="3"/><path d="M322 259V196" stroke="#fff" stroke-width="5"/><path d="M322 196H340M322 208H340M322 220H340M322 232H340M322 244H340M331 196V259" stroke="#fff" stroke-width="1.5"/>${trail(s.frames)}${body(pose, ball)}</g><text x="${flip ? 22 : 318}" y="188" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">Net</text>`;
}
function showFrame() {
  const s = SWINGS[swing], f = s.frames[frame];
  drawSwing(f, f.ball);
  $('fig').setAttribute('aria-label', `${swing}, ${f.t}. ${f.d}`);
  $('swT').textContent = f.t; $('swD').textContent = f.d;
  $('frames').innerHTML = s.frames.map((x, i) => `<li><button data-f="${i}" aria-current="${i === frame}">${x.t}</button></li>`).join('');
  document.querySelectorAll('[data-sw]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sw === swing));
  $('swPlay').textContent = playing ? 'Pause' : 'Play the swing';
}
function playSwing() {
  if (playing) { playing = false; halt(); showFrame(); return; }
  const fr = SWINGS[swing].frames; playing = true;
  if (frame === fr.length - 1) frame = 0;
  showFrame();
  const next = () => {
    if (frame >= fr.length - 1) { playing = false; showFrame(); return; }
    const a = fr[frame], b = fr[frame + 1], t0 = performance.now(), ms = calm ? 0 : 420;
    const tick = now => {
      const t = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1;
      drawSwing(blend(a, b, t));
      if (t < 1) raf = requestAnimationFrame(tick);
      else { frame++; showFrame(); timer = setTimeout(next, 750); }
    };
    raf = requestAnimationFrame(tick);
  };
  timer = setTimeout(next, 500);
}
const swingHTML = pick => `<div class="clay"><div class="in swing"><svg id="fig" viewBox="0 -4 340 272" role="img"></svg><div>
  ${pick ? '<div class="pick" role="group" aria-label="Stroke"><button data-sw="forehand">Forehand</button><button data-sw="backhand">Backhand</button></div>' : ''}
  <h2 id="swT"></h2><p class="d" id="swD"></p><ol class="frames" id="frames"></ol><button class="go" id="swPlay"></button></div></div></div>`;

/* ---------- Court ---------- */
const S = 30, X = x => (x + 6) * S, Y = y => (15.6 - y) * S;
let drill, vari = 0, step = 0;
const steps = () => drill.variants ? drill.variants[vari].steps : drill.steps;
const who = (k, [x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="16" fill="${k === 'M' ? '#fff' : '#33182b'}" stroke="#fff" stroke-width="2"/><text x="${X(x)}" y="${Y(y) + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="${k === 'M' ? '#33182b' : '#fff'}">${k}</text>`;
function drawCourt(t) {
  const st = steps()[step], w = (a, b, c, d, n = 2.5) => `<path d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}" stroke="#fff" stroke-width="${n}"/>`;
  let g = `<rect x="${X(-5.485)}" y="0" width="${10.97 * S}" height="${Y(0)}" fill="#c94b2e"/>`
    + w(-5.485, 0, 5.485, 0, 4) + [-5.485, -4.115, 4.115, 5.485].map(x => w(x, 0, x, 15.6)).join('') + w(-4.115, 5.485, 4.115, 5.485) + w(0, 5.485, 0, 15.6) + w(0, 0, 0, .3)
    + `<path d="M${X(-5.9)} ${Y(11.885)}H${X(5.9)}" stroke="#33182b" stroke-width="7"/><path d="M${X(-5.9)} ${Y(11.885)}H${X(5.9)}" stroke="#fff" stroke-width="3"/><text x="${X(-5.3)}" y="${Y(12.1)}" fill="#fff" font-size="15" font-weight="700">Net</text>`;
  if (st.fence) g += `<path d="M${X(-5.9)} ${Y(-2.5)}H${X(5.9)}" stroke="#33182b" stroke-width="7" stroke-dasharray="4 4"/><text x="${X(-5.7)}" y="${Y(-2.05)}" fill="#fff" font-size="15" font-weight="700">Fence</text>`;
  const pos = {...st.at};
  for (const [k, [a, b]] of Object.entries(st.move || {})) {
    pos[k] = mix(a, b, t);
    g += `<circle cx="${X(a[0])}" cy="${Y(a[1])}" r="7" fill="none" stroke="#fff" stroke-width="2"/><path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}" stroke="#fff" stroke-width="4" ${st.shuffle ? 'stroke-dasharray="10 6"' : ''}/>`;
  }
  if (st.ball) {
    const [a, b] = st.ball, m = mix(a, b, .5), bow = st.drop ? 0 : .7, c = [m[0] + bow, m[1]], q = mix(mix(a, c, t), mix(c, b, t), t);
    g += `<path d="M${X(a[0])} ${Y(a[1])}Q${X(c[0])} ${Y(c[1])} ${X(b[0])} ${Y(b[1])}" fill="none" stroke="#e6f24a" stroke-width="3.5" stroke-dasharray="7 6"/>`;
    st._b = `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="8" fill="#e6f24a" stroke="#33182b" stroke-width="2"/>`;
  }
  g += Object.entries(pos).map(([k, p]) => who(k, p)).join('') + (st.ball ? st._b : '');
  $('court').innerHTML = g; $('court').setAttribute('aria-label', `Court from above. ${st.t}. ${st.d}`);
}
function renderSteps() {
  $('steps').innerHTML = steps().map((s, i) => `<li><button data-s="${i}" aria-current="${i === step}"><i>${i + 1}</i><b>${s.t}</b><span>${s.d}</span></button></li>`).join('');
  $('dPlay').textContent = playing ? 'Pause' : 'Play the drill';
}
function runStep(done) {
  const st = steps()[step], ms = calm ? 0 : st.move ? 1300 : st.ball ? 1000 : 0, t0 = performance.now();
  renderSteps();
  const tick = now => {
    const t = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1;
    drawCourt(t);
    if (t < 1) raf = requestAnimationFrame(tick); else if (done) timer = setTimeout(done, ms ? 700 : 1700);
  };
  tick(t0);
}
function playDrill() {
  if (playing) { playing = false; halt(); drawCourt(1); renderSteps(); return; }
  playing = true; if (step === steps().length - 1) step = 0;
  const next = () => { if (step < steps().length - 1) { step++; runStep(next); } else { playing = false; renderSteps(); } };
  runStep(next);
}

/* ---------- Pages ---------- */
function now() {
  $('page').innerHTML = `${swingHTML(true)}
  <section class="in"><h2>Work on this now</h2><p class="soft">From the latest lesson, ${NOW.date}</p>
    <ul class="cues">${NOW.cues.map(c => `<li><button data-go="${c.go}"><b>${c.t}</b><span class="soft">${c.why}</span></button></li>`).join('')}</ul></section>
  <section class="tint"><div class="in"><h2>See it, fix it</h2><ul class="fix">${FIXES.filter(f => !f.go.startsWith('drill-') || shown(drillBy(f.go.slice(6)))).map(f => `<li><button data-go="${f.go}"><b>${f.see}</b>${f.say}</button></li>`).join('')}</ul></div></section>
  <section class="in"><h2>Drills for this week</h2>${cards(NOW.drills.map(drillBy))}</section>`;
  showFrame();
}
function shots(id) {
  const s = SHOTS.find(x => x.id === id) || SHOTS[1];
  if (s.swing) swing = s.swing;
  $('page').innerHTML = `<section class="in"><div class="pick" role="group" aria-label="Shot">${SHOTS.map(x => `<button data-go="shot-${x.id}" aria-pressed="${x === s}">${x.name}</button>`).join('')}</div>
    <h2 style="margin-top:24px">${s.name}</h2><ul class="focus">${s.focus.map(f => `<li>${f}</li>`).join('')}</ul>
    <div class="cols">${s.sections.map(x => `<div><h3>${x.h}</h3>${ul(x.items)}</div>`).join('')}</div></section>
    ${s.swing ? swingHTML(false) : ''}
    <section class="in"><h2>Drills that train it</h2>${cards(s.drills.map(drillBy))}</section>`;
  if (s.swing) showFrame();
}
function drills() {
  const by = src => DRILLS.filter(d => d.src === src);
  $('page').innerHTML = `<section class="in"><h2>Coaches' drills</h2>${cards(by('coach'))}</section>
  <section class="tint"><div class="in"><h2>Suggested drills</h2><p class="soft">Not from the coaches. Built around their cues, so check with them first.</p>${cards(by('added'))}
  ${hidden.size ? `<p style="margin-top:14px"><button class="link" data-restore>Bring back hidden drills (${hidden.size})</button></p>` : ''}</div></section>`;
}
function oneDrill(id) {
  drill = drillBy(id); vari = 0; step = 0;
  $('page').innerHTML = `<section class="in"><button class="link" data-go="drills">All drills</button>
    <p class="src">${drill.shot}, ${drill.src === 'coach' ? "from the coaches' notes" : 'suggested drill'}</p><h2>${drill.name}</h2><p style="max-width:65ch;margin-top:8px">${drill.sum}</p>
    ${drill.variants ? `<div class="pick" style="margin-top:16px" role="group" aria-label="Version">${drill.variants.map((v, i) => `<button data-v="${i}" aria-pressed="${!i}">${v.n}</button>`).join('')}</div>` : ''}
    <div class="stage"><div><svg id="court" viewBox="0 0 360 552" role="img"></svg></div><div><ol class="steps" id="steps"></ol>
      <div class="ctl"><button class="go" id="dPlay"></button></div><p class="note" style="margin-top:12px">M is Melody, C is the coach. Yellow is the ball and white is how she moves.</p></div></div>
    <div class="three"><div><h3>Watch for</h3>${ul(drill.watch)}</div><div><h3>Suggested reps</h3><p>${drill.reps}</p></div><div><h3>Make it harder</h3>${ul(drill.next)}</div></div>
    <p class="note">Reps, watch points and progressions are suggestions${drill.src === 'coach' ? ', not part of the coaches\' notes' : ''}. ${drill.src === 'added' ? `<button class="link" data-hide="${drill.id}">Hide this drill</button>` : ''}</p></section>`;
  drawCourt(1); renderSteps();
}
function log() {
  $('page').innerHTML = `<section class="in"><h2 style="margin-bottom:20px">Lesson notes</h2>${LOG.map(l => `<article class="day"><h3>${l.date}</h3><div>${l.parts.map(([h, a]) => `<h4>${h}</h4>${ul(a)}`).join('')}</div></article>`).join('')}</section>`;
}
function route(top) {
  halt(); playing = false; frame = 0;
  const h = location.hash.slice(1), d = h.startsWith('drill-') && drillBy(h.slice(6));
  const tab = d || h === 'drills' ? 'drills' : h.startsWith('shot-') ? 'shot-forehand' : h === 'notes' ? 'notes' : 'now';
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.go === tab));
  if (d) oneDrill(d.id); else if (tab === 'drills') drills(); else if (tab === 'notes') log(); else if (tab === 'now') now(); else shots(h.slice(5));
  if (top) scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset;
  if (v.go) { if (location.hash.slice(1) === v.go) route(true); else location.hash = v.go; }
  else if (v.sw || v.f) { halt(); playing = false; frame = +(v.f || 0); if (v.sw) swing = v.sw; showFrame(); }
  else if (b.id === 'swPlay') playSwing();
  else if (b.id === 'dPlay') playDrill();
  else if (v.s) { halt(); playing = false; step = +v.s; runStep(); }
  else if (v.v) { halt(); playing = false; vari = +v.v; step = 0; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawCourt(1); renderSteps(); }
  else if (v.hide) { hidden.add(v.hide); save(); location.hash = 'drills'; }
  else if ('restore' in v) { hidden.clear(); save(); drills(); }
});
addEventListener('hashchange', () => route(true));
route();
/* Offline use, when opened as a website. */
try { if (location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
