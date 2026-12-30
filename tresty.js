// Picí režim. Texty jdou volně měnit.
const MODES = { pit: 'loky a úkoly', bez: 'jen úkoly', off: 'vypnuté' };
const sips = n => `${n} ${n === 1 ? 'lok' : n < 5 ? 'loky' : 'loků'}`;
// kdo to schytal: [nadpis, vysvětlení, počet loků]
const PEN = {
  snek: ['Šnek', 'Nejpomalejší prst ve výtahu.', 2],
  zbrk: ['Zbrklík', 'Nejrychlejší špatná odpověď.', 2],
  ovce: ['Ovce', 'Celé stádo šlo za stejnou špatnou odpovědí.', 1],
  samotar: ['Samotář', 'Tuhle odpověď nezvolil nikdo jiný. Správně tomu nebylo.', 2],
  vedle: ['Mimo mísu', 'Nejhorší tip z celého výtahu.', 2],
  sprt: ['Šprt', 'Nejlepší odpověď ve výtahu. Za odměnu rozdává.', 3],
  vsichni: ['Přetížení', 'Většina to zkazila, tak to odnesou všichni.', 1],
  patro: ['Poslední patro', 'Za poslední místo v žebříčku se platí.', 2],
};
// p: jen s pitím, b: jiné znění bez alkoholu, mv: panáček to na televizi předvádí
const TASKS = [
  { x: 'Napij se bez rukou.', p: 1 },
  { x: 'Vyber si parťáka. Do konce kola pije s tebou.', p: 1 },
  { x: 'Přečti nahlas svoji poslední odeslanou zprávu, nebo pij dvakrát.', b: 'Přečti nahlas svoji poslední odeslanou zprávu.' },
  { x: 'Do konce kola nesmíš říct „ne“. Kdo tě nachytá, rozdává lok.', b: 'Do konce kola nesmíš říct „ne“. Kdo tě nachytá, vymyslí ti úkol.' },
  { x: 'Zatanči naživo floss. Panáček ti ukáže, jak na to.', mv: 'floss' },
  { x: 'Zatanči naživo kazačok. Aspoň tři výkopy.', mv: 'kazak' },
  { x: 'Tancuj deset vteřin jako robot.', mv: 'robot' },
  { x: 'Předveď griddy přes celou místnost.', mv: 'griddy' },
  { x: 'Shrň svůj rok 2026 třemi slovy.' },
  { x: 'Prones přípitek na člověka po své levici. Musí se u něj aspoň jeden host dojmout.' },
  { x: 'Řekni předsevzetí, které určitě nedodržíš.' },
  { x: 'Přiznej svůj nejtrapnější nákup letošního roku.' },
  { x: 'Zazpívej kus refrénu. Kdo pozná písničku první, je v suchu do konce kola.', b: 'Zazpívej kus refrénu. Ostatní hádají písničku.' },
  { x: 'Udělej nejhorší selfie večera a nech ho kolovat.' },
  { x: 'Do další kontroly mluvíš jen šeptem.' },
  { x: 'Ukaž poslední fotku v galerii, nebo pij dvakrát.', b: 'Ukaž poslední fotku v galerii.' },
];
const GROUP = ['Dejte si navzájem kompliment. Upřímný.', 'Zakřičte společně „Šťastný nový rok“, jako by už byla půlnoc.', 'Udělejte společně vlnu. Třikrát.', 'Zatančete společně deset vteřin.'];
