'use strict';
const PAGE = '<!DOCTYPE html>' + document.documentElement.outerHTML; // čistá stránka pro hráče na stejném zařízení
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const UK = window.UKAZKA; // ukázková hra ve složce ukazka: vlastní otázky, vysvětlivky a cviční hráči
const klic = k => UK && k !== 'sk-fotky' ? k.replace(/^sk-/, UK.p || 'uk-') : k; // rozehraná ostrá hra a ukázka se nesmí přepsat
const store = { get(k) { try { return JSON.parse(localStorage.getItem(klic(k))); } catch { return null; } }, set(k, v) { try { localStorage.setItem(klic(k), JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem(klic(k)); } catch {} } };
const rnd = n => { const A = 'ABCDEFGHJKLMNPRSTUVXYZ', b = crypto.getRandomValues(new Uint8Array(n)); return [...b].map(x => A[x % A.length]).join(''); };
const nf = v => Number(v).toLocaleString('cs-CZ', { maximumFractionDigits: 2 });
const av = id => `<span class="av">${face(id)}</span>`;
const chName = id => (CHAR[id] || { n: '' }).n;
// hlášky do patra „Kdo to řekl?“: přijdou odkazem #kdo=…, uloží se jen v prohlížeči u televize a telefony je dostanou až s otázkou
let kdoMsg = '';
if (!UK && location.hash.startsWith('#kdo=')) {
  try {
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(5).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    if (!Array.isArray(d) || !d.length || !d.every(x => typeof x[0] === 'string' && x[1]?.length === 4 && x[1][x[2]])) throw 0;
    store.set('sk-kdo', d); kdoMsg = store.get('sk-kdo') ? `Hlášky do patra „Kdo to řekl?“ jsou uložené v tomhle prohlížeči: ${d.length}. Teď založ hru na televizi.` : 'Prohlížeč si hlášky neuložil. Zkus normální okno, ne anonymní.';
  } catch { kdoMsg = 'Odkaz s hláškami není celý. Zkopíruj ho znovu.'; }
  history.replaceState(null, '', location.pathname + location.search);
}
const TAJ = QS.filter(q => q.taj), KDO = TAJ.length ? (store.get('sk-kdo') || []).slice(0, TAJ.length) : [];
KDO.forEach(([q, a, ok, why], i) => Object.assign(TAJ[i], { q, a, ok, why }));
const FC = QS.find(q => q.foto)?.c, L = 'ABCD', MAX = CHARS.length;
const CODE = /^[A-Z]{4}$/; // každá hra má vlastní kód, takže se hry nikdy nepomíchají
const floors = ci => `<div class="floors" aria-label="Patro ${ci + 1} z ${CATS.length}">${CATS.map((_, i) => `<b class="${i === ci ? 'on' : i < ci ? 'done' : ''}">${i + 1}</b>`).join('')}</div>`;
const pick = a => a[Math.floor(Math.random() * a.length)];
const vyzS = k => VYZVY[k]?.[4] || VYZ_S;
const vyzVsem = k => VYZVY[k]?.[7], vyzB = (k, i) => vyzVsem(k) || VYZ_BODY[i]; // buď každý, kdo uspěl, stejně, nebo první tři
const pl = (n, a, b, c) => n === 1 ? a : n > 1 && n < 5 ? b : c;
const sorted = ps => [...ps].sort((a, b) => b.s - a.s || a.n.localeCompare(b.n, 'cs'));
function boardHTML(ps, mine, limit = 99) {
  const s = sorted(ps), two = s.length > 8;
  return `<ol class="board ${two ? 'two' : ''}" ${two && !mine ? `style="grid-template-rows:repeat(${Math.ceil(s.length / 2)},auto)"` : ''}>${s.map((p, i) => [p, i]).filter(([p, i]) => i < limit || p.i === mine).map(([p, i]) =>
    `<li class="${p.i === mine ? 'mine' : ''}"><u>${s.findIndex(x => x.s === p.s) + 1}</u>${av(p.c)}<span>${esc(p.n)}<small>${esc(chName(p.c))}</small></span><b class="pts">${p.s}</b></li>`).join('')}</ol>`;
}
const podium = ps => { const s = sorted(ps); return `<div class="pod">${[1, 0, 2].map(i => s[i] ? `<div>${av(s[i].c)}${esc(s[i].n)}<p>${i + 1}<small>${s[i].s} b.</small></p></div>` : '<div></div>').join('')}</div>`; };
function confetti() { for (let i = 0; i < 36; i++) { const e = document.createElement('i'); e.className = 'confetti'; e.style.cssText = `left:${Math.random() * 100}%;background:${['#ffcf56', '#ff5f6d', '#2fc4c0', '#fff6e2'][i % 4]};animation-duration:${3 + Math.random() * 4}s;animation-delay:-${Math.random() * 6}s`; app.append(e); } }
function doors(fn) { const d = $('#doors'); d.classList.add('shut'); setTimeout(() => { fn(); d.classList.remove('shut'); }, 600); }
let wl; const awake = async () => { try { wl = await navigator.wakeLock.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wl) awake(); });

// mazání až na druhé klepnutí
const sure = (b, fn) => b.onclick = () => { if (b.dataset.ok) return fn(); const t = b.textContent; b.dataset.ok = 1; b.textContent = 'Opravdu smazat?'; b.classList.add('hot'); setTimeout(() => { delete b.dataset.ok; b.textContent = t; b.classList.remove('hot'); }, 4000); };

/* ---------- úvod ---------- */
function home(msg) {
  document.body.className = 'wide';
  const old = store.get('sk-host'), can = old && Date.now() - old.at < 864e5 && old.phase !== 'end' && CODE.test(old.room);
  app.innerHTML = `<main class="home"><h1>Výtah do roku 2027</h1><div class="sign">${UK ? UK.zn || 'Ukázková jízda' : `${CATS.length} pater`} ▲</div>
  <div class="lift">${['trump', 'noskova', 'babis', 'jimothy', 'swift', 'haaland', 'pavel', 'badbunny'].map(av).join('')}<i class="dr"></i><i class="dr"></i></div>
  <p>${msg ? esc(msg) : UK ? UK.uvod || 'Zkrácená hra s jinými otázkami. Ukáže všechno, co vás na Silvestra čeká.' : 'Silvestrovský kvíz pro celou partu. Každý hraje na svém telefonu.'}</p>
  <form id="jf"><input type="text" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KÓD" aria-label="Kód z televize"><button class="btn">Nastoupit</button></form>
  <p class="soft">Kód najdeš na televizi. Hru zakládá jen jeden člověk, ten u televize.</p>
  <div class="row" style="justify-content:center">${can ? `<button class="ghost" id="old">Pokračovat ve hře ${esc(old.room)}</button><button class="ghost" id="del">Smazat hru ${esc(old.room)}</button>` : ''}<button class="ghost" id="new">Založit hru na televizi</button></div></main>`;
  $('#jf').onsubmit = e => { e.preventDefault(); const c = $('#code').value.trim().toUpperCase(); if (!CODE.test(c)) return $('#code').focus(); try { history.replaceState(null, '', '#' + c); } catch {} player(c); };
  $('#new').onclick = () => { Music.start(); host(null); };
  if (can) { $('#old').onclick = () => { Music.start(); host(old); }; sure($('#del'), () => { store.del('sk-host'); home('Rozehraná hra je smazaná.'); }); }
}

/* ---------- lobby: večírek před výtahem ---------- */
const SAY = ['Kde je bar?', 'Já to vyhraju.', 'Kdo nese chlebíčky?', 'Už je půlnoc?', 'Kdo pustil tuhle hudbu?', 'Jsem tu kvůli salátu.', 'Šetřím se na půlnoc.', 'Nikomu neříkej moje skóre.', 'Tady to žije!', 'Kdo se mnou na panáka?', 'Podvádět se bude?', 'Tohle je můj song!'];
const EMO = [['dance', 'Disko'], ['jump', 'Skok'], ['spin', 'Otočka'], ['say', 'Hláška'], ['floss', 'Floss'], ['griddy', 'Griddy'], ['dab', 'Dab'], ['kazak', 'Kazačok'], ['robot', 'Robot'], ['heli', 'Vrtulník'], ['head', 'Na hlavě'], ['worm', 'Housenka']];
const emoHTML = `<div class="emo">${EMO.map((e, i) => `<button class="ghost" data-e="${i}">${e[1]}</button>`).join('')}</div>`;
function move(m, name) { EMO.forEach(e => m.classList.remove(e[0])); m.getBoundingClientRect(); m.classList.add(name); clearTimeout(m.t); m.t = setTimeout(() => m.classList.remove(name), 3200); }
const stageHTML = `<div class="crew" id="stage"><div class="flags">${'<i></i>'.repeat(14)}</div><div class="ball"></div><i class="beam a"></i><i class="beam b"></i><i class="beam c"></i>
  <div class="gate"><span class="sign" id="aboard"></span><div class="cab"><i></i><i></i></div></div><div class="floor"></div></div>`;
