// The human inside: body, kit, skeleton and movement. Everything is sculpted once and shared by all players.
import * as THREE from 'three';
import { sculpt, shells, e, cap } from './sdf.js';
import { furMat, grain, std, phys, tex } from './materials.js';
import { heldBall } from './logic.js';
const PI=Math.PI,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// joints in rest pose, arms hanging 22 degrees out
const A=.38,sa=Math.sin(A),ca=Math.cos(A),U=.37,FA=.34,TH=.575,SH=.545,HIP=1.265;
const SX=.325,SY=1.985,el=[SX+U*sa,SY-U*ca,0],wr=[el[0]+FA*sa,el[1]-FA*ca,0],ha=d=>[wr[0]+d*sa,wr[1]-d*ca];
export const B={hips:0,chest:1,head:2,uaL:3,faL:4,hL:5,uaR:6,faR:7,hR:8,thL:9,shL:10,ftL:11,thR:12,shR:13,ftR:14};
const J=[[0,1.34,0],[0,1.62,0],[0,2.2,.02],[SX,SY,0],el,[wr[0],wr[1],0],[-SX,SY,0],[-el[0],el[1],0],[-wr[0],wr[1],0],[.135,HIP,0],[.15,HIP-TH,.01],[.155,HIP-TH-SH,-.02],[-.135,HIP,0],[-.15,HIP-TH,.01],[-.155,HIP-TH-SH,-.02]],PAR=[-1,0,1,1,3,4,1,6,7,0,9,10,0,12,13];
const both=f=>[...f(1,0),...f(-1,3)]; // side, bone offset
const NB=15;let K=null;
const wob=(a,b)=>(x,y,z)=>(Math.sin(x*b+y*b*.6)*Math.sin(y*b*.8-z*b*.7)+Math.sin(y*b*1.7+x*b*1.1)*.5)*a;
export function kit(){if(K)return K;K={};
  const k=.06,skin='#ffffff';
  // legs and neck
  K.skin=sculpt([...both((s,o)=>[cap([s*.135,HIP,0],[s*.15,.72,.015],.125,.083,skin,{bone:9+o,k}),e(s*.145,1.0,.035,.1,.2,.085,skin,{bone:9+o,k:.08}),
      e(s*.15,.7,.036,.05,.07,.045,skin,{bone:10+o,k:.05}),cap([s*.15,.69,.005],[s*.155,.16,-.02],.074,.044,skin,{bone:10+o,k}),e(s*.162,.5,-.042,.062,.145,.058,skin,{bone:10+o,k:.06}),e(s*.13,.47,-.035,.05,.12,.05,skin,{bone:10+o,k:.05})]),
      cap([0,2.0,-.01],[0,2.35,.03],.092,.084,skin,{bone:2})],{step:.021,min:[-.36,.08,-.26],max:[.36,2.46,.24],bones:NB});
  // hands: palm, four jointed fingers, thumb
  const hand=s=>{const d=(t,z,x=0)=>{const[a,b]=ha(t);return[s*(a+x*ca),b+x*sa,z]},bo=s>0?5:8,r=[cap(d(-.06,0),d(.03,0),.04,.043,skin,{bone:s>0?4:7,k:.04}),cap(d(.05,-.026),d(.115,-.035),.034,.029,skin,{bone:bo,k:.03}),cap(d(.05,.026),d(.12,.033),.034,.029,skin,{bone:bo,k:.03})];
    [[-.058,.085,.0158],[-.021,.108,.0172],[.017,.115,.018],[.055,.1,.0172]].forEach(([z,l,w])=>{const a=d(.135,z),b=d(.135+l*.55,z*1.12,-.012),c=d(.135+l,z*1.14,-.045);r.push(cap(a,b,w*1.08,w,skin,{bone:bo,k:.014}),cap(b,c,w,w*.84,skin,{bone:bo,k:.008}))});
    const t0=d(.03,.04,-.01),t1=d(.085,.092,-.025),t2=d(.135,.112,-.042);r.push(cap(t0,t1,.027,.021,skin,{bone:bo,k:.03}),cap(t1,t2,.02,.016,skin,{bone:bo,k:.01}));return r};
  const[hx,hy]=ha(.1);K.hands=[1,-1].map(s=>sculpt(hand(s),{step:.0098,min:[s>0?hx-.17:-hx-.2,hy-.22,-.12],max:[s>0?hx+.2:-hx+.17,hy+.26,.15],bones:NB}));
  // furry suit: shoulders, chest and sleeves
  const f='#ffffff';K.suit=sculpt([e(0,1.82,0,.275,.27,.18,f,{bone:1,k:.1,fur:0,sharp:40}),e(0,1.6,0,.235,.25,.17,f,{bone:1,k:.1,fur:0}),cap([0,2.1,-.01],[.26,2.0,-.01],.1,.1,f,{bone:1,k:.08}),cap([0,2.1,-.01],[-.26,2.0,-.01],.1,.1,f,{bone:1,k:.08}),
      ...both((s,o)=>[cap([s*SX,SY,0],[s*el[0],el[1],0],.125,.1,f,{bone:3+o,k:.07}),cap([s*el[0],el[1],0],[s*(wr[0]-.02*sa),wr[1]+.02*ca,0],.1,.082,f,{bone:4+o,k:.07})])],
      {step:.026,min:[-.82,1.16,-.32],max:[.82,2.32,.32],bones:NB,warp:wob(.007,17)});
  const uv=(x,y,z,a,b,c)=>[c>=0?clamp(.25+x*.62,.002,.498):clamp(.75-x*.62,.502,.998),(y-1.2)/.96];
  const cl='#ffffff';
  K.jersey=sculpt([e(0,1.86,.005,.325,.29,.232,cl,{bone:1,k:.1}),e(0,1.6,.01,.3,.3,.225,cl,{bone:1,k:.1}),e(0,1.36,.0,.305,.2,.235,cl,{bone:0,k:.12}),cap([.12,2.08,-.01],[.235,2.03,-.01],.098,.09,cl,{bone:1,k:.07}),cap([-.12,2.08,-.01],[-.235,2.03,-.01],.098,.09,cl,{bone:1,k:.07}),
      e(.43,1.93,0,.155,.23,.3,null,{cut:1,k:.03}),e(0,2.24,.07,.17,.235,.2,null,{cut:1,k:.02})],{sym:0,step:.021,min:[-.4,1.2,-.32],max:[.4,2.24,.34],bones:NB,uv,
      clip:(x,y)=>Math.max(1.285-y,-(Math.hypot((Math.abs(x)-.45)/.16,(y-1.93)/.235)-1)*.14),warp:wob(.0075,13)});
  K.shorts=sculpt([e(0,1.3,0,.262,.17,.2,cl,{bone:0,k:.1}),...both((s,o)=>[cap([s*.125,1.2,0],[s*.162,.84,.01],.162,.172,cl,{bone:9+o,k:.04})])],{step:.023,min:[-.44,.72,-.32],max:[.44,1.56,.32],bones:NB,uv:(x,y,z)=>[x*1.1+.5,(y-.76)/.75],
      clip:(x,y)=>.845-y,warp:wob(.011,11)});
  // socks and shoes
  const so='#eeece6',sw='#2b2f35',ac='#d8d5cd';
  K.shoes=sculpt(both((s,o)=>[cap([s*.153,.39,-.018],[s*.155,.14,-.02],.085,.064,so,{bone:10+o,k:.02,sharp:200}),
      cap([s*.155,.2,-.03],[s*.157,.1,-.045],.076,.08,sw,{bone:11+o,k:.02,sharp:200}),e(s*.16,.105,.055,.078,.1,.15,sw,{bone:11+o,k:.06,sharp:200}),e(s*.163,.085,.175,.082,.07,.115,sw,{bone:11+o,k:.06,sharp:200}),
      e(s*.16,.16,.06,.034,.06,.1,ac,{bone:11+o,k:.03,sharp:200}),e(s*.155,.15,-.11,.05,.09,.05,ac,{bone:11+o,k:.03,sharp:200}),e(s*.225,.1,.05,.03,.022,.11,ac,{bone:11+o,k:.012,sharp:220,rot:[.35,0,0]}),e(s*.095,.1,.05,.03,.022,.11,ac,{bone:11+o,k:.012,sharp:220,rot:[.35,0,0]}),
      {t:2,x:s*.162,y:.034,z:.055,rx:.076,ry:.03,rz:.2,r:.034,c:'#e9e6de',bone:11+o,k:.01,sharp:260}]),{step:.0165,min:[-.28,-.01,-.2],max:[.28,.5,.34],bones:NB});
  K.furSuit=n=>(K['fs'+n]=K['fs'+n]||shells(K.suit,n));
  K.mShoes=grain(std('#ffffff',.62,{vertexColors:true}),{scale:90,bump:.35,tone:.1,key:'sh'});
  return K}
