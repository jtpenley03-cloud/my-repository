// Mascotball server: Express serves the game, Socket.IO runs the rooms, and this process referees every match.
import express from 'express';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { Server } from 'socket.io';
import { createMatch, step, pack, press, mvp, TICK } from './src/logic.js';
import { BY, ROSTER } from './src/roster.js';

const PORT = process.env.PORT || 3000, LEVEL = 3, SEND_EVERY = 2;      // 60 steps and 30 snapshots a second
const app = express(), http = createServer(app), io = new Server(http, { maxHttpBufferSize: 4096 });
app.disable('x-powered-by');
app.get('/health', (q, r) => r.json({ ok: true, rooms: rooms.size, players: io.engine.clientsCount }));
app.use(express.static(fileURLToPath(new URL('./public', import.meta.url))));

const rooms = new Map();
const KEYS = new Set(['l', 'r', 'jump', 'act', 'pass', 'power']);
const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => letters[Math.random() * letters.length | 0]).join(''); while (rooms.has(c)); return c; };
const clean = d => {
  const o = d && typeof d === 'object' ? d : {};
  return { name: String(o.name ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 14) || 'Player', id: typeof o.id === 'string' && Object.hasOwn(BY, o.id) ? o.id : 'nugget', size: [1, 2, 3].includes(o.size) ? o.size : 1 };
};
const count = (r, t) => r.players.filter(p => p.team === t).length;

function tell(r) {
  for (const p of r.players) p.sock.emit('room', {
    code: r.code, pub: r.pub, size: r.size, host: r.players[0] === p, starts: r.startAt ? Math.max(0, Math.ceil((r.startAt - Date.now()) / 1000)) : null,
    players: r.players.map(q => ({ name: q.name, id: q.id, team: q.team, you: q === p }))
  });
}
// A public game starts 10 seconds after a second person arrives, or 3 seconds after it fills.
function schedule(r) {
  clearTimeout(r.timer); r.startAt = null;
  if (r.match) return;
  const full = r.players.length === r.size * 2;
  if ((r.pub && r.players.length > 1) || full) { const ms = full ? 3000 : 10000; r.startAt = Date.now() + ms; r.timer = setTimeout(() => start(r), ms); }
}
function join(sock, r, me) {
  leave(sock);
  const p = { sock, ...me, team: count(r, 0) <= count(r, 1) ? 0 : 1, inp: {} };
  r.players.push(p); sock.data.room = r; sock.data.p = p; schedule(r); tell(r);
}
function leave(sock) {
  const r = sock.data.room, p = sock.data.p; if (!r) return;
  sock.data.room = sock.data.p = null;
  r.players = r.players.filter(q => q !== p);
  if (p.body) { p.body.hum = null; p.body.ch = 0; p.body.ai = {}; p.body = null; }   // a computer player takes over
  if (!r.players.length) { clearTimeout(r.timer); rooms.delete(r.code); return; }
  schedule(r); tell(r);
}
function start(r) {
  clearTimeout(r.timer); r.startAt = null;
  if (r.match || !r.players.length) return;
  const used = new Set(r.players.map(p => p.id)), seats = [0, 1].map(t => r.players.filter(p => p.team === t));
  const teams = seats.map(list => Array.from({ length: r.size }, (_, i) => {
    const p = list[i]; if (p) { p.inp = {}; return { id: p.id, name: p.name, lvl: LEVEL, hum: p.inp }; }
    const free = ROSTER.filter(m => !used.has(m.id)), m = free[Math.random() * free.length | 0]; used.add(m.id);
    return { id: m.id, name: m.name + ' (CPU)', lvl: LEVEL };
  }));
  r.match = createMatch({ teams, foe: 'pro', len: r.len });
  const sent = teams.map(t => t.map(({ hum, ...d }) => d));
  seats.forEach((list, t) => list.forEach((p, i) => { p.body = r.match.teams[t][i]; p.sock.emit('begin', { teams: sent, len: r.len, you: r.match.pl.indexOf(p.body) }); }));
  r.n = 0;
}
function finish(r) {
  const m = r.match, b = mvp(m);
  r.match = null;
  for (const p of r.players) { p.body = null; p.sock.emit('end', { sc: m.score, mvp: { id: b.m.id, name: b.name, pts: b.pts, blk: b.blk, ste: b.ste } }); }
  // The room stays open for a rematch. The host, or a full room's countdown, starts the next one.
  r.pub = false; clearTimeout(r.timer); r.startAt = null; tell(r);
}

io.on('connection', sock => {
  let budget = 80; const refill = setInterval(() => budget = 80, 1000);
  const on = (ev, f) => sock.on(ev, (...a) => { if (--budget < 0) return; try { f(...a); } catch (e) { console.error(ev, e.message); } });
  const idle = () => !sock.data.room?.match;
  on('quick', d => { if (!idle()) return; const me = clean(d); leave(sock);
    let r = [...rooms.values()].find(q => q.pub && !q.match && q.size === me.size && q.players.length < q.size * 2);
    if (!r) { r = { code: newCode(), pub: true, size: me.size, len: 2, players: [], match: null }; rooms.set(r.code, r); } join(sock, r, me); });
  on('create', d => { if (!idle()) return; const me = clean(d); leave(sock); const r = { code: newCode(), pub: false, size: me.size, len: 2, players: [], match: null }; rooms.set(r.code, r); join(sock, r, me); });
  on('join', d => { if (!idle()) return; const r = rooms.get(String(d?.code ?? '').trim().toUpperCase());
    if (!r) return sock.emit('err', 'No room has that code. Check it and try again.');
    if (r === sock.data.room) return;
    if (r.match) return sock.emit('err', 'That room is in the middle of a match. Try again when it ends.');
    if (r.players.length >= r.size * 2) return sock.emit('err', 'That room is full.');
    join(sock, r, clean(d)); });
  on('side', () => { const r = sock.data.room, p = sock.data.p; if (!r || r.match) return; if (count(r, 1 - p.team) >= r.size) return sock.emit('err', 'The other side is full.'); p.team = 1 - p.team; tell(r); });
  on('pick', id => { const r = sock.data.room, p = sock.data.p; if (r && !r.match && typeof id === 'string' && Object.hasOwn(BY, id)) { p.id = id; tell(r); } });
  on('start', () => { const r = sock.data.room; if (r && r.players[0] === sock.data.p) start(r); });
  on('leave', () => leave(sock));
  on('k', (a, down, hold) => { const p = sock.data.p; if (!p?.body || !KEYS.has(a)) return; if (a === 'act' && !down && Number.isFinite(hold)) p.inp.hold = hold; press(p.inp, a, !!down); });
  sock.on('disconnect', () => { clearInterval(refill); leave(sock); });
});

let last = performance.now(), acc = 0;
setInterval(() => {
  const now = performance.now(); acc = Math.min(.25, acc + (now - last) / 1000); last = now;
  while (acc >= TICK) { acc -= TICK;
    for (const r of rooms.values()) if (r.match) { step(r.match, TICK);
      const over = r.match.ph === 'over';
      if (++r.n % SEND_EVERY === 0 || over) { const s = pack(r.match); for (const p of r.players) if (p.body) p.sock.emit('s', s); }
      if (over) finish(r); } }
}, 1000 / 60);

http.listen(PORT, () => console.log(`Mascotball is running at http://localhost:${PORT}`));
