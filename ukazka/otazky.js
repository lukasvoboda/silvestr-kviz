// Ukázková hra: jiné otázky než v ostrém kvízu, ať se nic neprozradí.
const CATS = [
  { name: 'Zahřívací kolo', sub: 'Na tyhle otázky v ostré hře nenarazíš. Jen si osaháš výtah.', qs: [
    { q: 'Které zvíře kaká kostky?', a: ['Ježek', 'Tučňák', 'Lenochod', 'Vombat'], ok: 3, why: 'Vombat. Staví si z nich hromádky, kterými si značí území. Lego pro drsňáky.' },
    { q: 'Kolik srdcí má chobotnice?', a: ['Jedno', 'Dvě', 'Tři', 'Devět'], ok: 2, why: 'Tři. Jedno z nich se při plavání zastaví, takže ani ona nerada sportuje.' },
  ] },
  { name: 'Zkušební tipovačka', sub: 'Vyhrává, kdo je nejblíž. Tady se spěchat nemusí.', qs: [
    { t: 'tip', q: 'Kolik schodů vede na vrchol Petřínské rozhledny?', min: 50, max: 700, step: 1, ans: 299, tol: 200, unit: 'schodů', why: 'Je jich 299. S panákem v ruce to vychází na dvojnásobek.' },
    { t: 'tip', q: 'Kolik kostí má dospělý člověk?', min: 50, max: 500, step: 1, ans: 206, tol: 150, unit: 'kostí', why: 'Asi 206. Miminko jich má kolem tří set, časem srostou.' },
  ] },
  { name: 'Oči a uši na zkoušku', sub: 'Rozostřená fotka, krátká melodie a upravená hláška.', qs: [
    { q: 'Kdo je na fotce?', foto: 1, a: ['', '', '', ''], ok: 0, why: '' },
    { q: 'Pár vteřin a dost. Co to hraje?', snd: 'x', a: ['Prší, prší', 'Ovčáci, čtveráci', 'Běží liška k Táboru', 'Holka modrooká'], ok: 1, why: 'Ovčáci, čtveráci. První písnička, kterou se každý učil na flétnu, a poslední, kterou chtěli slyšet sousedi.' },
    { q: 'Hasta la vista, kocovino. Z jakého filmu je tahle upravená hláška?', a: ['Rambo', 'Rocky', 'Terminátor 2', 'Predátor'], ok: 2, why: 'Terminátor 2. V originále se loučil s někým jiným než s kocovinou.' },
    { q: 'Kdo je na fotce?', foto: 2, a: ['', '', '', ''], ok: 0, why: '' },
  ] },
  { name: 'Soud nanečisto', sub: 'Hlasujete o sobě navzájem. Body má, kdo jde s davem.', qs: [
    { t: 'soud', q: 'Kdo by vydržel nejkratší dobu bez telefonu?', why: 'Trest: do další otázky leží jeho telefon displejem dolů.' },
    { t: 'soud', q: 'Kdo tajně sní poslední chlebíček a bude zapírat?', why: 'Trest: nabídne ostatním něco k jídlu a tváří se u toho mile.' },
  ] },
];
const PARTA = CHARS.filter(c => ['pavel', 'swift', 'haaland', 'babis', 'trump', 'zendaya', 'huang', 'farna', 'jilek', 'badbunny'].includes(c.id)).map(c => c.n);
const QS = CATS.flatMap((c, ci) => c.qs.map((q, i) => ({ t: 'abcd', ...q, c: ci, first: i === 0, last: i === c.qs.length - 1, no: i + 1, of: c.qs.length })));
const SECS = { abcd: 15, tip: 15, soud: 15 };
const VYZ_BODY = [500, 300, 200], VYZ_S = 30;
const VYZVY = [
  ['Socha', 'Zastavte se uprostřed pohybu a ani se nehněte.', 'Odměň tři nejlepší sochy.', 'Kdo se pohne nebo zasměje, sedá si.'],
  ['Reportér', 'Komentujte jako sportovní přenos, co dělá člověk vedle vás.', 'Odměň tři nejlepší komentátory.', 'Mluví všichni naráz, čím víc nadšení, tím líp.'],
  ['Tichý smích', 'Smějte se co nejvíc, ale bez jediného zvuku.', 'Odměň tři nejlepší výkony.', 'Kdo vydá zvuk, končí.'],
];
const vyzTrest = () => '';
const VYZ_PO = ['Reportér']; // ukázce stačí jedna výzva
RIDDLES.x = { beat: .32, sec: 3, notes: [[72, 1], [76, 1], [79, 2], [72, 1], [76, 1], [79, 2], [76, 1], [76, 1], [74, 1], [76, 1], [77, 1], [74, 2], [76, 1], [76, 1], [74, 1], [76, 1], [77, 1], [74, 2], [76, 1], [74, 1], [72, 3]] };

