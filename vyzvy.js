// Výzvy po každém kole: 30 vteřin, pak quiz master naklikne tři nejlepší. [název, zadání, koho odměnit]
const VYZ_BODY = [500, 300, 200], VYZ_S = 30;
const VYZVY = [
  ['Pantomima', 'Všichni naráz: předveďte beze slov ranní kocovinu na Nový rok.', 'Odměň tři nejvěrohodnější trosky.'],
  ['Řada mlčení', 'Seřaďte se podle věku. Beze slov a bez ukazování na prstech.', 'Odměň tři, kdo řadu zachránili.'],
  ['Dvě vteřiny', 'Quiz master pouští z mobilu první dvě vteřiny hitů. Kdo vykřikne název první, má bod.', 'Odměň tři s nejvíc body.'],
  // první tři hrajeme vždycky, zbytek se losuje
  ['Čáp', 'Stůjte na jedné noze a ničeho se nedržte. Skleničku odložte.', 'Odměň tři, co vydrželi nejdéle.'],
  ['Lovci pokladů', 'Přineste nejdivnější věc, kterou v tomhle bytě najdete.', 'Odměň tři nejhorší poklady.'],
  ['Lidský ohňostroj', 'Předveďte ohňostroj. Jen zvukem a rukama.', 'Odměň tři největší rachejtle.'],
  ['Opilá zoo', 'Předveďte zvíře, které právě vypilo punč.', 'Odměň tři nejlepší zvířata.'],
  ['Kamenná tvář', 'Dívejte se sousedovi do očí. Kdo se zasměje, končí.', 'Odměň tři nejtvrdší.'],
  ['Zpomaleně', 'Předveďte zpomaleně přípitek, který se ošklivě zvrtne.', 'Odměň tři nejlepší katastrofy.'],
  ['Podle výšky', 'Seřaďte se podle výšky. Beze slov a pozpátku k publiku.', 'Odměň tři nejrychlejší.'],
];
