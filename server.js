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
  { id: "slink", name: "Slink", kind: "Snake", rar: "epic", st: [9, 6, 7, 4], cd: 15, pow: "Slithery dribbles", txt: "For 8 seconds every dribble move is quicker, chains with almost no wait and is far more likely to break ankles." },
  { id: "ember", name: "Ember", kind: "Dragon", rar: "legend", st: [7, 8, 9, 7], cd: 12, pow: "Fireball", txt: "Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra." },
  { id: "orbit", name: "Orbit", kind: "Alien", rar: "legend", st: [6, 8, 10, 5], cd: 14, pow: "Black hole", txt: "Opens a black hole that drags opponents in and flings the ball back to Orbit." },
  { id: "regal", name: "King Regal", kind: "Lion", rar: "legend", st: [7, 9, 7, 9], cd: 13, pow: "Royal slam", txt: "Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near." },
  { id: "patch", name: "Patch", kind: "Scarecrow", rar: "legend", st: [8, 7, 8, 6], cd: 13, pow: "Leaf dash", txt: "Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession." },
  { id: "flurry", name: "Flurry", kind: "Snowman", rar: "legend", st: [5, 6, 9, 8], cd: 12, pow: "Snow hook", txt: "Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside." },
  // big: long reach, so blocks, contests and rebounds come from further away. up: extra height of the costume head
  { id: "stretch", name: "Stretch", kind: "Giraffe", rar: "mythic", st: [5, 9, 5, 12], cd: 14, pow: "Snatch block", big: 1, up: 0.85, txt: "Press it on any opponent\u2019s shot. From anywhere on the court he leaps up, snatches the ball out of the air and lands at full sprint.", pas: "Long reach. He blocks, rebounds and contests shots from further away than anyone." },
  { id: "cinder", name: "Cinder", kind: "Phoenix", rar: "mythic", st: [8, 8, 12, 6], cd: 15, pow: "Heat check", txt: "Catches fire for 8 seconds. The green window is far bigger from any spot, and every basket adds 4 more seconds.", pas: "Cold-blooded. Moving and tight defence shrink the green window only half as much." },
  { id: "slack", name: "Slack", kind: "Snake", rar: "mythic", st: [9, 7, 9, 7], cd: 16, pow: "Slither and spin", txt: "For 8 seconds his dribbles are quicker and break ankles. Press power again while you have the ball and he spins into a jump shot nobody can stop. It goes in from anywhere, but he only gets 2 a game. Slink\u2019s older brother." }
];
var BY = Object.fromEntries(ROSTER.map((m) => [m.id, m]));

// src/anims.js
var PI = Math.PI;
var JUMPERS = [
  { id: "base", name: "Standard", rar: "common", dur: 0.54, win: 1, hop: 1, txt: "Clean two-foot form. No surprises.", k: [[0, 0.38, 1.2, -0.12], [0.35, 0.34, 1.65, -0.1], [0.7, 0.14, 2.55, -0.08], [1, 0.2, 2.98, -0.06]] },
  { id: "push", name: "Push shot", rar: "common", dur: 0.48, win: 0.92, hop: 0.75, txt: "Shoved straight from the chest. Quick but less forgiving.", both: 1, k: [[0, 0.4, 1.3, 0], [0.5, 0.36, 1.8, 0], [1, 0.5, 2.72, 0]] },
  { id: "high", name: "High release", rar: "common", dur: 0.58, win: 1.06, hop: 1.05, txt: "Let go at full stretch, so it is harder to contest.", hard: 0.15, k: [[0, 0.36, 1.3, -0.1], [0.4, 0.26, 2.2, -0.1], [0.7, 0.02, 2.82, -0.1], [1, 0.08, 3.12, -0.1]] },
  { id: "quick", name: "Quick flick", rar: "rare", dur: 0.42, win: 1, hop: 0.85, txt: "Barely dips before it is gone.", k: [[0, 0.34, 1.6, -0.1], [0.4, 0.24, 2.3, -0.1], [1, 0.2, 2.96, -0.06]] },
  { id: "side", name: "Sidewinder", rar: "rare", dur: 0.5, win: 1.1, hop: 1, txt: "Loads up beside the ear and slings across.", k: [[0, 0.36, 1.2, -0.3], [0.4, 0.2, 1.9, -0.42], [0.75, 0.02, 2.55, -0.46], [1, 0.18, 2.96, -0.18]] },
  { id: "hang", name: "Hang time", rar: "rare", dur: 0.6, win: 1.22, hop: 1.45, tuck: 1, txt: "Huge lift with a pause at the top. The widest rare window.", k: [[0, 0.38, 1.1, -0.1], [0.4, 0.3, 1.9, -0.1], [0.65, 0.1, 2.7, -0.08], [0.85, 0.05, 2.75, -0.08], [1, 0.2, 3, -0.06]] },
  { id: "fade", name: "Fadeaway", rar: "epic", dur: 0.5, win: 1.14, hop: 1.1, lean: -0.4, kick: 1, hard: 0.35, drift: -2.6, txt: "Drifts back from the hoop, so contests hurt it less.", k: [[0, 0.36, 1.3, -0.1], [0.4, 0.28, 2, -0.12], [0.7, 0.02, 2.72, -0.12], [1, 0.12, 3.05, -0.1]] },
  { id: "onehand", name: "One hander", rar: "epic", dur: 0.45, win: 1.16, hop: 1, solo: 1, txt: "The off hand never touches it.", k: [[0, 0.34, 1.2, -0.32], [0.35, 0.36, 1.9, -0.34], [0.7, 0.12, 2.7, -0.3], [1, 0.24, 3.02, -0.2]] },
  { id: "turn", name: "Turnaround", rar: "epic", dur: 0.5, win: 1.18, hop: 1.1, turn: PI, hard: 0.25, txt: "Starts with the back to the hoop and spins into the shot.", k: [[0, 0.4, 1.2, 0], [0.45, 0.3, 2, -0.08], [0.75, 0.1, 2.7, -0.1], [1, 0.18, 3.02, -0.08]] },
  { id: "catapult", name: "Catapult", rar: "legend", dur: 0.48, win: 1.36, hop: 1.05, both: 1, hard: 0.2, txt: "Loads behind the head and whips over the top.", k: [[0, 0.36, 1.5, 0], [0.4, 0.12, 2.65, 0], [0.72, -0.36, 2.55, 0], [1, 0.22, 3.08, 0]] },
  { id: "lightning", name: "Lightning", rar: "legend", dur: 0.35, win: 1.22, hop: 0.85, txt: "The fastest release in the game.", k: [[0, 0.3, 2, -0.1], [0.45, 0.16, 2.6, -0.08], [1, 0.2, 3, -0.06]] },
  { id: "cyclone", name: "Cyclone", rar: "legend", dur: 0.52, win: 1.45, hop: 1.4, turn: PI * 2, hard: 0.3, txt: "A full spin in the air before the flick. The biggest window of all.", k: [[0, 0.36, 1.2, -0.1], [0.4, 0.24, 1.8, 0], [0.75, 0.08, 2.75, -0.08], [1, 0.2, 3.04, -0.06]] }
];
var END = [1, 0.62, 2.87, -0.04];
var L0 = [-0.2, 0.9, -1.15, 1.45];
var DUNKS = [
  { id: "one", name: "One-hand slam", rar: "common", d: 0.5, h: 0.45, range: 3, pow: 0.1, fl: 0, txt: "Simple and fast.", legs: L0, k: [[0, 0.35, 1.1, -0.3], [0.45, 0.2, 2.5, -0.35], [0.72, 0.05, 3.15, -0.25], END] },
  { id: "two", name: "Two-hand power", rar: "common", d: 0.52, h: 0.4, range: 2.8, pow: 0.35, fl: 0, both: 1, hang: 0.35, txt: "Strong through contact, then hangs on the rim.", legs: [-0.5, 1.1, -0.9, 1.3], k: [[0, 0.4, 1.2, 0], [0.5, 0.25, 2.6, 0], [0.75, -0.08, 3.05, 0], [1, 0.62, 2.87, 0]] },
  { id: "toma", name: "Tomahawk", rar: "common", d: 0.58, h: 0.6, range: 3.4, pow: 0.15, fl: 2, txt: "Cocked way back behind the head.", legs: L0, k: [[0, 0.35, 1.1, -0.3], [0.4, 0.2, 2.4, -0.35], [0.68, -0.5, 2.72, -0.28], [0.85, -0.1, 3.2, -0.2], END] },
  { id: "reverse", name: "Reverse", rar: "rare", d: 0.62, h: 0.6, range: 3.2, pow: 0.25, fl: 4, both: 1, spin: PI, txt: "Turns around in the air and throws it in backwards.", legs: [-0.7, 1.4, -0.7, 1.4], k: [[0, 0.4, 1.2, 0], [0.45, 0.35, 2.2, 0], [0.78, 0.12, 3.12, 0], [1, -0.58, 2.88, 0]] },
  { id: "clutch", name: "Double clutch", rar: "rare", d: 0.66, h: 0.75, range: 3.4, pow: 0.3, fl: 4, both: 1, txt: "Shows it, hides it, then brings it back up.", legs: [-1.2, 1.7, -1.2, 1.7], k: [[0, 0.4, 1.2, 0], [0.28, 0.3, 2.8, 0], [0.55, 0.42, 1.25, 0], [0.8, -0.05, 3.05, 0], [1, 0.62, 2.87, 0]] },
  { id: "hammer", name: "Side hammer", rar: "rare", d: 0.6, h: 0.6, range: 3.6, pow: 0.3, fl: 4, roll: 0.5, txt: "Leans sideways and swings it round the outside.", legs: [0.2, 1.3, -1.3, 1.2], k: [[0, 0.35, 1.1, -0.35], [0.45, 0.05, 1.9, -0.82], [0.75, 0.1, 2.8, -0.72], [1, 0.6, 2.87, -0.06]] },
  { id: "statue", name: "Statue of Liberty", rar: "rare", d: 0.68, h: 0.8, range: 4, pow: 0.1, fl: 5, txt: "Arm straight up the whole way.", legs: [0.2, 0.5, -1.2, 1.5], k: [[0, 0.35, 1.1, -0.3], [0.25, 0.05, 3.15, -0.28], [0.8, 0, 3.25, -0.25], END] },
  { id: "wind", name: "Windmill", rar: "epic", d: 0.78, h: 0.95, range: 4, pow: 0.25, fl: 8, txt: "A full circle down, back and over.", legs: [-0.3, 1.3, -1.1, 1.6], k: [[0, 0.4, 1.2, -0.3], [0.18, 0.62, 2.1, -0.3], [0.34, 0.58, 1, -0.36], [0.5, -0.12, 0.82, -0.5], [0.66, -0.62, 1.7, -0.5], [0.82, -0.25, 2.95, -0.38], END] },
  { id: "t360", name: "360", rar: "epic", d: 0.74, h: 0.9, range: 3.8, pow: 0.25, fl: 8, spin: PI * 2, txt: "One full spin before the slam.", legs: [-0.6, 1.5, -0.8, 1.5], k: [[0, 0.4, 1.2, -0.2], [0.4, 0.28, 1.9, -0.16], [0.76, 0.08, 3.05, -0.24], END] },
  { id: "cradle", name: "Rock the cradle", rar: "epic", d: 0.74, h: 0.9, range: 4, pow: 0.3, fl: 8, txt: "Cuffs the ball on the wrist and rocks it round.", legs: L0, k: [[0, 0.35, 1.1, -0.35], [0.28, 0.45, 1.5, -0.45], [0.5, -0.45, 1.35, -0.6], [0.7, -0.45, 2.4, -0.52], [0.86, -0.05, 3.15, -0.3], END] },
  { id: "behind", name: "Behind the back", rar: "epic", d: 0.78, h: 0.95, range: 3.8, pow: 0.2, fl: 9, swap: 0.52, txt: "Swaps hands behind the back in mid-air.", legs: [-0.8, 1.6, -0.8, 1.6], k: [[0, 0.35, 1.1, -0.35], [0.3, 0.1, 1.5, -0.5], [0.45, -0.36, 1.2, -0.28], [0.58, -0.36, 1.2, 0.26], [0.7, 0.15, 1.7, 0.5], [0.85, 0.02, 3.05, 0.3], [1, 0.62, 2.87, 0.04]] },
  { id: "east", name: "Eastbay", rar: "legend", d: 0.84, h: 1.1, range: 4.4, pow: 0.3, fl: 14, swap: 0.55, txt: "Between the legs, switches hands and hammers it home.", legs: [-2.1, 1.15, 0.35, 1], k: [[0, 0.4, 1.2, -0.3], [0.2, 0.55, 1.75, -0.32], [0.4, 0.32, 0.95, -0.26], [0.55, 0.12, 0.78, 0.08], [0.68, 0.2, 1.3, 0.5], [0.84, 0.04, 3.02, 0.34], [1, 0.62, 2.87, 0.04]] },
  { id: "scorp", name: "Scorpion", rar: "legend", d: 0.84, h: 1.1, range: 4, pow: 0.35, fl: 15, spin: PI, early: 1, lean: -0.75, txt: "Back to the hoop, ball up behind like a tail, finished without looking.", legs: [0.55, 2, 0.4, 2.1], k: [[0, 0.4, 1.2, -0.3], [0.3, 0.25, 1.3, -0.42], [0.55, -0.45, 1.35, -0.36], [0.75, -0.72, 2.2, -0.24], [0.9, -0.6, 2.95, -0.1], [1, -0.6, 2.86, 0]] },
  { id: "wind360", name: "360 windmill", rar: "legend", d: 0.9, h: 1.2, range: 4.2, pow: 0.3, fl: 16, spin: PI * 2, txt: "Full spin and full circle at once.", legs: [-0.5, 1.5, -1.1, 1.6], k: [[0, 0.4, 1.2, -0.3], [0.2, 0.6, 2, -0.3], [0.36, 0.55, 1, -0.36], [0.52, -0.12, 0.85, -0.5], [0.67, -0.6, 1.7, -0.5], [0.83, -0.25, 2.95, -0.38], END] },
  { id: "east360", name: "360 Eastbay", rar: "legend", d: 0.94, h: 1.3, range: 4.2, pow: 0.3, fl: 18, spin: PI * 2, swap: 0.55, txt: "Spins a full turn while the ball goes between the legs.", legs: [-2.1, 1.15, 0.35, 1], k: [[0, 0.4, 1.2, -0.3], [0.2, 0.55, 1.75, -0.32], [0.4, 0.32, 0.95, -0.26], [0.55, 0.12, 0.78, 0.08], [0.68, 0.2, 1.3, 0.5], [0.84, 0.04, 3.02, 0.34], [1, 0.62, 2.87, 0.04]] },
  { id: "honey", name: "Honey dip", rar: "legend", d: 0.76, h: 1.2, range: 4, pow: 0.5, fl: 14, up: 0.42, hang: 0.8, txt: "Arm through the rim to the elbow, then hangs there.", legs: L0, k: [[0, 0.35, 1.1, -0.3], [0.5, 0.1, 2.6, -0.3], [0.78, 0, 3.3, -0.2], [1, 0.64, 2.55, -0.03]] },
  { id: "flip", name: "Front flip", rar: "legend", d: 0.96, h: 1.35, range: 4.4, pow: 0.3, fl: 18, both: 1, flip: PI * 2, txt: "A full somersault, then two hands. Only a mascot would try it.", legs: [-1.9, 2.1, -1.9, 2.1], k: [[0, 0.4, 1.3, 0], [0.3, 0.34, 1.5, 0], [0.65, 0.34, 1.6, 0], [0.86, -0.05, 3.05, 0], [1, 0.62, 2.87, 0]] }
];
var CELS = [
  { id: "pump", name: "Fist pump", rar: "common", txt: "Short, sharp and straight back on defence." },
  { id: "flex", name: "Flex", rar: "common", txt: "Both arms, for everyone at the fence." },
  { id: "arms", name: "Arms up", rar: "common", txt: "Arms to the sky, holding it." },
  { id: "shimmy", name: "Shimmy", rar: "rare", txt: "All shoulders." },
  { id: "salute", name: "Salute", rar: "rare", txt: "Feet together, hand to the brow." },
  { id: "cold", name: "Cold blood", rar: "rare", txt: "Taps the veins in the forearm." },
  { id: "nap", name: "Nap time", rar: "epic", txt: "Puts the defence to bed." },
  { id: "bow", name: "Take a bow", rar: "epic", txt: "Thank you, thank you." },
  { id: "archer", name: "Archer", rar: "epic", txt: "Draws it back and lets one fly." },
  { id: "crown", name: "Crown me", rar: "legend", txt: "Sets the crown on, then opens up to the crowd." },
  { id: "moon", name: "Moon slide", rar: "legend", txt: "Walks forward, goes backward." },
  { id: "robot", name: "The robot", rar: "legend", txt: "Stiff joints, perfect timing." },
  { id: "bflip", name: "Backflip", rar: "legend", txt: "In the full costume. Do not try this in yours." }
];
var CB = Object.fromEntries(CELS.map((a) => [a.id, a]));
var JB = Object.fromEntries(JUMPERS.map((a) => [a.id, a]));
var DB = Object.fromEntries(DUNKS.map((a) => [a.id, a]));
var cleanLoad = (l) => {
  const o = l && typeof l === "object" ? l : {}, ok = (t, v, d) => typeof v === "string" && Object.hasOwn(t, v) ? v : d;
  return { js: ok(JB, o.js, "base"), open: ok(DB, o.open, "one"), traf: ok(DB, o.traf, "two"), cel: ok(CB, o.cel, "pump") };
};

