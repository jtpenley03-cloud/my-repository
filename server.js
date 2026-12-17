// server.flat.js
import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { Server } from "socket.io";

// src/roster.js
var ROSTER = [
  { id: "nugget", name: "Nugget", kind: "Chick", rar: "common", st: [7, 8, 5, 3], cd: 9, pow: "Big flap", txt: "Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds." },
  { id: "slick", name: "Slick", kind: "Penguin", rar: "common", st: [8, 5, 6, 4], cd: 8, pow: "Belly slide", txt: "Dives across the court, takes out anyone in the way and comes up with the ball." },
  { id: "bonk", name: "Bonk", kind: "Ram", rar: "common", st: [6, 5, 4, 9], cd: 8, pow: "Headbutt", txt: "Charges horns first, flattening opponents and knocking the ball loose." },
  { id: "ribbit", name: "Ribbit", kind: "Frog", rar: "common", st: [5, 9, 6, 3], cd: 9, pow: "Tongue snatch", txt: "Whips out the costume tongue and pulls the ball in from up to half a court away." },
  { id: "boulder", name: "Boulder", kind: "Golem", rar: "rare", st: [3, 4, 5, 10], cd: 12, pow: "Quake slam", txt: "Leaps up and stomps the court. Every grounded opponent nearby falls over." },
  { id: "inky", name: "Inky", kind: "Octopus", rar: "rare", st: [6, 6, 7, 5], cd: 11, pow: "Ink smoke", txt: "Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim." },
  { id: "prickle", name: "Prickle", kind: "Cactus", rar: "rare", st: [4, 5, 9, 6], cd: 11, pow: "Spike armour", txt: "Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball." },
  { id: "gizmo", name: "Gizmo", kind: "Robot", rar: "rare", st: [6, 4, 8, 6], cd: 12, pow: "Ball magnet", txt: "Rips the ball from anyone close, then pulls loose balls in for 3 seconds." },
  { id: "brrutus", name: "Brrutus", kind: "Yeti", rar: "epic", st: [5, 6, 7, 9], cd: 12, pow: "Deep freeze", txt: "Locks the closest opponent in a block of ice for over 2 seconds." },
  { id: "boo", name: "Boo", kind: "Ghost", rar: "epic", st: [8, 7, 7, 3], cd: 10, pow: "Vanish", txt: "With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it." },
  { id: "tank", name: "Tank", kind: "Turtle", rar: "epic", st: [4, 4, 8, 9], cd: 13, pow: "Shell wall", txt: "Plants a giant shell for 5 seconds. Opponents and their shots bounce off it." },
  { id: "ember", name: "Ember", kind: "Dragon", rar: "legend", st: [7, 8, 9, 7], cd: 12, pow: "Fireball", txt: "Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra." },
  { id: "orbit", name: "Orbit", kind: "Alien", rar: "legend", st: [6, 8, 10, 5], cd: 14, pow: "Black hole", txt: "Opens a black hole that drags opponents in and flings the ball back to Orbit." },
  { id: "regal", name: "King Regal", kind: "Lion", rar: "legend", st: [7, 9, 7, 9], cd: 13, pow: "Royal slam", txt: "Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near." },
  { id: "patch", name: "Patch", kind: "Scarecrow", rar: "legend", st: [8, 7, 8, 6], cd: 13, pow: "Leaf dash", txt: "Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession." },
  { id: "flurry", name: "Flurry", kind: "Snowman", rar: "legend", st: [5, 6, 9, 8], cd: 12, pow: "Snow hook", txt: "Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside." }
];
var BY = Object.fromEntries(ROSTER.map((m) => [m.id, m]));

