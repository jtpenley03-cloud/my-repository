// Starts the real server, connects real Socket.IO clients and plays. Run with: npm test
import { spawn } from 'node:child_process';
import { io } from 'socket.io-client';
import assert from 'node:assert/strict';
const PORT = 3977, url = `http://localhost:${PORT}`, wait = ms => new Promise(r => setTimeout(r, ms));
const srv = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise(r => srv.stdout.once('data', r));
const open = [];
const player = async () => { const s = io(url, { transports: ['websocket'], forceNew: true }); open.push(s); s.log = { snaps: 0 }; for (const e of ['room', 'begin', 'end', 'err', 'closed']) s.on(e, d => s.log[e] = d); s.on('s', d => { s.log.snaps++; s.log.s = d; }); await new Promise(r => s.on('connect', r)); return s; };
const until = async (f, ms = 5000, what = '') => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('timed out: ' + what); await wait(15); } };
const ok = m => console.log('ok  ' + m);
try {
  // private room, code, join, start, play
  const a = await player(), b = await player();
  a.emit('create', { name: 'Ana<b>', id: 'flurry', size: 1 }); await until(() => a.log.room, 2000, 'room');
  assert.equal(a.log.room.players[0].name, 'Anab'); assert.match(a.log.room.code, /^[A-Z]{4}$/);
  b.emit('join', { name: 'Ben', id: 'patch', code: 'zzzz' }); await until(() => b.log.err, 2000, 'bad code'); ok('a wrong code is refused');
  b.emit('join', { name: 'Ben', id: 'patch', code: a.log.room.code.toLowerCase() }); await until(() => b.log.room, 2000, 'join');
  assert.equal(b.log.room.players.length, 2); assert.notEqual(b.log.room.players[0].team, b.log.room.players[1].team); ok('a friend joins by code on the other team');
  const c = await player(); c.emit('join', { name: 'Cy', id: 'bonk', code: a.log.room.code }); await until(() => c.log.err, 2000, 'full'); ok('a full room refuses a third person');
  b.emit('start'); await wait(150); assert.ok(!b.log.begin); ok('only the host can start'); a.emit('start'); await until(() => a.log.begin && b.log.begin, 2000, 'begin'); ok('both people get the same match');
  await until(() => a.log.s?.ph === 'play', 6000, 'tip');
  const A = a.log.begin.you, B = b.log.begin.you; assert.notEqual(A, B);
  const x0 = a.log.s.p[A][0]; b.log.snaps = 0; a.emit('k', 'l', 1); await wait(1000);
  assert.ok(a.log.s.p[A][0] < x0 - 1, 'moves'); assert.ok(Math.abs(a.log.s.p[A][0] - b.log.s.p[A][0]) < 1.5); ok(`moving works and both see it (${b.log.snaps} snapshots a second)`);
  a.emit('k', 'l', 0); a.emit('k', 'nonsense', 1); a.emit('k', '__proto__', 1); a.emit('create', { id: '__proto__' }); a.emit('join'); a.emit('quick', null); await wait(200); assert.ok(b.connected); ok('bad input is ignored');
  let y = 0; for (let i = 0; i < 12 && y < .3; i++) { b.emit('k', 'jump', 1); await wait(140); y = Math.max(y, b.log.s.p[B][1]); b.emit('k', 'jump', 0); await wait(140); } assert.ok(y > .3); ok('jumping works');
  a.disconnect(); await wait(300); const n = b.log.snaps; await wait(400); assert.ok(b.log.snaps > n); assert.equal(b.log.room.players.length, 1); ok('when someone drops, the computer takes over and play goes on');
  b.emit('leave');
  // quick match fills and starts by itself, four people in 2 v 2
  const q = await Promise.all([0, 1, 2, 3].map(player)); q.forEach((s, i) => s.emit('quick', { name: 'P' + i, id: ['tank', 'boo', 'regal', 'nugget'][i], size: 2 }));
  await until(() => q.every(s => s.log.begin), 8000, 'quick'); assert.equal(new Set(q.map(s => s.log.begin.you)).size, 4); ok('quick match puts four strangers in one 2 v 2 game');
  // a whole match to the end
  const z = await player(); z.emit('create', { name: 'Zed', id: 'ember', size: 1 }); await until(() => z.log.room); z.emit('start'); await until(() => z.log.begin);
  process.stdout.write('    playing a full match, about 3 minutes\n'); await until(() => z.log.end, 420000, 'end'); assert.ok(z.log.end.sc[0] !== z.log.end.sc[1]); assert.ok(z.log.room); ok('a full match ends with a winner and the room stays open: ' + z.log.end.sc.join(' to '));
  const h = await (await fetch(url + '/health')).json(); console.log('    server:', JSON.stringify(h)); console.log('All online tests passed');
} catch (e) { console.error('FAILED', e); process.exitCode = 1; } finally { open.forEach(s => s.disconnect()); srv.kill(); }