function stageSync(ps, silent) {
  const st = $('#stage'), n = ps.length; st.ps = ps;
  const cols = n <= 5 ? 5 : n <= 12 ? 6 : 8, rows = Math.max(1, Math.ceil(n / cols));
  st.querySelectorAll('.fig').forEach(f => ps.some(p => p.i === f.dataset.i) || f.remove());
  st.style.setProperty('--w', `min(${88 / cols}cqw, ${[0, 33, 25, 17][rows]}cqh)`);
  st.classList.toggle('mid', !!st.dataset.mid); $('#aboard').textContent = st.dataset.mid || (n ? `Na palubě ${n}` : 'Čeká se na hosty');
  ps.forEach((p, i) => {
    let f = st.querySelector(`[data-i="${p.i}"]`); const fresh = !f;
    if (fresh) {
      f = document.createElement('button'); f.className = 'fig'; f.born = Date.now(); f.dataset.i = p.i; if (!st.dataset.mid) f.title = 'Vyhodit z výtahu';
      f.innerHTML = `<b>${st.dataset.mid ? ps.findIndex(x => x.s === p.s) + 1 + '. ' : ''}${esc(p.n)}</b>${st.dataset.mid && p.s && p.s === ps[0].s ? '<svg class="crown" viewBox="0 0 60 40"><path d="M4 36 1 9l16 11L30 2l13 18L59 9l-3 27z" fill="#f0c75e" stroke="#8a5f16" stroke-width="2.500" stroke-linejoin="round"/></svg>' : ''}<span class="mv d${i % 4}">${figure(p.c)}</span>`; st.append(f);
      if (!silent) { f.classList.add('in'); st.querySelector('.cab').classList.add('open'); clearTimeout(st.t); st.t = setTimeout(() => st.querySelector('.cab').classList.remove('open'), 1500); f.getBoundingClientRect(); }
    }
    const r = Math.floor(i / cols), m = Math.min(cols, n - r * cols), k = i % cols;
    // střídavě od středu do stran, zadní řady výš a za přední
    const x = 50 + ((k % 2 ? 1 : -1) * Math.ceil(k / 2) + (m % 2 ? 0 : -.5) * 1) * (92 / cols), pos = `${x}%`, bt = `${3 + r * [0, 0, 27, 19][rows]}%`;
    const go = () => { if (f.style.left !== pos || f.style.bottom !== bt) { f.classList.add('walk'); clearTimeout(f.t); f.t = setTimeout(() => f.classList.remove('walk'), 1100); } f.style.left = pos; f.style.bottom = bt; f.style.zIndex = 9 - r; f.classList.remove('in'); };
    if (fresh && !silent) { setTimeout(() => $('#stage') === st && stageSync(st.ps), 450); setTimeout(() => bubble(p.i), 1700); } else if (!f.classList.contains('in') || Date.now() - f.born > 400) go();
  });
}
function bubble(i, txt) {
  const f = $(`#stage [data-i="${i}"]`); if (!f) return;
  if (!f.style.left) return;
  const st = $('#stage'), old = st.querySelectorAll('q'); old.forEach(q => (q.dataset.q === i || old.length > 2 && q === old[0]) && q.remove());
  const q = document.createElement('q'), x = parseFloat(f.style.left); q.dataset.q = i; q.textContent = txt || SAY[Math.floor(Math.random() * SAY.length)];
  q.style.left = `clamp(115px, ${x}%, calc(100% - 115px))`; q.style.bottom = `${st.clientHeight * parseFloat(f.style.bottom) / 100 + f.offsetHeight + 6}px`; st.append(q); setTimeout(() => q.remove(), 2800);
}
function emote(i, e) {
  const f = $(`#stage [data-i="${i}"]`); if (!f || !EMO[e]) return;
  if (EMO[e][0] === 'say') return bubble(i);
  move(f.querySelector('.mv'), EMO[e][0]);
}

