// Postavy roku 2026: kreslené z několika dílů, žádné fotky.
const CHARS = [
  { id: 'babis', n: 'Andrej Babiš', d: 'premiér', bg: '#d9483b', skin: '#f0c3a0', hair: 'short', hc: '#b9b6b0', top: 'suit', tc: '#23314f', tie: '#c22a2a' },
  { id: 'pavel', n: 'Petr Pavel', d: 'prezident', bg: '#3f7d8c', skin: '#efc6a6', hair: 'short', hc: '#f2f0ea', beard: '#f2f0ea', top: 'suit', tc: '#2b2b33', tie: '#2f5fa8' },
  { id: 'macinka', n: 'Petr Macinka', d: 'píše SMS', bg: '#e0a12e', skin: '#f0c3a0', hair: 'side', hc: '#3d2a20', top: 'suit', tc: '#31456b', tie: '#7a2033', prop: 'phone' },
  { id: 'okamura', n: 'Tomio Okamura', d: 'předseda Sněmovny', bg: '#6b8f4e', skin: '#eec39a', hair: 'side', hc: '#1f1a1a', top: 'suit', tc: '#3b3b44', tie: '#4d7fbf' },
  { id: 'noskova', n: 'Linda Nosková', d: 'vítězka Wimbledonu', bg: '#4f9a5b', skin: '#f5cdb0', hair: 'pony', hc: '#d9b36a', top: 'tee', tc: '#ffffff', prop: 'racket' },
  { id: 'muchova', n: 'Karolína Muchová', d: 'tenisová kouzelnice', bg: '#8b5fa8', skin: '#efc3a0', hair: 'pony', hc: '#5a3a26', top: 'tee', tc: '#ffffff', prop: 'ball' },
  { id: 'jilek', n: 'Metoděj Jílek', d: 'zlatý olympionik', bg: '#3b8fd0', skin: '#f3caac', hair: 'hood', hc: '#c8302e', top: 'tee', tc: '#c8302e', prop: 'medal' },
  { id: 'maderova', n: 'Zuzana Maděrová', d: 'zlatá snowboardistka', bg: '#e87f52', skin: '#f3caac', hair: 'helmet', hc: '#f4f1e8', under: '#7a4c2c', top: 'tee', tc: '#2f5fa8', prop: 'medal' },
  { id: 'adamczykova', n: 'Eva Adamczyková', d: 'stříbro i s knírem', bg: '#d8567c', skin: '#f3caac', hair: 'long', hc: '#a8703c', top: 'tee', tc: '#22324f', stache: '#2a1a14', prop: 'silver' },
  { id: 'farna', n: 'Ewa Farna', d: 'absolutní slavice', bg: '#c23b6a', skin: '#f3c9aa', hair: 'long', hc: '#3a221a', top: 'tee', tc: '#e6b93c', prop: 'mic' },
  { id: 'noid', n: 'Noid Bárta', d: 'zlatý slavík', bg: '#56606e', skin: '#eabf9d', hair: 'long', hc: '#2e211c', beard: '#2e211c', top: 'tee', tc: '#17171b', prop: 'mic' },
  { id: 'haaland', n: 'Erling Haaland', d: 'norský kanonýr', bg: '#c8393b', skin: '#f7d3ba', hair: 'viking', hc: '#eccf7c', top: 'tee', tc: '#a81f2d' },
  { id: 'badbunny', n: 'Bad Bunny', d: 'král Super Bowlu', bg: '#4aa58d', skin: '#d9a27a', hair: 'straw', hc: '#2a1c17', beard: '#2a1c17', top: 'tee', tc: '#f4efe2', glasses: 'dark' },
  { id: 'swift', n: 'Taylor Swift', d: 'novomanželka', bg: '#b99ad0', skin: '#f8d6c0', hair: 'veil', hc: '#e2bd78', top: 'tee', tc: '#ffffff', lips: '#c4202f' },
  { id: 'zendaya', n: 'Zendaya', d: 'hraje úplně všude', bg: '#d08a3c', skin: '#c98f66', hair: 'curly', hc: '#3a2318', top: 'tee', tc: '#6d5538', eyes: '#2f7fe0' },
  { id: 'pattinson', n: 'Robert Pattinson', d: 'nový James Bond', bg: '#2f3440', skin: '#f4d2bc', hair: 'messy', hc: '#6b4a2f', top: 'tux', tc: '#111114', prop: 'martini' },
  { id: 'bieber', n: 'Justin Bieber', d: 'everything hallelujah', bg: '#e5b93f', skin: '#f3caac', hair: 'beanie', hc: '#c86a98', under: '#a67c4c', top: 'tee', tc: '#ece7dc', prop: 'laptop' },
  { id: 'dara', n: 'Dara', d: 'Bangaranga!', bg: '#2fa09a', skin: '#efc09c', hair: 'long', hc: '#231815', top: 'tee', tc: '#e23f7a', prop: 'mic', lips: '#b3224c' },
  { id: 'huang', n: 'Jensen Huang', d: 'šéf v kožené bundě', bg: '#7ab800', skin: '#eec39a', hair: 'short', hc: '#d5d3cf', top: 'leather', tc: '#1b1b1f', glasses: 'clear' },
  { id: 'amodei', n: 'Dario Amodei', d: 'osobnost roku Time', bg: '#d97757', skin: '#f1c9a8', hair: 'curlyshort', hc: '#4b3325', top: 'suit', tc: '#46506a', tie: '#46506a', glasses: 'clear' },
  { id: 'trump', n: 'Donald Trump', d: 'opět všude', bg: '#3e62b0', skin: '#f0b07c', hair: 'swoop', hc: '#efcf74', top: 'suit', tc: '#1f2c4d', tie: '#d2232a' },
  { id: 'liu', n: 'Alysa Liu', d: 'zlatá krasobruslařka', bg: '#7c6bd1', skin: '#efc7a2', hair: 'halo', hc: '#33231d', top: 'tee', tc: '#d9b441', prop: 'medal' },
  { id: 'punch', n: 'Opičák Punch', d: 'in memoriam', bg: '#8bb7a0', animal: 'monkey' },
  { id: 'jimothy', n: 'Mýval Jimothy', d: 'kulatý, a co má být', bg: '#a9745a', animal: 'raccoon' },
];
const CHAR = Object.fromEntries(CHARS.map(c => [c.id, c]));

