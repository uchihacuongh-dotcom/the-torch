/* Phòng chung cho The Torch khi không chạy trên claude.ai.
   - Nếu có window.TORCH_WS (hoặc ?ws=wss://...): chơi chung qua internet bằng server relay.
   - Nếu không: chỉ các tab cùng trình duyệt thấy nhau (BroadcastChannel). */
(function () {
  if (window.claude) return;
  const qs = new URLSearchParams(location.search);
  const WS_URL = qs.get('ws') || window.TORCH_WS || '';
  const ROOM = (qs.get('room') || 'main').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) || 'main';
  const id = Math.random().toString(36).slice(2, 10);
  const peers = new Map(), handlers = {}, peerFns = [];
  let mine = null, tx = () => {}, online = false;
  const STALE = WS_URL ? 9000 : 4000;

  const list = () => [...peers.entries()].filter(([k, v]) => Date.now() - v.t < STALE).map(([k, v]) => ({ id: k, state: v.s }));
  const fire = () => { const l = list(); peerFns.forEach(f => { try { f(l); } catch (e) { console.error(e); } }); };
  const onMsg = m => {
    if (!m || typeof m !== 'object') return;
    if (m.k === 'pres' && m.id !== id) {
      const isNew = !peers.has(m.id); peers.set(m.id, { s: m.s, t: Date.now() });
      if (isNew && mine) tx({ k: 'pres', id, s: mine });
      fire();
    } else if (m.k === 'bye') { peers.delete(m.id); fire(); }
    else if (m.k === 'emit') (handlers[m.topic] || []).forEach(f => { try { f(m.data); } catch (e) { console.error(e); } });
  };

  if (WS_URL) {
    let ws = null, wait = 1000;
    const connect = () => {
      try { ws = new WebSocket(WS_URL + (WS_URL.includes('?') ? '&' : '?') + 'room=' + ROOM); } catch (e) { return setTimeout(connect, 3000); }
      ws.onopen = () => { online = true; wait = 1000; if (mine) tx({ k: 'pres', id, s: mine }); };
      ws.onmessage = e => { try { onMsg(JSON.parse(e.data)); } catch (err) {} };
      ws.onclose = () => { online = false; peers.clear(); fire(); setTimeout(connect, wait); wait = Math.min(wait * 2, 15000); };
      ws.onerror = () => { try { ws.close(); } catch (e) {} };
    };
    tx = m => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); };
    connect();
    addEventListener('beforeunload', () => tx({ k: 'bye', id }));
  } else if (window.BroadcastChannel) {
    const bc = new BroadcastChannel('torch-room-' + ROOM);
    bc.onmessage = e => onMsg(e.data);
    tx = m => bc.postMessage(m);
    addEventListener('beforeunload', () => tx({ k: 'bye', id }));
  }

  setInterval(() => { if (mine) tx({ k: 'pres', id, s: mine }); fire(); }, 1000);
  const room = {
    presence(s) { mine = s; tx({ k: 'pres', id, s }); },
    emit(t, d) { tx({ k: 'emit', topic: t, data: d }); },
    on(t, f) { (handlers[t] = handlers[t] || []).push(f); },
    onPeers(f) { peerFns.push(f); fire(); }
  };
  window.claude = { use: async n => (n === 'room' ? room : null) };
})();
