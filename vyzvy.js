// Výzvy mezi koly: běží čas, pak quiz master naklikne tři nejlepší.
// [název, zadání, koho odměnit, jak přesně na to, vteřiny (jinak VYZ_S)]
const VYZ_BODY = [500, 300, 200], VYZ_S = 30;
const VYZVY = [
  ['Kamenná tvář', 'Dívejte se sousedovi do očí. Kdo se zasměje, končí.', 'Odměň tři nejtvrdší.', 'Udělejte dvojice. Kdo se zasměje, vypadává, a kdo vydržel, najde si dalšího soupeře.'],
  ['Řada mlčení', 'Seřaďte se podle věku. Beze slov a bez ukazování na prstech.', 'Odměň tři, kdo řadu zachránili.', 'Nejmladší stojí vlevo, nejstarší vpravo. Kdo promluví, jde na konec a nic nedostane.'],
  ['Čáp', 'Stůjte na jedné noze a ničeho se nedržte.', 'Odměň tři, co vydrželi nejdéle.', 'Skleničky nejdřív odložte. Kdo se dotkne země druhou nohou nebo se chytí, sedá si.'],
  ['Opilá zoo', 'Předveďte zvíře, které právě vypilo punč.', 'Odměň tři nejlepší zvířata.', 'Všichni hrají naráz, zvíře si vybere každý sám. Pohyb i zvuky ano, mluvit ne.'],
  ['Lovci pokladů', 'Přineste nejdivnější věc, kterou v tomhle bytě najdete.', 'Odměň tři nejhorší poklady.', 'Každý přinese jednu věc. Kdo se nevrátí do konce času, nehodnotí se.', 60],
  // v zásobě, teď se nehrají
  ['Pantomima', 'Všichni naráz: předveďte beze slov ranní kocovinu na Nový rok.', 'Odměň tři nejvěrohodnější trosky.', 'Mluvit ani vydávat zvuky se nesmí.'],
  ['Dvě vteřiny', 'Quiz master pouští z mobilu první dvě vteřiny hitů. Kdo vykřikne název první, má bod.', 'Odměň tři s nejvíc body.', 'Body počítá quiz master.'],
  ['Podle výšky', 'Seřaďte se podle výšky. Beze slov a pozpátku k publiku.', 'Odměň tři nejrychlejší.', 'Nejmenší stojí vlevo, nejvyšší vpravo.'],
];
// která výzva přijde po kterém kole; prázdné = bez výzvy
const VYZ_PO = ['', 'Kamenná tvář', 'Řada mlčení', 'Čáp', 'Opilá zoo', 'Lovci pokladů'];