/* ---------- fotky party: zůstávají jen v tomhle prohlížeči ---------- */
const spolu = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} a ${l[l.length - 1]}` : l[0] || '';
let Fotky = UK?.fotky ? UK.fotky : (store.get('sk-fotky') || []).map(f => ({ d: f.d, l: (f.l || []).filter(n => PARTA.includes(n)) }));
const MAXF = QS.filter(q => q.foto).length;
function saveFotky() { try { localStorage.setItem('sk-fotky', JSON.stringify(Fotky)); return true; } catch { return false; } }
// jména z názvu souboru: „Adam a Tom.jpg“, „adam_tom (1).jpg“, „AdamTom2.jpg“. Název sám se nikam neukládá.
const PREZ = { luky: 'Lukáš', simi: 'Šimon', tomas: 'Tom', tomik: 'Tom', vitek: 'Víťa', tereza: 'Terka', terezka: 'Terka', anna: 'Anička', jakub: 'Kuba', michal: 'Míša', michaela: 'Míša' };
const holy = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function jmenaZ(nazev) {
  const t = holy(nazev).replace(/\.[^.]*$/, '').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z]+/);
  return PARTA.filter(n => t.some(x => x === holy(n).toLowerCase() || PREZ[x] === n));
}
async function shrink(file) {
  const u = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = u; await im.decode();
    const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    let d, ql = .82; do d = c.toDataURL('image/jpeg', ql); while (d.length > 300000 && (ql -= .1) > .3); // dvanáct fotek se tak vejde do úložiště prohlížeče
    return d;
  } finally { URL.revokeObjectURL(u); }
}
function fotkyPanel(done) {
  const o = document.createElement('div'); o.className = 'pause'; document.body.append(o); let msg = '';
  const paint = () => {
    const y = $('.fl')?.scrollTop || 0;
    o.innerHTML = `<div class="fp" role="dialog" aria-modal="true" aria-label="Fotky party"><h2>Fotky party</h2><p>Ke každé fotce naklikej všechny, kdo na ní jsou. Když se soubor jmenuje třeba „Adam a Tom.jpg“, jména se vyplní sama. Fotky zůstanou jen v tomhle prohlížeči a na web se nenahrají.</p>
      <div class="fl">${Fotky.map((f, i) => `<div><img src="${f.d}" alt=""><div class="lidi">${PARTA.map(n => `<button data-i="${i}" data-n="${n}" aria-pressed="${f.l.includes(n)}">${n}</button>`).join('')}</div><button class="ghost" data-x="${i}">Smazat</button></div>`).join('')}</div>
      ${msg ? `<p class="soft">${esc(msg)}</p>` : ''}${Fotky.length < MAXF ? `<label class="btn">Vybrat fotky<input type="file" id="ff" accept="image/*" multiple hidden></label>` : ''}<button class="ghost" id="fd">Hotovo</button></div>`;
    $('.fl').scrollTop = y;
    o.querySelectorAll('[data-n]').forEach(e => e.onclick = () => { const f = Fotky[e.dataset.i], n = e.dataset.n; f.l = PARTA.filter(x => x === n ? !f.l.includes(n) : f.l.includes(x)); e.setAttribute('aria-pressed', f.l.includes(n)); saveFotky(); });
    o.querySelectorAll('[data-x]').forEach(e => e.onclick = () => { Fotky.splice(+e.dataset.x, 1); msg = ''; saveFotky(); paint(); });
    if ($('#ff')) $('#ff').onchange = async e => {
      const fs = [...e.target.files], free = MAXF - Fotky.length; let bad = 0; msg = 'Připravuji fotky.'; paint();
      for (const f of fs.slice(0, free)) try { Fotky.push({ d: await shrink(f), l: jmenaZ(f.name) }); } catch { bad++; }
      msg = [bad ? `${bad}× se fotku nepovedlo otevřít. Ulož ji jako JPG a zkus to znovu.` : '', fs.length > free ? `Vejde se nejvýš ${MAXF} fotek.` : '', saveFotky() ? '' : 'Prohlížeč si fotky neuloží, po obnovení stránky je vyber znovu.'].filter(Boolean).join(' '); paint();
    };
    $('#fd').onclick = () => {
      if (Fotky.some(f => !f.l.length)) { msg = 'U některé fotky chybí jméno. Vyber ho, nebo fotku smaž.'; return paint(); }
      o.remove(); done();
    };
  };
  paint();
}
const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/* ---------- moderátor: jediný, kdo počítá body ---------- */
function host(saved) {
  document.body.className = 'wide'; awake();
  const G = saved || { id: rnd(8), room: rnd(4), phase: 'lobby', qi: 0, players: [], ans: {}, res: null, auto: true };
  let played = 0, paused = 0, end = 0, playing = false, busy = false, autoAt = 0, lastTick = 0, seen = {}, gone = G.gone || (G.gone = []);
  if (saved && G.phase === 'q') end = Date.now() + (G.drink === 'pit' && G.lok?.includes(G.qi) ? LOK_S : SECS[QS[G.qi].t]) * 1000; // po obnovení stránky otázka běží znovu
  // moderátor smí být jen jeden: h = tahle obrazovka, b = kdy převzala hru; novější vyhrává
  const me = rnd(8); let born = Date.now(), off = false, since = Date.now();
  const rival = m => {
    if (off || typeof m.h !== 'string' || m.h === me || typeof m.b !== 'number') return;
    if (Date.now() - since < 4000) { if (m.b >= born) born = m.b + 1; return; }
    if (m.b > born) { off = true; G.phase = 'end'; $('iframe')?.remove(); if (Music.on) Music.toggle(); app.innerHTML = '<main class="home"><h2 style="font-size:clamp(30px,5vw,52px)">Hru převzala jiná obrazovka</h2><p>Tuhle můžeš zavřít, nebo na ní nastoupit jako hráč.</p><button class="btn" id="jo">Nastoupit do hry</button></main>'; $('#jo').onclick = () => { location.hash = G.room; }; }
  };
  G.drink = G.drink || UK?.drink || 'pit'; if (G.phase === 'pen' && G.pen) G.pen.r = 1; if (G.phase === 'vyz' && G.vz?.st === 1) G.vz.st = 0;
  // fotkové otázky se skládají z vybraných fotek; prázdná místa se přeskočí
  const has = i => QS[i].taj ? !!QS[i].q && !G.noKdo : !QS[i].foto || !!G.fo?.[QS[i].foto - 1];
  const dalsi = () => QS.some((x, i) => i > G.qi && has(i));
  const Q = () => {
    const q = QS[G.qi]; if (!QS.some(x => x.c === q.c && (x.foto || x.taj))) return q;
    const run = QS.map((x, i) => i).filter(i => QS[i].c === q.c && has(i)), f = q.foto && G.fo?.[q.foto - 1];
    return { ...q, no: run.indexOf(G.qi) + 1, of: run.length, ...(q.taj ? { last: run[run.length - 1] === G.qi } : f ? { a: f.a, ok: f.ok, last: run[run.length - 1] === G.qi, why: `Na fotce: ${f.a[f.ok]}. Bylo to poznat, nebo to chtělo ještě jeden panák?` } : {}) };
  };
  const setFotky = () => {
    // špatné možnosti: stejný počet lidí z party, u skupin se vždycky aspoň jeden liší
    G.fo = mix(Fotky.map((f, ix) => ({ ix, l: f.l })).filter(f => f.l.length)).slice(0, MAXF).map(({ ix, l }) => {
      const jm = l => spolu(PARTA.filter(n => l.includes(n))), a = [jm(l)], cizi = PARTA.filter(n => !l.includes(n));
      for (let t = 0; a.length < 4 && t < 500; t++) {
        const k = cizi.length ? 1 + Math.floor(Math.random() * Math.min(l.length, cizi.length)) : 0;
        const x = jm(k ? [...mix(l).slice(k), ...mix(cizi).slice(0, k)] : mix(l).slice(1)); if (x && !a.includes(x)) a.push(x);
      }
      const m = mix(a); return { ix, a: m, ok: m.indexOf(a[0]) };
    });
  };
  // otázky o lok: krátké otázky s výběrem odpovědi, rovnoměrně po hře; kdo to splete nebo zaspí, pije
  const setLoky = () => {
    const a = QS.map((q, i) => i).filter(i => i > 1 && QS[i].t === 'abcd' && !QS[i].last && !QS[i].foto && !QS[i].taj && !QS[i].snd && (QS[i].q + QS[i].a.join('')).length < 118), n = Math.min(a.length, UK ? 1 : LOK_OTAZEK), d = a.length / n;
    G.lok = Array.from({ length: n }, (_, k) => a[Math.floor((k + Math.random()) * d)]);
  };
  const oLok = () => G.drink === 'pit' && !!G.lok?.includes(G.qi);
  const sekund = () => oLok() ? LOK_S : SECS[QS[G.qi].t];
  const kdoTxt = () => !KDO.length ? 'nenahráno' : G.noKdo ? 'vypnuté' : KDO.length;
  const party = () => (G.phase === 'lobby' || G.phase === 'board') && !!$('#stage');
  const save = () => { G.at = Date.now(); store.set('sk-host', G); };
  const online = p => Date.now() - (seen[p.i] || 0) < 14000;
  const pub = () => ({ h: me, b: born, g: G.id, v: Date.now(), ph: G.phase, qi: G.qi, lk: oLok() ? 1 : 0, pz: paused ? 1 : 0, left: Math.max(0, end - (paused || Date.now())), got: Object.keys(G.ans), qx: (({ q, a, ok, no, of, why, foto }) => QS[G.qi].taj ? { q, a, ok, no, of, why } : QS[G.qi].c === FC ? { a, ok, no, of, why, foto } : null)(Q()), res: G.res, gone, dr: G.drink, vz: G.phase === 'vyz' || G.phase === 'board' ? G.vz : null, pen: G.phase === 'pen' ? G.pen : null, ps: G.players.map(({ i, n, c, s }) => ({ i, n, c, s })) });
  const cast = () => { if (!off) Net.send('s', pub()); };

  const prijmi = m => {
    if (off || typeof m.i !== 'string' || !/^[A-Z]{6}$/.test(m.i) || typeof m.k !== 'string' || gone.includes(m.i)) return;
    let p = G.players.find(x => x.i === m.i);
    if (p && p.k !== m.k) return;
    if (!p) {
      if (m.t !== 'join' || G.phase === 'end' || G.players.length >= MAX || !Object.hasOwn(CHAR, m.c) || G.players.some(x => x.c === m.c)) return;
      let n = String(m.n || '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Bezejmenný';
      for (let j = 2, b = n; G.players.some(x => x.n.toLowerCase() === n.toLowerCase()); j++) n = `${b} ${j}`;
      p = { i: m.i, k: m.k.slice(0, 20), n, c: m.c, s: 0, st: 0 };
      G.players.push(p); seen[p.i] = Date.now(); save(); cast();
      if (G.phase === 'lobby') { Music.ding(); draw(); }
      return;
    }
    seen[p.i] = Date.now();
    if (m.t === 'emo' && party()) return emote(p.i, m.e);
    if (m.t === 'give' && !paused && G.phase === 'pen' && m.q === G.qi && G.pen.r) {
      const P = G.pen, ok = i => i !== p.i && G.players.some(x => x.i === i);
      if (P.give === p.i && !P.who.length && Array.isArray(m.to) && m.to.length === P.n && m.to.every(ok)) { P.who = [...new Set(m.to)]; P.cnt = P.who.map(i => m.to.filter(x => x === i).length); }
      else return;
      Music.ding(); if (autoAt) autoAt = Date.now() + (G.pen.x ? 11000 : 5000); save(); draw(); cast(); return;
    }
    if (m.t === 'ans' && !paused && G.phase === 'q' && m.q === G.qi && !G.ans[p.i] && Date.now() < end + 1500) {
      const q = Q(), v = m.v;
      if (q.t === 'abcd' ? !(Number.isInteger(v) && v >= 0 && v < 4) : q.t === 'tip' ? !(typeof v === 'number' && v >= q.min && v <= q.max) : !G.players.some(x => x.i === v)) return;
      G.ans[p.i] = { v, l: Math.max(0, end - Date.now()) / (sekund() * 1000) };
      save(); cast(); count();
      if (G.players.every(x => G.ans[x.i] || !online(x))) setTimeout(() => G.phase === 'q' && m.q === G.qi && reveal(), 700);
    }
  };
  Net.join(G.room, 'p', prijmi, linkInfo, rival);
  if (UK) boti();

  // cviční hráči v ukázce: odpovídají, tancují a rozdávají loky sami
  function boti() {
    const vote = {}; let dal = 0;
    setInterval(() => {
      if (off || paused) return;
      const my = G.players.filter(p => p.k === 'bot'), q = Q(), t = Date.now(); my.forEach(p => seen[p.i] = t);
      if (G.phase === 'q') {
        const id = G.qi + ':' + Math.round((end - sekund() * 1000) / 1000);
        for (const p of my) {
          const k = p.i + id; vote[k] ??= t + 1500 + Math.random() * 6000;
          if (G.ans[p.i] || t < vote[k]) continue;
          const v = q.t === 'abcd' ? Math.random() < .5 ? q.ok : Math.floor(Math.random() * 4) : q.t === 'tip' ? Math.round(Math.min(q.max, Math.max(q.min, q.ans * (.6 + Math.random() * .9)))) : pick(G.players).i;
          prijmi({ t: 'ans', i: p.i, k: 'bot', q: G.qi, v });
        }
      }
      const P = G.pen, g = G.phase === 'pen' && P.r && !P.who.length && my.find(p => p.i === P.give);
      if (!g) dal = 0; else if (!dal) dal = t + 2000; else if (t > dal) { dal = 0; prijmi({ t: 'give', i: g.i, k: 'bot', q: G.qi, to: Array.from({ length: P.n }, () => pick(G.players.filter(x => x !== g)).i) }); }
    }, 300);
  }
  const jeBot = () => G.players.some(p => p.k === 'bot');
  function prepniBoty() {
    if (jeBot()) { G.players = G.players.filter(p => p.k !== 'bot'); save(); draw(); cast(); return popisBo(); }
    UK.boti.forEach(([n, c]) => prijmi({ t: 'join', i: rnd(6), k: 'bot', n, c: G.players.some(p => p.c === c) ? CHARS.find(x => !G.players.some(p => p.c === x.id))?.id : c }));
    draw(); popisBo();
  }
  const popisBo = () => { if ($('#bo')) $('#bo').textContent = jeBot() ? 'Odebrat cvičné hráče' : 'Přidat 5 cvičných hráčů'; };

  function reveal() {
    const q = Q(), g = {}, r = { g }, A = Object.entries(G.ans);
    if (q.t === 'abcd') r.d = [0, 1, 2, 3].map(i => A.filter(([, a]) => a.v === i).length);
    if (oLok()) { r.pij = G.players.filter(p => online(p) && G.ans[p.i]?.v !== q.ok).map(p => p.i); r.votes = 1; }
    if (q.t === 'soud') {
      const c = {}; A.forEach(([, a]) => c[a.v] = (c[a.v] || 0) + 1);
      const m = Math.max(0, ...Object.values(c));
      r.top = m ? Object.keys(c).filter(k => c[k] === m) : []; r.votes = m;
      if (G.drink === 'pit') { r.pij = r.top.filter(i => !(G.last || []).includes(i)); G.last = r.pij; }
    }
    for (const p of G.players) {
      const a = G.ans[p.i]; let x = 0;
      if (q.t === 'abcd') {
        if (a && a.v === q.ok) { x = Math.round(500 + 500 * Math.min(1, a.l)) + 50 * Math.min(4, p.st); p.st++; } else p.st = 0;
      } else if (q.t === 'tip') { if (a) x = Math.round(1000 * Math.max(0, 1 - Math.abs(a.v - q.ans) / q.tol) ** 1.5); }
      else { if (a && r.top.includes(a.v)) x += 600; if (r.top.includes(p.i)) x += 300; }
      p.s += x; g[p.i] = x;
    }
    if (q.t === 'tip') r.near = A.filter(([i]) => G.players.some(p => p.i === i)).sort((x, y) => Math.abs(x[1].v - q.ans) - Math.abs(y[1].v - q.ans)).slice(0, 3).map(([i, a]) => [i, a.v]);
    G.res = r; go('rev'); Music.ding();
  }
  // výtahová kontrola: kdo pije a za co. Nikdo to neschytá dvakrát za sebou, jen nejhorší tip platí po každé tipovačce.
  function makePen(po) {
    const q = Q(), last = G.last || [], dry = i => !last.includes(i), ps = G.players;
    if (G.drink === 'off' || ps.length < 2 || !dalsi()) return null;
    let k, who = [], give = null;
    const tipy = q.t === 'tip' && !po ? ps.filter(p => G.ans[p.i]).sort((a, b) => Math.abs(G.ans[b.i].v - q.ans) - Math.abs(G.ans[a.i].v - q.ans)) : [];
    if (tipy.length > 1) {
      const d = p => Math.abs(G.ans[p.i].v - q.ans), top = tipy.filter(p => d(p) === d(tipy[0])); // při shodě přednost má, kdo nepil naposledy
      k = 'vedle'; who = [pick(top.some(p => dry(p.i)) ? top.filter(p => dry(p.i)) : top).i];
    } else if (q.last) {
      const low = sorted(ps).reverse().filter(p => dry(p.i)); if (!low.length) return null;
      k = 'patro'; who = [pick(low.filter(p => p.s === low[0].s)).i];
    } else {
      if (q.t === 'soud' || G.qi < (G.np ?? (UK ? 0 : 2))) return null;
      const A = ps.filter(p => G.ans[p.i]).map(p => ({ i: p.i, ...G.ans[p.i] })), sleepy = ps.filter(p => !G.ans[p.i] && online(p)).map(p => p.i), opt = [];
      const add = (k, who, give = null) => (who.length || give) && opt.push({ k, who, give });
      const slow = sleepy.length ? sleepy : A.length > 1 ? [A.reduce((a, b) => b.l < a.l ? b : a).i] : [];
      if (slow.length) add('snek', [pick(slow)].filter(dry));
      if (q.t === 'abcd') {
        const bad = A.filter(a => a.v !== q.ok), good = A.length - bad.length, by = v => bad.filter(a => a.v === v).map(a => a.i), wrong = [0, 1, 2, 3].map(by);
        if (oLok()) { if (good === 1) add('sprt', [], A.find(a => a.v === q.ok).i); } // špatné odpovědi už se platí lokem
        else {
        if (bad.length) add('zbrk', [bad.reduce((a, b) => b.l > a.l ? b : a).i].filter(dry));
        const herd = [...wrong].sort((a, b) => b.length - a.length)[0], solo = wrong.filter(x => x.length === 1 && dry(x[0]));
        if (herd.length > 1 && herd.length < ps.length) add('ovce', herd.filter(dry));
        if (solo.length && A.length > 2) add('samotar', pick(solo));
        if (good === 1) add('sprt', [], A.find(a => a.v === q.ok).i);
        if (ps.length > 2 && ps.length - good > ps.length / 2) add('vsichni', ps.map(p => p.i));
        }
      }
      const fresh = opt.filter(o => o.k !== G.pk || o.k === 'snek'); if (!fresh.length) return null;
      ({ k, who, give } = Math.random() < .5 && fresh.find(o => o.k === 'snek') || pick(fresh)); // nejpomalejší má přednost
    }
    if (k !== 'vedle') G.np = G.qi + 2 + Math.floor(Math.random() * 3); G.pk = k;
    const bez = G.drink === 'bez', P = { k, who, give, r: 0, n: k === 'sprt' && bez ? 1 : PEN[k][2] };
    if (!bez && k === 'patro') { const c = G.pan || (G.pan = {}), i = who[0]; if ((c[i] || 0) < PANAKU) { c[i] = (c[i] || 0) + 1; P.pan = 1; } } // panák za poslední místo
    // panák je za každé patro kromě posledního; úkoly se rozloží po hře tak, aby jejich podíl vyšel na UKOLU
    const cil = Math.round((CATS.length - 1) * UKOLU / (1 - UKOLU)), chce = Math.min(cil, 1 + cil * 1.5 * G.qi / QS.length);
    if (bez || (k !== 'vedle' && k !== 'patro' && who.length === 1 && (G.ukolu || 0) < chce)) {
      G.ukolu = (G.ukolu || 0) + 1;
      if (who.length > 1) P.x = pick(GROUP);
      else {
        const all = TASKS.map((_, i) => i).filter(i => !(bez && TASKS[i].p)); let free = all.filter(i => !(G.used || []).includes(i));
        if (!free.length) { G.used = []; free = all; }
        const t = pick(free); G.used = [...(G.used || []), t]; P.x = bez && TASKS[t].b || TASKS[t].x; P.mv = TASKS[t].mv;
      }
    }
    return P;
  }
  function pen(P) {
    G.pen = P; go('pen');
    const open = () => { if (G.phase !== 'pen' || G.pen !== P || P.r || off) return; if (paused) return setTimeout(open, 500); P.r = 1; Music.ding(); save(); draw(); cast(); };
    setTimeout(open, 1200);
  }
  function onward() {
    if (G.phase === 'pen') G.last = G.pen.k === 'vsichni' ? [] : G.pen.who;
    if (Q().last) {
      if (!dalsi()) return go('end');
      const k = VYZVY.findIndex(v => v[0] === VYZ_PO[Q().c]);
      G.vz = null; if (G.noVyz || !G.players.length || k < 0) return go('board');
      G.vz = { k, st: 0, top: [], dv: VYZVY[k][8] ? dvojice() : null }; return go('vyz');
    }
    do G.qi++; while (!has(G.qi)); go('q');
  }
  // náhodné dvojice z připojených hráčů, při lichém počtu je poslední skupina trojice
  const dvojice = () => {
    const on = G.players.filter(online), m = mix((on.length > 1 ? on : G.players).map(p => p.i)), d = [];
    while (m.length > 1) d.push(m.splice(0, 2)); if (m.length && d.length) d[d.length - 1].push(m[0]);
    return d;
  };
  // výzva: 0 zadání, 1 běží čas, 2 quiz master vybírá
  function vyzva() {
    const v = G.vz;
    if (v.st === 0) { v.st = 1; end = Date.now() + vyzS(v.k) * 1000; Music.ding(); }
    else if (v.st === 1) { v.st = 2; end = 0; Music.ding(); }
    else { v.top.forEach((i, k) => { const p = G.players.find(x => x.i === i); if (p) p.s += vyzB(v.k, k); }); Music.ding(); return go('board'); }
    save(); draw(); cast();
  }
  function go(ph) {
    G.phase = ph; end = 0;
    if (ph === 'q') { G.ans = {}; G.res = null; end = Date.now() + sekund() * 1000; }
    autoAt = ph === 'cat' ? Date.now() + 6000 : G.auto && ph === 'rev' ? Date.now() + 11000 : G.auto && ph === 'pen' && !G.pen.x ? Date.now() + (G.pen.give ? 15000 : G.pen.pan ? 12000 : 6000) : G.auto && ph === 'board' ? Date.now() + 30000 : 0;
    save(); draw(); cast(); played = 0;
    if (ph === 'rev' && Q().snd) setTimeout(() => G.phase === 'rev' && Music.riddle(Q().snd, true), 900); else if (ph !== 'q') Music.hush(ph === 'vyz' && VYZVY[G.vz?.k]?.[0] === 'Dvě vteřiny'); // výtahová hudba nesmí rušit písničky z mobilu
    if (ph === 'end') Music.win();
  }
  function nextStep() {
    if (busy || paused || off) return; autoAt = 0;
    const ride = f => { busy = true; doors(() => { busy = false; f(); }); };
    if (G.phase === 'lobby' && UK?.p && !Fotky.length) return $('#fo').click(); // zkouška fotek bez fotek nemá co ukázat
    if (G.phase === 'lobby') return G.players.length && ride(() => { setFotky(); setLoky(); Music.ding(); go('cat'); });
    if (G.phase === 'cat') return go('q');
    if (G.phase === 'q') return reveal();
    if (G.phase === 'rev') { const P = makePen(); return P ? pen(P) : onward(); }
    if (G.phase === 'pen') { const P = G.pen.k === 'vedle' && Q().last && (G.last = G.pen.who, makePen(true)); return P ? pen(P) : onward(); } // po poslední tipovačce ještě poslední patro
    if (G.phase === 'vyz') return vyzva();
    if (G.phase === 'board') return ride(() => { do G.qi++; while (!has(G.qi)); Music.ding(); go('cat'); });
  }
  function stop() {
    if (paused || busy || off) return;
    paused = Date.now(); cast();
    const o = document.createElement('div'); o.className = 'pause'; o.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Hra stojí"><h2>Výtah stojí</h2><p>Čas neběží a body zůstávají.</p><button class="btn" id="p1">Pokračovat</button><button class="ghost" id="p2">Odejít na úvod a hru si nechat</button><button class="ghost" id="p3">Ukončit a smazat hru</button></div>`;
    document.body.append(o); $('#p1').focus();
    $('#p1').onclick = () => { const d = Date.now() - paused; if (end) end += d; if (autoAt) autoAt += d; paused = 0; o.remove(); cast(); };
    const leave = pz => { const m = { ...pub(), pz }; off = true; o.remove(); Net.send('s', m); setTimeout(() => Net.send('s', { ...m, v: Date.now() }), 250); setTimeout(() => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); location.reload(); }, 600); };
    $('#p2').onclick = () => { save(); leave(1); };
    sure($('#p3'), () => { store.del('sk-host'); leave(2); });
  }
  const nextTxt = () => ({ lobby: 'Rozjet výtah', cat: 'Na otázku', q: 'Ukončit odpovídání', rev: Q().last ? 'Žebříček' : 'Další otázka', pen: G.pen?.x && G.pen.r ? 'Splněno, jedeme dál' : 'Jedeme dál', vyz: [`Spustit ${vyzS(G.vz?.k)} vteřin`, 'Ukončit čas', G.vz?.top.length ? 'Rozdat body' : 'Nikdo nic nedostane'][G.vz?.st || 0], board: 'O patro výš' })[G.phase];
  const find = i => G.players.find(p => p.i === i) || { n: '?', c: 'jimothy' };
  function count() { const e = $('#cnt'); if (e) e.textContent = `Odpovědělo ${Object.keys(G.ans).length} z ${G.players.length}`; }

  function dock() {
      app.innerHTML = `<footer class="dock"><span>Kód <b class="pts">${G.room}</b></span><button class="btn" id="next">${nextTxt()}</button><button class="ghost" id="stop">Zastavit</button><button class="ghost" id="back">Zpět</button></footer>`;
      $('#stop').onclick = stop;
      $('#next').onclick = nextStep;
      $('#back').onclick = () => { playing = false; $('iframe')?.remove(); draw(); };
  }
  function draw() {
    if (G.phase === 'lobby' && $('#stage')) { stageSync(G.players); $('#next').disabled = !G.players.length; return; }
    window.fotoNow = Q().foto ? Fotky[G.fo?.[Q().foto - 1]?.ix]?.d || '' : '';
    if (playing) { const b = $('#next'); if (G.phase === 'end') { playing = false; $('iframe')?.remove(); } else {
      // výzvu ovládá quiz master, proto se hráčské okno na chvíli schová
      const f = $('iframe'), hid = G.phase === 'vyz'; if (f) f.style.display = hid ? 'none' : '';
      if (!hid) { if (!$('.dock')) dock(); $('#next').textContent = nextTxt(); return; }
    } }
    const url = location.origin + location.pathname + location.search + '#' + G.room, q = Q();
    const head = `<header>${floors(G.phase === 'lobby' ? -1 : G.phase === 'end' ? CATS.length : q.c)}<div class="tools">${G.phase !== 'lobby' ? `<span>Kód <b class="pts">${G.room}</b></span>` : ''}${G.phase !== 'end' ? '<button class="ghost" id="stop">Zastavit hru</button>' : ''}<button class="ghost" id="mus">${Music.on ? 'Ztlumit hudbu' : 'Pustit hudbu'}</button></div></header>${UK ? `<p class="popis"><b>${UK.zn || 'Ukázka'}</b> ${UK.popis(G, q)}</p>` : ''}`;
    let b = '', extra = '';
    if (G.phase === 'lobby') {
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      b = `<main><div class="lobby"><div class="qr">${qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true })}<strong>${G.room}</strong><small>Naskenuj telefonem, nebo otevři ${esc((location.host + location.pathname).replace(/index\.html$/, ''))} a zadej kód</small></div>
      ${stageHTML}</div></main>`;
      extra = `<button class="ghost" id="play">Hrát i tady</button><label class="ck"><input type="checkbox" id="auto" ${G.auto ? 'checked' : ''}> Pokračovat automaticky</label><button class="ghost" id="dr">Tresty: ${MODES[G.drink]}</button>${UK ? `<button class="ghost" id="bo">${jeBot() ? 'Odebrat cvičné hráče' : 'Přidat 5 cvičných hráčů'}</button>` : ''}${UK?.fotky ? '' : `<button class="ghost" id="fo">Fotky party: ${Fotky.length}</button>`}${UK?.p ? '' : `<button class="ghost" id="vy">Výzvy: ${G.noVyz ? 'vypnuté' : 'zapnuté'}</button>`}${TAJ.length ? `<button class="ghost" id="kd"${KDO.length ? '' : ' disabled'}>Kdo to řekl: ${kdoTxt()}</button>` : ''}`;
    } else if (G.phase === 'cat') b = `<main class="cat"><div class="num">${q.c + 1}</div><h2>${esc(CATS[q.c].name)}</h2><p>${esc(CATS[q.c].sub)}</p></main>`;
    else if (G.phase === 'q' || G.phase === 'rev') {
      const R = G.phase === 'rev' && G.res; let mid = '';
      if (q.t === 'abcd') mid = `<div class="ans">${q.a.map((a, i) => `<div class="${R ? i === q.ok ? 'yes' : 'no' : ''}"><b>${L[i]}</b>${esc(a)}${R ? `<em>${R.d[i]}×</em>` : ''}</div>`).join('')}</div>`;
      else if (q.t === 'tip') mid = R ? `<div class="big">${nf(q.ans)} ${q.unit}</div><div class="near">${R.near.map(([i, v]) => `<div>${av(find(i).c)}${esc(find(i).n)}<small>${nf(v)} ${q.unit}</small></div>`).join('')}</div>` : `<div class="big">? ${q.unit}</div><p class="why">Nastav svůj tip na telefonu. Nejde o rychlost, jde o přesnost.</p>`;
      else mid = R ? `<div class="near guilty">${R.top.slice(0, 4).map(i => `<div>${av(find(i).c)}${esc(find(i).n)}</div>`).join('') || '<p>Nikdo nehlasoval. Zbabělci.</p>'}</div>${R.top.length ? `<h3 style="text-align:center;font-size:clamp(24px,4vw,42px)">${R.top.length > 1 ? 'Odsouzeni společně' : 'Vinen z vůle lidu'}, ${R.votes} ${pl(R.votes, 'hlas', 'hlasy', 'hlasů')}</h3>` : ''}` : `<div class="near">${G.players.map(p => `<div style="max-width:84px;font-size:15px"><span class="av" style="width:64px">${face(p.c)}</span>${esc(p.n)}</div>`).join('')}</div>`;
      b = `<main class="q"><div class="meta"><span>${esc(CATS[q.c].name)}, ${q.no} z ${q.of}${oLok() ? '<b class="lokq">Otázka o lok: kdo to splete, pije</b>' : ''}</span>${R ? '' : `<span id="cnt"></span><span id="sec"></span>`}</div>${R ? '' : '<div class="bar"><i></i></div>'}<h2>${esc(q.q)}</h2>${q.foto ? imgHTML(window.fotoNow, R) || '<p class="soft">Fotka v tomhle prohlížeči není. Tipujte naslepo.</p>' : ''}${q.snd && !R ? '<button class="ghost hraj" id="hraj">Přehrát znovu</button>' : ''}${mid}${R ? `<p class="why">${esc(q.why)}${R.pij?.length ? ` <b>${R.pij.length > 1 ? q.t === 'soud' ? 'Každý odsouzený' : 'Kdo to spletl,' : esc(find(R.pij[0]).n)} ${/^Trest/.test(q.why) ? 'k tomu ' : ''}pije ${sips(Math.min(q.lok || 5, R.votes))}.</b>` : ''}</p>` : ''}</main>`;
    } else if (G.phase === 'pen') {
      const P = G.pen, who = P.who.map(find), g = P.give && find(P.give);
      if (!P.r) b = `<main class="pen"><div class="sign blik">Výtahová kontrola</div><div class="pf"><div class="spin">${figure(pick(G.players).c)}</div></div><h2>Kdo to schytá?</h2></main>`;
      else {
        const show = who.length ? who : [g];
        const t = !who.length ? P.x ? 'Vybírá, komu dá úkol' : `Rozdává ${sips(P.n)}` : P.x ? P.x : P.cnt ? who.map((p, i) => `${esc(p.n)}: ${sips(P.cnt[i])}`).join(', ') : `${who.length > 1 ? 'Každý' : esc(who[0].n)} pije ${P.pan ? 'panáka' : sips(P.n)}`;
        const why = !g ? PEN[P.k][1] : who.length ? `Rozhodl o tom Šprt: ${esc(g.n)}.` : `${PEN[P.k][1]} Oběť vybírá na telefonu.`;
        b = `<main class="pen"><div class="sign">${PEN[P.k][0]}</div><div class="pf">${show.length > 6 ? `<div class="many">${show.map(p => av(p.c)).join('')}</div>` : show.map(p => `<div><span class="mv ${who.length ? P.mv || 'd0' : 'dance'}">${figure(p.c)}</span><b>${esc(p.n)}</b></div>`).join('')}</div><h2>${t}</h2><p>${why}${P.x ? ' Hra počká, dokud neklikneš na Splněno.' : ''}</p></main>`;
      }
    } else if (G.phase === 'vyz') {
      const v = G.vz, [n, x, best, jak] = VYZVY[v.k];
      b = v.st < 2 ? `<main class="pen vyz"><div class="sign ${v.st ? 'blik' : ''}">Výzva</div><h2>${n}</h2><div class="zad">${x}</div><p class="jak">${jak}</p>${v.dv?.length ? `<div class="dvoj">${v.dv.map(d => `<div>${d.map(find).filter(Boolean).map(p => `<span>${av(p.c)}${esc(p.n)}</span>`).join('<i>×</i>')}</div>`).join('')}</div>` : ''}${vyzTrest(v.k, G.drink) ? `<p class="lokq">${vyzTrest(v.k, G.drink)}</p>` : ''}${v.st ? `<div class="big" id="vs">${vyzS(v.k)}</div>` : `<p>Máte ${vyzS(v.k)} vteřin. Až čas skončí, quiz master tady klikne na ${vyzVsem(v.k) ? `každého, kdo vydržel. Dostane ${vyzVsem(v.k)}` : `tři nejlepší: ${VYZ_BODY.join(', ')}`} bodů.</p>`}</main>`
        : `<main class="pen vyz"><div class="sign">${n}</div><h2>${vyzVsem(v.k) ? 'Kdo to vydržel?' : 'Kdo byl nejlepší?'}</h2><p>${best} ${vyzVsem(v.k) ? `Každý dostane ${vyzVsem(v.k)}` : `Klikej v pořadí od prvního: ${VYZ_BODY.join(', ')}`} bodů.${vyzTrest(v.k, G.drink) ? ` <b>${vyzTrest(v.k, G.drink)}</b>` : ''}</p><div class="vote vybrat">${G.players.map(p => { const k = v.top.indexOf(p.i); return `<button data-b="${p.i}" class="${k >= 0 ? 'sel' : ''}">${av(p.c)}${esc(p.n)}${k >= 0 ? `<em>${vyzVsem(v.k) ? '✓' : `${k + 1}.`}</em>` : ''}</button>`; }).join('')}</div></main>`;
      if (!v.st) extra = '<button class="ghost" id="skip">Přeskočit výzvu</button>' + (v.dv ? '<button class="ghost" id="dva">Vylosovat znovu</button>' : '');
    } else if (G.phase === 'board') b = `<main><div class="lobby"><div class="rank"><h2>Kdo vede</h2>${boardHTML(G.players, '-', G.drink === 'off' ? 10 : 8)}${G.drink !== 'off' && G.players.length > 1 ? `<p><b>${esc(sorted(G.players)[0].n)}</b> vymýšlí pravidlo na další kolo.</p>` : ''}<p id="nx"></p></div>${stageHTML.replace('id="stage"', `id="stage" data-mid="Mezipatro ${q.c + 1}"`)}</div></main>`;
    else { const s = sorted(G.players); b = `<main><h2 style="font-size:clamp(34px,6vw,70px);text-align:center;color:var(--brass)">Střecha! Vyhrává ${esc(s[0]?.n || 'nikdo')}</h2>${podium(G.players)}${s.length > 3 ? boardHTML(G.players) : ''}</main>`; extra = `<button class="btn" id="again">Nová hra se stejnou partou</button><button class="ghost" id="bye">Konec</button>`; }
    app.innerHTML = head + b + `<footer>${nextTxt() ? `<button class="btn" id="next" ${G.phase === 'lobby' && !G.players.length ? 'disabled' : ''}>${nextTxt()}</button>` : ''}${extra}</footer>`;
    if ($('#hraj')) $('#hraj').onclick = () => Music.riddle(q.snd);
    count(); if (G.phase === 'end') confetti(); else scrollTo(0, 0);
    $('#mus').onclick = e => { Music.start(); e.target.textContent = Music.toggle() ? 'Ztlumit hudbu' : 'Pustit hudbu'; };
    if ($('#stop')) $('#stop').onclick = stop;
    if ($('#dva')) $('#dva').onclick = () => { if (!paused) { G.vz.dv = dvojice(); save(); draw(); cast(); } };
    if ($('#skip')) $('#skip').onclick = () => { if (!paused) { G.vz = null; go('board'); } };
    app.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { const t = G.vz.top, i = x.dataset.b; if (t.includes(i)) G.vz.top = t.filter(y => y !== i); else if (t.length < 3 || vyzVsem(G.vz.k)) t.push(i); save(); draw(); cast(); });
    if ($('#next')) $('#next').onclick = nextStep;
    if ($('#auto')) $('#auto').onchange = e => { G.auto = e.target.checked; save(); };
    if ($('#fo')) $('#fo').onclick = () => fotkyPanel(() => { if ($('#fo')) $('#fo').textContent = `Fotky party: ${Fotky.length}`; });
    if ($('#bo')) $('#bo').onclick = prepniBoty;
    if ($('#vy')) $('#vy').onclick = e => { G.noVyz = !G.noVyz; e.target.textContent = `Výzvy: ${G.noVyz ? 'vypnuté' : 'zapnuté'}`; save(); };
    if ($('#kd')) $('#kd').onclick = e => { G.noKdo = !G.noKdo; e.target.textContent = `Kdo to řekl: ${kdoTxt()}`; save(); };
    if ($('#dr')) $('#dr').onclick = e => { const k = Object.keys(MODES); G.drink = k[(k.indexOf(G.drink) + 1) % 3]; e.target.textContent = `Tresty: ${MODES[G.drink]}`; save(); cast(); };
    if ($('#stage') && G.phase === 'board') { const s = sorted(G.players); stageSync(s, true); setTimeout(() => party() && s[0] && emote(s[0].i, 0), 900); }
    else if ($('#stage')) { stageSync(G.players, true); $('#stage').onclick = e => { const x = e.target.closest('.fig'); if (!x) return; gone.push(x.dataset.i); G.players = G.players.filter(p => p.i !== x.dataset.i); save(); draw(); cast(); }; }
    if ($('#play')) $('#play').onclick = () => {
      playing = true; dock();
      const f = document.createElement('iframe'); f.name = 'hra-' + G.room; f.srcdoc = PAGE; f.title = 'Hra'; document.body.append(f);
    };
    if ($('#again')) $('#again').onclick = () => { G.players.forEach(p => { p.s = 0; p.st = 0; }); G.pen = null; G.vz = null; G.last = []; G.pan = {}; G.ukolu = 0; G.np = UK ? 0 : 2; G.pk = ''; G.qi = 0; G.ans = {}; G.res = null; go('lobby'); };
    if ($('#bye')) $('#bye').onclick = () => { store.del('sk-host'); location.hash = ''; location.reload(); };
  }
  setInterval(() => {
    if (off || paused) return;
    const now = Date.now();
    if (G.phase === 'q') {
      const nth = Math.floor((sekund() * 1000 - (end - now)) / 5000) + 1; if (Q().snd && nth > played && played < 3) { played = nth; Music.riddle(Q().snd); }
      paintTime(end - now, sekund() * 1000);
      const s = Math.ceil((end - now) / 1000);
      if (s <= 3 && s > 0 && s !== lastTick) { lastTick = s; Music.tick(); }
      if (now > end + 500) reveal(); // půl sekundy navíc pro pomalejší internet
    } else if (G.phase === 'vyz' && G.vz.st === 1) {
      const l = Math.max(0, Math.ceil((end - now) / 1000)); if ($('#vs')) $('#vs').textContent = l;
      if (l <= 5 && l > 0 && l !== lastTick) { lastTick = l; Music.tick(); }
      if (now > end) vyzva();
    } else if (autoAt && now > autoAt) nextStep();
    if (G.phase === 'board' && $('#nx')) $('#nx').textContent = autoAt ? `Parket je váš ještě ${Math.max(0, Math.ceil((autoAt - now) / 1000))} s` : 'Parket je váš';
  }, 100);
  setInterval(() => { const e = $('.pen .spin'); if (e && G.players.length && !paused) e.innerHTML = figure(pick(G.players).c); }, 130);
  setInterval(cast, 2000);
  setInterval(() => { if (!paused && party() && G.players.length) emote(G.players[Math.floor(Math.random() * G.players.length)].i, Math.random() < .5 ? 3 : Math.floor(Math.random() * EMO.length)); }, 4000);
  addEventListener('beforeunload', e => { if (G.phase !== 'lobby' && G.phase !== 'end' && !off) e.preventDefault(); });
  draw();
}
// rozostřená fotka se během otázky zaostřuje, zvuk zazní třikrát
const imgHTML = (src, done) => src ? `<div class="foto"><img src="${src}" alt="" ${done ? '' : 'class="mlha" style="filter:blur(60px)"'}></div>` : '';
const tvFoto = () => { try { return parent !== self && parent.fotoNow || ''; } catch { return ''; } };
function paintTime(left, total) {
  const m = $('.mlha'); if (m) m.style.filter = `blur(${(m.clientWidth * .11 * Math.max(0, (left / total - .12) / .88) ** 1.25).toFixed(1)}px)`;
  const b = $('.bar'); if (!b) return;
  b.firstChild.style.transform = `scaleX(${Math.max(0, Math.min(1, left / total))})`; b.classList.toggle('hot', left < 3000);
  const s = $('#sec'); if (s) s.textContent = `${Math.max(0, Math.ceil(left / 1000))} s`;
}
function linkInfo() { const e = $('#link'); setTimeout(() => { const up = Net.up > 0; e.hidden = up; if (!up) e.textContent = self !== parent ? '' : document.body.className === 'phone' ? 'Telefon se nemůže připojit. Zkus přepnout mezi Wi-Fi a daty.' : 'Tahle obrazovka nemá spojení, telefony se teď nepřipojí'; if (!e.textContent) e.hidden = true; }, up0() ? 0 : 5000); }
const up0 = () => Net.up > 0;