const jer={};
export const KITS=[{base:'#1c4aa8',trim:'#f4f2ec',num:'#ffffff',short:'#173f92'},{base:'#b3222c',trim:'#f4f2ec',num:'#ffffff',short:'#971a24'}];
function jersey(team,num,name){const k=team+num+name;if(jer[k])return jer[k];const c=KITS[team],t=tex(1024,1024,(g,w,h)=>{g.fillStyle=c.base;g.fillRect(0,0,w,h);const Y=y=>h-(y-1.2)/.96*h;
    g.fillStyle=c.trim;g.fillRect(0,Y(1.315),w,12);g.fillRect(0,Y(1.35),w,7);[[.25,1],[.75,0]].forEach(([u,front])=>{const X=u*w;g.strokeStyle=c.trim;g.lineWidth=17;
      g.beginPath();front?g.ellipse(X,Y(2.24),.172*.62*w,.245/.96*h,0,0,PI):g.ellipse(X,Y(2.24),.172*.62*w,.16/.96*h,0,0,PI);g.stroke();
      g.textAlign='center';g.fillStyle=c.num;g.font=(front?'800 170':'800 250')+'px "Barlow Condensed","Arial Narrow",Arial,sans-serif';g.textBaseline='middle';g.save();g.translate(X,Y(front?1.62:1.63));g.scale(1,1.08);g.fillText(num,0,0);g.restore();
      g.font='700 64px "Barlow Condensed","Arial Narrow",Arial,sans-serif';g.fillText((front?'MASCOTBALL':name).toUpperCase(),X,Y(front?1.82:1.9),250)})});
  const m=grain(new THREE.MeshPhysicalMaterial({map:t,roughness:.82,side:THREE.DoubleSide}),{scale:40,bump:.5,tone:.07,weave:520,fold:.035,key:'j'}),
  sh=grain(new THREE.MeshPhysicalMaterial({color:c.short,roughness:.7}),{scale:40,bump:.45,tone:.08,weave:520,fold:.045,key:'s'});return jer[k]={m,sh,t}}