// src/logic.js
var HX = 15.5;
var RY = 3.85;
var RR = 0.44;
var BR = 0.2;
var BRD = HX + 0.72;
var WX = 18.5;
var CX = 17.6;
var GR = 20;
var ARC = 8.4;
var TICK = 1 / 60;
var DIFF = {
  rookie: { n: "Rookie", spread: 0.2, spd: 0.82, react: 0.35, steal: 0.35, pw: 0.25, lvl: 1, win: 100 },
  pro: { n: "Pro", spread: 0.11, spd: 0.93, react: 0.6, steal: 0.7, pw: 0.6, lvl: 2, win: 160 },
  star: { n: "All-star", spread: 0.055, spd: 1, react: 0.85, steal: 1.1, pw: 1.2, lvl: 4, win: 240 }
};
var FX = ["flutter", "slide", "ram", "tongue", "quake", "spikes", "magnet", "ice", "fire", "leaf", "hook"];
var R = Math.random;
var PI = Math.PI;
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var lerp = (a, b, t) => a + (b - a) * t;
var sgn = (v) => v < 0 ? -1 : 1;
var pick = (a) => a[R() * a.length | 0];
var rnd = () => (R() + R() + R() - 1.5) / 1.5;
var S = null;
var hoopOf = (t) => t ? -HX : HX;
var dirOf = (t) => t ? -1 : 1;
var stat = (p, i) => p.m.st[i] + (p.lvl - 1) * 0.5;
var ev = (...a) => S.ev.push(a);
var opp = (p) => S.teams[1 - p.team];
var near = (p, l) => l.reduce((a, q) => !a || Math.abs(q.x - p.x) < Math.abs(a.x - p.x) ? q : a, null);
var hit = (p, r) => opp(p).filter((q) => Math.abs(q.x - p.x) < r);
function newPlayer(id, team, i, lvl = 1) {
  return { m: BY[id], team, i, lvl, x: 0, y: 0, z: [0, -1.5, 1.5][i] + (team ? -0.3 : 0.3), vx: 0, vy: 0, face: dirOf(team), gnd: true, stun: 0, cd: BY[id].cd * 0.4, fx: {}, ch: 0, chT: 0, dunk: null, stl: 0, safe: 0, sw: 0, ai: {}, pts: 0, blk: 0, ste: 0, tx: 0, ty: 0, hum: null, name: "" };
}
function createMatch(o) {
  const mk = (l, t) => l.map((d, i) => Object.assign(newPlayer(d.id, t, i, d.lvl), { hum: d.hum || null, name: d.name || "" }));
  const pl = [...mk(o.teams[0], 0), ...mk(o.teams[1], 1)];
  S = {
    pl,
    teams: [pl.filter((p) => !p.team), pl.filter((p) => p.team)],
    score: [0, 0],
    time: o.len * 60,
    ph: "ready",
    pt: 1.4,
    ot: false,
    D: DIFF[o.foe] || DIFF.pro,
    o,
    inp: o.ctl || [null, null],
    ctl: [o.ctl && o.ctl[0] ? 0 : -1, o.ctl && o.ctl[1] ? 0 : -1],
    ent: [],
    eid: 1,
    ev: [],
    b: { x: 0, y: 3, z: 0, vx: 0, vy: 0, own: null, last: null, shot: null, no: null, noT: 0, to: null, fire: false, idle: 0 }
  };
  tip();
  ev("call", "Tip-off");
  return S;
}
function place(team) {
  S.teams.forEach((T, t) => T.forEach((p, i) => {
    const d = dirOf(t);
    p.x = team < 0 ? -d * (1.5 + i * 3) : t === team ? -d * (9 - i * 4) : -d * (1.6 + i * 3.8);
    p.y = p.vx = p.vy = 0;
    p.gnd = true;
    p.face = d;
    p.stun = p.ch = 0;
    p.dunk = null;
    p.ai = {};
    p.fx = {};
  }));
}
function tip() {
  place(-1);
  Object.assign(S.b, { x: 0, y: 1.6, vx: 0, vy: 0, own: null, shot: null, to: null, fire: false, no: null, idle: 0 });
  S.ph = "ready";
  S.pt = 1.2;
  S.tipping = true;
}
function give(p) {
  const b = S.b;
  b.own = p;
  b.shot = b.to = null;
  b.fire = b.snow = false;
  b.last = p.team;
  p.safe = 0.55;
  p.ch = 0;
  p.ai.plan = null;
  b.idle = 0;
  if (S.ctl[p.team] >= 0) S.ctl[p.team] = p.i;
}
function checkBall(t) {
  place(t);
  give(S.teams[t][0]);
  S.ph = "ready";
  S.pt = 0.6;
  S.tipping = false;
}
function loose(vx, vy, no) {
  const b = S.b;
  if (b.own) {
    b.own.ch = 0;
    b.own.dunk = null;
  }
  b.no = no || b.own;
  b.noT = 0.45;
  b.own = b.shot = b.to = null;
  b.vx = vx;
  b.vy = vy;
  b.idle = 0;
}
function stun(p, t, kx = 0, ky = 0) {
  if (p.dunk && p.dunk.mega) return;
  if (S.b.own === p) loose(-p.face * 2 + kx * 0.3, 5);
  p.stun = Math.max(p.stun, t);
  p.ch = 0;
  p.dunk = null;
  p.vx += kx;
  if (ky) {
    p.vy = ky;
    p.gnd = false;
  }
  p.stun0 = p.stun;
}
function zone(p) {
  const d = Math.abs(hoopOf(p.team) - p.x), q = near(p, opp(p));
  let w = 0.055 + stat(p, 2) * 0.0115 - d * 32e-4;
  if (q && Math.abs(q.x - p.x) < 1.5 && !q.stun && q.y + 2 > p.y) w -= 0.03;
  if (p.ink) w *= 0.35;
  if (p.fx.fire > 0) w = 1;
  return clamp(w, 0.022, 1);
}
var meter = (p) => {
  const t = p.chT / 0.72 % 2;
  return t > 1 ? 2 - t : t;
};
function shoot(p) {
  const b = S.b, h = hoopOf(p.team), d = Math.abs(h - p.x), m = meter(p), w = zone(p), e = Math.max(0, Math.abs(m - 0.78) - w), fire = p.fx.fire > 0, perfect = e === 0;
  let err = fire ? 0 : e * 3.1 * (m < 0.78 ? -1 : 1);
  if (d > 16) err += rnd() * (d - 15) * 0.2;
  p.ch = 0;
  b.own = null;
  b.x = p.x + p.face * 0.2;
  b.y = p.y + 3.05;
  const tx = h + err * dirOf(p.team), ap = Math.max(RY, b.y) + 1 + d * 0.15, up = Math.sqrt(2 * GR * (ap - b.y)), T = up / GR + Math.sqrt(2 * (ap - RY) / GR);
  b.vy = up;
  b.vx = (tx - b.x) / T;
  b.no = p;
  b.noT = 0.5;
  b.last = p.team;
  b.fire = fire;
  b.shot = { by: p, team: p.team, pts: (d > ARC ? 3 : 2) + (fire ? 1 : 0), live: true, fire, perfect, t: 0 };
  p.fx.fire = 0;
  p.sw = 0.45;
  p.face = dirOf(p.team);
  ev("shot", perfect ? 1 : 0);
}
function startDunk(p, mega) {
  p.ch = 0;
  p.dunk = { t: 0, d: mega ? 1 : 0.55, x0: p.x, y0: p.y, tx: hoopOf(p.team) - dirOf(p.team) * 0.62, pts: mega ? 3 : 2, mega, tried: /* @__PURE__ */ new Set() };
  p.face = dirOf(p.team);
  p.gnd = false;
  ev("jump");
}
function act(p) {
  const b = S.b;
  if (p.stun || p.dunk) return;
  if (b.own === p) {
    if (Math.abs(hoopOf(p.team) - p.x) < 2.5 && p.y < 1.8) startDunk(p);
    else if (!p.ch) {
      p.ch = 1;
      p.chT = 0;
    }
    return;
  }
  if (p.stl > 0) return;
  p.stl = 0.65;
  p.sw = 0.3;
  const q = b.own;
  if (q && q.team !== p.team && Math.abs(q.x - p.x) < 1.6 && Math.abs(q.y - p.y) < 1.4 && !q.dunk) {
    p.face = sgn(q.x - p.x);
    if (q.fx.spikes > 0) return stun(p, 0.9, -p.face * 5, 3);
    if (q.safe > 0) return;
    if (R() < clamp(0.42 + (stat(p, 3) - stat(q, 3)) * 0.035, 0.15, 0.75)) {
      give(p);
      p.ste++;
      ev("call", "Steal");
      ev("steal");
    }
  }
}
function pass(p) {
  const b = S.b, T = S.teams[p.team];
  if (p.stun) return;
  if (b.own === p) {
    const c = T.filter((q2) => q2 !== p);
    if (!c.length || p.dunk) return;
    const f = c.filter((q2) => sgn(q2.x - p.x) === p.face), q = near(p, f.length ? f : c), d = Math.abs(q.x - p.x), t = 0.2 + d / 20;
    b.x = p.x;
    b.y = p.y + 1.8;
    b.own = null;
    b.vx = (q.x + q.vx * t * 0.7 - p.x) / t;
    b.vy = (q.y + 1.7 - b.y) / t + GR * t / 2;
    b.no = p;
    b.noT = 0.4;
    b.to = q;
    b.last = p.team;
    b.shot = null;
    b.idle = 0;
    p.ch = 0;
    p.sw = 0.2;
    ev("pass");
  } else if (S.ctl[p.team] >= 0 && T.length > 1) {
    const c = T.filter((q) => q !== p).sort((a, q) => Math.abs(a.x - b.x) - Math.abs(q.x - b.x));
    S.ctl[p.team] = c[0].i;
  }
}
function jump(p) {
  if (p.stun || p.dunk) return;
  if (p.gnd || p.fx.flutter > 0) {
    p.vy = p.gnd ? 6.5 + stat(p, 1) * 0.18 : 5.4;
    p.gnd = false;
    ev("jump");
  }
}
function ent(p, k, x, l) {
  S.ent.push({ id: S.eid++, k, p, team: p.team, x, l, t: 0 });
}
var foeBall = (p, dx, dy) => {
  const q = S.b.own;
  return q && q.team !== p.team && Math.abs(q.x - p.x) < dx && Math.abs(q.y - p.y) < dy;
};
var faceBall = (p) => {
  p.face = sgn(S.b.x - p.x);
  return true;
};
var pressed = (p) => S.b.own === p && Math.abs(near(p, opp(p)).x - p.x) < 2;
var HOOK = { inside: [1, 0.7], outside: [0.8, 0.6] };
var defended = (p, foes) => foes.some((q) => !q.stun && Math.abs(q.x - p.x) < 1.6 && q.y + 2 > p.y);
function snowHook(p) {
  const b = S.b, h = hoopOf(p.team), dir = dirOf(p.team), d = Math.abs(h - p.x), out = d > ARC, made = R() < HOOK[out ? "outside" : "inside"][defended(p, opp(p)) ? 1 : 0];
  p.ch = 0;
  p.face = dir;
  p.fx.hook = 0.6;
  if (p.gnd) {
    p.vy = 5;
    p.gnd = false;
  }
  b.own = null;
  b.x = p.x;
  b.y = p.y + 3.15;
  const tx = h + (made ? 0 : (R() < 0.5 ? -1 : 1) * (RR + 0.06)), ap = Math.max(RY, b.y) + 1.3 + d * 0.15, up = Math.sqrt(2 * GR * (ap - b.y)), T = up / GR + Math.sqrt(2 * (ap - RY - (made ? 0 : 0.2)) / GR);
  b.vy = up;
  b.vx = (tx - b.x) / T;
  b.no = p;
  b.noT = 0.5;
  b.last = p.team;
  b.fire = false;
  b.snow = true;
  b.idle = 0;
  b.to = null;
  b.shot = { by: p, team: p.team, pts: out ? 3 : 2, live: true, fire: false, hook: made ? "in" : "out", perfect: made, t: 0 };
  ev("shot", 0);
}
var locked = (b) => b.shot && (b.shot.fire || b.shot.hook && b.shot.live);
var PW = {
  patch: { u(p) {
    p.fx.leaf = 25;
    p.had = S.b.own?.team === p.team;
    p.vx = p.face * 13;
  }, ai: (p) => S.b.own === p || S.b.own?.team === p.team },
  flurry: { needsBall: true, u: snowHook, ai: (p) => S.b.own === p && Math.abs(hoopOf(p.team) - p.x) < (defended(p, opp(p)) ? ARC : 11) },
  nugget: { u(p) {
    p.fx.flutter = 4;
    p.vy = 8;
    p.gnd = false;
  }, ai: (p) => pressed(p) || !S.b.own && S.b.y > 2.8 && Math.abs(S.b.x - p.x) < 3 },
  slick: { u(p) {
    p.fx.slide = 0.6;
    p.hit = /* @__PURE__ */ new Set();
  }, ai: (p) => foeBall(p, 4.5, 1) && faceBall(p) },
  bonk: { u(p) {
    p.fx.ram = 0.5;
    p.hit = /* @__PURE__ */ new Set();
  }, ai: (p) => foeBall(p, 4, 1) && faceBall(p) },
  ribbit: { u(p) {
    const b = S.b, q = b.own;
    p.face = sgn(b.x - p.x);
    const ok = q !== p && Math.abs(b.x - p.x) < 15 && !(q && q.team === p.team) && !(q && q.dunk && q.dunk.mega) && !locked(b);
    p.fx.tongue = 0.36;
    p.tx = ok ? b.x : p.x + p.face * 5;
    p.ty = ok ? b.y : p.y + 2.2;
    if (ok) {
      if (q) {
        q.ch = 0;
        q.dunk = null;
      }
      give(p);
      ev("call", "Snatched");
    }
  }, ai: (p) => foeBall(p, 13, 5) || !S.b.own && !S.b.shot && Math.abs(S.b.x - p.x) < 13 },
  boulder: { u(p) {
    p.vy = 8.5;
    p.gnd = false;
    p.fx.quake = 3;
  }, ai: (p) => foeBall(p, 5.5, 0.5) },
  inky: { u(p) {
    ent(p, "ink", p.x + (S.b.own === p ? 0 : p.face * 1.5), 5);
  }, ai: (p) => foeBall(p, 4, 3) },
  prickle: { u(p) {
    p.fx.spikes = 4;
  }, ai: (p) => pressed(p) || foeBall(p, 2, 1) },
  gizmo: { u(p) {
    p.fx.magnet = 3;
    const q = S.b.own;
    if (q && q.team !== p.team && Math.abs(q.x - p.x) < 4.5 && !(q.dunk && q.dunk.mega)) {
      loose((p.x - q.x) * 2, 5, q);
      ev("call", "Yoink");
    }
  }, ai: (p) => foeBall(p, 4, 3) || !S.b.own && !S.b.shot },
  brrutus: { u(p) {
    const q = S.b.own && S.b.own.team !== p.team ? S.b.own : near(p, opp(p));
    if (Math.abs(q.x - p.x) > 18) return;
    stun(q, 2.3);
    q.fx.ice = q.stun;
    ev("frost", q.x, q.y, q.z);
    ev("call", "Frozen");
  }, ai: (p) => foeBall(p, 10, 9) || S.b.own === p },
  boo: { u(p) {
    const b = S.b, q = b.own;
    ev("puff", p.x, p.y, p.z);
    if (q === p) {
      const h = hoopOf(p.team), d = dirOf(p.team);
      p.x = d > 0 ? Math.min(p.x + 10, h - 2) : Math.max(p.x - 10, h + 2);
    } else if (q && q.team === p.team) p.x = hoopOf(p.team) - dirOf(p.team) * 3;
    else {
      p.x = clamp(b.x + (q ? q.face * 0.9 : 0), -CX, CX);
      p.y = q ? q.y : clamp(b.y - 1.6, 0, 2);
      p.gnd = false;
      p.vy = 0;
      if (!(q && q.dunk && q.dunk.mega) && !locked(b)) {
        if (q) {
          q.ch = 0;
          q.dunk = null;
        }
        give(p);
        ev("call", "Boo");
      }
    }
    ev("puff", p.x, p.y, p.z);
  }, ai: (p) => foeBall(p, 30, 2) || S.b.own === p && Math.abs(hoopOf(p.team) - p.x) > 5 },
  tank: { u(p) {
    ent(p, "wall", clamp(p.x + p.face * 1.5, 1 - HX, HX - 1), 5);
  }, ai: (p) => foeBall(p, 4, 2) && faceBall(p) },
  ember: { u(p) {
    p.fx.fire = 7;
  }, ai: (p) => S.b.own === p },
  orbit: { u(p) {
    const q = S.b.own && S.b.own.team !== p.team ? S.b.own : near(p, opp(p));
    ent(p, "hole", clamp(q.x + (p.x > q.x ? 1.6 : -1.6), -HX, HX), 2.8);
  }, ai: (p) => foeBall(p, 30, 9) },
  regal: { u(p) {
    if (S.b.own === p) startDunk(p, true);
    else {
      hit(p, 5.5).forEach((q) => stun(q, 1.4, sgn(q.x - p.x) * 9, 4));
      ev("ring", p.x, p.z);
      ev("call", "Roar");
    }
  }, ai: (p) => S.b.own === p || foeBall(p, 4, 2) }
};
function power(p) {
  if (p.cd > 0 || p.stun || p.dunk || S.ph !== "play" || p.fx.leaf > 0 || PW[p.m.id].needsBall && S.b.own !== p) return;
  p.cd = p.m.cd;
  PW[p.m.id].u(p);
  ev("power", p.x, p.z);
}
function scored(t, pts, by, kind, perfect) {
  if (S.ph !== "play") return;
  S.score[t] += pts;
  if (by && by.team === t) by.pts += pts;
  S.ph = "dead";
  S.pt = 1.8;
  S.win = t;
  for (const p of S.pl) p.fx.leaf = 0;
  ev("score", t, kind || "");
  ev("call", kind === "mega" ? "Royal slam" : kind === "dunk" ? "Slam dunk" : kind === "fire" ? "Fireball, +" + pts : kind === "hook" ? "Snow hook, " + pts + " points" : perfect ? pts > 2 ? "Swish, 3 points" : "Swish" : pts > 2 ? "3 points" : "Bucket");
  if (S.ot) S.over = true;
}
function think(p, dt) {
  const b = S.b, I = { mx: 0 }, h = hoopOf(p.team), d = dirOf(p.team), q = b.own, T = S.teams[p.team], D = p.team && S.o.foe !== "friend" || S.o.auto ? S.D : DIFF.pro, foe = near(p, opp(p)), gap = Math.abs(foe.x - p.x), A = p.ai;
  if (p.stun || p.dunk) return I;
  const go = (x, tol = 0.25) => {
    const e = x - p.x;
    if (Math.abs(e) > tol) I.mx = sgn(e);
  }, per = (r) => R() < r * dt;
  if (p.cd <= 0 && per(D.pw * 1.6) && PW[p.m.id].ai(p)) I.power = 1;
  if (q === p) {
    const dist = Math.abs(h - p.x);
    A.held = (A.held || 0) + dt;
    if (p.ch) {
      if (p.chT >= A.hold) I.release = 1;
      return I;
    }
    if (!A.plan) {
      const s = stat(p, 2);
      A.plan = h - d * (R() < (s > 7 ? 0.35 : 0.6) ? 1.7 : pick([3.6, 5.8, 9.1, 9.8]));
      A.held = 0;
    }
    const open = !(gap < 1.8 && sgn(foe.x - p.x) === d);
    if (Math.abs(A.plan - p.x) < 0.5 || dist < 10.5 && A.held > 4.5 || open && dist < 9.4 && per(0.5) || p.fx.fire > 0 && dist < 12) {
      I.act = 1;
      A.hold = clamp(0.78 + rnd() * D.spread * 1.6, 0.2, 1.2) * 0.72;
      if (gap < 2 && p.gnd && R() < 0.6) I.jump = 1;
    } else {
      go(A.plan);
      if (!open) {
        if (per(1.7)) I.jump = 1;
        if (T.length > 1 && per(1.4)) I.pass = 1;
      }
    }
    return I;
  }
  if (!q) {
    const tf = (b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 2 * GR * Math.max(0, b.y - 0.8)))) / GR;
    let lx = clamp(b.x + b.vx * Math.min(tf, 1.2), -CX, CX);
    if (b.shot && b.shot.live) lx = hoopOf(b.shot.team) - dirOf(b.shot.team) * 1.4;
    const c = near({ x: lx }, T.filter((z) => !z.stun));
    if (c === p || b.to === p) {
      go(lx, 0.2);
      if (p.gnd && b.y > 2.7 && b.y < 4.5 && Math.abs(b.x - p.x) < 1 && b.vy < 2 && per(7 * D.react + 2)) I.jump = 1;
    } else go(lx - d * (2.5 + p.i * 1.5) * (p.i % 2 ? 1 : -1), 0.8);
    return I;
  }
  if (q.team === p.team) {
    const o = T.filter((z) => z !== q).indexOf(p);
    go(clamp(q.x + d * (o ? -4.5 : 5.5) + Math.sin(S.time * 0.9 + p.i * 2) * 1.6, -HX, HX), 0.7);
    return I;
  }
  const E = opp(p), free = T.filter((z) => !z.stun), man = T.length === 1 || near(q, free) === p ? q : E.filter((z) => z !== q)[T.filter((z) => z !== near(q, T)).indexOf(p) % Math.max(1, E.length - 1)] || q, own = -h;
  go(man.x + sgn(own - man.x) * (man === q ? 1.1 : 1.8), 0.22);
  const dx = Math.abs(q.x - p.x);
  if (man === q) {
    if ((q.ch || q.dunk) && dx < 2.4 && p.gnd && per(q.dunk ? 8 * D.react : 4.2 * D.react)) I.jump = 1;
    if (dx < 1.5 && !q.ch && per(D.steal * 1.7)) I.act = 1;
    if (q.y > 0.8 && dx < 2 && p.gnd && per(3 * D.react)) I.jump = 1;
  }
  return I;
}
var press = (k, a, on) => {
  if (on && !k[a]) k["e" + a] = 1;
  k[a] = on;
};
function human(k, p) {
  const I = { mx: (k.r ? 1 : 0) - (k.l ? 1 : 0) };
  for (const a of ["jump", "act", "pass", "power"]) if (k["e" + a]) {
    I[a] = 1;
    k["e" + a] = 0;
  }
  if (p.ch && !k.act) {
    I.release = 1;
    if (k.hold != null) {
      if (Math.abs(k.hold - p.chT) < 0.3) p.chT = k.hold;
      k.hold = null;
    }
  }
  return I;
}
var inputOf = (p) => p.hum || (S.ctl[p.team] === p.i ? S.inp[p.team] : null);
function step(state, dt = TICK) {
  S = state;
  const b = S.b;
  if (S.ph === "over") return;
  if (S.ph === "ready") {
    S.pt -= dt;
    if (S.pt <= 0) {
      S.ph = "play";
      if (S.tipping) {
        b.vy = 10;
        b.vx = (R() - 0.5) * 1.2;
        ev("whistle");
      }
      for (const p of S.pl) {
        const k = inputOf(p);
        if (k) k.ejump = k.eact = k.epass = k.epower = 0;
      }
    }
  } else if (S.ph === "play") {
    S.time -= dt;
    if (S.time <= 0) {
      S.time = 0;
      if (!S.ot && !(b.shot && b.shot.live) && !(b.own && b.own.dunk)) {
        ev("buzz");
        if (S.score[0] === S.score[1]) {
          S.ot = true;
          ev("call", "Overtime, next basket wins");
          tip();
        } else {
          S.ph = "over";
          return;
        }
      }
    }
  } else if (S.ph === "dead") {
    S.pt -= dt;
    if (S.pt <= 0) {
      if (S.over || S.time <= 0 && S.score[0] !== S.score[1] && !S.ot) {
        ev("buzz");
        S.ph = "over";
        return;
      }
      if (S.time <= 0 && !S.ot) {
        S.ot = true;
        ev("call", "Overtime, next basket wins");
      }
      checkBall(1 - S.win);
    }
  }
  const live = S.ph === "play";
  for (const p of S.pl) {
    for (const k2 in p.fx) p.fx[k2] = Math.max(0, p.fx[k2] - dt);
    for (const k2 of ["stun", "stl", "safe", "sw"]) p[k2] = Math.max(0, p[k2] - dt);
    if (live && !(p.fx.leaf > 0)) p.cd = Math.max(0, p.cd - dt);
    if (p.fx.leaf > 0) {
      const o = b.own;
      if (o && o.team === p.team) p.had = true;
      else if (o && p.had) p.fx.leaf = 0;
    }
    const k = inputOf(p), I = live ? k ? human(k, p) : think(p, dt) : { mx: 0 };
    p.ink = false;
    let spd = (4.7 + stat(p, 0) * 0.33) * (k ? 1 : p.team && S.o.foe !== "friend" ? S.D.spd : 0.94);
    if (b.own === p) spd *= 0.93;
    if (p.ch) spd *= 0.3;
    if (p.fx.flutter > 0) spd *= 1.2;
    if (p.fx.leaf > 0) spd *= 1.65;
    for (const e of S.ent) if (e.k === "ink" && e.team !== p.team && Math.abs(p.x - e.x) < 2.5 && p.y < 2) {
      p.ink = true;
      spd *= 0.3;
    }
    if (p.stun) p.vx *= Math.exp(-3.5 * dt);
    else if (!p.dunk) {
      if (I.power) power(p);
      if (I.jump) jump(p);
      if (I.act) act(p);
      if (I.pass) pass(p);
      if (I.release && p.ch && b.own === p) shoot(p);
      if (p.ch) p.chT += dt;
      if (I.mx && !p.ch) p.face = I.mx;
      if (p.ch) p.face = dirOf(p.team);
      const ac = (p.gnd ? 42 : 20) * (p.fx.leaf > 0 ? 1.5 : 1);
      p.vx += clamp(I.mx * spd - p.vx, -ac * dt, ac * dt);
    }
    if (p.fx.slide > 0) p.vx = p.face * 13;
    if (p.fx.ram > 0) p.vx = p.face * 12;
    if (p.fx.slide > 0 || p.fx.ram > 0) {
      for (const q of opp(p)) if (!p.hit.has(q) && Math.abs(q.x - p.x) < 1.2 && Math.abs(q.y - p.y) < 1.3) {
        p.hit.add(q);
        const had = b.own === q, ram = p.fx.ram > 0;
        stun(q, ram ? 1.5 : 1.2, p.face * (ram ? 10 : 3), ram ? 4 : 2.5);
        ev("hit", q.x, q.y, q.z);
        ev("call", ram ? "Bonk" : "Wipeout");
        if (had && !ram) give(p);
      }
    }
    if (p.fx.slide > 0 && !b.own && !b.shot && Math.abs(b.x - p.x) < 1.2 && b.y < 1.6) give(p);
    if (p.fx.spikes > 0) {
      for (const q of opp(p)) if (!q.stun && Math.abs(q.x - p.x) < 1.2 && Math.abs(q.y - p.y) < 1.5) {
        stun(q, 1, sgn(q.x - p.x) * 7, 3);
        ev("hit", q.x, q.y, q.z);
      }
    }
    if (p.dunk) {
      const n = p.dunk;
      n.t += dt;
      const u = clamp(n.t / n.d, 0, 1);
      p.x = lerp(n.x0, n.tx, u);
      p.y = lerp(n.y0, RY - 2.75, u) + Math.sin(u * PI) * (n.mega ? 1.7 : 0.55);
      p.vx = p.vy = 0;
      if (!n.mega) {
        for (const q of opp(p)) if (p.dunk && !q.gnd && !q.stun && !n.tried.has(q) && u < 0.9 && Math.abs(q.x - p.x) < 1.2 && Math.abs(q.y - p.y) < 1.5) {
          n.tried.add(q);
          if (R() < clamp(0.5 + (stat(q, 3) - stat(p, 3)) * 0.04, 0.2, 0.8)) {
            loose(-p.face * 6, 4);
            q.blk++;
            q.sw = 0.4;
            ev("call", "Rejected");
            ev("block");
            p.stun = 0.4;
          }
        }
      }
      if (p.dunk && u >= 1) {
        b.own = null;
        b.x = hoopOf(p.team);
        b.y = RY - 0.25;
        b.vx = 0;
        b.vy = -8;
        b.no = p;
        b.noT = 0.6;
        b.shot = null;
        p.dunk = null;
        p.vx = -p.face * 1.5;
        p.sw = 0.5;
        if (S.ph === "play") scored(p.team, n.pts, p, n.mega ? "mega" : "dunk");
        if (n.mega) hit(p, 5).forEach((q) => stun(q, 1.2, -p.face * 6, 3));
      }
    } else {
      let g = GR;
      if (p.fx.flutter > 0 && p.vy < 0) g *= 0.3;
      p.vy -= g * dt;
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      if (p.y <= 0) {
        if (!p.gnd && p.fx.quake > 0) {
          p.fx.quake = 0;
          hit(p, 7).filter((q) => q.y < 0.5).forEach((q) => stun(q, 1.6, 0, 2.5));
          ev("quake", p.x, p.z);
          ev("call", "Quake");
        }
        p.y = 0;
        p.vy = 0;
        p.gnd = true;
      }
    }
    p.x = clamp(p.x, -CX, CX);
    for (const e of S.ent) if (e.k === "wall" && e.team !== p.team && !p.dunk && Math.abs(p.x - e.x) < 0.9 && p.y < 3) {
      p.x = e.x + sgn(p.x - e.x) * 0.9;
      p.vx = 0;
    }
  }
  for (const p of S.teams[0]) for (const q of S.teams[1]) {
    const dx = q.x - p.x;
    if (Math.abs(dx) < 0.8 && Math.abs(q.y - p.y) < 1.5 && !p.dunk && !q.dunk && !p.stun && !q.stun) {
      const o = (0.8 - Math.abs(dx)) * sgn(dx || 1) * 0.35, w = stat(q, 3) / (stat(p, 3) + stat(q, 3));
      p.x -= o * w * 2;
      q.x += o * (1 - w) * 2;
    }
  }
  for (const T of S.teams) for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const dx = T[j].x - T[i].x;
    if (Math.abs(dx) < 0.9) {
      const o = (0.9 - Math.abs(dx)) * sgn(dx || 1) * 0.06;
      T[i].x -= o;
      T[j].x += o;
    }
  }
  for (const e of S.ent) {
    e.l -= dt;
    e.t += dt;
    if (e.k === "hole") {
      let fl = false;
      for (const q of opp(e.p)) if (!(q.dunk && q.dunk.mega) && Math.abs(q.x - e.x) < 8) {
        q.x += sgn(e.x - q.x) * Math.min(6 * dt, Math.abs(e.x - q.x));
        if (b.own === q && Math.abs(q.x - e.x) < 1) {
          loose(0, 0, q);
          q.stun = 0.8;
          fl = true;
        }
      }
      if (!b.own && !b.shot && !b.to && Math.abs(b.x - e.x) < 5) fl = true;
      if (fl && !b.own) {
        const p = e.p, d = p.x - b.x, t = 0.25 + Math.abs(d) / 19;
        b.vx = d / t;
        b.vy = (p.y + 1.6 - b.y) / t + GR * t / 2;
        b.to = p;
        b.last = p.team;
      }
    }
  }
  S.ent = S.ent.filter((e) => e.l > 0);
  ballStep(dt, live);
}
function heldBall(p) {
  const run = Math.abs(p.vx) > 0.6;
  if (p.ch) return [p.face * 0.2, 2.82];
  if (p.dunk) return [p.face * 0.42, 3.05];
  if (p.gnd && !p.stun) {
    const s = Math.abs(Math.cos(p.dr * (run ? 1 : 0.9)));
    return [p.face * (run ? 0.62 : 0.48), BR + 0.02 + s * 1.18];
  }
  return [p.face * 0.42, 1.75];
}
function ballStep(dt, live) {
  const b = S.b;
  b.noT -= dt;
  if (b.noT <= 0) b.no = null;
  if (b.own) {
    const p = b.own;
    b.vx = p.vx;
    b.vy = 0;
    b.idle = 0;
    const o = p.dr || 0;
    p.dr = o + dt * (Math.abs(p.vx) > 0.6 ? 6.4 : 5.4);
    const [ox, oy] = heldBall(p);
    if (p.gnd && !p.ch && Math.floor(o / PI + 0.5) !== Math.floor(p.dr / PI + 0.5)) ev("bounce", 3);
    b.x = lerp(b.x, p.x + ox, 1 - Math.exp(-32 * dt));
    b.y = lerp(b.y, p.y + oy, 1 - Math.exp(-34 * dt));
    return;
  }
  if (S.ph === "ready") return;
  b.idle += dt;
  if (b.idle > 7 && live) return tip();
  const px = b.x, py = b.y;
  b.vy -= GR * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  if (b.shot) b.shot.t += dt;
  const mag = S.pl.find((p) => p.fx.magnet > 0 && !p.stun);
  if (mag && !locked(b) && !(b.shot && b.shot.team === mag.team) && b.to?.team !== mag.team) {
    const dx = mag.x - b.x, dy = mag.y + 1.5 - b.y, L = Math.hypot(dx, dy) || 1;
    b.vx += dx / L * 70 * dt;
    b.vy += (dy / L * 42 + 10) * dt;
    b.vx *= 0.985;
    if (b.shot) b.shot.t = 9;
  }
  if (b.y < BR) {
    b.y = BR;
    if (b.vy < -1.5) ev("bounce", +(-b.vy).toFixed(1));
    b.vy = Math.abs(b.vy) * 0.72;
    if (b.vy < 0.8) b.vy = 0;
    b.vx *= 0.88;
    b.shot = b.to = null;
    b.fire = b.snow = false;
  }
  if (Math.abs(b.x) > WX - BR) {
    b.x = sgn(b.x) * (WX - BR);
    b.vx *= -0.6;
  }
  for (const e of S.ent) if (e.k === "wall" && b.last !== e.team && !locked(b) && Math.abs(b.x - e.x) < 0.7 && b.y < 4.3) {
    b.x = e.x + sgn(px - e.x) * 0.72;
    b.vx = -b.vx * 0.6;
    if (b.shot) {
      b.shot = null;
      ev("call", "Denied");
      ev("block");
    }
  }
  for (const s of [-1, 1]) {
    const h = s * HX, bx = s * BRD, fire = b.shot && (b.shot.fire || b.shot.hook === "in");
    if (b.y > RY - 0.2 && b.y < RY + 1.35 && Math.abs(b.x - bx) < BR + 0.06 && !fire) {
      const d = sgn(px - bx);
      b.x = bx + d * (BR + 0.07);
      b.vx = d * Math.abs(b.vx) * 0.55;
      if (b.shot) b.shot.live = false;
      ev("rim", 0);
    }
    if (!fire) for (const r of [-RR, RR]) {
      const dx = b.x - (h + r), dy = b.y - RY, L = Math.hypot(dx, dy), m = BR + 0.03;
      if (L < m && L > 0) {
        const nx = dx / L, ny = dy / L, vn = b.vx * nx + b.vy * ny;
        b.x = h + r + nx * (m + 5e-3);
        b.y = RY + ny * (m + 5e-3);
        if (vn < 0) {
          b.vx -= 1.55 * vn * nx;
          b.vy -= 1.55 * vn * ny;
          b.vx += (R() - 0.5) * 0.5;
          if (vn < -1.5) ev("rim", 1);
        }
        if (b.shot) b.shot.live = false;
      }
    }
    if (live && py >= RY && b.y < RY && b.vy < 0 && Math.abs(b.x - h) < RR - 0.02 && b.shot?.hook === "out") {
      b.y = RY + 0.03;
      b.vy = 2.6;
      b.vx = -s * (1.6 + R() * 1.5);
      b.shot.live = false;
      ev("rim", 1);
    } else if (live && py >= RY && b.y < RY && b.vy < 0 && Math.abs(b.x - h) < RR - 0.02) {
      const t = s > 0 ? 0 : 1, o = b.shot;
      b.vx *= 0.12;
      b.vy = -4;
      b.shot = null;
      b.no = null;
      scored(t, o && o.team === t ? o.pts : 2, o && o.by, o && o.fire ? "fire" : o && o.hook ? "hook" : "", o && o.perfect && o.live);
      return;
    }
  }
  if (b.shot && b.shot.live && b.shot.t > 2.6) b.shot.live = false;
  if (!live) return;
  for (const p of S.pl) {
    if (p === b.no || p.stun || p.dunk) continue;
    const dx = b.x - p.x, dy = b.y - (p.y + 1.5);
    if (b.shot && b.shot.live) {
      if (p.team === b.shot.team || p.gnd || locked(b)) continue;
      if ((b.vy > 0 || b.y < 3.1) && Math.abs(dx) < 0.85 && Math.abs(dy) < 1.75) {
        b.vx = -dirOf(b.shot.team) * (5 + R() * 3);
        b.vy = 2 + R() * 2;
        b.shot = null;
        b.no = p;
        b.noT = 0.15;
        b.last = p.team;
        p.blk++;
        p.sw = 0.4;
        ev("call", "Blocked");
        ev("block");
        return;
      }
      continue;
    }
    const rch = b.to ? b.to === p ? 1.15 : p.team === b.to.team ? 0 : 0.7 : 0.95;
    if (Math.hypot(dx, dy * 0.62) < rch) {
      if (b.to && p.team !== b.to.team) {
        ev("call", "Intercepted");
        p.ste++;
      }
      give(p);
      ev("catch");
      return;
    }
  }
}
function mvp(s) {
  return [...s.pl].sort((p, q) => q.pts * 2 + q.blk + q.ste - p.pts * 2 - p.blk - p.ste)[0];
}
var r2 = (v) => Math.round(v * 100) / 100;
function pack(s) {
  const ev2 = s.ev;
  s.ev = [];
  const b = s.b;
  return {
    t: r2(s.time),
    ph: s.ph,
    ot: s.ot ? 1 : 0,
    sc: s.score,
    w: s.win ?? -1,
    ev: ev2,
    p: s.pl.map((p) => [r2(p.x), r2(p.y), r2(p.vx), r2(p.vy), p.face, p.gnd ? 1 : 0, r2(p.stun), r2(p.stun0 || 0), p.ch, r2(p.chT), r2(p.cd), p.dunk ? p.dunk.mega ? 2 : 1 : 0, r2(p.sw), r2((p.dr || 0) % (PI * 20)), FX.map((k) => r2(p.fx[k] || 0)), r2(p.tx), r2(p.ty), p.ink ? 1 : 0, p.pts, p.blk, p.ste]),
    b: [r2(b.x), r2(b.y), r2(b.vx), r2(b.vy), b.own ? s.pl.indexOf(b.own) : -1, b.fire ? 1 : b.snow ? 2 : 0, b.to ? s.pl.indexOf(b.to) : -1],
    e: s.ent.map((e) => [e.id, e.k, r2(e.x), r2(e.l), r2(e.t), e.team])
  };
}

