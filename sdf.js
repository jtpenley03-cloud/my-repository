// Sculpts smooth organic meshes from blended primitives (signed distance field + surface nets).
import * as THREE from 'three';
const rotM=(x,y,z)=>new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x,y,z)).transpose()).elements;
const col=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
// e: ellipsoid, c: capsule with two radii, b: rounded box. o: {c colour, fur, k blend, rot, bone, cut, paint}
export const e=(x,y,z,rx,ry,rz,c,o={})=>({t:0,x,y,z,rx,ry,rz,c,...o});
export const cap=(a,b,ra,rb,c,o={})=>({t:1,a,b,ra,rb,c,...o});
export const box=(x,y,z,rx,ry,rz,r,c,o={})=>({t:2,x,y,z,rx,ry,rz,r,c,...o});
function prep(p){if(p.rot)p.m=rotM(...p.rot);if(p.c)p.col=col(p.c);if(p.t===1){const d=p.d=[p.b[0]-p.a[0],p.b[1]-p.a[1],p.b[2]-p.a[2]];p.dd=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]}return p}
function dist(p,x,y,z){
  if(p.t===1){x-=p.a[0];y-=p.a[1];z-=p.a[2];const d=p.d;let h=(x*d[0]+y*d[1]+z*d[2])/p.dd;h=h<0?0:h>1?1:h;x-=d[0]*h;y-=d[1]*h;z-=d[2]*h;return Math.sqrt(x*x+y*y+z*z)-p.ra-(p.rb-p.ra)*h}
  x-=p.x;y-=p.y;z-=p.z;if(p.m){const m=p.m,a=m[0]*x+m[3]*y+m[6]*z,b=m[1]*x+m[4]*y+m[7]*z;z=m[2]*x+m[5]*y+m[8]*z;x=a;y=b}
  if(p.t===0){const a=x/p.rx,b=y/p.ry,c=z/p.rz,k0=Math.sqrt(a*a+b*b+c*c),u=a/p.rx,v=b/p.ry,w=c/p.rz,k1=Math.sqrt(u*u+v*v+w*w);return k1<1e-6?-Math.min(p.rx,p.ry,p.rz):k0*(k0-1)/k1}
  const r=p.r,a=Math.abs(x)-p.rx+r,b=Math.abs(y)-p.ry+r,c=Math.abs(z)-p.rz+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-r}
