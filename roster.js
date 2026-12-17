// Every mascot's rules data. Used by the browser and by the server.
// st = speed, jump, shooting, strength
export const ROSTER = [
  { id:'nugget',  name:'Nugget',     kind:'Chick',   rar:'common', st:[7,8,5,3],  cd:9,  pow:'Big flap',      txt:'Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds.' },
  { id:'slick',   name:'Slick',      kind:'Penguin', rar:'common', st:[8,5,6,4],  cd:8,  pow:'Belly slide',   txt:'Dives across the court, takes out anyone in the way and comes up with the ball.' },
  { id:'bonk',    name:'Bonk',       kind:'Ram',     rar:'common', st:[6,5,4,9],  cd:8,  pow:'Headbutt',      txt:'Charges horns first, flattening opponents and knocking the ball loose.' },
  { id:'ribbit',  name:'Ribbit',     kind:'Frog',    rar:'common', st:[5,9,6,3],  cd:9,  pow:'Tongue snatch', txt:'Whips out the costume tongue and pulls the ball in from up to half a court away.' },
  { id:'boulder', name:'Boulder',    kind:'Golem',   rar:'rare',   st:[3,4,5,10], cd:12, pow:'Quake slam',    txt:'Leaps up and stomps the court. Every grounded opponent nearby falls over.' },
  { id:'inky',    name:'Inky',       kind:'Octopus', rar:'rare',   st:[6,6,7,5],  cd:11, pow:'Ink smoke',     txt:'Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim.' },
  { id:'prickle', name:'Prickle',    kind:'Cactus',  rar:'rare',   st:[4,5,9,6],  cd:11, pow:'Spike armour',  txt:'Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball.' },
  { id:'gizmo',   name:'Gizmo',      kind:'Robot',   rar:'rare',   st:[6,4,8,6],  cd:12, pow:'Ball magnet',   txt:'Rips the ball from anyone close, then pulls loose balls in for 3 seconds.' },
  { id:'brrutus', name:'Brrutus',    kind:'Yeti',    rar:'epic',   st:[5,6,7,9],  cd:12, pow:'Deep freeze',   txt:'Locks the closest opponent in a block of ice for over 2 seconds.' },
  { id:'boo',     name:'Boo',        kind:'Ghost',   rar:'epic',   st:[8,7,7,3],  cd:10, pow:'Vanish',        txt:'With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it.' },
  { id:'tank',    name:'Tank',       kind:'Turtle',  rar:'epic',   st:[4,4,8,9],  cd:13, pow:'Shell wall',    txt:'Plants a giant shell for 5 seconds. Opponents and their shots bounce off it.' },
  { id:'ember',   name:'Ember',      kind:'Dragon',  rar:'legend', st:[7,8,9,7],  cd:12, pow:'Fireball',      txt:'Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra.' },
  { id:'orbit',   name:'Orbit',      kind:'Alien',   rar:'legend', st:[6,8,10,5], cd:14, pow:'Black hole',    txt:'Opens a black hole that drags opponents in and flings the ball back to Orbit.' },
  { id:'regal',   name:'King Regal', kind:'Lion',    rar:'legend', st:[7,9,7,9],  cd:13, pow:'Royal slam',    txt:'Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near.' },
  { id:'patch',   name:'Patch',      kind:'Scarecrow', rar:'legend', st:[8,7,8,6], cd:13, pow:'Leaf dash',    txt:'Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession.' },
  { id:'flurry',  name:'Flurry',     kind:'Snowman', rar:'legend', st:[5,6,9,8],  cd:12, pow:'Snow hook',     txt:'Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside.' }
];
export const BY = Object.fromEntries(ROSTER.map(m => [m.id, m]));
export const RAR = { common:['Common','#5d6b78'], rare:['Rare','#1f6fb2'], epic:['Epic','#8b3a9c'], legend:['Legendary','#b5730a'] };
export const RK = ['common','rare','epic','legend'];