// server.flat.js
var PORT = process.env.PORT || 3e3;
var LEVEL = 3;
var SEND_EVERY = 2;
var app = express();
var http = createServer(app);
var io = new Server(http, { maxHttpBufferSize: 4096 });
app.disable("x-powered-by");
app.get("/health", (q, r) => r.json({ ok: true, rooms: rooms.size, players: io.engine.clientsCount }));
for (const [path, file] of [["/", "index.html"], ["/mascotball.js", "mascotball.js"]]) app.get(path, (q, r) => r.sendFile(fileURLToPath(new URL(file, import.meta.url))));
var rooms = /* @__PURE__ */ new Map();
var KEYS = /* @__PURE__ */ new Set(["l", "r", "jump", "act", "pass", "power"]);
var letters = "ABCDEFGHJKMNPQRSTUVWXYZ";
var newCode = () => {
  let c;
  do
    c = Array.from({ length: 4 }, () => letters[Math.random() * letters.length | 0]).join("");
  while (rooms.has(c));
  return c;
};
var clean = (d) => {
  const o = d && typeof d === "object" ? d : {};
  return { name: String(o.name ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 14) || "Player", id: typeof o.id === "string" && Object.hasOwn(BY, o.id) ? o.id : "nugget", size: [1, 2, 3].includes(o.size) ? o.size : 1 };
};
var count = (r, t) => r.players.filter((p) => p.team === t).length;
function tell(r) {
  for (const p of r.players) p.sock.emit("room", {
    code: r.code,
    pub: r.pub,
    size: r.size,
    host: r.players[0] === p,
    starts: r.startAt ? Math.max(0, Math.ceil((r.startAt - Date.now()) / 1e3)) : null,
    players: r.players.map((q) => ({ name: q.name, id: q.id, team: q.team, you: q === p }))
  });
}
function schedule(r) {
  clearTimeout(r.timer);
  r.startAt = null;
  if (r.match) return;
  const full = r.players.length === r.size * 2;
  if (r.pub && r.players.length > 1 || full) {
    const ms = full ? 3e3 : 1e4;
    r.startAt = Date.now() + ms;
    r.timer = setTimeout(() => start(r), ms);
  }
}
function join(sock, r, me) {
  leave(sock);
  const p = { sock, ...me, team: count(r, 0) <= count(r, 1) ? 0 : 1, inp: {} };
  r.players.push(p);
  sock.data.room = r;
  sock.data.p = p;
  schedule(r);
  tell(r);
}
function leave(sock) {
  const r = sock.data.room, p = sock.data.p;
  if (!r) return;
  sock.data.room = sock.data.p = null;
  r.players = r.players.filter((q) => q !== p);
  if (p.body) {
    p.body.hum = null;
    p.body.ch = 0;
    p.body.ai = {};
    p.body = null;
  }
  if (!r.players.length) {
    clearTimeout(r.timer);
    rooms.delete(r.code);
    return;
  }
  schedule(r);
  tell(r);
}
function start(r) {
  clearTimeout(r.timer);
  r.startAt = null;
  if (r.match || !r.players.length) return;
  const used = new Set(r.players.map((p) => p.id)), seats = [0, 1].map((t) => r.players.filter((p) => p.team === t));
  const teams = seats.map((list) => Array.from({ length: r.size }, (_, i) => {
    const p = list[i];
    if (p) {
      p.inp = {};
      return { id: p.id, name: p.name, lvl: LEVEL, hum: p.inp };
    }
    const free = ROSTER.filter((m2) => !used.has(m2.id)), m = free[Math.random() * free.length | 0];
    used.add(m.id);
    return { id: m.id, name: m.name + " (CPU)", lvl: LEVEL };
  }));
  r.match = createMatch({ teams, foe: "pro", len: r.len });
  const sent = teams.map((t) => t.map(({ hum, ...d }) => d));
  seats.forEach((list, t) => list.forEach((p, i) => {
    p.body = r.match.teams[t][i];
    p.sock.emit("begin", { teams: sent, len: r.len, you: r.match.pl.indexOf(p.body) });
  }));
  r.n = 0;
}
function finish(r) {
  const m = r.match, b = mvp(m);
  r.match = null;
  for (const p of r.players) {
    p.body = null;
    p.sock.emit("end", { sc: m.score, mvp: { id: b.m.id, name: b.name, pts: b.pts, blk: b.blk, ste: b.ste } });
  }
  r.pub = false;
  clearTimeout(r.timer);
  r.startAt = null;
  tell(r);
}
io.on("connection", (sock) => {
  let budget = 80;
  const refill = setInterval(() => budget = 80, 1e3);
  const on = (ev2, f) => sock.on(ev2, (...a) => {
    if (--budget < 0) return;
    try {
      f(...a);
    } catch (e) {
      console.error(ev2, e.message);
    }
  });
  const idle = () => !sock.data.room?.match;
  on("quick", (d) => {
    if (!idle()) return;
    const me = clean(d);
    leave(sock);
    let r = [...rooms.values()].find((q) => q.pub && !q.match && q.size === me.size && q.players.length < q.size * 2);
    if (!r) {
      r = { code: newCode(), pub: true, size: me.size, len: 2, players: [], match: null };
      rooms.set(r.code, r);
    }
    join(sock, r, me);
  });
  on("create", (d) => {
    if (!idle()) return;
    const me = clean(d);
    leave(sock);
    const r = { code: newCode(), pub: false, size: me.size, len: 2, players: [], match: null };
    rooms.set(r.code, r);
    join(sock, r, me);
  });
  on("join", (d) => {
    if (!idle()) return;
    const r = rooms.get(String(d?.code ?? "").trim().toUpperCase());
    if (!r) return sock.emit("err", "No room has that code. Check it and try again.");
    if (r === sock.data.room) return;
    if (r.match) return sock.emit("err", "That room is in the middle of a match. Try again when it ends.");
    if (r.players.length >= r.size * 2) return sock.emit("err", "That room is full.");
    join(sock, r, clean(d));
  });
  on("side", () => {
    const r = sock.data.room, p = sock.data.p;
    if (!r || r.match) return;
    if (count(r, 1 - p.team) >= r.size) return sock.emit("err", "The other side is full.");
    p.team = 1 - p.team;
    tell(r);
  });
  on("pick", (id) => {
    const r = sock.data.room, p = sock.data.p;
    if (r && !r.match && typeof id === "string" && Object.hasOwn(BY, id)) {
      p.id = id;
      tell(r);
    }
  });
  on("start", () => {
    const r = sock.data.room;
    if (r && r.players[0] === sock.data.p) start(r);
  });
  on("leave", () => leave(sock));
  on("k", (a, down, hold) => {
    const p = sock.data.p;
    if (!p?.body || !KEYS.has(a)) return;
    if (a === "act" && !down && Number.isFinite(hold)) p.inp.hold = hold;
    press(p.inp, a, !!down);
  });
  sock.on("disconnect", () => {
    clearInterval(refill);
    leave(sock);
  });
});
var last = performance.now();
var acc = 0;
setInterval(() => {
  const now = performance.now();
  acc = Math.min(0.25, acc + (now - last) / 1e3);
  last = now;
  while (acc >= TICK) {
    acc -= TICK;
    for (const r of rooms.values()) if (r.match) {
      step(r.match, TICK);
      const over = r.match.ph === "over";
      if (++r.n % SEND_EVERY === 0 || over) {
        const s = pack(r.match);
        for (const p of r.players) if (p.body) p.sock.emit("s", s);
      }
      if (over) finish(r);
    }
  }
}, 1e3 / 60);
http.listen(PORT, () => console.log(`Mascotball is running at http://localhost:${PORT}`));