const fotka = ids => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 400 300"><rect width="400" height="300" fill="#2fa09a"/><circle cx="330" cy="60" r="90" fill="#ffcf56"/><circle cx="60" cy="250" r="110" fill="#d8434f"/>${ids.map((id, i) => `<svg x="${ids.length > 1 ? 10 + i * 170 : 60}" y="${ids.length > 1 ? 90 : 20}" width="${ids.length > 1 ? 210 : 280}" height="${ids.length > 1 ? 210 : 280}" viewBox="0 0 100 100">${face(id, true)}</svg>`).join('')}</svg>`);
window.UKAZKA = {
  fotky: [{ d: fotka(['haaland']), l: [CHAR.haaland.n] }, { d: fotka(['trump', 'swift']), l: [CHAR.trump.n, CHAR.swift.n] }],
  // cviční hráči, aby šla ukázka vyzkoušet i o samotě
  boti: [['Teta Jarmila', 'maderova'], ['Strejda Luboš', 'adamczykova'], ['Soused z pětky', 'pattinson'], ['Tvoje ex', 'dara'], ['Děda Pepa', 'punch']],
  // vysvětlivka na televizi: co se právě děje
  popis(G, q) {
    return {
      lobby: 'Lobby. Naskenujte kód telefonem, vyberte si nick a postavu. Tance z telefonu uvidí všichni tady. Jsi na to sám? Přidej si cvičné hráče.',
      cat: 'Každé kolo je jedno patro. Ukázka má čtyři, ostrá hra sedm.',
      q: G.drink === 'pit' && G.lok?.includes(G.qi) ? 'Otázka o lok. Kdo odpoví špatně nebo to nestihne, napije se.' : q.foto ? 'Fotka se postupně zaostřuje. V ostré hře tu budou skutečné fotky naší party.' : q.snd ? 'Hudební hádanka. Melodie zazní třikrát a pokaždé skončí moc brzo.' : q.t === 'tip' ? 'Tipovačka. Na telefonu nastavíš číslo. O body rozhoduje přesnost, ne rychlost.' : q.t === 'soud' ? 'Lidový soud. Hlasujete o sobě navzájem a body má, kdo hlasuje s většinou.' : 'Všichni odpovídají naráz na telefonu. Čím rychlejší správná odpověď, tím víc bodů. Za správné odpovědi v řadě je bonus.',
      rev: q.t === 'soud' ? 'Odsouzený dostane 300 bodů odškodné. V picím režimu pije podle počtu hlasů.' : 'Vyhodnocení vidí všichni ve stejnou chvíli. Na telefonu máš svoje body a pořadí.',
      pen: 'Výtahová kontrola přijde po každé tipovačce a jinak po pár otázkách. Někdo pije, plní úkol, nebo rozdává. Za poslední místo je panák. V lobby jde přepnout na hru bez alkoholu nebo tresty úplně vypnout.',
      vyz: ['Výzva pro celou místnost. Čas pouští quiz master tady na televizi.', 'Všichni plní výzvu a quiz master sleduje, komu to jde.', 'Quiz master naklikne tři nejlepší v pořadí. Dostanou 500, 300 a 200 bodů.'][G.vz?.st || 0],
      board: 'Mezipatro. Půl minuty pauza na pití a tanec, z telefonu posíláš panáčkovi taneček. Kdo vede, vymýšlí pravidlo na další kolo.',
      end: 'Konec ukázky. Ostrá hra bude mít sedm pater a úplně jiné otázky.',
    }[G.phase];
  },
};
