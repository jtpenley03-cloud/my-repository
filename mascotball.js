(()=>{var yp=0,$u=1,Mp=2;var Nr=1,bp=2,Pa=3,Qi=0,En=1,sn=2,Ur=0,rr=1,$o=2,Yu=3,Zu=4,Sp=5;var Fr=100,wp=101,Ep=102,Tp=103,Ap=104,Rp=200,Cp=201,Pp=202,Ip=203,Ju=204,Ku=205,Lp=206,Dp=207,Np=208,Up=209,Fp=210,Op=211,kp=212,Bp=213,zp=214,cc=0,hc=1,uc=2,ma=3,fc=4,dc=5,pc=6,mc=7,Hc=0,Hp=1,Gp=2,es=0,ju=1,Qu=2,ef=3,Or=4,tf=5,nf=6,sf=7,Nu="attached",Vp="detached",rf=300,kr=301,Ia=302,Gc=303,Vc=304,ws=1e3,Ji=1001,gc=1002,Ln=1003,Wp=1004;var Yo=1005;var kn=1006,Wc=1007;var Ts=1008;var ai=1009,af=1010,of=1011,La=1012,Xc=1013,_i=1014,vi=1015,yi=1016,qc=1017,$c=1018,Br=1020,lf=35902,cf=35899,hf=1021,uf=1022,Pi=1023,Es=1026,As=1027,Yc=1028,Zc=1029,ar=1030,Jc=1031;var Kc=1033,Zo=33776,Jo=33777,Ko=33778,jo=33779,jc=35840,Qc=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37488,ah=37489,Qo=37490,oh=37491,lh=37808,ch=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,_h=37818,vh=37819,yh=37820,Mh=37821,bh=36492,Sh=36494,wh=36495,Eh=36283,Th=36284,el=36285,Ah=36286;var co=2300,xc=2301,oc=2302,Uu=2303,Fu=2400,Ou=2401,ku=2402;var Xp=3200,ff=3201;var tl=0,qp=1,Rs="",Kn="srgb",ho="srgb-linear",uo="linear",It="srgb";var lc=7680;var $p=519,Yp=512,Zp=513,Jp=514,df=515,Kp=516,jp=517,pf=518,mf=519,Qp=35044;var gf="300 es",Ai=2e3,ga=2001;function dg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function em(){let n=fo("canvas");return n.style.display="block",n}var Ud={},xa=null;function xf(...n){let e="THREE."+n.shift();xa?xa("log",e,...n):console.log(e,...n)}function tm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=tm(n);let e="THREE."+n.shift();if(xa)xa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=tm(n);let e="THREE."+n.shift();if(xa)xa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Rr(...n){let e=n.join(" ");e in Ud||(Ud[e]=!0,et(...n))}function nm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var im={[cc]:cc,[uc]:pc,[fc]:fc,[ma]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:ma},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,ro=Math.PI/180,_a=180/Math.PI;function or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function _f(n,e){return(n%e+e)%e}function mg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gg(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function xg(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function _g(n,e=1){return e-Math.abs(_f(n,e*2)-e)}function vg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bg(n,e){return n+Math.random()*(e-n)}function Sg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(Fd=n);let e=Fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(n){return n*ro}function Tg(n){return n*_a}function Ag(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*d,o*h,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(n,e){if(e.constructor===Float32Array)return n;let t=yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rm(n,e){if(e.constructor===Float32Array)return n;let t=yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rh={DEG2RAD:ro,RAD2DEG:_a,generateUUID:or,clamp:_t,euclideanModulo:_f,mapLinear:mg,inverseLerp:gg,lerp:ao,damp:xg,pingpong:_g,smoothstep:vg,smootherstep:yg,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:wg,degToRad:Eg,radToDeg:Tg,isPowerOfTwo:Ag,ceilPowerOfTwo:Rg,floorPowerOfTwo:vf,setQuaternionFromProperEuler:Cg,normalize:rm,denormalize:sm},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,o=Math.sin(o*x)/M,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+y*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+y*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-o*d,e[t+2]=l*p+h*d+o*f-c*u,e[t+3]=h*p-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new I,Od=new jn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],x=s[1],M=s[4],v=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*y+o*x+c*T,r[3]=a*m+o*M+c*w,r[6]=a*g+o*v+c*_,r[1]=l*y+h*x+u*T,r[4]=l*m+h*M+u*w,r[7]=l*g+h*v+u*_,r[2]=f*y+d*x+p*T,r[5]=f*m+d*M+p*w,r[8]=f*g+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hu.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hu=new st,kd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let n={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ho]:{primaries:e,whitePoint:i,transfer:uo,toXYZ:kd,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:kd,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}var St=Pg();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ea,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ea===void 0&&(ea=fo("canvas")),ea.width=e.width,ea.height=e.height;let s=ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ea}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ig=0,va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uu(s[a].image)):r.push(uu(s[a]))}else r=uu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Lg=0,fu=new I,Qn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=kn,a=Ts,o=Pi,c=ai,l=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=or(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=rf;Qn.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,T=(g+1)/2,w=(h+f)/4,_=(u+y)/4,b=(p+m)/4;return M>v&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=_/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=_/r,s=b/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new va(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},po=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,f,d,p,y,m)}set(e,t,i,s,r,a,o,c,l,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ta.setFromMatrixColumn(e,0).length(),r=1/ta.setFromMatrixColumn(e,1).length(),a=1/ta.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f+y*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f-y*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,y=o*l;t[0]=c*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ng)}lookAt(e,t,i){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Xs.crossVectors(i,ui),Xs.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Xs.crossVectors(i,ui)),Xs.normalize(),Ul.crossVectors(ui,Xs),s[0]=Xs.x,s[4]=Ul.x,s[8]=ui.x,s[1]=Xs.y,s[5]=Ul.y,s[9]=ui.y,s[2]=Xs.z,s[6]=Ul.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],M=i[7],v=i[11],T=i[15],w=s[0],_=s[4],b=s[8],C=s[12],R=s[1],L=s[5],F=s[9],H=s[13],D=s[2],W=s[6],ee=s[10],X=s[14],G=s[3],k=s[7],B=s[11],Y=s[15];return r[0]=a*w+o*R+c*D+l*G,r[4]=a*_+o*L+c*W+l*k,r[8]=a*b+o*F+c*ee+l*B,r[12]=a*C+o*H+c*X+l*Y,r[1]=h*w+u*R+f*D+d*G,r[5]=h*_+u*L+f*W+d*k,r[9]=h*b+u*F+f*ee+d*B,r[13]=h*C+u*H+f*X+d*Y,r[2]=p*w+y*R+m*D+g*G,r[6]=p*_+y*L+m*W+g*k,r[10]=p*b+y*F+m*ee+g*B,r[14]=p*C+y*H+m*X+g*Y,r[3]=x*w+M*R+v*D+T*G,r[7]=x*_+M*L+v*W+T*k,r[11]=x*b+M*F+v*ee+T*B,r[15]=x*C+M*H+v*X+T*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],x=c*d-l*f,M=o*d-l*u,v=o*f-c*u,T=a*d-l*h,w=a*f-c*h,_=a*u-o*h;return t*(y*x-m*M+g*v)-i*(p*x-m*T+g*w)+s*(p*M-y*T+g*_)-r*(p*v-y*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],x=t*o-i*a,M=t*c-s*a,v=t*l-r*a,T=i*c-s*o,w=i*l-r*o,_=s*l-r*c,b=h*y-u*p,C=h*m-f*p,R=h*g-d*p,L=u*m-f*y,F=u*g-d*y,H=f*g-d*m,D=x*H-M*F+v*L+T*R-w*C+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(o*H-c*F+l*L)*W,e[1]=(s*F-i*H-r*L)*W,e[2]=(y*_-m*w+g*T)*W,e[3]=(f*w-u*_-d*T)*W,e[4]=(c*R-a*H-l*C)*W,e[5]=(t*H-s*R+r*C)*W,e[6]=(m*v-p*_-g*M)*W,e[7]=(h*_-f*v+d*M)*W,e[8]=(a*F-o*R+l*b)*W,e[9]=(i*R-t*F-r*b)*W,e[10]=(p*w-y*v+g*x)*W,e[11]=(u*v-h*w-d*x)*W,e[12]=(o*C-a*L-c*b)*W,e[13]=(t*L-i*C+s*b)*W,e[14]=(y*M-p*T-m*x)*W,e[15]=(h*T-u*M+f*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,y=a*h,m=a*u,g=o*u,x=c*l,M=c*h,v=c*u,T=i.x,w=i.y,_=i.z;return s[0]=(1-(y+g))*T,s[1]=(d+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+M)*_,s[9]=(m-x)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ta.set(s[0],s[1],s[2]).length(),o=ta.set(s[4],s[5],s[6]).length(),c=ta.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,u=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ga)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(c)p=1/(a-r),y=a/(a-r);else if(o===Ai)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ga)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ta=new I,Ui=new ft,Dg=new I(0,0,0),Ng=new I(1,1,1),Xs=new I,Ul=new I,ui=new I,zd=new ft,Hd=new jn,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Gd=new I,na=new jn,_s=new ft,Fl=new I,Ka=new I,Fg=new I,Og=new jn,Vd=new I(1,0,0),Wd=new I(0,1,0),Xd=new I(0,0,1),qd={type:"added"},kg={type:"removed"},ia={type:"childadded",child:null},du={type:"childremoved",child:null},Ht=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Ri,i=new jn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new st}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Ka,Fl,this.up):_s.lookAt(Fl,Ka,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),na.setFromRotationMatrix(_s),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qd),ia.child=e,this.dispatchEvent(ia),ia.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qd),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function pu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=_f(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=pu(a,r,e+1/3),this.g=pu(a,r,e),this.b=pu(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Kn){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let i=am[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return St.workingToColorSpace(Xn.copy(this),e),Math.round(_t(Xn.r*255,0,255))*65536+Math.round(_t(Xn.g*255,0,255))*256+Math.round(_t(Xn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Kn){St.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(Ol);let i=ao(qs.h,Ol.h,t),s=ao(qs.s,Ol.s,t),r=ao(qs.l,Ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Je;Je.NAMES=am;var go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new I,vs=new I,mu=new I,ys=new I,sa=new I,ra=new I,$d=new I,gu=new I,xu=new I,_u=new I,vu=new Ft,yu=new Ft,Mu=new Ft,Js=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),vs.subVectors(i,t),mu.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(vs),c=Fi.dot(mu),l=vs.dot(vs),h=vs.dot(mu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(a,ys.y),c.addScaledVector(o,ys.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return vu.setScalar(0),yu.setScalar(0),Mu.setScalar(0),vu.fromBufferAttribute(e,t),yu.fromBufferAttribute(e,i),Mu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vu,r.x),a.addScaledVector(yu,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),vs.subVectors(e,t),Fi.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Fi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;sa.subVectors(s,i),ra.subVectors(r,i),gu.subVectors(e,i);let c=sa.dot(gu),l=ra.dot(gu);if(c<=0&&l<=0)return t.copy(i);xu.subVectors(e,s);let h=sa.dot(xu),u=ra.dot(xu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(sa,a);_u.subVectors(e,r);let d=sa.dot(_u),p=ra.dot(_u);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ra,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return $d.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector($d,o);let g=1/(m+y+f);return a=y*g,o=f*g,t.copy(i).addScaledVector(sa,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Bl.subVectors(this.max,ja),aa.subVectors(e.a,ja),oa.subVectors(e.b,ja),la.subVectors(e.c,ja),$s.subVectors(oa,aa),Ys.subVectors(la,oa),Sr.subVectors(aa,la);let t=[0,-$s.z,$s.y,0,-Ys.z,Ys.y,0,-Sr.z,Sr.y,$s.z,0,-$s.x,Ys.z,0,-Ys.x,Sr.z,0,-Sr.x,-$s.y,$s.x,0,-Ys.y,Ys.x,0,-Sr.y,Sr.x,0];return!bu(t,aa,oa,la,Bl)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,aa,oa,la,Bl))?!1:(zl.crossVectors($s,Ys),t=[zl.x,zl.y,zl.z],bu(t,aa,oa,la,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new I,new I,new I,new I,new I,new I,new I,new I],Oi=new I,kl=new Bi,aa=new I,oa=new I,la=new I,$s=new I,Ys=new I,Sr=new I,ja=new I,Bl=new I,zl=new I,wr=new I;function bu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){wr.fromArray(n,r);let o=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),c=e.dot(wr),l=t.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xn=new I,Hl=new ve,zg=0,Yt=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qp,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?yf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rm(e,this.array)}};var xo=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _o=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hg=new Bi,Qa=new I,Su=new I,di=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(Su)),this.expandByPoint(Qa.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,Ti=new ft,wu=new Ht,ca=new I,fi=new Bi,eo=new Bi,In=new I,kt=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(fi.min,eo.min),fi.expandByPoint(In),In.addVectors(fi.max,eo.max),fi.expandByPoint(In)):(fi.expandByPoint(eo.min),fi.expandByPoint(eo.max))}fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)In.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),In.add(ca)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,c[C]=new I;let h=new I,u=new I,f=new I,d=new ve,p=new ve,y=new ve,m=new I,g=new I;function x(C,R,L){l[C]=l[R]=l[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let F=1/(p.x*y.y-y.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(F),o[C].add(m),o[R].add(m),o[L].add(m),c[C].add(g),c[R].add(g),c[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){let L=M[C],F=L.start,H=L.count;for(let D=F,W=F+H;D<W;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new I,T=new I,w=new I,_=new I;function b(C){w.fromBufferAttribute(s,C),_.copy(w);let R=o[C];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);let F=T.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,F)}for(let C=0,R=i.count;C<R;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Yt(f,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eu=new I,Vg=new I,Wg=new st,ki=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eu.subVectors(i,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xg=0,ji=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=or(),this.name="",this.type="Material",this.blending=rr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Ku,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bs=new I,Tu=new I,Gl=new I,Vl=new I,Ma=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tu.copy(e).add(t).multiplyScalar(.5),Gl.copy(t).sub(e).normalize(),Vl.copy(this.origin).sub(Tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gl),o=Vl.dot(this.direction),c=-Vl.dot(Gl),l=Vl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tu).addScaledVector(Gl,f),d}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let i=bs.dot(this.direction),s=bs.dot(bs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,x=i.y-a.y,M=i.z-a.z,v=Math.abs(c),T=Math.abs(l),w=Math.abs(h),_,b,C,R,L,F,H,D,W,ee,X,G;if(v>=T&&v>=w?(C=c,F=u,W=p,G=g,c>=0?(_=l,b=h,R=f,L=d,H=y,D=m,ee=x,X=M):(_=h,b=l,R=d,L=f,H=m,D=y,ee=M,X=x)):T>=w?(C=l,F=f,W=y,G=x,l>=0?(_=h,b=c,R=d,L=u,H=m,D=p,ee=M,X=g):(_=c,b=h,R=u,L=d,H=p,D=m,ee=g,X=M)):(C=h,F=d,W=m,G=M,h>=0?(_=c,b=l,R=u,L=f,H=p,D=y,ee=g,X=x):(_=l,b=c,R=f,L=u,H=y,D=p,ee=x,X=g)),C===0)return null;let k=_/C,B=b/C,Y=1/C,ge=R-k*F,Se=L-B*F,j=H-k*W,xe=D-B*W,Ee=ee-k*G,Ie=X-B*G,A=Ee*xe-Ie*j,V=ge*Ie-Se*Ee,de=j*Se-xe*ge;if(s){if(A<0||V<0||de<0)return null}else if((A<0||V<0||de<0)&&(A>0||V>0||de>0))return null;let ne=A+V+de;if(ne===0)return null;let Q=Y*(A*F+V*W+de*G);return(ne>0?Q<0:Q>0)?null:this.at(Q/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yd=new ft,Er=new Ma,Wl=new di,Zd=new I,Xl=new I,ql=new I,$l=new I,Au=new I,Yl=new I,Jd=new I,Zl=new I,vt=class extends Ht{constructor(e=new kt,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Au.fromBufferAttribute(u,e),a?Yl.addScaledVector(Au,h):Yl.addScaledVector(Au.sub(t),h))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(Wl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Wl,Zd)===null||Er.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),Er.copy(e.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let w=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);s=Jl(this,g,e,i,l,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Jl(this,a,e,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let w=v,_=v+1,b=v+2;s=Jl(this,g,e,i,l,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,M=m+1,v=m+2;s=Jl(this,a,e,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qg(n,e,t,i,s,r,a,o){let c;if(e.side===En?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Qi,o),c===null)return null;Zl.copy(o),Zl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Zl);return l<t.near||l>t.far?null:{distance:l,point:Zl.clone(),object:n}}function Jl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Xl),n.getVertexPosition(c,ql),n.getVertexPosition(l,$l);let h=qg(n,e,t,i,Xl,ql,$l,Jd);if(h){let u=new I;Js.getBarycoord(Jd,Xl,ql,$l,u),s&&(h.uv=Js.getInterpolatedAttribute(s,o,c,l,u,new ve)),r&&(h.uv1=Js.getInterpolatedAttribute(r,o,c,l,u,new ve)),a&&(h.normal=Js.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Js.getNormal(Xl,ql,$l,f.normal),h.face=f,h.barycoord=u}return h}var to=new Ft,Kd=new Ft,jd=new Ft,$g=new Ft,Qd=new ft,Kl=new I,Ru=new di,ep=new ft,Cu=new Ma,vo=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),e.ray.intersectsSphere(Ru)!==!1&&(ep.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Kd.fromBufferAttribute(s.attributes.skinIndex,e),jd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(to.copy(t),t.set(0,0,0,0)):(to.set(t.x,t.y,t.z,1),t.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jd.getComponent(r);if(a!==0){let o=Kd.getComponent(r);Qd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector($g.copy(to).applyMatrix4(Qd),a)}}return t.isVector4&&(t.w=to.w),t.applyMatrix4(this.bindMatrixInverse)}},ba=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sa=class extends Qn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ln,h=Ln,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new ft,Yg=new ft,yo=class n{constructor(e=[],t=[]){this.uuid=or(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ft;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Yg;tp.multiplyMatrices(o,t[r]),tp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Sa(t,e,e,Pi,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new ba),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ks=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new ft,np=new ft,jl=[],ip=new Bi,Zg=new ft,no=new vt,io=new di,mi=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),ip.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),io.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),np.multiplyMatrices(i,ha),no.matrixWorld=np,no.raycast(e,jl);for(let a=0,o=jl.length;a<o;a++){let c=jl[a];c.instanceId=r,c.object=this,t.push(c)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,Yc,vi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tr=new di,Jg=new ve(.5,.5),Ql=new I,js=class{constructor(e=new ki,t=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],x=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,g-p,T-x).normalize(),s[1].setComponents(l+a,d+h,g+p,T+x).normalize(),s[2].setComponents(l+o,d+u,g+y,T+M).normalize(),s[3].setComponents(l-o,d-u,g-y,T-M).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,g-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,g-m,T-v).normalize(),t===Ai)s[5].setComponents(l+c,d+f,g+m,T+v).normalize();else if(t===ga)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new ft,Mc=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new js),i[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bc=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new ft,Bu=new Ma,ec=new di,tc=new I,Mo=class extends Ht{constructor(e=new kt,t=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;rp.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=l.getX(p);tc.fromBufferAttribute(u,m),ap(tc,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)tc.fromBufferAttribute(u,p),ap(tc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ap(n,e,t,i,s,r,a){let o=Bu.distanceSqToPoint(n);if(o<t){let c=new I;Bu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bo=class extends Qn{constructor(e=[],t=kr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},So=class extends Qn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Qn{constructor(e,t,i=_i,s,r,a,o=Ln,c=Ln,l,h=Es,u=1){if(h!==Es&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends zi{constructor(e,t=_i,i=kr,s,r,a=Ln,o=Ln,c,l=Es){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(y,m,g,x,M,v,T,w,_,b,C){let R=v/_,L=T/b,F=v/2,H=T/2,D=w/2,W=_+1,ee=b+1,X=0,G=0,k=new I;for(let B=0;B<ee;B++){let Y=B*L-H;for(let ge=0;ge<W;ge++){let Se=ge*R-F;k[y]=Se*x,k[m]=Y*M,k[g]=D,l.push(k.x,k.y,k.z),k[y]=0,k[m]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(ge/_),u.push(1-B/b),X+=1}}for(let B=0;B<b;B++)for(let Y=0;Y<_;Y++){let ge=f+Y+W*B,Se=f+Y+W*(B+1),j=f+(Y+1)+W*(B+1),xe=f+(Y+1)+W*B;c.push(ge,Se,xe),c.push(Se,j,xe),G+=6}o.addGroup(d,G,C),d+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},To=class n extends kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,y=s+1,m=new I,g=new I;for(let x=0;x<=p;x++){let M=0,v=0,T=0,w=0;if(x<=i){let C=x/i,R=C*Math.PI/2;v=-h-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),M=C*u}else if(x<=i+r){let C=(x-i)/r;v=-h+C*t,T=e,w=0,M=u+C*f}else{let C=(x-i-r)/i,R=C*Math.PI/2;v=h+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),M=u+f+C*u}let _=Math.max(0,Math.min(1,M/d)),b=0;x===0?b=.5/s:x===p&&(b=-.5/s);for(let C=0;C<=s;C++){let R=C/s,L=R*Math.PI*2,F=Math.sin(L),H=Math.cos(L);g.x=-T*H,g.y=v,g.z=T*F,o.push(g.x,g.y,g.z),m.set(-T*H,w,T*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+b,_)}if(x>0){let C=(x-1)*y;for(let R=0;R<s;R++){let L=C+R,F=C+R+1,H=x*y+R,D=x*y+R+1;a.push(L,F,H),a.push(F,D,H)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wa=class n extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class n extends kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function x(){let v=new I,T=new I,w=0,_=(t-e)/i;for(let b=0;b<=r;b++){let C=[],R=b/r,L=R*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,D=H*c+o,W=Math.sin(D),ee=Math.cos(D);T.x=L*W,T.y=-R*i+m,T.z=L*ee,u.push(T.x,T.y,T.z),v.set(W,_,ee).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-R),C.push(p++)}y.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=y[C][b],L=y[C+1][b],F=y[C+1][b+1],H=y[C][b+1];(e>0||C!==0)&&(h.push(R,L,H),w+=3),(t>0||C!==r-1)&&(h.push(L,F,H),w+=3)}l.addGroup(g,w,0),g+=w}function M(v){let T=p,w=new ve,_=new I,b=0,C=v===!0?e:t,R=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let D=F/s*c+o,W=Math.cos(D),ee=Math.sin(D);_.x=C*ee,_.y=m*R,_.z=C*W,u.push(_.x,_.y,_.z),f.push(0,R,0),w.x=W*.5+.5,w.y=ee*.5*R+.5,d.push(w.x,w.y),p++}for(let F=0;F<s;F++){let H=T+F,D=L+F;v===!0?h.push(D,D+1,H):h.push(D+1,D,H),b+=3}l.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class n extends At{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ao=class n extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new I,v=new I,T=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],v),d(t[w+2],T),c(M,v,T,x)}function c(x,M,v,T){let w=T+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let C=x.clone().lerp(v,b/w),R=M.clone().lerp(v,b/w),L=w-b;for(let F=0;F<=L;F++)F===0&&b===w?_[b][F]=C:_[b][F]=C.clone().lerp(R,F/L)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){let R=Math.floor(C/2);C%2===0?(f(_[b][R+1]),f(_[b+1][R]),f(_[b][R])):(f(_[b][R+1]),f(_[b+1][R+1]),f(_[b+1][R]))}}function l(x){let M=new I;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(v,1-T)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let M=a[x+0],v=a[x+2],T=a[x+4],w=Math.max(M,v,T),_=Math.min(M,v,T);w>.9&&_<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){let v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let x=new I,M=new I,v=new I,T=new I,w=new ve,_=new ve,b=new ve;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(x).add(M).add(v).divideScalar(3);let L=m(T);y(w,R+0,x,L),y(_,R+2,M,L),y(b,R+4,v,L)}}function y(x,M,v,T){T<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ro=class n extends Ao{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ve:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,c=new ft;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ea=class extends gi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Ea{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var op=new I,lp=new I,Pu=new Mf,Iu=new Mf,Lu=new Mf,er=class extends gi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(lp.subVectors(s[0],s[1]).add(s[0]),l=lp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(op.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=op),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Pu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,m),Iu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,m),Lu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Iu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Lu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Pu.calc(c),Iu.calc(c),Lu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Kg(n,e){let t=1-n;return t*t*e}function jg(n,e){return 2*(1-n)*n*e}function Qg(n,e){return n*n*e}function oo(n,e,t,i){return Kg(n,e)+jg(n,t)+Qg(n,i)}function ex(n,e){let t=1-n;return t*t*t*e}function tx(n,e){let t=1-n;return 3*t*t*n*e}function nx(n,e){return 3*(1-n)*n*n*e}function ix(n,e){return n*n*n*e}function lo(n,e,t,i,s){return ex(n,e)+tx(n,t)+nx(n,i)+ix(n,s)}var Co=class extends gi{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends gi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y),lo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends gi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends gi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends gi{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends gi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y),oo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(cp(o,c.x,l.x,h.x,u.x),cp(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:er,CubicBezierCurve:Co,CubicBezierCurve3:wc,EllipseCurve:Ea,LineCurve:Po,LineCurve3:Ec,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Cr,SplineCurve:Pr}),Ac=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lo=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Po(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Io(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Co(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Ea(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ta=class extends Lo{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}};function sx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=om(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=cx(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Do(r,a,t,o,c,l,0),a}function om(n,e,t,i,s){let r;if(s===yx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=hp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=hp(a/i|0,n[a],n[a+1],r);return r&&Aa(r,r.next)&&(Uo(r),r=r.next),r}function Ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Aa(t,t.next)||nn(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,s,r,a){if(!n)return;!a&&r&&px(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ax(n,i,s,r):rx(n)){e.push(c.i,n.i,l.i),Uo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=ox(Ir(n),e),Do(n,e,t,i,s,r,2)):a===2&&lx(n,e,t,i,s,r):Do(Ir(n),e,t,i,s,r,1);break}}}function rx(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&so(s,o,r,c,a,l,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ax(n,e,t,i){let s=n.prev,r=n,a=n.next;if(nn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),y=Math.max(o,c,l),m=Math.max(h,u,f),g=zu(d,p,e,t,i),x=zu(y,m,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=x;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&so(o,h,c,u,l,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&so(o,h,c,u,l,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&so(o,h,c,u,l,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&so(o,h,c,u,l,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ox(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Aa(i,s)&&cm(i,t,t.next,s)&&No(i,s)&&No(s,i)&&(e.push(i.i,t.i,s.i),Uo(t),Uo(t.next),t=n=s),t=t.next}while(t!==n);return Ir(t)}function lx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xx(a,o)){let c=hm(a,o);a=Ir(a,a.next),c=Ir(c,c.next),Do(a,e,t,i,s,r,0),Do(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function cx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=om(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(gx(l))}s.sort(hx);for(let r=0;r<s.length;r++)t=ux(s[r],t);return t}function hx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ux(n,e){let t=fx(n,e);if(!t)return e;let i=hm(t,n);return Ir(i,i.next),Ir(t,t.next)}function fx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Aa(n,t))return t;do{if(Aa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&lm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);No(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&dx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function dx(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function px(n,e,t,i){let s=n;do s.z===0&&(s.z=zu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mx(s)}function mx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function zu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function gx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lm(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function so(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&lm(n,e,t,i,s,r,a,o)}function xx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_x(n,e)&&(No(n,e)&&No(e,n)&&vx(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||Aa(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Aa(n,e){return n.x===e.x&&n.y===e.y}function cm(n,e,t,i){let s=ic(nn(n,e,t)),r=ic(nn(n,e,i)),a=ic(nn(t,i,n)),o=ic(nn(t,i,e));return!!(s!==r&&a!==o||s===0&&nc(n,t,e)||r===0&&nc(n,i,e)||a===0&&nc(t,n,i)||o===0&&nc(t,e,i))}function nc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ic(n){return n>0?1:n<0?-1:0}function _x(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function No(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function vx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hm(n,e){let t=Hu(n.i,n.x,n.y),i=Hu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function hp(n,e,t,i){let s=Hu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gu=class{static triangulate(e,t,i=2){return sx(e,t,i)}},Ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];up(e),fp(i,e);let a=e.length;t.forEach(up);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,fp(i,t[c]);let o=Gu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function up(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fo=class n extends kt{constructor(e=new Ta([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Mx,M,v=!1,T,w,_,b;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let z=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,z),w=new I,_=new I,b=new I}f||(m=0,d=0,p=0,y=0);let C=o.extractPoints(l),R=C.shape,L=C.holes;if(!Ar.isClockWise(R)){R=R.reverse();for(let z=0,J=L.length;z<J;z++){let pe=L[z];Ar.isClockWise(pe)&&(L[z]=pe.reverse())}}function H(z){let pe=10000000000000001e-36,be=z[0];for(let he=1;he<=z.length;he++){let ue=he%z.length,ye=z[ue],ze=ye.x-be.x,He=ye.y-be.y,Ue=ze*ze+He*He,U=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(be.x),Math.abs(be.y)),Dt=pe*U*U;if(Ue<=Dt){z.splice(ue,1),he--;continue}be=ye}}H(R),L.forEach(H);let D=L.length,W=R;for(let z=0;z<D;z++){let J=L[z];R=R.concat(J)}function ee(z,J,pe){return J||it("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(J,pe)}let X=R.length;function G(z,J,pe){let be,he,ue,ye=z.x-J.x,ze=z.y-J.y,He=pe.x-z.x,Ue=pe.y-z.y,U=ye*ye+ze*ze,Dt=ye*Ue-ze*He;if(Math.abs(Dt)>Number.EPSILON){let ct=Math.sqrt(U),Nt=Math.sqrt(He*He+Ue*Ue),Le=J.x-ze/ct,on=J.y+ye/ct,nt=pe.x-Ue/Nt,rt=pe.y+He/Nt,P=((nt-Le)*Ue-(rt-on)*He)/(ye*Ue-ze*He);be=Le+ye*P-z.x,he=on+ze*P-z.y;let S=be*be+he*he;if(S<=2)return new ve(be,he);ue=Math.sqrt(S/2)}else{let ct=!1;ye>Number.EPSILON?He>Number.EPSILON&&(ct=!0):ye<-Number.EPSILON?He<-Number.EPSILON&&(ct=!0):Math.sign(ze)===Math.sign(Ue)&&(ct=!0),ct?(be=-ze,he=ye,ue=Math.sqrt(U)):(be=ye,he=ze,ue=Math.sqrt(U/2))}return new ve(be/ue,he/ue)}let k=[];for(let z=0,J=W.length,pe=J-1,be=z+1;z<J;z++,pe++,be++)pe===J&&(pe=0),be===J&&(be=0),k[z]=G(W[z],W[pe],W[be]);let B=[],Y,ge=k.concat();for(let z=0,J=D;z<J;z++){let pe=L[z];Y=[];for(let be=0,he=pe.length,ue=he-1,ye=be+1;be<he;be++,ue++,ye++)ue===he&&(ue=0),ye===he&&(ye=0),Y[be]=G(pe[be],pe[ue],pe[ye]);B.push(Y),ge=ge.concat(Y)}let Se;if(m===0)Se=Ar.triangulateShape(W,L);else{let z=[],J=[];for(let pe=0;pe<m;pe++){let be=pe/m,he=d*Math.cos(be*Math.PI/2),ue=p*Math.sin(be*Math.PI/2)+y;for(let ye=0,ze=W.length;ye<ze;ye++){let He=ee(W[ye],k[ye],ue);V(He.x,He.y,-he),be===0&&z.push(He)}for(let ye=0,ze=D;ye<ze;ye++){let He=L[ye];Y=B[ye];let Ue=[];for(let U=0,Dt=He.length;U<Dt;U++){let ct=ee(He[U],Y[U],ue);V(ct.x,ct.y,-he),be===0&&Ue.push(ct)}be===0&&J.push(Ue)}}Se=Ar.triangulateShape(z,J)}let j=Se.length,xe=p+y;for(let z=0;z<X;z++){let J=f?ee(R[z],ge[z],xe):R[z];v?(_.copy(T.normals[0]).multiplyScalar(J.x),w.copy(T.binormals[0]).multiplyScalar(J.y),b.copy(M[0]).add(_).add(w),V(b.x,b.y,b.z)):V(J.x,J.y,0)}for(let z=1;z<=h;z++)for(let J=0;J<X;J++){let pe=f?ee(R[J],ge[J],xe):R[J];v?(_.copy(T.normals[z]).multiplyScalar(pe.x),w.copy(T.binormals[z]).multiplyScalar(pe.y),b.copy(M[z]).add(_).add(w),V(b.x,b.y,b.z)):V(pe.x,pe.y,u/h*z)}for(let z=m-1;z>=0;z--){let J=z/m,pe=d*Math.cos(J*Math.PI/2),be=p*Math.sin(J*Math.PI/2)+y;for(let he=0,ue=W.length;he<ue;he++){let ye=ee(W[he],k[he],be);V(ye.x,ye.y,u+pe)}for(let he=0,ue=L.length;he<ue;he++){let ye=L[he];Y=B[he];for(let ze=0,He=ye.length;ze<He;ze++){let Ue=ee(ye[ze],Y[ze],be);v?V(Ue.x,Ue.y+M[h-1].y,M[h-1].x+pe):V(Ue.x,Ue.y,u+pe)}}}Ee(),Ie();function Ee(){let z=s.length/3;if(f){let J=0,pe=X*J;for(let be=0;be<j;be++){let he=Se[be];de(he[2]+pe,he[1]+pe,he[0]+pe)}J=h+m*2,pe=X*J;for(let be=0;be<j;be++){let he=Se[be];de(he[0]+pe,he[1]+pe,he[2]+pe)}}else{for(let J=0;J<j;J++){let pe=Se[J];de(pe[2],pe[1],pe[0])}for(let J=0;J<j;J++){let pe=Se[J];de(pe[0]+X*h,pe[1]+X*h,pe[2]+X*h)}}i.addGroup(z,s.length/3-z,0)}function Ie(){let z=s.length/3,J=0;A(W,J),J+=W.length;for(let pe=0,be=L.length;pe<be;pe++){let he=L[pe];A(he,J),J+=he.length}i.addGroup(z,s.length/3-z,1)}function A(z,J){let pe=z.length;for(;--pe>=0;){let be=pe,he=pe-1;he<0&&(he=z.length-1);for(let ue=0,ye=h+m*2;ue<ye;ue++){let ze=X*ue,He=X*(ue+1),Ue=J+be+ze,U=J+he+ze,Dt=J+he+He,ct=J+be+He;ne(Ue,U,Dt,ct)}}}function V(z,J,pe){c.push(z),c.push(J),c.push(pe)}function de(z,J,pe){Q(z),Q(J),Q(pe);let be=s.length/3,he=x.generateTopUV(i,s,be-3,be-2,be-1);ae(he[0]),ae(he[1]),ae(he[2])}function ne(z,J,pe,be){Q(z),Q(J),Q(be),Q(J),Q(pe),Q(be);let he=s.length/3,ue=x.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);ae(ue[0]),ae(ue[1]),ae(ue[3]),ae(ue[1]),ae(ue[2]),ae(ue[3])}function Q(z){s.push(c[z*3+0]),s.push(c[z*3+1]),s.push(c[z*3+2])}function ae(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return bx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tc[s.type]().fromJSON(s)),new n(i,e.options)}},Mx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ve(r,a),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-u),new ve(f,1-p),new ve(y,1-g)]:[new ve(o,1-c),new ve(h,1-u),new ve(d,1-p),new ve(m,1-g)]}};function bx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oo=class n extends Ao{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ko=class n extends kt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new I,f=new ve,d=new I,p=new I,y=new I,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=t;x++){let M=i+x*h*s,v=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*T,a.push(u.x,u.y,u.z),f.x=x/t,f.y=w/(e.length-1),o.push(f.x,f.y);let _=c[3*w+0]*v,b=c[3*w+1],C=c[3*w+0]*T;l.push(_,b,C)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let v=M+x*e.length,T=v,w=v+e.length,_=v+e.length+1,b=v+1;r.push(T,w,b),r.push(_,b,w)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*f-a;for(let M=0;M<l;M++){let v=M*u-r;p.push(v,-x,0),y.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let M=x+l*g,v=x+l*(g+1),T=x+1+l*(g+1),w=x+1+l*g;d.push(M,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bo=class n extends kt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new I,p=new ve;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let x=g+m,M=x,v=x+i+1,T=x+i+2,w=x+1;o.push(M,v,w),o.push(v,T,w)}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _n=class n extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,f=new I,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let x=[],M=g/i,v=a+M*o,T=e*Math.cos(v),w=Math.sqrt(e*e-T*T),_=0;g===0&&a===0?_=.5/t:g===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(C+_,1-M),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let M=h[g][x+1],v=h[g][x],T=h[g+1][x],w=h[g+1][x+1];(g!==0||a>0)&&d.push(M,v,w),(g!==i-1||c<Math.PI)&&d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class n extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new I,d=new I,p=new I;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,v=(s+1)*y+m;c.push(g,x,v),c.push(x,M,v)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var tr=class n extends kt{constructor(e=new Cr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ve,h=new I,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),g()}function m(M){h=e.getPointAt(M/t,h);let v=a.normals[M],T=a.binormals[M];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,b=Math.sin(_),C=-Math.cos(_);c.x=C*v.x+b*T.x,c.y=C*v.y+b*T.y,c.z=C*v.z+b*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),_=(s+1)*M+v,b=(s+1)*(M-1)+v;p.push(T,w,b),p.push(w,_,b)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(dp(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=zr(n[t]);for(let s in i)e[s]=i[s]}return e}function dp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var um={clone:zr,merge:$n},wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ra=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var nr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends nr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,o=2*t-i;break;case ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:a=e,c=2*i-t;break;case ku:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[l+T]+M*a[c+T]+v*a[u+T];return r}},Ic=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Lc=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends nr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let y=a[l+p],m=a[c+p],g=d*f+p*2,x=u[g],M=u[g+1],v=e*f+p*2,T=h[v],w=h[v+1],_=Ax(i,t,x,T,s);r[p]=fm(_,y,M,w,m)}return r}};function fm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ax(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=fm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Tx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sc(e.settings)&&(i.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case Uu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;sc(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sc(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&pg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=xc;var ir=class extends xi{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=co;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="color";var Uc=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Uc.prototype.ValueTypeName="number";var Fc=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)jn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ho=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends xi{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=co;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="vector";var kc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new kc,Bc=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Du=new ft,gp=new I,xp=new I,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new I,ac=new jn,Zi=new I,Wo=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(rc,ac,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new I,_p=new ve,vp=new ve,On=class extends Wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,_p,vp),t.subVectors(vp,_p)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vu=class extends Vo{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Xo=class extends Go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Lr=class extends Wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wu=class extends Vo{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qo=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fa=-90,da=1,Ca=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(fa,da,e,t);s.layers=this.layers,this.add(s);let r=new On(fa,da,e,t);r.layers=this.layers,this.add(r);let a=new On(fa,da,e,t);a.layers=this.layers,this.add(a);let o=new On(fa,da,e,t);o.layers=this.layers,this.add(o);let c=new On(fa,da,e,t);c.layers=this.layers,this.add(c);let l=new On(fa,da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},zc=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sf="\\[\\]\\.:\\/",Rx=new RegExp("["+Sf+"]","g"),wf="[^"+Sf+"]",Cx="[^"+Sf.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",wf),Ix=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),Nx=new RegExp("^"+Px+Ix+Lx+Dx+"$"),Ux=["material","materials","bones","map"],Xu=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Xu;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nb=new Float32Array(1);var qu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Ef(n,e,t,i){let s=Fx(i);switch(t){case hf:return n*e;case Yc:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case ar:return n*e*2/s.components*s.byteLength;case Jc:return n*e*2/s.components*s.byteLength;case uf:return n*e*3/s.components*s.byteLength;case Pi:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:case th:return Math.max(n,16)*Math.max(e,8)/4;case jc:case eh:return Math.max(n,8)*Math.max(e,8)/2;case nh:case ih:case rh:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sh:case Qo:case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bh:case Sh:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case el:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fx(n){switch(n){case ai:case af:return{byteLength:1,components:1};case La:case of:case yi:return{byteLength:2,components:1};case qc:case $c:return{byteLength:2,components:4};case _i:case Xc:case vi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Um(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vx(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,i1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,s1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,p1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v1="gl_FragColor = linearToOutputTexel( gl_FragColor );",y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,G1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Q1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,J_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:Wx,alphahash_pars_fragment:Xx,alphamap_fragment:qx,alphamap_pars_fragment:$x,alphatest_fragment:Yx,alphatest_pars_fragment:Zx,aomap_fragment:Jx,aomap_pars_fragment:Kx,batching_pars_vertex:jx,batching_vertex:Qx,begin_vertex:e1,beginnormal_vertex:t1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:s1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:a1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:l1,color_fragment:c1,color_pars_fragment:h1,color_pars_vertex:u1,color_vertex:f1,common:d1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:x1,emissivemap_pars_fragment:_1,colorspace_fragment:v1,colorspace_pars_fragment:y1,envmap_fragment:M1,envmap_common_pars_fragment:b1,envmap_pars_fragment:S1,envmap_pars_vertex:w1,envmap_physical_pars_fragment:U1,envmap_vertex:E1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:R1,fog_pars_fragment:C1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:I1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:N1,lights_toon_fragment:F1,lights_toon_pars_fragment:O1,lights_phong_fragment:k1,lights_phong_pars_fragment:B1,lights_physical_fragment:z1,lights_physical_pars_fragment:H1,lights_fragment_begin:G1,lights_fragment_maps:V1,lights_fragment_end:W1,lightprobes_pars_fragment:X1,logdepthbuf_fragment:q1,logdepthbuf_pars_fragment:$1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:K1,map_particle_fragment:j1,map_particle_pars_fragment:Q1,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:v_,project_vertex:y_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:k_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:H_,worldpos_vertex:G_,background_vert:V_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:$_,cube_frag:Y_,depth_vert:Z_,depth_frag:J_,distance_vert:K_,distance_frag:j_,equirect_vert:Q_,equirect_frag:ev,linedashed_vert:tv,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:av,meshmatcap_vert:ov,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:hv,meshphong_vert:uv,meshphong_frag:fv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:_v,shadow_vert:vv,shadow_frag:yv,sprite_vert:Mv,sprite_frag:bv},Oe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ns={basic:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:$n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:$n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:$n([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:$n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:$n([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:$n([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:$n([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:$n([Oe.lights,Oe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ns.physical={uniforms:$n([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Ch={r:0,b:0,g:0},Sv=new ft,Fm=new st;Fm.set(-1,0,0,0,1,0,0,0,1);function wv(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(x){let M=!1,v=d(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,M){let v=d(M);v&&v.isCubeTexture?(l===void 0&&(l=new vt(new Gt(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:zr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=St.getTransfer(v.colorSpace)!==It,(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new vt(new dn(2,2),new qn({name:"BackgroundMaterial",uniforms:zr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=St.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,M){x.getRGB(Ch,bf(n)),t.buffers.color.setClear(Ch.r,Ch.g,Ch.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:y,dispose:g}}function Ev(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,F,H,D,W){let ee=!1,X=u(L,D,H,F);r!==X&&(r=X,l(r.object)),ee=d(L,D,H,W),ee&&p(L,D,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,v(L,F,H,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,F,H,D){let W=D.wireframe===!0,ee=i[F.id];ee===void 0&&(ee={},i[F.id]=ee);let X=L.isInstancedMesh===!0?L.id:0,G=ee[X];G===void 0&&(G={},ee[X]=G);let k=G[H.id];k===void 0&&(k={},G[H.id]=k);let B=k[W];return B===void 0&&(B=f(c()),k[W]=B),B}function f(L){let F=[],H=[],D=[];for(let W=0;W<t;W++)F[W]=0,H[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,F,H,D){let W=r.attributes,ee=F.attributes,X=0,G=H.getAttributes();for(let k in G)if(G[k].location>=0){let Y=W[k],ge=ee[k];if(ge===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),Y===void 0||Y.attribute!==ge||ge&&Y.data!==ge.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(L,F,H,D){let W={},ee=F.attributes,X=0,G=H.getAttributes();for(let k in G)if(G[k].location>=0){let Y=ee[k];Y===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let ge={};ge.attribute=Y,Y&&Y.data&&(ge.data=Y.data),W[k]=ge,X++}r.attributes=W,r.attributesNum=X,r.index=D}function y(){let L=r.newAttributes;for(let F=0,H=L.length;F<H;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let H=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;H[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),W[L]!==F&&(n.vertexAttribDivisor(L,F),W[L]=F)}function x(){let L=r.newAttributes,F=r.enabledAttributes;for(let H=0,D=F.length;H<D;H++)F[H]!==L[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function M(L,F,H,D,W,ee,X){X===!0?n.vertexAttribIPointer(L,F,H,W,ee):n.vertexAttribPointer(L,F,H,D,W,ee)}function v(L,F,H,D){y();let W=D.attributes,ee=H.getAttributes(),X=F.defaultAttributeValues;for(let G in ee){let k=ee[G];if(k.location>=0){let B=W[G];if(B===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let Y=B.normalized,ge=B.itemSize,Se=e.get(B);if(Se===void 0)continue;let j=Se.buffer,xe=Se.type,Ee=Se.bytesPerElement,Ie=xe===n.INT||xe===n.UNSIGNED_INT||B.gpuType===Xc;if(B.isInterleavedBufferAttribute){let A=B.data,V=A.isInterleavedBuffer===!0?A.stride:A.itemSize,de=B.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let ne=0;ne<k.locationSize;ne++)g(k.location+ne,A.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let ne=0;ne<k.locationSize;ne++)m(k.location+ne);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ne=0;ne<k.locationSize;ne++)M(k.location+ne,ge/k.locationSize,xe,Y,V*Ee,(de+ge/k.locationSize*ne)*Ee,Ie)}else{if(B.isInstancedBufferAttribute){for(let A=0;A<k.locationSize;A++)g(k.location+A,B.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let A=0;A<k.locationSize;A++)m(k.location+A);n.bindBuffer(n.ARRAY_BUFFER,j);for(let A=0;A<k.locationSize;A++)M(k.location+A,ge/k.locationSize,xe,Y,ge*Ee,ge/k.locationSize*A*Ee,Ie)}}else if(X!==void 0){let Y=X[G];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(k.location,Y);break;case 3:n.vertexAttrib3fv(k.location,Y);break;case 4:n.vertexAttrib4fv(k.location,Y);break;default:n.vertexAttrib1fv(k.location,Y)}}}}x()}function T(){C();for(let L in i){let F=i[L];for(let H in F){let D=F[H];for(let W in D){let ee=D[W];for(let X in ee)h(ee[X].object),delete ee[X];delete D[W]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let H in F){let D=F[H];for(let W in D){let ee=D[W];for(let X in ee)h(ee[X].object),delete ee[X];delete D[W]}}delete i[L.id]}function _(L){for(let F in i){let H=i[F];for(let D in H){let W=H[D];if(W[L.id]===void 0)continue;let ee=W[L.id];for(let X in ee)h(ee[X].object),delete ee[X];delete W[L.id]}}}function b(L){for(let F in i){let H=i[F],D=L.isInstancedMesh===!0?L.id:0,W=H[D];if(W!==void 0){for(let ee in W){let X=W[ee];for(let G in X)h(X[G].object),delete X[G];delete W[ee]}delete H[D],Object.keys(H).length===0&&delete i[F]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Tv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Av(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ai&&_!==vi&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:w}}function Rv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ki,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,M=x*4,v=g.clippingState||null;c.value=v,v=h(p,f,M,d);for(let T=0;T!==M;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var sl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gt(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Ur});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===Ts&&(t.minFilter=kn),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pm=256,Cv=3,Pv=20,Om=256,km=16,Iv=3,Lv=new I,Dv=new Je,lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new vt(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Lv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Dv));let m=new Ca(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pm,vf(e))}_fromTexture(e,t){e.mapping===kr||e.mapping===Ia?this._setSize(e.image.length===0?pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),i=Math.log2(e)-Cv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===kr||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nv(),this._integrationMaterial=Uv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/km);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Iv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Om*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function mm(n,e,t){return new sl(n,{minFilter:Ts,generateMipmaps:e,type:yi,colorSpace:ho,depthBuffer:t})}function rl(n,e,t){return new qn({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:En,blending:Ur,depthTest:!1,depthWrite:!1})}function Nv(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Om}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Uv(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:km}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fv(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gm(){return rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xm(){return rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ov(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Gc||d===Vc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new sl(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Gc||d===Vc,y=d===kr||d===Ia;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new lr(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&c(x)?(i===null&&(i=new lr(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Gc?f.mapping=kr:d===Vc&&(f.mapping=Ia),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function kv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Rr("WebGLRenderer: "+i+" extension not supported."),s}}}function Bv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,M=m.count>=65535?_o:xo,v=new M(Math.ceil(x/3)*6,1),T=v.array;if(y!==null){let _=y.array;g=y.version;for(let b=0,C=0;b<x;b+=3){let R=_[b+0],L=_[b+1],F=_[b+2];T[C++]=R,T[C++]=L,T[C++]=L,T[C++]=F,T[C++]=F,T[C++]=R}}else{g=m.version;for(let _=0,b=0;_<x;_+=3){let C=_+0,R=_+1,L=_+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=L,T[b++]=L,T[b++]=C}}v.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,v)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function zv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Hv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Gv(n,e,t){let i=new WeakMap,s=new Ft;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*T*4*u),_=new po(w,v,T,u);_.type=vi,_.needsUpdate=!0;let b=M*4;for(let R=0;R<u;R++){let L=m[R],F=g[R],H=x[R],D=v*T*4*R;for(let W=0;W<L.count;W++){let ee=W*b;d===!0&&(s.fromBufferAttribute(L,W),w[D+ee+0]=s.x,w[D+ee+1]=s.y,w[D+ee+2]=s.z,w[D+ee+3]=0),p===!0&&(s.fromBufferAttribute(F,W),w[D+ee+4]=s.x,w[D+ee+5]=s.y,w[D+ee+6]=s.z,w[D+ee+7]=0),y===!0&&(s.fromBufferAttribute(H,W),w[D+ee+8]=s.x,w[D+ee+9]=s.y,w[D+ee+10]=s.z,w[D+ee+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ve(v,T)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Vv(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wv={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ef]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[sf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function Xv(n,e,t,i,s,r){let a=new ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new kt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let u=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vt(h,u),d=new Lr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,x=null,M=[],v=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),c!==null&&c.setSize(T,w);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&o===null&&(o=new ei(w,_,{type:yi,depthBuffer:!1,stencilBuffer:!1}),c=new ei(w,_,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new zi(w,_),r===!0&&(l.format=As,l.type=Br)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let R=M[C];R.setSize&&R.setSize(w,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(m||T.toneMapping===es&&M.length===0)return!1;if(x=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=es,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=g,m=!0;let _=a,b=o;for(let C=0;C<M.length;C++){let R=M[C];R.enabled!==!1&&(R.render(T,b,_,w),R.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,u.defines={},St.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let C=Wv[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(x),T.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bm=new Qn,zm=new zi(1,1),Hm=new wo(1),Gm=new po,Vm=new yc,Wm=new bo,_m=[],vm=[],ym=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);function Ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ih(n,e){let t=vm[e];t===void 0&&(t=new Int32Array(e),vm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function Jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;bm.set(i),n.uniformMatrix2fv(this.addr,!1,bm),An(t,i)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;Mm.set(i),n.uniformMatrix3fv(this.addr,!1,Mm),An(t,i)}}function jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;ym.set(i),n.uniformMatrix4fv(this.addr,!1,ym),An(t,i)}}function Qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function Lh(n){return n.version===0&&(n.compareFunction=mf,n.needsUpdate=!0),n}function oy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lh(zm):r=Bm,t.setTexture2D(e||r,s)}function ly(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vm,s)}function cy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lh(Hm):r=Wm,t.setTextureCube(e||r,s)}function hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gm,s)}function uy(n){switch(n){case 5126:return qv;case 35664:return $v;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function fy(n,e){n.uniform1fv(this.addr,e)}function dy(n,e){let t=Ua(e,this.size,2);n.uniform2fv(this.addr,t)}function py(n,e){let t=Ua(e,this.size,3);n.uniform3fv(this.addr,t)}function my(n,e){let t=Ua(e,this.size,4);n.uniform4fv(this.addr,t)}function gy(n,e){let t=Ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xy(n,e){let t=Ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _y(n,e){let t=Ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vy(n,e){n.uniform1iv(this.addr,e)}function yy(n,e){n.uniform2iv(this.addr,e)}function My(n,e){n.uniform3iv(this.addr,e)}function by(n,e){n.uniform4iv(this.addr,e)}function Sy(n,e){n.uniform1uiv(this.addr,e)}function wy(n,e){n.uniform2uiv(this.addr,e)}function Ey(n,e){n.uniform3uiv(this.addr,e)}function Ty(n,e){n.uniform4uiv(this.addr,e)}function Ay(n,e,t){let i=this.cache,s=e.length,r=Ih(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lh(zm):a=Bm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ry(n,e,t){let i=this.cache,s=e.length,r=Ih(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vm,r[a])}function Cy(n,e,t){let i=this.cache,s=e.length,r=Ih(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lh(Hm):a=Wm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Py(n,e,t){let i=this.cache,s=e.length,r=Ih(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gm,r[a])}function Iy(n){switch(n){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return _y;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return by;case 5125:return Sy;case 36294:return wy;case 36295:return Ey;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}var Rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uy(t.type)}},Cf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},Pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function Sm(n,e){n.seq.push(e),n.map[e.id]=e}function Ly(n,e,t){let i=n.name,s=i.length;for(Tf.lastIndex=0;;){let r=Tf.exec(i),a=Tf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sm(t,l===void 0?new Rf(o,n,e):new Cf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Pf(o),Sm(t,u)),t=u}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ly(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Dy=37297,Ny=0;function Uy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Em=new st;function Fy(n){St._getMatrix(Em,St.workingColorSpace,n);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case uo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Uy(n.getShaderSource(e),o)}else return r}function Oy(n,e){let t=Fy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[ju]:"Linear",[Qu]:"Reinhard",[ef]:"Cineon",[Or]:"ACESFilmic",[nf]:"AgX",[sf]:"Neutral",[tf]:"Custom"};function By(n,e){let t=ky[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new I;function zy(){St.getLuminanceCoefficients(Ph);let n=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function Gy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function il(n){return n!==""}function Am(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(n){return n.replace(Wy,Xy)}function Xy(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return If(t)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(n){return n.replace(qy,$y)}function $y(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Yy={[Nr]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function Zy(n){return Yy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jy={[Ia]:"ENVMAP_MODE_REFRACTION"};function Ky(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jy={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function Qy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jy[n.combine]||"ENVMAP_BLENDING_NONE"}function eM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Zy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ky(t),u=Qy(t),f=Hy(t),d=Gy(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(il).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(il).join(`
`),m.length>0&&(m+=`
`)):(y=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),m=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?pt.tonemapping_pars_fragment:"",t.toneMapping!==es?By("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Oy("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(il).join(`
`)),a=If(a),a=Am(a,t),a=Rm(a,t),o=If(o),o=Am(o,t),o=Rm(o,t),a=Cm(a),o=Cm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+a,M=g+m+o,v=wm(s,s.VERTEX_SHADER,x),T=wm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",H=s.getShaderInfoLog(T)||"",D=L.trim(),W=F.trim(),ee=H.trim(),X=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,T);else{let k=Tm(s,v,"vertex"),B=Tm(s,T,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+k+`
`+B)}else D!==""?et("WebGLProgram: Program Info Log:",D):(W===""||ee==="")&&(G=!1);G&&(R.diagnostics={runnable:X,programLog:D,vertexShader:{log:W,prefix:y},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(v),s.deleteShader(T),_=new Da(s,p),b=Vy(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Dy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ny++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var tM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Df(e),t.set(e,i)),i}},Df=class{constructor(e){this.id=tM++,this.code=e,this.usedTimes=0}};function nM(n){return n===ar||n===Qo||n===el}function iM(n,e,t,i,s,r){let a=new mo,o=new Lf,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,R,L,F){let H=R.fog,D=L.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||W,ee),G=f[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=B!==void 0?B.length:0,ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Se,j,xe,Ee;if(G){let Fe=ns[G];Se=Fe.vertexShader,j=Fe.fragmentShader}else{Se=_.vertexShader,j=_.fragmentShader;let Fe=o.getVertexShaderStage(_),Ut=o.getFragmentShaderStage(_);o.update(_,Fe,Ut),xe=Fe.id,Ee=Ut.id}let Ie=n.getRenderTarget(),A=n.state.buffers.depth.getReversed(),V=L.isInstancedMesh===!0,de=L.isBatchedMesh===!0,ne=!!_.map,Q=!!_.matcap,ae=!!X,z=ae&&X.isPMREMTexture===!0,J=!!_.aoMap,pe=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,ue=!!_.displacementMap,ye=!!_.emissiveMap,ze=!!_.metalnessMap,He=!!_.roughnessMap,Ue=_.anisotropy>0,U=_.clearcoat>0,Dt=_.diffuseRoughness>0,ct=_.dispersion>0,Nt=_.retroreflectivity>0,Le=_.iridescence>0,on=_.sheen>0,nt=_.transmission>0,rt=Ue&&!!_.anisotropyMap,P=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,Z=U&&!!_.clearcoatRoughnessMap,_e=Dt&&!!_.diffuseRoughnessMap,me=Le&&!!_.iridescenceMap,Te=Le&&!!_.iridescenceThicknessMap,De=on&&!!_.sheenColorMap,le=on&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Re=!!_.specularColorMap,N=!!_.specularIntensityMap,fe=nt&&!!_.transmissionMap,ie=nt&&!!_.thicknessMap,Ce=!!_.gradientMap,we=!!_.alphaMap,Ae=_.alphaTest>0,je=!!_.alphaHash,xt=!!_.extensions,Me=es;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Qe=z?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,gt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:j,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:de,batchingColor:de&&L._colorsTexture!==null,instancing:V,instancingColor:V&&L.instanceColor!==null,instancingMorph:V&&L.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ne,matcap:Q,envMap:ae,envMapMode:ae&&X.mapping,envMapPMREM:z,envMapMaxLod:z?Qe.length-1:null,envMapSize:z?Qe[0].width:null,aoMap:J,lightMap:pe,bumpMap:be,normalMap:he,displacementMap:ue,emissiveMap:ye,normalMapObjectSpace:he&&_.normalMapType===qp,normalMapTangentSpace:he&&_.normalMapType===tl,packedNormalMap:he&&_.normalMapType===tl&&nM(_.normalMap.format),metalnessMap:ze,roughnessMap:He,anisotropy:Ue,anisotropyMap:rt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:Dt,diffuseRoughnessMap:_e,dispersion:ct,retroreflection:Nt,iridescence:Le,iridescenceMap:me,iridescenceThicknessMap:Te,sheen:on,sheenColorMap:De,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Re,specularIntensityMap:N,transmission:nt,transmissionMap:fe,thicknessMap:ie,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:Ae,alphaHash:je,combine:_.combine,mapUv:ne&&d(_.map.channel),aoMapUv:J&&d(_.aoMap.channel),lightMapUv:pe&&d(_.lightMap.channel),bumpMapUv:be&&d(_.bumpMap.channel),normalMapUv:he&&d(_.normalMap.channel),displacementMapUv:ue&&d(_.displacementMap.channel),emissiveMapUv:ye&&d(_.emissiveMap.channel),metalnessMapUv:ze&&d(_.metalnessMap.channel),roughnessMapUv:He&&d(_.roughnessMap.channel),anisotropyMapUv:rt&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(_.sheenRoughnessMap.channel),specularMapUv:ce&&d(_.specularMap.channel),specularColorMapUv:Re&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:fe&&d(_.transmissionMap.channel),thicknessMapUv:ie&&d(_.thicknessMap.channel),alphaMapUv:we&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||Ue),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ne||we),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:A,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ge,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:ne&&_.map.isVideoTexture===!0&&St.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&St.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&_.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let b=f[_.type],C;if(b){let R=ns[b];C=um.clone(R.uniforms)}else C=_.uniforms;return C}function M(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new eM(n,b,_,s),l.push(C),h.set(b,C)),C}function v(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:w}}function sM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function rM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function c(f,d,p,y,m,g,x){x.reversedDepth===!0&&(m=-m);let M=o(f,d,p,y,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(f,d,p,y,m,g){let x=o(f,d,p,y,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||rM),i.length>1&&i.sort(d||Im),s.length>1&&s.sort(d||Im)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function aM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Lm,n.set(i,[a])):s>=r.length?(a=new Lm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function oM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Je};break;case"SpotLight":t={position:new I,direction:new I,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function lM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cM=0;function hM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uM(n){let e=new oM,t=lM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new ft,a=new ft;function o(l){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,x=0,M=0,v=0,T=0,w=0,_=0,b=0,C=0,R=0;l.sort(hM);for(let F=0,H=l.length;F<H;F++){let D=l[F],W=D.color,ee=D.intensity,X=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ar?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*ee,u+=W.g*ee,f+=W.b*ee;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],ee);R++}else if(D.isSunLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,Y=t.get(D);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=G;let ge=B.getViewportCount();for(let Se=0;Se<ge;Se++)i.sunShadowMatrix[y+Se]=B.getMatrix(Se),i.sunShadowCascade[y+Se]=B._cascadeData[Se];y+=ge,p++}i.sun[d]=k,d++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,Y=t.get(D);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=k,m++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(W).multiplyScalar(ee),k.distance=X,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[x]=k;let B=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,B.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[x]=B.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=G,_++}x++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(W).multiplyScalar(ee),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=k,M++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let B=D.shadow,Y=t.get(D);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=k,g++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(ee),k.groundColor.copy(D.groundColor).multiplyScalar(ee),i.hemi[v]=k,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=R,i.version=cM++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let v=l[x];if(v.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Dm(n){let e=new uM(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dm(n),e.set(s,[o])):r>=a.length?(o=new Dm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],gM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Nm=new ft,nl=new I,Af=new I;function xM(n,e,t){let i=new js,s=new ve,r=new ve,a=new Ft,o=new Ra,c=new Cc,l={},h=t.maxTextureSize,u={[Qi]:En,[En]:Qi,[sn]:sn},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:dM,fragmentShader:pM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let g=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===bp&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ur),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==this.type;H&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=w.length;D<W;D++){let ee=w[D],X=ee.shadow;if(X===void 0){et("WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let G=X.getFrameExtents();s.multiply(G),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,X.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=k,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Pa){if(ee.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ei(s.x,s.y,{format:ar,type:yi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),X.map.texture.name=ee.name+".shadowMap",X.map.depthTexture=new zi(s.x,s.y,vi),X.map.depthTexture.name=ee.name+".shadowMapDepth",X.map.depthTexture.format=Es,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ln,X.map.depthTexture.magFilter=Ln}else ee.isPointLight?(X.map=new sl(s.x),X.map.depthTexture=new wo(s.x,_i)):(X.map=new ei(s.x,s.y),X.map.depthTexture=new zi(s.x,s.y,_i)),X.map.depthTexture.name=ee.name+".shadowMap",X.map.depthTexture.format=Es,this.type===Nr?(X.map.depthTexture.compareFunction=k?pf:df,X.map.depthTexture.minFilter=kn,X.map.depthTexture.magFilter=kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ln,X.map.depthTexture.magFilter=Ln);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let B=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ee.isPointLight!==!0&&X.updateMatrices(ee,b);let Y=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let ge=0;ge<B;ge++){let Se=X.getCamera(ge);if(ee.isPointLight){let j=X.camera,xe=X.matrix,Ee=ee.distance||j.far;Ee!==j.far&&(j.far=Ee,j.updateProjectionMatrix()),nl.setFromMatrixPosition(ee.matrixWorld),j.position.copy(nl),Af.copy(j.position),Af.add(mM[ge]),j.up.copy(gM[ge]),j.lookAt(Af),j.updateMatrixWorld(),xe.makeTranslation(-nl.x,-nl.y,-nl.z),Nm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Nm,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(X.map),n.clear());let j=X.getViewport(ge);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(a)}i=X.getFrustum(ge),v(_,b,Se,ee,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Pa&&x(X,b),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,L)};function x(w,_){let b=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(s.x,s.y,{format:ar,type:yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,b,d,y,null)}function M(w,_,b,C){let R=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,H=_.uuid,D=l[F];D===void 0&&(D={},l[F]=D);let W=D[H];W===void 0&&(W=R.clone(),D[H]=W,_.addEventListener("dispose",T)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,C===Pa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=b}return R}function v(w,_,b,C,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Pa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=e.update(w),W=w.material;if(Array.isArray(W)){let ee=D.groups;for(let X=0,G=ee.length;X<G;X++){let k=ee[X],B=W[k.materialIndex];if(B&&B.visible){let Y=M(w,B,C,L);w.onBeforeShadow(n,w,_,b,D,Y,k),n.renderBufferDirect(b,null,D,Y,w,k),w.onAfterShadow(n,w,_,b,D,Y,k)}}}else if(W.visible){let ee=M(w,W,C,L);w.onBeforeShadow(n,w,_,b,D,ee,null),n.renderBufferDirect(b,null,D,ee,w,null),w.onAfterShadow(n,w,_,b,D,ee,null)}}let H=w.children;for(let D=0,W=H.length;D<W;D++)v(H[D],_,b,C,R,L)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let C=l[b],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function _M(n,e){function t(){let N=!1,fe=new Ft,ie=null,Ce=new Ft(0,0,0,0);return{setMask:function(we){ie!==we&&!N&&(n.colorMask(we,we,we,we),ie=we)},setLocked:function(we){N=we},setClear:function(we,Ae,je,xt,Me){Me===!0&&(we*=xt,Ae*=xt,je*=xt),fe.set(we,Ae,je,xt),Ce.equals(fe)===!1&&(n.clearColor(we,Ae,je,xt),Ce.copy(fe))},reset:function(){N=!1,ie=null,Ce.set(-1,0,0,0)}}}function i(){let N=!1,fe=!1,ie=null,Ce=null,we=null;return{setReversed:function(Ae){if(fe!==Ae){let je=e.get("EXT_clip_control");Ae?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),fe=Ae;let xt=we;we=null,this.setClear(xt)}},getReversed:function(){return fe},setTest:function(Ae){Ae?A(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(Ae){ie!==Ae&&!N&&(n.depthMask(Ae),ie=Ae)},setFunc:function(Ae){if(fe&&(Ae=im[Ae]),Ce!==Ae){switch(Ae){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case ma:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,fe&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){N=!1,ie=null,Ce=null,we=null,fe=!1}}}function s(){let N=!1,fe=null,ie=null,Ce=null,we=null,Ae=null,je=null,xt=null,Me=null;return{setTest:function(Qe){N||(Qe?A(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!N&&(n.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,gt,Fe){(ie!==Qe||Ce!==gt||we!==Fe)&&(n.stencilFunc(Qe,gt,Fe),ie=Qe,Ce=gt,we=Fe)},setOp:function(Qe,gt,Fe){(Ae!==Qe||je!==gt||xt!==Fe)&&(n.stencilOp(Qe,gt,Fe),Ae=Qe,je=gt,xt=Fe)},setLocked:function(Qe){N=Qe},setClear:function(Qe){Me!==Qe&&(n.clearStencil(Qe),Me=Qe)},reset:function(){N=!1,fe=null,ie=null,Ce=null,we=null,Ae=null,je=null,xt=null,Me=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,M=null,v=null,T=null,w=null,_=null,b=new Je(0,0,0),C=0,R=!1,L=null,F=null,H=null,D=null,W=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=G>=2);let B=null,Y={},ge=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),j=new Ft().fromArray(ge),xe=new Ft().fromArray(Se);function Ee(N,fe,ie,Ce){let we=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(N,Ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ie;je++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(fe+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ae}let Ie={};Ie[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(n.DEPTH_TEST),a.setFunc(ma),be(!1),he($u),A(n.CULL_FACE),J(Ur);function A(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function V(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function de(N,fe){return f[N]!==fe?(n.bindFramebuffer(N,fe),f[N]=fe,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ne(N,fe){let ie=p,Ce=!1;if(N){ie=d.get(fe),ie===void 0&&(ie=[],d.set(fe,ie));let we=N.textures;if(ie.length!==we.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,je=we.length;Ae<je;Ae++)ie[Ae]=n.COLOR_ATTACHMENT0+Ae;ie.length=we.length,Ce=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ie)}function Q(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let ae={[Fr]:n.FUNC_ADD,[wp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};ae[Tp]=n.MIN,ae[Ap]=n.MAX;let z={[Rp]:n.ZERO,[Cp]:n.ONE,[Pp]:n.SRC_COLOR,[Ju]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Ip]:n.ONE_MINUS_SRC_COLOR,[Ku]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function J(N,fe,ie,Ce,we,Ae,je,xt,Me,Qe){if(N===Ur){m===!0&&(V(n.BLEND),m=!1);return}if(m===!1&&(A(n.BLEND),m=!0),N!==Sp){if(N!==g||Qe!==R){if((x!==Fr||T!==Fr)&&(n.blendEquation(n.FUNC_ADD),x=Fr,T=Fr),Qe)switch(N){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $o:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",N);break}else switch(N){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yu:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",N);break}M=null,v=null,w=null,_=null,b.set(0,0,0),C=0,g=N,R=Qe}return}we=we||fe,Ae=Ae||ie,je=je||Ce,(fe!==x||we!==T)&&(n.blendEquationSeparate(ae[fe],ae[we]),x=fe,T=we),(ie!==M||Ce!==v||Ae!==w||je!==_)&&(n.blendFuncSeparate(z[ie],z[Ce],z[Ae],z[je]),M=ie,v=Ce,w=Ae,_=je),(xt.equals(b)===!1||Me!==C)&&(n.blendColor(xt.r,xt.g,xt.b,Me),b.copy(xt),C=Me),g=N,R=!1}function pe(N,fe){N.side===sn?V(n.CULL_FACE):A(n.CULL_FACE);let ie=N.side===En;fe&&(ie=!ie),be(ie),N.blending===rr&&N.transparent===!1?J(Ur):J(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ce=N.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?A(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function he(N){N!==yp?(A(n.CULL_FACE),N!==F&&(N===$u?n.cullFace(n.BACK):N===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),F=N}function ue(N){N!==H&&(X&&n.lineWidth(N),H=N)}function ye(N,fe,ie){N?(A(n.POLYGON_OFFSET_FILL),(D!==fe||W!==ie)&&(D=fe,W=ie,a.getReversed()&&(fe=-fe,ie=-ie),n.polygonOffset(fe,ie))):V(n.POLYGON_OFFSET_FILL)}function ze(N){N?A(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function He(N){N===void 0&&(N=n.TEXTURE0+ee-1),B!==N&&(n.activeTexture(N),B=N)}function Ue(N,fe,ie){ie===void 0&&(B===null?ie=n.TEXTURE0+ee-1:ie=B);let Ce=Y[ie];Ce===void 0&&(Ce={type:void 0,texture:void 0},Y[ie]=Ce),(Ce.type!==N||Ce.texture!==fe)&&(B!==ie&&(n.activeTexture(ie),B=ie),n.bindTexture(N,fe||Ie[N]),Ce.type=N,Ce.texture=fe)}function U(){let N=Y[B];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Le(){try{n.texSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function on(){try{n.compressedTexSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function rt(){try{n.texStorage2D(...arguments)}catch(N){it("WebGLState:",N)}}function P(){try{n.texStorage3D(...arguments)}catch(N){it("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Z(){try{n.texImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function _e(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function me(N,fe){u[N]!==fe&&(n.pixelStorei(N,fe),u[N]=fe)}function Te(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function De(N){xe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),xe.copy(N))}function le(N,fe){let ie=l.get(fe);ie===void 0&&(ie=new WeakMap,l.set(fe,ie));let Ce=ie.get(N);Ce===void 0&&(Ce=n.getUniformBlockIndex(fe,N.name),n.uniformBlockBinding(fe,Ce,Ce),ie.set(N,Ce))}function ce(N,fe,ie){let we=l.get(fe).get(N);c[we]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ie),c[we]=ie)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,Y={},f={},c={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,M=null,v=null,T=null,w=null,_=null,b=new Je(0,0,0),C=0,R=!1,L=null,F=null,H=null,D=null,W=null,j.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:V,bindFramebuffer:de,drawBuffers:ne,useProgram:Q,setBlending:J,setMaterial:pe,setFlipSided:be,setCullFace:he,setLineWidth:ue,setPolygonOffset:ye,setScissorTest:ze,activeTexture:He,bindTexture:Ue,unbindTexture:U,compressedTexImage2D:Dt,compressedTexImage3D:ct,texImage2D:S,texImage3D:Z,pixelStorei:me,getParameter:_e,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:rt,texStorage3D:P,texSubImage2D:Nt,texSubImage3D:Le,compressedTexSubImage2D:on,compressedTexSubImage3D:nt,scissor:Te,viewport:De,reset:Re}}function vM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):fo("canvas")}function x(P,S,Z){let _e=1,me=rt(P);if((me.width>Z||me.height>Z)&&(_e=Z/Math.max(me.width,me.height)),_e<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Te=Math.floor(_e*me.width),De=Math.floor(_e*me.height);f===void 0&&(f=g(Te,De));let le=S?g(Te,De):f;return le.width=Te,le.height=De,le.getContext("2d").drawImage(P,0,0,Te,De),et("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Te+"x"+De+")."),le}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function M(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,S,Z,_e,me,Te=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let De;_e&&(De=e.get("EXT_texture_norm16"),De||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=S;if(S===n.RED&&(Z===n.FLOAT&&(le=n.R32F),Z===n.HALF_FLOAT&&(le=n.R16F),Z===n.UNSIGNED_BYTE&&(le=n.R8),Z===n.UNSIGNED_SHORT&&De&&(le=De.R16_EXT),Z===n.SHORT&&De&&(le=De.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(le=n.R8UI),Z===n.UNSIGNED_SHORT&&(le=n.R16UI),Z===n.UNSIGNED_INT&&(le=n.R32UI),Z===n.BYTE&&(le=n.R8I),Z===n.SHORT&&(le=n.R16I),Z===n.INT&&(le=n.R32I)),S===n.RG&&(Z===n.FLOAT&&(le=n.RG32F),Z===n.HALF_FLOAT&&(le=n.RG16F),Z===n.UNSIGNED_BYTE&&(le=n.RG8),Z===n.UNSIGNED_SHORT&&De&&(le=De.RG16_EXT),Z===n.SHORT&&De&&(le=De.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(le=n.RG8UI),Z===n.UNSIGNED_SHORT&&(le=n.RG16UI),Z===n.UNSIGNED_INT&&(le=n.RG32UI),Z===n.BYTE&&(le=n.RG8I),Z===n.SHORT&&(le=n.RG16I),Z===n.INT&&(le=n.RG32I)),S===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(le=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(le=n.RGB16UI),Z===n.UNSIGNED_INT&&(le=n.RGB32UI),Z===n.BYTE&&(le=n.RGB8I),Z===n.SHORT&&(le=n.RGB16I),Z===n.INT&&(le=n.RGB32I)),S===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),Z===n.UNSIGNED_INT&&(le=n.RGBA32UI),Z===n.BYTE&&(le=n.RGBA8I),Z===n.SHORT&&(le=n.RGBA16I),Z===n.INT&&(le=n.RGBA32I)),S===n.RGB&&(Z===n.UNSIGNED_SHORT&&De&&(le=De.RGB16_EXT),Z===n.SHORT&&De&&(le=De.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),S===n.RGBA){let ce=Te?uo:St.getTransfer(me);Z===n.FLOAT&&(le=n.RGBA32F),Z===n.HALF_FLOAT&&(le=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(le=ce===It?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&De&&(le=De.RGBA16_EXT),Z===n.SHORT&&De&&(le=De.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(P,S){let Z;return P?S===null||S===_i||S===Br?Z=n.DEPTH24_STENCIL8:S===vi?Z=n.DEPTH32F_STENCIL8:S===La&&(Z=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===Br?Z=n.DEPTH_COMPONENT24:S===vi?Z=n.DEPTH_COMPONENT32F:S===La&&(Z=n.DEPTH_COMPONENT16),Z}function b(P,S){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ln&&P.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),y.register(P,S,S)}function R(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function L(P){H(P.target)}function F(P){D(P.target)}function H(P){P.removeEventListener("dispose",L),R(P),ee(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",F),R(P),G(P)}function W(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):H(S))}p.clear(),u.clear()}function ee(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Z=P.source,_e=d.get(Z);if(_e){let me=_e[S.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(P),Object.keys(_e).length===0&&d.delete(Z)}i.remove(P)}function X(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let Z=P.source,_e=d.get(Z);delete _e[S.__cacheKey],a.memory.textures--}function G(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&H(Z),P.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(S.__webglFramebuffer[me]))for(let Te=0;Te<S.__webglFramebuffer[me].length;Te++)n.deleteFramebuffer(S.__webglFramebuffer[me][Te]);else n.deleteFramebuffer(S.__webglFramebuffer[me]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[me])}else{if(Array.isArray(S.__webglFramebuffer))for(let me=0;me<S.__webglFramebuffer.length;me++)n.deleteFramebuffer(S.__webglFramebuffer[me]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let me=0;me<S.__webglColorRenderbuffer.length;me++)S.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[me]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _e=P.textures;for(let me=0,Te=_e.length;me<Te;me++){let De=i.get(_e[me]);De.__webglTexture&&(n.deleteTexture(De.__webglTexture),a.memory.textures--),i.remove(_e[me])}i.remove(P)}let k=0;function B(){k=0}function Y(){return k}function ge(P){k=P}function Se(){let P=k;return P>=s.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function j(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function xe(P,S){let Z=i.get(P);if(P.isVideoTexture&&on(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let _e=P.image;if(_e===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(Z,P,S);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+S)}function Ee(P,S){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pe(Z,P,S);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+S)}function Ie(P,S){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pe(Z,P,S);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+S)}function A(P,S){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){be(Z,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+S)}let V={[ws]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},de={[Ln]:n.NEAREST,[Wp]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[Ts]:n.LINEAR_MIPMAP_LINEAR},ne={[Yp]:n.NEVER,[mf]:n.ALWAYS,[Zp]:n.LESS,[df]:n.LEQUAL,[Jp]:n.EQUAL,[pf]:n.GEQUAL,[Kp]:n.GREATER,[jp]:n.NOTEQUAL};function Q(P,S){if(S.type===vi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===Wc||S.magFilter===Yo||S.magFilter===Ts||S.minFilter===kn||S.minFilter===Wc||S.minFilter===Yo||S.minFilter===Ts)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,V[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,V[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,V[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,de[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ln||S.minFilter!==Yo&&S.minFilter!==Ts||S.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ae(P,S){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),C(S));let _e=S.source,me=d.get(_e);me===void 0&&(me={},d.set(_e,me));let Te=j(S);if(Te!==P.__cacheKey){me[Te]===void 0&&(me[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),me[Te].usedTimes++;let De=me[P.__cacheKey];De!==void 0&&(me[P.__cacheKey].usedTimes--,De.usedTimes===0&&X(S)),P.__cacheKey=Te,P.__webglTexture=me[Te].texture}return Z}function z(P,S,Z){return Math.floor(Math.floor(P/Z)/S)}function J(P,S,Z,_e){let Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Z,_e,S.data);else{Te.sort((N,fe)=>N.start-fe.start);let De=0;for(let N=1;N<Te.length;N++){let fe=Te[De],ie=Te[N],Ce=fe.start+fe.count,we=z(ie.start,S.width,4),Ae=z(fe.start,S.width,4);ie.start<=Ce+1&&we===Ae&&z(ie.start+ie.count-1,S.width,4)===we?fe.count=Math.max(fe.count,ie.start+ie.count-fe.start):(++De,Te[De]=ie)}Te.length=De+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,fe=Te.length;N<fe;N++){let ie=Te[N],Ce=Math.floor(ie.start/4),we=Math.ceil(ie.count/4),Ae=Ce%S.width,je=Math.floor(Ce/S.width),xt=we,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,je),t.texSubImage2D(n.TEXTURE_2D,0,Ae,je,xt,Me,Z,_e,S.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function pe(P,S,Z){let _e=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_e=n.TEXTURE_3D);let me=ae(P,S),Te=S.source;t.bindTexture(_e,P.__webglTexture,n.TEXTURE0+Z);let De=i.get(Te);if(Te.version!==De.__version||me===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Me=St.getPrimaries(St.workingColorSpace),Qe=S.colorSpace===Rs?null:St.getPrimaries(S.colorSpace),gt=S.colorSpace===Rs||Me===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ce=x(S.image,!1,s.maxTextureSize);ce=nt(S,ce);let Re=r.convert(S.format,S.colorSpace),N=r.convert(S.type),fe=w(S.internalFormat,Re,N,S.normalized,S.colorSpace,S.isVideoTexture);Q(_e,S);let ie,Ce=S.mipmaps,we=S.isVideoTexture!==!0,Ae=De.__version===void 0||me===!0,je=Te.dataReady,xt=b(S,ce);if(S.isDepthTexture)fe=_(S.format===As,S.type),Ae&&(we?t.texStorage2D(n.TEXTURE_2D,1,fe,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,fe,ce.width,ce.height,0,Re,N,null));else if(S.isDataTexture)if(Ce.length>0){we&&Ae&&t.texStorage2D(n.TEXTURE_2D,xt,fe,Ce[0].width,Ce[0].height);for(let Me=0,Qe=Ce.length;Me<Qe;Me++)ie=Ce[Me],we?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ie.width,ie.height,Re,N,ie.data):t.texImage2D(n.TEXTURE_2D,Me,fe,ie.width,ie.height,0,Re,N,ie.data);S.generateMipmaps=!1}else we?(Ae&&t.texStorage2D(n.TEXTURE_2D,xt,fe,ce.width,ce.height),je&&J(S,ce,Re,N)):t.texImage2D(n.TEXTURE_2D,0,fe,ce.width,ce.height,0,Re,N,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){we&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,fe,Ce[0].width,Ce[0].height,ce.depth);for(let Me=0,Qe=Ce.length;Me<Qe;Me++)if(ie=Ce[Me],S.format!==Pi)if(Re!==null)if(we){if(je)if(S.layerUpdates.size>0){let gt=Ef(ie.width,ie.height,S.format,S.type);for(let Fe of S.layerUpdates){let Ut=ie.data.subarray(Fe*gt/ie.data.BYTES_PER_ELEMENT,(Fe+1)*gt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Fe,ie.width,ie.height,1,Re,Ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ie.width,ie.height,ce.depth,Re,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,fe,ie.width,ie.height,ce.depth,0,ie.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ie.width,ie.height,ce.depth,Re,N,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,fe,ie.width,ie.height,ce.depth,0,Re,N,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{we&&Ae&&t.texStorage2D(n.TEXTURE_2D,xt,fe,Ce[0].width,Ce[0].height);for(let Me=0,Qe=Ce.length;Me<Qe;Me++)ie=Ce[Me],S.format!==Pi?Re!==null?we?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,ie.width,ie.height,Re,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,fe,ie.width,ie.height,0,ie.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ie.width,ie.height,Re,N,ie.data):t.texImage2D(n.TEXTURE_2D,Me,fe,ie.width,ie.height,0,Re,N,ie.data)}else if(S.isDataArrayTexture)if(we){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,fe,ce.width,ce.height,ce.depth),je)if(S.layerUpdates.size>0){let Me=Ef(ce.width,ce.height,S.format,S.type);for(let Qe of S.layerUpdates){let gt=ce.data.subarray(Qe*Me/ce.data.BYTES_PER_ELEMENT,(Qe+1)*Me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ce.width,ce.height,1,Re,N,gt)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Re,N,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,ce.width,ce.height,ce.depth,0,Re,N,ce.data);else if(S.isData3DTexture)we?(Ae&&t.texStorage3D(n.TEXTURE_3D,xt,fe,ce.width,ce.height,ce.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Re,N,ce.data)):t.texImage3D(n.TEXTURE_3D,0,fe,ce.width,ce.height,ce.depth,0,Re,N,ce.data);else if(S.isFramebufferTexture){if(Ae)if(we)t.texStorage2D(n.TEXTURE_2D,xt,fe,ce.width,ce.height);else{let Me=ce.width,Qe=ce.height;for(let gt=0;gt<xt;gt++)t.texImage2D(n.TEXTURE_2D,gt,fe,Me,Qe,0,Re,N,null),Me>>=1,Qe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let Me=n.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ce.parentNode!==Me){Me.appendChild(ce),u.add(S),Me.onpaint=Qe=>{let gt=Qe.changedElements;for(let Fe of u)gt.includes(Fe.image)&&(Fe.needsUpdate=!0)},Me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{let gt=n.RGBA,Fe=n.RGBA,Ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,gt,Fe,Ut,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(we&&Ae){let Me=rt(Ce[0]);t.texStorage2D(n.TEXTURE_2D,xt,fe,Me.width,Me.height)}for(let Me=0,Qe=Ce.length;Me<Qe;Me++)ie=Ce[Me],we?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Re,N,ie):t.texImage2D(n.TEXTURE_2D,Me,fe,Re,N,ie);S.generateMipmaps=!1}else if(we){if(Ae){let Me=rt(ce);t.texStorage2D(n.TEXTURE_2D,xt,fe,Me.width,Me.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,N,ce)}else t.texImage2D(n.TEXTURE_2D,0,fe,Re,N,ce);M(S)&&S.mipmapsAutoUpdate===!0&&v(_e),De.__version=Te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function be(P,S,Z){if(S.image.length!==6)return;let _e=ae(P,S),me=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Z);let Te=i.get(me);if(me.version!==Te.__version||_e===!0){t.activeTexture(n.TEXTURE0+Z);let De=St.getPrimaries(St.workingColorSpace),le=S.colorSpace===Rs?null:St.getPrimaries(S.colorSpace),ce=S.colorSpace===Rs||De===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let Fe=0;Fe<6;Fe++)!Re&&!N?fe[Fe]=x(S.image[Fe],!0,s.maxCubemapSize):fe[Fe]=N?S.image[Fe].image:S.image[Fe],fe[Fe]=nt(S,fe[Fe]);let ie=fe[0],Ce=r.convert(S.format,S.colorSpace),we=r.convert(S.type),Ae=w(S.internalFormat,Ce,we,S.normalized,S.colorSpace),je=S.isVideoTexture!==!0,xt=Te.__version===void 0||_e===!0,Me=me.dataReady,Qe=b(S,ie);Q(n.TEXTURE_CUBE_MAP,S);let gt;if(S.isDepthTexture){if(Ae=_(S.format===As,S.type),xt)if(je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ie.width,ie.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ae,ie.width,ie.height,0,Ce,we,null)}else if(Re){je&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Ae,ie.width,ie.height);for(let Fe=0;Fe<6;Fe++){gt=fe[Fe].mipmaps;for(let Ut=0;Ut<gt.length;Ut++){let Cn=gt[Ut];S.format!==Pi?Ce!==null?je?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,0,0,Cn.width,Cn.height,Ce,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,Ae,Cn.width,Cn.height,0,Cn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,0,0,Cn.width,Cn.height,Ce,we,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,Ae,Cn.width,Cn.height,0,Ce,we,Cn.data)}}}else{if(gt=S.mipmaps,je&&xt){gt.length>0&&Qe++;let Fe=rt(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Ae,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(N){je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,fe[Fe].width,fe[Fe].height,Ce,we,fe[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ae,fe[Fe].width,fe[Fe].height,0,Ce,we,fe[Fe].data);for(let Ut=0;Ut<gt.length;Ut++){let Vs=gt[Ut].image[Fe].image;je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,0,0,Vs.width,Vs.height,Ce,we,Vs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,Ae,Vs.width,Vs.height,0,Ce,we,Vs.data)}}else{je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ce,we,fe[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ae,Ce,we,fe[Fe]);for(let Ut=0;Ut<gt.length;Ut++){let Cn=gt[Ut];je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,0,0,Ce,we,Cn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,Ae,Ce,we,Cn.image[Fe])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Te.__version=me.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function he(P,S,Z,_e,me,Te){let De=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),ce=w(Z.internalFormat,De,le,Z.normalized,Z.colorSpace),Re=i.get(S),N=i.get(Z);if(N.__renderTarget=S,!Re.__hasExternalTextures){let fe=Math.max(1,S.width>>Te),ie=Math.max(1,S.height>>Te);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Te,ce,fe,ie,S.depth,0,De,le,null):t.texImage2D(me,Te,ce,fe,ie,0,De,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Le(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,me,N.__webglTexture,0,Nt(S)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,me,N.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,S,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let _e=S.depthTexture,me=_e&&_e.isDepthTexture?_e.type:null,Te=_(S.stencilBuffer,me),De=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),Te,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),Te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Te,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,P)}else{let _e=S.textures;for(let me=0;me<_e.length;me++){let Te=_e[me],De=r.convert(Te.format,Te.colorSpace),le=r.convert(Te.type),ce=w(Te.internalFormat,De,le,Te.normalized,Te.colorSpace);Le(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),ce,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(P,S,Z){let _e=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(S.depthTexture);me.__renderTarget=S;let Te=_e?S.depthTexture.image[0]:S.depthTexture.image;(!me.__webglTexture||Te.width!==S.width||Te.height!==S.height)&&(Te.width=S.width,Te.height=S.height,S.depthTexture.needsUpdate=!0),_e?A(S.depthTexture,0):xe(S.depthTexture,0);let De=me.__webglTexture,le=Nt(S),ce=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Re=S.depthTexture.format===As?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Es)Le(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ce,De,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ce,De,0);else if(S.depthTexture.format===As)Le(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ce,De,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ce,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(P){let S=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let _e=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_e){let me=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_e.removeEventListener("dispose",me)};_e.addEventListener("dispose",me),S.__depthDisposeCallback=me}S.__boundDepthTexture=_e}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let _e=0;_e<6;_e++)ye(S.__webglFramebuffer[_e],P,_e);else P.texture.mipmaps.length>0?ye(S.__webglFramebuffer[0],P,0):ye(S.__webglFramebuffer,P,0);else if(Z){S.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[_e]),S.__webglDepthbuffer[_e]===void 0)S.__webglDepthbuffer[_e]=n.createRenderbuffer(),ue(S.__webglDepthbuffer[_e],P,!1);else{let me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=S.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ue(S.__webglDepthbuffer,P,!1);else{let me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,S,Z){let _e=i.get(P);S!==void 0&&he(_e.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ze(P)}function Ue(P){let S=P.texture,Z=i.get(P),_e=i.get(S);P.addEventListener("dispose",F),C(P);let me=P.textures,Te=P.isWebGLCubeRenderTarget===!0,De=me.length>1;if(De||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=S.version,a.memory.textures++),Te){Z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(S.mipmaps.length>0){Z.__webglFramebuffer[le]=[];for(let ce=0;ce<S.mipmaps.length;ce++)Z.__webglFramebuffer[le][ce]=n.createFramebuffer()}else Z.__webglFramebuffer[le]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let le=0;le<S.mipmaps.length;le++)Z.__webglFramebuffer[le]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(De)for(let le=0,ce=me.length;le<ce;le++){let Re=i.get(me[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Le(P)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let le=0;le<me.length;le++){let ce=me[le];Z.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[le]);let Re=r.convert(ce.format,ce.colorSpace),N=r.convert(ce.type),fe=w(ce.internalFormat,Re,N,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),ie=Nt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,fe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,Z.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),Q(n.TEXTURE_CUBE_MAP,S);for(let le=0;le<6;le++)if(S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)he(Z.__webglFramebuffer[le][ce],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else he(Z.__webglFramebuffer[le],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(De){for(let le=0,ce=me.length;le<ce;le++){let Re=me[le],N=i.get(Re),fe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,N.__webglTexture),Q(fe,Re),he(Z.__webglFramebuffer,P,Re,n.COLOR_ATTACHMENT0+le,fe,0),M(Re)&&v(fe)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,_e.__webglTexture),Q(le,S),S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)he(Z.__webglFramebuffer[ce],P,S,n.COLOR_ATTACHMENT0,le,ce);else he(Z.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,le,0);M(S)?v(le):S.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ze(P)}function U(P){let S=P.textures;for(let Z=0,_e=S.length;Z<_e;Z++){let me=S[Z];if(M(me)&&me.mipmapsAutoUpdate===!0){let Te=T(P),De=i.get(me).__webglTexture;t.bindTexture(Te,De),v(Te),t.unbindTexture()}}}let Dt=[];function ct(P){if(P.samples>0){if(Le(P)===!1){let S=P.textures,Z=P.width,_e=P.height,me=n.COLOR_BUFFER_BIT,Te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(P),le=S.length>1;if(le)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let N=i.get(S[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,Z,_e,0,0,Z,_e,me,n.NEAREST),c===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Dt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let N=i.get(S[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Nt(P){return Math.min(s.maxSamples,P.samples)}function Le(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function on(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function nt(P,S){let Z=P.colorSpace,_e=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ho&&Z!==Rs&&(St.getTransfer(Z)===It?(_e!==Pi||me!==ai)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Z)),S}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=B,this.getTextureUnits=Y,this.setTextureUnits=ge,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Ie,this.setTextureCube=A,this.rebindTextures=He,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Le,this.dispose=W}function yM(n,e){function t(i,s=Rs){let r,a=St.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===af)return n.BYTE;if(i===of)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===uf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===ar)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===Ko||i===jo)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===eh||i===th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===Qo||i===oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nh||i===ih)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rh)return r.COMPRESSED_R11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qo)return r.COMPRESSED_RG11_EAC;if(i===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===Sh||i===wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bh)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Th||i===el||i===Ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qn({vertexShader:MM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Nf,g={},x=t.getContextAttributes(),M=null,v=null,T=[],w=[],_=new ve,b=null,C=null,R=new On;R.viewport=new Ft;let L=new On;L.viewport=new Ft;let F=[R,L],H=new zc,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xe=T[j];return xe===void 0&&(xe=new ya,T[j]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(j){let xe=T[j];return xe===void 0&&(xe=new ya,T[j]=xe),xe.getGripSpace()},this.getHand=function(j){let xe=T[j];return xe===void 0&&(xe=new ya,T[j]=xe),xe.getHandSpace()};function ee(j){let xe=w.indexOf(j.inputSource);if(xe===-1)return;let Ee=T[xe];Ee!==void 0&&(Ee.update(j.inputSource,j.frame,l||a),Ee.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let j=0;j<T.length;j++){let xe=w[j];xe!==null&&(w[j]=null,T[j].disconnect(xe))}D=null,W=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ie=null,A=null;x.depth&&(A=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=x.stencil?As:Es,Ie=x.stencil?Br:_i);let V={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(V),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ei(f.textureWidth,f.textureHeight,{format:Pi,type:ai,depthTexture:new zi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ei(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(j){for(let xe=0;xe<j.removed.length;xe++){let Ee=j.removed[xe],Ie=w.indexOf(Ee);Ie>=0&&(w[Ie]=null,T[Ie].disconnect(Ee))}for(let xe=0;xe<j.added.length;xe++){let Ee=j.added[xe],Ie=w.indexOf(Ee);if(Ie===-1){for(let V=0;V<T.length;V++)if(V>=w.length){w.push(Ee),Ie=V;break}else if(w[V]===null){w[V]=Ee,Ie=V;break}if(Ie===-1)break}let A=T[Ie];A&&A.connect(Ee)}}function k(j,xe){xe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xe=j.near,Ee=j.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),H.near=L.near=R.near=xe,H.far=L.far=R.far=Ee,(D!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,W=H.far),H.layers.mask=j.layers.mask|6,R.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Ie=j.parent,A=H.cameras;k(H,Ie);for(let V=0;V<A.length;V++)k(A[V],Ie);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),B(j,H,Ie)};function B(j,xe,Ee){Ee===null?j.matrix.copy(xe.matrixWorld):(j.matrix.copy(Ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(xe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xe.projectionMatrix),j.projectionMatrixInverse.copy(xe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return g[j]};let Y=null;function ge(j,xe){if(h=xe.getViewerPose(l||a),p=xe,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ie=!1;Ee.length!==H.cameras.length&&(H.cameras.length=0,Ie=!0);for(let ne=0;ne<Ee.length;ne++){let Q=Ee[ne],ae=null;if(d!==null)ae=d.getViewport(Q);else{let J=u.getViewSubImage(f,Q);ae=J.viewport,ne===0&&(e.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(v))}let z=F[ne];z===void 0&&(z=new On,z.layers.enable(ne),z.viewport=new Ft,F[ne]=z),z.matrix.fromArray(Q.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Q.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(ae.x,ae.y,ae.width,ae.height),ne===0&&(H.matrix.copy(z.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ie===!0&&H.cameras.push(z)}let A=s.enabledFeatures;if(A&&A.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let ne=u.getDepthInformation(Ee[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,s.renderState)}if(A&&A.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let ne=0;ne<Ee.length;ne++){let Q=Ee[ne].camera;if(Q){let ae=g[Q];ae||(ae=new Eo,g[Q]=ae);let z=u.getCameraImage(Q);ae.sourceTexture=z}}}}for(let Ee=0;Ee<T.length;Ee++){let Ie=w[Ee],A=T[Ee];Ie!==null&&A!==void 0&&A.update(Ie,xe,l||a)}Y&&Y(j,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Se=new Um;Se.setAnimationLoop(ge),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}},SM=new ft,Xm=new st;Xm.set(-1,0,0,0,1,0,0,0,1);function wM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,bf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function EM(n,e,t,i){let s={},r={};function a(x,M){let v=M.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,M){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(x,T);let w=e.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let M=n.createBuffer(),v=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(x){let M=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,_=v.length;w<_;w++){let b=v[w];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],w,C,T);else h(b,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,v,T){if(f(x,M,v,T)===!0){let w=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let R=_[C],L=y(R,!0);u(R,x.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function u(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function f(x,M,v,T){let w=x.value,_=M+"_"+v;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let b=T[_],C=!1;for(let R=0;R<w.length;R++)d(w[R],b,R)===!0&&(C=!0);return C}return d(w,T,_)}function d(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let T=M[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let M=x.uniforms,v=0,T=16;for(let _=0,b=M.length;_<b;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,L=C.length;R<L;R++){let F=C[R],H=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(M[_])||Array.isArray(F.value),W=v;for(let X=0,G=H.length;X<G;X++){let k=H[X],B=y(k,D),Y=v%T,ge=Y%B.boundary,Se=Y+ge;v+=ge,Se!==0&&T-Se<B.storage&&(v+=T-Se),X===0&&(W=v),v+=B.storage}let ee=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ee((v-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function y(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):et("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let M=x.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var TM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function AM(){return ts===null&&(ts=new Sa(TM,16,16,ar,yi),ts.name="DFG_LUT",ts.minFilter=kn,ts.magFilter=kn,ts.wrapS=Ji,ts.wrapT=Ji,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Na=class{constructor(e={}){let{canvas:t=em(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,m=new Set([Kc,Jc,Zc]),g=new Set([ai,_i,La,Br,qc,$c]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,H=null,D=null,W=null;this._outputColorSpace=Kn;let ee=0,X=0,G=null,k=-1,B=null,Y=new Ft,ge=new Ft,Se=null,j=new Je(0),xe=0,Ee=t.width,Ie=t.height,A=1,V=null,de=null,ne=new Ft(0,0,Ee,Ie),Q=new Ft(0,0,Ee,Ie),ae=!1,z=new js,J=new Mc,pe=!1,be=!1,he=new ft,ue=new I,ye=new Ft,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ue(){return G===null?A:1}let U=i;function Dt(E,O){return t.getContext(E,O)}let ct,Nt,Le,on,nt,rt,P,S,Z,_e,me,Te,De,le,ce,Re,N,fe,ie,Ce,we,Ae,je;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),U===null){let O="webgl2";if(U=Dt(O,E),U===null)throw Dt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(E){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),it("WebGLRenderer: "+E.message),E}function xt(){ct=new kv(U),ct.init(),we=new yM(U,ct),Nt=new Av(U,ct,e,we),Le=new _M(U,ct),Nt.reversedDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),H=U.createFramebuffer(),D=U.createFramebuffer(),W=U.createFramebuffer(),on=new Hv(U),nt=new sM,rt=new vM(U,ct,Le,nt,Nt,we,on),P=new Ov(R),S=new Vx(U),Ae=new Ev(U,S),Z=new Bv(U,S,on,Ae),_e=new Vv(U,Z,S,Ae,on),fe=new Gv(U,Nt,rt),ce=new Rv(nt),me=new iM(R,P,ct,Nt,Ae,ce),Te=new wM(R,nt),De=new aM,le=new fM(ct),N=new wv(R,P,Le,_e,p,c),Re=new xM(R,_e,Nt),je=new EM(U,on,Nt,Le),ie=new Tv(U,ct,on),Ce=new zv(U,ct,on),on.programs=me.programs,R.capabilities=Nt,R.extensions=ct,R.properties=nt,R.renderLists=De,R.shadowMap=Re,R.state=Le,R.info=on}y!==ai&&(C=new Xv(y,t.width,t.height,o,s,r));let Me=new Uf(R,U);this.xr=Me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(E){E!==void 0&&(A=E,this.setSize(Ee,Ie,!1))},this.getSize=function(E){return E.set(Ee,Ie)},this.setSize=function(E,O,te=!0){if(Me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=E,Ie=O,t.width=Math.floor(E*A),t.height=Math.floor(O*A),te===!0&&(t.style.width=E+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Ee*A,Ie*A).floor()},this.setDrawingBufferSize=function(E,O,te){Ee=E,Ie=O,A=te,t.width=Math.floor(E*te),t.height=Math.floor(O*te),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(y===ai){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,O,te,$){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,O,te,$),Le.viewport(Y.copy(ne).multiplyScalar(Ue()).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,O,te,$){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,O,te,$),Le.scissor(ge.copy(Q).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){Le.setScissorTest(ae=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,te=!0){let $=0;if(E){let K=!1;if(G!==null){let Ne=G.texture.format;K=m.has(Ne)}if(K){let Ne=G.texture.type,Ge=g.has(Ne),Pe=N.getClearColor(),ke=N.getClearAlpha(),$e=Pe.r,ht=Pe.g,Mt=Pe.b;Ge?(x[0]=$e,x[1]=ht,x[2]=Mt,x[3]=ke,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=$e,M[1]=ht,M[2]=Mt,M[3]=ke,U.clearBufferiv(U.COLOR,0,M))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),N.dispose(),De.dispose(),le.dispose(),rt.dispose(),nt.dispose(),P.dispose(),_e.dispose(),Z.dispose(),Ae.dispose(),je.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ed),Me.removeEventListener("sessionend",Td),yr.stop()};function Qe(E){E.preventDefault(),xf("WebGLRenderer: Context Lost."),L=!0}function gt(){xf("WebGLRenderer: Context Restored."),L=!1;let E=on.autoReset,O=Re.enabled,te=Re.autoUpdate,$=Re.needsUpdate,K=Re.type;xt(),on.autoReset=E,Re.enabled=O,Re.autoUpdate=te,Re.needsUpdate=$,Re.type=K}function Fe(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){let O=E.target;O.removeEventListener("dispose",Ut),Cn(O)}function Cn(E){Vs(E),nt.remove(E)}function Vs(E){let O=nt.get(E).programs;O!==void 0&&(O.forEach(function(te){me.releaseProgram(te)}),E.isShaderMaterial&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,te,$,K,Ne){O===null&&(O=ze);let Ge=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=hg(E,O,te,$,K);Le.setMaterial($,Ge);let ke=te.index,$e=1;if($.wireframe===!0){if(ke=Z.getWireframeAttribute(te),ke===void 0)return;$e=2}let ht=te.drawRange,Mt=te.attributes.position,Ve=ht.start*$e,bt=(ht.start+ht.count)*$e;Ne!==null&&(Ve=Math.max(Ve,Ne.start*$e),bt=Math.min(bt,(Ne.start+Ne.count)*$e)),ke!==null?(Ve=Math.max(Ve,0),bt=Math.min(bt,ke.count)):Mt!=null&&(Ve=Math.max(Ve,0),bt=Math.min(bt,Mt.count));let gn=bt-Ve;if(gn<0||gn===1/0)return;Ae.setup(K,$,Pe,te,ke);let qt,zt=ie;if(ke!==null&&(qt=S.get(ke),zt=Ce,zt.setIndex(qt)),K.isMesh)$.wireframe===!0?(Le.setLineWidth($.wireframeLinewidth*Ue()),zt.setMode(U.LINES)):zt.setMode(U.TRIANGLES);else if(K.isLine){let Gn=$.linewidth;Gn===void 0&&(Gn=1),Le.setLineWidth(Gn*Ue()),K.isLineSegments?zt.setMode(U.LINES):K.isLineLoop?zt.setMode(U.LINE_LOOP):zt.setMode(U.LINE_STRIP)}else K.isPoints?zt.setMode(U.POINTS):K.isSprite&&zt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))zt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Gn=K._multiDrawStarts,We=K._multiDrawCounts,Jn=K._multiDrawCount,Pt=ke?S.get(ke).bytesPerElement:1,Mr=nt.get($).currentProgram.getUniforms();for(let Vn=0;Vn<Jn;Vn++)Mr.setValue(U,"_gl_DrawID",Vn),zt.render(Gn[Vn]/Pt,We[Vn])}else if(K.isInstancedMesh)zt.renderInstances(Ve,gn,K.count);else if(te.isInstancedBufferGeometry){let Gn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,We=Math.min(te.instanceCount,Gn);zt.renderInstances(Ve,gn,We)}else zt.render(Ve,gn)};function wd(E,O,te,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),pe===!0&&ce.setState(E,te,!1),E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Ja(E,O,$),E.side=Qi,E.needsUpdate=!0,Ja(E,O,$),E.side=sn):Ja(E,O,$)}this.compile=function(E,O,te=null){te===null&&(te=E),F!==null&&F.renderStart(E,O,te),w=le.get(te),w.init(O),b.push(w),te.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==te&&E.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),be=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,be),pe===!0&&ce.setGlobalState(this.clippingPlanes,O),F!==null&&Re.render(w.state.shadowsArray,te,O);let $=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ne=K.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let Pe=Ne[Ge];wd(Pe,te,O,K),$.add(Pe)}else wd(Ne,te,O,K),$.add(Ne)}),w=b.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,O,te=null){let $=this.compile(E,O,te);return new Promise(K=>{function Ne(){if($.forEach(function(Ge){let ke=nt.get(Ge).currentProgram;(ke===void 0||ke.isReady())&&$.delete(Ge)}),$.size===0){K(E);return}setTimeout(Ne,10)}ct.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ou=null;function lg(E){ou&&ou(E)}function Ed(){yr.stop()}function Td(){yr.start()}let yr=new Um;yr.setAnimationLoop(lg),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(E){ou=E,Me.setAnimationLoop(E),E===null?yr.stop():yr.start()},Me.addEventListener("sessionstart",Ed),Me.addEventListener("sessionend",Td),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,O);let te=Me.enabled===!0&&Me.isPresenting===!0,$=C!==null&&(G===null||te)&&C.begin(R,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(O),O=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,G),w=le.get(E,b.length),w.init(O),w.state.textureUnits=rt.getTextureUnits(),b.push(w),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?J.setFromArrayCamera(O):z.setFromProjectionMatrix(he,Ai,O.reversedDepth),be=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,be),T=De.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&lu(Ge,O,-1/0,R.sortObjects)}lu(E,O,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(V,de),He=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,He&&N.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ce.beginShadows();let K=w.state.shadowsArray;if(Re.render(K,E,O),pe===!0&&ce.endShadows(),($&&C.hasRenderPass())===!1){let Ge=T.opaque,Pe=T.transmissive;if(w.setupLights(),O.isArrayCamera){let ke=O.cameras;if(Pe.length>0)for(let $e=0,ht=ke.length;$e<ht;$e++){let Mt=ke[$e];Rd(Ge,Pe,E,Mt)}He&&N.render(E);for(let $e=0,ht=ke.length;$e<ht;$e++){let Mt=ke[$e];Ad(T,E,Mt,Mt.viewport)}}else Pe.length>0&&Rd(Ge,Pe,E,O),He&&N.render(E),Ad(T,E,O)}G!==null&&X===0&&(rt.updateMultisampleRenderTarget(G),rt.updateRenderTargetMipmap(G)),$&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),Ae.resetDefaultState(),k=-1,B=null,b.pop(),b.length>0?(w=b[b.length-1],rt.setTextureUnits(w.state.textureUnits),pe===!0&&ce.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,F!==null&&F.renderEnd()};function lu(E,O,te,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ge=O.isArrayCamera?J:z;if(!E.frustumCulled||E.intersectsFrustum(Ge)){$&&ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(he);let Pe=_e.update(E),ke=E.material;ke.visible&&T.push(E,Pe,ke,te,ye.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=O.isArrayCamera?J:z;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Pe=_e.update(E),ke=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ye.copy(E.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ye.copy(Pe.boundingSphere.center)),ye.applyMatrix4(E.matrixWorld).applyMatrix4(he)),Array.isArray(ke)){let $e=Pe.groups;for(let ht=0,Mt=$e.length;ht<Mt;ht++){let Ve=$e[ht],bt=ke[Ve.materialIndex];bt&&bt.visible&&T.push(E,Pe,bt,te,ye.z,Ve,O)}}else ke.visible&&T.push(E,Pe,ke,te,ye.z,null,O)}}}let Ne=E.children;for(let Ge=0,Pe=Ne.length;Ge<Pe;Ge++)lu(Ne[Ge],O,te,$)}function Ad(E,O,te,$){let{opaque:K,transmissive:Ne,transparent:Ge}=E;w.setupLightsView(te),pe===!0&&ce.setGlobalState(R.clippingPlanes,te),$&&Le.viewport(Y.copy($)),K.length>0&&Dl(K,O,te),Ne.length>0&&Dl(Ne,O,te),Ge.length>0&&Dl(Ge,O,te),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Rd(E,O,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Ve=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:Ve?yi:ai,minFilter:Ts,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[$.id],Ge=$.viewport||Y;Ne.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Pe=R.getRenderTarget(),ke=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(j),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),He&&N.render(te);let ht=R.toneMapping;R.toneMapping=es;let Mt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),pe===!0&&ce.setGlobalState(R.clippingPlanes,$),Dl(E,te,$),rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let bt=0,gn=O.length;bt<gn;bt++){let qt=O[bt],{object:zt,geometry:Gn,material:We,group:Jn}=qt;if(We.side===sn&&zt.layers.test($.layers)){let Pt=We.side;We.side=En,We.needsUpdate=!0,Cd(zt,te,$,Gn,We,Jn),We.side=Pt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Pe,ke,$e),R.setClearColor(j,xe),Mt!==void 0&&($.viewport=Mt),R.toneMapping=ht}function Dl(E,O,te){let $=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Ne=E.length;K<Ne;K++){let Ge=E[K],{object:Pe,geometry:ke,group:$e}=Ge,ht=Ge.material;ht.allowOverride===!0&&$!==null&&(ht=$),Pe.layers.test(te.layers)&&Cd(Pe,O,te,ke,ht,$e)}}function Cd(E,O,te,$,K,Ne){F!==null&&K.isNodeMaterial&&F.setObject(E,K),E.onBeforeRender(R,O,te,$,K,Ne),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,O,te,$,E,Ne),K.transparent===!0&&K.side===sn&&K.forceSinglePass===!1?(K.side=En,K.needsUpdate=!0,R.renderBufferDirect(te,O,$,K,E,Ne),K.side=Qi,K.needsUpdate=!0,R.renderBufferDirect(te,O,$,K,E,Ne),K.side=sn):R.renderBufferDirect(te,O,$,K,E,Ne),E.onAfterRender(R,O,te,$,K,Ne)}function Pd(E){let O=0;for(let te of E)te.texture!==null&&O++;return O}function Ja(E,O,te){O.isScene!==!0&&(O=ze);let $=nt.get(E),K=w.state.lights,Ne=w.state.shadowsArray,Ge=K.state.version,Pe=me.getParameters(E,K.state,Ne,O,te,w.state.lightProbeGridArray),ke=me.getProgramCacheKey(Pe),$e=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=P.get(E.envMap||$.environment,ht),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",Ut),$e=new Map,$.programs=$e,$.programVariants=new Map);let Mt=$e.get(ke);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===Ge)return Ld(E,Pe),Mt}else Pe.uniforms=me.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,te,Pe),E.onBeforeCompile(Pe,R),Mt=me.acquireProgram(Pe,ke),$e.set(ke,Mt),$.uniforms=Pe.uniforms;let Ve=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ce.uniform),Ld(E,Pe),$.needsLights=fg(E),$.lightsStateVersion=Ge,$.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Pd(w.state.lightProbeGridArray),$.currentProgram=Mt,$.uniformsList=null,Mt}function cg(E,O,te,$,K){let Ne=nt.get(E),Ge=Ne.currentProgram.id+","+$+","+K,Pe=Ne.programVariants.get(Ge);return Pe===void 0?(Pe=Ja(E,O,te),Ne.programVariants.set(Ge,Pe)):(Ne.currentProgram=Pe,Ne.uniformsList=null,Ne.outputColorSpace=$,Ne.toneMapping=K),Pe}function Id(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ld(E,O){let te=nt.get(E);te.outputColorSpace=O.outputColorSpace,te.batching=O.batching,te.batchingColor=O.batchingColor,te.instancing=O.instancing,te.instancingColor=O.instancingColor,te.instancingMorph=O.instancingMorph,te.skinning=O.skinning,te.morphTargets=O.morphTargets,te.morphNormals=O.morphNormals,te.morphColors=O.morphColors,te.morphTargetsCount=O.morphTargetsCount,te.numClippingPlanes=O.numClippingPlanes,te.numIntersection=O.numClipIntersection,te.vertexAlphas=O.vertexAlphas,te.vertexTangents=O.vertexTangents,te.toneMapping=O.toneMapping}function hg(E,O,te,$,K){O.isScene!==!0&&(O=ze),rt.resetTextureUnits();let Ne=O.fog,Ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,Pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:St.workingColorSpace,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=P.get($.envMap||Ge,ke),ht=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Mt=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!te.morphAttributes.position,bt=!!te.morphAttributes.normal,gn=!!te.morphAttributes.color,qt=es;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(qt=R.toneMapping);let zt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Gn=zt!==void 0?zt.length:0,We=nt.get($),Jn=w.state.lights;if(pe===!0&&(be===!0||E!==B)){let tn=E===B&&$.id===k;ce.setState($,E,tn)}let Pt=!1,Mr=!1;$.version===We.__version?We.needsLights&&We.lightsStateVersion!==Jn.state.version||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==$e||$.fog===!0&&We.fog!==Ne||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ce.numPlanes||We.numIntersection!==ce.numIntersection)||We.vertexAlphas!==ht||We.vertexTangents!==Mt||We.morphTargets!==Ve||We.morphNormals!==bt||We.morphColors!==gn||We.morphTargetsCount!==Gn||We.numLightProbeGrids!==Pd(w.state.lightProbeGridArray)?Pt=!0:(We.outputColorSpace!==Pe||We.toneMapping!==qt)&&(Mr=!0):(Pt=!0,We.__version=$.version);let Vn=We.currentProgram;(Pt===!0||Mr===!0)&&(Vn=Mr===!0?cg($,O,K,Pe,qt):Ja($,O,K),F&&$.isNodeMaterial&&F.onUpdateProgram($,Vn,We));let Nl=!1,Ws=!1,br=!1,Rt=Vn.getUniforms(),Fn=We.uniforms;if(Le.useProgram(Vn.program)&&(Nl=!0,Ws=!0,br=!0),$.id!==k&&(k=$.id,Ws=!0),Nl||B!==E){Le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(U,"projectionMatrix",E.projectionMatrix),Rt.setValue(U,"viewMatrix",E.matrixWorldInverse);let Pn=Rt.map.cameraPosition;Pn!==void 0&&Pn.setValue(U,ue.setFromMatrixPosition(E.matrixWorld)),Nt.logarithmicDepthBuffer&&Rt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Rt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,Ws=!0,br=!0)}if(We.needsLights&&(Jn.state.sunShadowMap.length>0&&Rt.setValue(U,"sunShadowMap",Jn.state.sunShadowMap,rt),Jn.state.directionalShadowMap.length>0&&Rt.setValue(U,"directionalShadowMap",Jn.state.directionalShadowMap,rt),Jn.state.spotShadowMap.length>0&&Rt.setValue(U,"spotShadowMap",Jn.state.spotShadowMap,rt),Jn.state.pointShadowMap.length>0&&Rt.setValue(U,"pointShadowMap",Jn.state.pointShadowMap,rt)),K.isSkinnedMesh){Rt.setOptional(U,K,"bindMatrix"),Rt.setOptional(U,K,"bindMatrixInverse");let tn=K.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Rt.setValue(U,"boneTexture",tn.boneTexture,rt))}K.isBatchedMesh&&(Rt.setOptional(U,K,"batchingTexture"),Rt.setValue(U,"batchingTexture",K._matricesTexture,rt),Rt.setOptional(U,K,"batchingIdTexture"),Rt.setValue(U,"batchingIdTexture",K._indirectTexture,rt),Rt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(U,"batchingColorTexture",K._colorsTexture,rt));let Ni=te.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&fe.update(K,te,Vn),(Ws||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,Rt.setValue(U,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Fn.envMapIntensity.value=O.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=AM()),Ws){if(Rt.setValue(U,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&ug(Fn,br),Ne&&$.fog===!0&&Te.refreshFogUniforms(Fn,Ne),Te.refreshMaterialUniforms(Fn,$,A,Ie,w.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){let tn=v,Pn=0;for(let xs of w.state.lightProbeGridArray)xs.texture!==null&&(tn.textures[Pn]=xs.texture,tn.min[Pn]=xs.boundingBox.min,tn.max[Pn]=xs.boundingBox.max,tn.resolution[Pn]=xs.resolution,Pn++);for(let xs in tn)tn[xs].length=Pn;Fn.probesSH.value=tn.textures,Fn.probesMin.value=tn.min,Fn.probesMax.value=tn.max,Fn.probesResolution.value=tn.resolution}Da.upload(U,Id(We),Fn,rt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Da.upload(U,Id(We),Fn,rt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Rt.setValue(U,"center",K.center),Rt.setValue(U,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(U,"normalMatrix",K.normalMatrix),Rt.setValue(U,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let tn=$.uniformsGroups;for(let Pn=0,xs=tn.length;Pn<xs;Pn++){let Nd=tn[Pn];je.update(Nd,Vn),je.bind(Nd,Vn)}}return Vn}function ug(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function fg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,O,te){let $=nt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),nt.get(E.texture).__webglTexture=O,nt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let te=nt.get(E);te.__webglFramebuffer=O,te.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,te=0){G=E,ee=O,X=te;let $=null,K=!1,Ne=!1;if(E){let Pe=nt.get(E);if(Pe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(U.FRAMEBUFFER,Pe.__webglFramebuffer),Y.copy(E.viewport),ge.copy(E.scissor),Se=E.scissorTest,Le.viewport(Y),Le.scissor(ge),Le.setScissorTest(Se),k=-1;return}else if(Pe.__webglFramebuffer===void 0)rt.setupRenderTarget(E);else if(Pe.__hasExternalTextures)rt.rebindTextures(E,nt.get(E.texture).__webglTexture,nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ht=E.depthTexture;if(Pe.__boundDepthTexture!==ht){if(ht!==null&&nt.has(ht)&&(E.width!==ht.image.width||E.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let $e=nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[O])?$=$e[O][te]:$=$e[O],K=!0):E.samples>0&&rt.useMultisampledRTT(E)===!1?$=nt.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[te]:$=$e,Y.copy(E.viewport),ge.copy(E.scissor),Se=E.scissorTest}else Y.copy(ne).multiplyScalar(A).floor(),ge.copy(Q).multiplyScalar(A).floor(),Se=ae;if(te!==0&&($=H),Le.bindFramebuffer(U.FRAMEBUFFER,$)&&Le.drawBuffers(E,$),Le.viewport(Y),Le.scissor(ge),Le.setScissorTest(Se),K){let Pe=nt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pe.__webglTexture,te)}else if(Ne){let Pe=O;for(let ke=0;ke<E.textures.length;ke++){let $e=nt.get(E.textures[ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ke,$e.__webglTexture,te,Pe)}}else if(E!==null&&te!==0){let Pe=nt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,te)}k=-1};function Dd(E){let O=nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Nt.textureFormatReadable(E.format),O.__typeReadable=Nt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,te,$,K,Ne,Ge,Pe=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge],Array.isArray(ke)&&(ke=ke[0])),ke){Le.bindFramebuffer(U.FRAMEBUFFER,ke);try{let $e=E.textures[Pe],ht=$e.format,Mt=$e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe);let Ve=Dd($e);if(Ve.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&te>=0&&te<=E.height-K&&U.readPixels(O,te,$,K,we.convert(ht),we.convert(Mt),Ne)}finally{let $e=G!==null?nt.get(G).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,O,te,$,K,Ne,Ge,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge],Array.isArray(ke)&&(ke=ke[0])),ke)if(O>=0&&O<=E.width-$&&te>=0&&te<=E.height-K){Le.bindFramebuffer(U.FRAMEBUFFER,ke);let $e=E.textures[Pe],ht=$e.format,Mt=$e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe);let Ve=Dd($e);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,Ne.byteLength,U.STREAM_READ),U.readPixels(O,te,$,K,we.convert(ht),we.convert(Mt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let gn=G!==null?nt.get(G).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,gn);let qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nm(U,qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ne),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(qt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,te=0){let $=Math.pow(2,-te),K=Math.floor(E.image.width*$),Ne=Math.floor(E.image.height*$),Ge=O!==null?O.x:0,Pe=O!==null?O.y:0;rt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,Ge,Pe,K,Ne),Le.unbindTexture()},this.copyTextureToTexture=function(E,O,te=null,$=null,K=0,Ne=0){let Ge,Pe,ke,$e,ht,Mt,Ve,bt,gn,qt=E.isCompressedTexture?E.mipmaps[Ne]:E.image;if(te!==null)Ge=te.max.x-te.min.x,Pe=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,ht=te.min.y,Mt=te.isBox3?te.min.z:0;else{let Rt=Math.pow(2,-K);Ge=Math.floor(qt.width*Rt),Pe=Math.floor(qt.height*Rt),E.isDataArrayTexture?ke=qt.depth:E.isData3DTexture?ke=Math.floor(qt.depth*Rt):ke=1,$e=0,ht=0,Mt=0}$!==null?(Ve=$.x,bt=$.y,gn=$.z):(Ve=0,bt=0,gn=0);let zt=we.convert(O.format),Gn=we.convert(O.type),We;O.isData3DTexture?(rt.setTexture3D(O,0),We=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(rt.setTexture2DArray(O,0),We=U.TEXTURE_2D_ARRAY):(rt.setTexture2D(O,0),We=U.TEXTURE_2D),Le.activeTexture(U.TEXTURE0),Le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),Le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Le.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Jn=Le.getParameter(U.UNPACK_ROW_LENGTH),Pt=Le.getParameter(U.UNPACK_IMAGE_HEIGHT),Mr=Le.getParameter(U.UNPACK_SKIP_PIXELS),Vn=Le.getParameter(U.UNPACK_SKIP_ROWS),Nl=Le.getParameter(U.UNPACK_SKIP_IMAGES);Le.pixelStorei(U.UNPACK_ROW_LENGTH,qt.width),Le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qt.height),Le.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),Le.pixelStorei(U.UNPACK_SKIP_ROWS,ht),Le.pixelStorei(U.UNPACK_SKIP_IMAGES,Mt);let Ws=E.isDataArrayTexture||E.isData3DTexture,br=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Rt=nt.get(E),Fn=nt.get(O),Ni=nt.get(Rt.__renderTarget),tn=nt.get(Fn.__renderTarget);Le.bindFramebuffer(U.READ_FRAMEBUFFER,Ni.__webglFramebuffer),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Pn=0;Pn<ke;Pn++)Ws&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(E).__webglTexture,K,Mt+Pn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(O).__webglTexture,Ne,gn+Pn)),U.blitFramebuffer($e,ht,$e+Ge,ht+Pe,Ve,bt,Ve+Ge,bt+Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||nt.has(E)){let Rt=nt.get(E),Fn=nt.get(O);Le.bindFramebuffer(U.READ_FRAMEBUFFER,D),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Ni=0;Ni<ke;Ni++)Ws?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.__webglTexture,K,Mt+Ni):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,K),br?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,Ne,gn+Ni):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,Ne),K!==0?U.blitFramebuffer($e,ht,$e+Ge,ht+Pe,Ve,bt,Ve+Ge,bt+Pe,U.COLOR_BUFFER_BIT,U.NEAREST):br?U.copyTexSubImage3D(We,Ne,Ve,bt,gn+Ni,$e,ht,Ge,Pe):U.copyTexSubImage2D(We,Ne,Ve,bt,$e,ht,Ge,Pe);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else br?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(We,Ne,Ve,bt,gn,Ge,Pe,ke,zt,Gn,qt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(We,Ne,Ve,bt,gn,Ge,Pe,ke,zt,qt.data):U.texSubImage3D(We,Ne,Ve,bt,gn,Ge,Pe,ke,zt,Gn,qt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ne,Ve,bt,Ge,Pe,zt,Gn,qt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ne,Ve,bt,qt.width,qt.height,zt,qt.data):U.texSubImage2D(U.TEXTURE_2D,Ne,Ve,bt,Ge,Pe,zt,Gn,qt);Le.pixelStorei(U.UNPACK_ROW_LENGTH,Jn),Le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt),Le.pixelStorei(U.UNPACK_SKIP_PIXELS,Mr),Le.pixelStorei(U.UNPACK_SKIP_ROWS,Vn),Le.pixelStorei(U.UNPACK_SKIP_IMAGES,Nl),Ne===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(We),Le.unbindTexture()},this.initRenderTarget=function(E){nt.get(E).__webglFramebuffer===void 0&&rt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?rt.setTextureCube(E,0):E.isData3DTexture?rt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?rt.setTexture2DArray(E,0):rt.setTexture2D(E,0),Le.unbindTexture()},this.resetState=function(){ee=0,X=0,G=null,Le.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Dh=class extends Ci{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Gt;e.deleteAttribute("uv");let t=new yn({side:En}),i=new yn,s=new Xo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new vt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new mi(e,i,6),o=new Ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new vt(e,Fa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new vt(e,Fa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new vt(e,Fa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new vt(e,Fa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new vt(e,Fa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new vt(e,Fa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fa(n){return new zo({color:0,emissive:16777215,emissiveIntensity:n})}var is=[{id:"nugget",name:"Nugget",kind:"Chick",rar:"common",st:[7,8,5,3],cd:9,pow:"Big flap",txt:"Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds."},{id:"slick",name:"Slick",kind:"Penguin",rar:"common",st:[8,5,6,4],cd:8,pow:"Belly slide",txt:"Dives across the court, takes out anyone in the way and comes up with the ball."},{id:"bonk",name:"Bonk",kind:"Ram",rar:"common",st:[6,5,4,9],cd:8,pow:"Headbutt",txt:"Charges horns first, flattening opponents and knocking the ball loose."},{id:"ribbit",name:"Ribbit",kind:"Frog",rar:"common",st:[5,9,6,3],cd:9,pow:"Tongue snatch",txt:"Whips out the costume tongue and pulls the ball in from up to half a court away."},{id:"boulder",name:"Boulder",kind:"Golem",rar:"rare",st:[3,4,5,10],cd:12,pow:"Quake slam",txt:"Leaps up and stomps the court. Every grounded opponent nearby falls over."},{id:"inky",name:"Inky",kind:"Octopus",rar:"rare",st:[6,6,7,5],cd:11,pow:"Ink smoke",txt:"Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim."},{id:"prickle",name:"Prickle",kind:"Cactus",rar:"rare",st:[4,5,9,6],cd:11,pow:"Spike armour",txt:"Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball."},{id:"gizmo",name:"Gizmo",kind:"Robot",rar:"rare",st:[6,4,8,6],cd:12,pow:"Ball magnet",txt:"Rips the ball from anyone close, then pulls loose balls in for 3 seconds."},{id:"brrutus",name:"Brrutus",kind:"Yeti",rar:"epic",st:[5,6,7,9],cd:12,pow:"Deep freeze",txt:"Locks the closest opponent in a block of ice for over 2 seconds."},{id:"boo",name:"Boo",kind:"Ghost",rar:"epic",st:[8,7,7,3],cd:10,pow:"Vanish",txt:"With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it."},{id:"tank",name:"Tank",kind:"Turtle",rar:"epic",st:[4,4,8,9],cd:13,pow:"Shell wall",txt:"Plants a giant shell for 5 seconds. Opponents and their shots bounce off it."},{id:"ember",name:"Ember",kind:"Dragon",rar:"legend",st:[7,8,9,7],cd:12,pow:"Fireball",txt:"Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra."},{id:"orbit",name:"Orbit",kind:"Alien",rar:"legend",st:[6,8,10,5],cd:14,pow:"Black hole",txt:"Opens a black hole that drags opponents in and flings the ball back to Orbit."},{id:"regal",name:"King Regal",kind:"Lion",rar:"legend",st:[7,9,7,9],cd:13,pow:"Royal slam",txt:"Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near."},{id:"patch",name:"Patch",kind:"Scarecrow",rar:"legend",st:[8,7,8,6],cd:13,pow:"Leaf dash",txt:"Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession."},{id:"flurry",name:"Flurry",kind:"Snowman",rar:"legend",st:[5,6,9,8],cd:12,pow:"Snow hook",txt:"Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside."}],oi=Object.fromEntries(is.map(n=>[n.id,n])),Mi={common:["Common","#5d6b78"],rare:["Rare","#1f6fb2"],epic:["Epic","#8b3a9c"],legend:["Legendary","#b5730a"]},ss=["common","rare","epic","legend"];var Cs=Math.PI,hr=[{id:"base",name:"Standard",rar:"common",dur:.54,win:1,hop:1,txt:"Clean two-foot form. No surprises.",k:[[0,.38,1.2,-.12],[.35,.34,1.65,-.1],[.7,.14,2.55,-.08],[1,.2,2.98,-.06]]},{id:"push",name:"Push shot",rar:"common",dur:.48,win:.92,hop:.75,txt:"Shoved straight from the chest. Quick but less forgiving.",both:1,k:[[0,.4,1.3,0],[.5,.36,1.8,0],[1,.5,2.72,0]]},{id:"high",name:"High release",rar:"common",dur:.58,win:1.06,hop:1.05,txt:"Let go at full stretch, so it is harder to contest.",hard:.15,k:[[0,.36,1.3,-.1],[.4,.26,2.2,-.1],[.7,.02,2.82,-.1],[1,.08,3.12,-.1]]},{id:"quick",name:"Quick flick",rar:"rare",dur:.42,win:1,hop:.85,txt:"Barely dips before it is gone.",k:[[0,.34,1.6,-.1],[.4,.24,2.3,-.1],[1,.2,2.96,-.06]]},{id:"side",name:"Sidewinder",rar:"rare",dur:.5,win:1.1,hop:1,txt:"Loads up beside the ear and slings across.",k:[[0,.36,1.2,-.3],[.4,.2,1.9,-.42],[.75,.02,2.55,-.46],[1,.18,2.96,-.18]]},{id:"hang",name:"Hang time",rar:"rare",dur:.6,win:1.22,hop:1.45,tuck:1,txt:"Huge lift with a pause at the top. The widest rare window.",k:[[0,.38,1.1,-.1],[.4,.3,1.9,-.1],[.65,.1,2.7,-.08],[.85,.05,2.75,-.08],[1,.2,3,-.06]]},{id:"fade",name:"Fadeaway",rar:"epic",dur:.5,win:1.14,hop:1.1,lean:-.4,kick:1,hard:.35,drift:-2.6,txt:"Drifts back from the hoop, so contests hurt it less.",k:[[0,.36,1.3,-.1],[.4,.28,2,-.12],[.7,.02,2.72,-.12],[1,.12,3.05,-.1]]},{id:"onehand",name:"One hander",rar:"epic",dur:.45,win:1.16,hop:1,solo:1,txt:"The off hand never touches it.",k:[[0,.34,1.2,-.32],[.35,.36,1.9,-.34],[.7,.12,2.7,-.3],[1,.24,3.02,-.2]]},{id:"turn",name:"Turnaround",rar:"epic",dur:.5,win:1.18,hop:1.1,turn:Cs,hard:.25,txt:"Starts with the back to the hoop and spins into the shot.",k:[[0,.4,1.2,0],[.45,.3,2,-.08],[.75,.1,2.7,-.1],[1,.18,3.02,-.08]]},{id:"catapult",name:"Catapult",rar:"legend",dur:.48,win:1.36,hop:1.05,both:1,hard:.2,txt:"Loads behind the head and whips over the top.",k:[[0,.36,1.5,0],[.4,.12,2.65,0],[.72,-.36,2.55,0],[1,.22,3.08,0]]},{id:"lightning",name:"Lightning",rar:"legend",dur:.35,win:1.22,hop:.85,txt:"The fastest release in the game.",k:[[0,.3,2,-.1],[.45,.16,2.6,-.08],[1,.2,3,-.06]]},{id:"cyclone",name:"Cyclone",rar:"legend",dur:.52,win:1.45,hop:1.4,turn:Cs*2,hard:.3,txt:"A full spin in the air before the flick. The biggest window of all.",k:[[0,.36,1.2,-.1],[.4,.24,1.8,0],[.75,.08,2.75,-.08],[1,.2,3.04,-.06]]}],Hr=[1,.62,2.87,-.04],Nh=[-.2,.9,-1.15,1.45],rs=[{id:"one",name:"One-hand slam",rar:"common",d:.5,h:.45,range:3,pow:.1,fl:0,txt:"Simple and fast.",legs:Nh,k:[[0,.35,1.1,-.3],[.45,.2,2.5,-.35],[.72,.05,3.15,-.25],Hr]},{id:"two",name:"Two-hand power",rar:"common",d:.52,h:.4,range:2.8,pow:.35,fl:0,both:1,hang:.35,txt:"Strong through contact, then hangs on the rim.",legs:[-.5,1.1,-.9,1.3],k:[[0,.4,1.2,0],[.5,.25,2.6,0],[.75,-.08,3.05,0],[1,.62,2.87,0]]},{id:"toma",name:"Tomahawk",rar:"common",d:.58,h:.6,range:3.4,pow:.15,fl:2,txt:"Cocked way back behind the head.",legs:Nh,k:[[0,.35,1.1,-.3],[.4,.2,2.4,-.35],[.68,-.5,2.72,-.28],[.85,-.1,3.2,-.2],Hr]},{id:"reverse",name:"Reverse",rar:"rare",d:.62,h:.6,range:3.2,pow:.25,fl:4,both:1,spin:Cs,txt:"Turns around in the air and throws it in backwards.",legs:[-.7,1.4,-.7,1.4],k:[[0,.4,1.2,0],[.45,.35,2.2,0],[.78,.12,3.12,0],[1,-.58,2.88,0]]},{id:"clutch",name:"Double clutch",rar:"rare",d:.66,h:.75,range:3.4,pow:.3,fl:4,both:1,txt:"Shows it, hides it, then brings it back up.",legs:[-1.2,1.7,-1.2,1.7],k:[[0,.4,1.2,0],[.28,.3,2.8,0],[.55,.42,1.25,0],[.8,-.05,3.05,0],[1,.62,2.87,0]]},{id:"hammer",name:"Side hammer",rar:"rare",d:.6,h:.6,range:3.6,pow:.3,fl:4,roll:.5,txt:"Leans sideways and swings it round the outside.",legs:[.2,1.3,-1.3,1.2],k:[[0,.35,1.1,-.35],[.45,.05,1.9,-.82],[.75,.1,2.8,-.72],[1,.6,2.87,-.06]]},{id:"statue",name:"Statue of Liberty",rar:"rare",d:.68,h:.8,range:4,pow:.1,fl:5,txt:"Arm straight up the whole way.",legs:[.2,.5,-1.2,1.5],k:[[0,.35,1.1,-.3],[.25,.05,3.15,-.28],[.8,0,3.25,-.25],Hr]},{id:"wind",name:"Windmill",rar:"epic",d:.78,h:.95,range:4,pow:.25,fl:8,txt:"A full circle down, back and over.",legs:[-.3,1.3,-1.1,1.6],k:[[0,.4,1.2,-.3],[.18,.62,2.1,-.3],[.34,.58,1,-.36],[.5,-.12,.82,-.5],[.66,-.62,1.7,-.5],[.82,-.25,2.95,-.38],Hr]},{id:"t360",name:"360",rar:"epic",d:.74,h:.9,range:3.8,pow:.25,fl:8,spin:Cs*2,txt:"One full spin before the slam.",legs:[-.6,1.5,-.8,1.5],k:[[0,.4,1.2,-.2],[.4,.28,1.9,-.16],[.76,.08,3.05,-.24],Hr]},{id:"cradle",name:"Rock the cradle",rar:"epic",d:.74,h:.9,range:4,pow:.3,fl:8,txt:"Cuffs the ball on the wrist and rocks it round.",legs:Nh,k:[[0,.35,1.1,-.35],[.28,.45,1.5,-.45],[.5,-.45,1.35,-.6],[.7,-.45,2.4,-.52],[.86,-.05,3.15,-.3],Hr]},{id:"behind",name:"Behind the back",rar:"epic",d:.78,h:.95,range:3.8,pow:.2,fl:9,swap:.52,txt:"Swaps hands behind the back in mid-air.",legs:[-.8,1.6,-.8,1.6],k:[[0,.35,1.1,-.35],[.3,.1,1.5,-.5],[.45,-.36,1.2,-.28],[.58,-.36,1.2,.26],[.7,.15,1.7,.5],[.85,.02,3.05,.3],[1,.62,2.87,.04]]},{id:"east",name:"Eastbay",rar:"legend",d:.84,h:1.1,range:4.4,pow:.3,fl:14,swap:.55,txt:"Between the legs, switches hands and hammers it home.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"scorp",name:"Scorpion",rar:"legend",d:.84,h:1.1,range:4,pow:.35,fl:15,spin:Cs,early:1,lean:-.75,txt:"Back to the hoop, ball up behind like a tail, finished without looking.",legs:[.55,2,.4,2.1],k:[[0,.4,1.2,-.3],[.3,.25,1.3,-.42],[.55,-.45,1.35,-.36],[.75,-.72,2.2,-.24],[.9,-.6,2.95,-.1],[1,-.6,2.86,0]]},{id:"wind360",name:"360 windmill",rar:"legend",d:.9,h:1.2,range:4.2,pow:.3,fl:16,spin:Cs*2,txt:"Full spin and full circle at once.",legs:[-.5,1.5,-1.1,1.6],k:[[0,.4,1.2,-.3],[.2,.6,2,-.3],[.36,.55,1,-.36],[.52,-.12,.85,-.5],[.67,-.6,1.7,-.5],[.83,-.25,2.95,-.38],Hr]},{id:"east360",name:"360 Eastbay",rar:"legend",d:.94,h:1.3,range:4.2,pow:.3,fl:18,spin:Cs*2,swap:.55,txt:"Spins a full turn while the ball goes between the legs.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"honey",name:"Honey dip",rar:"legend",d:.76,h:1.2,range:4,pow:.5,fl:14,up:.42,hang:.8,txt:"Arm through the rim to the elbow, then hangs there.",legs:Nh,k:[[0,.35,1.1,-.3],[.5,.1,2.6,-.3],[.78,0,3.3,-.2],[1,.64,2.55,-.03]]},{id:"flip",name:"Front flip",rar:"legend",d:.96,h:1.35,range:4.4,pow:.3,fl:18,both:1,flip:Cs*2,txt:"A full somersault, then two hands. Only a mascot would try it.",legs:[-1.9,2.1,-1.9,2.1],k:[[0,.4,1.3,0],[.3,.34,1.5,0],[.65,.34,1.6,0],[.86,-.05,3.05,0],[1,.62,2.87,0]]}],Rn=Object.fromEntries(hr.map(n=>[n.id,n])),Dn=Object.fromEntries(rs.map(n=>[n.id,n]));var ol=n=>{let e=n&&typeof n=="object"?n:{},t=(i,s,r)=>typeof s=="string"&&Object.hasOwn(i,s)?s:r;return{js:t(Rn,e.js,"base"),open:t(Dn,e.open,"one"),traf:t(Dn,e.traf,"two")}};function qm(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=n[t-1]||i,a=n[t+2]||s,o=Math.max(0,Math.min(1,(e-i[0])/(s[0]-i[0]))),c=o*o,l=c*o,h=[1,2,3].map(u=>{let f=(s[u]-r[u])*.5*(r===i?.6:1),d=(a[u]-i[u])*.5*(a===s?.6:1);return(2*l-3*c+1)*i[u]+(l-2*c+o)*f+(-2*l+3*c)*s[u]+(l-c)*d});return h[1]=Math.min(h[1],2.95-.25*Math.abs(h[2])),h}var al=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t));function Uh(n,e){let t=Dn[n],i=Math.sin(Math.min(1,e*1.05)*Cs)**.7,s=t.legs;return{ball:qm(t.k,e),both:!!t.both,hand:t.swap&&e>t.swap?0:1,spin:(t.spin||0)*(t.early?al(.05,.5,e):al(.1,.82,e)),flip:(t.flip||0)*al(.12,.84,e),lean:(t.lean||.12)*i,roll:(t.roll||0)*i,legs:[s[0]*i,.25+s[1]*i,s[2]*i,.25+s[3]*i]}}function Fh(n,e){let t=Rn[n];e=Math.min(1,e);let i=al(.3,1,e);return{ball:qm(t.k,e),both:!!t.both,solo:!!t.solo,hand:1,spin:t.turn?t.turn*(al(.1,.8,e)-1):0,lean:(t.lean||0)*i,kick:t.kick?i:0,tuck:t.tuck?i:0}}var Ds=17.5,$r=9.4,Sn=15.5,Ot=3.85,Gi=.44,ni=.2,ll=Sn+.72,RM=1.2,$m=18.8,Ym=10.6,Hi=17.6,bi=9.5,Ls=20,fr=8.4,ul=1/60,Wr={rookie:{n:"Rookie",spread:.2,spd:.8,react:.3,steal:.3,pw:.25,dr:.35,lag:2.6,lvl:1,win:100},pro:{n:"Pro",spread:.11,spd:.92,react:.6,steal:.6,pw:.6,dr:.8,lag:5,lvl:2,win:160},star:{n:"All-star",spread:.055,spd:1,react:.85,steal:.95,pw:1.2,dr:1.3,lag:9,lvl:4,win:240}},CM=["flutter","slide","ram","tongue","quake","spikes","magnet","ice","fire","leaf","hook"],Of={cross:{n:"Crossover",d:.32},behind:{n:"Behind the back",d:.38},tween:{n:"Between the legs",d:.36},spin:{n:"Spin move",d:.46},step:{n:"Step back",d:.4},hesi:{n:"Hesitation",d:.36}},PM=Object.keys(Of),IM=rs.map(n=>n.id),jt=Math.random,Gr=Math.PI,rn=(n,e,t)=>Math.max(e,Math.min(t,n)),ka=(n,e,t)=>n+(e-n)*t,ur=n=>n<0?-1:1,jm=n=>n[jt()*n.length|0],Ba=()=>(jt()+jt()+jt()-1.5)/1.5,bn=Math.hypot,oe=null,Ii=n=>n?-Sn:Sn,Xr=n=>n?-1:1,Yn=(n,e)=>n.m.st[e]+(n.lvl-1)*.5,ot=(...n)=>oe.ev.push(n),wt=(n,e)=>bn(n.x-e.x,(n.z||0)-(e.z||0)),as=n=>({x:Ii(n.team),z:0}),Is=n=>bn(Ii(n.team)-n.x,n.z),Bn=n=>oe.teams[1-n.team],Vr=(n,e)=>e.reduce((t,i)=>!t||wt(i,n)<wt(t,n)?i:t,null),kf=(n,e)=>Bn(n).filter(t=>wt(t,n)<e),Kt=(n,e)=>{let t=e.x-n.x,i=(e.z||0)-n.z,s=bn(t,i)||1;return[t/s,i/s]},kh=(n,e)=>{let[t,i]=Kt(n,e);n.dx=t,n.dz=i};function LM(n,e,t,i=1){return{m:oi[n],team:e,i:t,lvl:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,dx:Xr(e),dz:0,hand:1,gnd:!0,stun:0,stun0:0,cd:oi[n].cd*.4,fx:{},ch:0,chT:0,dunk:null,hold:0,mv:null,mvc:0,spam:0,burst:0,beat:0,step:0,got:9,stl:0,safe:0,sw:0,ai:{},pts:0,blk:0,ste:0,ank:0,flair:0,tx:0,ty:0,tz:0,dr:0,hum:null,name:"",load:ol()}}function zf(n){let e=(i,s)=>i.map((r,a)=>Object.assign(LM(r.id,s,a,r.lvl),{hum:r.hum||null,name:r.name||"",load:ol(r.load)})),t=[...e(n.teams[0],0),...e(n.teams[1],1)];return oe={pl:t,teams:[t.filter(i=>!i.team),t.filter(i=>i.team)],score:[0,0],time:n.len*60,ph:"ready",pt:1.4,ot:!1,D:Wr[n.foe]||Wr.pro,o:n,inp:n.ctl||[null,null],ctl:[n.ctl&&n.ctl[0]?0:-1,n.ctl&&n.ctl[1]?0:-1],ent:[],eid:1,ev:[],b:{x:0,y:3,z:0,vx:0,vy:0,vz:0,own:null,last:null,shot:null,no:null,noT:0,to:null,fire:!1,snow:!1,idle:0}},Hf(),ot("call","Tip-off"),oe}function Qm(n){let e=[["common"],["common","rare"],["rare","epic"],["epic","legend"]][rn(n-1,0,3)],t=i=>jm(i.filter(s=>e.includes(s.rar))).id;return{js:t(hr),open:t(rs),traf:t(rs)}}function e0(n){oe.teams.forEach((e,t)=>e.forEach((i,s)=>{let r=Xr(t),a=[0,-4.6,4.6][s];i.x=n<0?-r*(1.4+s*1.2):t===n?-r*(s?1.5:5):-r*(s?-2.5+6:-1.5+1.2),n>=0&&t!==n&&(i.x=-r*(s?5:1.2)*1),i.z=n<0?a:a*1.1,i.y=i.vx=i.vy=i.vz=0,i.gnd=!0,i.dx=r,i.dz=0,i.stun=i.ch=i.beat=i.hold=i.burst=0,i.dunk=i.mv=null,i.ai={},i.fx={}}))}function Hf(){e0(-1),Object.assign(oe.b,{x:0,y:1.6,z:0,vx:0,vy:0,vz:0,own:null,shot:null,to:null,fire:!1,snow:!1,no:null,idle:0}),oe.ph="ready",oe.pt=1.2,oe.tipping=!0}function qr(n){let e=oe.b;e.own=n,e.shot=e.to=null,e.fire=e.snow=!1,e.last=n.team,n.safe=.5,n.ch=0,n.mv=null,n.got=0,n.ai.plan=null,e.idle=0,oe.ctl[n.team]>=0&&(oe.ctl[n.team]=n.i)}function DM(n){e0(n),qr(oe.teams[n][0]),oe.ph="ready",oe.pt=.6,oe.tipping=!1}function Oh(n,e,t,i){let s=oe.b;s.own&&(s.own.ch=0,s.own.dunk=s.own.mv=null),s.no=i||s.own,s.noT=.45,s.own=s.shot=s.to=null,s.vx=n,s.vy=e,s.vz=t,s.idle=0}function Ps(n,e,t=0,i=0,s=0){n.dunk&&n.dunk.mega||(oe.b.own===n&&Oh(-n.dx*2+t*.3,5,-n.dz*2+i*.3),n.stun=Math.max(n.stun,e),n.ch=0,n.dunk=n.mv=null,n.hold=0,n.vx+=t,n.vz+=i,s&&(n.vy=s,n.gnd=!1),n.stun0=n.stun)}var fl={paint:{n:"Paint",w:.18,c:.6},mid:{n:"Mid-range",w:.126,c:.7},corner:{n:"Corner 3",w:.108,c:.74},three:{n:"Three",w:.09,c:.78},deep:{n:"Deep three",w:.058,c:.85},half:{n:"Way out",w:.027,c:.9}};function hl(n){let e=Is(n);return e<4?"paint":e<=fr?"mid":e>fr+6?"half":e>fr+2.1?"deep":Math.abs(n.z)>6.4&&Math.abs(Ii(n.team)-n.x)<4.6?"corner":"three"}function NM(n){let e=0,[t,i]=Kt(n,as(n));for(let s of Bn(n)){if(s.stun||s.beat>.15)continue;let r=wt(n,s);if(r>2.5)continue;let[a,o]=Kt(n,s),c=a*t+o*i;e=Math.max(e,rn(1-(r-.75)/1.75,0,1)*(c>-.2?1:.5)*(s.y>.25?1.15:.85))}return Math.min(1,e)}function t0(n){let e=fl[hl(n)],t=Rn[n.load.js],i=NM(n)*(1-(t.hard||0)),s=e.w*(.62+Yn(n,2)*.065)*t.win*(1-.62*i);return n.mvg>2.5&&(s*=.78),n.step>0?s*=1.3:n.got<.9&&(s*=1.18),n.ink&&(s*=.35),n.fx.fire>0&&(s=1),{z:hl(n),c:e.c,w:rn(s,.012,1),con:i}}function n0(n,e){return oe=n,t0(e)}var Yr=n=>n.chT/Rn[n.load.js].dur;function i0(n,e,t,i,s){let r=Math.max(t,n.y)+s,a=Math.sqrt(2*Ls*(r-n.y)),o=a/Ls+Math.sqrt(2*(r-t)/Ls);n.vy=a,n.vx=(e-n.x)/o,n.vz=(i-n.z)/o}function UM(n){let e=oe.b,t=Ii(n.team),i=Is(n),s=Yr(n),r=t0(n),a=Math.max(0,Math.abs(s-r.c)-r.w),o=n.fx.fire>0,c=a===0,[l,h]=Kt(n,as(n)),u=0,f=0;!o&&!c&&(u=(a*2.1+.1)*(s<r.c?-1:1)+Ba()*r.con*.3,f=Ba()*(.16+r.con*.35+a*.7)),i>20&&(u+=Ba()*(i-19)*.2),n.ch=0,e.own=null,e.x=n.x+l*.2,e.z=n.z+h*.2,e.y=n.y+2.95,i0(e,t+l*u-h*f,Ot,h*u+l*f,.9+i*.17),e.no=n,e.noT=.5,e.last=n.team,e.fire=o,e.snow=!1,e.idle=0,e.shot={by:n,team:n.team,pts:(i>fr?3:2)+(o?1:0),live:!0,fire:o,perfect:c,t:0},n.fx.fire=0,n.sw=.5,n.step=0,n.dx=l,n.dz=h,ot("shot",c?1:0),ot("fb",oe.pl.indexOf(n),c?"Perfect":(s<r.c?r.c-s>.2?"Very early":"Early":s-r.c>.2?"Very late":"Late")+(r.con>.45?", contested":""),c?1:0)}function s0(n){let e=Bn(n).some(t=>!t.stun&&wt(n,t)<2.4);return Dn[e?n.load.traf:n.load.open]}function r0(n){if(n.y>.9)return!1;let e=Is(n),t=s0(n);if(e<2.3)return!0;let[i,s]=Kt(n,as(n));return e<t.range+Yn(n,1)*.06&&n.vx*i+n.vz*s>2.6}function a0(n,e){let t=e?Dn[n.load.open]:s0(n),i=Ii(n.team),s=Xr(n.team),r=n.x-i,a=n.z,o=bn(r,a)||1;r/=o,a/=o,r*s>-.3&&(r=-.3*s,a=ur(n.z||1)*.954),n.ch=0,n.mv=null,n.dunk={id:t.id,t:0,d:e?Math.max(1,t.d*1.2):t.d,x0:n.x,y0:n.y,z0:n.z,tx:i+r*.62,tz:a*.62,ty:Ot-2.73+(t.up||0),pts:e?3:2,mega:e,tried:new Set},n.dx=-r,n.dz=-a,n.gnd=!1,ot("jump")}function FM(n,e,t){if(oe.b.own!==n||n.ch||n.dunk||n.stun||n.mvc>0||!n.gnd)return;let[s,r]=Kt(n,as(n)),a=bn(e,t),o,c=-r,l=s,h=0,u=0,f=0,d=0;a>.2&&(f=(e*s+t*r)/a,d=(e*c+t*l)/a);let p=Vr(n,Bn(n)),y=6.2+Yn(n,0)*.28;if(a<=.2?o="hesi":f<-.5?o="step":f>.72?o="spin":o=n.lastMv==="cross"&&n.spam>.2?"behind":n.lastMv==="behind"&&n.spam>.2?"tween":"cross",o==="hesi")h=n.vx*.15,u=n.vz*.15;else if(o==="step")h=-s*(y+1.2)+c*d*2,u=-r*(y+1.2)+l*d*2,n.step=.85;else if(o==="spin"){let[x,M]=Kt(n,p),v=ur(-(x*c+M*l)||jt()-.5);h=s*y*.95+c*v*3.6,u=r*y*.95+l*v*3.6}else{let x=ur(d);h=c*x*y*1.02+s*2.4,u=l*x*y*1.02+r*2.4,n.hand=0}let m=n.handS??-1,g=m;o!=="hesi"&&(g=-m),n.mv={k:o,t:0,d:Of[o].d,vx:h,vz:u,h0:m},n.handS=g,n.mvc=Of[o].d+.14,n.lastMv=o,n.burst=o==="hesi"?.9:.4,ot("move",o);for(let x of Bn(n)){if(wt(n,x)>2.5||x.stun||x.fx.spikes>0)continue;let v=.42+(Yn(n,0)-Yn(x,0))*.03+(x.sw>0||x.stl>.3?.25:0)+(x.y>.2?.2:0)-n.spam*.16+(o==="hesi"?.05:0);jt()<rn(v,.1,.9)&&(o!=="hesi"&&jt()<.2+Yn(n,0)*.012?(Ps(x,1.25,h*.12,u*.12),n.ank++,ot("call","Ankle breaker"),ot("hit",x.x,x.y,x.z)):x.beat=.62)}n.spam=Math.min(3,n.spam+1)}function OM(n){let e=oe.b;if(n.stun||n.dunk||n.hold)return;if(e.own===n){r0(n)?a0(n):n.ch||(n.ch=1,n.chT=0,n.mv=null,n.mvg=bn(n.vx,n.vz)*(n.step>0?.2:1),n.hop=!n.gnd);return}if(n.stl>0)return;n.stl=.7,n.sw=.3;let t=e.own;if(t&&t.team!==n.team&&wt(n,t)<1.65&&Math.abs(t.y-n.y)<1.2&&!t.dunk){if(kh(n,t),t.fx.spikes>0)return Ps(n,.9,-n.dx*5,-n.dz*5,3);if(t.safe>0)return;let[i,s]=Kt(t,n),r=i*t.dx+s*t.dz<-.2;jt()<rn(.34+(Yn(n,3)-Yn(t,3))*.03+(r?.15:0),.1,.7)*(t.mv?.35:1)*(t.ch?.6:1)?(qr(n),n.ste++,ot("call","Steal"),ot("steal")):n.beat=Math.max(n.beat,.28)}}function kM(n,e,t){let i=oe.b,s=oe.teams[n.team];if(!n.stun){if(i.own===n){let r=s.filter(d=>d!==n);if(!r.length||n.dunk)return;let a=bn(e,t),o=a>.2?e/a:n.dx,c=a>.2?t/a:n.dz,l=d=>{let[p,y]=Kt(n,d);return p*o+y*c-wt(n,d)*.02-(d.stun?1:0)},h=r.sort((d,p)=>l(p)-l(d))[0],u=wt(n,h),f=.18+u/22;kh(n,h),i.x=n.x+n.dx*.4,i.z=n.z+n.dz*.4,i.y=n.y+1.8,i.own=null,i.vx=(h.x+h.vx*f*.7-i.x)/f,i.vz=(h.z+h.vz*f*.7-i.z)/f,i.vy=(h.y+1.7-i.y)/f+Ls*f/2,i.no=n,i.noT=.4,i.to=h,i.last=n.team,i.shot=null,i.idle=0,n.ch=0,n.mv=null,n.sw=.2,ot("pass")}else if(oe.ctl[n.team]>=0&&s.length>1){let r=s.filter(a=>a!==n).sort((a,o)=>wt(a,i)-wt(o,i));oe.ctl[n.team]=r[0].i}}}function BM(n){n.stun||n.dunk||n.hold||(n.gnd||n.fx.flutter>0)&&(n.vy=n.gnd?6.5+Yn(n,1)*.18:5.4,n.gnd=!1,ot("jump"))}function Ff(n,e,t,i,s){oe.ent.push({id:oe.eid++,k:e,p:n,team:n.team,x:t,z:i,nx:n.dx,nz:n.dz,l:s,t:0})}var ti=(n,e,t=3)=>{let i=oe.b.own;return i&&i.team!==n.team&&wt(n,i)<e&&Math.abs(i.y-n.y)<t},Oa=n=>(kh(n,oe.b),!0),Zm=n=>oe.b.own===n&&wt(Vr(n,Bn(n)),n)<2,zM={inside:[1,.7],outside:[.8,.6]},o0=(n,e)=>e.some(t=>!t.stun&&wt(t,n)<1.9&&t.y+2>n.y);function HM(n){let e=oe.b,t=Ii(n.team),i=Is(n),s=i>fr,r=jt()<zM[s?"outside":"inside"][o0(n,Bn(n))?1:0],[a,o]=Kt(n,as(n));n.ch=0,n.mv=null,n.dx=a,n.dz=o,n.fx.hook=.6,n.gnd&&(n.vy=5,n.gnd=!1),e.own=null,e.x=n.x,e.z=n.z,e.y=n.y+3.15;let c=r?0:(jt()<.5?-1:1)*(Gi+.05);i0(e,t+a*c,Ot+(r?0:.15),o*c,1.2+i*.15),e.no=n,e.noT=.5,e.last=n.team,e.fire=!1,e.snow=!0,e.idle=0,e.to=null,e.shot={by:n,team:n.team,pts:s?3:2,live:!0,fire:!1,hook:r?"in":"out",perfect:r,t:0},ot("shot",0)}var cl=n=>n.shot&&(n.shot.fire||n.shot.hook&&n.shot.live),Bf={patch:{u(n){n.fx.leaf=25,n.had=oe.b.own?.team===n.team,n.vx=n.dx*13,n.vz=n.dz*13},ai:n=>oe.b.own===n||oe.b.own?.team===n.team},flurry:{needsBall:!0,u:HM,ai:n=>oe.b.own===n&&Is(n)<(o0(n,Bn(n))?fr:11)},nugget:{u(n){n.fx.flutter=4,n.vy=8,n.gnd=!1},ai:n=>!oe.b.own&&oe.b.y>2.8&&wt(oe.b,n)<3},slick:{u(n){ti(n,6)&&Oa(n),n.fx.slide=.6,n.hit=new Set},ai:n=>ti(n,4.5,1)&&Oa(n)},bonk:{u(n){ti(n,6)&&Oa(n),n.fx.ram=.5,n.hit=new Set},ai:n=>ti(n,4,1)&&Oa(n)},ribbit:{u(n){let e=oe.b,t=e.own;kh(n,e);let i=t!==n&&wt(e,n)<15&&!(t&&t.team===n.team)&&!(t&&t.dunk&&t.dunk.mega)&&!cl(e);n.fx.tongue=.36,n.tx=i?e.x:n.x+n.dx*5,n.tz=i?e.z:n.z+n.dz*5,n.ty=i?e.y:n.y+2.2,i&&(t&&(t.ch=0,t.dunk=t.mv=null),qr(n),ot("call","Snatched"))},ai:n=>ti(n,13,5)||!oe.b.own&&!oe.b.shot&&wt(oe.b,n)<13},boulder:{u(n){n.vy=8.5,n.gnd=!1,n.fx.quake=3},ai:n=>ti(n,5,.5)},inky:{u(n){let e=oe.b.own===n?0:1.5;Ff(n,"ink",n.x+n.dx*e,n.z+n.dz*e,5)},ai:n=>ti(n,4,3)},prickle:{u(n){n.fx.spikes=4},ai:n=>Zm(n)||ti(n,2,1)},gizmo:{u(n){n.fx.magnet=3;let e=oe.b.own;e&&e.team!==n.team&&wt(e,n)<4.5&&!(e.dunk&&e.dunk.mega)&&(Oh((n.x-e.x)*2,5,(n.z-e.z)*2,e),ot("call","Yoink"))},ai:n=>ti(n,4,3)||!oe.b.own&&!oe.b.shot},brrutus:{u(n){let e=oe.b.own&&oe.b.own.team!==n.team?oe.b.own:Vr(n,Bn(n));wt(e,n)>18||(Ps(e,2.3),e.fx.ice=e.stun,ot("frost",e.x,e.y,e.z),ot("call","Frozen"))},ai:n=>ti(n,10,9)||Zm(n)},boo:{u(n){let e=oe.b,t=e.own;if(ot("puff",n.x,n.y,n.z),t===n){let[i,s]=Kt(n,as(n)),r=Math.min(10,Math.max(0,Is(n)-2));n.x+=i*r,n.z+=s*r,n.dx=i,n.dz=s}else if(t&&t.team===n.team)n.x=Ii(n.team)-Xr(n.team)*3,n.z=0;else{let i=t?t.dx*.9:0,s=t?t.dz*.9:0;n.x=rn(e.x+i,-Hi,Hi),n.z=rn(e.z+s,-bi,bi),n.y=t?t.y:rn(e.y-1.6,0,2),n.gnd=!1,n.vy=0,!(t&&t.dunk&&t.dunk.mega)&&!cl(e)&&(t&&(t.ch=0,t.dunk=t.mv=null),qr(n),ot("call","Boo"))}ot("puff",n.x,n.y,n.z)},ai:n=>ti(n,30,2)||oe.b.own===n&&Is(n)>6},tank:{u(n){ti(n,8)&&Oa(n),Ff(n,"wall",rn(n.x+n.dx*1.5,-Hi,Hi),rn(n.z+n.dz*1.5,-bi,bi),5)},ai:n=>ti(n,4,2)&&Oa(n)},ember:{u(n){n.fx.fire=7},ai:n=>oe.b.own===n&&Is(n)<14},orbit:{u(n){let e=oe.b.own&&oe.b.own.team!==n.team?oe.b.own:Vr(n,Bn(n)),[t,i]=Kt(e,n);Ff(n,"hole",rn(e.x+t*1.6,-Sn,Sn),rn(e.z+i*1.6,-bi,bi),2.8)},ai:n=>ti(n,30,9)},regal:{u(n){oe.b.own===n?a0(n,!0):(kf(n,5.5).forEach(e=>{let[t,i]=Kt(n,e);Ps(e,1.4,t*9,i*9,4)}),ot("ring",n.x,n.z),ot("call","Roar"))},ai:n=>oe.b.own===n||ti(n,4,2)}};function GM(n){n.cd>0||n.stun||n.dunk||n.hold||oe.ph!=="play"||n.fx.leaf>0||Bf[n.m.id].needsBall&&oe.b.own!==n||(n.cd=n.m.cd,Bf[n.m.id].u(n),ot("power",n.x,n.z))}function l0(n,e,t,i,s,r){if(oe.ph!=="play")return;oe.score[n]+=e,t&&t.team===n&&(t.pts+=e),oe.ph="dead",oe.pt=1.9,oe.win=n;for(let o of oe.pl)o.fx.leaf=0;ot("score",n,i||"");let a=r&&Dn[r].name;ot("call",i==="mega"?"Royal "+a.toLowerCase():i==="poster"?"Poster, "+a.toLowerCase():i==="dunk"?a:i==="fire"?"Fireball, +"+e:i==="hook"?"Snow hook, "+e+" points":s?e>2?"Swish, 3 points":"Swish":e>2?"3 points":"Bucket"),oe.ot&&(oe.over=!0)}function VM(n,e){let t=oe.b,i={mx:0,mz:0},s=Xr(n.team),r=as(n),a=t.own,o=oe.teams[n.team],c=n.team&&oe.o.foe!=="friend"||oe.o.auto?oe.D:Wr.pro,l=Vr(n,Bn(n)),h=wt(l,n),u=n.ai;if(n.stun||n.dunk||n.hold)return i;let f=C=>jt()<C*e,d=(C,R,L=.3)=>{let F=C-n.x,H=R-n.z,D=bn(F,H);if(D>L){let W=Math.min(1,D/.9);i.mx=F/D*W,i.mz=H/D*W}},p=(C,R)=>[r.x-s*C*Math.cos(R),rn(C*Math.sin(R),-8.9,8.9)];if(n.cd<=0&&f(c.pw*1.6)&&Bf[n.m.id].ai(n)&&(i.power=1),a===n){let C=Is(n);if(u.held=(u.held||0)+e,n.ch)return Yr(n)>=u.rel&&(i.release=1),i;if(!u.plan){let k=Yn(n,2),B=jt()<(k>7?.42:.62);u.plan=B?"rim":p(jm([5.6,9.2,9.4,9.3]),Ba()*1.5),u.held=0,u.wig=Ba()}let R=u.plan==="rim",L=R?[r.x-s*1.2,u.wig*1.4]:u.plan,[F,H]=Kt(n,{x:L[0],z:L[1]}),[D,W]=Kt(n,l),ee=h<2.1&&D*F+W*H>.35&&!l.stun&&l.beat<=0;if(R&&r0(n)&&(C<2.6||jt()<.2))return i.act=1,i.mx=F,i.mz=H,i;let X=!R&&bn(L[0]-n.x,L[1]-n.z)<.5,G=h>2.4||l.stun||l.beat>0;if(X||u.held>5.5&&C<11||G&&C<9.6&&C>4&&f(.55+(n.step>0?3:0))||n.fx.fire>0&&C<12)return i.act=1,u.rel=rn(fl[hl(n)].c+Ba()*c.spread*1.7,.2,1.1),i;if(d(L[0],L[1]),ee){let k=-H,B=F,Y=Math.sin(oe.time*1.7+n.i)>0?1:-1;if(i.mx=i.mx*.55+k*Y*.75,i.mz=i.mz*.55+B*Y*.75,f(c.dr*2.6)){let ge=jt();i.dr=1,ge<.5?(i.mx=k*Y,i.mz=B*Y):ge<.75?(i.mx=F,i.mz=H):ge<.9?(i.mx=-F,i.mz=-H):i.mx=i.mz=0}o.length>1&&f(1.1)&&(i.pass=1)}return i}if(!a){let C=(t.vy+Math.sqrt(Math.max(0,t.vy*t.vy+2*Ls*Math.max(0,t.y-.8))))/Ls,R={x:rn(t.x+t.vx*Math.min(C,1.2),-Hi,Hi),z:rn(t.z+t.vz*Math.min(C,1.2),-bi,bi)};if(t.shot&&t.shot.live){let F=Xr(t.shot.team);R={x:Ii(t.shot.team)-F*(1.5+n.i*.7),z:[.4,-1.8,1.8][n.i]*(n.team?-1:1)}}return Vr(R,o.filter(F=>!F.stun))===n||t.to===n||t.shot&&t.shot.live?(d(R.x,R.z,.2),n.gnd&&t.y>2.7&&t.y<4.5&&wt(t,n)<1.1&&t.vy<2&&f(7*c.react+2)&&(i.jump=1)):d(R.x-s*(3+n.i*1.5),R.z+(n.i%2?3.5:-3.5),.8),i}if(a.team===n.team){let C=o.filter(D=>D!==a).indexOf(n),R=Math.atan2(a.z,(r.x-a.x)*s);u.cut=(u.cut||0)-e,u.cut<-3-n.i&&f(.35)&&(u.cut=1.3);let L=rn(R+(C?-1:1)*(R>.4?-1.15:(R<-.4,1.15))*(C&&Math.abs(R)>.4?1.6:1),-1.45,1.45),[F,H]=u.cut>0?[r.x-s*2.2,Math.sin(L)*1.6]:p(9.1,L);return d(F,H,.6),i.look=a,i}let y=Bn(n),m={x:-r.x,z:0},g=o.filter(C=>!C.stun),x=y[n.i]||a;if(x!==a){let C=o[a.i];(!C||C.stun||C.beat>0)&&Vr(a,g)===n&&(x=a)}let M=1-Math.exp(-c.lag*e);u.gx=u.gx==null?x.x:ka(u.gx,x.x+x.vx*.12,M),u.gz=u.gz==null?x.z:ka(u.gz,x.z+x.vz*.12,M);let v={x:u.gx,z:u.gz},T=Kt(v,m),w=wt(v,m),_=x===a?w>13?2.4:w>9.5?1.5:1.1:Math.min(3,w*.3);d(v.x+T[0]*Math.min(_,w*.7),v.z+T[1]*Math.min(_,w*.7),.2),i.look=x===a?a:t;let b=wt(n,a);return x===a?((a.ch||a.dunk)&&b<2.3&&n.gnd&&f(a.dunk?8*c.react:5.5*c.react)&&(i.jump=1),b<1.5&&!a.ch&&f(c.steal*1.3)&&(i.act=1)):a.dunk&&b<2.6&&n.gnd&&f(5*c.react)&&(i.jump=1),i}var c0=(n,e,t)=>{t&&!n[e]&&(n["e"+e]=1),n[e]=t};function WM(n,e){let t={mx:n.mx||0,mz:n.mz||0};for(let s of["jump","act","pass","power","dr"])n["e"+s]&&(t[s]=1,n["e"+s]=0);e.ch&&!n.act&&(t.release=1,n.hold!=null&&(Math.abs(n.hold-e.chT)<.3&&(e.chT=n.hold),n.hold=null));let i=oe.b.own;return i&&i.team!==e.team&&wt(e,i)<3.6&&(t.look=i),t}var Jm=n=>n.hum||(oe.ctl[n.team]===n.i?oe.inp[n.team]:null);function h0(n,e=ul){oe=n;let t=oe.b;if(oe.ph==="over")return;if(oe.ph==="ready"){if(oe.pt-=e,oe.pt<=0){oe.ph="play",oe.tipping&&(t.vy=10,t.vx=(jt()-.5)*1.2,t.vz=jt()-.5,ot("whistle"));for(let s of oe.pl){let r=Jm(s);r&&(r.ejump=r.eact=r.epass=r.epower=r.edr=0)}}}else if(oe.ph==="play"){if(oe.time-=e,oe.time<=0&&(oe.time=0,!oe.ot&&!(t.shot&&t.shot.live)&&!(t.own&&t.own.dunk)))if(ot("buzz"),oe.score[0]===oe.score[1])oe.ot=!0,ot("call","Overtime, next basket wins"),Hf();else{oe.ph="over";return}}else if(oe.ph==="dead"&&(oe.pt-=e,oe.pt<=0)){if(oe.over||oe.time<=0&&oe.score[0]!==oe.score[1]&&!oe.ot){ot("buzz"),oe.ph="over";return}oe.time<=0&&!oe.ot&&(oe.ot=!0,ot("call","Overtime, next basket wins")),DM(1-oe.win)}let i=oe.ph==="play";for(let s of oe.pl){for(let l in s.fx)s.fx[l]=Math.max(0,s.fx[l]-e);for(let l of["stun","stl","safe","sw","mvc","beat","burst","step","hold"])s[l]=Math.max(0,s[l]-e);if(s.spam=Math.max(0,s.spam-e*.75),s.got+=e,i&&!(s.fx.leaf>0)&&(s.cd=Math.max(0,s.cd-e)),s.fx.leaf>0){let l=t.own;l&&l.team===s.team?s.had=!0:l&&s.had&&(s.fx.leaf=0)}let r=Jm(s),a=i?r?WM(r,s):VM(s,e):{mx:0,mz:0},o=bn(a.mx,a.mz);o>1&&(a.mx/=o,a.mz/=o,o=1),s.ink=!1;let c=(4.7+Yn(s,0)*.33)*(r?1:s.team&&oe.o.foe!=="friend"?oe.D.spd:.95);t.own===s&&(c*=.93),s.ch&&(c*=.12),s.fx.flutter>0&&(c*=1.2),s.fx.leaf>0&&(c*=1.65),s.burst>0&&!s.mv&&(c*=1.28),s.beat>0&&(c*=.22);for(let l of oe.ent)l.k==="ink"&&l.team!==s.team&&wt(s,l)<2.7&&s.y<2&&(s.ink=!0,c*=.3);if(s.stun){let l=Math.exp(-3.5*e);s.vx*=l,s.vz*=l}else if(!s.dunk){if(a.power&&GM(s),a.jump&&BM(s),a.dr&&FM(s,a.mx,a.mz),a.act&&OM(s),a.pass&&kM(s,a.mx,a.mz),s.ch&&t.own===s&&(a.release||Yr(s)>1.18)&&UM(s),s.ch){let u=Rn[s.load.js];if(s.chT+=e,!s.hop&&s.gnd&&s.chT>u.dur*.22&&(s.hop=!0,s.vy=4.6*Math.sqrt(u.hop),s.gnd=!1,u.drift)){let[f,d]=Kt(s,as(s));s.vx+=f*u.drift,s.vz+=d*u.drift}}if(s.mv){let u=s.mv;u.t+=e;let f=u.t/u.d,d=u.k==="hesi"?1:1-.35*f;s.vx=u.vx*d,s.vz=u.vz*d,f>=1&&(s.mv=null)}else if(!s.dunk){let u=(s.gnd?44:9)*(s.fx.leaf>0?1.5:1)*e,f=a.mx*c-s.vx,d=a.mz*c-s.vz,p=bn(f,d);if(s.gnd||o>.1){let y=Math.min(1,u/(p||1));s.vx+=f*y,s.vz+=d*y}}let l=0,h=0;if(s.ch?[l,h]=Kt(s,as(s)):a.look&&t.own!==s?[l,h]=Kt(s,a.look):o>.15&&!(s.mv&&s.mv.k==="step")?(l=a.mx/o,h=a.mz/o):t.own===s&&o<=.15&&([l,h]=Kt(s,as(s))),l||h){let u=Math.atan2(s.dz,s.dx),d=Math.atan2(h,l)-u;d=Math.atan2(Math.sin(d),Math.cos(d));let p=u+rn(d,-14*e,14*e);s.dx=Math.cos(p),s.dz=Math.sin(p)}}if(s.fx.slide>0&&(s.vx=s.dx*13,s.vz=s.dz*13),s.fx.ram>0&&(s.vx=s.dx*12,s.vz=s.dz*12),s.fx.slide>0||s.fx.ram>0){for(let l of Bn(s))if(!s.hit.has(l)&&wt(l,s)<1.2&&Math.abs(l.y-s.y)<1.3){s.hit.add(l);let h=t.own===l,u=s.fx.ram>0,f=u?10:3;Ps(l,u?1.5:1.2,s.dx*f,s.dz*f,u?4:2.5),ot("hit",l.x,l.y,l.z),ot("call",u?"Bonk":"Wipeout"),h&&!u&&qr(s)}}if(s.fx.slide>0&&!t.own&&!t.shot&&wt(t,s)<1.2&&t.y<1.6&&qr(s),s.fx.spikes>0){for(let l of Bn(s))if(!l.stun&&wt(l,s)<1.2&&Math.abs(l.y-s.y)<1.5){let[h,u]=Kt(s,l);Ps(l,1,h*7,u*7,3),ot("hit",l.x,l.y,l.z)}}if(s.dunk){let l=s.dunk,h=Dn[l.id];l.t+=e;let u=rn(l.t/l.d,0,1),f=u<.9?u/.9:1;if(s.x=ka(l.x0,l.tx,f),s.z=ka(l.z0,l.tz,f),s.y=ka(l.y0,l.ty,f)+Math.sin(u*Gr)*(h.h+(l.mega?.6:0)),s.vx=s.vy=s.vz=0,!l.mega)for(let d of Bn(s))s.dunk&&!d.gnd&&!d.stun&&!l.tried.has(d)&&u>.15&&u<.92&&wt(d,s)<1.25&&Math.abs(d.y-s.y)<1.5&&(l.tried.add(d),jt()<rn(.52+(Yn(d,3)-Yn(s,3))*.035,.15,.8)*(1-h.pow)&&(Oh(-s.dx*6,4,-s.dz*6),d.blk++,d.sw=.4,ot("call","Rejected"),ot("block"),s.stun=.4,s.stun0=.4));if(s.dunk&&u>=1){let d=!l.mega&&Bn(s).filter(p=>!p.stun&&wt(p,s)<1.7);t.own=null,t.x=Ii(s.team),t.z=0,t.y=Ot-.25,t.vx=t.vz=0,t.vy=-8,t.no=s,t.noT=.8,t.shot=null,s.dunk=null,s.hold=h.hang||.08,s.sw=.4,s.flair+=h.fl,oe.ph==="play"&&l0(s.team,l.pts,s,l.mega?"mega":d.length&&l.tried.size?"poster":"dunk",!1,l.id),d.length&&d.forEach(p=>{let[y,m]=Kt(s,p);Ps(p,1.3,y*4,m*4,2)}),l.mega&&kf(s,5).forEach(p=>{let[y,m]=Kt(s,p);Ps(p,1.2,y*6,m*6,3)})}}else if(s.hold>0)s.vx=s.vy=s.vz=0,s.gnd=!1;else{let l=Ls;s.fx.flutter>0&&s.vy<0&&(l*=.3),s.ch&&s.vy<1.5&&(l*=.55),s.vy-=l*e,s.y+=s.vy*e,s.x+=s.vx*e,s.z+=s.vz*e,s.y<=0?(!s.gnd&&s.fx.quake>0&&(s.fx.quake=0,kf(s,6.5).filter(h=>h.y<.5).forEach(h=>Ps(h,1.6,0,0,2.5)),ot("quake",s.x,s.z),ot("call","Quake")),s.y=0,s.vy=0,s.gnd=!0):s.y>0&&(s.gnd=!1)}s.x=rn(s.x,-Hi,Hi),s.z=rn(s.z,-bi,bi);for(let l of oe.ent)if(l.k==="wall"&&l.team!==s.team&&!s.dunk&&s.y<3){let h=(s.x-l.x)*l.nx+(s.z-l.z)*l.nz,u=-(s.x-l.x)*l.nz+(s.z-l.z)*l.nx;if(Math.abs(h)<.85&&Math.abs(u)<2.4){let f=ur(h)*.85-h;s.x+=l.nx*f,s.z+=l.nz*f}}}for(let s of oe.teams[0])for(let r of oe.teams[1]){let a=r.x-s.x,o=r.z-s.z,c=bn(a,o);if(c<.82&&Math.abs(r.y-s.y)<1.5&&!s.dunk&&!r.dunk&&!s.stun&&!r.stun&&!s.hold&&!r.hold){c<.01?(a=1,o=0):(a/=c,o/=c);let l=s.mv||r.mv?.3:1,h=(.82-c)*.5*l,u=Yn(r,3)/(Yn(s,3)+Yn(r,3));s.x-=a*h*u*2,s.z-=o*h*u*2,r.x+=a*h*(1-u)*2,r.z+=o*h*(1-u)*2}}for(let s of oe.teams)for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[a].x-s[r].x,c=s[a].z-s[r].z,l=bn(o,c)||.01;if(l<.95){let h=(.95-l)*.1/l;s[r].x-=o*h,s[r].z-=c*h,s[a].x+=o*h,s[a].z+=c*h}}for(let s of oe.ent)if(s.l-=e,s.t+=e,s.k==="hole"){let r=!1;for(let a of Bn(s.p))if(!(a.dunk&&a.dunk.mega)&&wt(a,s)<8){let[o,c]=Kt(a,s),l=Math.min(6*e,wt(a,s));a.x+=o*l,a.z+=c*l,t.own===a&&wt(a,s)<1&&(Oh(0,0,0,a),a.stun=.8,r=!0)}if(!t.own&&!t.shot&&!t.to&&wt(t,s)<5&&(r=!0),r&&!t.own){let a=s.p,o=wt(a,t),c=.25+o/19;t.vx=(a.x-t.x)/c,t.vz=(a.z-t.z)/c,t.vy=(a.y+1.6-t.y)/c+Ls*c/2,t.to=a,t.last=a.team}}oe.ent=oe.ent.filter(s=>s.l>0),Km(e/2,i),Km(e/2,oe.ph==="play")}function Gf(n){let e=n.handS??-1;if(n.mv){let t=n.mv,i=rn(t.t/t.d,0,1),s=ka(t.h0,e,i*i*(3-2*i)),r=.26+Math.abs(Math.cos(Gr*i))*.72;return t.k==="cross"?[.52,r,s*.4]:t.k==="behind"?[.3-.68*Math.sin(Gr*i),r,s*.4]:t.k==="tween"?[.28-.3*Math.sin(Gr*i),r*.85,s*.36]:t.k==="spin"?[.4,1.2,s*.22]:t.k==="step"?[.42,r,s*.38]:[.45,.95+.35*Math.sin(Gr*i),e*.42]}if(n.gnd&&!n.stun){let t=bn(n.vx,n.vz)>.6,i=Math.abs(Math.cos(n.dr*(t?1:.9)));return[t?.5:.32,ni+.02+i*(t?1.02:.95),e*(t?.36:.44)]}return[.4,1.7,e*.1]}function Km(n,e){let t=oe.b;if(t.noT-=n,t.noT<=0&&(t.no=null),t.own){let r=t.own;t.vx=r.vx,t.vz=r.vz,t.vy=0,t.idle=0;let a=r.dr;r.dr=a+n*(bn(r.vx,r.vz)>.6?6.6:5.4);let o=Gf(r);r.ch&&(o=[.2,1.4+Math.min(1,Yr(r))*1.55,0]),r.dunk&&(o=[.3,2.8,0]),r.gnd&&!r.ch&&Math.floor(a/Gr+.5)!==Math.floor(r.dr/Gr+.5)&&ot("bounce",3),t.x=r.x+r.dx*o[0]+r.dz*o[2],t.z=r.z+r.dz*o[0]-r.dx*o[2],t.y=r.y+o[1];return}if(oe.ph==="ready")return;if(t.idle+=n,t.idle>7&&e)return Hf();let i=t.y;t.vy-=Ls*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.shot&&(t.shot.t+=n);let s=oe.pl.find(r=>r.fx.magnet>0&&!r.stun);if(s&&!cl(t)&&!(t.shot&&t.shot.team===s.team)&&t.to?.team!==s.team){let r=s.x-t.x,a=s.y+1.5-t.y,o=s.z-t.z,c=bn(r,a,o)||1;t.vx+=r/c*70*n,t.vz+=o/c*70*n,t.vy+=(a/c*42+10)*n,t.vx*=.992,t.vz*=.992,t.shot&&(t.shot.t=9)}t.y<ni&&(t.y=ni,t.vy<-1.5&&ot("bounce",+(-t.vy).toFixed(1)),t.vy=Math.abs(t.vy)*.72,t.vy<.8&&(t.vy=0),t.vx*=.9,t.vz*=.9,t.shot=t.to=null,t.fire=t.snow=!1),Math.abs(t.x)>$m-ni&&(t.x=ur(t.x)*($m-ni),t.vx*=-.6),Math.abs(t.z)>Ym-ni&&(t.z=ur(t.z)*(Ym-ni),t.vz*=-.6);for(let r of oe.ent)if(r.k==="wall"&&t.last!==r.team&&!cl(t)&&t.y<4.3){let a=(t.x-r.x)*r.nx+(t.z-r.z)*r.nz,o=-(t.x-r.x)*r.nz+(t.z-r.z)*r.nx;if(Math.abs(a)<.65&&Math.abs(o)<2.3){let c=t.vx*r.nx+t.vz*r.nz,l=ur(a)*.67-a;t.x+=r.nx*l,t.z+=r.nz*l,t.vx-=1.6*c*r.nx,t.vz-=1.6*c*r.nz,t.shot&&(t.shot=null,ot("call","Denied"),ot("block"))}}for(let r of[-1,1]){let a=r*Sn,o=t.shot&&(t.shot.fire||t.shot.hook==="in");if(Math.abs(t.x-a)>2.5||Math.abs(t.z)>2.5)continue;let c=t.x-a;if(!o&&t.y>Ot-.15&&t.y<Ot+1.3&&Math.abs(t.z)<RM&&Math.abs(t.x-r*ll)<ni+.05){let h=ur(t.x-t.vx*n-r*ll||-r);t.x=r*ll+h*(ni+.06),t.vx*h<0&&(t.vx*=-.58),t.shot&&(t.shot.live=!1),ot("rim",0)}let l=bn(c,t.z);if(!o&&l>.01){let h=c/l*Gi,u=t.z/l*Gi,f=c-h,d=t.y-Ot,p=t.z-u,y=bn(f,d,p),m=ni+.025;if(y<m&&y>0){let g=f/y,x=d/y,M=p/y,v=t.vx*g+t.vy*x+t.vz*M;t.x=a+h+g*(m+.004),t.y=Ot+x*(m+.004),t.z=u+M*(m+.004),v<0&&(t.vx-=1.5*v*g,t.vy-=1.5*v*x,t.vz-=1.5*v*M,t.vx+=(jt()-.5)*.4,t.vz+=(jt()-.5)*.4,v<-1.5&&ot("rim",1)),t.shot&&(t.shot.live=!1)}}if(e&&i>=Ot&&t.y<Ot&&t.vy<0&&bn(t.x-a,t.z)<Gi-.02){if(t.shot?.hook==="out"){t.y=Ot+.03,t.vy=2.6,t.vx=-r*(1.6+jt()*1.5),t.vz=(jt()-.5)*3,t.shot.live=!1,ot("rim",1);continue}let h=r>0?0:1,u=t.shot;t.vx*=.12,t.vz*=.12,t.vy=-4,t.shot=null,t.no=null,l0(h,u&&u.team===h?u.pts:2,u&&u.by,u&&u.fire?"fire":u&&u.hook?"hook":"",u&&u.perfect&&u.live);return}}if(t.shot&&t.shot.live&&t.shot.t>2.8&&(t.shot.live=!1),!!e)for(let r of oe.pl){if(r===t.no||r.stun||r.dunk||r.hold)continue;let a=wt(t,r),o=t.y-(r.y+1.5);if(t.shot&&t.shot.live){if(r.team===t.shot.team||r.gnd||cl(t))continue;if((t.vy>0||t.y<3.1)&&a<.85&&Math.abs(o)<1.75){let l=Xr(t.shot.team);t.vx=-l*(5+jt()*3),t.vz=(jt()-.5)*6,t.vy=2+jt()*2,t.shot=null,t.no=r,t.noT=.15,t.last=r.team,r.blk++,r.sw=.4,ot("call","Blocked"),ot("block");return}continue}let c=t.to?t.to===r?1.15:r.team===t.to.team?0:.62:.95;if(bn(a,o*.62)<c){t.to&&r.team!==t.to.team&&(ot("call","Intercepted"),r.ste++),qr(r),ot("catch");return}}}function u0(n){return[...n.pl].sort((e,t)=>t.pts*2+t.blk+t.ste+t.ank-e.pts*2-e.blk-e.ste-e.ank)[0]}function f0(n,e){n.time=e.t,n.ph=e.ph,n.ot=!!e.ot,n.score=e.sc,n.win=e.w,n.ev.push(...e.ev),e.p.forEach((i,s)=>{let r=n.pl[s],a,o;[r.x,r.y,r.z,r.vx,r.vy,r.vz,r.dx,r.dz,r.gnd,r.stun,r.stun0,r.ch,r.chT,r.cd,a,o,r.handS,r.sw,r.hold,r.dr,,r.tx,r.ty,r.tz,r.ink,r.step,r.got,r.mvg,r.beat,r.pts,r.blk,r.ste]=i,r.dunk=a?{id:IM[a[0]],t:a[1],d:1,mega:a[2]}:null,r.mv=o?{k:PM[o[0]],t:o[1],d:1,h0:o[2]}:null,CM.forEach((c,l)=>r.fx[c]=i[20][l])});let t=n.b;[t.x,t.y,t.z,t.vx,t.vy,t.vz]=e.b,t.own=n.pl[e.b[6]]||null,t.fire=e.b[7]===1,t.snow=e.b[7]===2,n.ent=e.e.map(i=>({id:i[0],k:i[1],x:i[2],z:i[3],l:i[4],t:i[5],team:i[6],nx:i[7],nz:i[8]}))}var XM=(n,e,t)=>new st().setFromMatrix4(new ft().makeRotationFromEuler(new Ri(n,e,t)).transpose()).elements,qM=n=>{let e=new Je(n);return[e.r,e.g,e.b]},se=(n,e,t,i,s,r,a,o={})=>({t:0,x:n,y:e,z:t,rx:i,ry:s,rz:r,c:a,...o}),lt=(n,e,t,i,s,r={})=>({t:1,a:n,b:e,ra:t,rb:i,c:s,...r}),zn=(n,e,t,i,s,r,a,o,c={})=>({t:2,x:n,y:e,z:t,rx:i,ry:s,rz:r,r:a,c:o,...c});function $M(n){if(n.rot&&(n.m=XM(...n.rot)),n.c&&(n.col=qM(n.c)),n.t===1){let e=n.d=[n.b[0]-n.a[0],n.b[1]-n.a[1],n.b[2]-n.a[2]];n.dd=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}return n}function dl(n,e,t,i){if(n.t===1){e-=n.a[0],t-=n.a[1],i-=n.a[2];let c=n.d,l=(e*c[0]+t*c[1]+i*c[2])/n.dd;return l=l<0?0:l>1?1:l,e-=c[0]*l,t-=c[1]*l,i-=c[2]*l,Math.sqrt(e*e+t*t+i*i)-n.ra-(n.rb-n.ra)*l}if(e-=n.x,t-=n.y,i-=n.z,n.m){let c=n.m,l=c[0]*e+c[3]*t+c[6]*i,h=c[1]*e+c[4]*t+c[7]*i;i=c[2]*e+c[5]*t+c[8]*i,e=l,t=h}if(n.t===0){let c=e/n.rx,l=t/n.ry,h=i/n.rz,u=Math.sqrt(c*c+l*l+h*h),f=c/n.rx,d=l/n.ry,p=h/n.rz,y=Math.sqrt(f*f+d*d+p*p);return y<1e-6?-Math.min(n.rx,n.ry,n.rz):u*(u-1)/y}let s=n.r,r=Math.abs(e)-n.rx+s,a=Math.abs(t)-n.ry+s,o=Math.abs(i)-n.rz+s;return Math.hypot(Math.max(r,0),Math.max(a,0),Math.max(o,0))+Math.min(Math.max(r,a,o),0)-s}function ln(n,e){let t=n.map($M),i=t.filter(G=>!G.cut&&!G.paint),s=t.filter(G=>G.cut),r=t.filter(G=>G.paint),a=e.sym,o=e.warp,c=(G,k,B)=>{let Y=a?Math.abs(G):G,ge=9;for(let Se of i){let j=dl(Se,Y,k,B),xe=Se.k??.05;if(ge>8)ge=j;else{let Ee=Math.max(xe-Math.abs(ge-j),0)/xe;ge=Math.min(ge,j)-Ee*Ee*xe*.25}}for(let Se of s){let j=-dl(Se,Y,k,B),xe=Se.k??.02,Ee=Math.max(xe-Math.abs(ge-j),0)/xe;ge=Math.max(ge,j)+Ee*Ee*xe*.25}return e.clip&&(ge=Math.max(ge,e.clip(Y,k,B))),o?ge+o(G,k,B):ge},l=e.step,[h,u,f]=e.min,d=Math.ceil((e.max[0]-h)/l)+1,p=Math.ceil((e.max[1]-u)/l)+1,y=Math.ceil((e.max[2]-f)/l)+1,m=new Float32Array(d*p*y).fill(1),g=4,x=l*g*1.35;for(let G=0;G<y;G+=g)for(let k=0;k<p;k+=g)for(let B=0;B<d;B+=g){let Y=c(h+(B+1.5)*l,u+(k+1.5)*l,f+(G+1.5)*l),ge=Math.abs(Y)>x;for(let Se=G;Se<Math.min(y,G+g);Se++)for(let j=k;j<Math.min(p,k+g);j++)for(let xe=B;xe<Math.min(d,B+g);xe++)m[xe+d*(j+p*Se)]=ge?Y:c(h+xe*l,u+j*l,f+Se*l)}let M=new Int32Array(d*p*y).fill(-1),v=[],T=[],w=(G,k,B)=>G+d*(k+p*B),_=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let G=0;G<y-1;G++)for(let k=0;k<p-1;k++)for(let B=0;B<d-1;B++){let Y=[],ge=0;for(let Ie=0;Ie<8;Ie++){let A=m[w(B+(Ie&1),k+(Ie>>1&1),G+(Ie>>2))];Y.push(A),A<0&&(ge|=1<<Ie)}if(!ge||ge===255)continue;let Se=0,j=0,xe=0,Ee=0;for(let[Ie,A]of _)if((ge>>Ie&1)!==(ge>>A&1)){let V=Y[Ie]/(Y[Ie]-Y[A]);Se+=(Ie&1)+((A&1)-(Ie&1))*V,j+=(Ie>>1&1)+((A>>1&1)-(Ie>>1&1))*V,xe+=(Ie>>2)+((A>>2)-(Ie>>2))*V,Ee++}M[w(B,k,G)]=v.length/3,v.push(h+(B+Se/Ee)*l,u+(k+j/Ee)*l,f+(G+xe/Ee)*l)}let b=(G,k,B,Y,ge)=>{G<0||k<0||B<0||Y<0||(ge?T.push(G,B,k,G,Y,B):T.push(G,k,B,G,B,Y))};for(let G=1;G<y-1;G++)for(let k=1;k<p-1;k++)for(let B=1;B<d-1;B++){let Y=m[w(B,k,G)]<0;Y!==m[w(B+1,k,G)]<0&&b(M[w(B,k-1,G-1)],M[w(B,k,G-1)],M[w(B,k,G)],M[w(B,k-1,G)],!Y),Y!==m[w(B,k+1,G)]<0&&b(M[w(B-1,k,G-1)],M[w(B-1,k,G)],M[w(B,k,G)],M[w(B,k,G-1)],!Y),Y!==m[w(B,k,G+1)]<0&&b(M[w(B-1,k-1,G)],M[w(B,k-1,G)],M[w(B,k,G)],M[w(B-1,k,G)],!Y)}let C=v.length/3,R=new Float32Array(C*3),L=new Float32Array(C*3),F=new Float32Array(C),H=l*.35,D=e.uv?new Float32Array(C*2):null,W=e.bones?new Uint16Array(C*4):null,ee=e.bones?new Float32Array(C*4):null;for(let G=0;G<C;G++){let k=v[G*3],B=v[G*3+1],Y=v[G*3+2],ge,Se,j,xe;for(let ae=0;ae<2;ae++)if(ge=c(k+H,B,Y)-c(k-H,B,Y),Se=c(k,B+H,Y)-c(k,B-H,Y),j=c(k,B,Y+H)-c(k,B,Y-H),xe=Math.hypot(ge,Se,j)||1,ge/=xe,Se/=xe,j/=xe,!ae){let z=Math.max(-l*.5,Math.min(l*.5,c(k,B,Y)));k-=ge*z,B-=Se*z,Y-=j*z}if(v[G*3]=k,v[G*3+1]=B,v[G*3+2]=Y,R[G*3]=ge,R[G*3+1]=Se,R[G*3+2]=j,D){let ae=e.uv(k,B,Y,ge,Se,j);D[G*2]=ae[0],D[G*2+1]=ae[1]}let Ee=a?Math.abs(k):k,Ie=0,A=0,V=0,de=0,ne=0,Q=W?new Float32Array(e.bones):null;for(let ae of i){let z=Math.max(0,dl(ae,Ee,B,Y)),J=Math.exp(-z*(ae.sharp||90))+1e-9;Ie+=J,ae.col&&(A+=ae.col[0]*J,V+=ae.col[1]*J,de+=ae.col[2]*J),ne+=(ae.fur??1)*J,Q&&ae.bone!=null&&(Q[ae.bone]+=Math.exp(-z*26))}A/=Ie,V/=Ie,de/=Ie,ne/=Ie;for(let ae of r){let z=dl(ae,Ee,B,Y),J=ae.col?Math.max(0,Math.min(1,.5-z/(ae.soft||.02))):0;A+=(ae.col[0]-A)*J,V+=(ae.col[1]-V)*J,de+=(ae.col[2]-de)*J,ae.fur!=null&&(ne+=(ae.fur-ne)*J)}for(let ae of s)if(ae.col){let z=Math.max(0,Math.min(1,.5-(dl(ae,Ee,B,Y)-.004)/.012));A+=(ae.col[0]-A)*z,V+=(ae.col[1]-V)*z,de+=(ae.col[2]-de)*z,ne*=1-z}if(L[G*3]=A,L[G*3+1]=V,L[G*3+2]=de,F[G]=ne,Q){let ae=[...Q].map((J,pe)=>[J,pe]).sort((J,pe)=>pe[0]-J[0]).slice(0,4),z=ae.reduce((J,pe)=>J+pe[0],0)||1;ae.forEach(([J,pe],be)=>{W[G*4+be]=pe,ee[G*4+be]=J/z})}}let X=new kt;return X.setAttribute("position",new Yt(new Float32Array(v),3)),X.setAttribute("normal",new Yt(R,3)),X.setAttribute("color",new Yt(L,3)),X.setAttribute("aFur",new Yt(F,1)),D&&X.setAttribute("uv",new Yt(D,2)),W&&(X.setAttribute("skinIndex",new Yt(W,4)),X.setAttribute("skinWeight",new Yt(ee,4))),X.setIndex(T),X}function dr(n,e){let t=n.userData.sh||(n.userData.sh={});if(t[e])return t[e];let i=t[e]=new qo;i.index=n.index;for(let r in n.attributes)i.setAttribute(r,n.attributes[r]);let s=new Float32Array(e);for(let r=0;r<e;r++)s[r]=(r+1)/e;return i.setAttribute("aShell",new Ks(s,1)),i.instanceCount=e,i.boundingSphere=new di(new I(0,1.4,0),3),i}var os={uDen:{value:70}},p0=`vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}
`,d0=`varying vec3 vRest;varying vec3 vRN;varying float vSh;varying float vFu;
`,Vf={};function Si(n="#ffffff",e=.05,t=!0){let i=n+e+t;if(Vf[i])return Vf[i];let s=Vf[i]=new yn({color:n,vertexColors:!0,roughness:.92,envMapIntensity:.75});return s.onBeforeCompile=r=>{r.uniforms.uDen=os.uDen,r.uniforms.uLen={value:e},r.vertexShader=d0+(t?"attribute float aShell;":"")+`attribute float aFur;uniform float uLen;
`+r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;vRest=position;vRN=normal;vFu=aFur;vSh=${t?"aShell":"0."};float L=aFur*uLen;transformed+=normal*L*vSh+vec3(0.,-.75,-.12)*L*vSh*vSh;`),r.fragmentShader=d0+`uniform float uDen;
`+p0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 q=vRest*uDen/(.55+.45*clamp(vFu,0.,2.));vec3 c=floor(q);vec3 rr=h3(c);vec3 f=q-c-.5-(rr-.5)*.4;vec3 n=normalize(vRN);f-=n*dot(f,n);float clump=vn(vRest*uDen*.22);
      float h=.35+.5*rr.x+.3*clump;${t?"if(vFu<.04||length(f)>.62*(1.-vSh/h))discard;":""}
      diffuseColor.rgb*=mix(1.,${t?"mix(.42,1.12,pow(vSh,.75))":".5"},clamp(vFu*3.,0.,1.))*(.82+.22*rr.y+.22*clump);}`).replace("#include <opaque_fragment>",`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vSh*.35;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fur"+t+"|"+e,s}function Vt(n,{scale:e=60,bump:t=.3,tone:i=.12,weave:s=0,fold:r=0,plaid:a="",key:o=""}){return n.onBeforeCompile=c=>{c.vertexShader=`varying vec3 vRest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),c.fragmentShader=`varying vec3 vRest;
`+p0+`float gr(vec3 p){${s?`return (sin(p.x*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)})+sin(p.z*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)}))*.35+vn(p*${e.toFixed(1)})*.4;`:`return vn(p*${e.toFixed(1)})*.6+vn(p*${(e*2.7).toFixed(1)})*.4;`}}
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float g0=gr(vRest);diffuseColor.rgb*=1.+(g0-.5)*${i.toFixed(3)}+(vn(vRest*4.)-.5)*${(i*.8).toFixed(3)};${a}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(g0),hy=dFdy(g0);${r?`float hf=vn(vRest*vec3(15.,5.,15.)+vn(vRest*6.)*2.)*.7+vn(vRest*vec3(9.,22.,9.)+3.)*.3;vec3 gf=sign(dot(dx,cross(dy,normal)))*(dFdx(hf)*cross(dy,normal)+dFdy(hf)*cross(normal,dx));normal=normalize(abs(dot(dx,cross(dy,normal)))*normal+gf*${r.toFixed(4)});`:""}vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gd=sign(det)*(hx*r1+hy*r2);float px=length(fwidth(vRest))*${(s?s*.5:e).toFixed(1)};normal=normalize(abs(det)*normal+gd*${(t*.004).toFixed(5)}*clamp(1.3-px,0.,1.));}`)},n.customProgramCacheKey=()=>"gr"+e+"|"+t+"|"+i+"|"+s+"|"+r+o,n}var Ye=(n,e=.6,t={})=>new yn({color:n,roughness:e,...t}),li=(n,e=.3,t={})=>new Mn({color:n,roughness:e,...t});function Nn(n,e,t,i={}){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new So(s);return i.data||(r.colorSpace=Kn),r.anisotropy=8,i.rep&&(r.wrapS=r.wrapT=ws,r.repeat.set(...i.rep)),r}function Bh(n,e,t,i=2,s){return Nn(n,e,r=>{let a=r.createImageData(n,e),o=a.data;for(let c=0;c<e;c++)for(let l=0;l<n;l++){let h=t((l+1)%n,c)-t((l+n-1)%n,c),u=t(l,(c+1)%e)-t(l,(c+e-1)%e),f=1/Math.hypot(h*i,u*i,1),d=(c*n+l)*4;o[d]=(-h*i*f*.5+.5)*255,o[d+1]=(u*i*f*.5+.5)*255,o[d+2]=(f*.5+.5)*255,o[d+3]=255}r.putImageData(a,0,0)},{data:1,rep:s})}function za(n,e=1){let t=new Float32Array(n*n),i=e*9301+49297;for(let s=0;s<n*n;s++)i=i*1103515245+12345&2147483647,t[s]=i/2147483647;return(s,r)=>{s=(s%n+n)%n,r=(r%n+n)%n;let a=s|0,o=r|0,c=s-a,l=r-o,h=c*c*(3-2*c),u=l*l*(3-2*l),f=(a+1)%n,d=(o+1)%n;return(t[a+o*n]*(1-h)+t[f+o*n]*h)*(1-u)+(t[a+d*n]*(1-h)+t[f+d*n]*h)*u}}var pr=Math.PI,YM=(n,e,t)=>n+(e-n)*t,cs=(n,e,t)=>Math.max(e,Math.min(t,n)),b0=.38,Jr=Math.sin(b0),Kr=Math.cos(b0),Zr=.37,gl=.34,ml=.575,Zf=.545,Ns=1.265,xl=.325,_l=1.985,Us=[xl+Zr*Jr,_l-Zr*Kr,0],mr=[Us[0]+gl*Jr,Us[1]-gl*Kr,0],m0=n=>[mr[0]+n*Jr,mr[1]-n*Kr];var g0=[[0,1.34,0],[0,1.62,0],[0,2.2,.02],[xl,_l,0],Us,[mr[0],mr[1],0],[-xl,_l,0],[-Us[0],Us[1],0],[-mr[0],mr[1],0],[.135,Ns,0],[.15,Ns-ml,.01],[.155,Ns-ml-Zf,-.02],[-.135,Ns,0],[-.15,Ns-ml,.01],[-.155,Ns-ml-Zf,-.02]],Wf=[-1,0,1,1,3,4,1,6,7,0,9,10,0,12,13],zh=n=>[...n(1,0),...n(-1,3)],Ha=15,ii=null,Xf=(n,e)=>(t,i,s)=>(Math.sin(t*e+i*e*.6)*Math.sin(i*e*.8-s*e*.7)+Math.sin(i*e*1.7+t*e*1.1)*.5)*n;function ZM(){if(ii)return ii;ii={};let n=.06,e="#ffffff";ii.skin=ln([...zh((u,f)=>[lt([u*.135,Ns,0],[u*.15,.72,.015],.125,.083,e,{bone:9+f,k:n}),se(u*.145,1,.035,.1,.2,.085,e,{bone:9+f,k:.08}),se(u*.15,.7,.036,.05,.07,.045,e,{bone:10+f,k:.05}),lt([u*.15,.69,.005],[u*.155,.16,-.02],.074,.044,e,{bone:10+f,k:n}),se(u*.162,.5,-.042,.062,.145,.058,e,{bone:10+f,k:.06}),se(u*.13,.47,-.035,.05,.12,.05,e,{bone:10+f,k:.05})]),lt([0,2,-.01],[0,2.35,.03],.092,.084,e,{bone:2})],{step:.021,min:[-.36,.08,-.26],max:[.36,2.46,.24],bones:Ha});let t=u=>{let f=(x,M,v=0)=>{let[T,w]=m0(x);return[u*(T+v*Kr),w+v*Jr,M]},d=u>0?5:8,p=[lt(f(-.06,0),f(.03,0),.04,.043,e,{bone:u>0?4:7,k:.04}),lt(f(.05,-.026),f(.115,-.035),.034,.029,e,{bone:d,k:.03}),lt(f(.05,.026),f(.12,.033),.034,.029,e,{bone:d,k:.03})];[[-.058,.085,.0158],[-.021,.108,.0172],[.017,.115,.018],[.055,.1,.0172]].forEach(([x,M,v])=>{let T=f(.135,x),w=f(.135+M*.55,x*1.12,-.012),_=f(.135+M,x*1.14,-.045);p.push(lt(T,w,v*1.08,v,e,{bone:d,k:.014}),lt(w,_,v,v*.84,e,{bone:d,k:.008}))});let y=f(.03,.04,-.01),m=f(.085,.092,-.025),g=f(.135,.112,-.042);return p.push(lt(y,m,.027,.021,e,{bone:d,k:.03}),lt(m,g,.02,.016,e,{bone:d,k:.01})),p},[i,s]=m0(.1);ii.hands=[1,-1].map(u=>ln(t(u),{step:.0098,min:[u>0?i-.17:-i-.2,s-.22,-.12],max:[u>0?i+.2:-i+.17,s+.26,.15],bones:Ha}));let r="#ffffff";ii.suit=ln([se(0,1.82,0,.275,.27,.18,r,{bone:1,k:.1,fur:0,sharp:40}),se(0,1.6,0,.235,.25,.17,r,{bone:1,k:.1,fur:0}),lt([0,2.1,-.01],[.26,2,-.01],.1,.1,r,{bone:1,k:.08}),lt([0,2.1,-.01],[-.26,2,-.01],.1,.1,r,{bone:1,k:.08}),...zh((u,f)=>[lt([u*xl,_l,0],[u*Us[0],Us[1],0],.125,.1,r,{bone:3+f,k:.07}),lt([u*Us[0],Us[1],0],[u*(mr[0]-.02*Jr),mr[1]+.02*Kr,0],.1,.082,r,{bone:4+f,k:.07})])],{step:.026,min:[-.82,1.16,-.32],max:[.82,2.32,.32],bones:Ha,warp:Xf(.007,17)});let a=(u,f,d,p,y,m)=>[m>=0?cs(.25+u*.62,.002,.498):cs(.75-u*.62,.502,.998),(f-1.2)/.96],o="#ffffff";ii.jersey=ln([se(0,1.86,.005,.325,.29,.232,o,{bone:1,k:.1}),se(0,1.6,.01,.3,.3,.225,o,{bone:1,k:.1}),se(0,1.36,0,.305,.2,.235,o,{bone:0,k:.12}),lt([.12,2.08,-.01],[.235,2.03,-.01],.098,.09,o,{bone:1,k:.07}),lt([-.12,2.08,-.01],[-.235,2.03,-.01],.098,.09,o,{bone:1,k:.07}),se(.43,1.93,0,.155,.23,.3,null,{cut:1,k:.03}),se(0,2.24,.07,.17,.235,.2,null,{cut:1,k:.02})],{sym:0,step:.021,min:[-.4,1.2,-.32],max:[.4,2.24,.34],bones:Ha,uv:a,clip:(u,f)=>Math.max(1.285-f,-(Math.hypot((Math.abs(u)-.45)/.16,(f-1.93)/.235)-1)*.14),warp:Xf(.0075,13)}),ii.shorts=ln([se(0,1.3,0,.262,.17,.2,o,{bone:0,k:.1}),...zh((u,f)=>[lt([u*.125,1.2,0],[u*.162,.84,.01],.162,.172,o,{bone:9+f,k:.04})])],{step:.023,min:[-.44,.72,-.32],max:[.44,1.56,.32],bones:Ha,uv:(u,f,d)=>[u*1.1+.5,(f-.76)/.75],clip:(u,f)=>.845-f,warp:Xf(.011,11)});let c="#eeece6",l="#2b2f35",h="#d8d5cd";return ii.shoes=ln(zh((u,f)=>[lt([u*.153,.39,-.018],[u*.155,.14,-.02],.085,.064,c,{bone:10+f,k:.02,sharp:200}),lt([u*.155,.2,-.03],[u*.157,.1,-.045],.076,.08,l,{bone:11+f,k:.02,sharp:200}),se(u*.16,.105,.055,.078,.1,.15,l,{bone:11+f,k:.06,sharp:200}),se(u*.163,.085,.175,.082,.07,.115,l,{bone:11+f,k:.06,sharp:200}),se(u*.16,.16,.06,.034,.06,.1,h,{bone:11+f,k:.03,sharp:200}),se(u*.155,.15,-.11,.05,.09,.05,h,{bone:11+f,k:.03,sharp:200}),se(u*.225,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),se(u*.095,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),{t:2,x:u*.162,y:.034,z:.055,rx:.076,ry:.03,rz:.2,r:.034,c:"#e9e6de",bone:11+f,k:.01,sharp:260}]),{step:.0165,min:[-.28,-.01,-.2],max:[.28,.5,.34],bones:Ha}),ii.furSuit=u=>ii["fs"+u]=ii["fs"+u]||dr(ii.suit,u),ii.mShoes=Vt(Ye("#ffffff",.62,{vertexColors:!0}),{scale:90,bump:.35,tone:.1,key:"sh"}),ii}var qf={},JM=[{base:"#1c4aa8",trim:"#f4f2ec",num:"#ffffff",short:"#173f92"},{base:"#b3222c",trim:"#f4f2ec",num:"#ffffff",short:"#971a24"}];function KM(n,e,t){let i=n+e+t;if(qf[i])return qf[i];let s=JM[n],r=Nn(1024,1024,(c,l,h)=>{c.fillStyle=s.base,c.fillRect(0,0,l,h);let u=f=>h-(f-1.2)/.96*h;c.fillStyle=s.trim,c.fillRect(0,u(1.315),l,12),c.fillRect(0,u(1.35),l,7),[[.25,1],[.75,0]].forEach(([f,d])=>{let p=f*l;c.strokeStyle=s.trim,c.lineWidth=17,c.beginPath(),d?c.ellipse(p,u(2.24),.172*.62*l,.245/.96*h,0,0,pr):c.ellipse(p,u(2.24),.172*.62*l,.16/.96*h,0,0,pr),c.stroke(),c.textAlign="center",c.fillStyle=s.num,c.font=(d?"800 170":"800 250")+'px "Barlow Condensed","Arial Narrow",Arial,sans-serif',c.textBaseline="middle",c.save(),c.translate(p,u(d?1.62:1.63)),c.scale(1,1.08),c.fillText(e,0,0),c.restore(),c.font='700 64px "Barlow Condensed","Arial Narrow",Arial,sans-serif',c.fillText((d?"MASCOTBALL":t).toUpperCase(),p,u(d?1.82:1.9),250)})}),a=Vt(new Mn({map:r,roughness:.82,side:sn}),{scale:40,bump:.5,tone:.07,weave:520,fold:.035,key:"j"}),o=Vt(new Mn({color:s.short,roughness:.7}),{scale:40,bump:.45,tone:.08,weave:520,fold:.045,key:"s"});return qf[i]={m:a,sh:o,t:r}}var x0={},$f=n=>x0[n]=x0[n]||Vt(Ye(n,.85,{side:2}),{scale:40,bump:.5,tone:.1,weave:420,fold:.045,key:"pl"}),_0={},v0=n=>_0[n]=_0[n]||Vt(new Mn({color:n,roughness:.52,sheen:.25,sheenRoughness:.5,sheenColor:new Je("#ff9a78")}),{scale:150,bump:.22,tone:.1,key:"k"}),si=new I,ls=new I,pl=new I,Hh=new I,Yf=new jn,jM=new jn,y0=[new I(Jr,-Kr,0),new I(-Jr,-Kr,0)],M0=new ft,Ga=class{constructor(e){let t=ZM();this.o=e,e.seed=e.seed||0;let i=this.root=new Tt;this.in=new Tt,i.add(this.in);let s=this.b=g0.map((l,h)=>{let u=new ba,f=Wf[h]<0?[0,0,0]:g0[Wf[h]];return u.position.set(l[0]-f[0],l[1]-f[1],l[2]-f[2]),u});Wf.forEach((l,h)=>l>=0&&s[l].add(s[h])),this.in.add(s[0]),this.in.updateMatrixWorld(!0);let r=this.sk=new yo(s),a=(l,h,u=!0)=>{let f=new vo(l,h);return f.castShadow=u,f.receiveShadow=!0,f.frustumCulled=!1,f.bind(r,new ft),this.in.add(f),f},o=e.plain?{m:$f(e.plain),sh:$f(e.short)}:KM(e.team||0,e.num||"7",e.name||"");this.parts=[a(t.skin,v0(e.skin)),...t.hands.map(l=>a(l,v0(e.skin))),a(t.jersey,o.m),a(t.shorts,o.sh),a(t.shoes,t.mShoes)],a(t.suit,e.sleeve||(e.plain?$f(e.plain):Si(e.fur,e.furLen||.045,!1))),!e.sleeve&&(e.furLen??.045)>0&&(this.fur=a(t.furSuit(e.shells||14),Si(e.fur,e.furLen||.045,!0),!1));let c=e.wide||1;this.in.scale.set(c*(e.tall||1),e.tall||1,c*(e.tall||1)),this.ph=Math.random()*6,this.hand=[new I(.5,1.25,.1),new I(-.5,1.25,.1)],this.v={lean:0,hip:Ns,fall:0,tw:0,hx:0,hy:0,thL:0,thR:0,knL:.1,knR:.1,ftL:0,ftR:0,sp:0,hb:0,crouch:0}}arm(e,t,i){let s=e?6:3,r=this.b,a=e?-1:1;this.hand[e].lerp(t,i),si.copy(this.hand[e]).sub(ls.set(a*xl,_l-1.62,0));let o=cs(si.length(),.16,Zr+gl-.004);si.normalize();let c=Math.acos(cs((Zr*Zr+o*o-gl*gl)/(2*Zr*o),-1,1));pl.set(a*.75,-.75,-.75),pl.addScaledVector(si,-pl.dot(si)).normalize(),Hh.copy(si).multiplyScalar(Math.cos(c)).addScaledVector(pl,Math.sin(c)),Yf.setFromUnitVectors(y0[e],Hh),r[s].quaternion.copy(Yf),ls.copy(si).multiplyScalar(o).addScaledVector(Hh,-Zr).normalize().applyQuaternion(jM.copy(Yf).invert()),r[s+1].quaternion.setFromUnitVectors(y0[e],ls)}pose(e,t,i){let s=this.v,r=this.b;if(e.ice)return;let a=e.fwd||0,o=e.lat||0,c=Math.hypot(a,o),l=cs(c/5.6,0,1.2),h=Math.sin,u=Math.cos,f=c>.3?Math.atan2(o,a):0,d=1;Math.abs(f)>2&&(f-=Math.sign(f)*pr,d=-1),f=cs(f,-1.15,1.15)*Math.min(1,l*2),this.ph+=c*t*1.62*d;let p=this.ph,y=this.o.seed,m=1-Math.exp(-14*t),g=1-Math.exp(-26*t),x=Ue=>1-Math.exp(-Ue*t),M=(Ue,U,Dt=m)=>s[Ue]=YM(s[Ue]??0,U,Dt),v=e.dunk,T=e.shot,w=e.mv,_=.05+cs(a/5.6,-.6,1.1)*.2,b=-o*.018,C=.12+(e.guard?.36:0)+(e.ball&&!T&&!v&&!e.air?.12:0),R,L,F,H,D=0,W=0,ee=0,X=Ue=>[(h(Ue)*.82-.12)*l,(.22+1.35*Math.max(0,u(Ue-.25))**1.4)*l];if(v)[R,F,L,H]=v.legs,D=W=.5,_=v.lean,b=v.roll,C=0;else if(e.hang){let Ue=h(i*7)*.25;R=-.25+Ue,L=-.1+Ue,F=.5,H=.8,D=W=.5,_=-.05+Ue*.3,C=0}else if(e.air){let Ue=(e.vy||0)>0;R=-.15,F=Ue?.5:.35,L=Ue?-.95:-.35,H=Ue?1.35:.6,D=W=.5,_=.08,C=0,(T||e.follow)&&(R=-.04,L=-.1,F=.16,H=.22,_=T?T.lean:s.lean,T&&T.tuck&&(F=H=1.3*T.tuck,R=L=-.3*T.tuck),T&&T.kick&&(L=-.95*T.kick,H=.35))}else{let[Ue,U]=X(p),[Dt,ct]=X(p+pr);R=-Ue,F=U,L=-Dt,H=ct,D=-h(p)*.25*l,W=h(p)*.25*l}T&&!e.air&&(C=.36*(1-Math.min(1,e.su*2.2)),_=T.lean*.6),w&&(C=.5,b=-(w.s*h(w.u*pr))*.34,ee=.16,_=w.k==="step"?-.16:w.k==="hesi"?-.02:.26),e.slide&&(_=1.2,R=L=.15,F=.25,H=.4,b=0),e.ram&&(_=.95);let G=e.stun>0,k=G&&e.stun0>.85?cs(Math.min((e.stun0-e.stun)*4.5,e.stun*2.6),0,1):0;M("fall",k,x(20)),M("lean",G?.1+h(i*7)*.08:_+h(i*1.9+y)*.012,v||T?g:m),M("roll",G?0:b,x(18)),M("crouch",C,x(18)),M("yaw",v||T||e.air?0:f,x(12));let B=s.crouch*.75,Y=s.crouch*1.5;M("thL",R-B,g),M("thR",L-B,g),M("knL",F+Y,g),M("knR",H+Y,g),M("ftL",D,m),M("ftR",W,m);let ge=.07+s.crouch*.28*(1-Math.min(1,l)*.7)+ee;r[9].rotation.set(s.thL,0,ge*.9),r[12].rotation.set(s.thR,0,-ge*.9),r[10].rotation.x=s.knL,r[13].rotation.x=s.knR;let Se=Math.min(1,l),j=-(s.thL+s.knL)*(e.air?.45:1-Se*.35)+s.ftL,xe=-(s.thR+s.knR)*(e.air?.45:1-Se*.35)+s.ftR;r[11].rotation.set(j,0,-ge*.8),r[14].rotation.set(xe,0,ge*.8);let Ee=(Ue,U)=>ml*u(Ue)*u(ge*.9)+Zf*u(Ue+U),Ie=Math.max(Ee(s.thL,s.knL),Ee(s.thR,s.knR))+.145+(e.air?0:Math.abs(h(p))*.05*Se);M("hip",e.air||v||e.hang?Ns:Ie,x(30));let A=h(p)*Se;r[0].position.y=s.hip+.075,r[0].rotation.set(s.lean*.25,s.yaw+A*.12,s.roll*.4),r[1].rotation.set(s.lean*.75+s.crouch*.45,-s.yaw*.9-A*.22+(e.ball&&!v&&!T?e.hand?-.18:.18:0),s.roll*.6);let V=v?-.25:T||e.follow?-.3:-(s.lean+s.crouch*.45)*.82+(e.look||0);M("hb",V+h(i*1.3+y)*.02,x(9)),r[2].rotation.set(s.hb,h(i*.7+y)*.05*(1-Se),-s.roll*.6+h(p)*.035*Se);let de=e.back?1:-1,ne=s.fall*1.42*de+(e.slide?.32:0)+(v?v.flip:0),Q=1.45*(this.o.tall||1),ae=v?v.flip:0;this.in.rotation.x=ne,this.in.position.set(0,s.fall*.2+(e.slide?-.42:0)+h(s.fall*pr)*.15+Q*(1-u(ae)),s.fall*.5*-de-Q*h(ae));let z=pl.clone(),J=Hh.clone(),pe=e.hand?1:0,be=e.ball||e.sw||e.hang,he=1-Math.exp(-(v||T?60:be?30:13)*t),ue=-1.62,ye=pe?J:z,ze=pe?z:J,He=pe?-1:1;if(z.set(.34+.1*(1-Se),1.36+.2*Se+ue+Math.max(0,-A)*.18,.1+.04*Se-A*.42),J.set(-.34-.1*(1-Se),1.36+.2*Se+ue+Math.max(0,A)*.18,.1+.04*Se+A*.42),e.guard&&(z.set(.72,1.78+ue+h(i*5)*.06,.3),J.set(-.72,1.82+ue+u(i*4.6)*.06,.3)),e.air&&(z.set(.3,2.62+ue,.2),J.set(-.3,2.62+ue,.2)),e.cheer&&(z.set(.42,2.5+ue+h(i*9+y)*.12,.1),J.set(-.42,2.5+ue+u(i*9+y)*.12,.1)),e.flap){let Ue=h(i*22)*.45;z.set(.68,1.98+ue+Ue,.05),J.set(-.68,1.98+ue+Ue,.05)}if(G&&(z.set(.62,1.7+ue+h(i*8)*.1,.18),J.set(-.62,1.7+ue-h(i*8)*.1,.18)),e.slide&&(z.set(.2,2.65+ue,.16),J.set(-.2,2.65+ue,.16)),e.ram&&(z.set(.32,1.35+ue,-.2),J.set(-.32,1.35+ue,-.2)),e.wide&&(z.set(.8,2.05+ue,.1),J.set(-.8,2.05+ue,.1)),e.sw>0&&!e.ball)if(e.follow)ye.set(He*.1,2.9+ue,.36),ze.set(-He*.2,2.5+ue,.26);else{let Ue=cs(e.sw*3,0,1);ye.set(He*.1,(e.air?2.75:1.75)+ue,.62*Ue+.1)}if(e.hook){let Ue=cs(1-e.hook/.6,0,1)*pr;ye.set(He*(.5-.35*Ue/pr),2.1+h(Ue*.62)*.82+ue,-.25+Ue*.26),ze.set(-He*.42,1.95+ue,.38)}if(e.hang&&(ye.set(He*.06,2.86+ue,.5),e.hang>1?ze.set(-He*.1,2.86+ue,.5):ze.set(-He*.45,1.6+ue,.15)),e.hold&&(z.set(.17,1.62+ue,.4),J.set(-.17,1.62+ue,.4)),e.ball){r[0].updateMatrix(),r[1].updateMatrix(),M0.multiplyMatrices(r[0].matrix,r[1].matrix).invert();let Ue=this.in.scale;si.set(e.ball[2]/Ue.x,e.ball[1]/Ue.y,e.ball[0]/Ue.z).applyMatrix4(M0),v||T?(v||T).both?(z.copy(si).add(ls.set(.17,-.02,-.03)),J.copy(si).add(ls.set(-.17,-.02,-.03))):(ye.copy(si).add(ls.set(He*.04,-.08,-.15)),v?ze.set(-He*.55,1.95+ue,.25):T.solo?ze.set(-He*.5,1.7+ue,.2):ze.copy(si).add(ls.set(-He*.19,-.03,0))):e.air||e.two?(z.copy(si).add(ls.set(.17,-.02,-.02)),J.copy(si).add(ls.set(-.17,-.02,-.02))):(ye.copy(si).add(ls.set(He*.02,.2,-.04)),ye.y=Math.max(ye.y,1.14+ue),ze.set(-He*.5,1.72+ue,.34))}this.arm(0,z,he),this.arm(1,J,he),r[5].rotation.set(e.ball&&!pe?-.5:-.12,0,-.1),r[8].rotation.set(e.ball&&pe?-.5:-.12,0,.1),e.follow&&e.sw>0&&((pe?r[8]:r[5]).rotation.x=1.05)}};var Lt=Math.PI,Ke=Math.sin,wn=Math.cos,Qf=(n={})=>Vt(Ye("#ffffff",.6,{vertexColors:!0,...n}),{scale:70,bump:.35,tone:.1,key:"fo"+(n.metalness||0)+(n.roughness||0)}),vl=(n,e=.12)=>li(n,e,{clearcoat:1,clearcoatRoughness:.06}),gr=n=>Vt(new Mn({color:n,roughness:.85,sheen:.5,sheenRoughness:.6,side:sn}),{scale:50,bump:.5,tone:.1,weave:420,key:"cl"}),Be=(n,e,t,i=[0,0,0],s=[0,0,0],r=1)=>{let a=new vt(e,t);return a.position.set(...i),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=a.receiveShadow=!0,n.add(a),a},S0={};function E0(n,e=.5,t="#f3f0e8"){let i=n+e+t;return S0[i]=S0[i]||new Mn({roughness:.16,clearcoat:1,clearcoatRoughness:.04,map:Nn(1024,512,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a);let o=r/4,c=a/2,l=92,h=s.createRadialGradient(o,c,l*e*.8,o,c,l);h.addColorStop(0,n),h.addColorStop(.75,n),h.addColorStop(1,"#0c0a0a"),s.fillStyle=h,s.beginPath(),s.arc(o,c,l,0,7),s.fill(),s.strokeStyle="rgba(255,255,255,.13)",s.lineWidth=2;for(let u=0;u<70;u++){let f=u*Lt/35;s.beginPath(),s.moveTo(o+wn(f)*l*e,c+Ke(f)*l*e),s.lineTo(o+wn(f)*l*.9,c+Ke(f)*l*.9),s.stroke()}s.fillStyle="#070707",s.beginPath(),s.arc(o,c,l*e,0,7),s.fill()})})}var us=new _n(1,40,28);function hs(n,e,t,i,s,r,a,o={}){for(let c of[-1,1]){let l=new Tt;if(l.position.set(c*e,t,i),l.rotation.set(o.up||0,c*(o.out??.16),0),n.add(l),Be(l,us,E0(r,o.pup,o.white),[0,0,0],[0,0,0],[s*(o.w||1),s*(o.h||1),s*.8]),a){let h=new _n(1.07,36,16,0,Lt*2,0,Lt*(o.open??.36));Be(l,h,gr(a),[0,0,0],[(o.droop??.5)-.42,0,-c*(o.tilt||0)],[s*(o.w||1),s*(o.h||1),s*.86])}}}var w0=(n,e,t={})=>ln(n,{step:e,sym:1,min:[-.62,-.6,-.66],max:[.62,.86,.72],...t}),Jf=(n,e)=>new Qs(n,e,14,3),Gh=(n,e,t,i,s,r,a)=>{let o=[];for(let h=0;h<e.length-1;h++){let u=h/(e.length-1),f=(h+1)/(e.length-1);o.push(lt(e[h],e[h+1],t+(i-t)*u,t+(i-t)*f,h>=e.length-2&&a?a:s,{k:.06}))}let c=ln(o,{step:.026,min:[-.7,-.6,-1.1],max:[.7,.9,.1]});Be(n,c,Si("#ffffff",r,!1));let l=Be(n,dr(c,12),Si("#ffffff",r,!0));l.castShadow=!1},Vi="#0b0808",fs=(n,e,t,i,s,r,a=.5)=>{let o=fs.m=fs.m||Ye("#d3a94e",.75),c=new mi(fs.g=fs.g||new At(.0035,.0055,1,5).translate(0,-.5,0),o,i),l=new Ht,h=new Je;for(let u=0;u<i;u++){let f=u*2.4,d=r*(.75+.3*Ke(u*7.3)),p=a*(.5+.7*Math.abs(Ke(u*3.7)));l.position.set(wn(f)*d,Ke(u*5.1)*.02,Ke(f)*d),l.rotation.set(-Ke(f)*-p*-1,0,wn(f)*p),l.scale.set(1,s*(.6+.6*Math.abs(Ke(u*1.9))),1),l.updateMatrix(),c.setMatrixAt(u,l.matrix),c.setColorAt(u,h.setRGB(.8+.35*Math.abs(Ke(u*2.3)),.8+.3*Math.abs(Ke(u*2.3)),.75))}return c.position.set(...e),c.rotation.set(...t),c.castShadow=!0,c.frustumCulled=!1,n.add(c),c},ed=()=>ed.m=ed.m||Vt(new Mn({color:"#ffffff",roughness:.9}),{scale:60,bump:.5,tone:.14,weave:430,fold:.05,key:"plaid",plaid:"{vec3 q=vRest;float s=q.x+q.z*.6;float a=smoothstep(.0,.04,abs(fract(s*7.)-.5)-.18),b=smoothstep(.0,.04,abs(fract(q.y*7.)-.5)-.18);vec3 c=mix(vec3(.36,.045,.03),vec3(.05,.035,.03),a*.75);c=mix(c,c*.35,b*.8);c=mix(c,vec3(.55,.42,.2),.55*(step(.965,fract(s*7.+.5))+step(.965,fract(q.y*7.+.5))));diffuseColor.rgb=c*(.85+g0*.3);}"}),T0={nugget:{skin:"#c98e6b",fur:"#f0bd2c",len:.05,tall:.96,wide:.98,num:"12",head(n){return hs(n,.135,.085,.275,.086,"#3a2412","#e8b021",{droop:.2,open:.33}),{len:.06,fur:[se(0,.02,0,.335,.35,.325,"#f2c233"),se(.17,-.12,.16,.16,.14,.15,"#f5cb48",{k:.1}),se(0,.36,-.02,.06,.1,.12,"#f0bd2c",{k:.08,fur:1.8}),se(0,.2,.26,.18,.08,.09,"#eebb2c",{k:.08})],foam:[se(0,-.045,.4,.1,.052,.15,"#e0761a",{k:.03}),se(0,-.02,.36,.12,.05,.1,"#e0761a",{k:.04}),se(0,-.115,.37,.075,.028,.11,"#c9620f",{k:.008}),se(0,-.083,.4,.085,.012,.13,Vi,{k:.004}),se(.03,-.24,.345,.036,.08,.026,"#b3201c",{k:.04}),se(0,.43,.13,.04,.085,.075,"#bb231e",{k:.05}),se(0,.47,.01,.04,.1,.08,"#bb231e",{k:.05}),se(0,.43,-.11,.04,.085,.075,"#bb231e",{k:.05})]}},body(n){Gh(n[0],[[0,.02,-.15],[0,.14,-.3],[0,.3,-.36]],.11,.05,"#f0bd2c",.07)}},slick:{skin:"#8a5a3c",fur:"#232a38",len:.03,num:"20",head(n){hs(n,.13,.07,.285,.076,"#2a1a10","#1c2230",{droop:.35,open:.34});let e=Be(n,new vn(.375,.022,12,40,Lt),li("#c9ccd2",.25,{metalness:.9}),[0,.02,0]);for(let t of[-1,1]){let i=ln([se(0,0,0,.06,.115,.115,"#c8304a")],{step:.02,min:[-.1,-.16,-.16],max:[.1,.16,.16]});Be(n,i,Si("#ffffff",.04,!1),[t*.365,0,0]),Be(n,dr(i,10),Si("#ffffff",.04,!0),[t*.365,0,0]).castShadow=!1}return{len:.026,fur:[se(0,.03,0,.335,.355,.325,"#222938"),se(.12,-.14,.14,.2,.16,.19,"#222938",{k:.1}),se(.125,.02,.31,.14,.19,.2,"#efece4",{paint:1,soft:.03}),se(0,-.17,.26,.2,.15,.22,"#efece4",{paint:1,soft:.03})],foam:[se(0,-.055,.4,.07,.045,.16,"#e88a1c",{k:.03}),se(0,-.1,.37,.055,.02,.12,"#c96f10",{k:.008})]}},body(n){let e=ln([lt([.17,.5,-.02],[.1,.5,.15],.06,.06,"#1f8f9c"),lt([.1,.5,.15],[0,.49,.18],.06,.06,"#1f8f9c"),lt([.17,.5,-.02],[.09,.53,-.15],.06,.06,"#1f8f9c"),lt([.09,.53,-.15],[0,.54,-.16],.06,.06,"#1f8f9c")],{step:.022,sym:1,min:[-.32,.34,-.3],max:[.32,.66,.32],warp:(t,i,s)=>Ke(Math.atan2(s,t)*26+i*30)*.005});Be(n[1],e,gr("#1d8793"))}},bonk:{skin:"#e0aa88",fur:"#e9e0cf",len:.085,tall:1,wide:1.06,num:"55",head(n){hs(n,.125,.085,.265,.062,"#a8701c","#3a2c22",{droop:.55,open:.36,tilt:.35,pup:.45});let e=[];for(let t=0;t<26;t++){let i=.5+t*.235,s=.215*(1-t*.02),r=.5+(t+1)*.235,a=.215*(1-(t+1)*.02),o=.088*(1-t*.03);e.push(lt([.27+t*.0085,.1+Ke(i)*s,-.06-wn(i)*s],[.27+(t+1)*.0085,.1+Ke(r)*a,-.06-wn(r)*a],o*(t%2?1:.9),o*(t%2?.9:1),t%2?"#b99a6c":"#8f7148",{k:.012}))}return{len:.1,fur:[se(0,.02,.03,.235,.29,.26,"#4a372a",{fur:.18}),se(0,-.15,.25,.135,.125,.155,"#5d4636",{k:.08,fur:.15}),se(0,.27,-.02,.24,.13,.24,"#ece3d2",{k:.05,fur:1.2}),se(.12,.22,.13,.11,.08,.09,"#ece3d2",{k:.05,fur:1.2}),se(0,.02,-.16,.28,.31,.2,"#ece3d2",{k:.05}),se(0,-.27,-.05,.22,.13,.22,"#ece3d2",{k:.06}),se(.36,-.06,.08,.11,.045,.065,"#4a372a",{k:.04,rot:[0,-.3,-.4],fur:.2}),se(.045,-.135,.41,.022,.014,.03,Vi,{cut:1}),se(0,-.215,.37,.085,.012,.07,Vi,{cut:1})],foam:e,fs:.016}},body(n){Gh(n[0],[[0,.04,-.16],[0,0,-.3]],.09,.07,"#e9e0cf",.08)}},ribbit:{skin:"#f0c6a8",fur:"#4d8f35",len:.012,tall:.98,wide:.96,num:"9",head(n){return hs(n,.185,.275,.12,.112,"#c8961a","#427d2c",{droop:.15,open:.32,pup:.42,out:.25}),{len:.01,step:.017,fur:[se(0,-.02,0,.375,.275,.33,"#4d8f35"),se(.19,.24,.07,.125,.12,.125,"#4d8f35",{k:.07}),se(0,-.16,.08,.33,.13,.28,"#c9cf8e",{k:.05}),se(.05,.06,.315,.03,.018,.03,"#3b7228",{k:.03}),se(0,-.105,.27,.3,.03,.16,Vi,{cut:1,k:.02}),se(.22,.1,-.2,.06,.045,.06,"#35691f",{k:.05}),se(.1,.2,-.22,.05,.04,.05,"#35691f",{k:.05}),se(.29,-.03,-.12,.05,.05,.06,"#35691f",{k:.05})],foam:[se(0,-.12,.25,.13,.016,.14,"#b8434a")]}}},boulder:{skin:"#6d4630",fur:"#7d7c78",len:.02,tall:1.07,wide:1.16,num:"99",head(n){for(let t of[-1,1])Be(n,us,Ye("#1a0d02",.4,{emissive:"#ff8a1e",emissiveIntensity:2.2}),[t*.125,.035,.275],[0,0,t*.15],[.055,.032,.03]);return{len:.05,foamOpt:{warp:(t,i,s)=>{let r=Ke(t*9.1+i*4)+Ke(i*11+s*7)+Ke(s*8.3-t*6);return Math.round(r*1.6)/1.6*.012+Ke(t*31)*Ke(i*37)*Ke(s*29)*.004}},foam:[zn(0,.04,-.01,.31,.27,.27,.06,"#8b8a84",{k:.04}),zn(0,.15,.2,.27,.06,.12,.03,"#75746e",{k:.02}),zn(0,-.2,.11,.24,.1,.2,.05,"#7f7e78",{k:.02}),zn(.27,-.02,0,.09,.13,.14,.04,"#6f6e69",{k:.02,rot:[0,.2,.1]}),zn(0,-.01,.28,.05,.07,.06,.02,"#918f88",{k:.02}),zn(0,-.12,.31,.16,.012,.06,.005,"#1b1917",{cut:1,k:.008}),zn(.13,.04,.3,.075,.045,.06,.02,"#15120f",{cut:1,k:.01}),zn(.12,.3,-.08,.13,.07,.13,.04,"#85847d",{k:.02,rot:[.1,.3,-.2]})],fur:[se(.13,.36,-.08,.15,.035,.14,"#55762f"),se(-0,.32,-.1,.22,.03,.17,"#4b6b2a",{k:.05}),se(.35,.1,-.02,.06,.03,.1,"#5d7f35",{k:.02})]}},body(n){let e=Qf();for(let t of[1,-1]){let i=ln([zn(0,0,0,.17,.12,.17,.04,"#82817b"),zn(.05,.07,.03,.1,.08,.1,.03,"#6f6e69",{k:.02})],{step:.024,min:[-.26,-.2,-.24],max:[.26,.24,.24],warp:(s,r,a)=>Ke(s*21+r*13)*Ke(a*19+r*9)*.014});Be(n[t>0?3:6],i,e,[t*.05,.03,0],[0,0,-t*.3],[t,1,1])}}},inky:{skin:"#d9a07c",fur:"#a83245",len:.012,num:"8",head(n){hs(n,.15,0,.275,.092,"#d08a1c","#93293a",{droop:.3,open:.36,pup:.4});let e=[se(0,.13,-.05,.335,.375,.33,"#ab3347"),se(0,-.1,.02,.28,.2,.26,"#ab3347",{k:.1}),se(.09,.36,.16,.05,.04,.05,"#8a2436",{k:.05}),se(.2,.3,-.12,.05,.05,.05,"#8a2436",{k:.05}),se(.24,.2,.15,.035,.04,.04,"#8a2436",{k:.05}),se(0,.28,.24,.03,.03,.03,"#8a2436",{k:.04}),lt([0,-.2,.27],[0,-.2,.37],.05,.035,"#93293a",{k:.04}),se(0,-.2,.41,.022,.022,.05,Vi,{cut:1})];return[[.1,.2],[.26,.05],[.24,-.16],[.08,-.25]].forEach(([t,i],s)=>{let r=[t*.75,-.2,i*.75+.02],a=.075;for(let o=0;o<6;o++){let c=(o+1)/6,l=[t*(1+c*.75)+Ke(c*5+s)*.03,-.22-c*.36+Math.max(0,c-.65)*.5,i*(1+c*.8)+wn(c*5+s)*.03];e.push(lt(r,l,a,a-.0095,"#a83245",{k:.03})),r=l,a-=.0095}}),{len:.01,step:.0185,fur:e,o:{min:[-.66,-.66,-.62]}}}},prickle:{skin:"#a8704a",fur:"#3f7a4c",len:.014,wide:1.02,num:"33",head(n){hs(n,.12,.05,.3,.07,"#4a2a14","#356a41",{droop:.4,open:.36});let e=Ye("#efe6c8",.5),t=new Qs(.006,.09,6),i=new mi(t,e,150),s=new Ht,r=0;for(let c=0;c<10;c++)for(let l=0;l<15;l++){let h=c*Lt/5+Lt/10*0,u=-.2+l*.045,f=.315*Math.sqrt(Math.max(.05,1-Math.max(0,(u-.16)/.34)**2)),d=Math.abs(Ke(h/1))<.45&&wn(h)>0&&u<.2;s.position.set(Ke(h)*f*1.05,u+.02,wn(h)*f*1.05),s.lookAt(Ke(h+(l%3-1)*.5)*3,u+.6,wn(h+(l%3-1)*.5)*3),s.rotateX(Lt/2),s.scale.setScalar(d?.001:1),s.updateMatrix(),i.setMatrixAt(r++,s.matrix)}i.castShadow=!0,n.add(i);let a=Ye("#d2487a",.6,{side:2}),o=new _n(1,14,10);for(let c=0;c<2;c++)for(let l=0;l<9;l++){let h=l*Lt*2/9+c*.3;Be(n,o,a,[Ke(h)*(.07-c*.025),.5+c*.025,wn(h)*(.07-c*.025)],[wn(h)*(1-c*.35),0,-Ke(h)*(1-c*.35)],[.032,.085,.012])}return Be(n,us,Ye("#e0b030",.8),[0,.53,0],[0,0,0],.032),{len:.01,fur:[lt([0,-.2,0],[0,.16,0],.3,.315,"#437f50"),se(.07,-.14,.3,.075,.025,.04,"#2b5636",{k:.03})],o:{warp:(c,l,h)=>-wn(Math.atan2(c,h)*10)*.016*Math.min(1,Math.hypot(c,h)*5)}}}},gizmo:{skin:"#8d5b3e",fur:"#9aa0a6",len:0,tall:1.02,wide:1.04,num:"01",head(n){let e=Ye("#b9bec4",.32,{metalness:.85});Be(n,new dn(.46,.24),new Mn({color:"#05080c",roughness:.08,clearcoat:1}),[0,.05,.307]);for(let t of[-1,1])Be(n,new wa(.052,28),new pi({color:new Je("#7fe9ff").multiplyScalar(1.6)}),[t*.11,.06,.312]),Be(n,new wa(.02,20),new pi({color:"#05080c"}),[t*.11,.06,.318]),Be(n,new At(.1,.1,.07,28),e,[t*.34,.03,0],[0,0,Lt/2]),Be(n,new At(.06,.06,.1,28),Ye("#c44a1e",.5),[t*.35,.03,0],[0,0,Lt/2]),Be(n,new At(.009,.013,.3,12),e,[t*.2,.44,-.05],[0,0,-t*.2]),Be(n,us,vl("#c81e1e"),[t*.231,.595,-.05],[0,0,0],.028);for(let t=0;t<7;t++)Be(n,new Gt(.028,.07,.012),Ye("#15181b",.5),[(t-3)*.045,-.18,.287]);for(let t of[-.27,.27])for(let i of[-.22,.29])Be(n,new At(.013,.013,.014,10),e,[t,i,.287],[Lt/2,0,0]);return{foam:[zn(0,.04,0,.32,.3,.28,.05,"#c3c8cd"),zn(0,.05,.27,.26,.15,.035,.03,"#4a5058",{k:.01}),zn(0,-.18,.25,.19,.06,.035,.02,"#8a9097",{k:.01}),zn(0,.33,0,.2,.03,.18,.02,"#8a9097",{k:.01}),zn(0,-.3,0,.18,.07,.18,.03,"#4a5058",{k:.01})],fm:{metalness:.55,roughness:.38}}},body(n){let e=Ye("#aab0b6",.35,{metalness:.8});for(let t of[1,-1])Be(n[t>0?3:6],new _n(.15,28,18,0,Lt*2,0,Lt*.6),e,[t*.02,.02,0],[0,0,-t*.5]),Be(n[t>0?4:7],new At(.112,.092,.22,28,1),e,[t*.07,-.17,0],[0,0,t*.38]),Be(n[t>0?4:7],new vn(.1,.016,10,28),Ye("#c44a1e",.5),[t*.105,-.27,0],[Lt/2,t*.38,0])}},brrutus:{skin:"#f1cdb4",fur:"#dfe7ec",len:.12,tall:1.07,wide:1.12,num:"0",head(n){hs(n,.11,.075,.285,.056,"#4a90b8","#5f8ba3",{droop:.55,open:.36,tilt:.3,pup:.4});let e=vl("#f2ecdc",.3);for(let t of[-1,1])Be(n,Jf(.022,.085),e,[t*.085,-.135,.335],[.1,0,0]);return{len:.15,fur:[se(0,.04,-.02,.33,.35,.31,"#e2eaee"),se(0,-.02,.2,.21,.21,.14,"#7fa6ba",{k:.06,fur:.06}),se(0,-.11,.27,.15,.09,.09,"#86adc0",{k:.06,fur:.06}),se(0,.15,.27,.18,.045,.07,"#e2eaee",{k:.04,fur:.5}),se(0,-.3,.12,.2,.12,.17,"#e2eaee",{k:.05,fur:1.3}),se(0,.3,0,.2,.14,.2,"#e2eaee",{k:.1,fur:1.3}),se(0,0,.35,.05,.035,.035,"#4d7386",{k:.04,fur:0}),se(0,-.14,.35,.115,.032,.08,Vi,{cut:1})],foam:[lt([.24,.28,0],[.36,.42,-.02],.06,.045,"#4b4f55"),lt([.36,.42,-.02],[.38,.58,.03],.045,.012,"#33373c",{k:.02})]}}},boo:{skin:"#b87f5c",fur:"#e8e6e0",len:0,tall:1,num:"13",head(n){let e=new yn({color:"#060607",roughness:.95});for(let i of[-1,1])Be(n,us,e,[i*.12,.06,.29],[-.1,i*.35,i*.08],[.062,.1,.03]);Be(n,us,e,[0,-.14,.325],[.1,0,0],[.055,.07,.03]);let t=Vt(Ye("#1a1a1f",.55),{scale:60,bump:.4,tone:.15,key:"hat"});return Be(n,new At(.33,.33,.018,48),t,[.02,.35,-.02],[-.06,0,-.1]),Be(n,new At(.215,.195,.3,48),t,[.037,.505,-.03],[-.06,0,-.1]),Be(n,new At(.2,.199,.06,48),gr("#6c1f86"),[.026,.39,-.022],[-.06,0,-.1]),{cloth:"#ebe9e3",foam:[se(0,.05,0,.31,.34,.31,"#fff"),lt([0,-.05,0],[0,-.45,0],.31,.44,"#fff",{k:.12})],o:{min:[-.68,-.66,-.66],clip:(i,s,r)=>-.46-Ke(Math.atan2(r,i)*6)*.035-s,warp:(i,s,r)=>{let a=Math.atan2(r,i),o=Math.max(0,.08-s);return Ke(a*9+Ke(a*2)*1.5)*.045*Math.min(1,o*2.1)+Ke(a*17+1)*.012*Math.min(1,o*2)}}}}},tank:{skin:"#e3b08d",fur:"#5f8a4a",len:0,tall:1,wide:1.12,num:"50",head(n){hs(n,.135,.085,.235,.075,"#5a3a16","#547c41",{droop:.5,open:.36,tilt:.25}),Be(n,new vn(.287,.034,14,64),gr("#a8271f"),[0,.205,-.005],[Lt/2-.06,0,0],[1,1,1.25]);for(let e of[-1,1])Be(n,new To(.026,.17,6,12),gr("#a8271f"),[e*.05,.12,-.35],[.5,0,e*.4],[1,1,.35]);return{foam:[se(0,.04,0,.295,.31,.29,"#5f8a4a"),se(0,-.09,.15,.215,.135,.2,"#6b9653",{k:.1}),se(0,-.02,.31,.085,.05,.06,"#6b9653",{k:.08}),se(0,-.175,.13,.18,.07,.17,"#a3b274",{k:.06}),se(0,-.31,0,.17,.14,.15,"#8aa565",{k:.06}),se(0,-.125,.3,.17,.011,.13,Vi,{cut:1}),se(.03,-.005,.37,.012,.009,.02,Vi,{cut:1,k:.005}),...[[.17,.18,-.2],[.24,.02,-.12],[.1,.28,-.16],[.2,-.1,-.16]].map(e=>se(...e,.05,.05,.05,"#476d36",{k:.04}))],o:{warp:(e,t,i)=>Ke(e*40)*Ke(t*38)*Ke(i*42)*.0035}}},body(n){Be(n[1],td(),Qf({roughness:.4}),[0,.06,-.2],[0,0,0],1)}},ember:{skin:"#7a4c32",fur:"#8f231b",len:.014,tall:1.03,num:"77",head(n){hs(n,.135,.12,.19,.07,"#e0a011","#7d1d16",{droop:.6,open:.38,tilt:.42,pup:.35});let e=vl("#efe6d2",.3);for(let t of[-1,1])for(let i=0;i<5;i++)Be(n,Jf(.013,.05),e,[t*(.06+i*.018),-.115-i*.004,.43-i*.06],[Lt,0,0]);return{len:.01,step:.0175,fur:[se(0,.06,-.02,.27,.28,.28,"#96261d"),se(0,-.04,.24,.165,.105,.22,"#96261d",{k:.08}),se(0,-.17,.18,.14,.055,.22,"#7f1f17",{k:.03}),se(.065,.03,.42,.035,.028,.04,"#a93226",{k:.04}),se(.13,.2,.19,.09,.04,.08,"#7d1d16",{k:.05,rot:[0,0,.35]}),se(.25,-.02,.02,.06,.12,.09,"#7d1d16",{k:.06}),se(.067,.036,.455,.014,.011,.02,Vi,{cut:1,k:.01}),se(0,-.12,.3,.12,.018,.2,"#2a0806",{cut:1}),se(0,-.26,0,.17,.16,.16,"#c08a3e",{k:.08})],o:{warp:(t,i,s)=>-Math.max(0,Ke(t*62+Math.floor(i*18)%2*3.1)*Ke(i*58))*.006},foam:[lt([.13,.26,-.06],[.22,.42,-.2],.052,.036,"#4a3424"),lt([.22,.42,-.2],[.24,.55,-.4],.036,.008,"#231811",{k:.02}),...[0,1,2,3].map(t=>lt([0,.3-t*.075,-.16-t*.045],[0,.42-t*.1,-.27-t*.045],.042,.006,"#c08a3e",{k:.02}))]}},body(n){let e=Vt(Ye("#7d1d16",.6,{side:2}),{scale:40,bump:.6,tone:.2,key:"w"}),t=new Ta;t.moveTo(0,0),t.quadraticCurveTo(.2,.42,.62,.52),t.quadraticCurveTo(.5,.36,.52,.2),t.quadraticCurveTo(.4,.22,.34,.04),t.quadraticCurveTo(.24,.1,.16,-.08),t.lineTo(0,-.12);let i=new Fo(t,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});for(let s of[1,-1]){let r=new Tt;r.position.set(s*.1,.26,-.21),r.rotation.y=s*.5,r.scale.x=s,n[1].add(r),Be(r,i,e),Be(r,new tr(new Cr(new I(0,0,0),new I(.2,.42,0),new I(.62,.52,0)),20,.018,8),Ye("#5c150f",.6)),(n.wings=n.wings||[]).push(r)}Gh(n[0],[[0,0,-.14],[0,-.12,-.34],[0,-.2,-.56],[0,-.14,-.78],[0,.02,-.9]],.1,.025,"#8f231b",.012,"#c08a3e")}},orbit:{skin:"#c58a66",fur:"#e6e7e8",len:0,tall:1.01,num:"42",head(n){for(let[s,r,a,o]of[[-.15,.07,.225,.07],[.15,.07,.225,.07],[0,.15,.262,.074]]){let c=new Tt;c.position.set(s,r,a),c.rotation.y=s*1.2,n.add(c),Be(c,us,E0("#1c120a",.75),[0,0,0],[0,0,0],[o,o*1.05,o*.8])}let e=new Mn({color:"#ffffff",roughness:.03,transparent:!0,opacity:.16,envMapIntensity:2.2,depthWrite:!1,clearcoat:1,side:Qi}),t=Be(n,new _n(.43,48,32,0,Lt*2,0,Lt*.76),e,[0,.07,0]);t.castShadow=!1,t.renderOrder=5;let i=Ye("#c9ccd0",.3,{metalness:.85});return Be(n,new vn(.295,.035,14,48),i,[0,-.245,0],[Lt/2,0,0]),Be(n,new vn(.305,.018,12,48),Ye("#d06a1a",.5),[0,-.295,0],[Lt/2,0,0]),{foam:[se(0,.07,0,.27,.265,.25,"#8fae4a"),se(0,-.1,.04,.19,.14,.19,"#9ab955",{k:.1}),se(0,-.1,.235,.08,.01,.04,Vi,{cut:1}),lt([.11,.28,-.02],[.15,.38,-.03],.017,.014,"#8fae4a",{k:.04}),se(.155,.395,-.03,.032,.032,.032,"#c4568a",{k:.01}),se(.1,.2,-.14,.04,.04,.04,"#728f36",{k:.04}),se(.2,.1,-.1,.04,.05,.05,"#728f36",{k:.04})],fs:.0165}},body(n){for(let t of[1,-1])for(let[i,s,r]of[[t>0?3:6,-.16,.135],[t>0?4:7,-.06,.118],[t>0?4:7,-.27,.104]])Be(n[i],new vn(r,.014,10,32),Ye(s===-.06?"#8b9097":"#d06a1a",.5),[-s*t*.4,s,0],[Lt/2,t*.38,0]);let e=Ye("#d9dbdd",.45);Be(n[1],new Gt(.4,.46,.16,4,4,4),e,[0,.2,-.31]);for(let t of[-1,1])Be(n[1],new At(.075,.075,.46,24),Ye("#b9bdc2",.35,{metalness:.5}),[t*.12,.2,-.42])}},regal:{skin:"#5f3c28",fur:"#c58a3a",len:.04,tall:1.05,wide:1.05,num:"1",head(n){hs(n,.12,.095,.275,.062,"#b8731a","#a8712c",{droop:.5,open:.36,tilt:.28,pup:.38}),Be(n,us,Vt(li("#2a1612",.35,{clearcoat:.5}),{scale:120,bump:.5,key:"n"}),[0,-.005,.415],[.2,0,0],[.06,.04,.035]);let e=li("#d9a52c",.22,{metalness:1}),t=[],i=new At(.205,.195,.11,60,1,!0);Be(n,i,Object.assign(e.clone(),{side:2}),[0,.43,0],[-.08,0,0]),Be(n,new vn(.198,.016,12,60),e,[0,.378,0],[Lt/2-.08,0,0]);for(let s=0;s<8;s++){let r=s*Lt/4;Be(n,Jf(.05,.12),e,[Ke(r)*.2,.535,wn(r)*.2-.01],[-.08,r,0],[1,1,.28]),Be(n,us,e,[Ke(r)*.2,.605,wn(r)*.2-.014],[0,0,0],.017),Be(n,us,vl(s%2?"#b01530":"#175fae",.05),[Ke(r+.39)*.207,.43,wn(r+.39)*.207],[0,0,0],.022)}for(let s of[-1,1])for(let r=0;r<4;r++)Be(n,new At(.0012,.002,.24,5),Ye("#f5f0e4",.4),[s*.17,-.06-r*.018,.39],[0,s*.35,Lt/2-s*(.12-r*.1)]);return{len:.14,fur:[se(0,.04,.04,.265,.28,.27,"#c98d3c",{fur:.28}),se(.06,-.08,.3,.085,.07,.1,"#e8d3a8",{k:.05,fur:.16}),se(0,0,.32,.06,.07,.11,"#c98d3c",{k:.05,fur:.14}),se(0,-.17,.26,.09,.05,.08,"#e8d3a8",{k:.04,fur:.35}),se(0,.03,-.12,.37,.39,.2,"#6e3716",{k:.04,fur:1.35}),se(0,-.26,.02,.28,.19,.22,"#7a3f19",{k:.05,fur:1.35}),se(0,.27,.03,.2,.1,.17,"#8a4a1e",{k:.06,fur:1}),se(.245,.28,.06,.075,.08,.045,"#b97e33",{k:.03,fur:.35}),se(0,-.125,.36,.075,.014,.06,Vi,{cut:1,k:.01})]}},body(n){Gh(n[0],[[0,.02,-.15],[.05,-.12,-.32],[.1,-.26,-.46],[.12,-.2,-.64],[.1,-.02,-.72]],.045,.035,"#c58a3a",.02);let e=ln([se(.1,0,-.72,.06,.12,.06,"#6e3716")],{step:.022,min:[-.05,-.16,-.82],max:[.22,.16,-.6]}),t=Be(n[0],dr(e,12),Si("#ffffff",.08,!0));t.castShadow=!1;let i=new dn(1,1,36,40),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=.5-s.getY(r),c=.3+o*.2;s.setXYZ(r,a*2*c,.42-o*1.25,-.17-Math.sqrt(o)*.16+Math.abs(a)**2*.4*(1-o)+Ke(a*19)*.03*o)}i.computeVertexNormals(),n.cape=Be(n[1],i,gr("#7d0f22"))}},patch:{skin:"#d9a47f",fur:"#7a2f20",len:0,tall:1.04,num:"31",sleeve:ed,head(n){let e=vl("#17120f",.25),t=Ye("#2a1c12",.9),i=Vt(Ye("#b98d45",.85,{side:2}),{scale:30,bump:1,tone:.35,weave:210,key:"sh"});for(let l of[-1,1]){Be(n,new At(.062,.062,.018,32),e,[l*.125,.06,.292],[Lt/2-.05,0,-l*.38]),Be(n,new vn(.055,.009,10,32),e,[l*.129,.06,.304],[0,l*.38,0]);for(let h of[-1,1])Be(n,new At(.004,.004,.05,6),Ye("#c9b27a",.9),[l*.13,.06,.31],[0,0,h*Lt/4])}for(let l=-5;l<=5;l++){let h=l*.033,u=-.135+h*h*1.5,f=.302-h*h*1.25;Be(n,new At(.005,.005,.052,6),t,[h,u,f],[0,0,l*.06])}let s=new er(Array.from({length:13},(l,h)=>{let u=(h-6)*.031;return new I(u,-.135+u*u*1.5,.303-u*u*1.25)}));Be(n,new tr(s,40,.0055,6),t);let r=[[.001,.3],[.06,.305],[.12,.285],[.165,.22],[.19,.12],[.21,.02],[.23,0],[.34,-.012],[.46,-.035],[.53,-.015]].map(l=>new ve(...l)),a=new ko(new Pr(r).getPoints(44),72),o=a.attributes.position;for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getZ(l),f=Math.hypot(h,u),d=Math.atan2(u,h);o.setY(l,o.getY(l)+(f>.22?(f-.22)*(Ke(d*2+.6)*.2+Ke(d*5)*.05):-Math.max(0,.1-Math.abs(h))*.5*(1-f*4)))}a.computeVertexNormals();let c=new Tt;c.position.set(0,.235,-.02),c.rotation.set(-.1,0,.07),n.add(c),Be(c,a,i),Be(c,new At(.203,.218,.055,60,1,!0),gr("#6b2417"),[0,.045,0]);for(let l of[-1,1])fs(n,[l*.22,.2,.02],[0,0,l*.75],34,.2,.05,.6);return fs(n,[0,.21,-.2],[.6,0,0],40,.22,.09,.5),fs(n,[0,-.27,0],[0,0,0],120,.2,.17,.95),{foam:[se(0,.03,0,.305,.325,.295,"#b08a58"),se(0,-.2,.02,.2,.12,.19,"#b08a58",{k:.12}),se(0,-.005,.295,.045,.04,.035,"#8d3a22",{k:.03}),lt([0,-.27,0],[0,-.3,0],.175,.185,"#8a6a40",{k:.03}),zn(.17,-.1,.2,.06,.05,.1,.01,"#7a4a2a",{paint:1,soft:.006,rot:[0,.5,.2]})],fm:{},sack:1,foamOpt:{warp:(l,h,u)=>{let f=Math.atan2(u,l);return Ke(f*13+h*9)*.008*Math.max(0,-h*3+.1)+Ke(l*23+h*17)*Ke(u*21)*.0035}}}},body(n){for(let e of[1,-1])fs(n[e>0?4:7],[e*.115,-.285,0],[0,0,e*.38],60,.15,.07,.75),Be(n[e>0?4:7],new vn(.082,.011,8,28),Ye("#8a6a40",.95),[e*.115,-.285,0],[Lt/2,e*.38,0]);fs(n[1],[0,.5,-.02],[0,0,0],70,.14,.16,1.2),fs(n[0],[0,-.02,-.19],[-.7,0,0],50,.3,.06,.5)}},flurry:{skin:"#e6b797",fur:"#e9eef2",len:.018,tall:1,wide:1.1,num:"25",head(n){let e=Ye("#14161a",.5),t=new Ro(1,1);{let l=t.attributes.position;for(let h=0;h<l.count;h++){let u=1+.16*Ke(l.getX(h)*7+l.getY(h)*5)*Ke(l.getZ(h)*6);l.setXYZ(h,l.getX(h)*u,l.getY(h)*u,l.getZ(h)*u)}t.computeVertexNormals()}for(let l of[-1,1])Be(n,t,e,[l*.125,.085,.302],[l,l*2,1],[.047,.05,.035]);for(let l=-3;l<=3;l++){let h=l*.054;Be(n,t,e,[h,-.165+h*h*2.1,.336-h*h*1.1],[l,l*2,0],[.023,.022,.02])}let i=Vt(new Mn({color:"#ffffff",roughness:.95,vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn"}),s=ln([se(0,.13,-.03,.335,.31,.33,"#a3202b",{sharp:200})],{step:.0175,sym:1,min:[-.42,.02,-.46],max:[.42,.5,.42],clip:(l,h)=>.1-h,warp:(l,h,u)=>Ke(Math.atan2(u,l)*34)*.0045}),r=s.attributes.position,a=s.attributes.color,o=new Je("#e9e3d8");for(let l=0;l<r.count;l++){let h=r.getY(l);(h>.25&&h<.285||h>.32&&h<.345)&&a.setXYZ(l,o.r,o.g,o.b)}Be(n,s,i),Be(n,new vn(.338,.042,16,72),Vt(Ye("#e9e3d8",.95),{scale:50,bump:.9,tone:.2,weave:190,key:"kn3"}),[0,.125,-.02],[Lt/2-.04,0,0],[1,.985,1.15]);let c=ln([se(0,.49,-.03,.07,.065,.07,"#eee9df")],{step:.02,min:[-.12,.38,-.15],max:[.12,.6,.1]});return Be(n,c,Si("#ffffff",.06,!1)),Be(n,dr(c,12),Si("#ffffff",.06,!0)).castShadow=!1,{foam:[se(0,0,0,.35,.345,.335,"#eef2f5"),se(.15,-.1,.2,.13,.11,.12,"#eef2f5",{k:.1}),lt([0,-.02,.3],[0,-.05,.64],.055,.009,"#d8701c",{k:.004,sharp:260})],snow:1,foamOpt:{max:[.62,.86,.8],warp:(l,h,u)=>Ke(l*37+Ke(h*29)*1.3)*Ke(h*41)*Ke(u*35)*.0055+(u>.36?Ke(u*95)*.0022:0)}}},body(n){let e="#a3202b",t="#e9e3d8",i=[];for(let r=0;r<16;r++){let a=r*Lt/8,o=(r+1)*Lt/8;i.push(lt([Ke(a)*.165,.52+wn(a)*-.02,wn(a)*.155],[Ke(o)*.165,.52+wn(o)*-.02,wn(o)*.155],.066,.066,r%4<2?e:t,{k:.01,sharp:240}))}for(let r=0;r<5;r++)i.push({t:2,x:.1+r*.006,y:.43-r*.085,z:.2+r*.012,rx:.062,ry:.045,rz:.024,r:.02,c:r%2?e:t,k:.008,sharp:240});let s=ln(i,{step:.0185,min:[-.28,-.04,-.28],max:[.28,.64,.36],warp:(r,a,o)=>Ke(Math.atan2(o,r)*30)*.004});Be(n[1],s,Vt(Ye("#ffffff",.95,{vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn2"}))}}},Kf;function td(){if(Kf)return Kf;let n=[[0,.12,.1],[0,.36,.07],[0,-.12,.08],[.2,.25,.06],[.2,-0,.06]];return Kf=ln([se(0,.12,0,.34,.4,.19,"#5e4020"),...n.map(([e,t,i])=>se(e,t,-.13-.03*(1-e*3),.105,.115,.085,"#87602c",{k:.015})),lt([0,.49,0],[.24,.4,0],.045,.045,"#a88a48",{k:.02}),lt([.24,.4,0],[.33,.12,0],.045,.045,"#a88a48",{k:.02}),lt([.33,.12,0],[.24,-.17,0],.045,.045,"#a88a48",{k:.02}),lt([.24,-.17,0],[0,-.26,0],.045,.045,"#a88a48",{k:.02})],{step:.021,sym:1,min:[-.46,-.4,-.32],max:[.46,.62,.26],warp:(e,t,i)=>Ke(e*55)*Ke(t*50)*.003})}var jf={};function QM(n){if(jf[n])return jf[n];let e=T0[n],t=new Tt,i=e.head(t),s={solid:t},r=i.o||{};return i.fur&&(s.fur=w0(i.fur,i.step||.0195,r),s.len=i.len),i.foam&&(s.foam=w0(i.foam,i.fs||.0175,i.fur?i.foamOpt||{}:{...r,...i.foamOpt})),s.fm=i.cloth?gr(i.cloth):i.sack?Vt(Ye("#ffffff",.95,{vertexColors:!0}),{scale:40,bump:1,tone:.3,weave:300,fold:.03,key:"sack"}):i.snow?Vt(new Mn({color:"#ffffff",roughness:.8,vertexColors:!0,sheen:.6,sheenRoughness:.4,sheenColor:new Je("#cfe4ff")}),{scale:110,bump:1.1,tone:.1,key:"snow"}):Qf(i.fm||{}),jf[n]=s}function yl(n,e={}){let t=T0[n],i=QM(n),s=e.shells||16,r=new Ga({skin:t.skin,fur:t.fur,furLen:t.len,tall:t.tall,wide:t.wide,num:t.num,name:oi[n].name.replace("King ",""),team:e.team||0,shells:s,sleeve:t.sleeve&&t.sleeve(),seed:n.length*3+n.charCodeAt(1)}),a=r.head=new Tt;if(a.position.set(0,.29,.015),a.scale.setScalar(1.03),r.b[2].add(a),a.add(i.solid.clone()),i.fur){Be(a,i.fur,Si("#ffffff",i.len,!1));let o=Be(a,dr(i.fur,s+4),Si("#ffffff",i.len,!0));o.castShadow=!1}return i.foam&&Be(a,i.foam,i.fm),t.body&&t.body(r.b),r.wings=r.b.wings,r.cape=r.b.cape,r.id=n,r}function R0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new kt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=A0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=A0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function A0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Yt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Qt=Math.PI,ri=Math.sin,Ml=Math.cos,nd=7,Zt=()=>(nd=nd*16807%2147483647,nd/2147483647),ut=(n,e)=>n+(e-n)*Zt(),eb=n=>n[Zt()*n.length|0],rd=new I(-.56,.62,.55).normalize(),ds=new Ht,mt=(n,e,t,i=[0,0,0],s=[0,0,0],r=1,a=!0)=>{let o=new vt(e,t);return o.position.set(...i),o.rotation.set(...s),Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r),o.castShadow=a,o.receiveShadow=!0,n.add(o),o},Wi=(n,e,t,i,s,r=!0)=>{let a=new I(...e),o=new I(...t),c=o.clone().sub(a),l=new vt(new At(i,i,c.length(),12),s);return l.position.copy(a).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(new I(0,1,0),c.normalize()),l.castShadow=r,l.receiveShadow=!0,n.add(l),l};function tb(){return new qn({side:En,depthWrite:!1,fog:!1,uniforms:{sun:{value:rd}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.78,.80,.78),vec3(.16,.34,.66),pow(y,.48));c=mix(c,vec3(1.,.82,.58),exp(-y*7.)*.35);float s=max(dot(v,sun),0.);c+=vec3(1.,.8,.5)*pow(s,8.)*.25+vec3(1.,.9,.7)*pow(s,900.)*40.;
 vec2 q=v.xz/(y+.12)*1.15;float k=fb(q+vec2(3.,1.)),l=fb(q*1.02+sun.xz*.12+vec2(3.,1.));float a=smoothstep(.5,.78,k)*smoothstep(.02,.2,v.y);vec3 cl=mix(vec3(.66,.68,.74),vec3(1.12,1.06,.98),clamp(.55+(k-l)*4.,0.,1.));c=mix(c,cl,a*.85);if(v.y<0.)c=mix(vec3(.6,.62,.58),vec3(.17,.2,.11),clamp(-v.y*6.,0.,1.));gl_FragColor=vec4(c,1.);}`})}function nb(){return Nn(512,512,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<95;i++){let s=e/2+(Zt()+Zt()-1)*e*.42,r=t/2+(Zt()+Zt()-1)*t*.42,a=Zt()*7,o=ut(24,40),c=o*ut(.34,.46),l=ut(.55,1.1);n.save(),n.translate(s,r),n.rotate(a),n.fillStyle=`rgb(${92*l+ut(0,26)|0},${122*l+12|0},${44*l|0})`,n.beginPath(),n.moveTo(-o,0),n.bezierCurveTo(-o*.4,-c*1.3,o*.5,-c,o,0),n.bezierCurveTo(o*.5,c,-o*.4,c*1.3,-o,0),n.fill(),n.strokeStyle=`rgba(200,210,130,${.25*l})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-o,0),n.lineTo(o*.9,0),n.stroke(),n.restore()}})}function id(n,e,t){let i=[],s=[],r=[],a=[],o=[],c=[],l=[],h=(p,y,m,g,x)=>{let M=p.clone().addScaledVector(y,m),v=new At(g*.72,g,m*1.04,x>2?10:5,1);if(v.applyQuaternion(new jn().setFromUnitVectors(new I(0,1,0),y)),v.translate((p.x+M.x)/2,(p.y+M.y)/2,(p.z+M.z)/2),i.push(v),x<=2&&l.push([M,x]),!x)return;let T=x>3?3:x>1?4:3;for(let w=0;w<T;w++){let _=new I(ut(-1,1),ut(-.15,.75),ut(-1,1)).normalize(),b=y.clone().multiplyScalar(x>3?.75:.55).addScaledVector(_,e).normalize();h(M,b,m*ut(.62,.82),g*.58,x-1)}};h(new I(0,-.1,0),new I(ut(-.05,.05),1,ut(-.05,.05)).normalize(),n*.3,n*.034,4);let u=new I;l.forEach(p=>u.add(p[0])),u.divideScalar(l.length);let f=0;l.forEach(p=>f=Math.max(f,p[0].distanceTo(u)));for(let p=0;p<t;p++){let y=eb(l)[0],m=y.clone().add(new I(ut(-.5,.5),ut(-.4,.5),ut(-.5,.5)).multiplyScalar(n*.1)),g=n*ut(.055,.1);ds.position.copy(m),ds.rotation.set(ut(-1.3,1.3),Zt()*7,Zt()*7),ds.updateMatrix();let x=m.clone().sub(u),M=Math.min(1,x.length()/f);x.normalize(),x.y+=.35,x.normalize();let v=(.42+.62*M*M)*(.8+.35*Zt()),T=s.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([w,_],b)=>{let C=new I(w*g,_*g,0).applyMatrix4(ds.matrix);s.push(C.x,C.y,C.z),r.push(x.x,x.y,x.z),a.push(b==1||b==2?1:0,b>1?1:0),o.push(v*1.02,v,v*.85)}),c.push(T,T+1,T+2,T,T+2,T+3)}let d=new kt;return d.setAttribute("position",new at(s,3)),d.setAttribute("normal",new at(r,3)),d.setAttribute("uv",new at(a,2)),d.setAttribute("color",new at(o,3)),d.setIndex(c),{bark:R0(i),leaf:d}}function ad(n,e,t){return Nn(n,e,i=>{let s=i.createImageData(n,e);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let o=t(a,r),c=(r*n+a)*4;s.data[c]=o[0],s.data[c+1]=o[1],s.data[c+2]=o[2],s.data[c+3]=255}i.putImageData(s,0,0)})}function ib(n){let e=["#2a1a12","#0f0c0b","#6b4422","#3a2416","#8a6a3c","#191310"][n%6],t=n%2,i=ln([se(0,.165,-.012,.114,.148,.138,"#ffffff"),se(0,.062,.03,.08,.085,.09,"#ffffff",{k:.06}),se(0,.2,.1,.08,.018,.03,"#f4e6de",{k:.03}),lt([0,.16,.122],[0,.112,.148],.012,.021,"#f6ded4",{k:.025}),se(0,.05,.112,.034,.014,.016,"#c97a70",{k:.015,sharp:160}),se(.117,.135,-.01,.014,.036,.024,"#f3d5c8",{k:.012}),se(.043,.155,.128,.024,.013,.016,"#e8d2c6",{cut:1,k:.02}),se(.043,.182,.125,.028,.007,.012,e,{paint:1})],{step:.0125,sym:1,min:[-.16,-.06,-.18],max:[.16,.34,.2]}),s=ln([se(0,.195,-.03,.132,.15,.145,e),se(0,.1,-.09,.1+t*.02,.12+t*.06,.07,e,{k:.06}),...t?[se(.1,.06,-.05,.035,.16,.06,e,{k:.05})]:[]],{step:.014,sym:1,min:[-.2,-.2,-.22],max:[.2,.38,.16],clip:(r,a,o)=>Math.max(o-.02-(a-.16)*.75,0)*.8-(o>.12,0)-.001,warp:(r,a,o)=>ri(r*130+ri(a*20)*2)*.0035});return{f:i,h:s}}function C0(n,e,t){let i=new vt(new _n(180,40,24),tb());i.frustumCulled=!1;{let A=new Ci,V=i.clone();A.add(V);let de=new lr(n);e.environment=de.fromScene(A,0,.1,400).texture,e.environmentIntensity=.8}e.add(i),e.fog=new go("#c2c8bf",38,190);let s=new Dr("#ffd9a6",3.9);s.position.copy(rd).multiplyScalar(40),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-25,right:25,top:19,bottom:-16,near:5,far:90}),s.shadow.bias=-4e-4,s.shadow.normalBias=.025,e.add(s,s.target);let r=new Tt,a={};e.add(r);let o=za(16,3),c=za(64,5),l=za(256,9),h=Bh(512,512,(A,V)=>l(A/2,V/2)*.9+l(A/1.01,V/1.01)*.5+c(A/8,V/8)*.4,1.5,[1,1]),u=ad(512,512,(A,V)=>{let de=l(A/1.5,V/1.5),ne=150+de*80+(l(A/2+90,V/2)>.86?38:0)-(l(A/2,V/2+50)>.88?50:0);return[ne,ne*.99,ne*.965]});[h,u].forEach(A=>{A.wrapS=A.wrapT=ws});let f=41,d=22.6,p=58,y=Nn(f*p,d*p|0,(A,V,de)=>{A.fillStyle="#77746e",A.fillRect(0,0,V,de);let ne=V/2,Q=de/2;A.fillStyle="#59666c",A.fillRect(ne-Ds*p,Q-$r*p,Ds*2*p,$r*2*p),A.fillStyle="#8d4636";let ae=7.25,z=3.05,J=2.25;for(let he of[-1,1]){let ue=ne+he*Ds*p,ye=ne+he*(Ds-ae)*p;A.fillRect(Math.min(ue,ye),Q-z*p,ae*p,z*2*p)}A.beginPath(),A.arc(ne,Q,J*p,0,7),A.fill(),A.strokeStyle="#e2dfd4",A.lineWidth=4.2,A.strokeRect(ne-Ds*p,Q-$r*p,Ds*2*p,$r*2*p),A.beginPath(),A.moveTo(ne,Q-$r*p),A.lineTo(ne,Q+$r*p),A.stroke(),A.beginPath(),A.arc(ne,Q,J*p,0,7),A.stroke();for(let he of[-1,1]){let ue=ne+he*Ds*p,ye=ne+he*(Ds-ae)*p;A.strokeRect(Math.min(ue,ye),Q-z*p,ae*p,z*2*p),A.beginPath(),A.arc(ye,Q,J*p,0,7),A.stroke();let ze=ne+he*Sn*p,He=fr*p;A.beginPath(),A.arc(ze,Q,He,he>0?Qt/2:-Qt/2,he>0?Qt*1.5:Qt/2),A.stroke();for(let Ue of[-1,1])A.beginPath(),A.moveTo(ze,Q+Ue*He),A.lineTo(ue,Q+Ue*He),A.stroke();A.beginPath(),A.arc(ze,Q,1.55*p,he>0?Qt/2:-Qt/2,he>0?Qt*1.5:Qt/2),A.stroke();for(let Ue=0;Ue<4;Ue++)for(let U of[-1,1]){let Dt=ue-he*(2.2+Ue*1.1)*p;A.beginPath(),A.moveTo(Dt,Q+U*z*p),A.lineTo(Dt,Q+U*(z+.22)*p),A.stroke()}}let pe=A.getImageData(0,0,V,de),be=pe.data;for(let he=0;he<de;he++)for(let ue=0;ue<V;ue++){let ye=(he*V+ue)*4,ze=o(ue/140,he/140)*.6+c(ue/34,he/34)*.4,He=l(ue/5,he/5),Ue=c(ue/11,he/11)*.5+l(ue/3,he/3)*.5,U=Math.max(0,Ue*.75+ze*.5-.72)*2.4,Dt=.84+ze*.26+(He-.5)*.09;for(let ct=0;ct<3;ct++){let Nt=[104,100,94][ct];be[ye+ct]=(be[ye+ct]*(1-Math.min(.75,U))+Nt*Math.min(.75,U))*Dt}}A.putImageData(pe,0,0),A.lineCap="round";for(let he=0;he<9;he++){let ue=Zt()*V,ye=Zt()*de,ze=Zt()*7;A.strokeStyle="rgba(28,26,24,.62)";for(let He=0;He<70;He++)A.lineWidth=ut(1,2.6),A.beginPath(),A.moveTo(ue,ye),ze+=ut(-.55,.55),ue+=Ml(ze)*13,ye+=ri(ze)*13,A.lineTo(ue,ye),A.stroke()}for(let he=0;he<5;he++){let ue=Zt()*V,ye=Zt()*de,ze=ut(50,130),He=A.createRadialGradient(ue,ye,0,ue,ye,ze);He.addColorStop(0,"rgba(25,24,24,.26)"),He.addColorStop(1,"rgba(25,24,24,0)"),A.fillStyle=He,A.fillRect(ue-ze,ye-ze,ze*2,ze*2)}}),m=new yn({map:y,normalMap:h,roughness:.88,normalScale:new ve(.75,.75)});m.onBeforeCompile=A=>{A.uniforms.det={value:u},A.fragmentShader=`uniform sampler2D det;
`+A.fragmentShader.replace("#include <normal_fragment_maps>",pt.normal_fragment_maps.replace(/vNormalMapUv/g,"(vNormalMapUv*vec2(30.,16.5))")).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 q=texture2D(det,vMapUv*vec2(26.,14.3)).rgb;diffuseColor.rgb*=.42+q*.98;}`)};let g=mt(r,new dn(f,d),m,[0,0,0],[-Qt/2,0,0],1,!1),x=Nn(1024,1024,(A,V,de)=>{A.fillStyle="#3c4a1f",A.fillRect(0,0,V,de);for(let ne=0;ne<26e3;ne++){let Q=Zt()*V,ae=Zt()*de,z=ut(8,20),J=ut(.55,1.25);A.strokeStyle=`rgb(${84*J|0},${102*J|0},${40*J|0})`,A.lineWidth=ut(1,2.2);for(let pe of[0,Q<24?V:Q>V-24?-V:0])A.beginPath(),A.moveTo(Q+pe,ae),A.quadraticCurveTo(Q+pe+ut(-4,4),ae-z*.6,Q+pe+ut(-8,8),ae-z),A.stroke()}},{rep:[70,70]}),M=Vt(Ye("#ffffff",.95,{map:x}),{scale:.25,bump:0,tone:.9,key:"gr"});mt(r,new dn(340,340),M,[0,-.035,0],[-Qt/2,0,0],1,!1);let v=Ye("#b5aa96",.95,{normalMap:h,map:u});for(let[A,V]of[[-18,2.8]]){let ne=mt(r,new dn(120,V),v,[0,-.02,A],[-Qt/2,0,0],1,!1).geometry.attributes.uv;for(let Q=0;Q<ne.count;Q++)ne.setXY(Q,ne.getX(Q)*60,ne.getY(Q)*1.4)}let T=Nn(256,256,(A,V,de)=>{for(let ne=0;ne<46;ne++){let Q=ut(.12,.88)*V,ae=ut(.4,.95)*de,z=ut(.6,1.25);A.fillStyle=`rgb(${96*z|0},${116*z|0},${46*z|0})`;let J=ut(-45,45);A.beginPath(),A.moveTo(Q-3.5,de),A.quadraticCurveTo(Q+J*.3,de-ae*.6,Q+J,de-ae),A.quadraticCurveTo(Q+J*.3+5,de-ae*.55,Q+4,de),A.fill()}}),w=Ye("#ffffff",.9,{map:T,alphaTest:.4,side:sn,alphaToCoverage:!0});{let A=new dn(.75,.34);A.translate(0,.15,0);let V=A.attributes.normal;for(let ae=0;ae<V.count;ae++)V.setXYZ(ae,0,1,0);let de=5200,ne=a.grass=new mi(A,w,de),Q=0;for(;Q<de;){let ae=Zt()<.35,z=ut(-31,31),J=ae?ut(11.4,15):-11.3-Zt()**1.6*18;!ae&&Math.abs(J+18)<1.45||(Math.abs(z)>20.8&&Zt()<.5?ds.position.set(z,-.03,ut(-11,11)):ds.position.set(z,-.03,J),ds.rotation.set(0,Zt()*7,0),ds.scale.setScalar(ut(.5,1.25)),ds.updateMatrix(),ne.setMatrixAt(Q++,ds.matrix))}ne.receiveShadow=!0,r.add(ne)}let _=nb(),b=new yn({map:_,vertexColors:!0,alphaTest:.38,alphaToCoverage:!0,side:sn,roughness:.8,envMapIntensity:.85});b.onBeforeCompile=A=>{A.uniforms.sn={value:rd},A.fragmentShader=`uniform vec3 sn;
`+A.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.1,1.,.35)*(.35+.5*pow(max(0.,dot(-normalize(vViewPosition),(viewMatrix*vec4(sn,0.)).xyz)),2.));
#include <opaque_fragment>`)};let C=Bh(128,256,(A,V)=>Math.abs(ri(A/128*Qt*9+c(A/6,V/20)*5))*1.2+l(A,V/3)*.5,2.2,[2,3]);C.wrapS=C.wrapT=ws;let R=Ye("#5d5046",.95,{normalMap:C}),L=[id(11,.82,2300),id(13.5,.7,2600),id(9,.95,1900)],F=[[],[],[]];for(let A=0;A<34;A++){let V=-58+A*3.6+ut(-1.4,1.4),de=-23-Zt()*22;F[A%3].push([V,de,ut(.85,1.25)])}for(let A=0;A<30;A++)F[A%3].push([-95+A*6.5+ut(-2,2),ut(-60,-46),ut(1.2,1.7)]);F[0].push([-26,-14,1],[25.5,-15,.95]),F[2].push([29,-1,1.05]),F[1].push([-30,-3,1]),L.forEach((A,V)=>{[[A.bark,R],[A.leaf,b]].forEach(([de,ne])=>{let Q=new mi(de,ne,F[V].length),ae=new Je;F[V].forEach((z,J)=>{let pe=new Ht;pe.position.set(z[0],0,z[1]),pe.rotation.y=z[0]*3.1+z[1],pe.scale.setScalar(z[2]),pe.updateMatrix(),Q.setMatrixAt(J,pe.matrix),ne===b&&Q.setColorAt(J,ae.setRGB(.92+.3*(J*37%10/10),.95+.12*(J*53%10/10),.75+.3*(J*17%10/10)))}),Q.receiveShadow=!0,Q.frustumCulled=!1,r.add(Q)})});{let A=L[2],V=new Tt;V.position.set(-24,0,15),V.scale.setScalar(1.15);for(let[de,ne]of[[A.bark,R],[A.leaf,b]]){let Q=new vt(de,new pi({colorWrite:!1,depthWrite:!1}));Q.castShadow=!0,Q.customDepthMaterial=ne===b?new Ra({depthPacking:ff,map:_,alphaTest:.38}):void 0,V.add(Q)}r.add(V)}for(let A=0;A<13;A++){let V=ut(11,19),de=ut(17,44),ne=["#8a5a45","#a08a72","#77665a","#9a9389","#6f4b3d"][A%5],Q=Math.round(V/2.6),ae=Math.round(de/3),z=Nn(Q*48,ae*48,(J,pe,be)=>{J.fillStyle=ne,J.fillRect(0,0,pe,be);for(let he=0;he<ae;he++)for(let ue=0;ue<Q;ue++){J.fillStyle="#c9beac",J.fillRect(ue*48+11,he*48+9,26,32);let ye=ut(40,95);J.fillStyle=Zt()<.16?"#d8c498":`rgb(${ye*.8|0},${ye*.95|0},${ye*1.1|0})`,J.fillRect(ue*48+14,he*48+11,20,27),J.fillStyle="rgba(20,20,20,.5)",J.fillRect(ue*48+14,he*48+24,20,2)}});mt(r,new Gt(V,de,12),Ye("#fff",.85,{map:z}),[-100+A*17+ut(-3,3),de/2,-82-Zt()*22],[0,ut(-.15,.15),0],1,!1)}let H=Ye("#9da3a6",.42,{metalness:.85}),D=Nn(128,128,(A,V,de)=>{A.lineWidth=7;for(let[ne,Q]of[["#6f7578",2],["#c9ced0",-1]]){A.strokeStyle=ne,A.lineWidth=ne==="#6f7578"?8:4,A.beginPath();for(let ae of[-1,0,1])A.moveTo(ae*V,Q),A.lineTo((ae+1)*V,de+Q),A.moveTo((ae+1)*V,Q),A.lineTo(ae*V,de+Q);A.stroke()}},{rep:[1,1]}),W=(A,V,de,ne,Q=4.4)=>{let ae=Math.hypot(de-A,ne-V),z=Math.atan2(-(ne-V),de-A),J=D.clone();J.repeat.set(ae/.19,Q/.19),J.needsUpdate=!0;let pe=mt(r,new dn(ae,Q),Ye("#ffffff",.45,{metalness:.5,map:J,transparent:!0,side:sn,depthWrite:!1}),[(A+de)/2,Q/2,(V+ne)/2],[0,z,0],1,!1);pe.renderOrder=1;let be=Math.round(ae/3.1);for(let he=0;he<=be;he++){let ue=A+(de-A)*he/be,ye=V+(ne-V)*he/be;Wi(r,[ue,0,ye],[ue,Q+.06,ye],.045,H),mt(r,new _n(.055,12,8),H,[ue,Q+.08,ye])}Wi(r,[A,Q,V],[de,Q,ne],.032,H),Wi(r,[A,.09,V],[de,.09,ne],.02,H)};W(-21.2,-11.4,21.2,-11.4),W(-21.2,-11.4,-21.2,8),W(21.2,-11.4,21.2,8);let ee=[],X=Ye("#c8441a",.42,{metalness:.35}),G=Nn(256,256,(A,V,de)=>{A.strokeStyle="#f4f1e8",A.lineWidth=20,A.beginPath();for(let ne of[-1,0,1])A.moveTo(ne*V,0),A.lineTo((ne+1)*V,de),A.moveTo((ne+1)*V,0),A.lineTo(ne*V,de);A.stroke(),A.fillStyle="#f4f1e8";for(let[ne,Q]of[[0,0],[V,0],[0,de],[V,de],[V/2,de/2]])A.beginPath(),A.arc(ne,Q,13,0,7),A.fill()},{rep:[10,3.5]});G.generateMipmaps=!1,G.minFilter=kn;let k=Nn(1024,604,(A,V,de)=>{A.fillStyle="#e9e8e3",A.fillRect(0,0,V,de),A.strokeStyle="#c23a22",A.lineWidth=20,A.strokeRect(12,12,V-24,de-24),A.lineWidth=15,A.strokeRect(V/2-172,de-342,344,250),A.globalAlpha=.1;for(let ne=0;ne<60;ne++)A.fillStyle=Zt()<.5?"#5a4a3a":"#fff",A.beginPath(),A.arc(ut(.15,.85)*V,ut(.2,.95)*de,ut(6,32),0,7),A.fill()});for(let A of[-1,1]){let V=new Tt;V.position.x=A*Sn,r.add(V);let de=A*(ll-Sn+.07),ne=Ye("#3d4346",.5,{metalness:.6}),Q=Ot+.57,ae=mt(V,new Gt(2.3,1.36,.07),[ne,ne,ne,ne,li("#ffffff",.22,{map:k,clearcoat:.6}),Ye("#b9bab6",.5)],[de,Q,0],[0,-A*Qt/2,0]);mt(V,new vn(Gi,.026,12,48),X,[0,Ot,0],[Qt/2,0,0]),mt(V,new Gt(.3,.035,.22),X,[A*(Gi+.1),Ot-.01,0]),Wi(V,[A*(Gi-.02),Ot,.1],[de-A*.03,Ot-.12,.2],.018,X),Wi(V,[A*(Gi-.02),Ot,-.1],[de-A*.03,Ot-.12,-.2],.018,X);let z=new At(Gi*.97,Gi*.6,.82,30,8,!0),J=z.attributes.position;for(let ue=0;ue<J.count;ue++){let ye=J.getY(ue),ze=1-.14*ri((ye+.41)/.82*Qt);J.setX(ue,J.getX(ue)*ze),J.setZ(ue,J.getZ(ue)*ze)}z.translate(0,-.41,0);let pe=mt(V,z,Ye("#ffffff",.9,{map:G,alphaTest:.3,side:sn}),[0,Ot,0]);ee[A>0?1:0]=pe;let be=A*3.15,he=new er([new I(be,0,0),new I(be,2.6,0),new I(be-A*.12,3.7,0),new I(be-A*.75,4.35,0),new I(de+A*.1,4.42,0)]);mt(V,new tr(he,50,.105,18),ne),Wi(V,[be-A*.75,4.35,0],[de+A*.06,Ot+.15,.45],.032,ne),Wi(V,[be-A*.75,4.35,0],[de+A*.06,Ot+.15,-.45],.032,ne),mt(V,new At(.24,.26,.06,24),ne,[be,.03,0]);for(let ue=0;ue<6;ue++)mt(V,new At(.02,.02,.04,6),H,[be+ri(ue*Qt/3)*.2,.075,Ml(ue*Qt/3)*.2])}let B=Vt(Ye("#8a6238",.72),{scale:18,bump:.8,tone:.5,key:"wd"}),Y=Ye("#1f2422",.5,{metalness:.6}),ge=(A,V,de)=>{let ne=new Tt;ne.position.set(A,0,V),ne.rotation.y=de,r.add(ne);for(let Q=0;Q<4;Q++)mt(ne,new Gt(2.2,.045,.11),B,[0,.58,-.2+Q*.135]);for(let Q=0;Q<3;Q++)mt(ne,new Gt(2.2,.11,.04),B,[0,.76+Q*.15,-.3-Q*.035],[-.2,0,0]);for(let Q of[-.9,.9])Wi(ne,[Q,0,.18],[Q,.56,.18],.03,Y),Wi(ne,[Q,0,-.28],[Q,1.14,-.37],.03,Y),Wi(ne,[Q,.55,.2],[Q,.55,-.28],.03,Y)};ge(-7.2,-10.6,0),ge(6.8,-10.6,0),ge(14.5,-10.6,0),ge(-14,-15.8,0),ge(12,-15.8,0);for(let A of[-18.5,-3.5,11.8,27])Wi(r,[A,0,-15.9],[A,5.4,-15.9],.065,Y),mt(r,new At(.13,.17,.7,14),Y,[A,.35,-15.9]),mt(r,new _n(.27,24,16),li("#f4efe0",.25,{transmission:0}),[A,5.7,-15.9]),mt(r,new At(.05,.3,.14,20),Y,[A,5.96,-15.9]);{let A=new Tt;A.position.set(9.6,0,-10.6),r.add(A),mt(A,new At(.32,.28,.95,28,1,!0),Ye("#2d4638",.55,{metalness:.4,side:2}),[0,.5,0]),mt(A,new vn(.32,.03,10,30),Y,[0,.98,0],[Qt/2,0,0])}let Se=ln([se(0,.19,0,.42,.19,.2,"#26343f"),lt([-.25,.33,0],[.25,.33,0],.03,.03,"#12181c",{k:.04})],{step:.03,min:[-.5,-.02,-.3],max:[.5,.44,.3]}),j=Vt(Ye("#fff",.8,{vertexColors:!0}),{scale:50,bump:.5,weave:300,key:"bag"});mt(r,Se,j,[-5.2,0,-10.5],[0,.3,0]),mt(r,Se,j,[4.7,0,-10.4],[0,-.4,0],.9);for(let[A,V]of[[-5.9,"#2f7fb5"],[5.4,"#c9502a"],[5.6,"#dfe4e6"]])mt(r,new At(.045,.045,.26,16),li(V,.2,{clearcoat:.5}),[A,.13,-10.3]),mt(r,new At(.022,.026,.06,12),Ye("#eee",.5),[A,.29,-10.3]);let xe=[];[-13.5,-12.4,-10.8,-3.4,-2.2,-.6,8.6,11.9,13].forEach((A,V)=>{let de=new Ga({skin:["#c98e6b","#6d4630","#e8bd9c","#8d5b3e","#dba583","#5a3a28"][V%6],fur:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][V%7],furLen:0,plain:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][V%7],short:["#2b2f36","#5f5a4a","#343d4c","#6a6258"][V%4],seed:V*1.7,tall:.93+V*37%10/70}),ne=ib(V),Q=new Tt;Q.position.set(0,0,0),de.b[2].add(Q),mt(Q,ne.f,de.parts[0].material.userData.vc||(de.parts[0].material.userData.vc=Object.assign(de.parts[0].material.clone(),{vertexColors:!0,onBeforeCompile:()=>{},customProgramCacheKey:()=>"fh"}))),mt(Q,ne.h,Ye("#ffffff",.75,{vertexColors:!0}));for(let ae of[-1,1])mt(Q,new _n(.0185,14,10),li("#f1ede6",.15),[ae*.043,.157,.103],[0,0,0],1,!1),mt(Q,new _n(.0095,12,8),li(V%3?"#2a1a10":"#3f5a6a",.1),[ae*.043,.157,.1135],[0,0,0],1,!1);de.root.position.set(A,0,-10.15-V*29%10/16),de.root.rotation.y=-A*.02+(V*13%7-3)*.08,de.kind=V%4,e.add(de.root),xe.push(de)});let Ie=A=>{a.grass.count=[1200,2800,5200][A],L.forEach(de=>de.leaf.setDrawRange(0,Math.round(de.leaf.index.count/6*[.58,.8,1][A])*6)),xe.forEach((de,ne)=>de.root.visible=A>0||ne%2===0);let V=[1024,2048,4096][A];s.shadow.mapSize.x!==V&&(s.shadow.mapSize.set(V,V),s.shadow.map?.dispose(),s.shadow.map=null)};return Ie(t),{nets:ee,fans:xe,sun:s,sky:i,detail:Ie,tick(A,V,de,ne){ee.forEach(Q=>{Q.k=Math.max(0,(Q.k||0)-V*1.9);let ae=Q.k;Q.scale.set(1-ae*.2*ri(ae*11),1+ae*.4*Math.abs(Ml(ae*9)),1-ae*.2*ri(ae*11)),Q.rotation.z=ae*.1*ri(ae*17)}),xe.forEach((Q,ae)=>{if(!Q.root.visible)return;let z=de>.25+ae*7%5*.1;Q.pose({cheer:z&&ae%3!==2,hold:!z&&Q.kind===1,look:0,sw:0},V,A+ae*2.1),Q.b[2].rotation.y=Rh.clamp(Math.atan2(ne-Q.root.position.x,6),-.9,.9)*.8,z&&ae%3===0?Q.root.position.y=Math.abs(ri(A*7+ae))*.12:Q.root.position.y=0})}}}function P0(n){let e=za(256,21),t=1024,i=512,s=(l,h)=>{let u=l/t*Qt*2,f=h/i*Qt,d=Ml(u)*ri(f),p=Ml(f),y=ri(u)*ri(f);return Math.min(Math.abs(d),Math.abs(p),Math.abs(Math.abs(d)-.66)*1.3)},r=(l,h)=>{let u=Math.max(.15,ri(h/i*Qt)),f=l*u/5.2,d=h/5.2,p=Math.floor(d)%2*.5,y=(f+p)%1-.5,m=d%1-.5;return Math.max(0,1-(y*y+m*m)*5)},a=ad(t,i,(l,h)=>{if(s(l,h)<.018)return[24,18,16];let f=.8+e(l/18,h/18)*.22+r(l,h)*.12;return[178*f,84*f,38*f]}),o=Bh(t,i,(l,h)=>{let u=s(l,h);return u<.026?-.9*(1-u/.026):r(l,h)*.42},1.4),c=new vt(new _n(n,40,28),new yn({map:a,normalMap:o,roughness:.62}));return c.castShadow=!0,c}var Vh,sd={};function I0(n){if(sd[n]){let d=sd[n];return d.open(0),d.rotation.set(0,0,0),d.position.set(0,0,0),d}let e=sd[n]=new Tt,t=za(64,31);Vh=Vh||ad(512,512,(d,p)=>{let y=ri(p*.16+t(d/60,p/14)*7)*.5+.5,m=t(d/2.5,p*1.3),g=.66+y*.18+m*.2;return[196*g,152*g,102*g]});let i=1.75,s=3.55,r=1.4,a=n==="street",o=a?Ye("#ffffff",.82,{map:Vh}):Vt(Ye(n==="arena"?"#1b1d20":"#4a0f1a",.55),{scale:110,bump:.8,tone:.15,key:"pl"}),c=a?Ye("#d3b48a",.85,{map:Vh}):n==="arena"?Ye("#c3c7ca",.3,{metalness:.9}):li("#c8962e",.25,{metalness:1}),l=Ye(a?"#6b4c2f":"#232323",.95),h=Ye("#8c9194",.4,{metalness:.9}),u=(d,p,y,m,g=[0,0,0])=>{let x=new Tt;if(x.position.set(...m),x.rotation.set(...g),d.add(x),a){let M=Math.round(y/.29);for(let v=0;v<M;v++)mt(x,new Gt(p-.012,y/M-.016,.05),o,[0,-y/2+(v+.5)*y/M,0],[0,0,0],[1,1,1+v*7%3*.12]);for(let v of[-1,1])mt(x,new Gt(.15,y,.045),c,[v*(p/2-.085),0,.045]);mt(x,new Gt(.14,Math.hypot(p-.3,y-.5),.04),c,[0,0,.043],[0,0,Math.atan2(p-.3,y-.5)]);for(let v of[-1,1])for(let T=0;T<5;T++)mt(x,new _n(.013,8,6),h,[v*(p/2-.085),-y/2+.2+T*(y-.4)/4,.07],[0,0,0],1,!1)}else{mt(x,new Gt(p,y,.05),o);for(let M of[-1,1]){mt(x,new Gt(.05,y,.07),c,[M*(p/2-.02),0,0]),mt(x,new Gt(p,.05,.07),c,[0,M*(y/2-.02),0]);for(let v of[-1,1])mt(x,new _n(.06,18,12),c,[M*(p/2-.02),v*(y/2-.02),.015])}mt(x,new Gt(Math.min(.24,p*.3),.17,.03),c,[0,-.15,.035]),mt(x,new vn(.045,.01,8,20),h,[0,-.15,.06])}return x};u(e,i,s,[0,s/2,-r/2],[0,Qt,0]),u(e,r,s,[-i/2,s/2,0],[0,-Qt/2,0]),u(e,r,s,[i/2,s/2,0],[0,Qt/2,0]),mt(e,new Gt(i+.08,.1,r+.08),a?o:c,[0,s+.03,0]),mt(e,new Gt(i+.08,.12,r+.08),a?o:c,[0,.06,0]),mt(e,new Gt(i-.1,s-.1,.02),l,[0,s/2,-r/2+.06]),e.doors=[-1,1].map(d=>{let p=new Tt;return p.position.set(d*i/2,s/2,r/2),e.add(p),u(p,i/2,s-.06,[-d*i/4,0,0]),p});let f=Nn(512,256,(d,p,y)=>{d.clearRect(0,0,p,y),d.fillStyle=a?"rgba(30,24,20,.85)":"rgba(240,238,230,.92)",d.textAlign="center",d.font='800 92px "Barlow Condensed","Arial Narrow",Arial',d.fillText("MASCOT",p/2,100),d.font='700 46px "Barlow Condensed","Arial Narrow",Arial',d.fillText("THIS WAY UP",p/2,160),d.fillRect(p/2-90,186,60,8),d.fillRect(p/2+30,186,60,8)});return mt(e.doors[0],new dn(.62,.31),Ye("#fff",.9,{map:f,transparent:!0,depthWrite:!1}),[i/4,.62,a?.075:.03],[0,0,0],1,!1),e.open=d=>{e.doors[0].rotation.y=-d*2.05,e.doors[1].rotation.y=d*2.05},e}var sb=`precision highp float;varying vec2 uv0;uniform sampler2D tc;uniform highp sampler2D td;uniform vec2 px;uniform float nr,fr,foc,amt,ex,asp,tf,tm;
float lz(vec2 u){float z=texture2D(td,u).r*2.-1.;return 2.*nr*fr/(fr+nr-z*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float coc(float z){return clamp((z-foc-3.2)/(z*.55),0.,1.)*amt;}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){float z=lz(uv0),c=coc(z),r0=ign(gl_FragCoord.xy)*6.2832;vec3 col=min(texture2D(tc,uv0).rgb,vec3(12.));float W=1.;
 if(c>.4)for(int i=0;i<26;i++){float f=sqrt((float(i)+.5)/26.),a=float(i)*2.39996+r0*.15;vec2 o=vec2(cos(a),sin(a))*f*c;vec2 u=uv0+o*px;float zz=lz(u),w=step(f*c*.8,coc(zz)+.01)*step(z*.75,zz+.6);vec3 s=min(texture2D(tc,u).rgb,vec3(9.));w*=1.+dot(s,vec3(.33))*.25;col+=s*w;W+=w;}
 col/=W;
 if(c<2.&&z<60.){float o=0.,rad=.42/(z*tf);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996+r0;vec2 u=uv0+vec2(cos(a)/asp,sin(a))*f*rad;float d=z-lz(u);o+=smoothstep(.015,.12,d)*(1.-smoothstep(.45,1.1,d));}col*=1.-o/12.*.72;}
 col*=ex;col=aces(col);col=pow(col,vec3(.4545));col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.06);vec2 q=uv0-.5;col*=1.-dot(q,q)*.42;col+=(ign(gl_FragCoord.xy+tm)-.5)*.022;gl_FragColor=vec4(col,1.);}`,Wh=class{constructor(e,t,i=1,s=!0){this.scale=i,this.auto=s,this.fps=0,this.gl=new Na({canvas:e,antialias:!0,powerPreference:"high-performance"});let r=this.gl;r.shadowMap.enabled=!0,r.shadowMap.type=Nr,r.toneMapping=Or,r.toneMappingExposure=1.05,this.q=t,this.u={tc:{value:null},td:{value:null},px:{value:new ve},nr:{value:.5},fr:{value:400},foc:{value:10},amt:{value:8},ex:{value:1.65},asp:{value:1},tf:{value:1},tm:{value:0}},this.qs=new Ci,this.qs.add(new vt(new dn(2,2),new qn({uniforms:this.u,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:sb,depthTest:!1,depthWrite:!1,toneMapped:!1}))),this.qc=new Lr(-1,1,1,-1,0,1),this.slow=0,this.n=0}ratio(e=this.scale){let t=Math.min(devicePixelRatio||1,2)*e,i=this.gl.getContext(),s=Math.min(8192,i.getParameter(i.MAX_RENDERBUFFER_SIZE));return Math.min(t,Math.sqrt(332e5/(this.w*this.h)),s/this.w,s/this.h)}pixels(e){let t=this.ratio(e);return[Math.round(this.w*t),Math.round(this.h*t),t<Math.min(devicePixelRatio||1,2)*e-.001]}size(e,t){this.w=e,this.h=t;let i=this.ratio();this.gl.setPixelRatio(i),this.gl.setSize(e,t,!1);let s=e*i|0,r=t*i|0,a=s*r;this.rt?.depthTexture?.dispose(),this.rt?.dispose(),this.rt=null,this.q>0&&(this.rt=new ei(s,r,{type:yi,samples:a>9e6?0:a>5e6||this.q===1?2:4,depthTexture:new zi(s,r,_i)}),this.u.tc.value=this.rt.texture,this.u.td.value=this.rt.depthTexture,this.u.px.value.set(1/s,1/r),this.blur=r/900)}render(e,t,i,s=8){if(!this.skip)if(this.rt){let r=this.u;r.foc.value=i,r.amt.value=s*this.blur,r.nr.value=t.near,r.fr.value=t.far,r.asp.value=this.w/this.h,r.tf.value=Math.tan(t.fov*Math.PI/360)*2,r.tm.value=(r.tm.value+5.3)%61,this.gl.setRenderTarget(this.rt),this.gl.render(e,t),this.gl.setRenderTarget(null),this.gl.render(this.qs,this.qc)}else this.gl.render(e,t)}pace(e){if(e>.2||(this.n++,this.slow+=e,this.n<50))return!1;let t=this.slow/this.n;return this.n=this.slow=0,this.fps=1/t,this.auto&&t>.03&&(this.q>0||this.scale>.7)?(this.q>0?this.q--:this.scale=Math.max(.5,this.scale-.2),this.q===0&&(this.scale=Math.min(this.scale,.8)),this.size(this.w,this.h),!0):!1}};var bl=420,Et=Math.random,Xh=class{constructor(e,t){let i=this.g=new kt;this.p=new Float32Array(bl*3),this.a=new Float32Array(bl*4),this.s=new Float32Array(bl*2),i.setAttribute("position",new Yt(this.p,3)),i.setAttribute("tint",new Yt(this.a,4)),i.setAttribute("sz",new Yt(this.s,2)),this.m=new qn({transparent:!0,depthWrite:!1,blending:t?$o:rr,uniforms:{h:{value:800}},vertexShader:"attribute vec4 tint;attribute vec2 sz;uniform float h;varying vec4 c;varying float r;void main(){c=tint;r=sz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz.x*h*projectionMatrix[1][1]*.5/-m.z,900.);}",fragmentShader:`varying vec4 c;varying float r;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 q=gl_PointCoord*2.-1.;float a=cos(r),b=sin(r);vec2 u=mat2(a,b,-b,a)*q;float k=n(u*2.+r*9.)*.55+n(u*4.6+r*3.)*.3+n(u*10.)*.15;float d=length(q);float o=smoothstep(1.,.1,d+(k-.5)*.9)*c.a;if(o<.004)discard;vec3 col=c.rgb*(${t?"1.":".62+.55*k-.28*q.y"});gl_FragColor=vec4(col,o);${t?"":`
#include <tonemapping_fragment>
#include <colorspace_fragment>`}}`});let s=this.o=new Mo(i,this.m);s.frustumCulled=!1,s.renderOrder=4,e.add(s),this.l=Array.from({length:bl},()=>({t:0,d:1})),this.i=0}emit(e,t,i,s){let r=this.l[this.i];this.i=(this.i+1)%bl;let a=s.v||0,o=Et()*6.28,c=Et()*2-1,l=Math.sqrt(1-c*c);Object.assign(r,{x:e,y:t,z:i,vx:Math.cos(o)*l*a*Et()+(s.vx||0),vy:c*a*Et()+(s.vy||0),vz:Math.sin(o)*l*a*Et()+(s.vz||0),t:s.life*(.7+Et()*.6),g:s.g||0,drag:s.drag??1.5,s0:s.s0*(.7+Et()*.6),s1:s.s1*(.7+Et()*.6),c:s.c,al:s.al??.5,r:Et()*6,rv:(Et()-.5)*1.2}),r.d=r.t}tick(e,t){this.m.uniforms.h.value=t,this.l.forEach((i,s)=>{let r=0;if(i.t>0){i.t-=e;let a=Math.exp(-i.drag*e);i.vx*=a,i.vz*=a,i.vy=i.vy*a-i.g*e,i.x+=i.vx*e,i.y=Math.max(.03,i.y+i.vy*e),i.z+=i.vz*e,i.r+=i.rv*e;let o=1-Math.max(0,i.t)/i.d;r=i.al*Math.min(1,o*9)*(1-o)**1.2,this.p[s*3]=i.x,this.p[s*3+1]=i.y,this.p[s*3+2]=i.z,this.s[s*2]=(i.s0+(i.s1-i.s0)*Math.sqrt(o))*2,this.s[s*2+1]=i.r;let c=i.c;this.a[s*4]=c[0],this.a[s*4+1]=c[1],this.a[s*4+2]=c[2]}else this.s[s*2]=0;this.a[s*4+3]=r});for(let i in this.g.attributes)this.g.attributes[i].needsUpdate=!0}},od=110,Va=new Ht,ld=class{constructor(e){let t=new dn(.15,.1,4,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r)/.075;i.setY(r,i.getY(r)*(1-a*a*.92)),i.setZ(r,Math.abs(i.getY(r))*.5+a*a*.02)}t.computeVertexNormals(),this.m=new mi(t,new yn({roughness:.75,side:sn}),od),this.m.frustumCulled=!1,this.m.castShadow=!0,e.add(this.m);let s=new Je;this.l=Array.from({length:od},(r,a)=>(this.m.setColorAt(a,s.set(["#b5501c","#c98a24","#8f2f16","#a8741f","#6d4a1a"][a%5])),{t:0})),this.i=0}emit(e,t,i,s,r=0){let a=this.l[this.i];this.i=(this.i+1)%od;let o=Et()*6.28;Object.assign(a,{x:e+Math.cos(o)*.5,y:t+Et()*2,z:i+Math.sin(o)*.5,vx:s*.35-Math.sin(o)*2.4,vy:1+Et()*1.6,vz:r*.35+Math.cos(o)*2.4,t:1.3+Et()*.8,a:o,w:4+Et()*8})}tick(e){this.l.forEach((t,i)=>{t.t>0?(t.t-=e,t.vx*=1-1.6*e,t.vz*=1-1.6*e,t.vy-=3.2*e,t.vy=Math.max(t.vy,-1.5),t.x+=t.vx*e,t.y=Math.max(.02,t.y+t.vy*e),t.z+=t.vz*e,t.y>.03&&(t.a+=t.w*e),Va.position.set(t.x,t.y,t.z),Va.rotation.set(t.y>.03?t.a:-1.57,t.a*.7,t.a*.4),Va.scale.setScalar(Math.min(1,t.t*3))):Va.scale.setScalar(0),Va.updateMatrix(),this.m.setMatrixAt(i,Va.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},qh=class{constructor(e){this.n=new Xh(e,!1),this.f=new Xh(e,!0),this.lv=new ld(e)}tick(e,t){this.n.tick(e,t),this.f.tick(e,t),this.lv.tick(e)}leaves(e,t,i,s,r,a){for(let o=0;o<s;o++)Et()<.6&&this.lv.emit(e,t,i,r,a)}dust(e,t,i,s=10,r=1.6){for(let a=0;a<s;a++)this.n.emit(e+(Et()-.5)*.4,t+.08,i+(Et()-.5)*.4,{c:[.62,.57,.5],al:.3,v:r,vy:.35,life:.9,s0:.12,s1:.55})}ring(e,t,i=[.62,.57,.5]){for(let s=0;s<46;s++){let r=s/46*6.28;this.n.emit(e+Math.cos(r)*.6,.12,t+Math.sin(r)*.5,{c:i,al:.42,vx:Math.cos(r)*8.5,vz:Math.sin(r)*4.5,vy:.9,life:1,drag:2.6,s0:.25,s1:1.1})}}puff(e,t,i,s=[.8,.79,.84],r=20){for(let a=0;a<r;a++)this.n.emit(e+(Et()-.5)*.5,t+Et()*2.3,i+(Et()-.5)*.4,{c:s,al:.62,v:1.6,vy:.4,life:1,s0:.35,s1:1.1})}ink(e,t){this.n.emit(e+(Et()-.5)*3.4,.2+Et()*1.2,t+(Et()-.5)*2.6,{c:[.045,.04,.06],al:.8,v:.5,vy:.45,life:1.5,s0:.5,s1:1.5,drag:.6})}fire(e,t,i){for(let s=0;s<2;s++)this.f.emit(e+(Et()-.5)*.14,t+(Et()-.5)*.14,i+(Et()-.5)*.14,{c:Et()<.5?[3.6,1.1,.16]:[3,.45,.05],al:.55,v:.5,vy:1.5,life:.4,s0:.22,s1:.04});Et()<.3&&this.n.emit(e,t+.2,i,{c:[.1,.09,.09],al:.22,v:.3,vy:1.2,life:.8,s0:.15,s1:.5})}spark(e,t,i,s,r=12,a=4){for(let o=0;o<r;o++)this.f.emit(e,t,i,{c:s,al:.8,v:a,vy:1,g:5,life:.5,s0:.05,s1:.015,drag:.8})}frost(e,t,i,s=26){for(let r=0;r<s;r++)this.n.emit(e+(Et()-.5)*.8,t+Et()*2.6,i+(Et()-.5)*.6,{c:[.82,.92,1],al:.5,v:1.4,life:1.1,s0:.2,s1:.8,g:.3})}swirl(e,t,i,s){for(let r=0;r<3;r++){let a=Et()*6.28,o=1+Et()*1.7;this.f.emit(e+Math.cos(a)*o,t+Math.sin(a)*o*.32+(Et()-.5)*.2,i+Math.sin(a)*o*.8,{c:Et()<.5?[1.9,.85,.3]:[.7,.8,1.9],al:.55,vx:-Math.sin(a)*4-Math.cos(a)*2.4,vz:Math.cos(a)*3.4-Math.sin(a)*2,vy:Math.cos(a)*1.3,life:.5,s0:.15,s1:.04,drag:.2})}}};var re=n=>document.getElementById(n),pn=Math.random,hi=Math.PI,an=Math.sin,mn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ct=(n,e,t)=>n+(e-n)*t,Rl=n=>n[pn()*n.length|0],Ya=matchMedia("(prefers-reduced-motion:reduce)").matches,wl=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),tu=matchMedia("(pointer:coarse)").matches,El={q:tu?1:2,scale:tu?.7:1,auto:!0,vol:1,shake:!0,fps:!1,cam:0,dcam:!0},tt={...El},Un,$h,Bs,Za=!1,au=()=>{try{Un||(Un=new(window.AudioContext||window.webkitAudioContext),Bs=Un.createGain(),Bs.connect(Un.destination),Bs.gain.value=tt.vol),Un.state==="suspended"&&Un.resume()}catch{}};addEventListener("pointerdown",au);addEventListener("keydown",au);function Fs(n,e,t,i,s=n,r=0){if(!Un||Za)return;let a=Un.currentTime+r,o=Un.createOscillator(),c=Un.createGain();o.type=t,o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+e),c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(c).connect(Bs),o.start(a),o.stop(a+e)}function Hn(n,e,t,i=1,s=0){if(!Un||Za)return;if(!$h){$h=Un.createBuffer(1,Un.sampleRate*2,Un.sampleRate);let l=$h.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=pn()*2-1}let r=Un.currentTime,a=Un.createBufferSource(),o=Un.createBiquadFilter(),c=Un.createGain();a.buffer=$h,o.type="bandpass",o.frequency.value=e,o.Q.value=i,c.gain.setValueAtTime(s?1e-4:t,r),s&&c.gain.exponentialRampToValueAtTime(t,r+s),c.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(c).connect(Bs),a.start(r,pn()),a.stop(r+n)}var yt={bounce:n=>{let e=mn(n*.03,.03,.22);Fs(118,.11,"sine",e*1.5,62),Hn(.05,900,e*.5)},rim:()=>{Fs(412,.34,"triangle",.07,402),Fs(1130,.2,"sine",.03,1110),Hn(.06,2400,.08)},swish:()=>Hn(.34,3600,.2,.8),cheer:()=>{Hn(1.9,1100,.16,.6,.18),Hn(1.6,2300,.06,.8,.25)},shoe:()=>Hn(.09,2900,.035,5),thud:()=>{Fs(74,.22,"sine",.28,42),Hn(.12,320,.2)},steal:()=>Hn(.09,1400,.16),block:()=>{Fs(95,.14,"sine",.25,55),Hn(.07,1500,.2)},power:()=>{Hn(.5,700,.14,1,.06),Fs(90,.4,"sine",.14,210)},buzz:()=>Fs(212,1,"sawtooth",.07,210),whistle:()=>{Fs(2350,.28,"sine",.05,2300),Hn(.28,2350,.05,12)},tick:()=>Hn(.025,2600,.12,4),click:()=>Hn(.03,1800,.07,3),crate:()=>{Fs(88,.2,"sine",.3,50),Hn(.22,620,.25)},win:n=>{Hn(2.4,1200,.12+n*.03,.6,.2)}},dd={street:{n:"Wood",price:100,o:[62,28,9,1]},arena:{n:"Road case",price:250,o:[22,46,25,7]},royal:{n:"Gold case",price:600,o:[0,0,65,35]}},q={coins:100,free:3,own:{},team:[],size:1,foe:"rookie",len:2,muted:!1,w:0,l:0,crate:"street",name:"",osize:1,opt:null,an:["base","one","two"],load:null,fp:2,pack:"basic"},pd=n=>{n&&n.own&&(q={...q,...n},q.own=Object.fromEntries(Object.entries(q.own).filter(([t])=>oi[t])),q.team=q.team.filter(t=>q.own[t])),q.an=["base","one","two",...q.an||[]].filter((t,i,s)=>(Rn[t]||Dn[t])&&s.indexOf(t)===i);let e=ol(q.load);q.load={js:q.an.includes(e.js)?e.js:"base",open:q.an.includes(e.open)?e.open:"one",traf:q.an.includes(e.traf)?e.traf:"two"}};pd({});var Di=()=>{try{localStorage.setItem("mascotball-v2",JSON.stringify(q))}catch{}},Bt,qa,hn,Qr,Wt,Jt,ks,ms,un=1,Zn=1,dt="boot",qi="regal",Ze=null,yd=[],Yi=!1,Hs=0,vr=0,Sl=0,Zh=0,Jh=0,Kh=0,Os=0,$0=18,cn=null,qe=null,ci=null,zs=[],Xe=null;var Li=Sn-5.2,L0=new I,rb=new I(0,1,0),nu={},Xt=new I,D0=new I(Li,1.6,0),Wa=[0,0],Gs=[{},{}],ab="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Y0=()=>[6,11,17][Bt.q];function iu(n){for(;n.children.length;)n.remove(n.children[0])}var Il=(n,e="")=>`<img data-f="${n}" ${nu[n]?`src="${nu[n]}"`:""} alt="" ${e}>`;function N0(n,e){nu[n]=e,document.querySelectorAll(`img[data-f="${n}"]`).forEach(t=>t.src=e)}async function ob(){let n=document.createElement("canvas"),e=new Na({canvas:n,antialias:!0,preserveDrawingBuffer:!0});e.setSize(224,224,!1),e.toneMapping=Or,e.toneMappingExposure=.95;let t=new Ci,i=new lr(e);t.environment=i.fromScene(new Dh,.04).texture,t.environmentIntensity=.6,t.background=new Je("#8b9886");let s=new Dr("#ffe0b4",3);s.position.set(-4,5,6),t.add(s);let r=new On(17,1,.1,30);r.position.set(.9,2.75,5.6),r.lookAt(0,2.46,0);let a=[...q.team,...Object.keys(q.own),...is.map(l=>l.id)].filter((l,h,u)=>u.indexOf(l)===h);for(;a.length;){await new Promise(d=>setTimeout(d,Ze?500:30));let l=Ze&&a.find(d=>Ze.pl.some(p=>p.m.id===d));if(Ze&&!l)continue;let h=l||a[0];a.splice(a.indexOf(h),1);let u=yl(h,{shells:14});u.root.rotation.y=.12;for(let d=0;d<40;d++)u.pose({},.05,d*.05);t.add(u.root);let f=os.uDen.value;os.uDen.value=88,e.render(t,r),os.uDen.value=f,N0(h,n.toDataURL("image/jpeg",.88)),t.remove(u.root)}let o=yl(q.team[0]||"slick",{shells:8}),c=Jt.clone();t.add(o.root,c),r.fov=24,r.position.set(0,2.1,8.4),r.lookAt(0,1.68,0),r.updateProjectionMatrix();for(let l of[...hr,...rs]){for(await new Promise(d=>setTimeout(d,Ze?600:25));Ze&&!Yi;)await new Promise(d=>setTimeout(d,500));let h=!!Rn[l.id],u=h?Fh(l.id,l.turn?.6:.78):Uh(l.id,lb[l.id]||.6);o.root.rotation.y=1.05+u.spin,o.v={lean:0,hip:1.265,fall:0,yaw:0,roll:0,crouch:0};for(let d=0;d<50;d++)o.pose({air:1,ball:u.ball,hand:u.hand,[h?"shot":"dunk"]:u},.05,1);o.root.updateMatrixWorld(!0),Md(o,u.ball,c.position);let f=os.uDen.value;os.uDen.value=60,e.render(t,r),os.uDen.value=f,N0("a:"+l.id,n.toDataURL("image/jpeg",.88))}e.dispose(),e.forceContextLoss()}var lb={one:.72,toma:.66,two:.74,reverse:.9,clutch:.55,hammer:.62,statue:.6,wind:.56,t360:.5,cradle:.55,behind:.5,east:.5,scorp:.78,wind360:.6,east360:.5,honey:.8,flip:.42};function Md(n,e,t){let i=n.in.scale;return n.in.localToWorld(t.set(e[2]/i.x,e[1]/i.y,e[0]/i.z))}var cb=["#2f6ae0","#d8323e"],hb=new Mn({color:"#bfe3f2",transparent:!0,opacity:.46,roughness:.08,envMapIntensity:1.8,clearcoat:1}),jh,Z0;function ub(n){let e=new Tt;e.position.set(0,.25,0),n.b[1].add(e);let t=Ye("#e9dfbd",.5),i=new Qs(.018,.52,8);for(let s=0;s<46;s++){let r=1-2*(s+.5)/46,a=s*2.4,o=Math.sqrt(1-r*r),c=new I(Math.cos(a)*o,r,an(a)*o),l=new vt(i,t);l.position.set(c.x*.5,c.y*.62,c.z*.42),l.quaternion.setFromUnitVectors(new I(0,1,0),c),l.castShadow=!0,e.add(l)}return e}function bd(n,e){iu(ks),iu(ms),zs=[],ci=null,ms.add(Jt),Jt.visible=!0,yd=n.pl.map(t=>{let i=yl(t.m.id,{team:t.team,shells:Math.round(Y0()*(n.pl.length>3?.65:.85))});ms.add(i.root);let s=new vt(new Bo(.5,.56,40),new pi({color:cb[t.team],transparent:!0,opacity:.85,depthWrite:!1}));return s.rotation.x=-hi/2,ms.add(s),{r:i,ring:s,a:Math.atan2(t.dx,t.dz),fol:0,ch:0}}),re("names").innerHTML=e?n.pl.map((t,i)=>`<span class="nm" id="n${i}">${wl(t.name||t.m.name)}</span>`).join(""):"",n.vent={},n.bl=1,Jh=Kh=0,Os=0,Hs=0}function fb(n){let e=re("call");e.textContent=n,e.classList.remove("on1"),e.offsetWidth,e.classList.add("on1")}function db(n){for(let[e,t,i,s]of n.ev)if(e==="call")fb(t);else if(e==="bounce")yt.bounce(t);else if(e==="shot")Hn(.06,1900,.06);else if(e==="jump")yt.shoe();else if(e==="score"){let r=Ii(t);Qr.nets[t?0:1].k=1,Hs=1,yt.swish(),yt.cheer(),(i==="dunk"||i==="mega"||i==="poster")&&(yt.rim(),yt.thud(),vr=i==="dunk"?.35:.6),i==="fire"&&Wt.spark(r,Ot,0,[4,1.4,.2],40,7)}else e==="fb"?pb(n,t,i,s):e==="move"?yt.shoe():e==="power"?(yt.power(),Wt.dust(t,0,i,12,2)):e==="quake"?(yt.thud(),vr=.6,Wt.ring(t,i),Wt.dust(t,0,i,24,4)):e==="ring"?(yt.power(),vr=.3,Wt.ring(t,i)):e==="puff"?Wt.puff(t,i,s):e==="frost"?Wt.frost(t,i,s):e==="hit"?(yt.thud(),vr=.2,Wt.dust(t,i+.8,s,10,2)):yt[e]&&yt[e]();n.ev=[]}function J0(n,e){return Xe?e===Xe.you:n.ctl[n.pl[e].team]===n.pl[e].i}function pb(n,e,t,i){if(!J0(n,e))return;let s=n.pl[e],r=re("fb");Xt.set(s.x,s.y+3.6,s.z).project(hn),r.textContent=t,r.className="",r.offsetWidth,r.className=i?"on2 good":"on2",r.style.left=mn((Xt.x+1)/2*un,70,un-70)+"px",r.style.top=(1-Xt.y)/2*Zn+"px"}function mb(n,e){if(e.dunk){let i=Uh(e.dunk.id,mn(e.dunk.t/e.dunk.d,0,1));return{ball:i.ball,dunk:i,spin:i.spin,hand:i.hand}}if(e.ch){let i=Yr(e)/fl[hl(e)].c,s=Fh(e.load.js,i);return{ball:s.ball,shot:s,spin:s.spin,hand:1,su:i}}let t={ball:Gf(e),spin:0,hand:(e.handS??-1)<0?1:0};if(e.mv){let i=mn(e.mv.t/e.mv.d,0,1);t.mv={k:e.mv.k,u:i,s:e.handS??-1},e.mv.k==="spin"&&(t.spin=-(e.handS??-1)*hi*2*i*i*(3-2*i))}return t}function gb(n,e,t){let i=n.b,s=i.own;if(n.pl.forEach((h,u)=>{let f=yd[u],d=f.r,p=s===h,y=h.fx.ice>0,m=p?mb(n,h):null;h.dunk&&(f.dk=h.dunk.id);let g=Math.atan2(h.dx,h.dz),x=g-f.a;x=Math.atan2(an(x),Math.cos(x)),f.a+=x*(h.dunk?1:1-Math.exp(-16*e));let M=f.dk&&Dn[f.dk],v=h.hold>.02&&M?M.both?2:1:0;d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=f.a+(m?m.spin:v?(M.spin||0)%(hi*2):0),f.ch&&!h.ch&&!p&&!h.stun&&(f.fol=.55),f.ch=h.ch,f.fol=Math.max(0,f.fol-e);let T=Math.hypot(h.vx,h.vz),w=s&&s.team!==h.team&&Math.hypot(s.x-h.x,s.z-h.z)<3.4&&h.gnd;d.pose({fwd:h.vx*h.dx+h.vz*h.dz,lat:h.vx*h.dz-h.vz*h.dx,vy:h.vy,air:!h.gnd&&!v,ball:m&&m.ball,hand:m?m.hand:1,shot:m&&m.shot,su:m&&m.su,dunk:m&&m.dunk,mv:m&&m.mv,hang:v,stun:y?0:h.stun,stun0:h.stun0,back:h.vx*h.dx+h.vz*h.dz<=0,sw:f.fol||h.sw,follow:f.fol>0,guard:w,cheer:n.ph==="dead"&&n.win===h.team&&h.gnd,slide:h.fx.slide>0,ram:h.fx.ram>0,flap:h.fx.flutter>0&&!h.gnd&&!p,ice:y,hook:h.fx.hook>0?h.fx.hook:0,wide:h.fx.magnet>0||h.fx.spikes>0&&!p,look:i.y>3&&!p?-.25:0},e,t),h.gnd&&T>3.5&&Math.floor(d.ph/hi)!==f.st&&(f.st=Math.floor(d.ph/hi),pn()<.3&&yt.shoe()),f.air&&h.gnd&&Wt.dust(h.x,0,h.z,4,.9),f.air=!h.gnd;let _=J0(n,u);if(f.ring.position.set(h.x,.018,h.z),f.ring.scale.setScalar(_?1.35:.95),f.ring.material.opacity=(_?1:.45)*mn(1-h.y*.4,.25,1),y&&!f.ice&&(f.ice=new vt(jh,hb),f.ice.position.y=1.45,d.root.add(f.ice)),!y&&f.ice&&(d.root.remove(f.ice),f.ice=null,Wt.frost(h.x,h.y,h.z,18),Hn(.2,4200,.2)),h.fx.spikes>0&&!f.sp&&(f.sp=ub(d)),f.sp&&(h.fx.spikes>0?f.sp.scale.setScalar(Math.min(1,(4-h.fx.spikes)*7+.05)):(f.sp.removeFromParent(),f.sp=null)),h.fx.magnet>0&&pn()<.6){let C=pn();Wt.f.emit(Ct(i.x,h.x,C),Ct(i.y,h.y+1.6,C),Ct(i.z,h.z,C),{c:[.5,1.3,2.4],al:.5,v:.6,life:.3,s0:.06,s1:.02})}if((h.fx.slide>0||h.fx.ram>0||h.mv)&&Wt.dust(h.x,h.y,h.z,h.mv?pn()<.3?1:0:1,.8),h.fx.leaf>0&&Wt.leaves(h.x,h.y+.2,h.z,T>2?2:1,h.vx,h.vz),d.wings&&d.wings.forEach((C,R)=>C.rotation.y=(R?-1:1)*(.5+an(t*(h.gnd?2:16))*(h.gnd?.06:.45))),h.m.id==="ribbit")if(h.fx.tongue>0){f.tg||(f.tg=new vt(new At(.045,.03,1,12),Z0),f.tg.castShadow=!0,ms.add(f.tg));let C=new I(h.x+h.dx*.35,h.y+2.4,h.z+h.dz*.35),R=new I(h.tx,h.ty,h.tz).sub(C).multiplyScalar(an(h.fx.tongue/.36*hi)),L=R.length()||.01;f.tg.position.copy(C).addScaledVector(R,.5),f.tg.scale.set(1,L,1),f.tg.quaternion.setFromUnitVectors(rb,R.normalize()),f.tg.visible=!0}else f.tg&&(f.tg.visible=!1);if(p){n.lo!==h&&(n.bl=n.lo===void 0?1:.12,n.lo=h),n.bl=Math.min(1,n.bl+e*8),d.root.updateMatrixWorld(!0),Md(d,m.ball,L0),Jt.position.lerp(L0,n.bl);let C=T>.6?9:5;h.gnd&&!h.ch&&Jt.rotateOnWorldAxis(Xt.set(h.dz,0,-h.dx),C*e)}let b=re("n"+u);b&&(Xt.set(h.x,h.y+3.3,h.z).project(hn),b.style.transform=`translate(${(Xt.x+1)/2*un}px,${(1-Xt.y)/2*Zn}px) translate(-50%,-100%)`)}),!s){n.lo=null,Jt.position.lerp(Xt.set(i.x,i.y,i.z),1-Math.exp(-60*e));let h=Math.hypot(i.vx,i.vz);h>.1&&Jt.rotateOnWorldAxis(Xt.set(i.vz/h,0,-i.vx/h),(i.y>.5?-9:h/ni)*e)}let r=Jt.position;(i.fire||s&&s.fx.fire>0)&&Wt.fire(r.x,r.y,r.z),i.snow&&(Wt.frost(r.x,r.y-1.1,r.z,1),Wt.n.emit(r.x,r.y,r.z,{c:[.95,.98,1],al:.85,v:.5,life:.8,s0:.12,s1:.2,g:1.5}));let a={};n.ent.forEach(h=>{a[h.id]=1;let u=n.vent[h.id];if(!u){if(u=n.vent[h.id]=new Tt,u.position.set(h.x,0,h.z),ms.add(u),h.k==="wall"){let f=new vt(td(),n.shM||(n.shM=Vt(Ye("#fff",.4,{vertexColors:!0}),{scale:50,bump:.5,key:"sw"})));f.scale.set(6,3.9,2.4),f.position.y=1.2,f.rotation.y=Math.atan2(-h.nx,-h.nz),f.castShadow=f.receiveShadow=!0,u.add(f),yt.thud(),Wt.dust(h.x,0,h.z,20,3)}if(h.k==="hole"){let f=new vt(new _n(.55,36,24),new pi({color:"#000"}));f.position.y=1.7,u.add(f);let d=new vt(new vn(.6,.025,10,60),new pi({color:new Je(4,2,.8)}));d.position.y=1.7,d.rotation.x=-.9,u.add(d)}}h.k==="wall"&&(u.position.y=-4.6*(1-Math.min(1,h.t*5,h.l*3))),h.k==="hole"&&(u.children.forEach(f=>f.scale.setScalar(Math.min(1,h.t*4,h.l*4)+.01)),Wt.swirl(h.x,1.7,h.z,t)),h.k==="ink"&&h.l>.8&&pn()<.8&&Wt.ink(h.x,h.z)});for(let h in n.vent)a[h]||(ms.remove(n.vent[h]),delete n.vent[h]);let o=h=>Xe?n.pl[Xe.you].team===h?n.pl[Xe.you]:null:n.ctl[h]>=0?n.teams[h][n.ctl[h]]:null;[0,1].forEach(h=>{let u=o(h),f=re("m"+h);if(u&&u.ch&&s===u){Xt.set(u.x,u.y+3.5,u.z).project(hn),f.hidden=!1,f.style.transform=`translate(${mn((Xt.x+1)/2*un,72,un-72)}px,${Math.max(96,(1-Xt.y)/2*Zn)}px)`;let m=n0(n,u),g=1.15;f.querySelector("i").style.cssText=`left:${mn((m.c-m.w)/g*100,0,100)}%;width:${mn(m.w*2/g*100,2,100)}%`,f.querySelector("b").style.left=mn(Yr(u)/g*100,0,100)+"%",f.querySelector("span").textContent=fl[m.z].n+(m.con>.45?", contested":m.con>.12?", guarded":", open")}else f.hidden=!0;let d=u||n.teams[h][0],p=re("w"+h);p.style.transform=`scaleX(${1-d.cd/d.m.cd})`;let y=re(h?"pa":"ph");y.dataset.f!==d.m.id&&(y.dataset.f=d.m.id,y.src=nu[d.m.id]||ab),re("s"+h).textContent=n.score[h]});let c=Math.ceil(n.time);re("clock").textContent=n.ot?"OT":(c/60|0)+":"+String(c%60).padStart(2,"0");let l=o(0)||Xe&&o(1);if(l){re("bPower").firstElementChild.style.height=(1-l.cd/l.m.cd)*100+"%";let h=s===l;re("shootT").textContent=h?Math.hypot(Ii(l.team)-l.x,l.z)<2.3?"Dunk":"Shoot":"Steal",re("passT").textContent=h||Xe?"Pass":"Switch",re("bDr").classList.toggle("off",!h)}}function jr(){iu(ks),zs=[],ci=$i=null;let n=(t,i,s,r={})=>{let a=yl(t,{team:r.team||0,shells:Y0()});return a.root.position.set(Li+i,0,s),a.o2=r,a.root.rotation.y=r.f||0,ks.add(a.root),zs.push(a),a},e=()=>{ci=I0(q.crate),ci.position.set(Li,0,.6),ci.rotation.y=-.32,ks.add(ci)};if(dt==="crates")e();else if(dt==="packs")$i=Mb(q.pack),$i.position.set(Li,1.75,1.2),ks.add($i);else if(dt==="anim"||dt==="areveal"){let t=n(q.team[0]||"slick",0,0);t.show=dt==="areveal"?qe.id:ps,t.st=-.2,t.root.position.x=Sn-5,t.root.rotation.y=hi/2,Jt.visible=!0,ks.add(Jt)}else if(dt==="reveal"){e(),ci.rotation.y=0,ci.position.z=-.6,ci.open(1);let t=n(qe.id,0,-.5,{walk:1});t.t=0}else dt==="locker"?n(qi,0,1,{dim:!q.own[qi]}):dt==="result"&&cn?cn.ids.forEach((t,i)=>n(t,[0,-1.45,1.45][i],i?.1:1.1,{cheer:1,f:[0,.2,-.2][i],team:cn.win})):((q.team.length?q.team.slice(0,dt==="online"?1:q.size):["regal","brrutus","ember"]).forEach((i,s)=>n(i,[0,-1.4,1.4][s],s?.1:1.2,{f:[0,.28,-.28][s],hold:!s})),zs[0]&&(Jt.visible=!0,ks.add(Jt)));dt==="locker"&&!q.own[qi]&&zs[0].root.traverse(t=>{t.isMesh&&(t.material=xb)})}var xb=new yn({color:"#171b19",roughness:.9}),$i=null,ps="base",_r="js";function _b(n,e,t){n.st+=e;let i=Rn[n.show],s=Dn[n.show],r=Sn-(i?5.6:4.7),a=n.st,o={hand:1},c=null,l=0,h=r,u=0;if(i)if(a<0)c=[.36,1.2+0,-.14],o.hold=0,o.two=1;else if(a<.75){let d=a/.75,p=Fh(i.id,d);l=p.spin,c=p.ball,o.shot=p,o.su=d;let y=Math.max(0,(d-.28)/.72);u=an(y*hi*.5)*.55*i.hop,o.air=y>0,o.vy=2,i.drift&&(h=r+i.drift*.14*y),n.rel=null}else{let d=a-.75;n.rel||(n.rel=Jt.position.clone(),n.y0=.55*i.hop,yt.swishAt=0);let p=.95,y=12,m=d/p;if(h=r+(i.drift||0)*.14,u=Math.max(0,n.y0-9*d*d*.6),o.air=u>0,o.vy=-1,d<.6&&(o.follow=1,o.sw=.5),m<1){let g=(Ot-n.rel.y)/p+y*p/2;Jt.position.set(Ct(n.rel.x,Sn,m),n.rel.y+g*d-y*d*d/2,Ct(n.rel.z,0,m)),Jt.rotation.z+=e*9}else n.net||(n.net=1,Qr.nets[1].k=1),Jt.position.y=Math.max(ni,Ot-(d-p)*(d-p)*9-(d-p)*3);a>.75+2&&(n.st=-.35,n.net=0)}else{let d=s.d*1.55,p=Math.max(.12,s.hang||0),y=Sn-.62,m=Ot-2.73+(s.up||0);if(a<0)c=[.36,1.2,-.3];else if(a<.42){let g=a/.42;h=r+1.7*g,o.fwd=5,c=[.4,.9,-.34]}else if(a<.42+d){let g=(a-.42)/d,x=g<.9?g/.9:1,M=Uh(s.id,g);h=Ct(r+1.7,y,x),u=m*x+an(g*hi)*s.h,l=M.spin,c=M.ball,o.dunk=M,o.air=1,o.hand=M.hand,n.net=0}else{let g=a-.42-d;if(l=(s.spin||0)%(hi*2),h=y,n.net||(n.net=1,Qr.nets[1].k=1,yt.rim(),Jt.position.set(Sn,Ot-.3,0)),Jt.position.x=Ct(Jt.position.x,Sn,.2),Jt.position.z*=.8,Jt.position.y=Math.max(ni,Ot-.3-g*g*10-g*4),g<p)u=m,o.hang=s.both?2:1;else{let x=g-p;u=Math.max(0,m-10*x*x),o.air=u>0,o.vy=-1,u||(o.cheer=1)}g>p+1.5&&(n.st=-.4)}}n.root.position.set(h,u,0),n.root.rotation.y=hi/2+l,o.ball=c,n.pose(o,e,t),c&&(n.root.updateMatrixWorld(!0),Md(n,c,Jt.position))}function vb(n,e){if(zs.forEach((t,i)=>{let s=t.o2;if(t.show)return _b(t,n,e);let r=0,a=s.cheer;if(s.walk){t.t+=n;let c=t.root.position.z;t.root.position.z=Math.min(2,-.5+Math.max(0,t.t-.45)*1.9),r=(t.root.position.z-c)/Math.max(n,.001),a=t.t>1.9&&t.t<4}t.pose({fwd:r,cheer:a&&!(s.cheer&&i===2&&an(e)>0),hold:s.hold,look:0},n,e+i*1.7);let o=(s.f||0)+(dt==="locker"?an(e*.5)*.9:an(e*.6+i)*.05);t.root.rotation.y=Ct(t.root.rotation.y,o,1-Math.exp(-5*n)),s.hold&&(t.root.updateMatrixWorld(!0),Xt.set(0,1.62,.47).multiplyScalar(t.o.tall||1),t.root.localToWorld(Xt),Jt.position.lerp(Xt,1),Jt.rotation.set(.3,.5,.2))}),$i&&dt==="packs"&&bb(n,e),ci&&dt==="crates")if(qe&&qe.st==="spin"){qe.t+=n;let t=mn(qe.t/qe.d,0,1),i=(1-(1-t)**3.4)*qe.end;re("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==qe.c&&(qe.c=s,yt.tick());let r=Ya?0:t*t;ci.rotation.z=an(e*31)*.018*r,ci.position.y=Math.abs(an(e*15))*.05*r,ci.open(r*.06*(1+an(e*23))),pn()<r*.6&&Wt.n.emit(Li+(pn()-.5)*1.2,.2+pn()*3,1.4,{c:[.85,.85,.83],al:.35,vz:1.2,v:.4,life:.8,s0:.1,s1:.6}),t>=1&&(qe.st="hold",qe.t=0)}else qe&&qe.st==="hold"?(qe.t+=n,qe.t>.35&&Eb()):ci.rotation.y=-.32+an(e*.4)*.12}function U0(){un=innerWidth,Zn=innerHeight,hn.aspect=un/Zn,hn.updateProjectionMatrix(),Bt.size(un,Zn)}var md=[["Top-down",58],["Angled",40],["Low",24]];function K0(n,e){let t,i,s,r,a,o=0,c=0,l=0,h=un/Zn,u;if(Ze){hn.fov=26;let m=Math.tan(hn.fov*hi/360),g=Ze.b,x=g.own,M=tt.dcam&&Ze.pl.find(H=>H.dunk||H.hold>.1);Os=Ct(Os,M?1:0,1-Math.exp(-(M?7:4)*n));let v=Ct(mn(6.5+h*8.4,11.5,22),mn(5+h*3.4,7,11),Os),T=Ct(md[tt.cam][1],Math.min(20,md[tt.cam][1]),Os)*hi/180,w=Math.max(v/(2*m*h),Ct(13,6.6,Os)/(2*m)),_=Math.max(0,20-v/2),b=Xe?Ze.pl[Xe.you]:Ze.ctl[0]>=0&&Ze.ctl[1]<0?Ze.teams[0][Ze.ctl[0]]:null,C=h<1?.5:.3,R=x||g,L=M||(b?{x:R.x+(b.x-R.x)*C,z:R.z+(b.z-R.z)*C}:R),F=x&&!M?x.team?-1.6:1.6:0;Jh=Ct(Jh,mn(L.x+F,-_,_),1-Math.exp(-(M?9:3.8)*n)),Kh=Ct(Kh,mn(L.z*.75,-6,6),1-Math.exp(-(M?9:3.4)*n)),t=r=Jh,o=Kh+(h<1?1.2:-.9)*(1-Os),a=Ct(1.1,2.5,Os),i=a+an(T)*w,s=o+Math.cos(T)*w,u=w}else{hn.fov=27;let m=Math.tan(hn.fov*hi/360),g=un>=900,x=!g&&Zn<=480,M=dt==="anim"||dt==="areveal",v=M?7.4:dt==="play"&&(q.team.length?q.size:3)>1||dt==="result"&&cn&&cn.ids.length>1?5:3.2,T=g?un-Math.min(430,un*.42)-30:x?un*.48:un,w=g?Zn-70:x?Zn-40:Zn*.48-56,_=M?5.7:dt==="crates"||dt==="reveal"?4.35:3.75,b=Math.max(_/(2*m)*Zn/w,v/(2*m*h)*un/T);g?c=-(un-T)/2:x?c=un*.26:l=Zn*.5-(60+w/2),qe&&!re("reel").hidden&&!g&&(l-=40);let C=M?Sn-2.3:Li;t=C-(M?.8:b*.1)+an(Sl*.12)*.25,r=C,a=M?2.55:1.62+(_>4?.2:0),i=M?2.3:1.75,s=b+1,u=b}$0=u;let f=e?1:1-Math.exp(-(Ze?9:4)*n);hn.position.lerp(Xt.set(t,i,s),f),D0.lerp(Xt.set(r,a,o),f),Wa[0]=Ct(Wa[0],c,f),Wa[1]=Ct(Wa[1],l,f);let d=Ya||!tt.shake?0:vr*.16,p=hn.position.x,y=hn.position.y;hn.position.x+=(pn()-.5)*d,hn.position.y+=(pn()-.5)*d,hn.lookAt(D0),hn.setViewOffset(un,Zn,Wa[0],Wa[1],un,Zn),os.uDen.value=Ct(os.uDen.value,Ze?58:84,f),Bt.render(qa,hn,u,Ze?Ct(2.2,6,Os):9),hn.position.x=p,hn.position.y=y}var F0=0,O0=0,gs=!1;function j0(n){requestAnimationFrame(j0);let e=(n-F0)/1e3||0,t=Math.min(.05,e);if(F0=n,!document.hidden){if(Bt.pace(e)&&(Qr.detail(Bt.q),Ze||jr(),gs&&$a()),tt.fps&&(O0+=e)>.5&&(O0=0,re("fps").textContent=Math.round(Bt.fps)+" FPS"),Yi&&!Xe){Bt.render(qa,hn,$0,Ze?2.2:6);return}if(Sl+=t,Hs=Math.max(0,Hs-t*.42),vr=Math.max(0,vr-t),Ze){if(Xe)Pb(t);else{let i=tt.dcam&&Ze.pl.find(s=>s.dunk&&(s.dunk.mega||Dn[s.dunk.id].fl>3)&&s.dunk.t/s.dunk.d>.2);for(Zh+=t*(i?.55:1);Zh>=ul&&Ze.ph!=="over";)h0(Ze,ul),Zh-=ul}db(Ze),gb(Ze,t,Sl),!Xe&&Ze.ph==="over"&&Ab()}else vb(t,Sl);Qr.tick(Sl,t,Hs,Ze?Ze.b.x:Li),Wt.tick(t,Bt.gl.domElement.height),K0(t)}}var Qh=(n,e,t,i)=>`<div class="row"><span>${e}</span><div class="seg" data-k="${n}">${t.map(s=>`<button id="${n}-${s[0]}" data-v="${s[0]}" aria-pressed="${s[0]==i}" ${s[2]?"disabled":""}>${s[1]}</button>`).join("")}</div></div>`,Q0=(n,e)=>n.querySelectorAll(".seg").forEach(t=>t.onclick=i=>{let s=i.target.closest("button");if(!s||s.disabled)return;let r=t.dataset.k;q[r]=r==="foe"?s.dataset.v:+s.dataset.v,Di(),yt.click(),wi(),re(s.id)?.focus(),e&&e(r)}),k0=(n,e)=>`<div class="stats">${["Speed","Jump","Shooting","Strength"].map((t,i)=>`<div class="stat"><span>${t}</span><div><i style="width:${Math.min(100,(oi[n].st[i]+(e-1)*.5)*8.4)}%"></i></div></div>`).join("")}</div>`,eu=n=>`<span class="tag" style="--c:${Mi[n.rar][1]}">${Mi[n.rar][0]}</span>`;function wi(){let n=Object.keys(q.own).length,e=re("body");re("coins").textContent=q.coins;let t=dt==="reveal"?"crates":dt==="packs"||dt==="areveal"?"anim":dt==="result"?cn&&cn.online?"online":"play":dt;if(document.querySelectorAll("#tabs button").forEach(i=>i.setAttribute("aria-selected",i.dataset.t===t)),re("mute").innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="${Za?"M16 9l6 6m0-6l-6 6":"M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,dt==="play"){if(!n){e.innerHTML=`<h2>Open your first crate</h2><p>You have ${q.free} free crates. Each one holds a player in a mascot costume, and every costume has its own power.</p><button class="go" id="first">Go to the crates</button><p class="note">Win matches to earn coins for more crates. Progress is saved in this browser.</p>`,re("first").onclick=()=>fn("crates");return}for(q.size=Math.min(q.size,n,3);q.team.length<Math.min(3,n);)q.team.push(Object.keys(q.own).find(i=>!q.team.includes(i)));e.innerHTML=Qh("size","Team size",[[1,"1 v 1"],[2,"2 v 2",n<2],[3,"3 v 3",n<3]],q.size)+Qh("foe","Opponent",[["rookie","Rookie"],["pro","Pro"],["star","All-star"],["friend","Friend"]],q.foe)+Qh("len","Match length",[[1,"1 min"],[2,"2 min"],[3,"3 min"]],q.len)+`<button class="go" id="start">Play ball</button><p class="note">${q.foe==="friend"?"Two players share this keyboard. Your friend gets random mascots.":`A win pays ${Wr[q.foe].win} coins plus 4 per point you score.`} Record: ${q.w} won, ${q.l} lost.</p>`,Q0(e,i=>i==="size"&&jr()),re("start").onclick=X0}if(dt==="crates"){let i=dd[q.crate],s=q.crate==="street"&&q.free>0,r=s||q.coins>=i.price,a=!!qe;e.innerHTML=`<div class="crates">${Object.entries(dd).map(([o,c])=>`<button id="c-${o}" data-c="${o}" aria-pressed="${o===q.crate}" ${a?"disabled":""}>${c.n}<small>${o==="street"&&q.free?q.free+" free":c.price+" coins"}</small></button>`).join("")}</div><div class="odds">${i.o.map((o,c)=>o?`<div style="width:${o}%;background:${Mi[ss[c]][1]}"></div>`:"").join("")}</div><div class="okey">${i.o.map((o,c)=>o?`<span style="color:${Mi[ss[c]][1]}">${Mi[ss[c]][0]} ${o}%</span>`:"").join("")}</div><button class="go" id="open" ${r&&!a?"":"disabled"}>${a?"Rolling":s?"Roll for free":r?`Roll for ${i.price}`:`Need ${i.price-q.coins} more coins`}</button><p class="note">${r?"Rolling a mascot you already have levels it up, to a maximum of level 5.":"Play a match to earn coins. You get paid even when you lose."}</p>`,e.querySelectorAll("[data-c]").forEach(o=>o.onclick=()=>{q.crate=o.dataset.c,yt.click(),jr(),wi(),re(o.id).focus()}),re("open").onclick=V0}if(dt==="reveal"){let i=oi[qe.id];e.innerHTML=`<h2>${i.name}</h2><p>${eu(i)} ${i.kind}. <b>${qe.msg}</b></p><p><b>${i.pow}.</b> ${i.txt}</p>${k0(i.id,q.own[i.id])}<button class="go" id="again">${q.free?`Roll again, ${q.free} free left`:"Back to the crates"}</button><div class="two"><button class="alt" id="use">Make starter</button><button class="alt" id="toplay">Play</button></div>`,re("again").onclick=()=>{let s=q.free>0;s&&(q.crate="street"),qe=null,fn("crates"),s&&V0()},re("use").onclick=()=>{H0(i.id),re("use").textContent="Starting"},re("toplay").onclick=()=>{qe=null,fn("play")}}if(dt==="locker"){let i=oi[qi],s=q.own[qi],r=q.team.indexOf(qi);e.innerHTML=`<h2>${i.name}</h2><p>${eu(i)} ${i.kind}${s?`, level ${s}`:", not rolled yet"}</p><p><b>${i.pow}.</b> ${i.txt} Recharges in ${i.cd} seconds.</p>${k0(qi,s||1)}${s?`<button class="go" id="use" ${r===0?"disabled":""}>${r===0?"Your starter":"Make starter"}</button>`:`<button class="go" id="toc">Roll for ${i.name}</button>`}<div class="grid">${is.map(a=>`<button class="card ${q.own[a.id]?"":"no"} ${a.id===qi?"on":""}" id="k-${a.id}" data-m="${a.id}" style="--c:${Mi[a.rar][1]}">${Il(a.id)}${a.name}${q.own[a.id]?`<b>Lv ${q.own[a.id]}</b>`:""}${q.team.includes(a.id)?`<i>${q.team.indexOf(a.id)+1}</i>`:""}</button>`).join("")}</div><p class="note">${n} of ${is.length} collected. Blue numbers are your lineup order.</p>`,re("use")&&(re("use").onclick=()=>{H0(qi),wi()}),re("toc")&&(re("toc").onclick=()=>fn("crates")),e.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>{qi=a.dataset.m,yt.click(),jr();let o=e.scrollTop;wi(),e.scrollTop=un<900?0:o,re(a.id).focus({preventScroll:!0})})}if((dt==="anim"||dt==="packs")&&yb(e),dt==="areveal"){let i=Rn[qe.id]||Dn[qe.id],s=!!Rn[qe.id];e.innerHTML=`<h2>${i.name}</h2><p>${eu(i)} ${s?"Jump shot":"Dunk"}. <b>${qe.msg}</b></p><p>${i.txt}</p>${eg(i)}${tg(i)}<button class="alt" id="pagain" style="margin-top:10px">${q.fp?`Open another, ${q.fp} free left`:"Back to packs"}</button>`,ng(i),re("pagain").onclick=()=>{let r=q.fp>0;r&&(q.pack="basic"),qe=null,fn("packs"),r&&ig()}}if(dt==="online"&&Ib(e),dt==="result"){let i=cn.mvp;e.innerHTML=`<h2>${cn.draw||(cn.fr?cn.win?"Red wins":"Blue wins":cn.won?"You win":"You lost")}, ${Math.max(...cn.sc)} to ${Math.min(...cn.sc)}</h2><p>Player of the match: <b>${wl(i.name||oi[i.id].name)}</b> with ${i.pts} points, ${i.blk} blocks, ${i.ste} steals and ${i.ank||0} ankle breakers.</p><p class="cn" style="font-size:30px;display:flex;gap:10px;align-items:center"><span class="coin"></span>+${cn.earn} coins</p>${cn.style?`<p>That includes ${cn.style} for dunk style.</p>`:""}<button class="go" id="re">${cn.online?"Back to the room":"Play again"}</button><div class="two"><button class="alt" id="rc">Roll a crate</button><button class="alt" id="rl">Change setup</button></div>`,re("re").onclick=cn.online?()=>fn("online"):X0,re("rc").onclick=()=>fn("crates"),re("rl").onclick=()=>fn(cn.online?"online":"play")}}var Cl={basic:{n:"Street pack",price:80,o:[60,30,9,1],c:["#2f5d8a","#dfe6ea"]},pro:{n:"Pro pack",price:200,o:[20,48,25,7],c:["#8c1f2a","#f0d9a8"]},elite:{n:"Elite pack",price:500,o:[0,0,62,38],c:["#17191c","#d9a52c"]}},B0={common:30,rare:60,epic:120,legend:240},Xa=(n,e)=>`<div class="stat"><span>${n}</span><div><i style="width:${mn(e,6,100)}%"></i></div></div>`,eg=n=>`<div class="stats">${Rn[n.id]?Xa("Speed",(.68-n.dur)/.34*100)+Xa("Window",(n.win-.8)/.68*100)+Xa("Contest",20+(n.hard||0)*220):Xa("Takeoff",(n.range-2.2)/2.3*100)+Xa("Power",n.pow*200)+Xa("Style",8+n.fl*5)}</div>`,cd=n=>[q.load.js===n&&"Equipped",q.load.open===n&&"Open lane",q.load.traf===n&&"In traffic"].filter(Boolean);function tg(n){return q.an.includes(n.id)?Rn[n.id]?`<button class="go" id="eqj" ${q.load.js===n.id?"disabled":""}>${q.load.js===n.id?"Equipped":"Use this jump shot"}</button>`:`<div class="two" style="margin-top:0"><button class="go sm" id="eqo" ${q.load.open===n.id?"disabled":""}>${q.load.open===n.id?"On open lane":"Use on open lane"}</button><button class="go sm" id="eqt" ${q.load.traf===n.id?"disabled":""}>${q.load.traf===n.id?"In traffic":"Use in traffic"}</button></div>`:'<button class="go" id="topk">Find it in a pack</button>'}function ng(n){let e=(t,i)=>{re(t)&&(re(t).onclick=()=>{q.load[i]=n.id,Di(),yt.click(),Ei&&en.emit("load",q.load),wi(),re(t)?.focus()})};e("eqj","js"),e("eqo","open"),e("eqt","traf"),re("topk")&&(re("topk").onclick=()=>fn("packs"))}function yb(n){let e=`<div class="seg" id="aseg" style="margin-bottom:14px">${[["js","Jump shots"],["dk","Dunks"],["pk","Packs"]].map(([t,i])=>`<button id="as-${t}" data-a="${t}" aria-pressed="${t===(dt==="packs"?"pk":_r)}" ${qe?"disabled":""}>${i}</button>`).join("")}</div>`;if(dt==="packs"){let t=Cl[q.pack],i=q.pack==="basic"&&q.fp>0,s=i||q.coins>=t.price,r=!!qe;n.innerHTML=e+`<div class="crates">${Object.entries(Cl).map(([a,o])=>`<button id="p-${a}" data-p="${a}" aria-pressed="${a===q.pack}" ${r?"disabled":""}>${o.n}<small>${a==="basic"&&q.fp?q.fp+" free":o.price+" coins"}</small></button>`).join("")}</div><div class="odds">${t.o.map((a,o)=>a?`<div style="width:${a}%;background:${Mi[ss[o]][1]}"></div>`:"").join("")}</div><div class="okey">${t.o.map((a,o)=>a?`<span style="color:${Mi[ss[o]][1]}">${Mi[ss[o]][0]} ${a}%</span>`:"").join("")}</div><button class="go" id="popen" ${s&&!r?"":"disabled"}>${r?"Opening":i?"Open for free":s?`Open for ${t.price}`:`Need ${t.price-q.coins} more coins`}</button><p class="note">Every pack holds one jump shot or dunk. If you already have it, you get coins back. ${q.an.length} of ${hr.length+rs.length} collected.</p>`,n.querySelectorAll("[data-p]").forEach(a=>a.onclick=()=>{q.pack=a.dataset.p,Di(),yt.click(),jr(),wi(),re(a.id).focus()}),re("popen").onclick=ig}else{let t=_r==="js"?hr:rs,i=Rn[ps]||Dn[ps],s=q.an.includes(i.id);n.innerHTML=e+`<h2>${i.name}</h2><p>${eu(i)} ${s?cd(i.id).join(", ")||"Owned":"Not found yet"}</p><p>${i.txt}</p>${eg(i)}${tg(i)}<div class="grid">${t.map(r=>`<button class="card ${q.an.includes(r.id)?"":"no"} ${r.id===ps?"on":""}" id="a-${r.id}" data-n="${r.id}" style="--c:${Mi[r.rar][1]}">${Il("a:"+r.id)}${r.name}${cd(r.id).length?`<i>${_r==="js"?"On":cd(r.id).map(a=>a==="Open lane"?"Open":"Traffic").join(" + ")}</i>`:""}</button>`).join("")}</div><p class="note">${_r==="js"?"Faster shots and wider windows are easier to hit. Contest is how little a defender bothers it.":"Open lane plays when nobody is close, in traffic when a defender is. Style earns bonus coins for every dunk."}</p>`,ng(i),n.querySelectorAll("[data-n]").forEach(r=>r.onclick=()=>{ps=r.dataset.n,yt.click(),zs[0].show=ps,zs[0].st=-.2,zs[0].net=0;let a=n.scrollTop;wi(),n.scrollTop=un<900?0:a,re(r.id).focus({preventScroll:!0})})}re("aseg").onclick=t=>{let i=t.target.closest("button");if(!i||i.disabled)return;yt.click();let s=i.dataset.a;if(s==="pk")return fn("packs");_r=s,ps=s==="js"?q.load.js:q.load.open,fn("anim")}}var z0=[...hr,...rs];function ig(){let n=Cl[q.pack],e=!1;if(q.pack==="basic"&&q.fp>0)q.fp--,e=!0;else if(q.coins>=n.price)q.coins-=n.price;else return;let t=Pl(n.o),i=["base","one","two"],s=z0.filter(l=>l.rar===t&&!i.includes(l.id));if(e){let l=s.filter(h=>!q.an.includes(h.id));l.length&&(s=l)}let r=Rl(s),a;q.an.includes(r.id)?(q.coins+=B0[r.rar],a=`You have this one, so you get ${B0[r.rar]} coins back`):(q.an.push(r.id),a="New animation"),Di();let o=Ya?10:30,c=Array.from({length:o+8},()=>{let l=Pl(n.o);return Rl(z0.filter(h=>h.rar===l)).id});c[o]=r.id,re("strip").innerHTML=c.map(l=>Il("a:"+l,`style="--c:${Mi[(Rn[l]||Dn[l]).rar][1]}"`)).join(""),re("strip").style.transform="translateX(0)",re("reel").hidden=!1,qe={id:r.id,msg:a,st:"spin",t:0,d:Ya?1:3.2,end:o*100+46+(pn()-.5)*60,c:0},au(),wi()}var hd={};function Mb(n){if(hd[n]){let o=hd[n];return o.rotation.set(0,0,0),o.scale.setScalar(1),o.top.position.set(0,0,0),o.top.rotation.set(0,0,0),o}let e=hd[n]=new Tt,[t,i]=Cl[n].c,s=Nn(640,960,(o,c,l)=>{o.fillStyle=t,o.fillRect(0,0,c,l),o.fillStyle=i,o.beginPath(),o.moveTo(0,l*.6),o.lineTo(c,l*.44),o.lineTo(c,l*.6),o.lineTo(0,l*.76),o.fill(),o.textAlign="center",o.font='800 128px "Barlow Condensed","Arial Narrow",Arial',o.fillText("MASCOTBALL",c/2,l*.3,c-90),o.fillStyle=t,o.save(),o.translate(c/2,l*.615),o.rotate(-.235),o.font='800 92px "Barlow Condensed","Arial Narrow",Arial',o.fillText(Cl[n].n.toUpperCase(),0,20,c-120),o.restore(),o.fillStyle=i,o.font='600 46px "Barlow Condensed","Arial Narrow",Arial',o.fillText("One dunk or jump shot",c/2,l*.88)}),r=Vt(new Mn({map:s,metalness:.55,roughness:.28,clearcoat:.6,side:sn}),{scale:9,bump:9,tone:.1,fold:.05,key:"foil"}),a=(o,c,l,h)=>{let u=new dn(1,1,40,50),f=u.attributes.position,d=u.attributes.uv;for(let y=0;y<f.count;y++){let m=f.getX(y),g=Ct(o,c,f.getY(y)+.5),x=Math.max(0,(1-(m*2)**2)*(1-((g-.5)*2.12)**2));f.setXYZ(y,m*1.5,(g-.5)*2.25,l*(Math.sqrt(x)*.2+(x<.02?an(m*150)*.008:0)+an(m*13+g*9)*.008*x)),d.setY(y,g),l<0&&d.setX(y,1-d.getX(y))}u.computeVertexNormals();let p=new vt(u,r);p.castShadow=!0,h.add(p)};return e.top=new Tt,e.add(e.top),a(0,.9,1,e),a(0,.9,-1,e),a(.9,1,1,e.top),a(.9,1,-1,e.top),e}function bb(n,e){if($i.position.y=1.75+an(e*1.6)*.05,qe&&qe.st==="spin"){qe.t+=n;let t=mn(qe.t/qe.d,0,1),i=(1-(1-t)**3.4)*qe.end;re("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==qe.c&&(qe.c=s,yt.tick()),$i.rotation.set(0,an(e*9)*.12*t,an(e*34)*.05*t*t),t>=1&&(qe.st="hold",qe.t=0,yt.crate(),Wt.spark(Li,2.8,1.3,[4,3,1.4],26,4))}else if(qe&&qe.st==="hold"){qe.t+=n;let t=qe.t/.6;if($i.top.position.set(t*1.4,t*1.1-t*t*.8,t*.5),$i.top.rotation.z=-t*2.2,$i.scale.setScalar(1+t*.12),pn()<.8&&Wt.f.emit(Li+(pn()-.5)*1.2,2.75,1.2,{c:[2.6,2,1],al:.5,vy:2.5,v:.8,life:.5,s0:.12,s1:.02}),t>=1){let i=Rn[qe.id]||Dn[qe.id],s=ss.indexOf(i.rar);qe.st="done",ps=qe.id,_r=Rn[qe.id]?"js":"dk",fn("areveal"),Hs=.2+s*.28,yt.win(s),s>1&&Wt.spark(Sn-3,2.5,.5,[4,2.4,.6],40,6)}}else $i.rotation.y=an(e*.7)*.45}function H0(n){q.team=[n,...q.team.filter(e=>e!==n)].slice(0,3),Di(),yt.click(),Ei&&en.emit("pick",n)}function fn(n){dt=n,["reveal","crates","packs","areveal"].includes(n)||(qe=null),n==="anim"&&!(_r==="js"?Rn:Dn)[ps]&&(ps=_r==="js"?q.load.js:q.load.open);for(let e of["panel","head","credit","shade"])re(e).hidden=!1;re("reel").hidden=!0,re("hud").hidden=!0,re("body").scrollTop=0,wi(),jr()}document.querySelectorAll("#tabs button").forEach(n=>n.onclick=()=>{dt==="boot"||qe&&qe.st!=="done"||(yt.click(),qe=null,n.dataset.t==="locker"&&q.team[0]&&(qi=q.team[0]),fn(n.dataset.t))});var Sb=["Low","Medium","High"],wb=["Simple lighting, no background blur, thinner fur. The fastest.","Background blur and soft shading, with lighter fur and shadows.","Full fur, the sharpest shadows and the thickest trees."];function Xi(){q.opt={...tt},Di()}function Tl(n){try{n?localStorage.setItem("mascotball-gfx",1):localStorage.removeItem("mascotball-gfx")}catch{}}var G0;function ud(n,e){let t=n!==Bt.q;Bt.q=n,Bt.scale=e,Bt.auto=tt.auto,Bt.n=Bt.slow=0;let[i,s]=Bt.pixels(e);clearTimeout(G0),i*s>9e6?(Tl(1),G0=setTimeout(()=>Tl(0),6e3)):Tl(0),Bt.size(un,Zn),t&&(Qr.detail(n),Ze?bd(Ze,!!Xe):jr())}var Yh=(n,e,t)=>`<label class="sw" for="o-${n}"><span>${e}<small>${t}</small></span><input type="checkbox" role="switch" id="o-${n}" ${tt[n]?"checked":""}></label>`;function fd(n){let[e,t,i]=Bt.pixels(n);return`<b>${n.toFixed(1)}x</b> ${e} \xD7 ${t} pixels${i?", the most allowed here":""}`}function $a(){let n=gs?document.activeElement?.id:"";gs=!0;let e=Bt.q,t=Math.round(Bt.scale*10)/10,i=re("overB"),s=i.scrollTop;re("over").classList.add("clear"),re("over").hidden=!1,i.innerHTML=`<h2>Settings</h2><h3>Graphics</h3><div class="row"><span>Quality</span><div class="seg" id="o-q">${[2,1,0].map(a=>`<button id="q-${a}" data-q="${a}" aria-pressed="${a===e}">${Sb[a]}</button>`).join("")}</div><p class="note" style="margin-top:6px">${wb[e]}</p></div>
  <div class="row"><label for="o-scale">Resolution scale</label><input type="range" id="o-scale" min="0.5" max="2" step="0.1" value="${t}"><div class="ends"><span>0.5x</span><span id="o-st">${fd(t)}</span><span>2.0x</span></div></div>
  ${Yh("auto","Lower graphics if the game lags","Turns off when you pick your own graphics")}${Yh("fps","Show frame rate","")}<h3>Game</h3><div class="row"><span>Camera</span><div class="seg" id="o-cam">${md.map((a,o)=>`<button id="c-${o}" data-c="${o}" aria-pressed="${o===tt.cam}">${a[0]}</button>`).join("")}</div></div>${Yh("dcam","Dunk camera","Swoops in and slows down for big dunks")}<div class="row"><label for="o-vol">Volume <span id="o-vt">${Math.round(tt.vol*100)}%</span></label><input type="range" id="o-vol" min="0" max="1" step="0.05" value="${tt.vol}"></div>${Yh("shake","Camera shake","On dunks and big hits")}<button class="go" id="o-done">Done</button><button class="alt" id="o-def" style="margin-top:10px">Reset to defaults</button>`,i.scrollTop=s,re("o-q").onclick=a=>{let o=a.target.closest("button");o&&(tt.q=+o.dataset.q,tt.scale=Bt.scale,tt.auto=!1,Xi(),yt.click(),ud(tt.q,tt.scale),$a())};let r=re("o-scale");r.oninput=()=>re("o-st").innerHTML=fd(+r.value),r.onchange=()=>{re("o-st").innerHTML=fd(+r.value),tt.scale=+r.value,tt.q=Bt.q,tt.auto=!1,Xi(),ud(tt.q,tt.scale),re("o-auto").checked=!1},re("o-cam").onclick=a=>{let o=a.target.closest("button");o&&(tt.cam=+o.dataset.c,Xi(),yt.click(),$a())},re("o-dcam").onchange=a=>{tt.dcam=a.target.checked,Xi()},re("o-auto").onchange=a=>{tt.auto=Bt.auto=a.target.checked,Bt.n=Bt.slow=0,Xi()},re("o-fps").onchange=a=>{tt.fps=a.target.checked,Xi(),gd()},re("o-shake").onchange=a=>{tt.shake=a.target.checked,Xi()},re("o-vol").oninput=a=>{tt.vol=+a.target.value,Bs&&(Bs.gain.value=tt.vol),re("o-vt").textContent=Math.round(tt.vol*100)+"%",Xi()},re("o-vol").onchange=()=>yt.bounce(4),re("o-done").onclick=sg,re("o-def").onclick=()=>{tt={...El},Xi(),Bs&&(Bs.gain.value=tt.vol),gd(),ud(tt.q,tt.scale),$a()},(n&&re(n)||re("q-"+e)).focus({preventScroll:!0})}function sg(){gs=!1,re("over").classList.remove("clear"),Ze&&Yi?Ll(xd[0],xd[1]):(re("over").hidden=!0,re("gear").focus())}function gd(){re("fps").hidden=!tt.fps}re("gear").onclick=()=>{dt!=="boot"&&(yt.click(),$a())};addEventListener("keydown",n=>{gs&&n.code==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),sg())});re("gl").addEventListener("webglcontextlost",()=>{tt={...tt,q:1,scale:tu?.6:1,auto:!0},Xi(),Tl(0),gs=!1,re("over").classList.remove("clear"),re("over").hidden=!1,re("overB").innerHTML='<h2>Graphics stopped</h2><p>Those settings were too much for this device, so they are back to Medium at a safe resolution. Reload the page to carry on. Your mascots and coins are saved.</p><button class="go" id="rl2">Reload</button>',re("rl2").onclick=()=>location.reload()});re("mute").onclick=()=>{Za=q.muted=!Za,Di(),dt!=="boot"&&wi()};var Pl=n=>{let e=pn()*100,t=0;for(;e>=n[t]&&t<3;)e-=n[t++];return ss[t]};function V0(){let n=dd[q.crate],e=!1;if(q.crate==="street"&&q.free>0)q.free--,e=!0;else if(q.coins>=n.price)q.coins-=n.price;else return;let t=Pl(n.o),i=is.filter(c=>c.rar===t);e&&(i=i.filter(c=>!q.own[c.id])),i.length||(i=is.filter(c=>!q.own[c.id]&&c.rar!=="legend"));let s=Rl(i).id,r;if(!q.own[s])q.own[s]=1,r="New mascot",q.team.length<3&&q.team.push(s);else if(q.own[s]<5)q.own[s]++,r=`Up to level ${q.own[s]}`;else{let c=n.price/2;q.coins+=c,r=`Already level 5, so you get ${c} coins back`}Di();let a=Ya?10:34,o=Array.from({length:a+8},()=>Rl(is.filter(c=>c.rar===Pl(n.o))||is)?.id||"nugget");o[a]=s,re("strip").innerHTML=o.map(c=>Il(c,`style="--c:${Mi[oi[c].rar][1]}"`)).join(""),re("strip").style.transform="translateX(0)",re("reel").hidden=!1,qe={id:s,msg:r,st:"spin",t:0,d:Ya?1:3.6,end:a*100+46+(pn()-.5)*60,c:0},au(),wi()}function Eb(){let n=ss.indexOf(oi[qe.id].rar);qe.st="done",fn("reveal");for(let e=0;e<34;e++)Wt.n.emit(Li+(pn()-.5)*1.4,.2+pn()*3,.2,{c:[.86,.86,.84],al:.55,vz:2.4+pn()*2,v:1,life:1.5,s0:.3,s1:1.5,drag:1.6});n>1&&Wt.spark(Li,2,.5,n>2?[4,2.4,.6]:[2.4,.9,3],50,6),Hs=.2+n*.28,vr=.25,yt.crate(),yt.win(n),re("again").focus({preventScroll:!0})}re("gl").onclick=()=>{qe&&qe.st==="spin"&&(qe.t=Math.max(qe.t,qe.d-.35))};var W0={solo:[["W A S D or arrows","Move anywhere on the court"],["J or Z","Hold to shoot, release in the green. Close to the hoop it dunks. Steals on defence"],["I, V or Shift","Dribble move. Hold a direction: sideways crosses over, at the hoop spins, away steps back, none hesitates"],["Space","Jump: block and rebound"],["K or X","Pass towards where you point, or switch player"],["L or C","Use your power"]],duo:[["Blue: W A S D","Move. Space jumps"],["F, G, H, E","Shoot or steal, pass, power, dribble move"],["Red: arrows","Move. Right Shift jumps"],[", . / M","Shoot or steal, pass, power, dribble move"]]},Tb=[["Stick","Move anywhere"],["Shoot","Hold, release in the green. Close to the hoop it dunks"],["Dribble","Beat your defender. The stick picks the move"],["Steal","Same button as Shoot when you are defending"],["Power","Tap when the button is full"]],rg=()=>document.body.classList.contains("touch");function ag(){for(let n of["panel","head","credit","shade","reel"])re(n).hidden=!0;re("hud").hidden=!1,Gs[0]={},Gs[1]={},document.activeElement?.blur()}function X0(){let n=q.team.slice(0,q.size),e=is.filter(r=>!n.includes(r.id)),t=[],i={star:[10,30,35,25],pro:[30,40,20,10]}[q.foe]||[60,30,8,2];for(;t.length<q.size;){let r=Pl(i),a=e.filter(o=>o.rar===r&&!t.includes(o.id));a.length&&t.push(Rl(a).id)}dt="match",ag();let s=q.foe==="friend";Ze=zf({teams:[n.map(r=>({id:r,lvl:q.own[r]||1,load:q.load})),t.map(r=>({id:r,lvl:s?2:Wr[q.foe].lvl,load:Qm(s?3:Wr[q.foe].lvl)}))],foe:q.foe,len:q.len,ctl:[Gs[0],s?Gs[1]:null]}),bd(Ze),Zh=0,re("bPass").hidden=q.size<2,re("padR").hidden=s,(q.seen!==2||s)&&(q.seen=2,Di(),Ll("How to play","Tip off"))}var xd=["Paused","Keep playing"];function Ll(n="Paused",e="Keep playing"){if(!Ze)return;Yi=!0,xd=[n,e];let t=Ze.teams.map(i=>i.map(s=>`<b>${s.m.name}</b>: ${s.m.pow.toLowerCase()}`).join("<br>"));re("overB").innerHTML=`<h2>${Xe?"Menu":n}</h2><div class="keysl">${(!Xe&&q.foe==="friend"?W0.duo:rg()?Tb:W0.solo).map(i=>`<b>${i[0]}</b><span>${i[1]}</span>`).join("")}</div><p>Blue, scoring to the right<br>${t[0]}</p><p>Red, scoring to the left<br>${t[1]}</p><button class="go" id="res">${e}</button><div class="two"><button class="alt" id="pset">Settings</button><button class="alt" id="quit">Leave match</button></div>`,re("over").hidden=!1,re("res").onclick=_d,re("pset").onclick=()=>{yt.click(),$a()},re("quit").onclick=()=>{_d();let i=Xe;Al(),i?(en.emit("leave"),Ei=null,fn("online")):fn("play")},re("res").focus()}function _d(){gs=!1,re("over").classList.remove("clear"),re("over").hidden=!0,Yi=!1;for(let n of Gs)for(let e in n)delete n[e];document.activeElement?.blur()}function Al(){gs=!1,re("over").classList.remove("clear"),Ze=null,Xe=null,iu(ms),yd=[]}function Ab(){let[n,e]=Ze.score,t=n>e,i=q.foe==="friend",s=u0(Ze),r=i?0:Ze.teams[0].reduce((o,c)=>o+c.flair,0),a=i?40:Math.round(Ze.D.win*(t?1:.4)+n*4)+r;q.coins+=a,i||(t?q.w++:q.l++),Di(),cn={sc:[n,e],style:r,won:t,fr:i,earn:a,win:t?0:1,mvp:{id:s.m.id,pts:s.pts,blk:s.blk,ste:s.ste,ank:s.ank},ids:Ze.teams[t?0:1].map(o=>o.m.id)},Al(),t&&yt.win(3),Hs=t?1:0,fn("result")}re("pause").onclick=()=>Ll();addEventListener("blur",()=>{Gs.forEach((n,e)=>{for(let t in n)(t.startsWith("d_")||t==="jump")&&(n[t]=!1);Ze&&ru(e,0,0)})});document.addEventListener("visibilitychange",()=>{document.hidden&&Ze&&!Yi&&!Xe&&Ll()});var en=null,Ei=null,xr="",su=0,Rb=(n,e,t)=>en.volatile?en.emit("k",n,e?1:0,t):0;function Cb(){if(en)return;en=window.io({transports:["websocket","polling"]});let n=()=>{if(dt==="online"){let e=document.activeElement?.id;wi(),e&&re(e)?.focus()}};en.on("connect",()=>{xr="",n()}),en.on("disconnect",()=>{Ei=null,xr="Lost the connection to the server. Trying again.",Xe?(Al(),re("over").hidden=!0,Yi=!1,fn("online")):n()}),en.on("connect_error",()=>{xr="The game server is not answering. Trying again.",n()}),en.on("err",e=>{xr=e,n()}),en.on("room",e=>{Ei=e,xr="",n()}),en.on("begin",e=>{dt="match",qe=null,ag(),gs=!1,re("over").classList.remove("clear"),re("over").hidden=!0,Yi=!1,Ze=zf({teams:e.teams,foe:"pro",len:e.len}),Ze.ev=[],Xe={you:e.you,buf:[],px:null},bd(Ze,!0),re("bPass").hidden=e.teams[0].length<2,re("padR").hidden=!1}),en.on("s",e=>{if(!Xe||!Ze)return;e.at=performance.now(),Xe.buf.push(e),Xe.buf.length>30&&Xe.buf.shift();let t=e.ev;e.ev=[],Ze.ev.push(...t)}),en.on("end",e=>{if(!Xe)return;let t=Ze.pl[Xe.you],i=e.sc[t.team]>e.sc[1-t.team],s=Math.round((i?180:70)+e.sc[t.team]*3),r=e.sc[0]>e.sc[1]?0:1;q.coins+=s,i?q.w++:q.l++,Di(),cn={online:1,sc:e.sc,won:i,win:r,earn:s,mvp:e.mvp,ids:Ze.teams[r].map(a=>a.m.id)},Al(),re("over").hidden=!0,Yi=!1,Hs=i?1:0,i&&yt.win(3),fn("result")}),en.on("closed",e=>{Ei=null,xr=e,Xe?(Al(),fn("online")):n()})}function Pb(n){let e=Xe.buf;if(!e.length)return;let t=performance.now()-80,i=e.length-1;for(;i>0&&e[i].at>t;)i--;let s=e[i],r=e[i+1]||s,a=r===s?0:mn((t-s.at)/Math.max(1,r.at-s.at),0,1),o=e[e.length-1];f0(Ze,a>.5?r:s),Ze.pl.forEach((M,v)=>{let T=s.p[v],w=r.p[v];Math.hypot(w[0]-T[0],w[2]-T[2])>3||(M.x=Ct(T[0],w[0],a),M.y=Ct(T[1],w[1],a),M.z=Ct(T[2],w[2],a));let b=Ct(T[6],w[6],a),C=Ct(T[7],w[7],a),R=Math.hypot(b,C)||1;M.dx=b/R,M.dz=C/R,T[14]&&w[14]&&T[14][0]===w[14][0]&&(M.dunk.t=Ct(T[14][1],w[14][1],a)),T[15]&&w[15]&&T[15][1]<=w[15][1]&&M.mv&&(M.mv.t=Ct(T[15][1],w[15][1],a)),T[11]&&w[11]&&(M.chT=Ct(T[12],w[12],a)),T[19]<=w[19]&&(M.dr=Ct(T[19],w[19],a))}),Math.hypot(r.b[0]-s.b[0],r.b[2]-s.b[2])<3&&(Ze.b.x=Ct(s.b[0],r.b[0],a),Ze.b.y=Ct(s.b[1],r.b[1],a),Ze.b.z=Ct(s.b[2],r.b[2],a));let c=Ze.pl[Xe.you],l=Gs[0],h=o.p[Xe.you],u=Ze.ph==="play"&&!c.stun&&!c.dunk&&!c.mv&&!c.hold&&!(c.beat>0)&&!c.fx.slide&&!c.fx.ram&&!(c.fx.leaf>0);if(c.ch&&l.act&&su&&(c.chT=(performance.now()-su)/1e3),Xe.px==null||!u||Math.hypot(Xe.px-h[0],Xe.pz-h[2])>2.4){Xe.px=c.x,Xe.pz=c.z,Xe.vx=c.vx,Xe.vz=c.vz;return}let f=(4.7+c.m.st[0]*.33+.33)*(Ze.b.own===c?.93:1)*(c.ch?.12:1)*(c.ink?.3:1),d=(c.gnd?44:9)*n,p=(l.mx||0)*f-Xe.vx,y=(l.mz||0)*f-Xe.vz,m=Math.hypot(p,y)||1,g=Math.min(1,d/m);Xe.vx+=p*g,Xe.vz+=y*g,Xe.px=mn(Xe.px+Xe.vx*n,-Hi,Hi),Xe.pz=mn(Xe.pz+Xe.vz*n,-bi,bi);let x=1-Math.exp(-5*n);Xe.px+=(h[0]+h[3]*.05-Xe.px)*x,Xe.pz+=(h[2]+h[5]*.05-Xe.pz)*x,c.x=Xe.px,c.z=Xe.pz,c.vx=Xe.vx,c.vz=Xe.vz}function Ib(n){Cb();let e=xr?`<p class="err">${wl(xr)}</p>`:"";if(!Object.keys(q.own).length){n.innerHTML=`<h2>Play real people</h2><p>You need a mascot first. You have ${q.free} free crates waiting.</p><button class="go" id="first">Go to the crates</button>`,re("first").onclick=()=>fn("crates");return}if(Ei){let r=Ei,a=o=>Array.from({length:r.size},(c,l)=>{let h=r.players.filter(u=>u.team===o)[l];return`<div style="--c:${o?"#b3222c":"#1c4aa8"}">${h?Il(h.id):""}<span>${h?wl(h.name)+(h.you?" (you)":""):"Open spot"}<small>${h?oi[h.id].name:"computer fills in"}</small></span></div>`}).join("");n.innerHTML=`${e}<h2>${r.pub?"Finding players":"Private room"}</h2>${r.pub?"":`<p>Send friends this code:</p><p class="cn code">${r.code}</p>`}<div class="slots"><div style="all:unset;display:grid;gap:8px;align-content:start">${a(0)}</div><div style="all:unset;display:grid;gap:8px;align-content:start">${a(1)}</div></div>${r.starts!=null?`<p><b>Tip-off in <span id="cd">${r.starts}</span> seconds.</b></p>`:""}${r.host?`<button class="go" id="ns">${r.players.length<r.size*2?"Start with computer players":"Start the game"}</button>`:"<p>Waiting for the host to start.</p>"}<div class="two"><button class="alt" id="sw">Switch side</button><button class="alt" id="lv">Leave</button></div><p class="note">You play as your starter. Change it in the Locker.</p>`,r.host&&(re("ns").onclick=()=>en.emit("start")),re("sw").onclick=()=>en.emit("side"),re("lv").onclick=()=>{en.emit("leave"),Ei=null,wi()};return}let t=en.connected;n.innerHTML=`${e}<h2>Play real people</h2><label for="nick">Your name</label><input id="nick" maxlength="14" autocomplete="nickname" value="${wl(q.name)}" placeholder="Player">${Qh("osize","Game size",[[1,"1 v 1"],[2,"2 v 2"],[3,"3 v 3"]],q.osize)}<button class="go" id="quick" ${t?"":"disabled"}>${t?"Find a game":"Connecting"}</button><button class="alt" id="mk" style="margin:10px 0 14px" ${t?"":"disabled"}>Make a private room</button><label for="jc">Have a room code?</label><div class="join"><input id="jc" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="Code"><button class="alt" id="jn" ${t?"":"disabled"}>Join</button></div>`;let i=()=>(q.name=re("nick").value.trim().slice(0,14),Di(),{name:q.name,id:q.team[0],size:q.osize,load:q.load});re("nick").onchange=i,Q0(n),re("quick").onclick=()=>en.emit("quick",i()),re("mk").onclick=()=>en.emit("create",i());let s=()=>en.emit("join",{...i(),code:re("jc").value});re("jn").onclick=s,re("jc").onkeydown=r=>r.key==="Enter"&&s()}setInterval(()=>{let n=re("cd");n&&Ei&&Ei.starts>0&&(n.textContent=--Ei.starts)},1e3);var Lb={KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",Space:"jump",KeyJ:"act",KeyZ:"act",KeyK:"pass",KeyX:"pass",KeyL:"power",KeyC:"power",KeyI:"dr",KeyV:"dr",ShiftLeft:"dr",ShiftRight:"dr"},Db=[{KeyA:"l",KeyD:"r",KeyW:"u",KeyS:"d",Space:"jump",KeyF:"act",KeyG:"pass",KeyH:"power",KeyE:"dr"},{ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d",ShiftRight:"jump",Comma:"act",Period:"pass",Slash:"power",KeyM:"dr"}];function ru(n,e,t){let i=Math.hypot(e,t),s=Gs[n];if(i>1&&(e/=i,t/=i),i<.18&&(e=t=0),s.mx=e,s.mz=t,Xe){let r=Math.round(e*20)/20,a=Math.round(t*20)/20;(r!==Xe.sx||a!==Xe.sz)&&(Xe.sx=r,Xe.sz=a,en.emit("m",r,a))}}function vd(n,e,t){let i=Gs[n];if("lrud".includes(e)){i["d_"+e]=t,ru(n,(i.d_r?1:0)-(i.d_l?1:0),(i.d_d?1:0)-(i.d_u?1:0));return}let s=i[e];if(!Xe)return c0(i,e,t);i[e]=t,!!s!=!!t&&(e==="act"&&t&&(su=performance.now()),Rb(e,t,e==="act"&&!t?Math.round(performance.now()-su)/1e3:void 0))}function og(n,e){if(!(!Ze||n.ctrlKey||n.metaKey||gs)){if(e&&(n.code==="Escape"||n.code==="KeyP")){n.preventDefault(),Yi?_d():Ll();return}Yi||((!Xe&&q.foe==="friend"?Db:[Lb]).forEach((t,i)=>{let s=t[n.code];s&&(n.preventDefault(),n.repeat||vd(i,s,e))}),e&&rg()&&Sd(!1))}}addEventListener("keydown",n=>og(n,!0));addEventListener("keyup",n=>og(n,!1));var Sd=n=>{document.body.classList.toggle("touch",n),document.body.classList.toggle("keys",!n)};Sd(matchMedia("(pointer:coarse)").matches);addEventListener("touchstart",()=>Sd(!0),{passive:!0});Object.entries({bJump:"jump",bShoot:"act",bPass:"pass",bPower:"power",bDr:"dr"}).forEach(([n,e])=>{let t=re(n),i=()=>{t.classList.remove("dn"),vd(0,e,!1)};t.tabIndex=-1,t.addEventListener("pointerdown",s=>{s.preventDefault(),t.classList.add("dn");try{t.setPointerCapture(s.pointerId)}catch{}vd(0,e,!0)}),["pointerup","pointercancel","lostpointercapture"].forEach(s=>t.addEventListener(s,i)),t.addEventListener("contextmenu",s=>s.preventDefault())});{let n=re("padL"),e=re("knob"),t=!1,i=r=>{let a=n.getBoundingClientRect(),o=a.width/2,c=(r.clientX-a.left-o)/o*1.35,l=(r.clientY-a.top-o)/o*1.35,h=Math.hypot(c,l);h>1&&(c/=h,l/=h),e.style.transform=`translate(${c*o*.62}px,${l*o*.62}px)`,ru(0,c,l)},s=()=>{t=!1,e.style.transform="",ru(0,0,0)};n.addEventListener("pointerdown",r=>{r.preventDefault(),t=!0;try{n.setPointerCapture(r.pointerId)}catch{}i(r)}),n.addEventListener("pointermove",r=>t&&i(r)),["pointerup","pointercancel","lostpointercapture"].forEach(r=>n.addEventListener(r,s)),n.addEventListener("contextmenu",r=>r.preventDefault())}async function q0(n){try{pd(JSON.parse(localStorage.getItem("mascotball-v2")))}catch{}pd(n&&n.sv),Za=q.muted,tt={...El,...q.opt||{}},tt.q=[0,1,2].includes(tt.q)?tt.q:El.q,tt.scale=mn(+tt.scale||El.scale,.5,2),tt.vol=mn(+tt.vol,0,1),tt.cam=[0,1,2].includes(tt.cam)?tt.cam:0;try{localStorage.getItem("mascotball-gfx")&&(tt={...tt,q:1,scale:tu?.6:1,auto:!0},Xi(),Tl(0))}catch{}gd(),await new Promise(t=>setTimeout(t,40)),await Promise.race([document.fonts?.load('800 40px "Barlow Condensed"').catch(()=>{}),new Promise(t=>setTimeout(t,1500))]);let e=new URLSearchParams(location.search).get("q");try{Bt=new Wh(re("gl"),e?+e:tt.q,tt.scale,tt.auto)}catch{re("body").innerHTML="<h2>3D is switched off</h2><p>Mascotball needs WebGL. Turn on hardware acceleration in your browser settings, or open this page in another browser.</p>";return}qa=new Ci,hn=new On(27,1,.5,400),hn.position.set(Li,1.8,12),jh=new Oo(1,3);{let t=jh.attributes.position;for(let i=0;i<t.count;i++){Xt.fromBufferAttribute(t,i);let s=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Xt.z)),r=1/Ct(1,s,.8)*(.95+.07*an(Xt.x*9+Xt.y*7)*an(Xt.z*8));t.setXYZ(i,Xt.x*r*.72,Xt.y*r*1.5,Xt.z*r*.62)}jh.computeVertexNormals()}Z0=li("#b8384a",.35,{clearcoat:.6}),Qr=C0(Bt.gl,qa,Bt.q),Wt=new qh(qa),Jt=P0(ni),ks=new Tt,ms=new Tt,qa.add(ks,ms),U0(),addEventListener("resize",U0),window.io&&(re("t-online").hidden=!1),fn("play"),K0(1,!0),requestAnimationFrame(j0),setTimeout(ob,600)}window.claude?.hot?.snapshot?.(()=>({sv:q}));window.mascotball={get M(){return Ze},get view(){return Bt},get room(){return Ei},get net(){return Xe}};window.claude?.hot?.ready?window.claude.hot.ready(q0):q0(window.claude?.hot?.data??{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