// src/logic.js
var HX = 15.5;
var RY = 3.85;
var RR = 0.44;
var BR = 0.2;
var BRD = HX + 0.72;
var BW = 1.2;
var WX = 18.8;
var WZ = 10.6;
var CX = 17.6;
var CZ = 9.5;
var GR = 20;
var ARC = 8.4;
var TICK = 1 / 60;
var DIFF = {
  // green: chance an average shooter greens an open shot. slop: how far off the rest are. fool: how easily its dribble moves beat a real person.
  rookie: { n: "Rookie", green: 0.1, slop: 0.25, fool: 0.45, spd: 0.8, react: 0.3, steal: 0.3, pw: 0.25, dr: 0.35, lag: 2.6, lvl: 1, win: 100 },
  pro: { n: "Pro", green: 0.22, slop: 0.17, fool: 0.65, spd: 0.92, react: 0.6, steal: 0.6, pw: 0.6, dr: 0.8, lag: 5, lvl: 2, win: 160 },
  star: { n: "All-star", green: 0.38, slop: 0.115, fool: 0.85, spd: 1, react: 0.85, steal: 0.95, pw: 1.2, dr: 1.3, lag: 9, lvl: 4, win: 240 }
};
var FX = ["flutter", "slide", "ram", "tongue", "quake", "spikes", "magnet", "ice", "fire", "leaf", "hook", "arm", "snat", "push", "heat", "cel", "slith", "spinj"];
var SPIN = { d: 0.6, up: 0.28, uses: 2 };
var canSpin = (p) => p.m.id === "slack" && p.spins > 0 && p.fx.slith > 0 && p.fx.slith < 7.75 && !(p.fx.spinj > 0) && !p.stun && !p.dunk && !p.hold;
var MOVES = { cross: { n: "Crossover", d: 0.32 }, behind: { n: "Behind the back", d: 0.38 }, tween: { n: "Between the legs", d: 0.36 }, spin: { n: "Spin move", d: 0.46 }, step: { n: "Step back", d: 0.4 }, hesi: { n: "Hesitation", d: 0.36 } };
var MK = Object.keys(MOVES);
var DK = DUNKS.map((d) => d.id);
var R = Math.random;
var PI2 = Math.PI;
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var lerp = (a, b, t) => a + (b - a) * t;
var sgn = (v) => v < 0 ? -1 : 1;
var pick = (a) => a[R() * a.length | 0];
var rnd = () => (R() + R() + R() - 1.5) / 1.5;
var hyp = Math.hypot;
var S = null;
var hoopOf = (t) => t ? -HX : HX;
var dirOf = (t) => t ? -1 : 1;
var stat = (p, i) => p.m.st[i] + (p.lvl - 1) * 0.5;
var ev = (...a) => S.ev.push(a);
var dist = (a, b) => hyp(a.x - b.x, (a.z || 0) - (b.z || 0));
var hoop = (p) => ({ x: hoopOf(p.team), z: 0 });
var hd = (p) => hyp(hoopOf(p.team) - p.x, p.z);
var opp = (p) => S.teams[1 - p.team];
var near = (p, l) => l.reduce((a, q) => !a || dist(q, p) < dist(a, p) ? q : a, null);
var hit = (p, r) => opp(p).filter((q) => dist(q, p) < r);
var to = (p, q) => {
  const x = q.x - p.x, z = (q.z || 0) - p.z, l = hyp(x, z) || 1;
  return [x / l, z / l];
};
var face = (p, q) => {
  const [x, z] = to(p, q);
  p.dx = x;
  p.dz = z;
};
function newPlayer(id, team, i, lvl = 1) {
  return { m: BY[id], team, i, lvl, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, dx: dirOf(team), dz: 0, hand: 1, gnd: true, stun: 0, stun0: 0, cd: BY[id].cd * 0.4, fx: {}, ch: 0, chT: 0, dunk: null, hold: 0, mv: null, mvc: 0, spam: 0, burst: 0, beat: 0, step: 0, got: 9, stl: 0, safe: 0, sw: 0, ai: {}, pts: 0, blk: 0, ste: 0, ank: 0, flair: 0, tx: 0, ty: 0, tz: 0, dr: 0, sj: null, spins: id === "slack" ? SPIN.uses : 0, hum: null, name: "", load: cleanLoad() };
}
function createMatch(o) {
  const mk = (l, t) => l.map((d, i) => Object.assign(newPlayer(d.id, t, i, d.lvl), { hum: d.hum || null, name: d.name || "", load: cleanLoad(d.load) }));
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
    b: { x: 0, y: 3, z: 0, vx: 0, vy: 0, vz: 0, own: null, last: null, shot: null, no: null, noT: 0, to: null, fire: false, snow: false, spin: false, idle: 0 }
  };
  tip();
  ev("call", "Tip-off");
  return S;
}
function randomLoad(lv) {
  const a = [["common"], ["common", "rare"], ["rare", "epic"], ["epic", "legend"]][clamp(lv - 1, 0, 3)], f = (l) => pick(l.filter((q) => a.includes(q.rar))).id;
  return { js: f(JUMPERS), open: f(DUNKS), traf: f(DUNKS), cel: f(CELS) };
}
function place(team) {
  S.teams.forEach((T, t) => T.forEach((p, i) => {
    const d = dirOf(t), side = [0, -4.6, 4.6][i];
    p.x = team < 0 ? -d * (1.4 + i * 1.2) : t === team ? -d * (i ? 1.5 : 5) : -d * (i ? -2.5 + 6 : -1.5 + 1.2);
    if (team >= 0 && t !== team) p.x = -d * (i ? 5 : 1.2) * 1;
    p.z = team < 0 ? side : side * 1.1;
    p.y = p.vx = p.vy = p.vz = 0;
    p.gnd = true;
    p.dx = d;
    p.dz = 0;
    p.stun = p.ch = p.beat = p.hold = p.burst = 0;
    p.dunk = p.mv = p.leap = p.sj = null;
    p.ai = {};
    p.fx = {};
  }));
}
function tip() {
  place(-1);
  Object.assign(S.b, { x: 0, y: 1.6, z: 0, vx: 0, vy: 0, vz: 0, own: null, shot: null, to: null, fire: false, snow: false, spin: false, no: null, idle: 0 });
  S.ph = "ready";
  S.pt = 1.2;
  S.tipping = true;
}
function give(p) {
  const b = S.b;
  b.own = p;
  b.shot = b.to = null;
  b.fire = b.snow = b.spin = false;
  b.last = p.team;
  p.safe = 0.5;
  p.ch = 0;
  p.mv = null;
  p.got = 0;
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
function loose(vx, vy, vz, no) {
  const b = S.b;
  if (b.own) {
    b.own.ch = 0;
    b.own.dunk = b.own.mv = null;
  }
  b.no = no || b.own;
  b.noT = 0.45;
  b.own = b.shot = b.to = null;
  b.vx = vx;
  b.vy = vy;
  b.vz = vz;
  b.idle = 0;
}
var sure = (q) => !!q && !!(q.dunk && q.dunk.mega || q.sj);
function stun(p, t, kx = 0, kz = 0, ky = 0) {
  if (S.dev?.god && inputOf(p)) return;
  if (sure(p)) return;
  if (S.b.own === p) loose(-p.dx * 2 + kx * 0.3, 5, -p.dz * 2 + kz * 0.3);
  p.stun = Math.max(p.stun, t);
  p.ch = 0;
  p.dunk = p.mv = p.leap = null;
  p.hold = 0;
  p.vx += kx;
  p.vz += kz;
  if (ky) {
    p.vy = ky;
    p.gnd = false;
  }
  p.stun0 = p.stun;
}
var ZONES = { paint: { n: "Paint", w: 0.18, c: 0.6 }, mid: { n: "Mid-range", w: 0.126, c: 0.7 }, corner: { n: "Corner 3", w: 0.108, c: 0.74 }, three: { n: "Three", w: 0.09, c: 0.78 }, deep: { n: "Deep three", w: 0.058, c: 0.85 }, half: { n: "Way out", w: 0.027, c: 0.9 } };
function zoneOf(p) {
  const d = hd(p);
  return d < 4 ? "paint" : d <= ARC ? "mid" : d > ARC + 6 ? "half" : d > ARC + 2.1 ? "deep" : Math.abs(p.z) > 6.4 && Math.abs(hoopOf(p.team) - p.x) < 4.6 ? "corner" : "three";
}
function contest(p) {
  let c = 0;
  const [hx, hz] = to(p, hoop(p));
  for (const q of opp(p)) {
    if (q.stun || q.beat > 0.15) continue;
    const d = dist(p, q) * (q.m.big ? 0.68 : 1);
    if (d > 2.5) continue;
    const [x, z] = to(p, q), f = x * hx + z * hz;
    c = Math.max(c, clamp(1 - (d - 0.75) / 1.75, 0, 1) * (f > -0.2 ? 1 : 0.5) * (q.y > 0.25 || q.m.big ? 1.15 : 0.85));
  }
  return Math.min(1, c) * (p.m.id === "cinder" ? 0.5 : 1);
}
function shotWindow(p) {
  const z = ZONES[zoneOf(p)], j = JB[p.load.js], c = contest(p) * (1 - (j.hard || 0));
  let w = z.w * (0.62 + stat(p, 2) * 0.065) * j.win * (1 - 0.62 * c);
  if (p.mvg > 2.5) w *= p.m.id === "cinder" ? 0.89 : 0.78;
  if (p.fx.heat > 0) w *= 2.4;
  if (p.step > 0) w *= 1.3;
  else if (p.got < 0.9) w *= 1.18;
  if (p.ink) w *= 0.35;
  if (p.fx.fire > 0) w = 1;
  return { z: zoneOf(p), c: z.c, w: clamp(w, 0.012, 1), con: c };
}
var meter = (p) => p.chT / JB[p.load.js].dur;
function arcTo(b, tx, ty, tz, extra) {
  const ap = Math.max(ty, b.y) + extra, up = Math.sqrt(2 * GR * (ap - b.y)), T = up / GR + Math.sqrt(2 * (ap - ty) / GR);
  b.vy = up;
  b.vx = (tx - b.x) / T;
  b.vz = (tz - b.z) / T;
}
function shoot(p) {
  const b = S.b, h = hoopOf(p.team), d = hd(p), m = meter(p), q = shotWindow(p), e = Math.max(0, Math.abs(m - q.c) - q.w), fire = p.fx.fire > 0, perfect = e === 0 || !!(S.dev?.green && inputOf(p)), [ux, uz] = to(p, hoop(p));
  let len = 0, lat = 0;
  if (!fire && !perfect) {
    len = (e * 2.1 + 0.1) * (m < q.c ? -1 : 1) + rnd() * q.con * 0.3;
    lat = rnd() * (0.16 + q.con * 0.35 + e * 0.7);
  }
  if (d > 20) {
    len += rnd() * (d - 19) * 0.2;
  }
  p.ch = 0;
  b.own = null;
  b.x = p.x + ux * 0.2;
  b.z = p.z + uz * 0.2;
  b.y = p.y + 2.95;
  arcTo(b, h + ux * len - uz * lat, RY, uz * len + ux * lat, 0.9 + d * 0.17);
  b.no = p;
  b.noT = 0.5;
  b.last = p.team;
  b.fire = fire;
  b.snow = false;
  b.idle = 0;
  b.shot = { by: p, team: p.team, pts: (d > ARC ? 3 : 2) + (fire ? 1 : 0), live: true, fire, perfect, t: 0 };
  p.fx.fire = 0;
  p.sw = 0.5;
  p.step = 0;
  p.dx = ux;
  p.dz = uz;
  ev("shot", perfect ? 1 : 0);
  ev("fb", S.pl.indexOf(p), perfect ? "Perfect" : (m < q.c ? q.c - m > 0.2 ? "Very early" : "Early" : m - q.c > 0.2 ? "Very late" : "Late") + (q.con > 0.45 ? ", contested" : ""), perfect ? 1 : 0);
}
function dunkFor(p) {
  const near2 = opp(p).some((q) => !q.stun && dist(p, q) < 2.4);
  return DB[near2 ? p.load.traf : p.load.open];
}
function canDunk(p) {
  if (p.y > 0.9) return false;
  const d = hd(p), a = dunkFor(p);
  if (d < 2.3) return true;
  const [ux, uz] = to(p, hoop(p));
  return d < a.range + stat(p, 1) * 0.06 && p.vx * ux + p.vz * uz > 2.6;
}
function startDunk(p, mega) {
  const a = mega ? DB[p.load.open] : dunkFor(p), h = hoopOf(p.team), s = dirOf(p.team);
  let x = p.x - h, z = p.z;
  const l = hyp(x, z) || 1;
  x /= l;
  z /= l;
  if (x * s > -0.3) {
    x = -0.3 * s;
    z = sgn(p.z || 1) * 0.954;
  }
  p.ch = 0;
  p.mv = null;
  p.dunk = { id: a.id, t: 0, d: mega ? Math.max(1, a.d * 1.2) : a.d, x0: p.x, y0: p.y, z0: p.z, tx: h + x * 0.62, tz: z * 0.62, ty: RY - 2.73 + (a.up || 0), pts: mega ? 3 : 2, mega, tried: /* @__PURE__ */ new Set() };
  p.dx = -x;
  p.dz = -z;
  p.gnd = false;
  ev("jump");
}
function dribble(p, mx, mz) {
  const b = S.b;
  if (b.own !== p || p.ch || p.dunk || p.stun || p.mvc > 0 || !p.gnd) return;
  const [hx, hz] = to(p, hoop(p)), l = hyp(mx, mz);
  let k, sx = -hz, sz = hx, vx = 0, vz = 0, f = 0, s = 0;
  if (l > 0.2) {
    f = (mx * hx + mz * hz) / l;
    s = (mx * sx + mz * sz) / l;
  }
  const D = near(p, opp(p)), spd = 6.2 + stat(p, 0) * 0.28;
  if (l <= 0.2) k = "hesi";
  else if (f < -0.5) k = "step";
  else if (f > 0.72) k = "spin";
  else k = p.lastMv === "cross" && p.spam > 0.2 ? "behind" : p.lastMv === "behind" && p.spam > 0.2 ? "tween" : "cross";
  if (k === "hesi") {
    vx = p.vx * 0.15;
    vz = p.vz * 0.15;
  } else if (k === "step") {
    vx = -hx * (spd + 1.2) + sx * s * 2;
    vz = -hz * (spd + 1.2) + sz * s * 2;
    p.step = 0.85;
  } else if (k === "spin") {
    const [dx, dz] = to(p, D), away = sgn(-(dx * sx + dz * sz) || R() - 0.5);
    vx = hx * spd * 0.95 + sx * away * 3.6;
    vz = hz * spd * 0.95 + sz * away * 3.6;
  } else {
    const g = sgn(s);
    vx = sx * g * spd * 1.02 + hx * 2.4;
    vz = sz * g * spd * 1.02 + hz * 2.4;
    p.hand = 0;
  }
  const SL = p.fx.slith > 0, OB = p.m.id === "slack", md = MOVES[k].d * (SL ? 0.76 : 1), old = p.handS ?? -1;
  let nw = old;
  if (k !== "hesi") nw = -old;
  if (SL) {
    vx *= 1.18;
    vz *= 1.18;
  }
  p.mv = { k, t: 0, d: md, vx, vz, h0: old };
  p.handS = nw;
  p.mvc = md + (SL ? 0.015 : 0.14);
  p.lastMv = k;
  p.burst = k === "hesi" ? 0.9 : 0.4;
  ev("move", k);
  for (const q of opp(p)) {
    const d = dist(p, q);
    if (d > (SL ? 3.1 : 2.5) || q.stun || q.fx.spikes > 0) continue;
    let c = (SL ? OB ? 0.7 : 0.78 : 0.42) + (stat(p, 0) - stat(q, 0)) * 0.03 + (q.sw > 0 || q.stl > 0.3 ? 0.25 : 0) + (q.y > 0.2 ? 0.2 : 0) - p.spam * (SL ? 0.02 : 0.16) + (k === "hesi" ? 0.05 : 0);
    const hk = inputOf(q) && !inputOf(p) ? p.team && S.o.foe !== "friend" ? S.D.fool : 0.65 : 1;
    if (R() < clamp(c, 0.1, SL ? 0.97 : 0.9) * hk) {
      if ((SL || k !== "hesi") && !(q.up > 0) && R() < (SL ? OB ? 0.55 : 0.72 : 0.2 + stat(p, 0) * 0.012)) {
        stun(q, 1.25, vx * 0.12, vz * 0.12);
        q.up = 2.1;
        p.ank++;
        ev("call", "Ankle breaker");
        ev("hit", q.x, q.y, q.z);
      } else q.beat = 0.62;
    }
  }
  p.spam = Math.min(3, p.spam + 1);
}
function act(p) {
  const b = S.b;
  if (p.stun || p.dunk || p.hold || p.sj) return;
  if (b.own === p) {
    if (canDunk(p)) startDunk(p);
    else if (!p.ch) {
      p.ch = 1;
      p.chT = 0;
      p.mv = null;
      p.mvg = hyp(p.vx, p.vz) * (p.step > 0 ? 0.2 : 1);
      p.hop = !p.gnd;
    }
    return;
  }
  if (p.stl > 0) return;
  p.stl = 0.7;
  p.sw = 0.3;
  const q = b.own;
  if (q && q.team !== p.team && dist(p, q) < 1.65 && Math.abs(q.y - p.y) < 1.2 && !q.dunk && !q.sj) {
    face(p, q);
    if (q.fx.spikes > 0) return stun(p, 0.9, -p.dx * 5, -p.dz * 5, 3);
    if (q.safe > 0) return;
    const [qx, qz] = to(q, p), back = qx * q.dx + qz * q.dz < -0.2;
    if (R() < clamp(0.34 + (stat(p, 3) - stat(q, 3)) * 0.03 + (back ? 0.15 : 0), 0.1, 0.7) * (q.mv ? 0.35 : 1) * (q.ch ? 0.6 : 1)) {
      give(p);
      p.ste++;
      ev("call", "Steal");
      ev("steal");
    } else p.beat = Math.max(p.beat, 0.28);
  }
}
function pass(p, mx, mz) {
  const b = S.b, T = S.teams[p.team];
  if (p.stun) return;
  if (b.own === p) {
    const c = T.filter((q2) => q2 !== p);
    if (!c.length || p.dunk) return;
    const l = hyp(mx, mz), ax = l > 0.2 ? mx / l : p.dx, az = l > 0.2 ? mz / l : p.dz, sc = (q2) => {
      const [x, z] = to(p, q2);
      return x * ax + z * az - dist(p, q2) * 0.02 - (q2.stun ? 1 : 0);
    }, q = c.sort((a, w) => sc(w) - sc(a))[0], d = dist(p, q), t = 0.18 + d / 22;
    face(p, q);
    b.x = p.x + p.dx * 0.4;
    b.z = p.z + p.dz * 0.4;
    b.y = p.y + 1.8;
    b.own = null;
    b.vx = (q.x + q.vx * t * 0.7 - b.x) / t;
    b.vz = (q.z + q.vz * t * 0.7 - b.z) / t;
    b.vy = (q.y + 1.7 - b.y) / t + GR * t / 2;
    b.no = p;
    b.noT = 0.4;
    b.to = q;
    b.last = p.team;
    b.shot = null;
    b.idle = 0;
    p.ch = 0;
    p.mv = null;
    p.sw = 0.2;
    ev("pass");
  } else if (S.ctl[p.team] >= 0 && T.length > 1) {
    const c = T.filter((q) => q !== p).sort((a, q) => dist(a, b) - dist(q, b));
    S.ctl[p.team] = c[0].i;
  }
}
function jump(p) {
  if (p.stun || p.dunk || p.hold) return;
  if (p.gnd || p.fx.flutter > 0) {
    p.vy = p.gnd ? 6.5 + stat(p, 1) * 0.18 : 5.4;
    p.gnd = false;
    ev("jump");
  }
}
function ent(p, k, x, z, l) {
  S.ent.push({ id: S.eid++, k, p, team: p.team, x, z, nx: p.dx, nz: p.dz, l, t: 0 });
}
var foeBall = (p, d, dy = 3) => {
  const q = S.b.own;
  return q && q.team !== p.team && dist(p, q) < d && Math.abs(q.y - p.y) < dy;
};
var faceBall = (p) => {
  face(p, S.b);
  return true;
};
var pressed = (p) => S.b.own === p && dist(near(p, opp(p)), p) < 2;
var HOOK = { inside: [1, 0.7], outside: [0.8, 0.6] };
var defended = (p, foes) => foes.some((q) => !q.stun && dist(q, p) < 1.9 && q.y + 2 > p.y);
function snowHook(p) {
  const b = S.b, h = hoopOf(p.team), d = hd(p), out = d > ARC, made = R() < HOOK[out ? "outside" : "inside"][defended(p, opp(p)) ? 1 : 0], [ux, uz] = to(p, hoop(p));
  p.ch = 0;
  p.mv = null;
  p.dx = ux;
  p.dz = uz;
  p.fx.hook = 0.6;
  if (p.gnd) {
    p.vy = 5;
    p.gnd = false;
  }
  b.own = null;
  b.x = p.x;
  b.z = p.z;
  b.y = p.y + 3.15;
  const o = made ? 0 : (R() < 0.5 ? -1 : 1) * (RR + 0.05);
  arcTo(b, h + ux * o, RY + (made ? 0 : 0.15), uz * o, 1.2 + d * 0.15);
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
function spinShot(p) {
  const d = hd(p);
  p.spins--;
  p.ch = 0;
  p.mv = null;
  p.mvc = SPIN.d;
  p.fx.spinj = SPIN.d;
  p.sj = { t: 0, pts: d > ARC ? 3 : 2, up: !p.gnd };
  p.vx *= 0.4;
  p.vz *= 0.4;
  ev("spin", S.pl.indexOf(p));
}
function spinStep(p, dt) {
  const b = S.b, n = p.sj, [ux, uz] = to(p, hoop(p));
  n.t += dt;
  p.dx = ux;
  p.dz = uz;
  const f = Math.exp(-5 * dt);
  p.vx *= f;
  p.vz *= f;
  if (!n.up && n.t >= SPIN.up) {
    n.up = true;
    p.vy = 6;
    p.gnd = false;
    ev("jump");
  }
  if (n.t < SPIN.d) return;
  const d = hd(p);
  p.sj = null;
  p.fx.spinj = p.fx.slith = 0;
  b.own = null;
  b.x = p.x;
  b.z = p.z;
  b.y = p.y + 3.1;
  arcTo(b, hoopOf(p.team), RY, 0, 1.1 + d * 0.16);
  b.no = p;
  b.noT = 0.5;
  b.last = p.team;
  b.fire = b.snow = false;
  b.spin = true;
  b.idle = 0;
  b.to = null;
  b.shot = { by: p, team: p.team, pts: n.pts, live: true, fire: false, hook: "in", spin: true, perfect: true, t: 0 };
  p.sw = 0.5;
  ev("shot", 1);
  ev("fb", S.pl.indexOf(p), p.spins ? "Spin shot, " + p.spins + " left" : "Spin shot, last one", 1);
}
var locked = (b) => b.shot && (b.shot.fire || b.shot.hook && b.shot.live);
var snatchable = (p) => S.b.shot && S.b.shot.live && S.b.shot.team !== p.team && !locked(S.b);
function leap(p) {
  const b = S.b, up = Math.max(0, b.vy), disc = b.vy * b.vy + 2 * GR * Math.max(0, b.y - RY - 0.1), ttr = (b.vy + Math.sqrt(disc)) / GR, d = clamp(Math.min(0.3, ttr - 0.05), 0.06, 0.3);
  p.fx.arm = 0;
  p.fx.snat = d;
  p.leap = { t: 0, d, x0: p.x, y0: p.y, z0: p.z, tx: clamp(b.x + b.vx * d, -CX, CX), tz: clamp(b.z + b.vz * d, -CZ, CZ), ty: Math.max(0.6, b.y + b.vy * d - GR * d * d / 2 - 2.95 * 1.1), bx: b.x + b.vx * d, bz: b.z + b.vz * d };
  p.gnd = false;
  p.ch = 0;
  face(p, { x: p.leap.tx, z: p.leap.tz });
  ev("leap", p.x, p.y, p.z);
}
var PW = {
  slink: { u(p) {
    p.fx.slith = 8;
    p.mvc = 0;
    p.spam = 0;
  }, ai: (p) => S.b.own === p && dist(near(p, opp(p)), p) < 6 },
  slack: { u(p) {
    p.fx.slith = 8;
    p.mvc = 0;
    p.spam = 0;
    if (p.spins) ev("call", p.spins + " spin shot" + (p.spins > 1 ? "s" : "") + " ready");
  }, ai: (p) => S.b.own === p && dist(near(p, opp(p)), p) < 7 },
  stretch: { quick: 1, u(p) {
    if (snatchable(p)) leap(p);
    else p.fx.arm = 1.4;
  }, ai: (p) => snatchable(p) || S.b.own && S.b.own.team !== p.team && S.b.own.ch > 0 },
  cinder: { u(p) {
    p.fx.heat = 8;
  }, ai: (p) => S.b.own === p && hd(p) < 15 },
  patch: { u(p) {
    p.fx.leaf = 25;
    p.had = S.b.own?.team === p.team;
    p.vx = p.dx * 13;
    p.vz = p.dz * 13;
  }, ai: (p) => S.b.own === p || S.b.own?.team === p.team },
  flurry: { needsBall: true, u: snowHook, ai: (p) => S.b.own === p && hd(p) < (defended(p, opp(p)) ? ARC : 11) },
  nugget: { u(p) {
    p.fx.flutter = 4;
    p.vy = 8;
    p.gnd = false;
  }, ai: (p) => !S.b.own && S.b.y > 2.8 && dist(S.b, p) < 3 },
  slick: { u(p) {
    if (foeBall(p, 6)) faceBall(p);
    p.fx.slide = 0.6;
    p.hit = /* @__PURE__ */ new Set();
  }, ai: (p) => foeBall(p, 4.5, 1) && faceBall(p) },
  bonk: { u(p) {
    if (foeBall(p, 6)) faceBall(p);
    p.fx.ram = 0.5;
    p.hit = /* @__PURE__ */ new Set();
  }, ai: (p) => foeBall(p, 4, 1) && faceBall(p) },
  ribbit: { u(p) {
    const b = S.b, q = b.own;
    face(p, b);
    const ok = q !== p && dist(b, p) < 15 && !(q && q.team === p.team) && !sure(q) && !locked(b);
    p.fx.tongue = 0.36;
    p.tx = ok ? b.x : p.x + p.dx * 5;
    p.tz = ok ? b.z : p.z + p.dz * 5;
    p.ty = ok ? b.y : p.y + 2.2;
    if (ok) {
      if (q) {
        q.ch = 0;
        q.dunk = q.mv = null;
      }
      give(p);
      ev("call", "Snatched");
    }
  }, ai: (p) => foeBall(p, 13, 5) || !S.b.own && !S.b.shot && dist(S.b, p) < 13 },
  boulder: { u(p) {
    p.vy = 8.5;
    p.gnd = false;
    p.fx.quake = 3;
  }, ai: (p) => foeBall(p, 5, 0.5) },
  inky: { u(p) {
    const o = S.b.own === p ? 0 : 1.5;
    ent(p, "ink", p.x + p.dx * o, p.z + p.dz * o, 5);
  }, ai: (p) => foeBall(p, 4, 3) },
  prickle: { u(p) {
    p.fx.spikes = 4;
  }, ai: (p) => pressed(p) || foeBall(p, 2, 1) },
  gizmo: { u(p) {
    p.fx.magnet = 3;
    const q = S.b.own;
    if (q && q.team !== p.team && dist(q, p) < 4.5 && !sure(q)) {
      loose((p.x - q.x) * 2, 5, (p.z - q.z) * 2, q);
      ev("call", "Yoink");
    }
  }, ai: (p) => foeBall(p, 4, 3) || !S.b.own && !S.b.shot },
  brrutus: { u(p) {
    const q = S.b.own && S.b.own.team !== p.team ? S.b.own : near(p, opp(p));
    if (dist(q, p) > 18) return;
    stun(q, 2.3);
    if (!q.stun) return;
    q.fx.ice = q.stun;
    ev("frost", q.x, q.y, q.z);
    ev("call", "Frozen");
  }, ai: (p) => foeBall(p, 10, 9) || pressed(p) },
  boo: { u(p) {
    const b = S.b, q = b.own;
    ev("puff", p.x, p.y, p.z);
    if (q === p) {
      const [x, z] = to(p, hoop(p)), d = Math.min(10, Math.max(0, hd(p) - 2));
      p.x += x * d;
      p.z += z * d;
      p.dx = x;
      p.dz = z;
    } else if (q && q.team === p.team) {
      p.x = hoopOf(p.team) - dirOf(p.team) * 3;
      p.z = 0;
    } else {
      const ox = q ? q.dx * 0.9 : 0, oz = q ? q.dz * 0.9 : 0;
      p.x = clamp(b.x + ox, -CX, CX);
      p.z = clamp(b.z + oz, -CZ, CZ);
      p.y = q ? q.y : clamp(b.y - 1.6, 0, 2);
      p.gnd = false;
      p.vy = 0;
      if (!sure(q) && !locked(b)) {
        if (q) {
          q.ch = 0;
          q.dunk = q.mv = null;
        }
        give(p);
        ev("call", "Boo");
      }
    }
    ev("puff", p.x, p.y, p.z);
  }, ai: (p) => foeBall(p, 30, 2) || S.b.own === p && hd(p) > 6 },
  tank: { u(p) {
    if (foeBall(p, 8)) faceBall(p);
    ent(p, "wall", clamp(p.x + p.dx * 1.5, -CX, CX), clamp(p.z + p.dz * 1.5, -CZ, CZ), 5);
  }, ai: (p) => foeBall(p, 4, 2) && faceBall(p) },
  ember: { u(p) {
    p.fx.fire = 7;
  }, ai: (p) => S.b.own === p && hd(p) < 14 },
  orbit: { u(p) {
    const q = S.b.own && S.b.own.team !== p.team ? S.b.own : near(p, opp(p)), [x, z] = to(q, p);
    ent(p, "hole", clamp(q.x + x * 1.6, -HX, HX), clamp(q.z + z * 1.6, -CZ, CZ), 2.8);
  }, ai: (p) => foeBall(p, 30, 9) },
  regal: { u(p) {
    if (S.b.own === p) startDunk(p, true);
    else {
      hit(p, 5.5).forEach((q) => {
        const [x, z] = to(p, q);
        stun(q, 1.4, x * 9, z * 9, 4);
      });
      ev("ring", p.x, p.z);
      ev("call", "Roar");
    }
  }, ai: (p) => S.b.own === p || foeBall(p, 4, 2) }
};
function power(p) {
  if (S.ph === "play" && S.b.own === p && canSpin(p)) return spinShot(p);
  if (p.sj) return;
  if (p.cd > 0 || p.stun || p.dunk || p.leap || p.hold || S.ph !== "play" || p.fx.leaf > 0 || PW[p.m.id].needsBall && S.b.own !== p) return;
  p.cd = p.m.cd;
  PW[p.m.id].u(p);
  ev("power", p.x, p.z);
}
function scored(t, pts, by, kind, perfect, id) {
  if (S.ph !== "play") return;
  S.score[t] += pts;
  if (by && by.team === t) by.pts += pts;
  S.ph = "dead";
  S.pt = 1.9;
  S.win = t;
  for (const p of S.pl) p.fx.leaf = p.fx.push = 0;
  if (by && by.fx.heat > 0) by.fx.heat = Math.min(12, by.fx.heat + 4);
  ev("score", t, kind || "", perfect ? 1 : 0);
  if (perfect && by && by.team === t && !by.stun) {
    by.fx.cel = 1.85;
    ev("green", S.pl.indexOf(by));
  }
  const dn = id && DB[id].name;
  ev("call", kind === "mega" ? "Royal " + dn.toLowerCase() : kind === "poster" ? "Poster, " + dn.toLowerCase() : kind === "dunk" ? dn : kind === "fire" ? "Fireball, +" + pts : kind === "hook" ? "Snow hook, " + pts + " points" : kind === "spin" ? "Spin shot, " + pts + " points" : perfect ? pts > 2 ? "Swish, 3 points" : "Swish" : pts > 2 ? "3 points" : "Bucket");
  if (S.ot) S.over = true;
}
var ZG = { paint: 1.25, mid: 1.1, corner: 1, three: 0.9, deep: 0.5, half: 0.2 };
function aim(p, D) {
  const w = shotWindow(p), g = clamp(D.green * (0.55 + stat(p, 2) * 0.065) * ZG[w.z] * (1 - 0.85 * w.con) * (p.fx.heat > 0 ? 2 : 1) * (p.mvg > 2.5 ? 0.8 : 1), 0.02, 0.85);
  if (p.fx.fire > 0 || R() < g) return w.c + rnd() * w.w * 0.5;
  const off = w.w + 0.012 + Math.abs(rnd()) * D.slop * (1 + w.con * 0.9) + R() * D.slop * 0.3;
  return clamp(w.c + off * (R() < 0.55 ? -1 : 1), 0.12, 1.17);
}
function think(p, dt) {
  if (S.dev?.freeze && p.team) return { mx: 0, mz: 0 };
  const b = S.b, I = { mx: 0, mz: 0 }, d = dirOf(p.team), H = hoop(p), q = b.own, T = S.teams[p.team], D = p.team && S.o.foe !== "friend" || S.o.auto ? S.D : DIFF.pro, foe = near(p, opp(p)), gap = dist(foe, p), A = p.ai;
  if (p.stun || p.dunk || p.hold || p.sj) return I;
  const per = (r) => R() < r * dt, go = (x, z, tol = 0.3) => {
    const ex = x - p.x, ez = z - p.z, l = hyp(ex, ez);
    if (l > tol) {
      const k2 = Math.min(1, l / 0.9);
      I.mx = ex / l * k2;
      I.mz = ez / l * k2;
    }
  };
  const spot = (r, a) => [H.x - d * r * Math.cos(a), clamp(r * Math.sin(a), -8.9, 8.9)];
  if (p.cd <= 0 && per(D.pw * (PW[p.m.id].quick ? 6 : 1.6)) && PW[p.m.id].ai(p)) I.power = 1;
  if (q === p && p.spins && canSpin(p) && per(D.pw * 0.45)) I.power = 1;
  if (q === p) {
    const hdist = hd(p);
    A.held = (A.held || 0) + dt;
    if (p.ch) {
      if (meter(p) >= A.rel) I.release = 1;
      return I;
    }
    if (!A.plan) {
      const s = stat(p, 2), drive = R() < (s > 7 ? 0.42 : 0.62);
      A.plan = drive ? "rim" : spot(pick([5.6, 9.2, 9.4, 9.3]), rnd() * 1.5);
      A.held = 0;
      A.wig = rnd();
    }
    const rim = A.plan === "rim", g2 = rim ? [H.x - d * 1.2, A.wig * 1.4] : A.plan, [hx, hz] = to(p, { x: g2[0], z: g2[1] }), [fx, fz] = to(p, foe), block = gap < 2.1 && fx * hx + fz * hz > 0.35 && !foe.stun && foe.beat <= 0;
    if (rim && canDunk(p) && (hdist < 2.6 || R() < 0.2)) {
      I.act = 1;
      I.mx = hx;
      I.mz = hz;
      return I;
    }
    const arrive = !rim && hyp(g2[0] - p.x, g2[1] - p.z) < 0.5, open = gap > 2.4 || foe.stun || foe.beat > 0;
    if (arrive || A.held > 5.5 && hdist < 11 || open && hdist < 9.6 && hdist > 4 && per(0.55 + (p.step > 0 ? 3 : 0)) || p.fx.fire > 0 && hdist < 12) {
      I.act = 1;
      A.rel = aim(p, D);
      return I;
    }
    go(g2[0], g2[1]);
    if (block) {
      const sx = -hz, sz = hx, w2 = Math.sin(S.time * 1.7 + p.i) > 0 ? 1 : -1;
      I.mx = I.mx * 0.55 + sx * w2 * 0.75;
      I.mz = I.mz * 0.55 + sz * w2 * 0.75;
      if (per(D.dr * 2.6 * (p.fx.slith > 0 ? 2.5 : 1))) {
        const r = R();
        I.dr = 1;
        if (r < 0.5) {
          I.mx = sx * w2;
          I.mz = sz * w2;
        } else if (r < 0.75) {
          I.mx = hx;
          I.mz = hz;
        } else if (r < 0.9) {
          I.mx = -hx;
          I.mz = -hz;
        } else I.mx = I.mz = 0;
      }
      if (T.length > 1 && per(1.1)) I.pass = 1;
    }
    return I;
  }
  if (!q) {
    const tf = (b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 2 * GR * Math.max(0, b.y - 0.8)))) / GR;
    let l = { x: clamp(b.x + b.vx * Math.min(tf, 1.2), -CX, CX), z: clamp(b.z + b.vz * Math.min(tf, 1.2), -CZ, CZ) };
    if (b.shot && b.shot.live) {
      const s = dirOf(b.shot.team);
      l = { x: hoopOf(b.shot.team) - s * (1.5 + p.i * 0.7), z: [0.4, -1.8, 1.8][p.i] * (p.team ? -1 : 1) };
    }
    const c = near(l, T.filter((z) => !z.stun));
    if (c === p || b.to === p || b.shot && b.shot.live) {
      go(l.x, l.z, 0.2);
      if (p.gnd && b.y > 2.7 && b.y < 4.5 && dist(b, p) < 1.1 && b.vy < 2 && per(7 * D.react + 2)) I.jump = 1;
    } else go(l.x - d * (3 + p.i * 1.5), l.z + (p.i % 2 ? 3.5 : -3.5), 0.8);
    return I;
  }
  if (q.team === p.team) {
    const o = T.filter((z2) => z2 !== q).indexOf(p), qa = Math.atan2(q.z, (H.x - q.x) * d);
    A.cut = (A.cut || 0) - dt;
    if (A.cut < -3 - p.i && per(0.35)) A.cut = 1.3;
    const a = clamp(qa + (o ? -1 : 1) * (qa > 0.4 ? -1.15 : qa < -0.4 ? 1.15 : 1.15) * (o && Math.abs(qa) > 0.4 ? 1.6 : 1), -1.45, 1.45), [x, z] = A.cut > 0 ? [H.x - d * 2.2, Math.sin(a) * 1.6] : spot(9.1, a);
    go(x, z, 0.6);
    I.look = q;
    return I;
  }
  const E = opp(p), own = { x: -H.x, z: 0 }, free = T.filter((z) => !z.stun);
  let man = E[p.i] || q;
  if (man !== q) {
    const g2 = T[q.i];
    if ((!g2 || g2.stun || g2.beat > 0) && near(q, free) === p) man = q;
  }
  const k = 1 - Math.exp(-D.lag * dt);
  A.gx = A.gx == null ? man.x : lerp(A.gx, man.x + man.vx * 0.12, k);
  A.gz = A.gz == null ? man.z : lerp(A.gz, man.z + man.vz * 0.12, k);
  const M = { x: A.gx, z: A.gz }, w = to(M, own), dh = dist(M, own), g = man === q ? dh > 13 ? 2.4 : dh > 9.5 ? 1.5 : 1.1 : Math.min(3, dh * 0.3);
  go(M.x + w[0] * Math.min(g, dh * 0.7), M.z + w[1] * Math.min(g, dh * 0.7), 0.2);
  I.look = man === q ? q : b;
  const dq = dist(p, q);
  if (man === q) {
    const B = p.m.big ? 1.5 : 1;
    if ((q.ch || q.dunk) && dq < (p.m.big ? 3.2 : 2.3) && p.gnd && per((q.dunk ? 8 : 5.5) * D.react * B)) I.jump = 1;
    if (dq < 1.5 && !q.ch && per(D.steal * 1.3)) I.act = 1;
  } else if ((q.dunk || p.m.big && q.ch) && dq < (p.m.big ? 3.4 : 2.6) && p.gnd && per(5 * D.react * (p.m.big ? 1.8 : 1))) I.jump = 1;
  return I;
}
var press = (k, a, on) => {
  if (on && !k[a]) k["e" + a] = 1;
  k[a] = on;
};
function human(k, p) {
  const I = { mx: k.mx || 0, mz: k.mz || 0 };
  for (const a of ["jump", "act", "pass", "power", "dr"]) if (k["e" + a]) {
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
  const q = S.b.own;
  if (q && q.team !== p.team && dist(p, q) < 3.6) I.look = q;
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
        b.vz = R() - 0.5;
        ev("whistle");
      }
      for (const p of S.pl) {
        const k = inputOf(p);
        if (k) k.ejump = k.eact = k.epass = k.epower = k.edr = 0;
      }
    }
  } else if (S.ph === "play") {
    S.time -= dt;
    if (S.time <= 0) {
      S.time = 0;
      if (!S.ot && !(b.shot && b.shot.live) && !(b.own && (b.own.dunk || b.own.sj))) {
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
    p.up = Math.max(0, (p.up || 0) - dt);
    for (const k2 of ["stun", "stl", "safe", "sw", "mvc", "beat", "burst", "step", "hold"]) p[k2] = Math.max(0, p[k2] - dt);
    p.spam = Math.max(0, p.spam - dt * 0.75);
    p.got += dt;
    if (live && !(p.fx.leaf > 0)) p.cd = Math.max(0, p.cd - dt);
    if (p.fx.push > 0 && b.own !== p) p.fx.push = 0;
    if (p.armed && !(p.fx.arm > 0) && !p.leap) p.cd = Math.min(p.cd, 2.5);
    p.armed = p.fx.arm > 0;
    if (p.armed && !p.stun && !p.dunk && live && snatchable(p)) {
      leap(p);
      p.armed = false;
    }
    if (p.fx.leaf > 0) {
      const o = b.own;
      if (o && o.team === p.team) p.had = true;
      else if (o && p.had) p.fx.leaf = 0;
    }
    const k = inputOf(p), I = live ? k ? human(k, p) : think(p, dt) : { mx: 0, mz: 0 };
    let il = hyp(I.mx, I.mz);
    if (il > 1) {
      I.mx /= il;
      I.mz /= il;
      il = 1;
    }
    p.ink = false;
    let spd = (4.7 + stat(p, 0) * 0.33) * (k ? 1 : p.team && S.o.foe !== "friend" ? S.D.spd : 0.95);
    if (b.own === p) spd *= 0.93;
    if (p.ch) spd *= 0.12;
    if (p.fx.flutter > 0) spd *= 1.2;
    if (p.fx.leaf > 0) spd *= 1.65;
    if (p.fx.push > 0) spd *= 1.6;
    if (p.burst > 0 && !p.mv) spd *= 1.28;
    if (p.beat > 0) spd *= 0.22;
    if (S.dev && k) {
      spd *= S.dev.spd;
      if (S.dev.inf) {
        p.cd = 0;
        if (p.m.id === "slack") p.spins = SPIN.uses;
      }
      if (S.dev.god) p.beat = 0;
    }
    for (const e of S.ent) if (e.k === "ink" && e.team !== p.team && dist(p, e) < 2.7 && p.y < 2) {
      p.ink = true;
      spd *= 0.3;
    }
    if (p.stun) {
      const f = Math.exp(-3.5 * dt);
      p.vx *= f;
      p.vz *= f;
    } else if (p.sj) {
      if (b.own === p) spinStep(p, dt);
      else {
        p.sj = null;
        p.fx.spinj = 0;
      }
    } else if (!p.dunk && !p.leap) {
      if (I.power) power(p);
      if (I.jump) jump(p);
      if (I.dr) dribble(p, I.mx, I.mz);
      if (I.act) act(p);
      if (I.pass) pass(p, I.mx, I.mz);
      if (p.ch && b.own === p && (I.release || meter(p) > 1.18)) shoot(p);
      if (p.ch) {
        const j = JB[p.load.js];
        p.chT += dt;
        if (!p.hop && p.gnd && p.chT > j.dur * 0.22) {
          p.hop = true;
          p.vy = 4.6 * Math.sqrt(j.hop);
          p.gnd = false;
          if (j.drift) {
            const [x, z] = to(p, hoop(p));
            p.vx += x * j.drift;
            p.vz += z * j.drift;
          }
        }
      }
      if (p.mv) {
        const m = p.mv;
        m.t += dt;
        const u = m.t / m.d, f = m.k === "hesi" ? 1 : 1 - 0.35 * u;
        p.vx = m.vx * f;
        p.vz = m.vz * f;
        if (u >= 1) p.mv = null;
      } else if (!p.dunk) {
        const ac = (p.gnd ? 44 : p.fx.push > 0 ? 24 : 9) * (p.fx.leaf > 0 || p.fx.push > 0 ? 1.5 : 1) * dt, ex = I.mx * spd - p.vx, ez = I.mz * spd - p.vz, l = hyp(ex, ez);
        if (p.gnd || il > 0.1) {
          const c = Math.min(1, ac / (l || 1));
          p.vx += ex * c;
          p.vz += ez * c;
        }
      }
      let fx = 0, fz = 0;
      if (p.ch) {
        [fx, fz] = to(p, hoop(p));
      } else if (I.look && b.own !== p) {
        [fx, fz] = to(p, I.look);
      } else if (il > 0.15 && !(p.mv && p.mv.k === "step")) {
        fx = I.mx / il;
        fz = I.mz / il;
      } else if (b.own === p && il <= 0.15) {
        [fx, fz] = to(p, hoop(p));
      }
      if (fx || fz) {
        const a = Math.atan2(p.dz, p.dx), t = Math.atan2(fz, fx);
        let e = t - a;
        e = Math.atan2(Math.sin(e), Math.cos(e));
        const n = a + clamp(e, -14 * dt, 14 * dt);
        p.dx = Math.cos(n);
        p.dz = Math.sin(n);
      }
    }
    if (p.fx.slide > 0) {
      p.vx = p.dx * 13;
      p.vz = p.dz * 13;
    }
    if (p.fx.ram > 0) {
      p.vx = p.dx * 12;
      p.vz = p.dz * 12;
    }
    if (p.fx.slide > 0 || p.fx.ram > 0) {
      for (const q of opp(p)) if (!p.hit.has(q) && dist(q, p) < 1.2 && Math.abs(q.y - p.y) < 1.3) {
        p.hit.add(q);
        const had = b.own === q, ram = p.fx.ram > 0, f = ram ? 10 : 3;
        stun(q, ram ? 1.5 : 1.2, p.dx * f, p.dz * f, ram ? 4 : 2.5);
        if (!q.stun) continue;
        ev("hit", q.x, q.y, q.z);
        ev("call", ram ? "Bonk" : "Wipeout");
        if (had && !ram) give(p);
      }
    }
    if (p.fx.slide > 0 && !b.own && !b.shot && dist(b, p) < 1.2 && b.y < 1.6) give(p);
    if (p.fx.spikes > 0) {
      for (const q of opp(p)) if (!q.stun && dist(q, p) < 1.2 && Math.abs(q.y - p.y) < 1.5) {
        const [x, z] = to(p, q);
        stun(q, 1, x * 7, z * 7, 3);
        if (q.stun) ev("hit", q.x, q.y, q.z);
      }
    }
    if (p.leap) {
      const n = p.leap;
      n.t += dt;
      const u = clamp(n.t / n.d, 0, 1), s = 1 - (1 - u) ** 2;
      p.x = lerp(n.x0, n.tx, s);
      p.z = lerp(n.z0, n.tz, s);
      p.y = lerp(n.y0, n.ty, s);
      p.vx = p.vy = p.vz = 0;
      p.gnd = false;
      if (u >= 1 || !snatchable(p)) {
        const ok = snatchable(p);
        p.leap = null;
        p.fx.snat = 0;
        if (ok) {
          give(p);
          p.blk++;
          p.safe = 1.1;
          p.fx.push = 3.8;
          p.vx = dirOf(p.team) * 8;
          p.dx = dirOf(p.team);
          p.dz = 0;
          p.vy = -1;
          ev("call", "Snatch block");
          ev("block");
          ev("snatch", p.x, p.y + 2.9, p.z);
        }
      }
    } else if (p.dunk) {
      const n = p.dunk, a = DB[n.id];
      n.t += dt;
      const u = clamp(n.t / n.d, 0, 1), s = u < 0.9 ? u / 0.9 : 1;
      p.x = lerp(n.x0, n.tx, s);
      p.z = lerp(n.z0, n.tz, s);
      p.y = lerp(n.y0, n.ty, s) + Math.sin(u * PI2) * (a.h + (n.mega ? 0.6 : 0));
      p.vx = p.vy = p.vz = 0;
      if (!n.mega) {
        for (const q of opp(p)) if (p.dunk && !q.gnd && !q.stun && !n.tried.has(q) && u > 0.15 && u < 0.92 && dist(q, p) < (q.m.big ? 1.9 : 1.25) && Math.abs(q.y - p.y) < 1.7) {
          n.tried.add(q);
          if (R() < clamp(0.52 + (q.m.big ? 0.12 : 0) + (stat(q, 3) - stat(p, 3)) * 0.035, 0.15, 0.8) * (1 - a.pow)) {
            loose(-p.dx * 6, 4, -p.dz * 6);
            q.blk++;
            q.sw = 0.4;
            ev("call", "Rejected");
            ev("block");
            p.stun = 0.4;
            p.stun0 = 0.4;
          }
        }
      }
      if (p.dunk && u >= 1) {
        const post = !n.mega && opp(p).filter((q) => !q.stun && dist(q, p) < 1.7);
        b.own = null;
        b.x = hoopOf(p.team);
        b.z = 0;
        b.y = RY - 0.25;
        b.vx = b.vz = 0;
        b.vy = -8;
        b.no = p;
        b.noT = 0.8;
        b.shot = null;
        p.dunk = null;
        p.hold = a.hang || 0.08;
        p.sw = 0.4;
        p.flair += a.fl;
        if (S.ph === "play") scored(p.team, n.pts, p, n.mega ? "mega" : post.length && n.tried.size ? "poster" : "dunk", false, n.id);
        if (post.length) post.forEach((q) => {
          const [x, z] = to(p, q);
          stun(q, 1.3, x * 4, z * 4, 2);
        });
        if (n.mega) hit(p, 5).forEach((q) => {
          const [x, z] = to(p, q);
          stun(q, 1.2, x * 6, z * 6, 3);
        });
      }
    } else if (p.hold > 0) {
      p.vx = p.vy = p.vz = 0;
      p.gnd = false;
    } else {
      let g = GR;
      if (p.fx.flutter > 0 && p.vy < 0) g *= 0.3;
      if ((p.ch || p.sj) && p.vy < 1.5) g *= 0.55;
      p.vy -= g * dt;
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      if (p.y <= 0) {
        if (!p.gnd && p.fx.quake > 0) {
          p.fx.quake = 0;
          hit(p, 6.5).filter((q) => q.y < 0.5).forEach((q) => stun(q, 1.6, 0, 0, 2.5));
          ev("quake", p.x, p.z);
          ev("call", "Quake");
        }
        p.y = 0;
        p.vy = 0;
        p.gnd = true;
      } else if (p.y > 0) p.gnd = false;
    }
    p.x = clamp(p.x, -CX, CX);
    p.z = clamp(p.z, -CZ, CZ);
    for (const e of S.ent) if (e.k === "wall" && e.team !== p.team && !p.dunk && p.y < 3) {
      const n = (p.x - e.x) * e.nx + (p.z - e.z) * e.nz, t = -(p.x - e.x) * e.nz + (p.z - e.z) * e.nx;
      if (Math.abs(n) < 0.85 && Math.abs(t) < 2.4) {
        const o = sgn(n) * 0.85 - n;
        p.x += e.nx * o;
        p.z += e.nz * o;
      }
    }
  }
  for (const p of S.teams[0]) for (const q of S.teams[1]) {
    let x = q.x - p.x, z = q.z - p.z;
    const l = hyp(x, z);
    if (l < 0.82 && Math.abs(q.y - p.y) < 1.5 && !p.dunk && !q.dunk && !p.stun && !q.stun && !p.hold && !q.hold) {
      if (l < 0.01) {
        x = 1;
        z = 0;
      } else {
        x /= l;
        z /= l;
      }
      const slip = p.mv || q.mv ? 0.3 : 1, o = (0.82 - l) * 0.5 * slip, w = stat(q, 3) / (stat(p, 3) + stat(q, 3));
      p.x -= x * o * w * 2;
      p.z -= z * o * w * 2;
      q.x += x * o * (1 - w) * 2;
      q.z += z * o * (1 - w) * 2;
    }
  }
  for (const T of S.teams) for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const x = T[j].x - T[i].x, z = T[j].z - T[i].z, l = hyp(x, z) || 0.01;
    if (l < 0.95) {
      const o = (0.95 - l) * 0.1 / l;
      T[i].x -= x * o;
      T[i].z -= z * o;
      T[j].x += x * o;
      T[j].z += z * o;
    }
  }
  for (const e of S.ent) {
    e.l -= dt;
    e.t += dt;
    if (e.k === "hole") {
      let fl = false;
      for (const q of opp(e.p)) if (!sure(q) && dist(q, e) < 8) {
        const [x, z] = to(q, e), m = Math.min(6 * dt, dist(q, e));
        q.x += x * m;
        q.z += z * m;
        if (b.own === q && dist(q, e) < 1) {
          loose(0, 0, 0, q);
          q.stun = 0.8;
          fl = true;
        }
      }
      if (!b.own && !b.shot && !b.to && dist(b, e) < 5) fl = true;
      if (fl && !b.own) {
        const p = e.p, d = dist(p, b), t = 0.25 + d / 19;
        b.vx = (p.x - b.x) / t;
        b.vz = (p.z - b.z) / t;
        b.vy = (p.y + 1.6 - b.y) / t + GR * t / 2;
        b.to = p;
        b.last = p.team;
      }
    }
  }
  S.ent = S.ent.filter((e) => e.l > 0);
  ballStep(dt / 2, live);
  ballStep(dt / 2, S.ph === "play");
}
function heldLocal(p) {
  const h = p.handS ?? -1;
  if (p.mv) {
    const m = p.mv, u = clamp(m.t / m.d, 0, 1), s = lerp(m.h0, h, u * u * (3 - 2 * u)), y = 0.26 + Math.abs(Math.cos(PI2 * u)) * 0.72;
    if (m.k === "cross") return [0.52, y, s * 0.4];
    if (m.k === "behind") return [0.3 - 0.68 * Math.sin(PI2 * u), y, s * 0.4];
    if (m.k === "tween") return [0.28 - 0.3 * Math.sin(PI2 * u), y * 0.85, s * 0.36];
    if (m.k === "spin") return [0.4, 1.2, s * 0.22];
    if (m.k === "step") return [0.42, y, s * 0.38];
    return [0.45, 0.95 + 0.35 * Math.sin(PI2 * u), h * 0.42];
  }
  if (!p.gnd && p.fx.push > 0) return [0.2, 2.85, 0];
  if (p.gnd && !p.stun) {
    const run = hyp(p.vx, p.vz) > 0.6, s = Math.abs(Math.cos(p.dr * (run ? 1 : 0.9)));
    return [run ? 0.5 : 0.32, BR + 0.02 + s * (run ? 1.02 : 0.95), h * (run ? 0.36 : 0.44)];
  }
  return [0.4, 1.7, h * 0.1];
}
function ballStep(dt, live) {
  const b = S.b;
  b.noT -= dt;
  if (b.noT <= 0) b.no = null;
  if (b.own) {
    const p = b.own;
    b.vx = p.vx;
    b.vz = p.vz;
    b.vy = 0;
    b.idle = 0;
    const o = p.dr;
    p.dr = o + dt * (hyp(p.vx, p.vz) > 0.6 ? 6.6 : 5.4);
    let l = heldLocal(p);
    if (p.ch) l = [0.2, 1.4 + Math.min(1, meter(p)) * 1.55, 0];
    if (p.sj) l = [0.2, 1.4 + p.sj.t / SPIN.d * 1.6, 0];
    if (p.dunk) l = [0.3, 2.8, 0];
    if (p.gnd && !p.ch && !p.sj && Math.floor(o / PI2 + 0.5) !== Math.floor(p.dr / PI2 + 0.5)) ev("bounce", 3);
    b.x = p.x + p.dx * l[0] + p.dz * l[2];
    b.z = p.z + p.dz * l[0] - p.dx * l[2];
    b.y = p.y + l[1];
    return;
  }
  if (S.ph === "ready") return;
  b.idle += dt;
  if (b.idle > 7 && live) return tip();
  const py = b.y;
  b.vy -= GR * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.z += b.vz * dt;
  if (b.shot) b.shot.t += dt;
  const mag = S.pl.find((p) => p.fx.magnet > 0 && !p.stun);
  if (mag && !locked(b) && !(b.shot && b.shot.team === mag.team) && b.to?.team !== mag.team) {
    const x = mag.x - b.x, y = mag.y + 1.5 - b.y, z = mag.z - b.z, L = hyp(x, y, z) || 1;
    b.vx += x / L * 70 * dt;
    b.vz += z / L * 70 * dt;
    b.vy += (y / L * 42 + 10) * dt;
    b.vx *= 0.992;
    b.vz *= 0.992;
    if (b.shot) b.shot.t = 9;
  }
  if (b.y < BR) {
    b.y = BR;
    if (b.vy < -1.5) ev("bounce", +(-b.vy).toFixed(1));
    b.vy = Math.abs(b.vy) * 0.72;
    if (b.vy < 0.8) b.vy = 0;
    b.vx *= 0.9;
    b.vz *= 0.9;
    b.shot = b.to = null;
    b.fire = b.snow = b.spin = false;
  }
  if (Math.abs(b.x) > WX - BR) {
    b.x = sgn(b.x) * (WX - BR);
    b.vx *= -0.6;
  }
  if (Math.abs(b.z) > WZ - BR) {
    b.z = sgn(b.z) * (WZ - BR);
    b.vz *= -0.6;
  }
  for (const e of S.ent) if (e.k === "wall" && b.last !== e.team && !locked(b) && b.y < 4.3) {
    const n = (b.x - e.x) * e.nx + (b.z - e.z) * e.nz, t = -(b.x - e.x) * e.nz + (b.z - e.z) * e.nx;
    if (Math.abs(n) < 0.65 && Math.abs(t) < 2.3) {
      const vn = b.vx * e.nx + b.vz * e.nz, o = sgn(n) * 0.67 - n;
      b.x += e.nx * o;
      b.z += e.nz * o;
      b.vx -= 1.6 * vn * e.nx;
      b.vz -= 1.6 * vn * e.nz;
      if (b.shot) {
        b.shot = null;
        ev("call", "Denied");
        ev("block");
      }
    }
  }
  for (const s of [-1, 1]) {
    const h = s * HX, free = b.shot && (b.shot.fire || b.shot.hook === "in");
    if (Math.abs(b.x - h) > 2.5 || Math.abs(b.z) > 2.5) continue;
    const X = b.x - h;
    if (!free && b.y > RY - 0.15 && b.y < RY + 1.3 && Math.abs(b.z) < BW && Math.abs(b.x - s * BRD) < BR + 0.05) {
      const d = sgn(b.x - b.vx * dt - s * BRD || -s);
      b.x = s * BRD + d * (BR + 0.06);
      if (b.vx * d < 0) b.vx *= -0.58;
      if (b.shot) b.shot.live = false;
      ev("rim", 0);
    }
    const r = hyp(X, b.z);
    if (!free && r > 0.01) {
      const cx = X / r * RR, cz = b.z / r * RR, dx = X - cx, dy = b.y - RY, dz = b.z - cz, L = hyp(dx, dy, dz), m = BR + 0.025;
      if (L < m && L > 0) {
        const nx = dx / L, ny = dy / L, nz = dz / L, vn = b.vx * nx + b.vy * ny + b.vz * nz;
        b.x = h + cx + nx * (m + 4e-3);
        b.y = RY + ny * (m + 4e-3);
        b.z = cz + nz * (m + 4e-3);
        if (vn < 0) {
          b.vx -= 1.5 * vn * nx;
          b.vy -= 1.5 * vn * ny;
          b.vz -= 1.5 * vn * nz;
          b.vx += (R() - 0.5) * 0.4;
          b.vz += (R() - 0.5) * 0.4;
          if (vn < -1.5) ev("rim", 1);
        }
        if (b.shot) b.shot.live = false;
      }
    }
    if (live && py >= RY && b.y < RY && b.vy < 0 && hyp(b.x - h, b.z) < RR - 0.02) {
      if (b.shot?.hook === "out") {
        b.y = RY + 0.03;
        b.vy = 2.6;
        b.vx = -s * (1.6 + R() * 1.5);
        b.vz = (R() - 0.5) * 3;
        b.shot.live = false;
        ev("rim", 1);
        continue;
      }
      const t = s > 0 ? 0 : 1, o = b.shot;
      b.vx *= 0.12;
      b.vz *= 0.12;
      b.vy = -4;
      b.shot = null;
      b.no = null;
      scored(t, o && o.team === t ? o.pts : 2, o && o.by, o && o.fire ? "fire" : o && o.spin ? "spin" : o && o.hook ? "hook" : "", o && o.perfect && o.live);
      return;
    }
  }
  if (b.shot && b.shot.live && b.shot.t > 2.8) b.shot.live = false;
  if (!live) return;
  for (const p of S.pl) {
    if (p === b.no || p.stun || p.dunk || p.hold || p.leap) continue;
    const d = dist(b, p), dy = b.y - (p.y + 1.5);
    if (b.shot && b.shot.live) {
      if (p.team === b.shot.team || p.gnd || locked(b)) continue;
      if (p.leap) continue;
      const big = p.m.big;
      if ((b.vy > 0 || b.y < (big ? 3.7 : 3.1)) && d < (big ? 1.5 : 0.85) && Math.abs(dy) < (big ? 2.3 : 1.75)) {
        const o = dirOf(b.shot.team);
        b.vx = -o * (5 + R() * 3);
        b.vz = (R() - 0.5) * 6;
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
    const rch = b.to ? b.to === p ? 1.15 : p.team === b.to.team ? 0 : 0.62 : p.m.big ? 1.2 : 0.95;
    if (hyp(d, dy * 0.62) < rch) {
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
  return [...s.pl].sort((p, q) => q.pts * 2 + q.blk + q.ste + q.ank - p.pts * 2 - p.blk - p.ste - p.ank)[0];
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
    p: s.pl.map((p) => [r2(p.x), r2(p.y), r2(p.z), r2(p.vx), r2(p.vy), r2(p.vz), r2(p.dx), r2(p.dz), p.gnd ? 1 : 0, r2(p.stun), r2(p.stun0), p.ch, r2(p.chT), r2(p.cd), p.dunk ? [DK.indexOf(p.dunk.id), r2(p.dunk.t / p.dunk.d), p.dunk.mega ? 1 : 0] : 0, p.mv ? [MK.indexOf(p.mv.k), r2(p.mv.t / p.mv.d), p.mv.h0] : 0, p.handS ?? -1, r2(p.sw), r2(p.hold), r2(p.dr % (PI2 * 20)), FX.map((k) => r2(p.fx[k] || 0)), r2(p.tx), r2(p.ty), r2(p.tz), p.ink ? 1 : 0, r2(p.step), r2(p.got > 9 ? 9 : p.got), r2(p.mvg || 0), r2(p.beat), p.pts, p.blk, p.ste, p.spins]),
    b: [r2(b.x), r2(b.y), r2(b.z), r2(b.vx), r2(b.vy), r2(b.vz), b.own ? s.pl.indexOf(b.own) : -1, b.fire ? 1 : b.snow ? 2 : b.spin ? 3 : 0],
    e: s.ent.map((e) => [e.id, e.k, r2(e.x), r2(e.z), r2(e.l), r2(e.t), e.team, r2(e.nx), r2(e.nz)])
  };
}

// src/devauth.js
var SALT = "bfe9c5e75a85c78281efa212";
var HASH = "134bd0e91c7e749caf3485562dd5d3d1673d3fff03c178abdfd313ac7f23aff5";
var ROUNDS = 3e4;
var K = [];
var H0 = [];
{
  let n = 2, c = 0;
  const f = (x) => (x - Math.floor(x)) * 4294967296 | 0;
  while (c < 64) {
    let p = true;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) {
      p = false;
      break;
    }
    if (p) {
      if (c < 8) H0.push(f(Math.sqrt(n)));
      K.push(f(Math.cbrt(n)));
      c++;
    }
    n++;
  }
}
var W = new Int32Array(64);
function sha256(bytes) {
  const l = bytes.length, N = ((l + 8 >> 6) + 1) * 64, m = new Uint8Array(N);
  m.set(bytes);
  m[l] = 128;
  const dv = new DataView(m.buffer);
  dv.setUint32(N - 4, l * 8);
  dv.setUint32(N - 8, Math.floor(l / 536870912));
  const h = H0.slice();
  for (let o2 = 0; o2 < N; o2 += 64) {
    for (let i = 0; i < 16; i++) W[i] = dv.getInt32(o2 + i * 4);
    for (let i = 16; i < 64; i++) {
      const a2 = W[i - 15], b2 = W[i - 2];
      W[i] = W[i - 16] + ((a2 >>> 7 | a2 << 25) ^ (a2 >>> 18 | a2 << 14) ^ a2 >>> 3) + W[i - 7] + ((b2 >>> 17 | b2 << 15) ^ (b2 >>> 19 | b2 << 13) ^ b2 >>> 10) | 0;
    }
    let [a, b, c, d, e, f, g, k] = h;
    for (let i = 0; i < 64; i++) {
      const t = k + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + K[i] + W[i] | 0, u = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c) | 0;
      k = g;
      g = f;
      f = e;
      e = d + t | 0;
      d = c;
      c = b;
      b = a;
      a = t + u | 0;
    }
    [a, b, c, d, e, f, g, k].forEach((v, i) => h[i] = h[i] + v | 0);
  }
  const out = new Uint8Array(32), o = new DataView(out.buffer);
  h.forEach((v, i) => o.setInt32(i * 4, v));
  return out;
}
var hex = (b) => [...b].map((v) => v.toString(16).padStart(2, "0")).join("");
async function hashOf(pw, salt = SALT) {
  const e = new TextEncoder(), s = e.encode(salt);
  let h = sha256(e.encode(salt + "\0" + pw));
  const b = new Uint8Array(32 + s.length);
  b.set(s, 32);
  for (let i = 0; i < ROUNDS; i++) {
    b.set(h);
    h = sha256(b);
    if (i % 600 === 599) await new Promise((r) => setTimeout(r, 0));
  }
  return hex(h);
}
var sameText = (a, b) => {
  a = String(a);
  b = String(b);
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
};
var checkPassword = async (pw) => typeof pw === "string" && pw.length < 200 && sameText(await hashOf(pw), HASH);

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
var KEYS = /* @__PURE__ */ new Set(["jump", "act", "pass", "power", "dr"]);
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
  return { name: String(o.name ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 14) || "Player", id: typeof o.id === "string" && Object.hasOwn(BY, o.id) ? o.id : "nugget", size: [1, 2, 3].includes(o.size) ? o.size : 1, load: cleanLoad(o.load) };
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
      return { id: p.id, name: p.name, lvl: LEVEL, load: p.load, hum: p.inp };
    }
    const free = ROSTER.filter((m2) => !used.has(m2.id)), m = free[Math.random() * free.length | 0];
    used.add(m.id);
    return { id: m.id, name: m.name + " (CPU)", lvl: LEVEL, load: randomLoad(LEVEL) };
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
    p.sock.emit("end", { sc: m.score, mvp: { id: b.m.id, name: b.name, pts: b.pts, blk: b.blk, ste: b.ste, ank: b.ank } });
  }
  r.pub = false;
  clearTimeout(r.timer);
  r.startAt = null;
  tell(r);
}
var born = Date.now();
var cost = 0;
var fails = 0;
setInterval(() => {
  fails = 0;
}, 6e4).unref();
var status = () => ({
  up: Math.round((Date.now() - born) / 1e3),
  mem: Math.round(process.memoryUsage().rss / 1048576),
  cost: Math.round(cost * 100) / 100,
  online: io.engine.clientsCount,
  rooms: [...rooms.values()].map((r) => ({ code: r.code, pub: r.pub, size: r.size, live: !!r.match, time: r.match ? Math.ceil(r.match.time) : 0, score: r.match ? r.match.score : null, players: r.players.map((p) => ({ sid: p.sock.id, name: p.name, id: p.id, team: p.team })) }))
});
var DEV = {
  say(d) {
    const t = String(d.text ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 160);
    if (t) io.emit("say", t);
  },
  kick(d) {
    const s = io.sockets.sockets.get(String(d.sid));
    if (s) {
      s.emit("closed", "You were removed from the room.");
      leave(s);
    }
  },
  end(d) {
    const r = rooms.get(String(d.code));
    if (r?.match) r.match.ph = "over";
  },
  time(d) {
    const r = rooms.get(String(d.code));
    if (r?.match && Number.isFinite(d.add)) r.match.time = Math.max(1, Math.min(600, r.match.time + d.add));
  },
  close(d) {
    const r = rooms.get(String(d.code));
    if (r) for (const p of [...r.players]) {
      p.sock.emit("closed", "This room was closed.");
      leave(p.sock);
    }
  }
};
io.on("connection", (sock) => {
  let budget = 140;
  const refill = setInterval(() => budget = 140, 1e3);
  const on = (ev2, f) => sock.on(ev2, (...a) => {
    if (--budget < 0) return;
    try {
      const r = f(...a);
      r?.catch?.((e) => console.error(ev2, e.message));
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
  on("load", (l) => {
    const r = sock.data.room, p = sock.data.p;
    if (r && !r.match) p.load = cleanLoad(l);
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
  on("m", (x, z) => {
    const p = sock.data.p;
    if (!p?.body || !Number.isFinite(x) || !Number.isFinite(z)) return;
    const l = Math.max(1, Math.hypot(x, z));
    p.inp.mx = x / l;
    p.inp.mz = z / l;
  });
  on("dev", async (op, d, done) => {
    const reply = typeof done === "function" ? done : () => {
    };
    if (op === "login") {
      if (sock.data.busy || fails >= 20 || (sock.data.fails || 0) >= 5) return reply({ ok: false, wait: true });
      sock.data.busy = true;
      const pw = d?.pw, ok = typeof pw === "string" && (process.env.DEV_PASSWORD ? sameText(pw, process.env.DEV_PASSWORD) : await checkPassword(pw));
      sock.data.busy = false;
      if (!ok) {
        fails++;
        sock.data.fails = (sock.data.fails || 0) + 1;
      } else sock.data.fails = 0;
      sock.data.dev = ok;
      return reply({ ok });
    }
    if (!sock.data.dev) return reply({ ok: false });
    if (Object.hasOwn(DEV, op)) DEV[op](d && typeof d === "object" ? d : {});
    reply({ ok: true, status: status() });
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
  const t0 = performance.now();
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
  cost = cost * 0.98 + (performance.now() - t0) * 0.02;
}, 1e3 / 60);
http.listen(PORT, () => console.log(`Mascotball is running at http://localhost:${PORT}`));
