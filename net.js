// Spojení telefonů: veřejné MQTT servery, bez registrace. Připojujeme se na všechny naráz, stačí, aby jel jeden.
// Nic se na nich neukládá (retain: false), chodí tudy jen přezdívky, postavy, odpovědi a body.
const Net = (() => {
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('broker');
  const URLS = window.name.startsWith('hra-') && parent !== self ? [] : local ? local.split(',') : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const cs = [];
  return {
    join(room, sub, onMsg, onLink, onHost) {
      const base = `silvestr-kviz-2026/${room}/`;
      for (const u of URLS) {
        const c = mqtt.connect(u, { clientId: 'sk' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 20, clean: true });
        c.on('connect', () => { c.subscribe(onHost ? [base + sub, base + 's'] : base + sub, { qos: 0 }); onLink(); });
        c.on('close', onLink); c.on('error', () => {});
        c.on('message', (t, m) => { let d; try { d = JSON.parse(m.toString()); } catch { return; } if (d && typeof d === 'object') (onHost && t === base + 's' ? onHost : onMsg)(d); });
        cs.push(c);
      }
      // hráč na stejném zařízení (okno uvnitř obrazovky moderátora) jede napřímo, i bez internetu
      const kid = () => document.querySelector('iframe')?.contentWindow;
      addEventListener('message', e => { if ((sub === 'p' ? e.source && e.source === kid() : e.source === parent && parent !== self) && e.data?.sk) onMsg(e.data.sk); });
      this.send = (to, d) => {
        if (to === 's') kid()?.postMessage({ sk: d }, '*'); else if (parent !== self) parent.postMessage({ sk: d }, '*');
         const s = JSON.stringify(d); for (const c of cs) if (c.connected) c.publish(base + to, s, { qos: 0, retain: false }); };
    },
    send() {},
    get up() { return cs.filter(c => c.connected).length; },
  };
})();
