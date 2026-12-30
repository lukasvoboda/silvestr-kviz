// Zkouška fotek: jen fotkové otázky z ostré hry, s fotkami uloženými v tomhle prohlížeči.
CATS.splice(0, CATS.length, { name: 'Fotky party', sub: 'Fotky se postupně zaostřují. Čím dřív trefíš, kdo na nich je, tím víc bodů.', qs: [] });
QS.splice(0, QS.length, ...QS.filter(q => q.foto).sort((a, b) => a.foto - b.foto).map((q, i, a) => ({ ...q, c: 0, first: !i, last: i === a.length - 1, no: i + 1, of: a.length })));
VYZ_PO.splice(0, VYZ_PO.length);
window.UKAZKA = {
  p: 'zf-', drink: 'off', zn: 'Zkouška fotek',
  uvod: 'Zahraje jen kolo s fotkami. Fotky i jména bere z ostré hry, když je máš uložené v tomhle prohlížeči.',
  boti: [['Teta Jarmila', 'maderova'], ['Strejda Luboš', 'adamczykova'], ['Soused z pětky', 'pattinson'], ['Tvoje ex', 'dara'], ['Děda Pepa', 'punch']],
  popis: G => ({
    lobby: 'V panelu Fotky party vyber fotky a jména, ta stejná použije i ostrá hra. Pak přidej cvičné hráče a klikni na Rozjet výtah.',
    cat: 'Začátek kola. Pořadí fotek je pokaždé náhodné.',
    q: 'Fotka je první vteřiny úplně rozmazaná a zaostří se krátce před koncem času.',
    rev: 'Vyhodnocení. Fotka je ostrá, správná možnost svítí a u každé je počet hlasů.',
    end: 'Konec zkoušky. V ostré hře se fotky střídají s melodiemi a hláškami.',
  })[G.phase] || '',
};
