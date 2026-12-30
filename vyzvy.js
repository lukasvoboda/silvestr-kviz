// Výzvy mezi koly: běží čas, pak quiz master naklikne tři nejlepší.
// [název, zadání, koho odměnit, jak přesně na to, vteřiny (jinak VYZ_S), trest s pitím, trest bez alkoholu, body pro každého, kdo uspěl (pak se nevybírají tři nejlepší)]
const VYZ_BODY = [500, 300, 200], VYZ_S = 30;
const VYZVY = [
  ['Kamenná tvář', 'Udělejte dvojice a dívejte se soupeři do očí. Kdo se zasměje, prohrál.', 'Klikni na každého, kdo se nezasmál.', 'Hraje se jen jedno kolo, všichni naráz. Když je vás lichý počet, udělejte jednu trojici.', 0, 'Kdo se zasměje, pije 2 loky.', 'Kdo se zasměje, dostane od soupeře úkol.', 200],
  ['Řada mlčení', 'Seřaďte se podle věku. Beze slov a bez ukazování na prstech.', 'Odměň tři, kdo řadu zachránili.', 'Nejmladší stojí vlevo, nejstarší vpravo. Kdo promluví, jde na konec a nic nedostane.'],
  ['Čáp', 'Stůjte na jedné noze a ničeho se nedržte.', 'Odměň tři, co vydrželi nejdéle.', 'Skleničky nejdřív odložte. Kdo se dotkne země druhou nohou nebo se chytí, sedá si.', 0, 'Kdo spadne první, pije 2 loky.', 'Kdo spadne první, dostane od ostatních úkol.'],
  ['Lovci pokladů', 'Přineste nejdivnější věc, kterou v tomhle domě najdete.', 'Odměň tři nejhorší poklady.', 'Každý přinese jednu věc. Kdo se nevrátí do konce času, nehodnotí se.', 60],
  ['Dvě vteřiny', 'Quiz master pustí z mobilu první dvě vteřiny písničky. Kdo první vykřikne název, vyhrává kolo.', 'Odměň ty, kdo vyhráli nejvíc kol.', 'Hrají se tři kola, tedy tři písničky. Když ji nikdo nepozná, pustí quiz master o kousek víc.', 60],
  // v zásobě, teď se nehrají
  ['Pantomima', 'Všichni naráz: předveďte beze slov ranní kocovinu na Nový rok.', 'Odměň tři nejvěrohodnější trosky.', 'Mluvit ani vydávat zvuky se nesmí.'],
  ['Podle výšky', 'Seřaďte se podle výšky. Beze slov a pozpátku k publiku.', 'Odměň tři nejrychlejší.', 'Nejmenší stojí vlevo, nejvyšší vpravo.'],
];
// která výzva přijde po kterém kole; prázdné = bez výzvy
const vyzTrest = (k, dr) => dr === 'off' ? '' : VYZVY[k]?.[dr === 'pit' ? 5 : 6] || '';
const VYZ_PO = ['', 'Kamenná tvář', 'Řada mlčení', 'Čáp', 'Dvě vteřiny', 'Lovci pokladů'];