const pl={};const plain=c=>pl[c]=pl[c]||grain(std(c,.85,{side:2}),{scale:40,bump:.5,tone:.1,weave:420,fold:.045,key:'pl'});
const skins={};const skinMat=c=>skins[c]=skins[c]||grain(new THREE.MeshPhysicalMaterial({color:c,roughness:.52,sheen:.25,sheenRoughness:.5,sheenColor:new THREE.Color('#ff9a78')}),{scale:150,bump:.22,tone:.1,key:'k'});

const v1=new THREE.Vector3,v2=new THREE.Vector3,v3=new THREE.Vector3,v4=new THREE.Vector3,q1=new THREE.Quaternion,q2=new THREE.Quaternion,REST=[new THREE.Vector3(sa,-ca,0),new THREE.Vector3(-sa,-ca,0)],m4=new THREE.Matrix4;
export class Person{
  /* o: skin, fur (suit colour), furLen, team, num, name, tall, wide, shells */
  constructor(o){const k=kit();this.o=o;o.seed=o.seed||0;const g=this.root=new THREE.Group;this.in=new THREE.Group;g.add(this.in);const b=this.b=J.map((p,i)=>{const n=new THREE.Bone;const q=PAR[i]<0?[0,0,0]:J[PAR[i]];n.position.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]);return n});
    PAR.forEach((p,i)=>p>=0&&b[p].add(b[i]));this.in.add(b[0]);this.in.updateMatrixWorld(true);const sk=this.sk=new THREE.Skeleton(b),add=(geo,mat,sh=true)=>{const m=new THREE.SkinnedMesh(geo,mat);m.castShadow=sh;m.receiveShadow=true;m.frustumCulled=false;m.bind(sk,new THREE.Matrix4);this.in.add(m);return m};
    const j=o.plain?{m:plain(o.plain),sh:plain(o.short)}:jersey(o.team||0,o.num||'7',o.name||'');this.parts=[add(k.skin,skinMat(o.skin)),...k.hands.map(h=>add(h,skinMat(o.skin))),add(k.jersey,j.m),add(k.shorts,j.sh),add(k.shoes,k.mShoes)];
    add(k.suit,o.sleeve||(o.plain?plain(o.plain):furMat(o.fur,o.furLen||.045,false)));if(!o.sleeve&&(o.furLen??.045)>0)this.fur=add(k.furSuit(o.shells||14),furMat(o.fur,o.furLen||.045,true),false);
    const w=o.wide||1;this.in.scale.set(w*(o.tall||1),o.tall||1,w*(o.tall||1));this.ph=Math.random()*6;this.hand=[new THREE.Vector3(.5,1.25,.1),new THREE.Vector3(-.5,1.25,.1)];this.v={lean:0,hip:HIP,fall:0,tw:0,hx:0,hy:0,thL:0,thR:0,knL:.1,knR:.1,ftL:0,ftR:0,sp:0,hb:0,crouch:0}}
  arm(s,t,k){ // two-bone reach for hand s (0 left, 1 right) to t in chest space
    const i=s?6:3,b=this.b,sg=s?-1:1;this.hand[s].lerp(t,k);v1.copy(this.hand[s]).sub(v2.set(sg*SX,SY-1.62,0));let L=clamp(v1.length(),.16,U+FA-.004);v1.normalize();
    const a=Math.acos(clamp((U*U+L*L-FA*FA)/(2*U*L),-1,1));v3.set(sg*.75,-.75,-.75);v3.addScaledVector(v1,-v3.dot(v1)).normalize();v4.copy(v1).multiplyScalar(Math.cos(a)).addScaledVector(v3,Math.sin(a));
    q1.setFromUnitVectors(REST[s],v4);b[i].quaternion.copy(q1);v2.copy(v1).multiplyScalar(L).addScaledVector(v4,-U).normalize().applyQuaternion(q2.copy(q1).invert());b[i+1].quaternion.setFromUnitVectors(REST[s],v2)}
  /* st: vx, face, air, vy, ball [x,y] held offset, ch, dunk, stun, stun0, sw, guard, cheer, slide, ram, flap, ice, hold, sit */
  pose(st,dt,t){const v=this.v,b=this.b,run=clamp(Math.abs(st.vx||0)/5.5,0,1.15),back=(st.vx||0)*(st.face||1)<0?-1:1;if(st.ice)return;
    this.ph+=Math.abs(st.vx||0)*dt*1.62*back;const p=this.ph,S=Math.sin,C=Math.cos,k=1-Math.exp(-14*dt),to=(n,x,q=k)=>v[n]=lerp(v[n],x,q);
    let lean=.05+run*.2*back,cr=.12+(st.guard?.34:0),thL,thR,knL,knR,ftL=0,ftR=0;const br=S(t*1.9+this.o.seed)*.012;
    const leg=(a)=>[(S(a)*.82-.12)*run,(.22+1.35*Math.max(0,C(a-.25))**1.4)*run];
    if(st.air){const up=(st.vy||0)>0;thL=-.15;knL=up?.5:.35;thR=up?-.95:-.35;knR=up?1.35:.6;ftL=ftR=.5;lean=.08;if(st.dunk){thL=.25;knL=.9;thR=-1.1;knR=1.5;lean=.16}cr=0}
    else{const[a,c]=leg(p),[d,f]=leg(p+PI);thL=-a;knL=c;thR=-d;knR=f;ftL=-S(p)*.25*run;ftR=S(p)*.25*run}
    if(st.ch&&!st.air)cr=.3;if(st.slide){lean=1.2;thL=thR=.15;knL=.25;knR=.4}if(st.ram)lean=.95;
    const stun=st.stun>0,fall=stun&&st.stun0>.85?clamp(Math.min((st.stun0-st.stun)*4.5,st.stun*2.6),0,1):0;to('fall',fall,1-Math.exp(-20*dt));to('lean',stun?.1+S(t*7)*.08:lean+br);to('crouch',cr);
    const sL=v.crouch*.75,sK=v.crouch*1.5;to('thL',thL-sL,1-Math.exp(-24*dt));to('thR',thR-sL,1-Math.exp(-24*dt));to('knL',knL+sK,1-Math.exp(-24*dt));to('knR',knR+sK,1-Math.exp(-24*dt));to('ftL',ftL,k);to('ftR',ftR,k);
    const spread=.07+v.crouch*.28*(1-run*.7);b[9].rotation.set(v.thL,0,spread*.9);b[12].rotation.set(v.thR,0,-spread*.9);b[10].rotation.x=v.knL;b[13].rotation.x=v.knR;
    const fl=-(v.thL+v.knL)*(st.air?.45:1-run*.35)+v.ftL,fr=-(v.thR+v.knR)*(st.air?.45:1-run*.35)+v.ftR;b[11].rotation.set(fl,0,-spread*.8);b[14].rotation.set(fr,0,spread*.8);
    const ex=(a,n)=>TH*C(a)*C(spread*.9)+SH*C(a+n),hip=Math.max(ex(v.thL,v.knL),ex(v.thR,v.knR))+.145+(st.air?.0:Math.abs(S(p))*.05*run);to('hip',st.air?HIP:hip,1-Math.exp(-30*dt));b[0].position.y=v.hip+.075;b[0].rotation.set(v.lean*.25,S(p)*.12*run,0);
    b[1].rotation.set(v.lean*.75+v.crouch*.45,-S(p)*.22*run+(st.ball?(st.face>0?.18:-.18):0),0);
    // head: steady gaze with a little weight from the foam
    const hb=-(v.lean+v.crouch*.45)*.82+(st.look||0);to('hb',hb+S(t*1.3+this.o.seed)*.02,1-Math.exp(-9*dt));b[2].rotation.set(v.hb,S(t*.7+this.o.seed)*.05,S(p*1)*.035*run+(st.tilt||0));
    // body tumble
    const dir=st.back?1:-1;this.in.rotation.x=v.fall*1.42*dir+(st.slide?.32:0);this.in.position.y=v.fall*.2+(st.slide?-.42:0)+Math.sin(v.fall*PI)*.15;this.in.position.z=v.fall*.5*-dir;
    // hands, in chest space (origin at chest joint, y up, z forward)
    const L=v3.clone(),Rr=v4.clone(),near=st.face>0?1:0,ak=1-Math.exp(-(st.ball||st.sw?26:13)*dt),cy=-1.62;
    const sw=S(p)*run;L.set(.34+.1*(1-run),1.36+.2*run+cy+Math.max(0,-sw)*.18,.1+.04*run-sw*.42);Rr.set(-.34-.1*(1-run),1.36+.2*run+cy+Math.max(0,sw)*.18,.1+.04*run+sw*.42);
    if(st.guard){L.set(.72,1.78+cy+S(t*5)*.06,.3);Rr.set(-.72,1.82+cy+C(t*4.6)*.06,.3)}
    if(st.air){L.set(.3,2.62+cy,.2);Rr.set(-.3,2.62+cy,.2)}
    if(st.cheer){L.set(.42,2.5+cy+S(t*9+this.o.seed)*.12,.1);Rr.set(-.42,2.5+cy+C(t*9+this.o.seed)*.12,.1)}
    if(st.flap){const w=S(t*22)*.45;L.set(.68,1.98+cy+w,.05);Rr.set(-.68,1.98+cy+w,.05)}
    if(stun){L.set(.62,1.7+cy+S(t*8)*.1,.18);Rr.set(-.62,1.7+cy-S(t*8)*.1,.18)}
    if(st.slide){L.set(.2,2.65+cy,.16);Rr.set(-.2,2.65+cy,.16)}if(st.ram){L.set(.32,1.35+cy,-.2);Rr.set(-.32,1.35+cy,-.2)}
    if(st.wide){L.set(.8,2.05+cy,.1);Rr.set(-.8,2.05+cy,.1)}
    if(st.sw>0&&!st.ball){const u=clamp(st.sw*3,0,1);(near?Rr:L).set((near?-1:1)*.1,(st.air?2.75:1.75)+cy,.62*u+.1)}
    if(st.hook){const u=clamp(1-st.hook/.6,0,1)*PI;(near?Rr:L).set((near?-1:1)*(.5-.35*u/PI),2.1+Math.sin(u*.62)*.82+cy,-.25+u*.26);(near?L:Rr).set((near?1:-1)*.42,1.95+cy,.38)}
    if(st.hold){L.set(.17,1.62+cy,.4);Rr.set(-.17,1.62+cy,.4)}
    if(st.ball){b[0].updateMatrix();b[1].updateMatrix();m4.multiplyMatrices(b[0].matrix,b[1].matrix).invert();const s=1/(this.o.tall||1);v1.set((near?-1:1)*st.ball[2]*s,st.ball[1]*s,st.ball[0]*s).applyMatrix4(m4);
      if(st.ch||st.dunk||st.air){const q=near?Rr:L,r=near?L:Rr,sg=near?-1:1;q.copy(v1).add(v2.set(sg*.04,-.06,-.17));if(st.dunk)r.set(-sg*.5,1.8+cy,.2);else r.copy(v1).add(v2.set(-sg*.19,-.02,-.02))}
      else{const q=near?Rr:L;q.copy(v1).add(v2.set(0,.2,-.04));q.y=Math.max(q.y,1.22+cy);q.z=Math.min(q.z,.62)}}
    this.arm(0,L,ak);this.arm(1,Rr,ak);b[5].rotation.set(st.ball&&!near?-.5:-.12,0,-.1);b[8].rotation.set(st.ball&&near?-.5:-.12,0,.1);
    if(st.sw>0&&st.shotFollow){(near?b[8]:b[5]).rotation.x=.9}}}
export { heldBall };
