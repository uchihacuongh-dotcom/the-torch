// The Torch relay: server WebSocket rất nhẹ, chỉ chuyển tin giữa các người chơi cùng phòng.
// Không lưu gì xuống đĩa. Chạy: npm install && node server.js
const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 8080;
const ORIGINS = (process.env.ORIGINS || 'https://uchihacuongh-dotcom.github.io,http://localhost,http://127.0.0.1').split(',').map(s => s.trim());
const MAX_ROOM = 60, MAX_MSG = 64 * 1024, RATE = 80; // tối đa 80 tin/giây mỗi người

const rooms = new Map(); // tên phòng -> Set<ws>

const server = http.createServer((q, r) => {
  r.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  r.end('The Torch relay OK\n');
});
const wss = new WebSocketServer({
  server,
  maxPayload: MAX_MSG,
  verifyClient: ({ origin }, cb) => cb(!origin || ORIGINS.includes('*') || ORIGINS.some(o => origin === o || origin.startsWith(o + ':')))
});

const send = (ws, raw) => { if (ws.readyState === 1) ws.send(raw); };

wss.on('connection', (ws, req) => {
  const room = (new URL(req.url, 'http://x').searchParams.get('room') || 'main').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) || 'main';
  let set = rooms.get(room);
  if (!set) rooms.set(room, set = new Set());
  if (set.size >= MAX_ROOM) return ws.close(1013, 'room full');
  set.add(ws);
  ws.room = room; ws.alive = true; ws.id = null; ws.pres = null; ws.count = 0; ws.t = Date.now();

  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (data, isBinary) => {
    if (isBinary) return;
    const now = Date.now();
    if (now - ws.t > 1000) { ws.t = now; ws.count = 0; }
    if (++ws.count > RATE) return;
    const raw = data.toString();
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (m.k === 'pres') {
      if (typeof m.id !== 'string' || m.id.length > 16) return;
      const first = !ws.id;
      ws.id = m.id; ws.pres = raw;
      if (first) set.forEach(p => { if (p !== ws && p.pres) send(ws, p.pres); }); // người mới nhận danh sách người đang có mặt
    } else if (m.k !== 'emit' || typeof m.topic !== 'string' || m.topic.length > 16) return;
    set.forEach(p => { if (p !== ws) send(p, raw); });
  });
  ws.on('close', () => {
    set.delete(ws);
    if (!set.size) rooms.delete(room);
    else if (ws.id) { const bye = JSON.stringify({ k: 'bye', id: ws.id }); set.forEach(p => send(p, bye)); }
  });
  ws.on('error', () => {});
});

// ping định kỳ: giữ kết nối sống và dọn kết nối chết
setInterval(() => {
  wss.clients.forEach(ws => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); });
}, 30000);

server.listen(PORT, () => console.log('The Torch relay đang chạy ở cổng ' + PORT));