function face(id, bare) {
  const c = CHAR[id] || CHARS[0];
  const o = bare ? [] : [`<rect width="100" height="100" fill="${c.bg}"/><circle cx="50" cy="46" r="38" fill="#fff" opacity=".14"/>`];
  const p = (d, f, x = '') => o.push(`<path d="${d}" fill="${f}" ${x}/>`);
  const ci = (x, y, r, f, e = '') => o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`);
  const el = (x, y, a, b, f, e = '') => o.push(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`);
  const ln = (d, s, w = 2) => o.push(`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  if (c.animal === 'monkey') {
    p('M20 100q0-30 30-30t30 30z', '#8a6a4f');
    ci(24, 42, 10, '#8a6a4f'); ci(76, 42, 10, '#8a6a4f'); ci(24, 42, 6, '#eab9a0'); ci(76, 42, 6, '#eab9a0');
    ci(50, 42, 27, '#8a6a4f'); p('M50 28q8-8 16 0 8 10 1 22-6 14-17 14t-17-14q-7-12 1-22 8-8 16 0z', '#f0c3ac');
    ci(41, 41, 3.6, '#22140f'); ci(59, 41, 3.6, '#22140f'); ci(42, 40, 1.2, '#fff'); ci(60, 40, 1.2, '#fff');
    ln('M44 54q6 5 12 0', '#22140f'); ci(48, 48, 1, '#22140f'); ci(52, 48, 1, '#22140f');
  } else if (c.animal === 'raccoon') {
    el(50, 78, 46, 34, '#8d8a88'); p('M22 34l2-20 18 10z', '#6d6a69'); p('M78 34l-2-20-18 10z', '#6d6a69');
    el(50, 46, 34, 27, '#a9a6a3'); p('M18 46q10-14 26-6l6 8 6-8q16-8 26 6-10 14-24 10l-8-8-8 8q-14 4-24-10z', '#2f2b2c');
    ci(36, 46, 4, '#fff'); ci(64, 46, 4, '#fff'); ci(36, 46, 2.4, '#111'); ci(64, 46, 2.4, '#111');
    el(50, 60, 13, 9, '#eeeae5'); el(50, 55, 4.5, 3.2, '#1d1a1b'); ln('M43 62q7 6 14 0', '#1d1a1b'); el(50, 92, 22, 16, '#cfcac5');
  } else {
    const h = c.hair, H = c.hc;
    if (h === 'long' || h === 'veil') p('M24 46q-2-34 26-34t26 34l4 34H20z', H);
    if (h === 'veil') { p('M22 40Q22 8 50 8t28 32l10 60H72l-4-60H32l-4 60H12z', '#fff', 'opacity=".82"'); }
    if (h === 'halo') { p('M24 46q-2-34 26-34t26 34l4 34H20z', H); ln('M27 34q23-17 46 0', '#f0d48a', 5); }
    if (h === 'curly') [[26, 34], [22, 48], [24, 62], [30, 74], [74, 34], [78, 48], [76, 62], [70, 74], [36, 20], [50, 15], [64, 20]].forEach(a => ci(a[0], a[1], 12, H));
    if (h === 'pony') { p('M66 20q26 0 18 44-6 10-12 2 4-24-10-34z', H); ci(68, 23, 4, '#fff'); }
    if (h === 'viking') p('M26 44l-2 30h12zM74 44l2 30H64z', H);
    if (c.under) p('M29 40l-3 30h12zM71 40l3 30H62z', c.under);
    // tělo
    p('M42 62h16v16H42z', c.skin); p('M42 66q8 7 16 0v5q-8 7-16 0z', '#000', 'opacity=".12"');
    p('M12 100q2-24 28-26l10 6 10-6q26 2 28 26z', c.tc);
    if (c.top === 'suit' || c.top === 'tux') {
      p('M39 74l11 26 11-26-11 6z', '#fff');
      if (c.top === 'tux') p('M50 80l-8-4v8zM50 80l8-4v8z', '#111'); else p('M47 79h6l2 21H45z', c.tie);
      p('M39 73l11 27H40l-9-23zM61 73L50 100h10l9-23z', '#000', 'opacity=".22"');
    }
    if (c.top === 'leather') { p('M40 74l10 26 10-26-10 5z', '#33333a'); p('M39 72l-9 5 8 9 6-4zM61 72l9 5-8 9-6-4z', '#3d3d46'); ln('M50 82v18', '#b9b9c0', 1.4); }
    if (c.top === 'tee') ln('M39 75q11 11 22 0', 'rgba(0,0,0,.18)', 2.5);
    // hlava
    ci(29, 46, 4.5, c.skin); ci(71, 46, 4.5, c.skin);
    p('M30 38q0-20 20-20t20 20v10q0 20-20 21-20-1-20-21z', c.skin);
    if (c.beard) p('M30 46q3 6 9 6 11-4 22 0 6 0 9-6v4q0 20-20 21-20-1-20-21z', c.beard);
    const E = c.eyes || '#241815';
    if (c.glasses !== 'dark') { if (c.eyes) { ci(42, 43, 3.6, '#fff'); ci(58, 43, 3.6, '#fff'); } ci(42, 43, 2.4, E); ci(58, 43, 2.4, E); }
    ln('M37 37q5-3 9 0M54 37q4-3 9 0', c.beard === '#f2f0ea' ? '#cfcac0' : '#4a342a', 1.8);
    ln('M50 45l-2 6h3', 'rgba(90,40,20,.45)', 1.6);
    if (c.lips) p('M43 56q7-3 14 0-7 8-14 0z', c.lips); else if (c.beard) p('M43 56q7 7 14 0z', '#7c2f2b'); else p('M42 56q8 9 16 0z', '#fff', 'stroke="#7c2f2b" stroke-width="1.4"');
    if (c.stache) p('M50 52q-5-3-9 1-3 3-7 1 4 6 10 3 4-1 6-3 2 2 6 3 6 3 10-3-4 2-7-1-4-4-9-1z', c.stache);
    if (c.glasses) { const f = c.glasses === 'dark' ? '#15151a' : 'rgba(255,255,255,.28)'; o.push(`<g fill="${f}" stroke="#15151a" stroke-width="1.8"><rect x="34" y="37" width="14" height="11" rx="4"/><rect x="52" y="37" width="14" height="11" rx="4"/><path d="M48 41h4" fill="none"/></g>`); }
    // vlasy vpředu
    if (h === 'short') p('M29 40q-3-26 21-26t21 26q-3-12-9-14-12 3-24 0-6 2-9 14z', H);
    if (h === 'side') p('M28 41q-4-28 22-28t22 28q-3-9-7-14-16 4-28-3-6 6-9 17z', H);
    if (h === 'swoop') p('M27 42Q20 10 52 11q26 0 22 30-3-8-6-11-6 3-20-1-10-3-14 0-5 4-7 13z', H);
    if (h === 'messy') p('M28 41q-6-14 2-20l-1-6 9 2 5-7 6 5 8-6 3 7 9-1-2 7q8 6 4 19-3-9-7-13l-6 4-4-5-7 5-6-5-5 5q-5 0-8 9z', H);
    if (h === 'curlyshort') [[31, 31], [35, 22], [43, 16], [52, 15], [61, 18], [67, 25], [70, 33], [45, 24], [56, 24]].forEach(a => ci(a[0], a[1], 7, H));
    if (h === 'long' || h === 'halo') p('M28 48q-4-34 22-34t22 34q-2-16-12-22-6 6-18 6-10 2-14 16z', H);
    if (h === 'halo') ln('M31 27q19-15 38 0', '#f0d48a', 4);
    if (h === 'veil') { p('M29 42q0-26 21-26t21 26q-3-4-4-8-17 5-34 0-1 4-4 8z', H); p('M30 22q20-14 40 0l-3 4q-17-10-34 0z', '#fff'); }
    if (h === 'pony') p('M29 42q-3-28 21-28t21 28q-4-14-12-18-14 0-20 3-7 4-10 15z', H);
    if (h === 'curly') [[34, 26], [42, 21], [52, 20], [62, 23], [68, 30]].forEach(a => ci(a[0], a[1], 7, H));
    if (h === 'hood') { p('M26 56q-6-44 24-44t24 44l-5 6q2-36-19-36T31 62z', H); p('M46 12h8v14h-8z', '#fff'); }
    if (h === 'helmet') { p('M25 42q-2-32 25-32t25 32q-25-8-50 0z', H); p('M27 24q23-10 46 0v9q-23-9-46 0z', '#22242e'); p('M31 25q19-7 38 0v5q-19-7-38 0z', '#f08a3c'); }
    if (h === 'beanie') { p('M27 36q-1-26 23-26t23 26z', H); p('M26 31q24-7 48 0v7q-24-7-48 0z', '#a54e7b'); }
    if (h === 'straw') { p('M32 28q2-22 18-22t18 22z', '#e8cd86'); el(50, 29, 38, 7, '#dcb95f'); p('M32 26q18 5 36 0v-4q-18 5-36 0z', '#7a4a22'); }
    if (h === 'viking') { p('M28 34q0-24 22-24t22 24z', '#9aa3ad'); p('M27 31h46v6H27z', '#6d7680'); p('M29 24Q12 22 14 4q6 12 18 11zM71 24Q88 22 86 4q-6 12-18 11z', '#f3ead2'); ci(50, 34, 2, '#e8c24c'); }
    // rekvizity
    const P = c.prop;
    if (P === 'mic') { ln('M76 98L70 80', '#22242a', 6); ci(68, 74, 7, '#c9ccd2'); ln('M63 73l10 3M66 68l3 12', '#8c9098', 1); }
    if (P === 'phone') { o.push('<rect x="68" y="66" width="18" height="30" rx="3" fill="#15161a"/><rect x="70" y="69" width="14" height="23" fill="#dff3e2"/><rect x="71.500" y="71" width="9" height="5" rx="2" fill="#43b05c"/><rect x="74" y="78" width="9" height="5" rx="2" fill="#fff"/><rect x="71.500" y="85" width="10" height="5" rx="2" fill="#43b05c"/>'); }
    if (P === 'clock') { o.push('<rect x="30" y="77" width="40" height="17" rx="4" fill="#16181d"/><text x="50" y="90" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#ff5a4a">4:36</text>'); }
    if (P === 'racket') { ln('M72 98l5-16', '#6b3f23', 4); el(82, 68, 10, 13, 'rgba(255,255,255,.35)', 'stroke="#e6b93c" stroke-width="3" transform="rotate(18 82 68)"'); ln('M77 62l10 4M75 69l12 4M82 58l-3 21M87 60l-3 20', '#fff', .8); }
    if (P === 'ball') { ci(80, 82, 11, '#d6ea3c'); ln('M72 76q8 6 5 16M88 76q-7 5-4 16', '#fff', 1.6); }
    if (P === 'medal' || P === 'silver') { ln('M40 76l10 14 10-14', P === 'medal' ? '#e23b3b' : '#3b6fe2', 3.5); ci(50, 91, 7, P === 'medal' ? '#f2c230' : '#d3d8de', 'stroke="rgba(0,0,0,.25)"'); }
    if (P === 'martini') { p('M66 68h24L78 82z', '#e4f3f0', 'opacity=".9"'); ln('M78 82v14M71 97h14', '#e4f3f0', 2); ci(77, 71, 3, '#7e9b34'); }
    if (P === 'laptop') { p('M28 82h44v18H28z', '#c6cad0'); ci(50, 92, 3, '#fff'); }
  }
  return bare ? o.join('') : `<svg viewBox="0 0 100 100" aria-hidden="true">${o.join('')}</svg>`;
}

// celý panáček s rukama a nohama do lobby
function figure(id) {
  const c = CHAR[id] || CHARS[0], fur = c.animal === 'monkey' ? '#8a6a4f' : c.animal === 'raccoon' ? '#8d8a88' : null;
  const top = fur || c.tc, leg = fur || (['#ffffff', '#f4efe2', '#ece7dc'].includes(c.tc) ? '#3d4a63' : '#241d26'), shoe = fur ? '#2f2b2c' : c.top === 'tee' ? '#fff' : '#0e0c10', hand = fur || c.skin;
  const arm = (x, k) => `<g class="arm ${k}"><path d="M${x} 104v22" stroke="rgba(0,0,0,.28)" stroke-width="16" stroke-linecap="round"/><path d="M${x} 104v22" stroke="${top}" stroke-width="13" stroke-linecap="round"/><circle cx="${x}" cy="134" r="6.500" fill="${hand}"/></g>`;
  const lg = (x, k) => `<g class="leg ${k}"><path d="M${x} 134v22" stroke="${leg}" stroke-width="15" stroke-linecap="round"/><path d="M${x - 9} 168q0-9 10-9t11 9z" fill="${shoe}"/></g>`;
  return `<svg viewBox="0 0 100 170" aria-hidden="true">${lg(38, 'l')}${lg(62, 'r')}<path d="M12 99h76l-9 32q-2 9-11 9H32q-9 0-11-9z" fill="${top}"/><svg width="100" height="100" viewBox="0 0 100 100">${face(id, true)}</svg>${arm(17, 'l')}${arm(83, 'r')}</svg>`;
}
