import * as THREE from 'three';
export const furU={uDen:{value:70}};
const HASH=`vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}\n`;
const VARY='varying vec3 vRest;varying vec3 vRN;varying float vSh;varying float vFu;\n';
/* Fur: the base skin plus shells pushed out along the normal, each shell keeping only the strand cross-sections. */
const fm={};
export function furMat(tint='#ffffff',len=.05,shell=true){const ck=tint+len+shell;if(fm[ck])return fm[ck];const m=fm[ck]=new THREE.MeshStandardMaterial({color:tint,vertexColors:true,roughness:.92,envMapIntensity:.75});
  m.onBeforeCompile=s=>{s.uniforms.uDen=furU.uDen;s.uniforms.uLen={value:len};
    s.vertexShader=VARY+(shell?'attribute float aShell;':'')+'attribute float aFur;uniform float uLen;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;vRest=position;vRN=normal;vFu=aFur;vSh=${shell?'aShell':'0.'};float L=aFur*uLen;transformed+=normal*L*vSh+vec3(0.,-.75,-.12)*L*vSh*vSh;`);
    s.fragmentShader=VARY+'uniform float uDen;\n'+HASH+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 q=vRest*uDen/(.55+.45*clamp(vFu,0.,2.));vec3 c=floor(q);vec3 rr=h3(c);vec3 f=q-c-.5-(rr-.5)*.4;vec3 n=normalize(vRN);f-=n*dot(f,n);float clump=vn(vRest*uDen*.22);
      float h=.35+.5*rr.x+.3*clump;${shell?'if(vFu<.04||length(f)>.62*(1.-vSh/h))discard;':''}
      diffuseColor.rgb*=mix(1.,${shell?'mix(.42,1.12,pow(vSh,.75))':'.5'},clamp(vFu*3.,0.,1.))*(.82+.22*rr.y+.22*clump);}`)
      .replace('#include <opaque_fragment>',`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vSh*.35;\n#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'fur'+shell+'|'+len;return m}
/* Adds fine procedural surface grain in object space, so nothing needs texture coordinates. */
export function grain(m,{scale=60,bump=.3,tone=.12,weave=0,fold=0,plaid='',key=''}){m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;');
  s.fragmentShader='varying vec3 vRest;\n'+HASH+`float gr(vec3 p){${weave?`return (sin(p.x*${weave.toFixed(1)})*sin(p.y*${weave.toFixed(1)})+sin(p.z*${weave.toFixed(1)})*sin(p.y*${weave.toFixed(1)}))*.35+vn(p*${scale.toFixed(1)})*.4;`:`return vn(p*${scale.toFixed(1)})*.6+vn(p*${(scale*2.7).toFixed(1)})*.4;`}}\n`+s.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>\nfloat g0=gr(vRest);diffuseColor.rgb*=1.+(g0-.5)*${tone.toFixed(3)}+(vn(vRest*4.)-.5)*${(tone*.8).toFixed(3)};${plaid}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(g0),hy=dFdy(g0);${fold?`float hf=vn(vRest*vec3(15.,5.,15.)+vn(vRest*6.)*2.)*.7+vn(vRest*vec3(9.,22.,9.)+3.)*.3;vec3 gf=sign(dot(dx,cross(dy,normal)))*(dFdx(hf)*cross(dy,normal)+dFdy(hf)*cross(normal,dx));normal=normalize(abs(dot(dx,cross(dy,normal)))*normal+gf*${fold.toFixed(4)});`:''}vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gd=sign(det)*(hx*r1+hy*r2);float px=length(fwidth(vRest))*${(weave?weave*.5:scale).toFixed(1)};normal=normalize(abs(det)*normal+gd*${(bump*.004).toFixed(5)}*clamp(1.3-px,0.,1.));}`)};
  m.customProgramCacheKey=()=>'gr'+scale+'|'+bump+'|'+tone+'|'+weave+'|'+fold+key;return m}
export const std=(color,roughness=.6,o={})=>new THREE.MeshStandardMaterial({color,roughness,...o});
export const phys=(color,roughness=.3,o={})=>new THREE.MeshPhysicalMaterial({color,roughness,...o});
export function tex(w,h,f,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(!o.data)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...o.rep)}return t}
/* Height canvas to normal map */
export function normalFrom(w,h,height,strength=2,rep){return tex(w,h,g=>{const im=g.createImageData(w,h),d=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=height((x+1)%w,y)-height((x+w-1)%w,y),b=height(x,(y+1)%h)-height(x,(y+h-1)%h),n=1/Math.hypot(a*strength,b*strength,1),i=(y*w+x)*4;d[i]=(-a*strength*n*.5+.5)*255;d[i+1]=(b*strength*n*.5+.5)*255;d[i+2]=(n*.5+.5)*255;d[i+3]=255}g.putImageData(im,0,0)},{data:1,rep})}
/* Tileable value noise */
export function noise2(n,seed=1){const g=new Float32Array(n*n);let s=seed*9301+49297;for(let i=0;i<n*n;i++){s=(s*1103515245+12345)&0x7fffffff;g[i]=s/0x7fffffff}return(x,y)=>{x=((x%n)+n)%n;y=((y%n)+n)%n;const i=x|0,j=y|0,u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),i1=(i+1)%n,j1=(j+1)%n;return(g[i+j*n]*(1-a)+g[i1+j*n]*a)*(1-b)+(g[i+j1*n]*(1-a)+g[i1+j1*n]*a)*b}}
