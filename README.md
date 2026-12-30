# Výtah do roku 2027

Silvestrovský kvíz pro až 24 hráčů. Statická stránka bez serveru a bez AI, běží na GitHub Pages.

- **Spuštění:** na počítači u televize otevři stránku a klikni na „Založit hru na televizi“. Ostatní naskenují QR kód, nebo zadají čtyřpísmenný kód.
- **Úprava otázek:** `questions.js`. **Postavy:** `characters.js`.
- **Spojení telefonů:** veřejné MQTT servery (EMQX, HiveMQ, Mosquitto). Stačí, když funguje jeden z nich. Procházejí přes ně jen nicky, postavy, odpovědi a body a neukládají se tam.
- Obrazovka moderátora počítá body, takže musí zůstat otevřená. Po obnovení stránky nabídne pokračování.
- Knihovny ve složce `vendor`: mqtt.js (MIT), qrcode-generator (MIT), písma Unbounded a Outfit (OFL).
- Po každé změně zvyš číslo `?v=` v `index.html`, ať telefony nedrží starou verzi.
- **Ukázka:** složka `ukazka`, vlastní otázky v `ukazka/otazky.js`, vysvětlivky a cviční hráči. Zbytek sdílí s ostrou hrou; `?v=` zvyš i v `ukazka/index.html`.

## Tresty

Po každé tipovačce pije ten, kdo byl nejvíc vedle. U ostatních otázek přijde výtahová kontrola po 2 až 4 otázkách a přednost má nejpomalejší hráč. Poslední v žebříčku platí na konci každého kola kromě posledního panákem, jeden člověk nejvýš dvakrát (`PANAKU` v tresty.js), pak loky. Úkoly místo loků padají asi v polovině ostatních kontrol na jednoho hráče. Pravidla jsou v `makePen` v app.js, texty v tresty.js.

## Zkouška fotek

Složka `fotky/` pustí jen kolo s fotkami party.