/* ---------- hráč ---------- */
function player(room) {
  document.body.className = 'phone';
  const K = 'sk-p-' + room;
  const me = store.get(K) || { i: rnd(6), k: rnd(12), n: store.get('sk-nick') || '', c: null, joined: false, g: '' };
  let S = null, key = '', mine = {}, deadline = 0, lastSeen = 0, sending = false, note = '', lastEmo = 0, dead = false, out = null, picks = [];
  const put = d => Net.send('p', { i: me.i, k: me.k, ...d });
  const mySelf = () => S?.ps.find(p => p.i === me.i);
  const answer = v => { mine[S.qi] = v; if (navigator.vibrate) navigator.vibrate(30); put({ t: 'ans', q: S.qi, v }); render(true); };

  Net.join(room, 's', m => {
    if (dead || typeof m.v !== 'number' || !Array.isArray(m.ps) || !QS[m.qi] || (S && m.g === S.g && m.v <= S.v) || (S && m.g !== S.g && Date.now() - lastSeen < 5000)) return;
    if (me.g !== m.g) { me.g = m.g; me.joined = false; me.c = null; me.i = rnd(6); me.k = rnd(12); sending = false; mine = {}; } // nová hra, nástup od začátku
    if (S && m.ph === 'lobby' && S.ph !== 'lobby') mine = {};
    if (m.ph !== 'pen') { out = null; picks = []; }
    S = m; lastSeen = Date.now(); deadline = Date.now() + m.left;
    if (m.pz === 2) { dead = true; store.del(K); $('#pz')?.remove(); app.innerHTML = '<main class="home"><h2 style="font-size:36px">Hru na televizi ukončili</h2><p>Až založí novou, naskenuj její QR kód nebo zadej nový kód.</p><button class="btn" id="hm">Zadat kód</button></main>'; $('#hm').onclick = () => { location.hash = ''; }; return; }
    if (!m.pz) $('#pz')?.remove(); else if (!$('#pz')) { const o = document.createElement('div'); o.id = 'pz'; o.className = 'pause'; o.innerHTML = '<div><h2>Výtah stojí</h2><p>Hru někdo zastavil na televizi. Body ti zůstávají.</p></div>'; document.body.append(o); }
    if (S.gone?.includes(me.i)) { store.del(K); me.joined = false; sending = false; me.i = rnd(6); me.k = rnd(12); note = 'Moderátor tě vyhodil z výtahu. Můžeš to zkusit znovu.'; }
    if (mySelf()) { if (!me.joined) { me.joined = true; store.set(K, me); awake(); } sending = false; }
    else if (sending && S.ps.some(p => p.c === me.c)) { sending = false; me.c = null; note = 'Tuhle postavu ti někdo vyfoukl. Vyber si jinou.'; }
    render();
  }, linkInfo);

  setInterval(() => {
    if (!S || dead) return;
    if (sending || (me.joined && !mySelf())) put({ t: 'join', n: me.n, c: me.c });
    else if (S.ph === 'pen' && out && out.q === S.qi) put(out);
    else if (S.ph === 'q' && mine[S.qi] !== undefined && !S.got.includes(me.i)) put({ t: 'ans', q: S.qi, v: mine[S.qi] });
  }, 1500);
  setInterval(() => me.joined && !dead && put({ t: 'hi' }), 5000);
  setTimeout(() => { if (!S && $('#why')) $('#why').textContent = up0() ? `Hra ${room} teď neběží. Zkontroluj kód na televizi.` : 'Telefon se nemůže připojit. Zkus přepnout mezi Wi-Fi a mobilními daty.'; }, 9000);
  setInterval(() => {
    if (dead) { $('#link').hidden = true; return; }
    if (S?.ph === 'vyz' && !S.pz && $('#vs')) $('#vs').textContent = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (S?.ph === 'q' && !S.pz) paintTime(deadline - Date.now(), (S.lk ? LOK_S : SECS[QS[S.qi].t]) * 1000);
    const e = $('#link'); if (S && (up0() || self !== parent)) { const lost = Date.now() - lastSeen > 9000; e.hidden = !lost; if (lost) e.textContent = 'Čekám na obrazovku moderátora'; }
  }, 150);

  function render(force) {
    const p = mySelf();
    const k = !S ? 'wait' : !p ? 'join' + S.ps.map(x => x.c) + sending + note : S.ph + S.qi + '' + (S.ph === 'q' ? S.got.includes(me.i) : S.ph === 'pen' ? JSON.stringify(S.pen) : S.ph === 'vyz' ? S.vz?.st + JSON.stringify(S.vz?.dv || '') : '');
    if (p && S.ph === 'lobby' && k === key) { const e = $('.wait .soft'); if (e) e.textContent = `Mačkej, uvidí to všichni na televizi. Ve výtahu ${pl(S.ps.length, 'je', 'jsou', 'je')} ${S.ps.length}.`; }
    if (k === key && !force) return;
    const sameQ = S && p && S.ph === 'q' && $('#tipv'); key = k;
    if (!S) { app.innerHTML = `<main class="home"><div class="sign">${esc(room)} ▲</div><h2 style="font-size:36px">Přivolávám výtah</h2><p id="why" class="soft">Spojuji se s televizí.</p><button class="ghost" id="hm">Zadat jiný kód</button></main>`; $('#hm').onclick = () => { location.hash = ''; }; return; }
    if (!p) return joinForm();
    const q = { ...QS[S.qi], ...(S.qx || {}) }, done = mine[S.qi];
    const head = `<header><div class="me">${av(p.c)}<span>${esc(p.n)}</span></div><span class="pts">${p.s} b.</span></header>`;
    let b;
    if (S.ph === 'lobby') b = `<main class="res wait"><div class="solo"><span class="mv d0">${figure(p.c)}</span></div><h2>${esc(p.n)}</h2><p>Jedeš jako ${esc(chName(p.c))}: ${esc(CHAR[p.c].d)}.</p>${emoHTML}<p class="soft">Mačkej, uvidí to všichni na televizi. Ve výtahu ${pl(S.ps.length, 'je', 'jsou', 'je')} ${S.ps.length}.</p></main>`;
    else if (S.ph === 'cat') b = `<main class="cat"><div class="num">${q.c + 1}</div><h2>${esc(CATS[q.c].name)}</h2><p>${esc(CATS[q.c].sub)}</p></main>`;
    else if (S.ph === 'q') {
      if (sameQ && done === undefined) return;
      let mid, got = done !== undefined;
      if (q.t === 'abcd') mid = `<div class="ans">${q.a.map((a, i) => `<button data-v="${i}" class="${got ? i === done ? 'sel' : 'no' : ''}" ${got ? 'disabled' : ''}><b>${L[i]}</b>${esc(a)}</button>`).join('')}</div>`;
      else if (q.t === 'tip') { const v = got ? done : +(Math.round((q.min + q.max) / 2 / q.step) * q.step).toFixed(2); mid = `<div class="big"><span id="tipv">${nf(v)}</span> ${q.unit}</div>${got ? '' : `<div class="slide"><button id="mi" aria-label="Méně">−</button><input type="range" id="tip" aria-label="Tvůj tip" min="${q.min}" max="${q.max}" step="${q.step}" value="${v}"><button id="pl" aria-label="Více">+</button></div><button class="btn" id="ok">Potvrdit tip</button>`}`; }
      else mid = `<div class="vote">${S.ps.map(x => `<button data-v="${x.i}" class="${done === x.i ? 'sel' : ''}" ${got ? 'disabled' : ''}>${av(x.c)}${esc(x.n)}</button>`).join('')}</div>`;
      b = `<main class="q"><div class="meta"><span>${q.no} z ${q.of}${S.lk ? '<b class="lokq">Otázka o lok</b>' : ''}</span><span id="sec"></span></div><div class="bar"><i></i></div><h2>${esc(q.q)}</h2>${q.foto ? imgHTML(tvFoto()) || '<p class="soft" style="text-align:center">Fotka se zaostřuje na televizi.</p>' : ''}${q.snd ? '<p class="soft" style="text-align:center">Poslouchej televizi.</p>' : ''}${mid}${got ? `<p class="soft" style="text-align:center">${S.got.includes(me.i) ? 'Zapsáno. Čekáme na ostatní.' : 'Odesílám…'}</p>` : ''}</main>`;
    } else if (S.ph === 'rev' && S.res) {
      const g = S.res.g[me.i] || 0, rank = sorted(S.ps).findIndex(x => x.s === p.s) + 1, guilty = S.res.top?.includes(me.i);
      const t = guilty ? 'Vinen!' : done === undefined ? 'Zaspáno' : q.t === 'tip' ? g > 850 ? 'Přesná muška' : g > 400 ? 'Slušný odhad' : g ? 'Aspoň něco' : 'Úplně vedle' : g ? q.t === 'soud' ? 'S davem' : 'Správně!' : q.t === 'soud' ? 'V menšině' : 'Špatně';
      const right = q.t === 'abcd' ? `${L[q.ok]}: ${q.a[q.ok]}` : q.t === 'tip' ? `${nf(q.ans)} ${q.unit}` : S.res.top.map(i => S.ps.find(x => x.i === i)?.n).filter(Boolean).join(', ') || 'Nikdo';
      b = `<main class="res">${q.foto ? imgHTML(tvFoto(), true) : ''}<h2>${t}</h2><div class="gain">+${g}</div><p>${q.t === 'soud' ? 'Odsouzen' : 'Správně je'}: <b>${esc(right)}</b></p><p class="why">${esc(q.why)}</p>${S.res.pij?.includes(me.i) ? `<p class="hit">Piješ ${sips(Math.min(q.lok || 5, S.res.votes))}</p>` : ''}<p class="soft">Jsi na ${rank}. místě z ${S.ps.length}.</p></main>`;
    } else if (S.ph === 'pen' && S.pen) b = penHTML(p);
    else if (S.ph === 'vyz' && S.vz) b = `<main class="res"><div class="sign">Výzva</div><h2>${VYZVY[S.vz.k][0]}</h2>${S.vz.st < 2 ? `<p class="hit">${VYZVY[S.vz.k][1]}</p>${(d => d ? `<p class="souper">Tvůj soupeř: <b>${d.filter(i => i !== me.i).map(i => esc(S.ps.find(x => x.i === i)?.n || '?')).join(' a ')}</b></p>` : '')(S.vz.dv?.find(d => d.includes(me.i)))}<p class="jak">${VYZVY[S.vz.k][3]}</p>${vyzTrest(S.vz.k, S.dr) ? `<p class="lokq">${vyzTrest(S.vz.k, S.dr)}</p>` : ''}${S.vz.st ? '<div class="big" id="vs"></div>' : '<p class="soft">Připrav se. Čas pustí quiz master.</p>'}` : `<p>Quiz master vybírá ${vyzVsem(S.vz.k) ? 'ty, kdo to vydrželi' : 'tři nejlepší'}. Teď je ideální chvíle na úplatek.</p>`}</main>`;
    else if (S.ph === 'board') {
      const o = sorted(S.ps), rank = o.findIndex(x => x.s === p.s) + 1, up = o.filter(x => x.s > p.s).pop();
      b = `<main class="res wait"><div class="solo"><span class="mv d0">${figure(p.c)}</span></div><h2>${rank}. místo z ${o.length}</h2><p>${up ? `Před tebou je ${esc(up.n)}, chybí ti ${up.s - p.s} b.` : 'Vedeš. Dej to všem pořádně sežrat.'}</p>${S.vz?.top.includes(me.i) ? `<p class="hit">+${vyzB(S.vz.k, S.vz.top.indexOf(me.i))} za výzvu</p>` : ''}${emoHTML}${!up && o[0].i === me.i && S.dr !== 'off' && o.length > 1 ? '<p><b>Vymysli pravidlo na další kolo a řekni ho nahlas.</b></p>' : ''}<p class="soft">Přestávka na parketu. Tancuj, uvidí to všichni na televizi.</p></main>`;
    }
    else if (S.ph !== 'end') b = '<main></main>';
    else { const rank = sorted(S.ps).findIndex(x => x.s === p.s) + 1; b = `<main class="res"><span class="av" style="width:150px;border-width:5px">${face(p.c)}</span><h2>${rank === 1 ? 'Vyhráváš celý rok 2026!' : `Konec na ${rank}. místě`}</h2>${boardHTML(S.ps, me.i)}<p>Šťastný nový rok 2027!</p></main>`; }
    app.innerHTML = head + b; if (!force) scrollTo(0, 0);
    if (S.ph === 'pen') {
      app.querySelectorAll('[data-to]').forEach(x => x.onclick = () => {
        if (out) return;
        picks.push(x.dataset.to); if (picks.length === S.pen.n) out = { t: 'give', q: S.qi, to: picks };
        if (out) put(out); render(true);
      });
      return;
    }
    if (S.ph === 'end') confetti();
    app.querySelectorAll('[data-e]').forEach(x => x.onclick = () => {
      if (Date.now() - lastEmo < 700) return; lastEmo = Date.now(); const e = +x.dataset.e, m = $('.solo .mv'); put({ t: 'emo', e });
      move(m, EMO[e][0] === 'say' ? 'jump' : EMO[e][0]);
    });
    app.querySelectorAll('.ans button,.vote button').forEach(x => x.onclick = () => answer(q.t === 'abcd' ? +x.dataset.v : x.dataset.v));
    const r = $('#tip');
    if (r) {
      const sh = () => $('#tipv').textContent = nf(r.value); r.oninput = sh;
      $('#mi').onclick = () => { r.stepDown(); sh(); }; $('#pl').onclick = () => { r.stepUp(); sh(); };
      $('#ok').onclick = () => answer(+r.value);
    }
  }
  function penHTML(p) {
    const P = S.pen, nm = i => esc(S.ps.find(x => x.i === i)?.n || '?'), at = P.who.indexOf(me.i), cnt = i => picks.filter(y => y === i).length;
    const grid = no => `<div class="vote">${S.ps.filter(x => x.i !== me.i && !no.includes(x.i)).map(x => `<button data-to="${x.i}" class="${cnt(x.i) ? 'sel' : ''}" ${out ? 'disabled' : ''}>${av(x.c)}${esc(x.n)}${cnt(x.i) ? ` ${cnt(x.i)}×` : ''}</button>`).join('')}</div>`;
    if (!P.r) return '<main class="res"><div class="sign blik">Výtahová kontrola</div><h2>Kdo to schytá?</h2><p>Koukej na televizi.</p></main>';
    if (P.give === me.i && !P.who.length) return `<main class="q"><h2>${P.x ? 'Komu dáš úkol?' : `Rozdej ${sips(P.n)}`}</h2><p class="why">${out ? 'Posílám…' : P.x ? esc(P.x) : `Klepni na oběť. Zbývá ${P.n - picks.length}, jeden člověk může schytat i víc.`}</p>${grid([])}</main>`;
    if (at < 0) return `<main class="res"><h2>${P.give === me.i ? 'Rozdáno' : 'Jsi v suchu'}</h2><p>${P.who.length ? `Schytává to: <b>${P.who.map(nm).join(', ')}</b>` : `<b>${nm(P.give)}</b> právě vybírá oběť.`}</p></main>`;
    return `<main class="res"><div class="sign">${PEN[P.k][0]}</div><h2>Schytáváš to ty</h2><p class="hit">${P.x ? esc(P.x) : `Piješ ${P.pan ? 'panáka' : sips(P.cnt ? P.cnt[at] : P.n)}`}</p></main>`;
  }
  function joinForm() {
    const y = scrollY, used = S.ps.map(x => x.c), old = $('#nick'), foc = old && document.activeElement === old, sel = foc && old.selectionStart;
    if (old) me.n = old.value;
    if (used.includes(me.c) && !sending) me.c = null;
    if (S.ph === 'end' || S.ps.length >= MAX) { app.innerHTML = `<main class="home"><h2 style="font-size:36px">${S.ph === 'end' ? 'Tahle hra už skončila' : 'Výtah je plný'}</h2></main>`; return; }
    app.innerHTML = `<main style="justify-content:start"><h2 style="font-size:34px">Kdo nastupuje?</h2><input type="text" id="nick" maxlength="16" placeholder="Tvůj nick" aria-label="Tvůj nick" autocomplete="off" value="${esc(me.n)}">
    <p>${note ? esc(note) : 'Vyber si postavu roku 2026. Každou může mít jen jeden.'}</p>
    <div class="pick">${CHARS.map(c => `<button type="button" data-c="${c.id}" aria-pressed="${c.id === me.c}" ${used.includes(c.id) ? 'disabled' : ''}>${av(c.id)}${esc(c.n)}</button>`).join('')}</div>
    <div class="sticky"><button class="btn" id="in">Nastoupit</button></div></main>`;
    const nick = $('#nick'), b = $('#in');
    const ok = () => { b.disabled = sending || !me.c || !nick.value.trim(); b.textContent = sending ? 'Nastupuji…' : !nick.value.trim() ? 'Napiš svůj nick' : !me.c ? 'Vyber postavu' : `Nastoupit jako ${chName(me.c)}`; };
    nick.oninput = () => { me.n = nick.value; ok(); };
    app.querySelectorAll('.pick button').forEach(x => x.onclick = () => { me.c = x.dataset.c; app.querySelectorAll('.pick button').forEach(z => z.setAttribute('aria-pressed', z === x)); ok(); });
    b.onclick = () => { me.n = nick.value.trim(); note = ''; sending = true; store.set('sk-nick', me.n); put({ t: 'join', n: me.n, c: me.c }); ok(); };
    ok(); scrollTo(0, y); if (foc) { nick.focus(); nick.setSelectionRange(sel, sel); }
  }
  render();
}

addEventListener('hashchange', () => location.reload());
const hash = (window.name.startsWith('hra-') && parent !== self ? window.name.slice(4) : location.hash.slice(1)).toUpperCase();
if (CODE.test(hash)) player(hash); else home(hash === 'HRA' ? 'Tenhle odkaz už neplatí. Zadej kód z televize.' : kdoMsg);
