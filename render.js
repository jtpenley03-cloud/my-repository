// Camera look: HDR scene, contact shading, background blur, film tone curve. Steps quality down on slow devices.
import * as THREE from 'three';
const FS=`precision highp float;varying vec2 uv0;uniform sampler2D tc;uniform highp sampler2D td;uniform vec2 px;uniform float nr,fr,foc,amt,ex,asp,tf,tm;
float lz(vec2 u){float z=texture2D(td,u).r*2.-1.;return 2.*nr*fr/(fr+nr-z*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float coc(float z){return clamp((z-foc-3.2)/(z*.55),0.,1.)*amt;}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){float z=lz(uv0),c=coc(z),r0=ign(gl_FragCoord.xy)*6.2832;vec3 col=min(texture2D(tc,uv0).rgb,vec3(12.));float W=1.;
 if(c>.4)for(int i=0;i<26;i++){float f=sqrt((float(i)+.5)/26.),a=float(i)*2.39996+r0*.15;vec2 o=vec2(cos(a),sin(a))*f*c;vec2 u=uv0+o*px;float zz=lz(u),w=step(f*c*.8,coc(zz)+.01)*step(z*.75,zz+.6);vec3 s=min(texture2D(tc,u).rgb,vec3(9.));w*=1.+dot(s,vec3(.33))*.25;col+=s*w;W+=w;}
 col/=W;
 if(c<2.&&z<60.){float o=0.,rad=.42/(z*tf);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996+r0;vec2 u=uv0+vec2(cos(a)/asp,sin(a))*f*rad;float d=z-lz(u);o+=smoothstep(.015,.12,d)*(1.-smoothstep(.45,1.1,d));}col*=1.-o/12.*.72;}
 col*=ex;col=aces(col);col=pow(col,vec3(.4545));col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.06);vec2 q=uv0-.5;col*=1.-dot(q,q)*.42;col+=(ign(gl_FragCoord.xy+tm)-.5)*.022;gl_FragColor=vec4(col,1.);}`;
export class View{
  constructor(canvas,q){this.gl=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});const g=this.gl;g.shadowMap.enabled=true;g.shadowMap.type=THREE.PCFShadowMap;g.toneMapping=THREE.ACESFilmicToneMapping;g.toneMappingExposure=1.65;this.q=q;
    this.u={tc:{value:null},td:{value:null},px:{value:new THREE.Vector2},nr:{value:.5},fr:{value:400},foc:{value:10},amt:{value:8},ex:{value:1.65},asp:{value:1},tf:{value:1},tm:{value:0}};
    this.qs=new THREE.Scene;this.qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:this.u,vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FS,depthTest:false,depthWrite:false,toneMapped:false})));this.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.slow=0;this.n=0}
  size(w,h){this.w=w;this.h=h;const d=Math.min(devicePixelRatio||1,[1,1.25,2][this.q]);const r=this.q===0?Math.min(d,.85):d;this.gl.setPixelRatio(r);this.gl.setSize(w,h,false);const W=w*r|0,H=h*r|0;this.rt?.dispose();this.rt=null;
    if(this.q>0){this.rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(W,H,THREE.UnsignedIntType)});this.u.tc.value=this.rt.texture;this.u.td.value=this.rt.depthTexture;this.u.px.value.set(1/W,1/H);this.blur=H/900}}
  render(s,c,foc,amt=8){if(this.skip)return;if(this.rt){const u=this.u;u.foc.value=foc;u.amt.value=amt*this.blur;u.nr.value=c.near;u.fr.value=c.far;u.asp.value=this.w/this.h;u.tf.value=Math.tan(c.fov*Math.PI/360)*2;u.tm.value=(u.tm.value+5.3)%61;this.gl.setRenderTarget(this.rt);this.gl.render(s,c);this.gl.setRenderTarget(null);this.gl.render(this.qs,this.qc)}else this.gl.render(s,c)}
  /* watch frame times; drop a level when the device cannot keep up */
  pace(dt){if(dt>.2)return false;this.n++;this.slow+=dt;if(this.n<50)return false;const a=this.slow/this.n;this.n=this.slow=0;if(a>.03&&this.q>0){this.q--;this.size(this.w,this.h);return true}return false}}