/* opts: step, sym (mirror on x), min, max, warp(x,y,z) added to the distance, uv(x,y,z,nx,ny,nz)->[u,v], bones count */
export function sculpt(list,o){
  const P=list.map(prep),solid=P.filter(p=>!p.cut&&!p.paint),cuts=P.filter(p=>p.cut),paints=P.filter(p=>p.paint),sym=o.sym,warp=o.warp;
  const f=(x,y,z)=>{const X=sym?Math.abs(x):x;let d=9;for(const p of solid){const q=dist(p,X,y,z),k=p.k??.05;if(d>8)d=q;else{const h=Math.max(k-Math.abs(d-q),0)/k;d=Math.min(d,q)-h*h*k*.25}}
    for(const p of cuts){const q=-dist(p,X,y,z),k=p.k??.02,h=Math.max(k-Math.abs(d-q),0)/k;d=Math.max(d,q)+h*h*k*.25}if(o.clip)d=Math.max(d,o.clip(X,y,z));return warp?d+warp(x,y,z):d};
  const s=o.step,[x0,y0,z0]=o.min,nx=Math.ceil((o.max[0]-x0)/s)+1,ny=Math.ceil((o.max[1]-y0)/s)+1,nz=Math.ceil((o.max[2]-z0)/s)+1,g=new Float32Array(nx*ny*nz).fill(1),B=4,lim=s*B*1.35;
  for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){const c=f(x0+(i+1.5)*s,y0+(j+1.5)*s,z0+(k+1.5)*s),far=Math.abs(c)>lim;
    for(let c2=k;c2<Math.min(nz,k+B);c2++)for(let b=j;b<Math.min(ny,j+B);b++)for(let a=i;a<Math.min(nx,i+B);a++)g[a+nx*(b+ny*c2)]=far?c:f(x0+a*s,y0+b*s,z0+c2*s)}
  const vi=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],at=(i,j,k)=>i+nx*(j+ny*k),E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[];let m=0;for(let q=0;q<8;q++){const t=g[at(i+(q&1),j+(q>>1&1),k+(q>>2))];v.push(t);if(t<0)m|=1<<q}if(!m||m===255)continue;
    let x=0,y=0,z=0,n=0;for(const[a,b]of E)if((m>>a&1)!==(m>>b&1)){const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
    vi[at(i,j,k)]=pos.length/3;pos.push(x0+(i+x/n)*s,y0+(j+y/n)*s,z0+(k+z/n)*s)}
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=g[at(i,j,k)]<0;
    if(a!==g[at(i+1,j,k)]<0)quad(vi[at(i,j-1,k-1)],vi[at(i,j,k-1)],vi[at(i,j,k)],vi[at(i,j-1,k)],!a);
    if(a!==g[at(i,j+1,k)]<0)quad(vi[at(i-1,j,k-1)],vi[at(i-1,j,k)],vi[at(i,j,k)],vi[at(i,j,k-1)],!a);
    if(a!==g[at(i,j,k+1)]<0)quad(vi[at(i-1,j-1,k)],vi[at(i,j-1,k)],vi[at(i,j,k)],vi[at(i-1,j,k)],!a)}
  const N=pos.length/3,nor=new Float32Array(N*3),C=new Float32Array(N*3),F=new Float32Array(N),h=s*.35,U=o.uv?new Float32Array(N*2):null,SI=o.bones?new Uint16Array(N*4):null,SW=o.bones?new Float32Array(N*4):null;
  for(let i=0;i<N;i++){let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],a,b,c,L;
    for(let t=0;t<2;t++){a=f(x+h,y,z)-f(x-h,y,z);b=f(x,y+h,z)-f(x,y-h,z);c=f(x,y,z+h)-f(x,y,z-h);L=Math.hypot(a,b,c)||1;a/=L;b/=L;c/=L;if(!t){const d=Math.max(-s*.5,Math.min(s*.5,f(x,y,z)));x-=a*d;y-=b*d;z-=c*d}}
    pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;nor[i*3]=a;nor[i*3+1]=b;nor[i*3+2]=c;if(U){const u=o.uv(x,y,z,a,b,c);U[i*2]=u[0];U[i*2+1]=u[1]}
    const X=sym?Math.abs(x):x;let W=0,r=0,gg=0,bb=0,fu=0;const sk=SI?new Float32Array(o.bones):null;
    for(const p of solid){const d=Math.max(0,dist(p,X,y,z)),w=Math.exp(-d*(p.sharp||90))+1e-9;W+=w;if(p.col){r+=p.col[0]*w;gg+=p.col[1]*w;bb+=p.col[2]*w}fu+=(p.fur??1)*w;if(sk&&p.bone!=null)sk[p.bone]+=Math.exp(-d*26)}
    r/=W;gg/=W;bb/=W;fu/=W;for(const p of paints){const d=dist(p,X,y,z),w=p.col?Math.max(0,Math.min(1,.5-d/(p.soft||.02))):0;r+=(p.col[0]-r)*w;gg+=(p.col[1]-gg)*w;bb+=(p.col[2]-bb)*w;if(p.fur!=null)fu+=(p.fur-fu)*w}
    for(const p of cuts)if(p.col){const w=Math.max(0,Math.min(1,.5-(dist(p,X,y,z)-.004)/.012));r+=(p.col[0]-r)*w;gg+=(p.col[1]-gg)*w;bb+=(p.col[2]-bb)*w;fu*=1-w}
    C[i*3]=r;C[i*3+1]=gg;C[i*3+2]=bb;F[i]=fu;
    if(sk){const t=[...sk].map((w,q)=>[w,q]).sort((p,q)=>q[0]-p[0]).slice(0,4),T=t.reduce((p,q)=>p+q[0],0)||1;t.forEach(([w,q],j)=>{SI[i*4+j]=q;SW[i*4+j]=w/T})}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setAttribute('aFur',new THREE.BufferAttribute(F,1));
  if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(SI){G.setAttribute('skinIndex',new THREE.BufferAttribute(SI,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(SW,4))}
  G.setIndex(idx);return G}
/* Turn a sculpted mesh into N fur shells drawn in one call. */
export function shells(geo,n){const ca=geo.userData.sh||(geo.userData.sh={});if(ca[n])return ca[n];const g=ca[n]=new THREE.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=(i+1)/n;g.setAttribute('aShell',new THREE.InstancedBufferAttribute(a,1));g.instanceCount=n;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.4,0),3);return g}
