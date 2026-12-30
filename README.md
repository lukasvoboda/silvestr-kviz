# Výtah do roku 2027

Silvestrovský kvíz pro až 24 hráčů. Statická stránka bez serveru a bez AI, běží na GitHub Pages.

- **Spuštění:** na počítači u televize otevři stránku a klikni na „Spustit hru na televizi“. Ostatní naskenují QR kód.
- **Úprava otázek:** `questions.js`. **Postavy:** `characters.js`.
- **Spojení telefonů:** veřejné MQTT servery (EMQX, HiveMQ, Mosquitto). Stačí, když funguje jeden z nich. Procházejí přes ně jen nicky, postavy, odpovědi a body a neukládají se tam.
- Obrazovka moderátora počítá body, takže musí zůstat otevřená. Po obnovení stránky nabídne pokračování.
- Knihovny ve složce `vendor`: mqtt.js (MIT), qrcode-generator (MIT), písma Limelight a Outfit (OFL).
