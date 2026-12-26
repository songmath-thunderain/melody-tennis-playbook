{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOME = document.documentElement.dataset.start || 'now'; // melody.html opens Melody's version
const tip = x => typeof x === 'string' ? x : `${x.t} <time>${x.d}</time>`;
const ul = a => `<ul>${a.map(x => `<li>${tip(x)}</li>`).join('')}</ul>`;
const drillBy = id => DRILLS.find(d => d.id === id);
const CATS = ['All', ...new Set(DRILLS.map(d => d.cat))];
let raf = 0, timer = 0, playing = false, swing = null, slow = false, cat = 'All', kid = false;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

/* Suggested drills can be hidden. The choice stays on this device and applies to both versions. */
const hidden = new Set(load('melody.hiddenDrills', []));
const saveHidden = () => save('melody.hiddenDrills', [...hidden]);
const shown = d => d && !(d.src === 'added' && hidden.has(d.id));

/* What Melody finished today. Starts fresh each day, on this device only. */
const today = () => new Date().toLocaleDateString('en-CA');
function doneToday() { const d = load('melody.today', {}); return d.day === today() ? d : {day: today(), n: {}}; }
const isDone = id => (doneToday().n[id] || 0) >= KID[id].x;

const card = d => `<li><button data-go="drill-${d.id}"><small>${d.cat}${d.src === 'added' ? ', suggested' : ", coaches' drill"}</small><b>${d.name}</b><span>${d.sum}</span></button></li>`;
const cards = list => `<ul class="list">${list.filter(shown).map(card).join('')}</ul>`;

/* ---------- Swing panel, used in both versions ---------- */
const panel = (stroke, pick) => `<div class="clay"><div class="in swing"><svg id="fig" viewBox="0 -4 340 272" role="img"></svg><div>
  ${pick ? `<div class="pick" role="group" aria-label="Stroke"><button data-sw="forehand">Forehand</button><button data-sw="backhand">Backhand</button></div>` : ''}
  <h2 id="swT" aria-live="polite"></h2>${kid ? '' : '<p class="d" id="swD"></p>'}
  <ol class="frames" id="frames"></ol>
  <input type="range" id="scrub" min="0" max="1000" value="0" aria-label="Move through the swing">
  <div class="ctl"><button class="go" id="swPlay"></button><button class="alt" id="swSlow" aria-pressed="false">Slow motion</button>${kid ? reader : ''}</div></div></div></div>`;
function mountSwing(stroke) {
  if (swing) swing.stop();
  const F = SWINGS[stroke].frames;
  $('frames').innerHTML = F.map((x, i) => `<li><button data-f="${i}">${kid ? i + 1 : x.t}</button></li>`).join('');
  document.querySelectorAll('[data-sw]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sw === stroke));
  let was = null;
  swing = makeSwing($('fig'), stroke, s => {
    $('scrub').value = s.pos * 1000;
    if (s.changed) {
      $('swT').textContent = kid ? s.frame.k : s.frame.t;
      if (!kid) $('swD').textContent = s.frame.d;
      document.querySelectorAll('[data-f]').forEach((b, i) => b.setAttribute('aria-current', i === s.i));
    }
    if (was !== s.playing) { was = s.playing; $('swPlay').textContent = s.playing ? 'Pause' : kid ? 'Play' : 'Play the swing'; }
  });
  swing.speed(slow ? .28 : .75);
  $('swSlow').setAttribute('aria-pressed', slow);
}

/* ---------- Court ---------- */
const S = 30, X = x => (x + 6) * S, Y = y => (15.6 - y) * S;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const line = p => p.map((q, i) => `${i ? 'L' : 'M'}${X(q[0])} ${Y(q[1])}`).join('');
function along(p, t) { // point part of the way along a path
  const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
  let left = d.reduce((a, b) => a + b, 0) * t, i = 0;
  while (i < d.length - 1 && left > d[i]) left -= d[i++];
  return mix(p[i], p[i + 1], d[i] ? Math.min(1, left / d[i]) : 1);
}
let drill, vari = 0, step = 0;
const steps = () => drill.variants ? drill.variants[vari].steps : drill.steps;
const who = (k, [x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="16" fill="${k === 'M' ? '#fff' : '#33182b'}" stroke="#fff" stroke-width="2"/><text x="${X(x)}" y="${Y(y) + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="${k === 'M' ? '#33182b' : '#fff'}">${k}</text>`;
const dot = ([x, y], r = 8) => `<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="#e6f24a" stroke="#33182b" stroke-width="2"/>`;
function drawCourt(t) {
  const st = steps()[step], w = (a, b, c, d, n = 2.5) => `<path d="${line([[a, b], [c, d]])}" stroke="#fff" stroke-width="${n}"/>`;
  let g = `<rect x="${X(-5.485)}" y="0" width="${10.97 * S}" height="${Y(0)}" fill="#c94b2e"/>`
    + w(-5.485, 0, 5.485, 0, 4) + [-5.485, -4.115, 4.115, 5.485].map(x => w(x, 0, x, 15.6)).join('') + w(-4.115, 5.485, 4.115, 5.485) + w(0, 5.485, 0, 15.6) + w(0, 0, 0, .3)
    + `<path d="${line([[-5.9, 11.885], [5.9, 11.885]])}" stroke="#33182b" stroke-width="7"/><path d="${line([[-5.9, 11.885], [5.9, 11.885]])}" stroke="#fff" stroke-width="3"/><text x="${X(-5.3)}" y="${Y(drill.rope ? 11.2 : 12.1)}" fill="#fff" font-size="15" font-weight="700">Net</text>`;
  if (drill.rope) g += `<path d="${line([[-5.9, 12.15], [5.9, 12.15]])}" stroke="#e6f24a" stroke-width="3"/><text x="${X(-5.3)}" y="${Y(12.4)}" fill="#fff" font-size="15" font-weight="700">String above the net</text>`;
  if (st.fence) g += `<path d="${line([[-5.9, -2.5], [5.9, -2.5]])}" stroke="#33182b" stroke-width="7" stroke-dasharray="4 4"/><text x="${X(-5.7)}" y="${Y(-2.05)}" fill="#fff" font-size="15" font-weight="700">Fence</text>`;
  if (drill.target) g += `<circle cx="${X(drill.target[0])}" cy="${Y(drill.target[1])}" r="30" fill="#fff" opacity=".3"/><circle cx="${X(drill.target[0])}" cy="${Y(drill.target[1])}" r="30" fill="none" stroke="#fff" stroke-width="3"/>`;
  if (drill.ladder) { const [a, b] = drill.ladder; for (let y = a[1]; y < b[1]; y += .6) g += `<rect x="${X(a[0] - .6)}" y="${Y(y + .6)}" width="${1.2 * S}" height="${.6 * S}" fill="none" stroke="#e6f24a" stroke-width="2.5"/>`; }
  g += (drill.cones || []).map(([x, y]) => `<path d="M${X(x)} ${Y(y) - 13}l9 20h-18z" fill="#e6f24a" stroke="#33182b" stroke-width="2"/>`).join('') + (drill.balls || []).map(b => dot(b, 7)).join('');
  const pos = {...st.at};
  for (const [k, p] of Object.entries(st.move || {})) {
    pos[k] = along(p, t);
    g += `<circle cx="${X(p[0][0])}" cy="${Y(p[0][1])}" r="7" fill="none" stroke="#fff" stroke-width="2"/><path d="${line(p)}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" ${st.shuffle ? 'stroke-dasharray="10 6"' : ''}/>`;
  }
  let b = '';
  if (st.ball) {
    const [p, q] = st.ball, m = mix(p, q, .5), c = [m[0] + (st.drop ? 0 : .7), m[1]];
    g += `<path d="M${X(p[0])} ${Y(p[1])}Q${X(c[0])} ${Y(c[1])} ${X(q[0])} ${Y(q[1])}" fill="none" stroke="#e6f24a" stroke-width="3.5" stroke-dasharray="7 6"/>`;
    b = dot(mix(mix(p, c, t), mix(c, q, t), t));
  }
  $('court').innerHTML = g + Object.entries(pos).map(([k, p]) => who(k, p)).join('') + b;
}
function renderSteps() {
  const st = steps();
  $('court').setAttribute('aria-label', `Court from above. ${st[step].t}. ${st[step].d}`);
  if (!kid) $('steps').innerHTML = st.map((s, i) => `<li><button data-s="${i}" aria-current="${i === step}"><i>${i + 1}</i><b>${s.t}</b><span>${s.d}</span></button></li>`).join('');
  $('dPlay').textContent = playing ? 'Pause' : kid ? 'Show me' : 'Play the drill';
}
function runStep(done) {
  const st = steps()[step], far = st.move ? Math.max(...Object.values(st.move).map(p => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0))) : 0;
  const ms = calm ? 0 : st.move ? Math.min(3200, 700 + far * 230) : st.ball ? (st.drop ? 600 : 1000) : 0, t0 = performance.now();
  renderSteps();
  const tick = now => {
    const u = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1;
    drawCourt(st.move ? u * u * (3 - 2 * u) : u);
    if (u < 1) raf = requestAnimationFrame(tick); else if (done) timer = setTimeout(done, ms ? 350 : 1700);
  };
  tick(t0);
}
const halt = () => { cancelAnimationFrame(raf); clearTimeout(timer); playing = false; };
function playDrill() {
  if (playing) { halt(); drawCourt(1); renderSteps(); return; }
  playing = true; if (step === steps().length - 1) step = 0;
  const next = () => { if (step < steps().length - 1) { step++; runStep(next); } else { playing = false; renderSteps(); } };
  runStep(next);
}

/* ---------- Parent and coach ---------- */
function now() {
  const plan = NOW.plan.filter(([id]) => shown(drillBy(id)));
  $('page').innerHTML = `${panel('forehand', true)}
  <section class="in"><h2>Work on this now</h2><p class="soft">From the latest lesson, ${NOW.date}</p>
    <ul class="cues">${NOW.cues.map(c => `<li><button data-go="${c.go}"><b>${c.t}</b><span class="soft">${c.why}</span></button></li>`).join('')}</ul></section>
  <section class="tint"><div class="in"><h2>See it, fix it</h2><ul class="fix">${FIXES.filter(f => !f.go.startsWith('drill-') || shown(drillBy(f.go.slice(6)))).map(f => `<li><button data-go="${f.go}"><b>${f.see}</b>${f.say}</button></li>`).join('')}</ul></div></section>
  <section class="in"><h2>This week's practice</h2><p class="soft">A suggested ${plan.reduce((a, p) => a + p[1], 0)} minutes. Melody sees the same list in her version.</p>
    <ol class="plan">${plan.map(([id, m]) => `<li><button data-go="drill-${id}"><i>${m}<small>min</small></i><b>${drillBy(id).name}</b><span class="soft">${drillBy(id).sum}</span></button></li>`).join('')}</ol></section>`;
  mountSwing('forehand');
}
function shots(id) {
  const s = SHOTS.find(x => x.id === id) || SHOTS[1];
  $('page').innerHTML = `<section class="in"><div class="pick" role="group" aria-label="Shot">${SHOTS.map(x => `<button data-go="shot-${x.id}" aria-pressed="${x === s}">${x.name}</button>`).join('')}</div>
    <h2 style="margin-top:24px">${s.name}</h2><ul class="focus">${s.focus.map(f => `<li>${f}</li>`).join('')}</ul>
    <div class="cols">${s.sections.map(x => `<div><h3>${x.h}</h3>${ul(x.items)}</div>`).join('')}</div></section>
    ${s.swing ? panel(s.swing, false) : ''}
    <section class="in"><h2>Drills that train it</h2>${cards(s.drills.map(drillBy))}</section>`;
  if (s.swing) mountSwing(s.swing);
}
function drills() {
  const by = src => DRILLS.filter(d => d.src === src && shown(d) && (cat === 'All' || d.cat === cat)), a = by('coach'), b = by('added');
  $('page').innerHTML = `<section class="in"><div class="pick" role="group" aria-label="Show">${CATS.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('')}</div>
  ${a.length ? `<h2 style="margin-top:24px">Coaches' drills</h2>${cards(a)}` : ''}</section>
  <section class="tint"><div class="in"><h2>Suggested drills</h2><p class="soft">Not from her coaches. Picked for a serious 7-year-old, so check new ones with them first.</p>${cards(b)}
  ${hidden.size ? `<p style="margin-top:14px"><button class="link" data-restore>Bring back hidden drills (${hidden.size})</button></p>` : ''}</div></section>`;
}
const court = '<svg id="court" viewBox="0 0 360 552" role="img"></svg>';
function oneDrill(id) {
  drill = drillBy(id); vari = 0; step = 0;
  $('page').innerHTML = `<section class="in"><button class="link" data-go="drills">All drills</button>
    <p class="src">${drill.cat}, ${drill.src === 'coach' ? "from the coaches' notes" : 'suggested drill'}</p><h2>${drill.name}</h2><p style="max-width:65ch;margin-top:8px">${drill.sum}</p>
    ${drill.variants ? `<div class="pick" style="margin-top:16px" role="group" aria-label="Version">${drill.variants.map((v, i) => `<button data-v="${i}" aria-pressed="${!i}">${v.n}</button>`).join('')}</div>` : ''}
    <div class="stage"><div>${court}</div><div><ol class="steps" id="steps"></ol>
      <div class="ctl"><button class="go" id="dPlay"></button></div><p class="note" style="margin-top:12px">M is Melody, C is the coach. Yellow is the ball and white is how she moves.</p></div></div>
    <div class="three"><div><h3>Watch for</h3>${ul(drill.watch)}</div><div><h3>Suggested reps</h3><p>${drill.reps}</p></div><div><h3>Make it harder</h3>${ul(drill.next)}</div></div>
    <p class="note">Reps, watch points and progressions are suggestions${drill.src === 'coach' ? ', not part of the coaches\' notes' : ''}. <button class="link" data-go="play-${id}">See Melody's page</button> ${drill.src === 'added' ? `<button class="link" data-hide="${id}">Hide this drill</button>` : ''}</p></section>`;
  drawCourt(1); renderSteps();
}
function log() {
  $('page').innerHTML = `<section class="in"><h2 style="margin-bottom:20px">Lesson notes</h2>${LOG.map(l => `<article class="day"><h3>${l.date}</h3><div>${l.parts.map(([h, a]) => `<h4>${h}</h4>${ul(a)}`).join('')}</div></article>`).join('')}</section>`;
}

/* ---------- Melody's version ---------- */
const canRead = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const reader = canRead ? '<button class="alt" data-read>Read to me</button>' : '';
const hush = () => { if (canRead) speechSynthesis.cancel(); };
function readAloud(text) { hush(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .85; speechSynthesis.speak(u); }
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L19 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const game = d => `<li><button data-go="play-${d.id}" class="${isDone(d.id) ? 'did' : ''}"><i>${isDone(d.id) ? tick : ''}</i><b>${KID[d.id].n}</b><span>${isDone(d.id) ? 'Done today' : KID[d.id].solo ? 'You can do this alone' : 'Do this with a grown-up'}</span></button></li>`;
const games = list => `<ul class="games">${list.filter(shown).map(game).join('')}</ul>`;
function kidHome() {
  const plan = NOW.plan.map(p => drillBy(p[0])).filter(shown), n = plan.filter(d => isDone(d.id)).length;
  $('page').innerHTML = `${panel('forehand', true)}
  <section class="in"><h2>${n === plan.length && n ? 'You did it all today!' : "Today's practice"}</h2><p class="soft">${n} of ${plan.length} done</p>${games(plan)}</section>
  <section class="tint"><div class="in"><h2>My 3 big rules</h2><ol class="rules">${RULES.map(r => `<li>${r}</li>`).join('')}</ol>${canRead ? '<button class="go" data-read>Read to me</button>' : ''}</div></section>`;
  mountSwing('forehand');
}
function kidSwings() { $('page').innerHTML = panel('forehand', true); mountSwing('forehand'); }
function kidGames() {
  $('page').innerHTML = CATS.slice(1).map((c, i) => [c, DRILLS.filter(d => d.cat === c && shown(d)), i]).filter(x => x[1].length)
    .map(([c, l, i]) => `<section class="${i % 2 ? 'tint' : ''}"><div class="in"><h2>${c === 'Footwork' ? 'Fast feet' : c === 'Rally' ? 'Rally games' : c}</h2>${games(l)}</div></section>`).join('');
}
function kidGame(id) {
  drill = drillBy(id); vari = 0; step = 0; const k = KID[id];
  $('page').innerHTML = `<section class="in"><button class="link" data-go="my-games">All my games</button><h2 style="margin-top:8px">${k.n}</h2>
    <div class="stage"><div>${court}<p class="soft" style="margin-top:8px">M is you. C is your coach.</p></div><div>
    <ol class="rules">${k.s.map(x => `<li>${x}</li>`).join('')}</ol><div class="ctl"><button class="go" id="dPlay"></button>${reader}</div>
    <h3 style="margin-top:28px">Tap a ball each time you do it</h3><div class="count" id="count"></div><p class="yay" id="yay" role="status"></p></div></div></section>`;
  drawCourt(1); renderSteps(); drawCount();
}
function drawCount() {
  const id = drill.id, x = KID[id].x, n = Math.min(x, doneToday().n[id] || 0);
  $('count').innerHTML = Array.from({length: x}, (_, i) => `<button data-n="${i + 1}" aria-pressed="${i < n}" aria-label="${i + 1}">${i + 1}</button>`).join('');
  $('yay').textContent = n >= x ? 'You did it! Great work.' : '';
}

/* ---------- Moving around ---------- */
const TABS = {parent: [['now', 'Now'], ['shot-forehand', 'Shots'], ['drills', 'Drills'], ['notes', 'Notes']], kid: [['melody', 'Today'], ['my-swings', 'My swings'], ['my-games', 'My games']]};
function route(top) {
  halt(); hush(); if (swing) { swing.stop(); swing = null; }
  const h = location.hash.slice(1) || HOME, d = /^(drill|play)-/.test(h) && drillBy(h.replace(/^\w+-/, ''));
  kid = h === 'melody' || h.startsWith('my-') || h.startsWith('play-');
  const tab = kid ? (h === 'my-swings' ? h : d || h === 'my-games' ? 'my-games' : 'melody') : d || h === 'drills' ? 'drills' : h.startsWith('shot-') ? 'shot-forehand' : h === 'notes' ? h : 'now';
  document.body.className = kid ? 'kid' : '';
  $('title').textContent = kid ? 'Hi Melody!' : "Melody's tennis playbook";
  $('nav').innerHTML = TABS[kid ? 'kid' : 'parent'].map(([g, n]) => `<button data-go="${g}" aria-current="${g === tab}">${n}</button>`).join('');
  $('swap').textContent = kid ? 'For grown-ups' : "Melody's version";
  $('swap').dataset.go = kid ? 'now' : 'melody';
  if (kid) d ? kidGame(d.id) : tab === 'my-games' ? kidGames() : tab === 'my-swings' ? kidSwings() : kidHome();
  else d ? oneDrill(d.id) : tab === 'drills' ? drills() : tab === 'notes' ? log() : tab === 'now' ? now() : shots(h.slice(5));
  if (top) scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset;
  if (v.go) { if (location.hash.slice(1) === v.go) route(true); else location.hash = v.go; }
  else if (v.sw) mountSwing(v.sw);
  else if (v.f) swing.go(+v.f);
  else if (b.id === 'swPlay') swing.toggle();
  else if (b.id === 'swSlow') { slow = !slow; swing.speed(slow ? .28 : .75); b.setAttribute('aria-pressed', slow); }
  else if (b.id === 'dPlay') playDrill();
  else if (v.s) { halt(); step = +v.s; runStep(); }
  else if (v.v) { halt(); vari = +v.v; step = 0; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawCourt(1); renderSteps(); }
  else if (v.cat) { cat = v.cat; drills(); }
  else if (v.n) { const t = doneToday(), n = +v.n; t.n[drill.id] = t.n[drill.id] === n ? n - 1 : n; save('melody.today', t); drawCount(); }
  else if ('read' in v) readAloud(b.closest('.swing') ? $('swT').textContent : [...b.closest('section').querySelectorAll('.rules li')].map(x => x.textContent).join(' '));
  else if (v.hide) { hidden.add(v.hide); saveHidden(); location.hash = 'drills'; }
  else if ('restore' in v) { hidden.clear(); saveHidden(); drills(); }
});
document.addEventListener('input', e => { if (e.target.id === 'scrub') swing.at(e.target.value / 1000); });
addEventListener('hashchange', () => route(true));
route();
/* Offline use, when opened as a website. */
try { if (location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
