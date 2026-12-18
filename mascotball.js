(()=>{var Jp=0,wf=1,Kp=2;var so=1,jp=2,Jo=3,Ts=0,Dn=1,fn=2,ro=0,Cr=1,gl=2,Ef=3,Tf=4,Qp=5;var oo=100,em=101,tm=102,nm=103,im=104,sm=200,rm=201,om=202,am=203,Af=204,Rf=205,lm=206,cm=207,hm=208,um=209,fm=210,dm=211,pm=212,mm=213,gm=214,Ic=0,Lc=1,Dc=2,Fo=3,Nc=4,kc=5,Uc=6,Fc=7,hh=0,xm=1,vm=2,As=0,Cf=1,Pf=2,If=3,ao=4,Lf=5,Df=6,Nf=7,uf="attached",ym="detached",kf=300,lo=301,Ko=302,uh=303,fh=304,ds=1e3,Ss=1001,Oc=1002,zn=1003,_m=1004;var xl=1005;var qn=1006,dh=1007;var Js=1008;var Si=1009,Uf=1010,Ff=1011,jo=1012,ph=1013,Ui=1014,Fi=1015,Oi=1016,mh=1017,gh=1018,co=1020,Of=35902,Bf=35899,zf=1021,Hf=1022,Ki=1023,Zs=1026,Ks=1027,xh=1028,vh=1029,Pr=1030,yh=1031;var _h=1033,vl=33776,yl=33777,_l=33778,bl=33779,bh=35840,Mh=35841,Sh=35842,wh=35843,Eh=36196,Th=37492,Ah=37496,Rh=37488,Ch=37489,Ml=37490,Ph=37491,Ih=37808,Lh=37809,Dh=37810,Nh=37811,kh=37812,Uh=37813,Fh=37814,Oh=37815,Bh=37816,zh=37817,Hh=37818,Gh=37819,Vh=37820,Wh=37821,Xh=36492,$h=36494,qh=36495,Yh=36283,Zh=36284,Sl=36285,Jh=36286;var ka=2300,Bc=2301,Cc=2302,ff=2303,df=2400,pf=2401,mf=2402;var bm=3200;var wl=0,Mm=1,js="",oi="srgb",Ua="srgb-linear",Fa="linear",$t="srgb";var Pc=7680;var Sm=519,wm=512,Em=513,Tm=514,Gf=515,Am=516,Rm=517,Vf=518,Wf=519,Cm=35044;var Xf="300 es",$i=2e3,Oo=2001;function a1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function l1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pm(){let n=Oa("canvas");return n.style.display="block",n}var up={},Bo=null;function $f(...n){let e="THREE."+n.shift();Bo?Bo("log",e,...n):console.log(e,...n)}function Im(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=Im(n);let e="THREE."+n.shift();if(Bo)Bo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=Im(n);let e="THREE."+n.shift();if(Bo)Bo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jr(...n){let e=n.join(" ");e in up||(up[e]=!0,lt(...n))}function Lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Dm={[Ic]:Ic,[Dc]:Uc,[Nc]:Nc,[Fo]:kc,[Lc]:Lc,[Uc]:Dc,[Fc]:Fc,[kc]:Fo},ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,Ia=Math.PI/180,zo=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function qf(n,e){return(n%e+e)%e}function c1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function h1(n,e,t){return n!==e?(t-n)/(e-n):0}function La(n,e,t){return(1-t)*n+t*e}function u1(n,e,t,i){return La(n,e,1-Math.exp(-t*i))}function f1(n,e=1){return e-Math.abs(qf(n,e*2)-e)}function d1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function p1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function m1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function g1(n,e){return n+Math.random()*(e-n)}function x1(n){return n*(.5-Math.random())}function v1(n){n!==void 0&&(fp=n);let e=fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(n){return n*Ia}function _1(n){return n*zo}function b1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function M1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function S1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+i)/2),c=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*c,h*u,h*f,a*l);break;case"YZY":n.set(h*f,a*c,h*u,a*l);break;case"ZXZ":n.set(h*u,h*f,a*c,a*l);break;case"XZX":n.set(a*c,h*m,h*d,a*l);break;case"YXY":n.set(h*d,a*c,h*m,a*l);break;case"ZYZ":n.set(h*m,h*d,a*c,a*l);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(n,e){if(e.constructor===Float32Array)return n;let t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function km(n,e){if(e.constructor===Float32Array)return n;let t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Kh={DEG2RAD:Ia,RAD2DEG:zo,generateUUID:Ir,clamp:Rt,euclideanModulo:qf,mapLinear:c1,inverseLerp:h1,lerp:La,damp:u1,pingpong:f1,smoothstep:d1,smootherstep:p1,randInt:m1,randFloat:g1,randFloatSpread:x1,seededRandom:v1,degToRad:y1,radToDeg:_1,isPowerOfTwo:b1,ceilPowerOfTwo:M1,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:S1,normalize:km,denormalize:Nm},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let h=i[s+0],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],S=r[o+3];if(u!==S||h!==f||l!==d||c!==m){let g=h*f+l*d+c*m+u*S;g<0&&(f=-f,d=-d,m=-m,S=-S,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,a=Math.sin(a*v)/b,h=h*p+f*a,l=l*p+d*a,c=c*p+m*a,u=u*p+S*a}else{h=h*p+f*a,l=l*p+d*a,c=c*p+m*a,u=u*p+S*a;let v=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=v,l*=v,c*=v,u*=v}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],h=i[s+1],l=i[s+2],c=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+c*u+h*d-l*f,e[t+1]=h*m+c*f+l*u-a*d,e[t+2]=l*m+c*d+a*f-h*u,e[t+3]=c*m-a*u-h*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(i/2),c=a(s/2),u=a(r/2),f=h(i/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=f*c*u+l*d*m,this._y=l*d*u-f*c*m,this._z=l*c*m+f*d*u,this._w=l*c*u-f*d*m;break;case"YXZ":this._x=f*c*u+l*d*m,this._y=l*d*u-f*c*m,this._z=l*c*m-f*d*u,this._w=l*c*u+f*d*m;break;case"ZXY":this._x=f*c*u-l*d*m,this._y=l*d*u+f*c*m,this._z=l*c*m+f*d*u,this._w=l*c*u-f*d*m;break;case"ZYX":this._x=f*c*u-l*d*m,this._y=l*d*u+f*c*m,this._z=l*c*m-f*d*u,this._w=l*c*u+f*d*m;break;case"YZX":this._x=f*c*u+l*d*m,this._y=l*d*u+f*c*m,this._z=l*c*m-f*d*u,this._w=l*c*u-f*d*m;break;case"XZY":this._x=f*c*u-l*d*m,this._y=l*d*u-f*c*m,this._z=l*c*m+f*d*u,this._w=l*c*u+f*d*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],c=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,c=t._w;return this._x=i*c+o*a+s*l-r*h,this._y=s*c+o*h+r*a-i*l,this._z=r*c+o*l+i*h-s*a,this._w=o*c-i*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);h=Math.sin(h*l)/c,t=Math.sin(t*l)/c,this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*i),c=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+h*l+o*u-a*c,this.y=i+h*c+a*l-r*u,this.z=s+h*u+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new k,dp=new ai,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l)}set(e,t,i,s,r,o,a,h,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=i,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],h=i[6],l=i[1],c=i[4],u=i[7],f=i[2],d=i[5],m=i[8],S=s[0],g=s[3],p=s[6],v=s[1],b=s[4],_=s[7],w=s[2],E=s[5],M=s[8];return r[0]=o*S+a*v+h*w,r[3]=o*g+a*b+h*E,r[6]=o*p+a*_+h*M,r[1]=l*S+c*v+u*w,r[4]=l*g+c*b+u*E,r[7]=l*p+c*_+u*M,r[2]=f*S+d*v+m*w,r[5]=f*g+d*b+m*E,r[8]=f*p+d*_+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-i*r*c+i*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],u=c*o-a*l,f=a*h-c*r,d=l*r-o*h,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=u*S,e[1]=(s*l-c*i)*S,e[2]=(a*i-s*o)*S,e[3]=f*S,e[4]=(c*t-s*h)*S,e[5]=(s*r-a*t)*S,e[6]=d*S,e[7]=(i*h-l*t)*S,e[8]=(o*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(e,t)),this}rotate(e){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zu=new mt,pp=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mp=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w1(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=Uo(s.r),s.g=Uo(s.g),s.b=Uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ua]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var Nt=w1();function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mo,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mo===void 0&&(Mo=Oa("canvas")),Mo.width=e.width,Mo.height=e.height;let s=Mo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ys(t[i]/255)*255):t[i]=Ys(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E1=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var T1=0,Gu=new k,li=class n extends ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=qn,o=Js,a=Ki,h=Si,l=n.DEFAULT_ANISOTROPY,c=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Ir(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=kf;li.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,h=e.elements,l=h[0],c=h[4],u=h[8],f=h[1],d=h[5],m=h[9],S=h[2],g=h[6],p=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+S)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,w=(p+1)/2,E=(c+f)/4,M=(u+S)/4,x=(m+g)/4;return b>_&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=M/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=x/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=x/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-S)*(u-S)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-S)/v,this.z=(f-c)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,h,l,c,u,f,d,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l,c,u,f,d,m,S,g)}set(e,t,i,s,r,o,a,h,l,c,u,f,d,m,S,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/So.setFromMatrixColumn(e,0).length(),r=1/So.setFromMatrixColumn(e,1).length(),o=1/So.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*c,d=o*u,m=a*c,S=a*u;t[0]=h*c,t[4]=-h*u,t[8]=l,t[1]=d+m*l,t[5]=f-S*l,t[9]=-a*h,t[2]=S-f*l,t[6]=m+d*l,t[10]=o*h}else if(e.order==="YXZ"){let f=h*c,d=h*u,m=l*c,S=l*u;t[0]=f+S*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=d*a-m,t[6]=S+f*a,t[10]=o*h}else if(e.order==="ZXY"){let f=h*c,d=h*u,m=l*c,S=l*u;t[0]=f-S*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*c,t[9]=S-f*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let f=o*c,d=o*u,m=a*c,S=a*u;t[0]=h*c,t[4]=m*l-d,t[8]=f*l+S,t[1]=h*u,t[5]=S*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let f=o*h,d=o*l,m=a*h,S=a*l;t[0]=h*c,t[4]=S-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*u+m,t[10]=f-S*u}else if(e.order==="XZY"){let f=o*h,d=o*l,m=a*h,S=a*l;t[0]=h*c,t[4]=-u,t[8]=l*c,t[1]=f*u+S,t[5]=o*c,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*c,t[10]=S*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A1,e,R1)}lookAt(e,t,i){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),gr.crossVectors(i,Ii),gr.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),gr.crossVectors(i,Ii)),gr.normalize(),ic.crossVectors(Ii,gr),s[0]=gr.x,s[4]=ic.x,s[8]=Ii.x,s[1]=gr.y,s[5]=ic.y,s[9]=Ii.y,s[2]=gr.z,s[6]=ic.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],h=i[8],l=i[12],c=i[1],u=i[5],f=i[9],d=i[13],m=i[2],S=i[6],g=i[10],p=i[14],v=i[3],b=i[7],_=i[11],w=i[15],E=s[0],M=s[4],x=s[8],T=s[12],y=s[1],A=s[5],I=s[9],L=s[13],P=s[2],z=s[6],G=s[10],V=s[14],H=s[3],F=s[7],$=s[11],q=s[15];return r[0]=o*E+a*y+h*P+l*H,r[4]=o*M+a*A+h*z+l*F,r[8]=o*x+a*I+h*G+l*$,r[12]=o*T+a*L+h*V+l*q,r[1]=c*E+u*y+f*P+d*H,r[5]=c*M+u*A+f*z+d*F,r[9]=c*x+u*I+f*G+d*$,r[13]=c*T+u*L+f*V+d*q,r[2]=m*E+S*y+g*P+p*H,r[6]=m*M+S*A+g*z+p*F,r[10]=m*x+S*I+g*G+p*$,r[14]=m*T+S*L+g*V+p*q,r[3]=v*E+b*y+_*P+w*H,r[7]=v*M+b*A+_*z+w*F,r[11]=v*x+b*I+_*G+w*$,r[15]=v*T+b*L+_*V+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],c=e[2],u=e[6],f=e[10],d=e[14],m=e[3],S=e[7],g=e[11],p=e[15],v=h*d-l*f,b=a*d-l*u,_=a*f-h*u,w=o*d-l*c,E=o*f-h*c,M=o*u-a*c;return t*(S*v-g*b+p*_)-i*(m*v-g*w+p*E)+s*(m*b-S*w+p*M)-r*(m*_-S*E+g*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],l=e[6],c=e[10];return t*(o*c-a*l)-i*(r*c-a*h)+s*(r*l-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],u=e[9],f=e[10],d=e[11],m=e[12],S=e[13],g=e[14],p=e[15],v=t*a-i*o,b=t*h-s*o,_=t*l-r*o,w=i*h-s*a,E=i*l-r*a,M=s*l-r*h,x=c*S-u*m,T=c*g-f*m,y=c*p-d*m,A=u*g-f*S,I=u*p-d*S,L=f*p-d*g,P=v*L-b*I+_*A+w*y-E*T+M*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=(a*L-h*I+l*A)*z,e[1]=(s*I-i*L-r*A)*z,e[2]=(S*M-g*E+p*w)*z,e[3]=(f*E-u*M-d*w)*z,e[4]=(h*y-o*L-l*T)*z,e[5]=(t*L-s*y+r*T)*z,e[6]=(g*_-m*M-p*b)*z,e[7]=(c*M-f*_+d*b)*z,e[8]=(o*I-a*y+l*x)*z,e[9]=(i*y-t*I-r*x)*z,e[10]=(m*E-S*_+p*v)*z,e[11]=(u*_-c*E-d*v)*z,e[12]=(a*T-o*A-h*x)*z,e[13]=(t*A-i*T+s*x)*z,e[14]=(S*b-m*w-g*v)*z,e[15]=(c*w-u*b+f*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,h=e.z,l=r*o,c=r*a;return this.set(l*o+i,l*a-s*h,l*h+s*a,0,l*a+s*h,c*a+i,c*h-s*o,0,l*h-s*a,c*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,c=o+o,u=a+a,f=r*l,d=r*c,m=r*u,S=o*c,g=o*u,p=a*u,v=h*l,b=h*c,_=h*u,w=i.x,E=i.y,M=i.z;return s[0]=(1-(S+p))*w,s[1]=(d+_)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+b)*M,s[9]=(g-v)*M,s[10]=(1-(f+S))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=So.set(s[0],s[1],s[2]).length(),a=So.set(s[4],s[5],s[6]).length(),h=So.set(s[8],s[9],s[10]).length();r<0&&(o=-o),cs.copy(this);let l=1/o,c=1/a,u=1/h;return cs.elements[0]*=l,cs.elements[1]*=l,cs.elements[2]*=l,cs.elements[4]*=c,cs.elements[5]*=c,cs.elements[6]*=c,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,t.setFromRotationMatrix(cs),i.x=o,i.y=a,i.z=h,this}makePerspective(e,t,i,s,r,o,a=$i,h=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,S;if(h)m=r/(o-r),S=o*r/(o-r);else if(a===$i)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Oo)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$i,h=!1){let l=this.elements,c=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,S;if(h)m=1/(o-r),S=o/(o-r);else if(a===$i)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===Oo)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},So=new k,cs=new bt,A1=new k(0,0,0),R1=new k(1,1,1),gr=new k,ic=new k,Ii=new k,gp=new bt,xp=new ai,qi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C1=0,vp=new k,wo=new ai,Vs=new bt,sc=new k,Sa=new k,P1=new k,I1=new ai,yp=new k(1,0,0),_p=new k(0,1,0),bp=new k(0,0,1),Mp={type:"added"},L1={type:"removed"},Eo={type:"childadded",child:null},Vu={type:"childremoved",child:null},Jt=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new qi,i=new ai,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new mt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(yp,e)}rotateY(e){return this.rotateOnAxis(_p,e)}rotateZ(e){return this.rotateOnAxis(bp,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yp,e)}translateY(e){return this.translateOnAxis(_p,e)}translateZ(e){return this.translateOnAxis(bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sc.copy(e):sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(Sa,sc,this.up):Vs.lookAt(sc,Sa,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Vs),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L1),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,I1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let h=[];for(let l in a){let c=a[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new k(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D1={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,i),p=this._getHandJoint(l,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D1)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Wu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=qf(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wu(o,r,e+1/3),this.g=Wu(o,r,e),this.b=Wu(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=oi){function i(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=Um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Nt.workingToColorSpace(ti.copy(this),e),Math.round(Rt(ti.r*255,0,255))*65536+Math.round(Rt(ti.g*255,0,255))*256+Math.round(Rt(ti.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(ti.copy(this),t);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,l,c=(a+o)/2;if(a===o)h=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case i:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-i)/u+2;break;case r:h=(i-s)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=oi){Nt.workingToColorSpace(ti.copy(this),e);let t=ti.r,i=ti.g,s=ti.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(rc);let i=La(xr.h,rc.h,t),s=La(xr.s,rc.s,t),r=La(xr.l,rc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Xe;Xe.NAMES=Um;var Ha=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yi=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hs=new k,Ws=new k,Xu=new k,Xs=new k,To=new k,Ao=new k,Sp=new k,$u=new k,qu=new k,Yu=new k,Zu=new Zt,Ju=new Zt,Ku=new Zt,br=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hs.subVectors(e,t),s.cross(hs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hs.subVectors(s,t),Ws.subVectors(i,t),Xu.subVectors(e,t);let o=hs.dot(hs),a=hs.dot(Ws),h=hs.dot(Xu),l=Ws.dot(Ws),c=Ws.dot(Xu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*h-a*c)*f,m=(o*c-a*h)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,i,s,r,o,a,h){return this.getBarycoord(e,t,i,s,Xs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Xs.x),h.addScaledVector(o,Xs.y),h.addScaledVector(a,Xs.z),h)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zu.setScalar(0),Ju.setScalar(0),Ku.setScalar(0),Zu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,i),Ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zu,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector(Ku,r.z),o}static isFrontFacing(e,t,i,s){return hs.subVectors(i,t),Ws.subVectors(e,t),hs.cross(Ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hs.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),hs.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,i),Ao.subVectors(r,i),$u.subVectors(e,i);let h=To.dot($u),l=Ao.dot($u);if(h<=0&&l<=0)return t.copy(i);qu.subVectors(e,s);let c=To.dot(qu),u=Ao.dot(qu);if(c>=0&&u<=c)return t.copy(s);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0&&h-c>0)return o=h/(h-c),t.copy(i).addScaledVector(To,o);Yu.subVectors(e,r);let d=To.dot(Yu),m=Ao.dot(Yu);if(m>=0&&d<=m)return t.copy(r);let S=d*l-h*m;if(S<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ao,a);let g=c*m-d*u;if(g<=0&&u-c>=0&&d-m>=0)return Sp.subVectors(r,s),a=(u-c)/(u-c+(d-m)),t.copy(s).addScaledVector(Sp,a);let p=1/(g+S+f);return o=S*p,a=f*p,t.copy(i).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ps=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,us):us.fromBufferAttribute(r,o),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oc.copy(i.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),ac.subVectors(this.max,wa),Ro.subVectors(e.a,wa),Co.subVectors(e.b,wa),Po.subVectors(e.c,wa),vr.subVectors(Co,Ro),yr.subVectors(Po,Co),qr.subVectors(Ro,Po);let t=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-qr.z,qr.y,vr.z,0,-vr.x,yr.z,0,-yr.x,qr.z,0,-qr.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-qr.y,qr.x,0];return!ju(t,Ro,Co,Po,ac)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,Ro,Co,Po,ac))?!1:(lc.crossVectors(vr,yr),t=[lc.x,lc.y,lc.z],ju(t,Ro,Co,Po,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$s=[new k,new k,new k,new k,new k,new k,new k,new k],us=new k,oc=new ps,Ro=new k,Co=new k,Po=new k,vr=new k,yr=new k,qr=new k,wa=new k,ac=new k,lc=new k,Yr=new k;function ju(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yr.fromArray(n,r);let a=s.x*Math.abs(Yr.x)+s.y*Math.abs(Yr.y)+s.z*Math.abs(Yr.z),h=e.dot(Yr),l=t.dot(Yr),c=i.dot(Yr);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}var Rn=new k,cc=new be,N1=0,Kt=class extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cm,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Zf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):km(e,this.array)}};var Ga=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Va=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},k1=new ps,Ea=new k,Qu=new k,Di=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):k1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Qu)),this.expandByPoint(Ea.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U1=0,Xi=new bt,ef=new Jt,Io=new k,Li=new ps,Ta=new ps,Bn=new k,qt=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a1(e)?Va:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return ef.lookAt(e),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(Li.min,Ta.min),Li.expandByPoint(Bn),Bn.addVectors(Li.max,Ta.max),Li.expandByPoint(Bn)):(Li.expandByPoint(Ta.min),Li.expandByPoint(Ta.max))}Li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Bn.fromBufferAttribute(a,l),h&&(Io.fromBufferAttribute(e,l),Bn.add(Io)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new k,h[T]=new k;let c=new k,u=new k,f=new k,d=new be,m=new be,S=new be,g=new k,p=new k;function v(T,y,A){l[T]=l[y]=l[A]=1,c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,y),S.fromBufferAttribute(r,A),u.sub(c),f.sub(c),m.sub(d),S.sub(d);let I=1/(m.x*S.y-S.x*m.y);isFinite(I)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(f,-m.y).multiplyScalar(I),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-S.x).multiplyScalar(I),a[T].add(g),a[y].add(g),a[A].add(g),h[T].add(p),h[y].add(p),h[A].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,y=b.length;T<y;++T){let A=b[T],I=A.start,L=A.count;for(let P=I,z=I+L;P<z;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new k,w=new k,E=new k,M=new k;function x(T){E.fromBufferAttribute(s,T),M.copy(E);let y=a[T];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),w.crossVectors(M,y);let I=w.dot(h[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,I)}for(let T=0,y=i.count;T<y;++T)l[T]&&x(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,h=new k,l=new k,c=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,m),h.fromBufferAttribute(i,S),l.fromBufferAttribute(i,g),a.add(c),h.add(c),l.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,h){let l=a.array,c=a.itemSize,u=a.normalized,f=new l.constructor(h.length*c),d=0,m=0;for(let S=0,g=h.length;S<g;S++){a.isInterleavedBufferAttribute?d=h[S]*a.data.stride+a.offset:d=h[S]*c;for(let p=0;p<c;p++)f[m++]=l[d++]}return new Kt(f,c,u)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=e(f,i);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let h in i){let l=i[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tf=new k,F1=new k,O1=new mt,fs=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=tf.subVectors(i,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O1.getNormalMatrix(e),s=this.coplanarPoint(tf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B1=0,Es=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Cr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qs=new k,nf=new k,hc=new k,uc=new k,Vo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qs.copy(this.origin).addScaledVector(this.direction,t),qs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nf.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(nf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(hc),a=uc.dot(this.direction),h=-uc.dot(hc),l=uc.lengthSq(),c=Math.abs(1-o*o),u,f,d,m;if(c>0)if(u=o*h-a,f=o*a-h,m=r*c,u>=0)if(f>=-m)if(f<=m){let S=1/c;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*h)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nf).addScaledVector(hc,f),d}intersectSphere(e,t){if(e.radius<0)return null;qs.subVectors(e.center,this.origin);let i=qs.dot(this.direction),s=qs.dot(qs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,h=a.x,l=a.y,c=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,S=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,b=i.z-o.z,_=Math.abs(h),w=Math.abs(l),E=Math.abs(c),M,x,T,y,A,I,L,P,z,G,V,H;if(_>=w&&_>=E?(T=h,I=u,z=m,H=p,h>=0?(M=l,x=c,y=f,A=d,L=S,P=g,G=v,V=b):(M=c,x=l,y=d,A=f,L=g,P=S,G=b,V=v)):w>=E?(T=l,I=f,z=S,H=v,l>=0?(M=c,x=h,y=d,A=u,L=g,P=m,G=b,V=p):(M=h,x=c,y=u,A=d,L=m,P=g,G=p,V=b)):(T=c,I=d,z=g,H=b,c>=0?(M=h,x=l,y=u,A=f,L=m,P=S,G=p,V=v):(M=l,x=h,y=f,A=u,L=S,P=m,G=v,V=p)),T===0)return null;let F=M/T,$=x/T,q=1/T,ge=y-F*I,Ae=A-$*I,Y=L-F*z,xe=P-$*z,Re=G-F*H,Pe=V-$*H,U=Re*xe-Pe*Y,O=ge*Pe-Ae*Re,pe=Y*Ae-xe*ge;if(s){if(U<0||O<0||pe<0)return null}else if((U<0||O<0||pe<0)&&(U>0||O>0||pe>0))return null;let le=U+O+pe;if(le===0)return null;let de=q*(U*I+O*z+pe*H);return(le>0?de<0:de>0)?null:this.at(de/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wp=new bt,Zr=new Vo,fc=new Di,Ep=new k,dc=new k,pc=new k,mc=new k,sf=new k,gc=new k,Tp=new k,xc=new k,Mt=class extends Jt{constructor(e=new qt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gc.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=a[h],u=r[h];c!==0&&(sf.fromBufferAttribute(u,e),o?gc.addScaledVector(sf,c):gc.addScaledVector(sf.sub(t),c))}t.add(gc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(r),Zr.copy(e.ray).recast(e.near),!(fc.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(fc,Ep)===null||Zr.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(wp.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(wp),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=b;_<w;_+=3){let E=a.getX(_),M=a.getX(_+1),x=a.getX(_+2);s=vc(this,p,e,i,l,c,u,E,M,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){let v=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=vc(this,o,e,i,l,c,u,v,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(h.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=b;_<w;_+=3){let E=_,M=_+1,x=_+2;s=vc(this,p,e,i,l,c,u,E,M,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(h.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){let v=g,b=g+1,_=g+2;s=vc(this,o,e,i,l,c,u,v,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function z1(n,e,t,i,s,r,o,a){let h;if(e.side===Dn?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,e.side===Ts,a),h===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(xc);return l<t.near||l>t.far?null:{distance:l,point:xc.clone(),object:n}}function vc(n,e,t,i,s,r,o,a,h,l){n.getVertexPosition(a,dc),n.getVertexPosition(h,pc),n.getVertexPosition(l,mc);let c=z1(n,e,t,i,dc,pc,mc,Tp);if(c){let u=new k;br.getBarycoord(Tp,dc,pc,mc,u),s&&(c.uv=br.getInterpolatedAttribute(s,a,h,l,u,new be)),r&&(c.uv1=br.getInterpolatedAttribute(r,a,h,l,u,new be)),o&&(c.normal=br.getInterpolatedAttribute(o,a,h,l,u,new k),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:h,c:l,normal:new k,materialIndex:0};br.getNormal(dc,pc,mc,f.normal),c.face=f,c.barycoord=u}return c}var Aa=new Zt,Ap=new Zt,Rp=new Zt,H1=new Zt,Cp=new bt,yc=new k,rf=new Di,Pp=new bt,of=new Vo,Wa=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uf,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ps),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(s),e.ray.intersectsSphere(rf)!==!1&&(Pp.copy(s).invert(),of.copy(e.ray).applyMatrix4(Pp),!(this.boundingBox!==null&&of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,of)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Zt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ap.fromBufferAttribute(s.attributes.skinIndex,e),Rp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Aa.copy(t),t.set(0,0,0,0)):(Aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Rp.getComponent(r);if(o!==0){let a=Ap.getComponent(r);Cp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(H1.copy(Aa).applyMatrix4(Cp),o)}}return t.isVector4&&(t.w=Aa.w),t.applyMatrix4(this.bindMatrixInverse)}},Wo=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xo=class extends li{constructor(e=null,t=1,i=1,s,r,o,a,h,l=zn,c=zn,u,f){super(null,o,a,h,l,c,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ip=new bt,G1=new bt,Xa=class n{constructor(e=[],t=[]){this.uuid=Ir(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new bt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:G1;Ip.multiplyMatrices(a,t[r]),Ip.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xo(t,e,e,Ki,Fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(lt("Skeleton: No bone found with UUID:",r),o=new Wo),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Mr=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lo=new bt,Lp=new bt,_c=[],Dp=new ps,V1=new bt,Ra=new Mt,Ca=new Di,Cn=class extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,V1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),Dp.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),Ca.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),Lp.multiplyMatrices(i,Lo),Ra.matrixWorld=Lp,Ra.raycast(e,_c);for(let o=0,a=_c.length;o<a;o++){let h=_c[o];h.instanceId=r,h.object=this,t.push(h)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,xh,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jr=new Di,W1=new be(.5,.5),bc=new k,Sr=class{constructor(e=new fs,t=new fs,i=new fs,s=new fs,r=new fs,o=new fs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],S=r[9],g=r[10],p=r[11],v=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-c,p-m,w-v).normalize(),s[1].setComponents(l+o,d+c,p+m,w+v).normalize(),s[2].setComponents(l+a,d+u,p+S,w+b).normalize(),s[3].setComponents(l-a,d-u,p-S,w-b).normalize(),i)s[4].setComponents(h,f,g,_).normalize(),s[5].setComponents(l-h,d-f,p-g,w-_).normalize();else if(s[4].setComponents(l-h,d-f,p-g,w-_).normalize(),t===$i)s[5].setComponents(l+h,d+f,p+g,w+_).normalize();else if(t===Oo)s[5].setComponents(h,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let t=W1.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new bt,Vc=class n{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Sr),i[s].setFromProjectionMatrix(Np,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Sr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Wc=class extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kp=new bt,gf=new Vo,Mc=new Di,Sc=new k,Qr=class extends Jt{constructor(e=new qt,t=new Wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,e.ray.intersectsSphere(Mc)===!1)return;kp.copy(s).invert(),gf.copy(e.ray).applyMatrix4(kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,S=d;m<S;m++){let g=l.getX(m);Sc.fromBufferAttribute(u,g),Up(Sc,g,h,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,S=d;m<S;m++)Sc.fromBufferAttribute(u,m),Up(Sc,m,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Up(n,e,t,i,s,r,o){let a=gf.distanceSqToPoint(n);if(a<t){let h=new k;gf.closestPointToPoint(n,h),h.applyMatrix4(i);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $a=class extends li{constructor(e=[],t=lo,i,s,r,o,a,h,l,c){super(e,t,i,s,r,o,a,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends li{constructor(e,t,i,s,r,o,a,h,l){super(e,t,i,s,r,o,a,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends li{constructor(e,t,i=Ui,s,r,o,a=zn,h=zn,l,c=Zs,u=1){if(c!==Zs&&c!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ya=class extends ms{constructor(e,t=Ui,i=lo,s,r,o=zn,a=zn,h,l=Zs){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,s,r,o,a,h,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ot=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],c=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2));function m(S,g,p,v,b,_,w,E,M,x,T){let y=_/M,A=w/x,I=_/2,L=w/2,P=E/2,z=M+1,G=x+1,V=0,H=0,F=new k;for(let $=0;$<G;$++){let q=$*A-L;for(let ge=0;ge<z;ge++){let Ae=ge*y-I;F[S]=Ae*v,F[g]=q*b,F[p]=P,l.push(F.x,F.y,F.z),F[S]=0,F[g]=0,F[p]=E>0?1:-1,c.push(F.x,F.y,F.z),u.push(ge/M),u.push(1-$/x),V+=1}}for(let $=0;$<x;$++)for(let q=0;q<M;q++){let ge=f+q+z*$,Ae=f+q+z*($+1),Y=f+(q+1)+z*($+1),xe=f+(q+1)+z*$;h.push(ge,Ae,xe),h.push(Ae,Y,xe),H+=6}a.addGroup(d,H,T),d+=H,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zi=class n extends qt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],h=[],l=[],c=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=i*2+r,S=s+1,g=new k,p=new k;for(let v=0;v<=m;v++){let b=0,_=0,w=0,E=0;if(v<=i){let T=v/i,y=T*Math.PI/2;_=-c-e*Math.cos(y),w=e*Math.sin(y),E=-e*Math.cos(y),b=T*u}else if(v<=i+r){let T=(v-i)/r;_=-c+T*t,w=e,E=0,b=u+T*f}else{let T=(v-i-r)/i,y=T*Math.PI/2;_=c+e*Math.sin(y),w=e*Math.cos(y),E=e*Math.sin(y),b=u+f+T*u}let M=Math.max(0,Math.min(1,b/d)),x=0;v===0?x=.5/s:v===m&&(x=-.5/s);for(let T=0;T<=s;T++){let y=T/s,A=y*Math.PI*2,I=Math.sin(A),L=Math.cos(A);p.x=-w*L,p.y=_,p.z=w*I,a.push(p.x,p.y,p.z),g.set(-w*L,E,w*I),g.normalize(),h.push(g.x,g.y,g.z),l.push(y+x,M)}if(v>0){let T=(v-1)*S;for(let y=0;y<s;y++){let A=T+y,I=T+y+1,L=v*S+y,P=v*S+y+1;o.push(A,I,L),o.push(I,P,L)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wr=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],h=[],l=new k,c=new be;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,h.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wt=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],m=0,S=[],g=i/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function v(){let _=new k,w=new k,E=0,M=(t-e)/i;for(let x=0;x<=r;x++){let T=[],y=x/r,A=y*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,P=L*h+a,z=Math.sin(P),G=Math.cos(P);w.x=A*z,w.y=-y*i+g,w.z=A*G,u.push(w.x,w.y,w.z),_.set(z,M,G).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-y),T.push(m++)}S.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){let y=S[T][x],A=S[T+1][x],I=S[T+1][x+1],L=S[T][x+1];(e>0||T!==0)&&(c.push(y,A,L),E+=3),(t>0||T!==r-1)&&(c.push(A,I,L),E+=3)}l.addGroup(p,E,0),p+=E}function b(_){let w=m,E=new be,M=new k,x=0,T=_===!0?e:t,y=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let P=I/s*h+a,z=Math.cos(P),G=Math.sin(P);M.x=T*G,M.y=g*y,M.z=T*z,u.push(M.x,M.y,M.z),f.push(0,y,0),E.x=z*.5+.5,E.y=G*.5*y+.5,d.push(E.x,E.y),m++}for(let I=0;I<s;I++){let L=w+I,P=A+I;_===!0?c.push(P,P+1,L):c.push(P+1,P,L),x+=3}l.addGroup(p,x,_===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ji=class n extends wt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),c(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,_=new k,w=new k;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],_),d(t[E+2],w),h(b,_,w,v)}function h(v,b,_,w){let E=w+1,M=[];for(let x=0;x<=E;x++){M[x]=[];let T=v.clone().lerp(_,x/E),y=b.clone().lerp(_,x/E),A=E-x;for(let I=0;I<=A;I++)I===0&&x===E?M[x][I]=T:M[x][I]=T.clone().lerp(y,I/A)}for(let x=0;x<E;x++)for(let T=0;T<2*(E-x)-1;T++){let y=Math.floor(T/2);T%2===0?(f(M[x][y+1]),f(M[x+1][y]),f(M[x][y])):(f(M[x][y+1]),f(M[x+1][y+1]),f(M[x+1][y]))}}function l(v){let b=new k;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function c(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(_,1-w)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],w=o[v+4],E=Math.max(b,_,w),M=Math.min(b,_,w);E>.9&&M<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let _=v*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let v=new k,b=new k,_=new k,w=new k,E=new be,M=new be,x=new be;for(let T=0,y=0;T<r.length;T+=9,y+=6){v.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),E.set(o[y+0],o[y+1]),M.set(o[y+2],o[y+3]),x.set(o[y+4],o[y+5]),w.copy(v).add(b).add(_).divideScalar(3);let A=g(w);S(E,y+0,v,A),S(M,y+2,b,A),S(x,y+4,_,A)}}function S(v,b,_,w){w<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ka=class n extends Ja{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,i[s]===o)return s/(r-1);let c=i[s],f=i[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new be:new k);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],o=[],a=new k,h=new bt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$o=class extends Ni{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=l-this.aY;h=f*c-d*u+this.aX,l=f*u+d*c+this.aY}return i.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends $o{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jf(){let n=0,e=0,t=0,i=0;function s(r,o,a,h){n=r,e=a,t=-3*r+3*o-2*a-h,i=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,c,u){let f=(o-r)/l-(a-r)/(l+c)+(a-o)/c,d=(a-o)/c-(h-o)/(c+u)+(h-a)/u;f*=c,d*=c,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Fp=new k,Op=new k,af=new Jf,lf=new Jf,cf=new Jf,gs=class extends Ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:(Op.subVectors(s[0],s[1]).add(s[0]),l=Op);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Fp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),af.initNonuniformCatmullRom(l.x,u.x,f.x,c.x,m,S,g),lf.initNonuniformCatmullRom(l.y,u.y,f.y,c.y,m,S,g),cf.initNonuniformCatmullRom(l.z,u.z,f.z,c.z,m,S,g)}else this.curveType==="catmullrom"&&(af.initCatmullRom(l.x,u.x,f.x,c.x,this.tension),lf.initCatmullRom(l.y,u.y,f.y,c.y,this.tension),cf.initCatmullRom(l.z,u.z,f.z,c.z,this.tension));return i.set(af.calc(h),lf.calc(h),cf.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,h=n*a;return(2*t-2*i+r+o)*h+(-3*t+3*i-2*r-o)*a+r*n+t}function X1(n,e){let t=1-n;return t*t*e}function $1(n,e){return 2*(1-n)*n*e}function q1(n,e){return n*n*e}function Da(n,e,t,i){return X1(n,e)+$1(n,t)+q1(n,i)}function Y1(n,e){let t=1-n;return t*t*t*e}function Z1(n,e){let t=1-n;return 3*t*t*n*e}function J1(n,e){return 3*(1-n)*n*n*e}function K1(n,e){return n*n*n*e}function Na(n,e,t,i,s){return Y1(n,e)+Z1(n,t)+J1(n,i)+K1(n,s)}var ja=class extends Ni{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(e,s.x,r.x,o.x,a.x),Na(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends Ni{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(e,s.x,r.x,o.x,a.x),Na(e,s.y,r.y,o.y,a.y),Na(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Ni{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Ni{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Ni{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Da(e,s.x,r.x,o.x),Da(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends Ni{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Da(e,s.x,r.x,o.x),Da(e,s.y,r.y,o.y),Da(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bp(a,h.x,l.x,c.x,u.x),Bp(a,h.y,l.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:gs,CubicBezierCurve:ja,CubicBezierCurve3:$c,EllipseCurve:$o,LineCurve:Qa,LineCurve3:qc,QuadraticBezierCurve:el,QuadraticBezierCurve3:Er,SplineCurve:eo}),Zc=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],h=a.getLength(),l=h===0?0:1-o/h;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let l=0;l<h.length;l++){let c=h[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tl=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qa(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new el(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ja(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new eo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,s,r,o,a,h),this}absellipse(e,t,i,s,r,o,a,h){let l=new $o(e,t,i,s,r,o,a,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qo=class extends tl{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new tl().fromJSON(s))}return this}};function j1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Fm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,h,l;if(i&&(r=ix(n,e,r,t)),n.length>80*t){a=n[0],h=n[1];let c=a,u=h;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<h&&(h=m),d>c&&(c=d),m>u&&(u=m)}l=Math.max(c-a,u-h),l=l!==0?32767/l:0}return nl(r,o,t,a,h,l,0),o}function Fm(n,e,t,i,s){let r;if(s===px(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=zp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=zp(o/i|0,n[o],n[o+1],r);return r&&Yo(r,r.next)&&(sl(r),r=r.next),r}function to(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Yo(t,t.next)||xn(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function nl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&lx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let h=n.prev,l=n.next;if(r?ex(n,i,s,r):Q1(n)){e.push(h.i,n.i,l.i),sl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=tx(to(n),e),nl(n,e,t,i,s,r,2)):o===2&&nx(n,e,t,i,s,r):nl(to(n),e,t,i,s,r,1);break}}}function Q1(n){let e=n.prev,t=n,i=n.next;if(xn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,h=t.y,l=i.y,c=Math.min(s,r,o),u=Math.min(a,h,l),f=Math.max(s,r,o),d=Math.max(a,h,l),m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=u&&m.y<=d&&Pa(s,a,r,h,o,l,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ex(n,e,t,i){let s=n.prev,r=n,o=n.next;if(xn(s,r,o)>=0)return!1;let a=s.x,h=r.x,l=o.x,c=s.y,u=r.y,f=o.y,d=Math.min(a,h,l),m=Math.min(c,u,f),S=Math.max(a,h,l),g=Math.max(c,u,f),p=xf(d,m,e,t,i),v=xf(S,g,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=v;){if(b.x>=d&&b.x<=S&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Pa(a,c,h,u,l,f,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=S&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pa(a,c,h,u,l,f,_.x,_.y)&&xn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=S&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Pa(a,c,h,u,l,f,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=S&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pa(a,c,h,u,l,f,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Yo(i,s)&&Bm(i,t,t.next,s)&&il(i,s)&&il(s,i)&&(e.push(i.i,t.i,s.i),sl(t),sl(t.next),t=n=s),t=t.next}while(t!==n);return to(t)}function nx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ux(o,a)){let h=zm(o,a);o=to(o,o.next),h=to(h,h.next),nl(o,e,t,i,s,r,0),nl(h,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ix(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,h=r<o-1?e[r+1]*i:n.length,l=Fm(n,a,h,i,!1);l===l.next&&(l.steiner=!0),s.push(hx(l))}s.sort(sx);for(let r=0;r<s.length;r++)t=rx(s[r],t);return t}function sx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function rx(n,e){let t=ox(n,e);if(!t)return e;let i=zm(t,n);return to(i,i.next),to(t,t.next)}function ox(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Yo(n,t))return t;do{if(Yo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,h=o.x,l=o.y,c=1/0;t=o;do{if(i>=t.x&&t.x>=h&&i!==t.x&&Om(s<l?i:r,s,h,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);il(t,n)&&(u<c||u===c&&(t.x>o.x||t.x===o.x&&ax(o,t)))&&(o=t,c=u)}t=t.next}while(t!==a);return o}function ax(n,e){return xn(n.prev,n,e.prev)<0&&xn(e.next,n,n.next)<0}function lx(n,e,t,i){let s=n;do s.z===0&&(s.z=xf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cx(s)}function cx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function xf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Om(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Pa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Om(n,e,t,i,s,r,o,a)}function ux(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fx(n,e)&&(il(n,e)&&il(e,n)&&dx(n,e)&&(xn(n.prev,n,e.prev)||xn(n,e.prev,e))||Yo(n,e)&&xn(n.prev,n,n.next)>0&&xn(e.prev,e,e.next)>0)}function xn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Yo(n,e){return n.x===e.x&&n.y===e.y}function Bm(n,e,t,i){let s=Ec(xn(n,e,t)),r=Ec(xn(n,e,i)),o=Ec(xn(t,i,n)),a=Ec(xn(t,i,e));return!!(s!==r&&o!==a||s===0&&wc(n,t,e)||r===0&&wc(n,i,e)||o===0&&wc(t,n,i)||a===0&&wc(t,e,i))}function wc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ec(n){return n>0?1:n<0?-1:0}function fx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function il(n,e){return xn(n.prev,n,n.next)<0?xn(n,e,n.next)>=0&&xn(n,n.prev,e)>=0:xn(n,e,n.prev)<0||xn(n,n.next,e)<0}function dx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zm(n,e){let t=vf(n.i,n.x,n.y),i=vf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zp(n,e,t,i){let s=vf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function px(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yf=class{static triangulate(e,t,i=2){return j1(e,t,i)}},Kr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Hp(e),Gp(i,e);let o=e.length;t.forEach(Hp);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Gp(i,t[h]);let a=yf.triangulate(i,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}};function Hp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var rl=class n extends qt{constructor(e=new qo([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let h=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mx,b,_=!1,w,E,M,x;if(p){b=p.getSpacedPoints(c),_=!0,f=!1;let te=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(c,te),E=new k,M=new k,x=new k}f||(g=0,d=0,m=0,S=0);let T=a.extractPoints(l),y=T.shape,A=T.holes;if(!Kr.isClockWise(y)){y=y.reverse();for(let te=0,ie=A.length;te<ie;te++){let he=A[te];Kr.isClockWise(he)&&(A[te]=he.reverse())}}function L(te){let he=10000000000000001e-36,Me=te[0];for(let we=1;we<=te.length;we++){let ve=we%te.length,oe=te[ve],Be=oe.x-Me.x,re=oe.y-Me.y,_e=Be*Be+re*re,N=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Me.x),Math.abs(Me.y)),nt=he*N*N;if(_e<=nt){te.splice(ve,1),we--;continue}Me=oe}}L(y),A.forEach(L);let P=A.length,z=y;for(let te=0;te<P;te++){let ie=A[te];y=y.concat(ie)}function G(te,ie,he){return ie||pt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ie,he)}let V=y.length;function H(te,ie,he){let Me,we,ve,oe=te.x-ie.x,Be=te.y-ie.y,re=he.x-te.x,_e=he.y-te.y,N=oe*oe+Be*Be,nt=oe*_e-Be*re;if(Math.abs(nt)>Number.EPSILON){let Ue=Math.sqrt(N),rt=Math.sqrt(re*re+_e*_e),ye=ie.x-Be/Ue,dt=ie.y+oe/Ue,qe=he.x-_e/rt,ut=he.y+re/rt,D=((qe-ye)*_e-(ut-dt)*re)/(oe*_e-Be*re);Me=ye+oe*D-te.x,we=dt+Be*D-te.y;let R=Me*Me+we*we;if(R<=2)return new be(Me,we);ve=Math.sqrt(R/2)}else{let Ue=!1;oe>Number.EPSILON?re>Number.EPSILON&&(Ue=!0):oe<-Number.EPSILON?re<-Number.EPSILON&&(Ue=!0):Math.sign(Be)===Math.sign(_e)&&(Ue=!0),Ue?(Me=-Be,we=oe,ve=Math.sqrt(N)):(Me=oe,we=Be,ve=Math.sqrt(N/2))}return new be(Me/ve,we/ve)}let F=[];for(let te=0,ie=z.length,he=ie-1,Me=te+1;te<ie;te++,he++,Me++)he===ie&&(he=0),Me===ie&&(Me=0),F[te]=H(z[te],z[he],z[Me]);let $=[],q,ge=F.concat();for(let te=0,ie=P;te<ie;te++){let he=A[te];q=[];for(let Me=0,we=he.length,ve=we-1,oe=Me+1;Me<we;Me++,ve++,oe++)ve===we&&(ve=0),oe===we&&(oe=0),q[Me]=H(he[Me],he[ve],he[oe]);$.push(q),ge=ge.concat(q)}let Ae;if(g===0)Ae=Kr.triangulateShape(z,A);else{let te=[],ie=[];for(let he=0;he<g;he++){let Me=he/g,we=d*Math.cos(Me*Math.PI/2),ve=m*Math.sin(Me*Math.PI/2)+S;for(let oe=0,Be=z.length;oe<Be;oe++){let re=G(z[oe],F[oe],ve);O(re.x,re.y,-we),Me===0&&te.push(re)}for(let oe=0,Be=P;oe<Be;oe++){let re=A[oe];q=$[oe];let _e=[];for(let N=0,nt=re.length;N<nt;N++){let Ue=G(re[N],q[N],ve);O(Ue.x,Ue.y,-we),Me===0&&_e.push(Ue)}Me===0&&ie.push(_e)}}Ae=Kr.triangulateShape(te,ie)}let Y=Ae.length,xe=m+S;for(let te=0;te<V;te++){let ie=f?G(y[te],ge[te],xe):y[te];_?(M.copy(w.normals[0]).multiplyScalar(ie.x),E.copy(w.binormals[0]).multiplyScalar(ie.y),x.copy(b[0]).add(M).add(E),O(x.x,x.y,x.z)):O(ie.x,ie.y,0)}for(let te=1;te<=c;te++)for(let ie=0;ie<V;ie++){let he=f?G(y[ie],ge[ie],xe):y[ie];_?(M.copy(w.normals[te]).multiplyScalar(he.x),E.copy(w.binormals[te]).multiplyScalar(he.y),x.copy(b[te]).add(M).add(E),O(x.x,x.y,x.z)):O(he.x,he.y,u/c*te)}for(let te=g-1;te>=0;te--){let ie=te/g,he=d*Math.cos(ie*Math.PI/2),Me=m*Math.sin(ie*Math.PI/2)+S;for(let we=0,ve=z.length;we<ve;we++){let oe=G(z[we],F[we],Me);O(oe.x,oe.y,u+he)}for(let we=0,ve=A.length;we<ve;we++){let oe=A[we];q=$[we];for(let Be=0,re=oe.length;Be<re;Be++){let _e=G(oe[Be],q[Be],Me);_?O(_e.x,_e.y+b[c-1].y,b[c-1].x+he):O(_e.x,_e.y,u+he)}}}Re(),Pe();function Re(){let te=s.length/3;if(f){let ie=0,he=V*ie;for(let Me=0;Me<Y;Me++){let we=Ae[Me];pe(we[2]+he,we[1]+he,we[0]+he)}ie=c+g*2,he=V*ie;for(let Me=0;Me<Y;Me++){let we=Ae[Me];pe(we[0]+he,we[1]+he,we[2]+he)}}else{for(let ie=0;ie<Y;ie++){let he=Ae[ie];pe(he[2],he[1],he[0])}for(let ie=0;ie<Y;ie++){let he=Ae[ie];pe(he[0]+V*c,he[1]+V*c,he[2]+V*c)}}i.addGroup(te,s.length/3-te,0)}function Pe(){let te=s.length/3,ie=0;U(z,ie),ie+=z.length;for(let he=0,Me=A.length;he<Me;he++){let we=A[he];U(we,ie),ie+=we.length}i.addGroup(te,s.length/3-te,1)}function U(te,ie){let he=te.length;for(;--he>=0;){let Me=he,we=he-1;we<0&&(we=te.length-1);for(let ve=0,oe=c+g*2;ve<oe;ve++){let Be=V*ve,re=V*(ve+1),_e=ie+Me+Be,N=ie+we+Be,nt=ie+we+re,Ue=ie+Me+re;le(_e,N,nt,Ue)}}}function O(te,ie,he){h.push(te),h.push(ie),h.push(he)}function pe(te,ie,he){de(te),de(ie),de(he);let Me=s.length/3,we=v.generateTopUV(i,s,Me-3,Me-2,Me-1);ee(we[0]),ee(we[1]),ee(we[2])}function le(te,ie,he,Me){de(te),de(ie),de(Me),de(ie),de(he),de(Me);let we=s.length/3,ve=v.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);ee(ve[0]),ee(ve[1]),ee(ve[3]),ee(ve[1]),ee(ve[2]),ee(ve[3])}function de(te){s.push(h[te*3+0]),s.push(h[te*3+1]),s.push(h[te*3+2])}function ee(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yc[s.type]().fromJSON(s)),new n(i,e.options)}},mx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],h=e[i*3+1],l=e[s*3],c=e[s*3+1];return[new be(r,o),new be(a,h),new be(l,c)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],h=e[t*3+2],l=e[i*3],c=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],S=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-c)<Math.abs(o-l)?[new be(o,1-h),new be(l,1-u),new be(f,1-m),new be(S,1-p)]:[new be(a,1-h),new be(c,1-u),new be(d,1-m),new be(g,1-p)]}};function gx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ol=class n extends Ja{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},al=class n extends qt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);let r=[],o=[],a=[],h=[],l=[],c=1/t,u=new k,f=new be,d=new k,m=new k,S=new k,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,S.copy(d),d.normalize(),h.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),h.push(S.x,S.y,S.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),h.push(d.x,d.y,d.z),S.copy(m)}for(let v=0;v<=t;v++){let b=i+v*c*s,_=Math.sin(b),w=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);let M=h[3*E+0]*_,x=h[3*E+1],T=h[3*E+0]*w;l.push(M,x,T)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let _=b+v*e.length,w=_,E=_+e.length,M=_+e.length+1,x=_+1;r.push(w,E,x),r.push(M,x,E)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),h=Math.floor(s),l=a+1,c=h+1,u=e/a,f=t/h,d=[],m=[],S=[],g=[];for(let p=0;p<c;p++){let v=p*f-o;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-v,0),S.push(0,0,1),g.push(b/a),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let v=0;v<a;v++){let b=v+l*p,_=v+l*(p+1),w=v+1+l*(p+1),E=v+1+l*p;d.push(b,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ll=class n extends qt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],h=[],l=[],c=[],u=e,f=(t-e)/s,d=new k,m=new be;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),h.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,c.push(m.x,m.y)}u+=f}for(let S=0;S<s;S++){let g=S*(i+1);for(let p=0;p<i;p++){let v=p+g,b=v,_=v+i+1,w=v+i+2,E=v+1;a.push(b,_,E),a.push(_,w,E)}}this.setIndex(a),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wt=class n extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),l=0,c=[],u=new k,f=new k,d=[],m=[],S=[],g=[];for(let p=0;p<=i;p++){let v=[],b=p/i,_=o+b*a,w=e*Math.cos(_),E=Math.sqrt(e*e-w*w),M=0;p===0&&o===0?M=.5/t:p===i&&h===Math.PI&&(M=-.5/t);for(let x=0;x<=t;x++){let T=x/t,y=s+T*r;u.x=-E*Math.cos(y),u.y=w,u.z=E*Math.sin(y),m.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),g.push(T+M,1-b),v.push(l++)}c.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let b=c[p][v+1],_=c[p][v],w=c[p+1][v],E=c[p+1][v+1];(p!==0||o>0)&&d.push(b,_,E),(p!==i-1||h<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class n extends qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let h=[],l=[],c=[],u=[],f=new k,d=new k,m=new k;for(let S=0;S<=i;S++){let g=o+S/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),c.push(m.x,m.y,m.z),u.push(p/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let p=(s+1)*S+g-1,v=(s+1)*(S-1)+g-1,b=(s+1)*(S-1)+g,_=(s+1)*S+g;h.push(p,v,_),h.push(v,b,_)}this.setIndex(h),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xs=class n extends qt{constructor(e=new Er(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,h=new k,l=new be,c=new k,u=[],f=[],d=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function S(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),p()}function g(b){c=e.getPointAt(b/t,c);let _=o.normals[b],w=o.binormals[b];for(let E=0;E<=s;E++){let M=E/s*Math.PI*2,x=Math.sin(M),T=-Math.cos(M);h.x=T*_.x+x*w.x,h.y=T*_.y+x*w.y,h.z=T*_.z+x*w.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=c.x+i*h.x,a.y=c.y+i*h.y,a.z=c.z+i*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),E=(s+1)*b+(_-1),M=(s+1)*b+_,x=(s+1)*(b-1)+_;m.push(w,E,x),m.push(E,M,x)}}function v(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ho(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Vp(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ni(n){let e={};for(let t=0;t<n.length;t++){let i=ho(n[t]);for(let s in i)e[s]=i[s]}return e}function Vp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Hm={clone:ho,merge:ni},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mn=class extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cl=class extends Es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kc=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends Tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pf:r=e,a=2*t-i;break;case mf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case pf:o=e,h=2*i-t;break;case mf:o=1,h=i+s[1]-s[0];break;default:o=e-1,h=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),S=m*m,g=S*m,p=-f*g+2*f*S-f*m,v=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*S+.5*m,_=d*g-d*S;for(let w=0;w!==a;++w)r[w]=p*o[c+w]+v*o[l+w]+b*o[h+w]+_*o[u+w];return r}},eh=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=(i-t)/(s-t),u=1-c;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[h+f]*c;return r}},th=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nh=class extends Tr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(i-t)/(s-t),S=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*S+o[h+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let S=o[l+m],g=o[h+m],p=d*f+m*2,v=u[p],b=u[p+1],_=e*f+m*2,w=c[_],E=c[_+1],M=bx(i,t,v,w,s);r[m]=Gm(M,S,b,E,g)}return r}};function Gm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _x(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function bx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Gm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let h=_x(r,e,t,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var ki=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Tc(e.settings)&&(i.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ka:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break;case ff:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return ff}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Tc(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Tc(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){pt("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){pt("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&l1(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(s)h=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let S=t[u+m];if(S!==t[f+m]||S!==t[d+m]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,h=o*i,l=0;l!==i;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Bc;var Ar=class extends ki{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ka;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};ih.prototype.ValueTypeName="color";var sh=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};sh.prototype.ValueTypeName="number";var rh=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-t)/(s-t),l=e*a;for(let c=l+a;l!==c;l+=4)ai.slerpFlat(r,0,o,l-a,o,l,h);return r}},hl=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ki{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=ka;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};oh.prototype.ValueTypeName="vector";var ah=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vm=new ah,lh=class{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var hf=new bt,$p=new k,qp=new k,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$p.setFromMatrixPosition(e.matrixWorld),t.position.copy($p),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new k,Rc=new ai,Ms=new k,dl=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Rc,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ac,Rc,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,Ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_r=new k,Yp=new be,Zp=new be,$n=class extends dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,Zp),t.subVectors(Zp,Yp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*i/l,s*=o.width/h,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _f=class extends fl{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}},pl=class extends ul{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},no=class extends dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bf=class extends fl{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ml=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var No=-90,ko=1,Zo=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(No,ko,e,t);s.layers=this.layers,this.add(s);let r=new $n(No,ko,e,t);r.layers=this.layers,this.add(r);let o=new $n(No,ko,e,t);o.layers=this.layers,this.add(o);let a=new $n(No,ko,e,t);a.layers=this.layers,this.add(a);let h=new $n(No,ko,e,t);h.layers=this.layers,this.add(h);let l=new $n(No,ko,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ch=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jf="\\[\\]\\.:\\/",Mx=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",Sx="[^"+jf.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",Qf),Ex=/(WCOD+)?/.source.replace("WCOD",Sx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),Rx=new RegExp("^"+wx+Ex+Tx+Ax+"$"),Cx=["material","materials","bones","map"],Mf=class{constructor(e,t,i){let s=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(e){let t=Rx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=i(a.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Mf;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Sf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ed(n,e,t,i){let s=Px(i);switch(t){case zf:return n*e;case xh:return n*e/s.components*s.byteLength;case vh:return n*e/s.components*s.byteLength;case Pr:return n*e*2/s.components*s.byteLength;case yh:return n*e*2/s.components*s.byteLength;case Hf:return n*e*3/s.components*s.byteLength;case Ki:return n*e*4/s.components*s.byteLength;case _h:return n*e*4/s.components*s.byteLength;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _l:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:case wh:return Math.max(n,16)*Math.max(e,8)/4;case bh:case Sh:return Math.max(n,8)*Math.max(e,8)/2;case Eh:case Th:case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ah:case Ml:case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xh:case $h:case qh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yh:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sl:case Jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Px(n){switch(n){case Si:case Uf:return{byteLength:1,components:1};case jo:case Ff:case Oi:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Ui:case ph:case Fi:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function u0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fx(n){let e=new WeakMap;function t(a,h){let l=a.array,c=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(h,f),n.bufferData(h,l,c),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,h,l){let c=h.array,u=h.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,c);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],S=u[d];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++f,u[f]=S)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let S=u[d];n.bufferSubData(l,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(n.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,lv=`vec3 transformedNormal = objectNormal;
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
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,kv=`uniform sampler2D dfgLUT;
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
}`,Uv=`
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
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
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Wy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:Hx,alphatest_fragment:Gx,alphatest_pars_fragment:Vx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:$x,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:Zx,bsdfs:Jx,iridescence_fragment:Kx,bumpmap_pars_fragment:jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:lv,displacementmap_pars_vertex:cv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Cv,envmap_vertex:yv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Nv,lights_physical_pars_fragment:kv,lights_fragment_begin:Uv,lights_fragment_maps:Fv,lights_fragment_end:Ov,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Vv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:$v,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Jv,morphcolor_vertex:Kv,morphnormal_vertex:jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ey,normal_fragment_begin:ty,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:fy,premultiplied_alpha_fragment:dy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:by,shadowmask_pars_fragment:My,skinbase_vertex:Sy,skinning_pars_vertex:wy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ly,uv_pars_fragment:Dy,uv_pars_vertex:Ny,uv_vertex:ky,worldpos_vertex:Uy,background_vert:Fy,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:zy,cube_vert:Hy,cube_frag:Gy,depth_vert:Vy,depth_frag:Wy,distance_vert:Xy,distance_frag:$y,equirect_vert:qy,equirect_frag:Yy,linedashed_vert:Zy,linedashed_frag:Jy,meshbasic_vert:Ky,meshbasic_frag:jy,meshlambert_vert:Qy,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:f_,shadow_vert:d_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Ge={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Cs={basic:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ni([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ni([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ni([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ni([Ge.points,Ge.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ni([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ni([Ge.common,Ge.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ni([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ni([Ge.sprite,Ge.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:ni([Ge.common,Ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:ni([Ge.lights,Ge.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Cs.physical={uniforms:ni([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var jh={r:0,b:0,g:0},x_=new bt,f0=new mt;f0.set(-1,0,0,0,1,0,0,0,1);function v_(n,e,t,i,s,r){let o=new Xe(0),a=s===!0?0:1,h,l,c=null,u=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(v){let b=!1,_=d(v);_===null?g(o,a):_&&_.isColor&&(g(_,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,b){let _=d(b);_&&_.isCubeTexture?(l===void 0&&(l=new Mt(new ot(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ho(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f0),l.material.toneMapped=Nt.getTransfer(_.colorSpace)!==$t,(c!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Mt(new Bt(2,2),new Gn({name:"BackgroundMaterial",uniforms:ho(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(_.colorSpace)!==$t,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function g(v,b){v.getRGB(jh,Kf(n)),t.buffers.color.setClear(jh.r,jh.g,jh.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:S,dispose:p}}function y_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(A,I,L,P,z){let G=!1,V=u(A,P,L,I);r!==V&&(r=V,l(r.object)),G=d(A,P,L,z),G&&m(A,P,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(A,I,L,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function h(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function c(A){return n.deleteVertexArray(A)}function u(A,I,L,P){let z=P.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let V=A.isInstancedMesh===!0?A.id:0,H=G[V];H===void 0&&(H={},G[V]=H);let F=H[L.id];F===void 0&&(F={},H[L.id]=F);let $=F[z];return $===void 0&&($=f(h()),F[z]=$),$}function f(A){let I=[],L=[],P=[];for(let z=0;z<t;z++)I[z]=0,L[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,I,L,P){let z=r.attributes,G=I.attributes,V=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let q=z[F],ge=G[F];if(ge===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(ge=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(ge=A.instanceColor)),q===void 0||q.attribute!==ge||ge&&q.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function m(A,I,L,P){let z={},G=I.attributes,V=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let q=G[F];q===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let ge={};ge.attribute=q,q&&q.data&&(ge.data=q.data),z[F]=ge,V++}r.attributes=z,r.attributesNum=V,r.index=P}function S(){let A=r.newAttributes;for(let I=0,L=A.length;I<L;I++)A[I]=0}function g(A){p(A,0)}function p(A,I){let L=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;L[A]=1,P[A]===0&&(n.enableVertexAttribArray(A),P[A]=1),z[A]!==I&&(n.vertexAttribDivisor(A,I),z[A]=I)}function v(){let A=r.newAttributes,I=r.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==A[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function b(A,I,L,P,z,G,V){V===!0?n.vertexAttribIPointer(A,I,L,z,G):n.vertexAttribPointer(A,I,L,P,z,G)}function _(A,I,L,P){S();let z=P.attributes,G=L.getAttributes(),V=I.defaultAttributeValues;for(let H in G){let F=G[H];if(F.location>=0){let $=z[H];if($===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),$!==void 0){let q=$.normalized,ge=$.itemSize,Ae=e.get($);if(Ae===void 0)continue;let Y=Ae.buffer,xe=Ae.type,Re=Ae.bytesPerElement,Pe=xe===n.INT||xe===n.UNSIGNED_INT||$.gpuType===ph;if($.isInterleavedBufferAttribute){let U=$.data,O=U.isInterleavedBuffer===!0?U.stride:U.itemSize,pe=$.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)p(F.location+le,U.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let le=0;le<F.locationSize;le++)g(F.location+le);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let le=0;le<F.locationSize;le++)b(F.location+le,ge/F.locationSize,xe,q,O*Re,(pe+ge/F.locationSize*le)*Re,Pe)}else{if($.isInstancedBufferAttribute){for(let U=0;U<F.locationSize;U++)p(F.location+U,$.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let U=0;U<F.locationSize;U++)g(F.location+U);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let U=0;U<F.locationSize;U++)b(F.location+U,ge/F.locationSize,xe,q,ge*Re,ge/F.locationSize*U*Re,Pe)}}else if(V!==void 0){let q=V[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}v()}function w(){T();for(let A in i){let I=i[A];for(let L in I){let P=I[L];for(let z in P){let G=P[z];for(let V in G)c(G[V].object),delete G[V];delete P[z]}}delete i[A]}}function E(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let L in I){let P=I[L];for(let z in P){let G=P[z];for(let V in G)c(G[V].object),delete G[V];delete P[z]}}delete i[A.id]}function M(A){for(let I in i){let L=i[I];for(let P in L){let z=L[P];if(z[A.id]===void 0)continue;let G=z[A.id];for(let V in G)c(G[V].object),delete G[V];delete z[A.id]}}}function x(A){for(let I in i){let L=i[I],P=A.isInstancedMesh===!0?A.id:0,z=L[P];if(z!==void 0){for(let G in z){let V=z[G];for(let H in V)c(V[H].object),delete V[H];delete z[G]}delete L[P],Object.keys(L).length===0&&delete i[I]}}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:M,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function __(n,e,t){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),t.update(l,i,1)}function o(h,l,c){c!==0&&(n.drawArraysInstanced(i,h,l,c),t.update(l,i,c))}function a(h,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,c);let f=0;for(let d=0;d<c;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ki&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let x=M===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Si&&M!==Fi&&!x&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=h(l);c!==l&&(lt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:E}}function M_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fs,a=new mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=c(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):l();else{let v=r?0:i,b=v*4,_=p.clippingState||null;h.value=_,_=c(m,f,b,d);for(let w=0;w!==b;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,f,d,m){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=h.value,m!==!0||g===null){let p=d+S*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==S;++b,_+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Al=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ro});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Js&&(t.minFilter=qn),new Zo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Wm=256,S_=3,w_=20,d0=256,p0=16,E_=3,T_=new k,A_=new Xe,Lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zo(1,10,null),this._boxMesh=new Mt(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=T_}=r,h=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,f=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,S=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(e.background=h.getClearColor(A_));let g=new Zo(i,s,c);return g.position.copy(a),g.update(h,e),h.autoClear=u,h.autoClearColor=f,h.autoClearDepth=d,h.autoClearStencil=m,e.background=S,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wm,Yf(e))}_fromTexture(e,t){e.mapping===lo||e.mapping===Ko?this._setSize(e.image.length===0?Wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Xm(e,!1,!1),i=Math.log2(e)-S_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lo||e.mapping===Ko?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/p0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-E_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(d0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Xm(n,e,t){return new Al(n,{minFilter:Js,generateMipmaps:e,type:Oi,colorSpace:Ua,depthBuffer:t})}function Rl(n,e,t){return new Gn({name:n,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Dn,blending:ro,depthTest:!1,depthWrite:!1})}function R_(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function C_(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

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
	`)}function P_(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function $m(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uh||d===fh)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let S=new Al(m.height);return S.fromEquirectangularTexture(n,f),e.set(f,S),f.addEventListener("dispose",l),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===uh||d===fh,S=d===lo||d===Ko;if(m||S){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Lr(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||S&&v&&h(v)?(i===null&&(i=new Lr(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function a(f,d){return d===uh?f.mapping=lo:d===fh&&(f.mapping=Ko),f}function h(f){let d=0,m=6;for(let S=0;S<m;S++)f[S]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function L_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jr("WebGLRenderer: "+i+" extension not supported."),s}}}function D_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){h(m.target)}function h(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function c(m){let S=m.attributes;for(let g in S)e.update(S[g],n.ARRAY_BUFFER)}function u(m){let S=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=S!==null?S.array.length:g.array.length/3-1,b=g.count>=65535?Va:Ga,_=new b(Math.ceil(v/3)*6,1),w=_.array;if(S!==null){let M=S.array;p=S.version;for(let x=0,T=0;x<v;x+=3){let y=M[x+0],A=M[x+1],I=M[x+2];w[T++]=y,w[T++]=A,w[T++]=A,w[T++]=I,w[T++]=I,w[T++]=y}}else{p=g.version;for(let M=0,x=0;M<v;M+=3){let T=M+0,y=M+1,A=M+2;w[x++]=T,w[x++]=y,w[x++]=y,w[x++]=A,w[x++]=A,w[x++]=T}}_.version=p;let E=r.get(m);E&&e.remove(E),r.set(m,_)}function f(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let S=s[m].deref();S!==void 0&&h(S)}}return{get:l,update:c,getWireframeAttribute:f,dispose:d}}function N_(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function h(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function c(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let S=0;for(let g=0;g<d;g++)S+=f[g];t.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=c}function k_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function U_(n,e,t){let i=new WeakMap,s=new Zt;function r(o,a,h){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),S===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*u),M=new Ba(E,_,w,u);M.type=Fi,M.needsUpdate=!0;let x=b*4;for(let y=0;y<u;y++){let A=g[y],I=p[y],L=v[y],P=_*w*4*y;for(let z=0;z<A.count;z++){let G=z*x;d===!0&&(s.fromBufferAttribute(A,z),E[P+G+0]=s.x,E[P+G+1]=s.y,E[P+G+2]=s.z,E[P+G+3]=0),m===!0&&(s.fromBufferAttribute(I,z),E[P+G+4]=s.x,E[P+G+5]=s.y,E[P+G+6]=s.z,E[P+G+7]=0),S===!0&&(s.fromBufferAttribute(L,z),E[P+G+8]=s.x,E[P+G+9]=s.y,E[P+G+10]=s.z,E[P+G+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new be(_,w)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<l.length;S++)d+=l[S];let m=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",l)}h.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function F_(n,e,t,i,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var O_={[Cf]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[If]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Lf]:"CUSTOM_TONE_MAPPING"};function B_(n,e,t,i,s,r){let o=new ci(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,l=null,c=new qt;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(c,u),d=new no(-1,1,1,-1,0,1),m=null,S=null,g=!1,p,v=null,b=[],_=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),h!==null&&h.setSize(w,E);for(let M=0;M<b.length;M++){let x=b[M];x.setSize&&x.setSize(w,E)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let E=o.width,M=o.height;b.length>0&&a===null&&(a=new ci(E,M,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),h=new ci(E,M,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&b.some(T=>T.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&l===null&&(l=new ms(E,M),r===!0&&(l.format=Ks,l.type=co)),o.dispose(),o.depthTexture=x?l:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let T=0;T<b.length;T++){let y=b[T];y.setSize&&y.setSize(E,M),x&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(l)}},this.begin=function(w,E){if(g||w.toneMapping===As&&b.length===0)return!1;if(v=E,E!==null){let M=E.width,x=E.height;(o.width!==M||o.height!==x)&&this.setSize(M,x)}return _===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=As,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=p,g=!0;let M=o,x=a;for(let T=0;T<b.length;T++){let y=b[T];y.enabled!==!1&&(y.render(w,x,M,E),y.needsSwap!==!1&&(M=x,x=x===a?h:a))}if(m!==w.outputColorSpace||S!==w.toneMapping){m=w.outputColorSpace,S=w.toneMapping,u.defines={},Nt.getTransfer(m)===$t&&(u.defines.SRGB_TRANSFER="");let T=O_[S];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(v),w.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var m0=new li,g0=new ms(1,1),x0=new Ya(1),v0=new Ba,y0=new Gc,_0=new $a,Ym=[],Zm=[],Jm=new Float32Array(16),Km=new Float32Array(9),jm=new Float32Array(4);function ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eu(n,e){let t=Zm[e];t===void 0&&(t=new Int32Array(e),Zm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function W_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(Nn(t,i))return;jm.set(i),n.uniformMatrix2fv(this.addr,!1,jm),kn(t,i)}}function X_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(Nn(t,i))return;Km.set(i),n.uniformMatrix3fv(this.addr,!1,Km),kn(t,i)}}function $_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(Nn(t,i))return;Jm.set(i),n.uniformMatrix4fv(this.addr,!1,Jm),kn(t,i)}}function q_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function tu(n){return n.version===0&&(n.compareFunction=Wf,n.needsUpdate=!0),n}function t2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tu(g0):r=m0,t.setTexture2D(e||r,s)}function n2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||y0,s)}function i2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tu(x0):r=_0,t.setTextureCube(e||r,s)}function s2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||v0,s)}function r2(n){switch(n){case 5126:return z_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return $_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function o2(n,e){n.uniform1fv(this.addr,e)}function a2(n,e){let t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function l2(n,e){let t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function c2(n,e){let t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function h2(n,e){let t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u2(n,e){let t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function f2(n,e){let t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function d2(n,e){n.uniform1iv(this.addr,e)}function p2(n,e){n.uniform2iv(this.addr,e)}function m2(n,e){n.uniform3iv(this.addr,e)}function g2(n,e){n.uniform4iv(this.addr,e)}function x2(n,e){n.uniform1uiv(this.addr,e)}function v2(n,e){n.uniform2uiv(this.addr,e)}function y2(n,e){n.uniform3uiv(this.addr,e)}function _2(n,e){n.uniform4uiv(this.addr,e)}function b2(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tu(g0):o=m0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function M2(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||y0,r[o])}function S2(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tu(x0):o=_0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function w2(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Nn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||v0,r[o])}function E2(n){switch(n){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return x2;case 36294:return v2;case 36295:return y2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return w2}}var id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=r2(t.type)}},sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E2(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function Qm(n,e){n.seq.push(e),n.map[e.id]=e}function T2(n,e,t){let i=n.name,s=i.length;for(td.lastIndex=0;;){let r=td.exec(i),o=td.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){Qm(t,l===void 0?new id(a,n,e):new sd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new rd(a),Qm(t,u)),t=u}}}var Qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);T2(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function e0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var A2=37297,R2=0;function C2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var t0=new mt;function P2(n){Nt._getMatrix(t0,Nt.workingColorSpace,n);let e=`mat3( ${t0.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function n0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+C2(n.getShaderSource(e),a)}else return r}function I2(n,e){let t=P2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L2={[Cf]:"Linear",[Pf]:"Reinhard",[If]:"Cineon",[ao]:"ACESFilmic",[Df]:"AgX",[Nf]:"Neutral",[Lf]:"Custom"};function D2(n,e){let t=L2[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new k;function N2(){Nt.getLuminanceCoefficients(Qh);let n=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function U2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Tl(n){return n!==""}function i0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(n){return n.replace(O2,B2)}function B2(n,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return od(t)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(n){return n.replace(z2,H2)}function H2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var G2={[so]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};function V2(n){return G2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W2={[Ko]:"ENVMAP_MODE_REFRACTION"};function X2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $2={[hh]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function q2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$2[n.combine]||"ENVMAP_BLENDING_NONE"}function Y2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=V2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=X2(t),u=q2(t),f=k2(t),d=U2(r),m=s.createProgram(),S,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(S=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),g=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?Et.tonemapping_pars_fragment:"",t.toneMapping!==As?D2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,I2("linearToOutputTexel",t.outputColorSpace),N2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),o=od(o),o=i0(o,t),o=s0(o,t),a=od(a),a=i0(a,t),a=s0(a,t),o=r0(o),a=r0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+S+o,b=p+g+a,_=e0(s,s.VERTEX_SHADER,v),w=e0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(y){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(w)||"",P=A.trim(),z=I.trim(),G=L.trim(),V=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,w);else{let F=n0(s,_,"vertex"),$=n0(s,w,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+P+`
`+F+`
`+$)}else P!==""?lt("WebGLProgram: Program Info Log:",P):(z===""||G==="")&&(H=!1);H&&(y.diagnostics={runnable:V,programLog:P,vertexShader:{log:z,prefix:S},fragmentShader:{log:G,prefix:g}})}s.deleteShader(_),s.deleteShader(w),M=new Qo(s,m),x=F2(s,m)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,A2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var Z2=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ld(e),t.set(e,i)),i}},ld=class{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}};function J2(n){return n===Pr||n===Ml||n===Sl}function K2(n,e,t,i,s,r){let o=new za,a=new ad,h=new Set,l=[],c=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,x,T,y,A,I){let L=y.fog,P=A.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?y.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=e.get(M.envMap||z,G),H=f[M.type],F=i.precision;M.precision!==null&&(F=i.getMaxPrecision(M.precision),F!==M.precision&&lt("WebGLProgram.getParameters:",M.precision,"not supported, using",F,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=$!==void 0?$.length:0,ge=0;P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3);let Ae,Y,xe,Re;if(H){let He=Cs[H];Ae=He.vertexShader,Y=He.fragmentShader}else{Ae=M.vertexShader,Y=M.fragmentShader;let He=a.getVertexShaderStage(M),Yt=a.getFragmentShaderStage(M);a.update(M,He,Yt),xe=He.id,Re=Yt.id}let Pe=n.getRenderTarget(),U=n.state.buffers.depth.getReversed(),O=A.isInstancedMesh===!0,pe=A.isBatchedMesh===!0,le=!!M.map,de=!!M.matcap,ee=!!V,te=ee&&V.isPMREMTexture===!0,ie=!!M.aoMap,he=!!M.lightMap,Me=!!M.bumpMap&&M.wireframe===!1,we=!!M.normalMap,ve=!!M.displacementMap,oe=!!M.emissiveMap,Be=!!M.metalnessMap,re=!!M.roughnessMap,_e=M.anisotropy>0,N=M.clearcoat>0,nt=M.diffuseRoughness>0,Ue=M.dispersion>0,rt=M.retroreflectivity>0,ye=M.iridescence>0,dt=M.sheen>0,qe=M.transmission>0,ut=_e&&!!M.anisotropyMap,D=N&&!!M.clearcoatMap,R=N&&!!M.clearcoatNormalMap,Z=N&&!!M.clearcoatRoughnessMap,Se=nt&&!!M.diffuseRoughnessMap,me=ye&&!!M.iridescenceMap,Ie=ye&&!!M.iridescenceThicknessMap,Fe=dt&&!!M.sheenColorMap,ce=dt&&!!M.sheenRoughnessMap,ue=!!M.specularMap,De=!!M.specularColorMap,B=!!M.specularIntensityMap,fe=qe&&!!M.transmissionMap,ae=qe&&!!M.thicknessMap,Ne=!!M.gradientMap,Ce=!!M.alphaMap,Le=M.alphaTest>0,it=!!M.alphaHash,At=!!M.extensions,Te=As;M.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Te=n.toneMapping);let at=te?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Tt={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:Ae,fragmentShader:Y,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:F,batching:pe,batchingColor:pe&&A._colorsTexture!==null,instancing:O,instancingColor:O&&A.instanceColor!==null,instancingMorph:O&&A.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:de,envMap:ee,envMapMode:ee&&V.mapping,envMapPMREM:te,envMapMaxLod:te?at.length-1:null,envMapSize:te?at[0].width:null,aoMap:ie,lightMap:he,bumpMap:Me,normalMap:we,displacementMap:ve,emissiveMap:oe,normalMapObjectSpace:we&&M.normalMapType===Mm,normalMapTangentSpace:we&&M.normalMapType===wl,packedNormalMap:we&&M.normalMapType===wl&&J2(M.normalMap.format),metalnessMap:Be,roughnessMap:re,anisotropy:_e,anisotropyMap:ut,clearcoat:N,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:nt,diffuseRoughnessMap:Se,dispersion:Ue,retroreflection:rt,iridescence:ye,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:dt,sheenColorMap:Fe,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:De,specularIntensityMap:B,transmission:qe,transmissionMap:fe,thicknessMap:ae,gradientMap:Ne,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:it,combine:M.combine,mapUv:le&&d(M.map.channel),aoMapUv:ie&&d(M.aoMap.channel),lightMapUv:he&&d(M.lightMap.channel),bumpMapUv:Me&&d(M.bumpMap.channel),normalMapUv:we&&d(M.normalMap.channel),displacementMapUv:ve&&d(M.displacementMap.channel),emissiveMapUv:oe&&d(M.emissiveMap.channel),metalnessMapUv:Be&&d(M.metalnessMap.channel),roughnessMapUv:re&&d(M.roughnessMap.channel),anisotropyMapUv:ut&&d(M.anisotropyMap.channel),clearcoatMapUv:D&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(M.sheenRoughnessMap.channel),specularMapUv:ue&&d(M.specularMap.channel),specularColorMapUv:De&&d(M.specularColorMap.channel),specularIntensityMapUv:B&&d(M.specularIntensityMap.channel),transmissionMapUv:fe&&d(M.transmissionMap.channel),thicknessMapUv:ae&&d(M.thicknessMap.channel),alphaMapUv:Ce&&d(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(we||_e),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(le||Ce),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&we===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ge,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:I.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&Nt.getTransfer(M.map.colorSpace)===$t,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(M.emissiveMap.colorSpace)===$t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===Dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=h.has(1),Tt.vertexUv2s=h.has(2),Tt.vertexUv3s=h.has(3),h.clear(),Tt}function S(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)x.push(T),x.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(g(x,M),p(x,M),x.push(n.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function g(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapPMREM),M.push(x.envMapMaxLod),M.push(x.envMapSize),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.diffuseRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.numSunLights),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numSunLightShadows),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.numLightProbeGrids),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function p(M,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let x=f[M.type],T;if(x){let y=Cs[x];T=Hm.clone(y.uniforms)}else T=M.uniforms;return T}function b(M,x){let T=c.get(x);return T!==void 0?++T.usedTimes:(T=new Y2(n,x,M,s),l.push(T),c.set(x,T)),T}function _(M){if(--M.usedTimes===0){let x=l.indexOf(M);l[x]=l[l.length-1],l.pop(),c.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:E}}function j2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Q2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function a0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function l0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,S,g,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=S,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function h(f,d,m,S,g,p,v){v.reversedDepth===!0&&(g=-g);let b=a(f,d,m,S,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function l(f,d,m,S,g,p){let v=a(f,d,m,S,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function c(f,d){t.length>1&&t.sort(f||Q2),i.length>1&&i.sort(d||a0),s.length>1&&s.sort(d||a0)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:h,unshift:l,finish:u,sort:c}}function eb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new l0,n.set(i,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ib=0;function sb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rb(n){let e=new tb,t=nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new bt,o=new bt;function a(l){let c=0,u=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,m=0,S=0,g=0,p=0,v=0,b=0,_=0,w=0,E=0,M=0,x=0,T=0,y=0;l.sort(sb);for(let I=0,L=l.length;I<L;I++){let P=l[I],z=P.color,G=P.intensity,V=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Pr?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=z.r*G,u+=z.g*G,f+=z.b*G;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],G);y++}else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,q=t.get(P);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=H;let ge=$.getViewportCount();for(let Ae=0;Ae<ge;Ae++)i.sunShadowMatrix[S+Ae]=$.getMatrix(Ae),i.sunShadowCascade[S+Ae]=$._cascadeData[Ae];S+=ge,m++}i.sun[d]=F,d++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,q=t.get(P);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=F,g++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(z).multiplyScalar(G),F.distance=V,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;let $=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=H,M++}v++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(z).multiplyScalar(G),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=F,b++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let $=P.shadow,q=t.get(P);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=P.shadow.matrix,E++}i.point[p]=F,p++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(G),F.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[_]=F,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==M||A.numSpotMaps!==x||A.numLightProbes!==y)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=y,A.sunLength=d,A.directionalLength=g,A.pointLength=p,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=M,A.numSpotMaps=x,A.numLightProbes=y,i.version=ib++)}function h(l,c){let u=0,f=0,d=0,m=0,S=0,g=0,p=c.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let _=l[v];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:h,state:i}}function c0(n){let e=new rb(n),t=[],i=[],s=[];function r(u){c.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function h(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a}}function ob(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new c0(n),e.set(s,[a])):r>=o.length?(a=new c0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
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
}`,cb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],hb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],h0=new bt,El=new k,nd=new k;function ub(n,e,t){let i=new Sr,s=new be,r=new be,o=new Zt,a=new Kc,h=new jc,l={},c=t.maxTextureSize,u={[Ts]:Dn,[Dn]:Ts,[fn]:fn},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:ab,fragmentShader:lb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new qt;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Mt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let p=this.type;this.render=function(E,M,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===jp&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let T=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ro),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=p!==this.type;L&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=E.length;P<z;P++){let G=E[P],V=G.shadow;if(V===void 0){lt("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let H=V.getFrameExtents();s.multiply(H),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/H.x),s.x=r.x*H.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/H.y),s.y=r.y*H.y,V.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=F,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Jo){if(G.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ci(s.x,s.y,{format:Pr,type:Oi,minFilter:qn,magFilter:qn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new ms(s.x,s.y,Fi),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Zs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zn,V.map.depthTexture.magFilter=zn}else G.isPointLight?(V.map=new Al(s.x),V.map.depthTexture=new Ya(s.x,Ui)):(V.map=new ci(s.x,s.y),V.map.depthTexture=new ms(s.x,s.y,Ui)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Zs,this.type===so?(V.map.depthTexture.compareFunction=F?Vf:Gf,V.map.depthTexture.minFilter=qn,V.map.depthTexture.magFilter=qn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zn,V.map.depthTexture.magFilter=zn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,x);let q=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:x.layers;for(let ge=0;ge<$;ge++){let Ae=V.getCamera(ge);if(G.isPointLight){let Y=V.camera,xe=V.matrix,Re=G.distance||Y.far;Re!==Y.far&&(Y.far=Re,Y.updateProjectionMatrix()),El.setFromMatrixPosition(G.matrixWorld),Y.position.copy(El),nd.copy(Y.position),nd.add(cb[ge]),Y.up.copy(hb[ge]),Y.lookAt(nd),Y.updateMatrixWorld(),xe.makeTranslation(-El.x,-El.y,-El.z),h0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(h0,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(ge);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o)}i=V.getFrustum(ge),_(M,x,Ae,G,q,this.type)}V.isPointLightShadow!==!0&&this.type===Jo&&v(V,x),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,y,A)};function v(E,M){let x=e.update(S);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ci(s.x,s.y,{format:Pr,type:Oi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,x,f,S,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,x,d,S,null)}function b(E,M,x,T){let y=null,A=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)y=A;else if(y=x.isPointLight===!0?h:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=y.uuid,L=M.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let z=P[L];z===void 0&&(z=y.clone(),P[L]=z,M.addEventListener("dispose",w)),y=z}if(y.visible=M.visible,y.wireframe=M.wireframe,T===Jo?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=n.properties.get(y);I.light=x}return y}function _(E,M,x,T,y,A){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Jo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let P=e.update(E),z=E.material;if(Array.isArray(z)){let G=P.groups;for(let V=0,H=G.length;V<H;V++){let F=G[V],$=z[F.materialIndex];if($&&$.visible){let q=b(E,$,T,A);E.onBeforeShadow(n,E,M,x,P,q,F),n.renderBufferDirect(x,null,P,q,E,F),E.onAfterShadow(n,E,M,x,P,q,F)}}}else if(z.visible){let G=b(E,z,T,A);E.onBeforeShadow(n,E,M,x,P,G,null),n.renderBufferDirect(x,null,P,G,E,null),E.onAfterShadow(n,E,M,x,P,G,null)}}let L=E.children;for(let P=0,z=L.length;P<z;P++)_(L[P],M,x,T,y,A)}function w(E){E.target.removeEventListener("dispose",w);for(let x in l){let T=l[x],y=E.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}function fb(n,e){function t(){let B=!1,fe=new Zt,ae=null,Ne=new Zt(0,0,0,0);return{setMask:function(Ce){ae!==Ce&&!B&&(n.colorMask(Ce,Ce,Ce,Ce),ae=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,Le,it,At,Te){Te===!0&&(Ce*=At,Le*=At,it*=At),fe.set(Ce,Le,it,At),Ne.equals(fe)===!1&&(n.clearColor(Ce,Le,it,At),Ne.copy(fe))},reset:function(){B=!1,ae=null,Ne.set(-1,0,0,0)}}}function i(){let B=!1,fe=!1,ae=null,Ne=null,Ce=null;return{setReversed:function(Le){if(fe!==Le){let it=e.get("EXT_clip_control");Le?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),fe=Le;let At=Ce;Ce=null,this.setClear(At)}},getReversed:function(){return fe},setTest:function(Le){Le?U(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(Le){ae!==Le&&!B&&(n.depthMask(Le),ae=Le)},setFunc:function(Le){if(fe&&(Le=Dm[Le]),Ne!==Le){switch(Le){case Ic:n.depthFunc(n.NEVER);break;case Lc:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case kc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Le}},setLocked:function(Le){B=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,fe&&(Le=1-Le),n.clearDepth(Le))},reset:function(){B=!1,ae=null,Ne=null,Ce=null,fe=!1}}}function s(){let B=!1,fe=null,ae=null,Ne=null,Ce=null,Le=null,it=null,At=null,Te=null;return{setTest:function(at){B||(at?U(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(at){fe!==at&&!B&&(n.stencilMask(at),fe=at)},setFunc:function(at,Tt,He){(ae!==at||Ne!==Tt||Ce!==He)&&(n.stencilFunc(at,Tt,He),ae=at,Ne=Tt,Ce=He)},setOp:function(at,Tt,He){(Le!==at||it!==Tt||At!==He)&&(n.stencilOp(at,Tt,He),Le=at,it=Tt,At=He)},setLocked:function(at){B=at},setClear:function(at){Te!==at&&(n.clearStencil(at),Te=at)},reset:function(){B=!1,fe=null,ae=null,Ne=null,Ce=null,Le=null,it=null,At=null,Te=null}}}let r=new t,o=new i,a=new s,h={},l=new WeakMap,c={},u={},f={},d=new WeakMap,m=[],S=null,g=!1,p=null,v=null,b=null,_=null,w=null,E=null,M=null,x=new Xe(0,0,0),T=0,y=!1,A=null,I=null,L=null,P=null,z=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=H>=2);let $=null,q={},ge=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),Y=new Zt().fromArray(ge),xe=new Zt().fromArray(Ae);function Re(B,fe,ae,Ne){let Ce=new Uint8Array(4),Le=n.createTexture();n.bindTexture(B,Le),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<ae;it++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(fe+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Le}let Pe={};Pe[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(n.DEPTH_TEST),o.setFunc(Fo),Me(!1),we(wf),U(n.CULL_FACE),ie(ro);function U(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function O(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function pe(B,fe){return f[B]!==fe?(n.bindFramebuffer(B,fe),f[B]=fe,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function le(B,fe){let ae=m,Ne=!1;if(B){ae=d.get(fe),ae===void 0&&(ae=[],d.set(fe,ae));let Ce=B.textures;if(ae.length!==Ce.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,it=Ce.length;Le<it;Le++)ae[Le]=n.COLOR_ATTACHMENT0+Le;ae.length=Ce.length,Ne=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(ae)}function de(B){return S!==B?(n.useProgram(B),S=B,!0):!1}let ee={[oo]:n.FUNC_ADD,[em]:n.FUNC_SUBTRACT,[tm]:n.FUNC_REVERSE_SUBTRACT};ee[nm]=n.MIN,ee[im]=n.MAX;let te={[sm]:n.ZERO,[rm]:n.ONE,[om]:n.SRC_COLOR,[Af]:n.SRC_ALPHA,[fm]:n.SRC_ALPHA_SATURATE,[hm]:n.DST_COLOR,[lm]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[Rf]:n.ONE_MINUS_SRC_ALPHA,[um]:n.ONE_MINUS_DST_COLOR,[cm]:n.ONE_MINUS_DST_ALPHA,[dm]:n.CONSTANT_COLOR,[pm]:n.ONE_MINUS_CONSTANT_COLOR,[mm]:n.CONSTANT_ALPHA,[gm]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(B,fe,ae,Ne,Ce,Le,it,At,Te,at){if(B===ro){g===!0&&(O(n.BLEND),g=!1);return}if(g===!1&&(U(n.BLEND),g=!0),B!==Qp){if(B!==p||at!==y){if((v!==oo||w!==oo)&&(n.blendEquation(n.FUNC_ADD),v=oo,w=oo),at)switch(B){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gl:n.blendFunc(n.ONE,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",B);break}else switch(B){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ef:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",B);break}b=null,_=null,E=null,M=null,x.set(0,0,0),T=0,p=B,y=at}return}Ce=Ce||fe,Le=Le||ae,it=it||Ne,(fe!==v||Ce!==w)&&(n.blendEquationSeparate(ee[fe],ee[Ce]),v=fe,w=Ce),(ae!==b||Ne!==_||Le!==E||it!==M)&&(n.blendFuncSeparate(te[ae],te[Ne],te[Le],te[it]),b=ae,_=Ne,E=Le,M=it),(At.equals(x)===!1||Te!==T)&&(n.blendColor(At.r,At.g,At.b,Te),x.copy(At),T=Te),p=B,y=!1}function he(B,fe){B.side===fn?O(n.CULL_FACE):U(n.CULL_FACE);let ae=B.side===Dn;fe&&(ae=!ae),Me(ae),B.blending===Cr&&B.transparent===!1?ie(ro):ie(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ne=B.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(B){A!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),A=B)}function we(B){B!==Jp?(U(n.CULL_FACE),B!==I&&(B===wf?n.cullFace(n.BACK):B===Kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),I=B}function ve(B){B!==L&&(V&&n.lineWidth(B),L=B)}function oe(B,fe,ae){B?(U(n.POLYGON_OFFSET_FILL),(P!==fe||z!==ae)&&(P=fe,z=ae,o.getReversed()&&(fe=-fe,ae=-ae),n.polygonOffset(fe,ae))):O(n.POLYGON_OFFSET_FILL)}function Be(B){B?U(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function re(B){B===void 0&&(B=n.TEXTURE0+G-1),$!==B&&(n.activeTexture(B),$=B)}function _e(B,fe,ae){ae===void 0&&($===null?ae=n.TEXTURE0+G-1:ae=$);let Ne=q[ae];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[ae]=Ne),(Ne.type!==B||Ne.texture!==fe)&&($!==ae&&(n.activeTexture(ae),$=ae),n.bindTexture(B,fe||Pe[B]),Ne.type=B,Ne.texture=fe)}function N(){let B=q[$];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Ue(){try{n.compressedTexImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function rt(){try{n.texSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function ye(){try{n.texSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function ut(){try{n.texStorage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function D(){try{n.texStorage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function R(){try{n.texImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Z(){try{n.texImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function Se(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function me(B,fe){u[B]!==fe&&(n.pixelStorei(B,fe),u[B]=fe)}function Ie(B){Y.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function Fe(B){xe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function ce(B,fe){let ae=l.get(fe);ae===void 0&&(ae=new WeakMap,l.set(fe,ae));let Ne=ae.get(B);Ne===void 0&&(Ne=n.getUniformBlockIndex(fe,B.name),n.uniformBlockBinding(fe,Ne,Ne),ae.set(B,Ne))}function ue(B,fe,ae){let Ce=l.get(fe).get(B);h[Ce]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,ae),h[Ce]=ae)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},$=null,q={},f={},h={},d=new WeakMap,m=[],S=null,g=!1,p=null,v=null,b=null,_=null,w=null,E=null,M=null,x=new Xe(0,0,0),T=0,y=!1,A=null,I=null,L=null,P=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:O,bindFramebuffer:pe,drawBuffers:le,useProgram:de,setBlending:ie,setMaterial:he,setFlipSided:Me,setCullFace:we,setLineWidth:ve,setPolygonOffset:oe,setScissorTest:Be,activeTexture:re,bindTexture:_e,unbindTexture:N,compressedTexImage2D:nt,compressedTexImage3D:Ue,texImage2D:R,texImage3D:Z,pixelStorei:me,getParameter:Se,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:ut,texStorage3D:D,texSubImage2D:rt,texSubImage3D:ye,compressedTexSubImage2D:dt,compressedTexSubImage3D:qe,scissor:Ie,viewport:Fe,reset:De}}function db(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,c=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,R){return g?new OffscreenCanvas(D,R):Oa("canvas")}function v(D,R,Z){let Se=1,me=ut(D);if((me.width>Z||me.height>Z)&&(Se=Z/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ie=Math.floor(Se*me.width),Fe=Math.floor(Se*me.height);f===void 0&&(f=p(Ie,Fe));let ce=R?p(Ie,Fe):f;return ce.width=Ie,ce.height=Fe,ce.getContext("2d").drawImage(D,0,0,Ie,Fe),lt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+Fe+")."),ce}else return"data"in D&&lt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function b(D){return D.generateMipmaps}function _(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,R,Z,Se,me,Ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Fe;Se&&(Fe=e.get("EXT_texture_norm16"),Fe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=R;if(R===n.RED&&(Z===n.FLOAT&&(ce=n.R32F),Z===n.HALF_FLOAT&&(ce=n.R16F),Z===n.UNSIGNED_BYTE&&(ce=n.R8),Z===n.UNSIGNED_SHORT&&Fe&&(ce=Fe.R16_EXT),Z===n.SHORT&&Fe&&(ce=Fe.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.R8UI),Z===n.UNSIGNED_SHORT&&(ce=n.R16UI),Z===n.UNSIGNED_INT&&(ce=n.R32UI),Z===n.BYTE&&(ce=n.R8I),Z===n.SHORT&&(ce=n.R16I),Z===n.INT&&(ce=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(ce=n.RG32F),Z===n.HALF_FLOAT&&(ce=n.RG16F),Z===n.UNSIGNED_BYTE&&(ce=n.RG8),Z===n.UNSIGNED_SHORT&&Fe&&(ce=Fe.RG16_EXT),Z===n.SHORT&&Fe&&(ce=Fe.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RG16UI),Z===n.UNSIGNED_INT&&(ce=n.RG32UI),Z===n.BYTE&&(ce=n.RG8I),Z===n.SHORT&&(ce=n.RG16I),Z===n.INT&&(ce=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),Z===n.UNSIGNED_INT&&(ce=n.RGB32UI),Z===n.BYTE&&(ce=n.RGB8I),Z===n.SHORT&&(ce=n.RGB16I),Z===n.INT&&(ce=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ce=n.RGBA32UI),Z===n.BYTE&&(ce=n.RGBA8I),Z===n.SHORT&&(ce=n.RGBA16I),Z===n.INT&&(ce=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_SHORT&&Fe&&(ce=Fe.RGB16_EXT),Z===n.SHORT&&Fe&&(ce=Fe.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),R===n.RGBA){let ue=Ie?Fa:Nt.getTransfer(me);Z===n.FLOAT&&(ce=n.RGBA32F),Z===n.HALF_FLOAT&&(ce=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ce=ue===$t?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Fe&&(ce=Fe.RGBA16_EXT),Z===n.SHORT&&Fe&&(ce=Fe.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function M(D,R){let Z;return D?R===null||R===Ui||R===co?Z=n.DEPTH24_STENCIL8:R===Fi?Z=n.DEPTH32F_STENCIL8:R===jo&&(Z=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ui||R===co?Z=n.DEPTH_COMPONENT24:R===Fi?Z=n.DEPTH_COMPONENT32F:R===jo&&(Z=n.DEPTH_COMPONENT16),Z}function x(D,R){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==zn&&D.minFilter!==qn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=new WeakRef(D);i.get(D).__ref=R,m.add(R),S.register(D,R,R)}function y(D){let R=i.get(D).__ref;R!==void 0&&(m.delete(R),S.unregister(R))}function A(D){L(D.target)}function I(D){P(D.target)}function L(D){D.removeEventListener("dispose",A),y(D),G(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function P(D){D.removeEventListener("dispose",I),y(D),H(D)}function z(){for(let D of m){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):L(R))}m.clear(),u.clear()}function G(D){let R=i.get(D);if(R.__webglInit===void 0)return;let Z=D.source,Se=d.get(Z);if(Se){let me=Se[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&V(D),Object.keys(Se).length===0&&d.delete(Z)}i.remove(D)}function V(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let Z=D.source,Se=d.get(Z);delete Se[R.__cacheKey],o.memory.textures--}function H(D){let R=i.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&L(Z),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ie=0;Ie<R.__webglFramebuffer[me].length;Ie++)n.deleteFramebuffer(R.__webglFramebuffer[me][Ie]);else n.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)n.deleteFramebuffer(R.__webglFramebuffer[me]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Se=D.textures;for(let me=0,Ie=Se.length;me<Ie;me++){let Fe=i.get(Se[me]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),o.memory.textures--),i.remove(Se[me])}i.remove(D)}let F=0;function $(){F=0}function q(){return F}function ge(D){F=D}function Ae(){let D=F;return D>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function Y(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function xe(D,R){let Z=i.get(D);if(D.isVideoTexture&&dt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let Se=D.image;if(Se===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(Z,D,R);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function Re(D,R){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){he(Z,D,R);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function Pe(D,R){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){he(Z,D,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function U(D,R){let Z=i.get(D);if(D.version>0&&Z.__version!==D.version){Me(Z,D,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let O={[ds]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Oc]:n.MIRRORED_REPEAT},pe={[zn]:n.NEAREST,[_m]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},le={[wm]:n.NEVER,[Wf]:n.ALWAYS,[Em]:n.LESS,[Gf]:n.LEQUAL,[Tm]:n.EQUAL,[Vf]:n.GEQUAL,[Am]:n.GREATER,[Rm]:n.NOTEQUAL};function de(D,R){if(R.type===Fi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===qn||R.magFilter===dh||R.magFilter===xl||R.magFilter===Js||R.minFilter===qn||R.minFilter===dh||R.minFilter===xl||R.minFilter===Js)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,O[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,O[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,O[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pe[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pe[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,le[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===zn||R.minFilter!==xl&&R.minFilter!==Js||R.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(D,R){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A),T(R));let Se=R.source,me=d.get(Se);me===void 0&&(me={},d.set(Se,me));let Ie=Y(R);if(Ie!==D.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),me[Ie].usedTimes++;let Fe=me[D.__cacheKey];Fe!==void 0&&(me[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&V(R)),D.__cacheKey=Ie,D.__webglTexture=me[Ie].texture}return Z}function te(D,R,Z){return Math.floor(Math.floor(D/Z)/R)}function ie(D,R,Z,Se){let Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,Se,R.data);else{Ie.sort((B,fe)=>B.start-fe.start);let Fe=0;for(let B=1;B<Ie.length;B++){let fe=Ie[Fe],ae=Ie[B],Ne=fe.start+fe.count,Ce=te(ae.start,R.width,4),Le=te(fe.start,R.width,4);ae.start<=Ne+1&&Ce===Le&&te(ae.start+ae.count-1,R.width,4)===Ce?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++Fe,Ie[Fe]=ae)}Ie.length=Fe+1;let ce=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let B=0,fe=Ie.length;B<fe;B++){let ae=Ie[B],Ne=Math.floor(ae.start/4),Ce=Math.ceil(ae.count/4),Le=Ne%R.width,it=Math.floor(Ne/R.width),At=Ce,Te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,it),t.texSubImage2D(n.TEXTURE_2D,0,Le,it,At,Te,Z,Se,R.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function he(D,R,Z){let Se=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=n.TEXTURE_3D);let me=ee(D,R),Ie=R.source;t.bindTexture(Se,D.__webglTexture,n.TEXTURE0+Z);let Fe=i.get(Ie);if(Ie.version!==Fe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Te=Nt.getPrimaries(Nt.workingColorSpace),at=R.colorSpace===js?null:Nt.getPrimaries(R.colorSpace),Tt=R.colorSpace===js||Te===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ue=v(R.image,!1,s.maxTextureSize);ue=qe(R,ue);let De=r.convert(R.format,R.colorSpace),B=r.convert(R.type),fe=E(R.internalFormat,De,B,R.normalized,R.colorSpace,R.isVideoTexture);de(Se,R);let ae,Ne=R.mipmaps,Ce=R.isVideoTexture!==!0,Le=Fe.__version===void 0||me===!0,it=Ie.dataReady,At=x(R,ue);if(R.isDepthTexture)fe=M(R.format===Ks,R.type),Le&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,fe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,fe,ue.width,ue.height,0,De,B,null));else if(R.isDataTexture)if(Ne.length>0){Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,At,fe,Ne[0].width,Ne[0].height);for(let Te=0,at=Ne.length;Te<at;Te++)ae=Ne[Te],Ce?it&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ae.width,ae.height,De,B,ae.data):t.texImage2D(n.TEXTURE_2D,Te,fe,ae.width,ae.height,0,De,B,ae.data);R.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(n.TEXTURE_2D,At,fe,ue.width,ue.height),it&&ie(R,ue,De,B)):t.texImage2D(n.TEXTURE_2D,0,fe,ue.width,ue.height,0,De,B,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,At,fe,Ne[0].width,Ne[0].height,ue.depth);for(let Te=0,at=Ne.length;Te<at;Te++)if(ae=Ne[Te],R.format!==Ki)if(De!==null)if(Ce){if(it)if(R.layerUpdates.size>0){let Tt=ed(ae.width,ae.height,R.format,R.type);for(let He of R.layerUpdates){let Yt=ae.data.subarray(He*Tt/ae.data.BYTES_PER_ELEMENT,(He+1)*Tt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,He,ae.width,ae.height,1,De,Yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ae.width,ae.height,ue.depth,De,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,fe,ae.width,ae.height,ue.depth,0,ae.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?it&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ae.width,ae.height,ue.depth,De,B,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,fe,ae.width,ae.height,ue.depth,0,De,B,ae.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,At,fe,Ne[0].width,Ne[0].height);for(let Te=0,at=Ne.length;Te<at;Te++)ae=Ne[Te],R.format!==Ki?De!==null?Ce?it&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,ae.width,ae.height,De,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,fe,ae.width,ae.height,0,ae.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?it&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ae.width,ae.height,De,B,ae.data):t.texImage2D(n.TEXTURE_2D,Te,fe,ae.width,ae.height,0,De,B,ae.data)}else if(R.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,At,fe,ue.width,ue.height,ue.depth),it)if(R.layerUpdates.size>0){let Te=ed(ue.width,ue.height,R.format,R.type);for(let at of R.layerUpdates){let Tt=ue.data.subarray(at*Te/ue.data.BYTES_PER_ELEMENT,(at+1)*Te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ue.width,ue.height,1,De,B,Tt)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,De,B,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,ue.width,ue.height,ue.depth,0,De,B,ue.data);else if(R.isData3DTexture)Ce?(Le&&t.texStorage3D(n.TEXTURE_3D,At,fe,ue.width,ue.height,ue.depth),it&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,De,B,ue.data)):t.texImage3D(n.TEXTURE_3D,0,fe,ue.width,ue.height,ue.depth,0,De,B,ue.data);else if(R.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(n.TEXTURE_2D,At,fe,ue.width,ue.height);else{let Te=ue.width,at=ue.height;for(let Tt=0;Tt<At;Tt++)t.texImage2D(n.TEXTURE_2D,Tt,fe,Te,at,0,De,B,null),Te>>=1,at>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Te=n.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ue.parentNode!==Te){Te.appendChild(ue),u.add(R),Te.onpaint=at=>{let Tt=at.changedElements;for(let He of u)Tt.includes(He.image)&&(He.needsUpdate=!0)},Te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let Tt=n.RGBA,He=n.RGBA,Yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Tt,He,Yt,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ce&&Le){let Te=ut(Ne[0]);t.texStorage2D(n.TEXTURE_2D,At,fe,Te.width,Te.height)}for(let Te=0,at=Ne.length;Te<at;Te++)ae=Ne[Te],Ce?it&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,De,B,ae):t.texImage2D(n.TEXTURE_2D,Te,fe,De,B,ae);R.generateMipmaps=!1}else if(Ce){if(Le){let Te=ut(ue);t.texStorage2D(n.TEXTURE_2D,At,fe,Te.width,Te.height)}it&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,B,ue)}else t.texImage2D(n.TEXTURE_2D,0,fe,De,B,ue);b(R)&&R.mipmapsAutoUpdate===!0&&_(Se),Fe.__version=Ie.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Me(D,R,Z){if(R.image.length!==6)return;let Se=ee(D,R),me=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);let Ie=i.get(me);if(me.version!==Ie.__version||Se===!0){t.activeTexture(n.TEXTURE0+Z);let Fe=Nt.getPrimaries(Nt.workingColorSpace),ce=R.colorSpace===js?null:Nt.getPrimaries(R.colorSpace),ue=R.colorSpace===js||Fe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let De=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,fe=[];for(let He=0;He<6;He++)!De&&!B?fe[He]=v(R.image[He],!0,s.maxCubemapSize):fe[He]=B?R.image[He].image:R.image[He],fe[He]=qe(R,fe[He]);let ae=fe[0],Ne=r.convert(R.format,R.colorSpace),Ce=r.convert(R.type),Le=E(R.internalFormat,Ne,Ce,R.normalized,R.colorSpace),it=R.isVideoTexture!==!0,At=Ie.__version===void 0||Se===!0,Te=me.dataReady,at=x(R,ae);de(n.TEXTURE_CUBE_MAP,R);let Tt;if(R.isDepthTexture){if(Le=M(R.format===Ks,R.type),At)if(it)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,ae.width,ae.height);else for(let He=0;He<6;He++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,ae.width,ae.height,0,Ne,Ce,null)}else if(De){it&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,Le,ae.width,ae.height);for(let He=0;He<6;He++){Tt=fe[He].mipmaps;for(let Yt=0;Yt<Tt.length;Yt++){let Fn=Tt[Yt];R.format!==Ki?Ne!==null?it?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt,0,0,Fn.width,Fn.height,Ne,Fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt,Le,Fn.width,Fn.height,0,Fn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt,0,0,Fn.width,Fn.height,Ne,Ce,Fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt,Le,Fn.width,Fn.height,0,Ne,Ce,Fn.data)}}}else{if(Tt=R.mipmaps,it&&At){Tt.length>0&&at++;let He=ut(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,Le,He.width,He.height)}for(let He=0;He<6;He++)if(B){it?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,fe[He].width,fe[He].height,Ne,Ce,fe[He].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,fe[He].width,fe[He].height,0,Ne,Ce,fe[He].data);for(let Yt=0;Yt<Tt.length;Yt++){let pr=Tt[Yt].image[He].image;it?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt+1,0,0,pr.width,pr.height,Ne,Ce,pr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt+1,Le,pr.width,pr.height,0,Ne,Ce,pr.data)}}else{it?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ne,Ce,fe[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,Ne,Ce,fe[He]);for(let Yt=0;Yt<Tt.length;Yt++){let Fn=Tt[Yt];it?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt+1,0,0,Ne,Ce,Fn.image[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Yt+1,Le,Ne,Ce,Fn.image[He])}}}b(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ie.__version=me.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function we(D,R,Z,Se,me,Ie){let Fe=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),ue=E(Z.internalFormat,Fe,ce,Z.normalized,Z.colorSpace),De=i.get(R),B=i.get(Z);if(B.__renderTarget=R,!De.__hasExternalTextures){let fe=Math.max(1,R.width>>Ie),ae=Math.max(1,R.height>>Ie);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ie,ue,fe,ae,R.depth,0,Fe,ce,null):t.texImage2D(me,Ie,ue,fe,ae,0,Fe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ye(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,me,B.__webglTexture,0,rt(R)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,me,B.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(D,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let Se=R.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ie=M(R.stencilBuffer,me),Fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(R),Ie,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(R),Ie,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,D)}else{let Se=R.textures;for(let me=0;me<Se.length;me++){let Ie=Se[me],Fe=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),ue=E(Ie.internalFormat,Fe,ce,Ie.normalized,Ie.colorSpace);ye(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(R),ue,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(R),ue,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ue,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(D,R,Z){let Se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(R.depthTexture);me.__renderTarget=R;let Ie=Se?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ie.width!==R.width||Ie.height!==R.height)&&(Ie.width=R.width,Ie.height=R.height,R.depthTexture.needsUpdate=!0),Se?U(R.depthTexture,0):xe(R.depthTexture,0);let Fe=me.__webglTexture,ce=rt(R),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,De=R.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Zs)ye(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,Fe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,Fe,0);else if(R.depthTexture.format===Ks)ye(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,Fe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(D){let R=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let Se=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=Se}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let Se=0;Se<6;Se++)oe(R.__webglFramebuffer[Se],D,Se);else D.texture.mipmaps.length>0?oe(R.__webglFramebuffer[0],D,0):oe(R.__webglFramebuffer,D,0);else if(Z){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=n.createRenderbuffer(),ve(R.__webglDepthbuffer[Se],D,!1);else{let me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=R.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ve(R.__webglDepthbuffer,D,!1);else{let me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(D,R,Z){let Se=i.get(D);R!==void 0&&we(Se.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Be(D)}function _e(D){let R=D.texture,Z=i.get(D),Se=i.get(R);D.addEventListener("dispose",I),T(D);let me=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,Fe=me.length>1;if(Fe||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=R.version,o.memory.textures++),Ie){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let ue=0;ue<R.mipmaps.length;ue++)Z.__webglFramebuffer[ce][ue]=n.createFramebuffer()}else Z.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let ce=0,ue=me.length;ce<ue;ce++){let De=i.get(me[ce]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let ue=me[ce];Z.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);let De=r.convert(ue.format,ue.colorSpace),B=r.convert(ue.type),fe=E(ue.internalFormat,De,B,ue.normalized,ue.colorSpace,D.isXRRenderTarget===!0),ae=rt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,fe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),de(n.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)we(Z.__webglFramebuffer[ce][ue],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else we(Z.__webglFramebuffer[ce],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);b(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let ce=0,ue=me.length;ce<ue;ce++){let De=me[ce],B=i.get(De),fe=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,B.__webglTexture),de(fe,De),we(Z.__webglFramebuffer,D,De,n.COLOR_ATTACHMENT0+ce,fe,0),b(De)&&_(fe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),de(ce,R),R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)we(Z.__webglFramebuffer[ue],D,R,n.COLOR_ATTACHMENT0,ce,ue);else we(Z.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,ce,0);b(R)?_(ce):R.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Be(D)}function N(D){let R=D.textures;for(let Z=0,Se=R.length;Z<Se;Z++){let me=R[Z];if(b(me)&&me.mipmapsAutoUpdate===!0){let Ie=w(D),Fe=i.get(me).__webglTexture;t.bindTexture(Ie,Fe),_(Ie),t.unbindTexture()}}}let nt=[];function Ue(D){if(D.samples>0){if(ye(D)===!1){let R=D.textures,Z=D.width,Se=D.height,me=n.COLOR_BUFFER_BIT,Ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(D),ce=R.length>1;if(ce)for(let De=0;De<R.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<R.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let B=i.get(R[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Z,Se,0,0,Z,Se,me,n.NEAREST),h===!0&&(nt.length=0,nt.push(n.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&nt.push(Ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let De=0;De<R.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let B=i.get(R[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function rt(D){return Math.min(s.maxSamples,D.samples)}function ye(D){let R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function dt(D){let R=o.render.frame;c.get(D)!==R&&(c.set(D,R),D.update())}function qe(D,R){let Z=D.colorSpace,Se=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Ua&&Z!==js&&(Nt.getTransfer(Z)===$t?(Se!==Ki||me!==Si)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),R}function ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=$,this.getTextureUnits=q,this.setTextureUnits=ge,this.setTexture2D=xe,this.setTexture2DArray=Re,this.setTexture3D=Pe,this.setTextureCube=U,this.rebindTextures=re,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ye,this.dispose=z}function pb(n,e){function t(i,s=js){let r,o=Nt.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uf)return n.BYTE;if(i===Ff)return n.SHORT;if(i===jo)return n.UNSIGNED_SHORT;if(i===ph)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===zf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Ki)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===vh)return n.RED_INTEGER;if(i===Pr)return n.RG;if(i===yh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===vl||i===yl||i===_l||i===bl)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===Mh||i===Sh||i===wh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ml||i===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eh||i===Th)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ah)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rh)return r.COMPRESSED_R11_EAC;if(i===Ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ml)return r.COMPRESSED_RG11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ih||i===Lh||i===Dh||i===Nh||i===kh||i===Uh||i===Fh||i===Oh||i===Bh||i===zh||i===Hh||i===Gh||i===Vh||i===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ih)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===$h||i===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xh)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===Zh||i===Sl||i===Jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends ws{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,c=null,u=null,f=null,d=null,m=null,S=typeof XRWebGLBinding<"u",g=new cd,p={},v=t.getContextAttributes(),b=null,_=null,w=[],E=[],M=new be,x=null,T=null,y=new $n;y.viewport=new Zt;let A=new $n;A.viewport=new Zt;let I=[y,A],L=new ch,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Go,w[Y]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Go,w[Y]=xe),xe.getGripSpace()},this.getHand=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Go,w[Y]=xe),xe.getHandSpace()};function G(Y){let xe=E.indexOf(Y.inputSource);if(xe===-1)return;let Re=w[xe];Re!==void 0&&(Re.update(Y.inputSource,Y.frame,l||o),Re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<w.length;Y++){let xe=E[Y];xe!==null&&(E[Y]=null,w[Y].disconnect(xe))}P=null,z=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(M.width,M.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(M),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Pe=null,U=null;v.depth&&(U=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Ks:Zs,Pe=v.stencil?co:Ui);let O={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(O),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ci(f.textureWidth,f.textureHeight,{format:Ki,type:Si,depthTexture:new ms(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ci(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Y){for(let xe=0;xe<Y.removed.length;xe++){let Re=Y.removed[xe],Pe=E.indexOf(Re);Pe>=0&&(E[Pe]=null,w[Pe].disconnect(Re))}for(let xe=0;xe<Y.added.length;xe++){let Re=Y.added[xe],Pe=E.indexOf(Re);if(Pe===-1){for(let O=0;O<w.length;O++)if(O>=E.length){E.push(Re),Pe=O;break}else if(E[O]===null){E[O]=Re,Pe=O;break}if(Pe===-1)break}let U=w[Pe];U&&U.connect(Re)}}function F(Y,xe){xe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xe=Y.near,Re=Y.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),L.near=A.near=y.near=xe,L.far=A.far=y.far=Re,(P!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,z=L.far),L.layers.mask=Y.layers.mask|6,y.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let Pe=Y.parent,U=L.cameras;F(L,Pe);for(let O=0;O<U.length;O++)F(U[O],Pe);L.projectionMatrix.copy(y.projectionMatrix),L.projectionMatrixInverse.copy(y.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,L,Pe)};function $(Y,xe,Re){Re===null?Y.matrix.copy(xe.matrixWorld):(Y.matrix.copy(Re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xe.projectionMatrix),Y.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=zo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(Y){h=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function ge(Y,xe){if(c=xe.getViewerPose(l||o),m=xe,c!==null){let Re=c.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Pe=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let le=0;le<Re.length;le++){let de=Re[le],ee=null;if(d!==null)ee=d.getViewport(de);else{let ie=u.getViewSubImage(f,de);ee=ie.viewport,le===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let te=I[le];te===void 0&&(te=new $n,te.layers.enable(le),te.viewport=new Zt,I[le]=te),te.matrix.fromArray(de.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(de.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ee.x,ee.y,ee.width,ee.height),le===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(te)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let le=u.getDepthInformation(Re[0]);le&&le.isValid&&le.texture&&g.init(le,s.renderState)}if(U&&U.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let le=0;le<Re.length;le++){let de=Re[le].camera;if(de){let ee=p[de];ee||(ee=new Za,p[de]=ee);let te=u.getCameraImage(de);ee.sourceTexture=te}}}}for(let Re=0;Re<w.length;Re++){let Pe=E[Re],U=w[Re];Pe!==null&&U!==void 0&&U.update(Pe,xe,l||o)}q&&q(Y,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let Ae=new u0;Ae.setAnimationLoop(ge),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},xb=new bt,b0=new mt;b0.set(-1,0,0,0,1,0,0,0,1);function vb(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?h(g,p,v,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(b0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yb(n,e,t,i){let s={},r={};function o(v,b){let _=b.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,b){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let w=b.program;i.updateUBOMapping(v,w);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function h(v){let b=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(v){let b=s[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,M=_.length;E<M;E++){let x=_[E];if(Array.isArray(x))for(let T=0,y=x.length;T<y;T++)c(x[T],E,T,w);else c(x,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,b,_,w){if(f(v,b,_,w)===!0){let E=v.__offset,M=v.value;if(Array.isArray(M)){let x=0;for(let T=0;T<M.length;T++){let y=M[T],A=S(y,!0);u(y,v.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function f(v,b,_,w){let E=v.value,M=b+"_"+_;if(Array.isArray(E)){w[M]===void 0&&(w[M]=[]);let x=w[M],T=!1;for(let y=0;y<E.length;y++)d(E[y],x,y)===!0&&(T=!0);return T}return d(E,w,M)}function d(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let w=b[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let b=v.uniforms,_=0,w=16;for(let M=0,x=b.length;M<x;M++){let T=Array.isArray(b[M])?b[M]:[b[M]];for(let y=0,A=T.length;y<A;y++){let I=T[y],L=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(b[M])||Array.isArray(I.value),z=_;for(let V=0,H=L.length;V<H;V++){let F=L[V],$=S(F,P),q=_%w,ge=q%$.boundary,Ae=q+ge;_+=ge,Ae!==0&&w-Ae<$.storage&&(_+=w-Ae),V===0&&(z=_),_+=$.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((_-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let E=_%w;return E>0&&(_+=w-E),v.__size=_,v.__cache={},this}function S(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let b=v.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rs=null;function bb(){return Rs===null&&(Rs=new Xo(_b,16,16,Pr,Oi),Rs.name="DFG_LUT",Rs.minFilter=qn,Rs.magFilter=qn,Rs.wrapS=Ss,Rs.wrapT=Ss,Rs.generateMipmaps=!1,Rs.needsUpdate=!0),Rs}var ea=class{constructor(e={}){let{canvas:t=Pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Si}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let S=d,g=new Set([_h,yh,vh]),p=new Set([Si,Ui,jo,co,mh,gh]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,E=null,M=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1,I=null,L=null,P=null,z=null;this._outputColorSpace=oi;let G=0,V=0,H=null,F=-1,$=null,q=new Zt,ge=new Zt,Ae=null,Y=new Xe(0),xe=0,Re=t.width,Pe=t.height,U=1,O=null,pe=null,le=new Zt(0,0,Re,Pe),de=new Zt(0,0,Re,Pe),ee=!1,te=new Sr,ie=new Vc,he=!1,Me=!1,we=new bt,ve=new k,oe=new Zt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function _e(){return H===null?U:1}let N=i;function nt(C,W){return t.getContext(C,W)}let Ue,rt,ye,dt,qe,ut,D,R,Z,Se,me,Ie,Fe,ce,ue,De,B,fe,ae,Ne,Ce,Le,it;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",He,!1),N===null){let W="webgl2";if(N=nt(W,C),N===null)throw nt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(C){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),pt("WebGLRenderer: "+C.message),C}function At(){Ue=new L_(N),Ue.init(),Ce=new pb(N,Ue),rt=new b_(N,Ue,e,Ce),ye=new fb(N,Ue),rt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),L=N.createFramebuffer(),P=N.createFramebuffer(),z=N.createFramebuffer(),dt=new k_(N),qe=new j2,ut=new db(N,Ue,ye,qe,rt,Ce,dt),D=new I_(y),R=new Fx(N),Le=new y_(N,R),Z=new D_(N,R,dt,Le),Se=new F_(N,Z,R,Le,dt),fe=new U_(N,rt,ut),ue=new M_(qe),me=new K2(y,D,Ue,rt,Le,ue),Ie=new vb(y,qe),Fe=new eb,ce=new ob(Ue),B=new v_(y,D,ye,Se,m,h),De=new ub(y,Se,rt),it=new yb(N,dt,rt,ye),ae=new __(N,Ue,dt),Ne=new N_(N,Ue,dt),dt.programs=me.programs,y.capabilities=rt,y.extensions=Ue,y.properties=qe,y.renderLists=Fe,y.shadowMap=De,y.state=ye,y.info=dt}S!==Si&&(T=new B_(S,t.width,t.height,a,s,r));let Te=new hd(y,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(Re,Pe,!1))},this.getSize=function(C){return C.set(Re,Pe)},this.setSize=function(C,W,ne=!0){if(Te.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=C,Pe=W,t.width=Math.floor(C*U),t.height=Math.floor(W*U),ne===!0&&(t.style.width=C+"px",t.style.height=W+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Re*U,Pe*U).floor()},this.setDrawingBufferSize=function(C,W,ne){Re=C,Pe=W,U=ne,t.width=Math.floor(C*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(S===Si){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(le)},this.setViewport=function(C,W,ne,J){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,W,ne,J),ye.viewport(q.copy(le).multiplyScalar(_e()).round())},this.getScissor=function(C){return C.copy(de)},this.setScissor=function(C,W,ne,J){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,W,ne,J),ye.scissor(ge.copy(de).multiplyScalar(_e()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){ye.setScissorTest(ee=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){pe=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,ne=!0){let J=0;if(C){let j=!1;if(H!==null){let Oe=H.texture.format;j=g.has(Oe)}if(j){let Oe=H.texture.type,Ze=p.has(Oe),ke=B.getClearColor(),Ve=B.getClearAlpha(),Qe=ke.r,yt=ke.g,Lt=ke.b;Ze?(v[0]=Qe,v[1]=yt,v[2]=Lt,v[3]=Ve,N.clearBufferuiv(N.COLOR,0,v)):(b[0]=Qe,b[1]=yt,b[2]=Lt,b[3]=Ve,N.clearBufferiv(N.COLOR,0,b))}else J|=N.COLOR_BUFFER_BIT}W&&(J|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),B.dispose(),Fe.dispose(),ce.dispose(),ut.dispose(),qe.dispose(),D.dispose(),Se.dispose(),Z.dispose(),Le.dispose(),it.dispose(),me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",tp),Te.removeEventListener("sessionend",np),Wr.stop()};function at(C){C.preventDefault(),$f("WebGLRenderer: Context Lost."),A=!0}function Tt(){$f("WebGLRenderer: Context Restored."),A=!1;let C=dt.autoReset,W=De.enabled,ne=De.autoUpdate,J=De.needsUpdate,j=De.type;At(),dt.autoReset=C,De.enabled=W,De.autoUpdate=ne,De.needsUpdate=J,De.type=j}function He(C){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let W=C.target;W.removeEventListener("dispose",Yt),Fn(W)}function Fn(C){pr(C),qe.remove(C)}function pr(C){let W=qe.get(C).programs;W!==void 0&&(W.forEach(function(ne){me.releaseProgram(ne)}),C.isShaderMaterial&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,ne,J,j,Oe){W===null&&(W=Be);let Ze=j.isMesh&&j.matrixWorld.determinantAffine()<0,ke=s1(C,W,ne,J,j);ye.setMaterial(J,Ze);let Ve=ne.index,Qe=1;if(J.wireframe===!0){if(Ve=Z.getWireframeAttribute(ne),Ve===void 0)return;Qe=2}let yt=ne.drawRange,Lt=ne.attributes.position,Ke=yt.start*Qe,Dt=(yt.start+yt.count)*Qe;Oe!==null&&(Ke=Math.max(Ke,Oe.start*Qe),Dt=Math.min(Dt,(Oe.start+Oe.count)*Qe)),Ve!==null?(Ke=Math.max(Ke,0),Dt=Math.min(Dt,Ve.count)):Lt!=null&&(Ke=Math.max(Ke,0),Dt=Math.min(Dt,Lt.count));let An=Dt-Ke;if(An<0||An===1/0)return;Le.setup(j,J,ke,ne,Ve);let rn,en=ae;if(Ve!==null&&(rn=R.get(Ve),en=Ne,en.setIndex(rn)),j.isMesh)J.wireframe===!0?(ye.setLineWidth(J.wireframeLinewidth*_e()),en.setMode(N.LINES)):en.setMode(N.TRIANGLES);else if(j.isLine){let jn=J.linewidth;jn===void 0&&(jn=1),ye.setLineWidth(jn*_e()),j.isLineSegments?en.setMode(N.LINES):j.isLineLoop?en.setMode(N.LINE_LOOP):en.setMode(N.LINE_STRIP)}else j.isPoints?en.setMode(N.POINTS):j.isSprite&&en.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))en.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let jn=j._multiDrawStarts,je=j._multiDrawCounts,ri=j._multiDrawCount,Vt=Ve?R.get(Ve).bytesPerElement:1,Xr=qe.get(J).currentProgram.getUniforms();for(let Qn=0;Qn<ri;Qn++)Xr.setValue(N,"_gl_DrawID",Qn),en.render(jn[Qn]/Vt,je[Qn])}else if(j.isInstancedMesh)en.renderInstances(Ke,An,j.count);else if(ne.isInstancedBufferGeometry){let jn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,je=Math.min(ne.instanceCount,jn);en.renderInstances(Ke,An,je)}else en.render(Ke,An)};function ep(C,W,ne,J){I!==null&&C.isNodeMaterial&&I.setObject(J,C),he===!0&&ue.setState(C,ne,!1),C.transparent===!0&&C.side===fn&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,Ma(C,W,J),C.side=Ts,C.needsUpdate=!0,Ma(C,W,J),C.side=fn):Ma(C,W,J)}this.compile=function(C,W,ne=null){ne===null&&(ne=C),I!==null&&I.renderStart(C,W,ne),E=ce.get(ne),E.init(W),x.push(E),ne.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),C!==ne&&C.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,he=ue.init(this.clippingPlanes,Me),he===!0&&ue.setGlobalState(this.clippingPlanes,W),I!==null&&De.render(E.state.shadowsArray,ne,W);let J=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Oe=j.material;if(Oe)if(Array.isArray(Oe))for(let Ze=0;Ze<Oe.length;Ze++){let ke=Oe[Ze];ep(ke,ne,W,j),J.add(ke)}else ep(Oe,ne,W,j),J.add(Oe)}),E=x.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(C,W,ne=null){let J=this.compile(C,W,ne);return new Promise(j=>{function Oe(){if(J.forEach(function(Ze){let Ve=qe.get(Ze).currentProgram;(Ve===void 0||Ve.isReady())&&J.delete(Ze)}),J.size===0){j(C);return}setTimeout(Oe,10)}Ue.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Fu=null;function n1(C){Fu&&Fu(C)}function tp(){Wr.stop()}function np(){Wr.start()}let Wr=new u0;Wr.setAnimationLoop(n1),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(C){Fu=C,Te.setAnimationLoop(C),C===null?Wr.stop():Wr.start()},Te.addEventListener("sessionstart",tp),Te.addEventListener("sessionend",np),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(C,W);let ne=Te.enabled===!0&&Te.isPresenting===!0,J=T!==null&&(H===null||ne)&&T.begin(y,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(W),W=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,W,H),E=ce.get(C,x.length),E.init(W),E.state.textureUnits=ut.getTextureUnits(),x.push(E),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ie.setFromArrayCamera(W):te.setFromProjectionMatrix(we,$i,W.reversedDepth),Me=this.localClippingEnabled,he=ue.init(this.clippingPlanes,Me),w=Fe.get(C,M.length),w.init(),M.push(w),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let Ze=y.xr.getDepthSensingMesh();Ze!==null&&Ou(Ze,W,-1/0,y.sortObjects)}Ou(C,W,0,y.sortObjects),w.finish(),I!==null&&I.updateLights(E.state.lightsArray),y.sortObjects===!0&&w.sort(O,pe),re=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,re&&B.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),he===!0&&ue.beginShadows();let j=E.state.shadowsArray;if(De.render(j,C,W),he===!0&&ue.endShadows(),(J&&T.hasRenderPass())===!1){let Ze=w.opaque,ke=w.transmissive;if(E.setupLights(),W.isArrayCamera){let Ve=W.cameras;if(ke.length>0)for(let Qe=0,yt=Ve.length;Qe<yt;Qe++){let Lt=Ve[Qe];sp(Ze,ke,C,Lt)}re&&B.render(C);for(let Qe=0,yt=Ve.length;Qe<yt;Qe++){let Lt=Ve[Qe];ip(w,C,Lt,Lt.viewport)}}else ke.length>0&&sp(Ze,ke,C,W),re&&B.render(C),ip(w,C,W)}H!==null&&V===0&&(ut.updateMultisampleRenderTarget(H),ut.updateRenderTargetMipmap(H)),J&&T.end(y),C.isScene===!0&&C.onAfterRender(y,C,W),Le.resetDefaultState(),F=-1,$=null,x.pop(),x.length>0?(E=x[x.length-1],ut.setTextureUnits(E.state.textureUnits),he===!0&&ue.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,I!==null&&I.renderEnd()};function Ou(C,W,ne,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let Ze=W.isArrayCamera?ie:te;if(!C.frustumCulled||C.intersectsFrustum(Ze)){J&&oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let ke=Se.update(C),Ve=C.material;Ve.visible&&w.push(C,ke,Ve,ne,oe.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let Ze=W.isArrayCamera?ie:te;if(!C.frustumCulled||C.intersectsFrustum(Ze)){let ke=Se.update(C),Ve=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),oe.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),oe.copy(ke.boundingSphere.center)),oe.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Ve)){let Qe=ke.groups;for(let yt=0,Lt=Qe.length;yt<Lt;yt++){let Ke=Qe[yt],Dt=Ve[Ke.materialIndex];Dt&&Dt.visible&&w.push(C,ke,Dt,ne,oe.z,Ke,W)}}else Ve.visible&&w.push(C,ke,Ve,ne,oe.z,null,W)}}}let Oe=C.children;for(let Ze=0,ke=Oe.length;Ze<ke;Ze++)Ou(Oe[Ze],W,ne,J)}function ip(C,W,ne,J){let{opaque:j,transmissive:Oe,transparent:Ze}=C;E.setupLightsView(ne),he===!0&&ue.setGlobalState(y.clippingPlanes,ne),J&&ye.viewport(q.copy(J)),j.length>0&&tc(j,W,ne),Oe.length>0&&tc(Oe,W,ne),Ze.length>0&&tc(Ze,W,ne),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function sp(C,W,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let Ke=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new ci(1,1,{generateMipmaps:!0,type:Ke?Oi:Si,minFilter:Js,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let Oe=E.state.transmissionRenderTarget[J.id],Ze=J.viewport||q;Oe.setSize(Ze.z*y.transmissionResolutionScale,Ze.w*y.transmissionResolutionScale);let ke=y.getRenderTarget(),Ve=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Oe),y.getClearColor(Y),xe=y.getClearAlpha(),xe<1&&y.setClearColor(16777215,.5),y.clear(),re&&B.render(ne);let yt=y.toneMapping;y.toneMapping=As;let Lt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),he===!0&&ue.setGlobalState(y.clippingPlanes,J),tc(C,ne,J),ut.updateMultisampleRenderTarget(Oe),ut.updateRenderTargetMipmap(Oe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Dt=0,An=W.length;Dt<An;Dt++){let rn=W[Dt],{object:en,geometry:jn,material:je,group:ri}=rn;if(je.side===fn&&en.layers.test(J.layers)){let Vt=je.side;je.side=Dn,je.needsUpdate=!0,rp(en,ne,J,jn,je,ri),je.side=Vt,je.needsUpdate=!0,Ke=!0}}Ke===!0&&(ut.updateMultisampleRenderTarget(Oe),ut.updateRenderTargetMipmap(Oe))}y.setRenderTarget(ke,Ve,Qe),y.setClearColor(Y,xe),Lt!==void 0&&(J.viewport=Lt),y.toneMapping=yt}function tc(C,W,ne){let J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Oe=C.length;j<Oe;j++){let Ze=C[j],{object:ke,geometry:Ve,group:Qe}=Ze,yt=Ze.material;yt.allowOverride===!0&&J!==null&&(yt=J),ke.layers.test(ne.layers)&&rp(ke,W,ne,Ve,yt,Qe)}}function rp(C,W,ne,J,j,Oe){I!==null&&j.isNodeMaterial&&I.setObject(C,j),C.onBeforeRender(y,W,ne,J,j,Oe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(y,W,ne,J,C,Oe),j.transparent===!0&&j.side===fn&&j.forceSinglePass===!1?(j.side=Dn,j.needsUpdate=!0,y.renderBufferDirect(ne,W,J,j,C,Oe),j.side=Ts,j.needsUpdate=!0,y.renderBufferDirect(ne,W,J,j,C,Oe),j.side=fn):y.renderBufferDirect(ne,W,J,j,C,Oe),C.onAfterRender(y,W,ne,J,j,Oe)}function op(C){let W=0;for(let ne of C)ne.texture!==null&&W++;return W}function Ma(C,W,ne){W.isScene!==!0&&(W=Be);let J=qe.get(C),j=E.state.lights,Oe=E.state.shadowsArray,Ze=j.state.version,ke=me.getParameters(C,j.state,Oe,W,ne,E.state.lightProbeGridArray),Ve=me.getProgramCacheKey(ke),Qe=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=D.get(C.envMap||J.environment,yt),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",Yt),Qe=new Map,J.programs=Qe,J.programVariants=new Map);let Lt=Qe.get(Ve);if(Lt!==void 0){if(J.currentProgram===Lt&&J.lightsStateVersion===Ze)return lp(C,ke),Lt}else ke.uniforms=me.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,ne,ke),C.onBeforeCompile(ke,y),Lt=me.acquireProgram(ke,Ve),Qe.set(Ve,Lt),J.uniforms=ke.uniforms;let Ke=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=ue.uniform),lp(C,ke),J.needsLights=o1(C),J.lightsStateVersion=Ze,J.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.lightProbe.value=j.state.probe,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=op(E.state.lightProbeGridArray),J.currentProgram=Lt,J.uniformsList=null,Lt}function i1(C,W,ne,J,j){let Oe=qe.get(C),Ze=Oe.currentProgram.id+","+J+","+j,ke=Oe.programVariants.get(Ze);return ke===void 0?(ke=Ma(C,W,ne),Oe.programVariants.set(Ze,ke)):(Oe.currentProgram=ke,Oe.uniformsList=null,Oe.outputColorSpace=J,Oe.toneMapping=j),ke}function ap(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Qo.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function lp(C,W){let ne=qe.get(C);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function s1(C,W,ne,J,j){W.isScene!==!0&&(W=Be),ut.resetTextureUnits();let Oe=W.fog,Ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,ke=H===null?y.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Nt.workingColorSpace,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Qe=D.get(J.envMap||Ze,Ve),yt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Lt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ke=!!ne.morphAttributes.position,Dt=!!ne.morphAttributes.normal,An=!!ne.morphAttributes.color,rn=As;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(rn=y.toneMapping);let en=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,jn=en!==void 0?en.length:0,je=qe.get(J),ri=E.state.lights;if(he===!0&&(Me===!0||C!==$)){let gn=C===$&&J.id===F;ue.setState(J,C,gn)}let Vt=!1,Xr=!1;J.version===je.__version?je.needsLights&&je.lightsStateVersion!==ri.state.version||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==Qe||J.fog===!0&&je.fog!==Oe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ue.numPlanes||je.numIntersection!==ue.numIntersection)||je.vertexAlphas!==yt||je.vertexTangents!==Lt||je.morphTargets!==Ke||je.morphNormals!==Dt||je.morphColors!==An||je.morphTargetsCount!==jn||je.numLightProbeGrids!==op(E.state.lightProbeGridArray)?Vt=!0:(je.outputColorSpace!==ke||je.toneMapping!==rn)&&(Xr=!0):(Vt=!0,je.__version=J.version);let Qn=je.currentProgram;(Vt===!0||Xr===!0)&&(Qn=Xr===!0?i1(J,W,j,ke,rn):Ma(J,W,j),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Qn,je));let nc=!1,mr=!1,$r=!1,Ot=Qn.getUniforms(),Xn=je.uniforms;if(ye.useProgram(Qn.program)&&(nc=!0,mr=!0,$r=!0),J.id!==F&&(F=J.id,mr=!0),nc||$!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ot.setValue(N,"projectionMatrix",C.projectionMatrix),Ot.setValue(N,"viewMatrix",C.matrixWorldInverse);let On=Ot.map.cameraPosition;On!==void 0&&On.setValue(N,ve.setFromMatrixPosition(C.matrixWorld)),rt.logarithmicDepthBuffer&&Ot.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ot.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,mr=!0,$r=!0)}if(je.needsLights&&(ri.state.sunShadowMap.length>0&&Ot.setValue(N,"sunShadowMap",ri.state.sunShadowMap,ut),ri.state.directionalShadowMap.length>0&&Ot.setValue(N,"directionalShadowMap",ri.state.directionalShadowMap,ut),ri.state.spotShadowMap.length>0&&Ot.setValue(N,"spotShadowMap",ri.state.spotShadowMap,ut),ri.state.pointShadowMap.length>0&&Ot.setValue(N,"pointShadowMap",ri.state.pointShadowMap,ut)),j.isSkinnedMesh){Ot.setOptional(N,j,"bindMatrix"),Ot.setOptional(N,j,"bindMatrixInverse");let gn=j.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ot.setValue(N,"boneTexture",gn.boneTexture,ut))}j.isBatchedMesh&&(Ot.setOptional(N,j,"batchingTexture"),Ot.setValue(N,"batchingTexture",j._matricesTexture,ut),Ot.setOptional(N,j,"batchingIdTexture"),Ot.setValue(N,"batchingIdTexture",j._indirectTexture,ut),Ot.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&Ot.setValue(N,"batchingColorTexture",j._colorsTexture,ut));let ls=ne.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&fe.update(j,ne,Qn),(mr||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Ot.setValue(N,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Xn.envMapIntensity.value=W.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=bb()),mr){if(Ot.setValue(N,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&r1(Xn,$r),Oe&&J.fog===!0&&Ie.refreshFogUniforms(Xn,Oe),Ie.refreshMaterialUniforms(Xn,J,U,Pe,E.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){let gn=_,On=0;for(let Gs of E.state.lightProbeGridArray)Gs.texture!==null&&(gn.textures[On]=Gs.texture,gn.min[On]=Gs.boundingBox.min,gn.max[On]=Gs.boundingBox.max,gn.resolution[On]=Gs.resolution,On++);for(let Gs in gn)gn[Gs].length=On;Xn.probesSH.value=gn.textures,Xn.probesMin.value=gn.min,Xn.probesMax.value=gn.max,Xn.probesResolution.value=gn.resolution}Qo.upload(N,ap(je),Xn,ut)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Qo.upload(N,ap(je),Xn,ut),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ot.setValue(N,"center",j.center),Ot.setValue(N,"modelViewMatrix",j.modelViewMatrix),Ot.setValue(N,"normalMatrix",j.normalMatrix),Ot.setValue(N,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let gn=J.uniformsGroups;for(let On=0,Gs=gn.length;On<Gs;On++){let hp=gn[On];it.update(hp,Qn),it.bind(hp,Qn)}}return Qn}function r1(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function o1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,W,ne){let J=qe.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),qe.get(C.texture).__webglTexture=W,qe.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let ne=qe.get(C);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,ne=0){H=C,G=W,V=ne;let J=null,j=!1,Oe=!1;if(C){let ke=qe.get(C);if(ke.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(N.FRAMEBUFFER,ke.__webglFramebuffer),q.copy(C.viewport),ge.copy(C.scissor),Ae=C.scissorTest,ye.viewport(q),ye.scissor(ge),ye.setScissorTest(Ae),F=-1;return}else if(ke.__webglFramebuffer===void 0)ut.setupRenderTarget(C);else if(ke.__hasExternalTextures)ut.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let yt=C.depthTexture;if(ke.__boundDepthTexture!==yt){if(yt!==null&&qe.has(yt)&&(C.width!==yt.image.width||C.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);let Qe=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?J=Qe[W][ne]:J=Qe[W],j=!0):C.samples>0&&ut.useMultisampledRTT(C)===!1?J=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?J=Qe[ne]:J=Qe,q.copy(C.viewport),ge.copy(C.scissor),Ae=C.scissorTest}else q.copy(le).multiplyScalar(U).floor(),ge.copy(de).multiplyScalar(U).floor(),Ae=ee;if(ne!==0&&(J=L),ye.bindFramebuffer(N.FRAMEBUFFER,J)&&ye.drawBuffers(C,J),ye.viewport(q),ye.scissor(ge),ye.setScissorTest(Ae),j){let ke=qe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,ne)}else if(Oe){let ke=W;for(let Ve=0;Ve<C.textures.length;Ve++){let Qe=qe.get(C.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,Qe.__webglTexture,ne,ke)}}else if(C!==null&&ne!==0){let ke=qe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,ne)}F=-1};function cp(C){let W=qe.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=rt.textureFormatReadable(C.format),W.__typeReadable=rt.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,ne,J,j,Oe,Ze,ke=0){if(!(C&&C.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){ye.bindFramebuffer(N.FRAMEBUFFER,Ve);try{let Qe=C.textures[ke],yt=Qe.format,Lt=Qe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ke);let Ke=cp(Qe);if(Ke.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&ne>=0&&ne<=C.height-j&&N.readPixels(W,ne,J,j,Ce.convert(yt),Ce.convert(Lt),Oe)}finally{let Qe=H!==null?qe.get(H).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,W,ne,J,j,Oe,Ze,ke=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(W>=0&&W<=C.width-J&&ne>=0&&ne<=C.height-j){ye.bindFramebuffer(N.FRAMEBUFFER,Ve);let Qe=C.textures[ke],yt=Qe.format,Lt=Qe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ke);let Ke=cp(Qe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.bufferData(N.PIXEL_PACK_BUFFER,Oe.byteLength,N.STREAM_READ),N.readPixels(W,ne,J,j,Ce.convert(yt),Ce.convert(Lt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let An=H!==null?qe.get(H).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,An);let rn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Lm(N,rn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Oe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Dt),N.deleteSync(rn),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,ne=0){let J=Math.pow(2,-ne),j=Math.floor(C.image.width*J),Oe=Math.floor(C.image.height*J),Ze=W!==null?W.x:0,ke=W!==null?W.y:0;ut.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,Ze,ke,j,Oe),ye.unbindTexture()},this.copyTextureToTexture=function(C,W,ne=null,J=null,j=0,Oe=0){let Ze,ke,Ve,Qe,yt,Lt,Ke,Dt,An,rn=C.isCompressedTexture?C.mipmaps[Oe]:C.image;if(ne!==null)Ze=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,Ve=ne.isBox3?ne.max.z-ne.min.z:1,Qe=ne.min.x,yt=ne.min.y,Lt=ne.isBox3?ne.min.z:0;else{let Ot=Math.pow(2,-j);Ze=Math.floor(rn.width*Ot),ke=Math.floor(rn.height*Ot),C.isDataArrayTexture?Ve=rn.depth:C.isData3DTexture?Ve=Math.floor(rn.depth*Ot):Ve=1,Qe=0,yt=0,Lt=0}J!==null?(Ke=J.x,Dt=J.y,An=J.z):(Ke=0,Dt=0,An=0);let en=Ce.convert(W.format),jn=Ce.convert(W.type),je;W.isData3DTexture?(ut.setTexture3D(W,0),je=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ut.setTexture2DArray(W,0),je=N.TEXTURE_2D_ARRAY):(ut.setTexture2D(W,0),je=N.TEXTURE_2D),ye.activeTexture(N.TEXTURE0),ye.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),ye.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ye.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let ri=ye.getParameter(N.UNPACK_ROW_LENGTH),Vt=ye.getParameter(N.UNPACK_IMAGE_HEIGHT),Xr=ye.getParameter(N.UNPACK_SKIP_PIXELS),Qn=ye.getParameter(N.UNPACK_SKIP_ROWS),nc=ye.getParameter(N.UNPACK_SKIP_IMAGES);ye.pixelStorei(N.UNPACK_ROW_LENGTH,rn.width),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rn.height),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),ye.pixelStorei(N.UNPACK_SKIP_ROWS,yt),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let mr=C.isDataArrayTexture||C.isData3DTexture,$r=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Ot=qe.get(C),Xn=qe.get(W),ls=qe.get(Ot.__renderTarget),gn=qe.get(Xn.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,ls.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let On=0;On<Ve;On++)mr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,j,Lt+On),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Oe,An+On)),N.blitFramebuffer(Qe,yt,Qe+Ze,yt+ke,Ke,Dt,Ke+Ze,Dt+ke,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||qe.has(C)){let Ot=qe.get(C),Xn=qe.get(W);ye.bindFramebuffer(N.READ_FRAMEBUFFER,P),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let ls=0;ls<Ve;ls++)mr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,j,Lt+ls):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,j),$r?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xn.__webglTexture,Oe,An+ls):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xn.__webglTexture,Oe),j!==0?N.blitFramebuffer(Qe,yt,Qe+Ze,yt+ke,Ke,Dt,Ke+Ze,Dt+ke,N.COLOR_BUFFER_BIT,N.NEAREST):$r?N.copyTexSubImage3D(je,Oe,Ke,Dt,An+ls,Qe,yt,Ze,ke):N.copyTexSubImage2D(je,Oe,Ke,Dt,Qe,yt,Ze,ke);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $r?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(je,Oe,Ke,Dt,An,Ze,ke,Ve,en,jn,rn.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(je,Oe,Ke,Dt,An,Ze,ke,Ve,en,rn.data):N.texSubImage3D(je,Oe,Ke,Dt,An,Ze,ke,Ve,en,jn,rn):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Oe,Ke,Dt,Ze,ke,en,jn,rn.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Oe,Ke,Dt,rn.width,rn.height,en,rn.data):N.texSubImage2D(N.TEXTURE_2D,Oe,Ke,Dt,Ze,ke,en,jn,rn);ye.pixelStorei(N.UNPACK_ROW_LENGTH,ri),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Xr),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Qn),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,nc),Oe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&N.generateMipmap(je),ye.unbindTexture()},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ut.setTextureCube(C,0):C.isData3DTexture?ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ut.setTexture2DArray(C,0):ut.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){G=0,V=0,H=null,ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var nu=class extends Yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ot;e.deleteAttribute("uv");let t=new Mn({side:Dn}),i=new Mn,s=new pl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Mt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Cn(e,i,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let h=new Mt(e,na(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let l=new Mt(e,na(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let c=new Mt(e,na(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new Mt(e,na(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Mt(e,na(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Mt(e,na(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function na(n){return new cl({color:0,emissive:16777215,emissiveIntensity:n})}var hi=[{id:"nugget",name:"Nugget",kind:"Chick",rar:"common",st:[7,8,5,3],cd:9,pow:"Big flap",txt:"Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds."},{id:"slick",name:"Slick",kind:"Penguin",rar:"common",st:[8,5,6,4],cd:8,pow:"Belly slide",txt:"Dives across the court, takes out anyone in the way and comes up with the ball."},{id:"bonk",name:"Bonk",kind:"Ram",rar:"common",st:[6,5,4,9],cd:8,pow:"Headbutt",txt:"Charges horns first, flattening opponents and knocking the ball loose."},{id:"ribbit",name:"Ribbit",kind:"Frog",rar:"common",st:[5,9,6,3],cd:9,pow:"Tongue snatch",txt:"Whips out the costume tongue and pulls the ball in from up to half a court away."},{id:"boulder",name:"Boulder",kind:"Golem",rar:"rare",st:[3,4,5,10],cd:12,pow:"Quake slam",txt:"Leaps up and stomps the court. Every grounded opponent nearby falls over."},{id:"inky",name:"Inky",kind:"Octopus",rar:"rare",st:[6,6,7,5],cd:11,pow:"Ink smoke",txt:"Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim."},{id:"prickle",name:"Prickle",kind:"Cactus",rar:"rare",st:[4,5,9,6],cd:11,pow:"Spike armour",txt:"Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball."},{id:"gizmo",name:"Gizmo",kind:"Robot",rar:"rare",st:[6,4,8,6],cd:12,pow:"Ball magnet",txt:"Rips the ball from anyone close, then pulls loose balls in for 3 seconds."},{id:"brrutus",name:"Brrutus",kind:"Yeti",rar:"epic",st:[5,6,7,9],cd:12,pow:"Deep freeze",txt:"Locks the closest opponent in a block of ice for over 2 seconds."},{id:"boo",name:"Boo",kind:"Ghost",rar:"epic",st:[8,7,7,3],cd:10,pow:"Vanish",txt:"With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it."},{id:"tank",name:"Tank",kind:"Turtle",rar:"epic",st:[4,4,8,9],cd:13,pow:"Shell wall",txt:"Plants a giant shell for 5 seconds. Opponents and their shots bounce off it."},{id:"slink",name:"Slink",kind:"Snake",rar:"epic",st:[9,6,7,4],cd:15,pow:"Slithery dribbles",txt:"For 8 seconds every dribble move is quicker, chains with almost no wait and is far more likely to break ankles."},{id:"ember",name:"Ember",kind:"Dragon",rar:"legend",st:[7,8,9,7],cd:12,pow:"Fireball",txt:"Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra."},{id:"orbit",name:"Orbit",kind:"Alien",rar:"legend",st:[6,8,10,5],cd:14,pow:"Black hole",txt:"Opens a black hole that drags opponents in and flings the ball back to Orbit."},{id:"regal",name:"King Regal",kind:"Lion",rar:"legend",st:[7,9,7,9],cd:13,pow:"Royal slam",txt:"Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near."},{id:"patch",name:"Patch",kind:"Scarecrow",rar:"legend",st:[8,7,8,6],cd:13,pow:"Leaf dash",txt:"Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession."},{id:"flurry",name:"Flurry",kind:"Snowman",rar:"legend",st:[5,6,9,8],cd:12,pow:"Snow hook",txt:"Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside."},{id:"stretch",name:"Stretch",kind:"Giraffe",rar:"mythic",st:[5,9,5,12],cd:14,pow:"Snatch block",big:1,up:.85,txt:"Press it on any opponent\u2019s shot. From anywhere on the court he leaps up, snatches the ball out of the air and lands at full sprint.",pas:"Long reach. He blocks, rebounds and contests shots from further away than anyone."},{id:"cinder",name:"Cinder",kind:"Phoenix",rar:"mythic",st:[8,8,12,6],cd:15,pow:"Heat check",txt:"Catches fire for 8 seconds. The green window is far bigger from any spot, and every basket adds 4 more seconds.",pas:"Cold-blooded. Moving and tight defence shrink the green window only half as much."},{id:"slack",name:"Slack",kind:"Snake",rar:"mythic",st:[9,7,9,7],cd:16,pow:"Slither and spin",txt:"For 8 seconds his dribbles are quicker and break ankles. Press power again while you have the ball and he spins into a jump shot nobody can stop. It goes in from anywhere, but he only gets 2 a game. Slink\u2019s older brother."}],vn=Object.fromEntries(hi.map(n=>[n.id,n])),ui={common:["Common","#5d6b78"],rare:["Rare","#1f6fb2"],epic:["Epic","#8b3a9c"],legend:["Legendary","#b5730a"],mythic:["Mythic","#c2143f"]},ji=["common","rare","epic","legend","mythic"];var Qi=Math.PI,Dr=[{id:"base",name:"Standard",rar:"common",dur:.54,win:1,hop:1,txt:"Clean two-foot form. No surprises.",k:[[0,.38,1.2,-.12],[.35,.34,1.65,-.1],[.7,.14,2.55,-.08],[1,.2,2.98,-.06]]},{id:"push",name:"Push shot",rar:"common",dur:.48,win:.92,hop:.75,txt:"Shoved straight from the chest. Quick but less forgiving.",both:1,k:[[0,.4,1.3,0],[.5,.36,1.8,0],[1,.5,2.72,0]]},{id:"high",name:"High release",rar:"common",dur:.58,win:1.06,hop:1.05,txt:"Let go at full stretch, so it is harder to contest.",hard:.15,k:[[0,.36,1.3,-.1],[.4,.26,2.2,-.1],[.7,.02,2.82,-.1],[1,.08,3.12,-.1]]},{id:"quick",name:"Quick flick",rar:"rare",dur:.42,win:1,hop:.85,txt:"Barely dips before it is gone.",k:[[0,.34,1.6,-.1],[.4,.24,2.3,-.1],[1,.2,2.96,-.06]]},{id:"side",name:"Sidewinder",rar:"rare",dur:.5,win:1.1,hop:1,txt:"Loads up beside the ear and slings across.",k:[[0,.36,1.2,-.3],[.4,.2,1.9,-.42],[.75,.02,2.55,-.46],[1,.18,2.96,-.18]]},{id:"hang",name:"Hang time",rar:"rare",dur:.6,win:1.22,hop:1.45,tuck:1,txt:"Huge lift with a pause at the top. The widest rare window.",k:[[0,.38,1.1,-.1],[.4,.3,1.9,-.1],[.65,.1,2.7,-.08],[.85,.05,2.75,-.08],[1,.2,3,-.06]]},{id:"fade",name:"Fadeaway",rar:"epic",dur:.5,win:1.14,hop:1.1,lean:-.4,kick:1,hard:.35,drift:-2.6,txt:"Drifts back from the hoop, so contests hurt it less.",k:[[0,.36,1.3,-.1],[.4,.28,2,-.12],[.7,.02,2.72,-.12],[1,.12,3.05,-.1]]},{id:"onehand",name:"One hander",rar:"epic",dur:.45,win:1.16,hop:1,solo:1,txt:"The off hand never touches it.",k:[[0,.34,1.2,-.32],[.35,.36,1.9,-.34],[.7,.12,2.7,-.3],[1,.24,3.02,-.2]]},{id:"turn",name:"Turnaround",rar:"epic",dur:.5,win:1.18,hop:1.1,turn:Qi,hard:.25,txt:"Starts with the back to the hoop and spins into the shot.",k:[[0,.4,1.2,0],[.45,.3,2,-.08],[.75,.1,2.7,-.1],[1,.18,3.02,-.08]]},{id:"catapult",name:"Catapult",rar:"legend",dur:.48,win:1.36,hop:1.05,both:1,hard:.2,txt:"Loads behind the head and whips over the top.",k:[[0,.36,1.5,0],[.4,.12,2.65,0],[.72,-.36,2.55,0],[1,.22,3.08,0]]},{id:"lightning",name:"Lightning",rar:"legend",dur:.35,win:1.22,hop:.85,txt:"The fastest release in the game.",k:[[0,.3,2,-.1],[.45,.16,2.6,-.08],[1,.2,3,-.06]]},{id:"cyclone",name:"Cyclone",rar:"legend",dur:.52,win:1.45,hop:1.4,turn:Qi*2,hard:.3,txt:"A full spin in the air before the flick. The biggest window of all.",k:[[0,.36,1.2,-.1],[.4,.24,1.8,0],[.75,.08,2.75,-.08],[1,.2,3.04,-.06]]}],uo=[1,.62,2.87,-.04],iu=[-.2,.9,-1.15,1.45],Ps=[{id:"one",name:"One-hand slam",rar:"common",d:.5,h:.45,range:3,pow:.1,fl:0,txt:"Simple and fast.",legs:iu,k:[[0,.35,1.1,-.3],[.45,.2,2.5,-.35],[.72,.05,3.15,-.25],uo]},{id:"two",name:"Two-hand power",rar:"common",d:.52,h:.4,range:2.8,pow:.35,fl:0,both:1,hang:.35,txt:"Strong through contact, then hangs on the rim.",legs:[-.5,1.1,-.9,1.3],k:[[0,.4,1.2,0],[.5,.25,2.6,0],[.75,-.08,3.05,0],[1,.62,2.87,0]]},{id:"toma",name:"Tomahawk",rar:"common",d:.58,h:.6,range:3.4,pow:.15,fl:2,txt:"Cocked way back behind the head.",legs:iu,k:[[0,.35,1.1,-.3],[.4,.2,2.4,-.35],[.68,-.5,2.72,-.28],[.85,-.1,3.2,-.2],uo]},{id:"reverse",name:"Reverse",rar:"rare",d:.62,h:.6,range:3.2,pow:.25,fl:4,both:1,spin:Qi,txt:"Turns around in the air and throws it in backwards.",legs:[-.7,1.4,-.7,1.4],k:[[0,.4,1.2,0],[.45,.35,2.2,0],[.78,.12,3.12,0],[1,-.58,2.88,0]]},{id:"clutch",name:"Double clutch",rar:"rare",d:.66,h:.75,range:3.4,pow:.3,fl:4,both:1,txt:"Shows it, hides it, then brings it back up.",legs:[-1.2,1.7,-1.2,1.7],k:[[0,.4,1.2,0],[.28,.3,2.8,0],[.55,.42,1.25,0],[.8,-.05,3.05,0],[1,.62,2.87,0]]},{id:"hammer",name:"Side hammer",rar:"rare",d:.6,h:.6,range:3.6,pow:.3,fl:4,roll:.5,txt:"Leans sideways and swings it round the outside.",legs:[.2,1.3,-1.3,1.2],k:[[0,.35,1.1,-.35],[.45,.05,1.9,-.82],[.75,.1,2.8,-.72],[1,.6,2.87,-.06]]},{id:"statue",name:"Statue of Liberty",rar:"rare",d:.68,h:.8,range:4,pow:.1,fl:5,txt:"Arm straight up the whole way.",legs:[.2,.5,-1.2,1.5],k:[[0,.35,1.1,-.3],[.25,.05,3.15,-.28],[.8,0,3.25,-.25],uo]},{id:"wind",name:"Windmill",rar:"epic",d:.78,h:.95,range:4,pow:.25,fl:8,txt:"A full circle down, back and over.",legs:[-.3,1.3,-1.1,1.6],k:[[0,.4,1.2,-.3],[.18,.62,2.1,-.3],[.34,.58,1,-.36],[.5,-.12,.82,-.5],[.66,-.62,1.7,-.5],[.82,-.25,2.95,-.38],uo]},{id:"t360",name:"360",rar:"epic",d:.74,h:.9,range:3.8,pow:.25,fl:8,spin:Qi*2,txt:"One full spin before the slam.",legs:[-.6,1.5,-.8,1.5],k:[[0,.4,1.2,-.2],[.4,.28,1.9,-.16],[.76,.08,3.05,-.24],uo]},{id:"cradle",name:"Rock the cradle",rar:"epic",d:.74,h:.9,range:4,pow:.3,fl:8,txt:"Cuffs the ball on the wrist and rocks it round.",legs:iu,k:[[0,.35,1.1,-.35],[.28,.45,1.5,-.45],[.5,-.45,1.35,-.6],[.7,-.45,2.4,-.52],[.86,-.05,3.15,-.3],uo]},{id:"behind",name:"Behind the back",rar:"epic",d:.78,h:.95,range:3.8,pow:.2,fl:9,swap:.52,txt:"Swaps hands behind the back in mid-air.",legs:[-.8,1.6,-.8,1.6],k:[[0,.35,1.1,-.35],[.3,.1,1.5,-.5],[.45,-.36,1.2,-.28],[.58,-.36,1.2,.26],[.7,.15,1.7,.5],[.85,.02,3.05,.3],[1,.62,2.87,.04]]},{id:"east",name:"Eastbay",rar:"legend",d:.84,h:1.1,range:4.4,pow:.3,fl:14,swap:.55,txt:"Between the legs, switches hands and hammers it home.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"scorp",name:"Scorpion",rar:"legend",d:.84,h:1.1,range:4,pow:.35,fl:15,spin:Qi,early:1,lean:-.75,txt:"Back to the hoop, ball up behind like a tail, finished without looking.",legs:[.55,2,.4,2.1],k:[[0,.4,1.2,-.3],[.3,.25,1.3,-.42],[.55,-.45,1.35,-.36],[.75,-.72,2.2,-.24],[.9,-.6,2.95,-.1],[1,-.6,2.86,0]]},{id:"wind360",name:"360 windmill",rar:"legend",d:.9,h:1.2,range:4.2,pow:.3,fl:16,spin:Qi*2,txt:"Full spin and full circle at once.",legs:[-.5,1.5,-1.1,1.6],k:[[0,.4,1.2,-.3],[.2,.6,2,-.3],[.36,.55,1,-.36],[.52,-.12,.85,-.5],[.67,-.6,1.7,-.5],[.83,-.25,2.95,-.38],uo]},{id:"east360",name:"360 Eastbay",rar:"legend",d:.94,h:1.3,range:4.2,pow:.3,fl:18,spin:Qi*2,swap:.55,txt:"Spins a full turn while the ball goes between the legs.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"honey",name:"Honey dip",rar:"legend",d:.76,h:1.2,range:4,pow:.5,fl:14,up:.42,hang:.8,txt:"Arm through the rim to the elbow, then hangs there.",legs:iu,k:[[0,.35,1.1,-.3],[.5,.1,2.6,-.3],[.78,0,3.3,-.2],[1,.64,2.55,-.03]]},{id:"flip",name:"Front flip",rar:"legend",d:.96,h:1.35,range:4.4,pow:.3,fl:18,both:1,flip:Qi*2,txt:"A full somersault, then two hands. Only a mascot would try it.",legs:[-1.9,2.1,-1.9,2.1],k:[[0,.4,1.3,0],[.3,.34,1.5,0],[.65,.34,1.6,0],[.86,-.05,3.05,0],[1,.62,2.87,0]]}],Nr=[{id:"pump",name:"Fist pump",rar:"common",txt:"Short, sharp and straight back on defence."},{id:"flex",name:"Flex",rar:"common",txt:"Both arms, for everyone at the fence."},{id:"arms",name:"Arms up",rar:"common",txt:"Arms to the sky, holding it."},{id:"shimmy",name:"Shimmy",rar:"rare",txt:"All shoulders."},{id:"salute",name:"Salute",rar:"rare",txt:"Feet together, hand to the brow."},{id:"cold",name:"Cold blood",rar:"rare",txt:"Taps the veins in the forearm."},{id:"nap",name:"Nap time",rar:"epic",txt:"Puts the defence to bed."},{id:"bow",name:"Take a bow",rar:"epic",txt:"Thank you, thank you."},{id:"archer",name:"Archer",rar:"epic",txt:"Draws it back and lets one fly."},{id:"crown",name:"Crown me",rar:"legend",txt:"Sets the crown on, then opens up to the crowd."},{id:"moon",name:"Moon slide",rar:"legend",txt:"Walks forward, goes backward."},{id:"robot",name:"The robot",rar:"legend",txt:"Stiff joints, perfect timing."},{id:"bflip",name:"Backflip",rar:"legend",txt:"In the full costume. Do not try this in yours."}];function su(n,e){let t=Math.sin,i=Math.abs,s={L:[.4,1.25,.1],R:[-.4,1.25,.1],lean:0,roll:0,cr:.08,yaw:0,hop:0,back:0,flip:0,look:0,tilt:0,fwd:0},r=Yn(0,.25,e);if(n==="pump"){let o=i(t(e*7));s.R=[-.26,1.5+.55*o,.42],s.lean=.12,s.cr=.16+.14*(1-o),s.L=[.42,1.35,.2]}else if(n==="flex"){let o=.05*t(e*9);s.L=[.5,2.3+o,.06],s.R=[-.5,2.3+o,.06],s.lean=-.08,s.cr=.2,s.yaw=.3*t(e*3),s.look=-.1}else if(n==="arms")s.L=[.34,1.4+1.4*r,.06],s.R=[-.34,1.4+1.4*r,.06],s.lean=-.12*r,s.look=-.3,s.hop=.12*i(t(e*6))*(e<.9?1:0);else if(n==="shimmy"){let o=t(e*15);s.roll=.17*o,s.yaw=.22*o,s.L=[.58,1.55+.14*o,.22],s.R=[-.58,1.55-.14*o,.22],s.cr=.26,s.lean=.06+.1*t(e*3)}else if(n==="salute"){if(s.R=[-.13,1.3+1.02*r,.3*r+.05],s.L=[.36,1.2,.02],s.cr=0,s.lean=-.04,e>1.25){let o=Yn(1.25,1.45,e);s.R=[-.13-.35*o,2.32-.3*o,.3+.2*o]}}else if(n==="cold"){let o=i(t(e*11));s.L=[-.02,1.86,.46],s.R=[.16,1.93+.13*o,.5],s.lean=.06,s.look=.2,s.cr=.12}else if(n==="nap")s.L=[.28,1.5+.78*r,.18],s.R=[.13,1.5+.7*r,.26],s.tilt=-.42*r,s.roll=-.1*r,s.look=.08,s.cr=.1+.04*t(e*4);else if(n==="bow"){let o=Yn(.1,.6,e)*(1-Yn(1.25,1.7,e));s.lean=1.05*o,s.L=[.72,1.75-.1*o,-.12],s.R=[.1,1.5-.05*o,.36],s.cr=.06}else if(n==="archer"){let o=Yn(.2,.85,e),a=e>1?Yn(1,1.1,e):0;s.yaw=-.85*r,s.L=[.5*r+.1,1.98,.5],s.R=[.1-.42*o-.3*a,2.02+.2*a,.5-.36*o-.15*a],s.cr=.18,s.look=-.06}else if(n==="crown"){let o=Yn(.1,.55,e),a=Yn(.95,1.25,e);s.L=[.22+.62*a,1.5+1.22*o-.75*a,.1],s.R=[-.22-.62*a,1.5+1.22*o-.75*a,.1],s.look=.12*o-.35*a,s.lean=-.1*a,s.cr=.1}else if(n==="moon")s.fwd=2.3,s.back=-1.35*Yn(0,1.7,e)*1.2,s.lean=.1,s.look=.05,s.L=[.4,1.3+.1*t(e*8),.2*t(e*8)],s.R=[-.14,2.46,.26];else if(n==="robot"){let o=Math.floor(e*4.2)%4,a=[[[.42,1.62,.46],[-.42,1.2,.1]],[[.42,2.2,.2],[-.42,1.62,.46]],[[.62,1.62,.1],[-.42,2.2,.2]],[[.42,1.2,.1],[-.62,1.62,.1]]][o];s.L=a[0],s.R=a[1],s.yaw=[-.4,0,.4,0][o],s.tilt=[.12,-.12,.12,-.12][o],s.cr=o%2?.2:.02}else if(n==="bflip"){let o=(e-.3)/.75;if(o<0)s.cr=.5*Yn(0,.3,e),s.L=[.4,1.25,-.25],s.R=[-.4,1.25,-.25];else if(o<1){s.hop=t(o*Qi)*1.45,s.flip=-Qi*2*Yn(.05,.95,o);let a=t(o*Qi);s.L=[.3,2.3-a*.9,.15+a*.25],s.R=[-.3,2.3-a*.9,.15+a*.25],s.tuck=a}else s.cr=.45*(1-Yn(1.05,1.35,e)),s.L=[.5,2.5,.05],s.R=[-.5,2.5,.05],s.look=-.15}return s}var wi=Object.fromEntries(Nr.map(n=>[n.id,n])),Pn=Object.fromEntries(Dr.map(n=>[n.id,n])),Vn=Object.fromEntries(Ps.map(n=>[n.id,n]));var Cl=n=>{let e=n&&typeof n=="object"?n:{},t=(i,s,r)=>typeof s=="string"&&Object.hasOwn(i,s)?s:r;return{js:t(Pn,e.js,"base"),open:t(Vn,e.open,"one"),traf:t(Vn,e.traf,"two"),cel:t(wi,e.cel,"pump")}};function M0(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=n[t-1]||i,o=n[t+2]||s,a=Math.max(0,Math.min(1,(e-i[0])/(s[0]-i[0]))),h=a*a,l=h*a,c=[1,2,3].map(u=>{let f=(s[u]-r[u])*.5*(r===i?.6:1),d=(o[u]-i[u])*.5*(o===s?.6:1);return(2*l-3*h+1)*i[u]+(l-2*h+a)*f+(-2*l+3*h)*s[u]+(l-h)*d});return c[1]=Math.min(c[1],2.95-.25*Math.abs(c[2])),c}var Yn=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t));function ru(n,e){let t=Vn[n],i=Math.sin(Math.min(1,e*1.05)*Qi)**.7,s=t.legs;return{ball:M0(t.k,e),both:!!t.both,hand:t.swap&&e>t.swap?0:1,spin:(t.spin||0)*(t.early?Yn(.05,.5,e):Yn(.1,.82,e)),flip:(t.flip||0)*Yn(.12,.84,e),lean:(t.lean||.12)*i,roll:(t.roll||0)*i,legs:[s[0]*i,.25+s[1]*i,s[2]*i,.25+s[3]*i]}}function Pl(n,e){let t=Pn[n];e=Math.min(1,e);let i=Yn(.3,1,e);return{ball:M0(t.k,e),both:!!t.both,solo:!!t.solo,hand:1,spin:t.turn?t.turn*(Yn(.1,.8,e)-1):0,lean:(t.lean||0)*i,kick:t.kick?i:0,tuck:t.tuck?i:0}}var is=17.5,Ls=9.4,yn=15.5,zt=3.85,vs=.44,ii=.2,Il=yn+.72,Mb=1.2,S0=18.8,w0=10.6,Bi=17.6,di=9.5,ts=20,nr=8.4,Nl=1/60,pi={rookie:{n:"Rookie",green:.1,slop:.25,fool:.45,spd:.8,react:.3,steal:.3,pw:.25,dr:.35,lag:2.6,lvl:1,win:100},pro:{n:"Pro",green:.22,slop:.17,fool:.65,spd:.92,react:.6,steal:.6,pw:.6,dr:.8,lag:5,lvl:2,win:160},star:{n:"All-star",green:.38,slop:.115,fool:.85,spd:1,react:.85,steal:.95,pw:1.2,dr:1.3,lag:9,lvl:4,win:240}},Sb=["flutter","slide","ram","tongue","quake","spikes","magnet","ice","fire","leaf","hook","arm","snat","push","heat","cel","slith","spinj"],ns={d:.6,up:.28,uses:2},cu=n=>n.m.id==="slack"&&n.spins>0&&n.fx.slith>0&&n.fx.slith<7.75&&!(n.fx.spinj>0)&&!n.stun&&!n.dunk&&!n.hold,A0={cross:{n:"Crossover",d:.32},behind:{n:"Behind the back",d:.38},tween:{n:"Between the legs",d:.36},spin:{n:"Spin move",d:.46},step:{n:"Step back",d:.4},hesi:{n:"Hesitation",d:.36}},wb=Object.keys(A0),Eb=Ps.map(n=>n.id),tn=Math.random,fo=Math.PI,jt=(n,e,t)=>Math.max(e,Math.min(t,n)),er=(n,e,t)=>n+(e-n)*t,kr=n=>n<0?-1:1,R0=n=>n[tn()*n.length|0],po=()=>(tn()+tn()+tn()-1.5)/1.5,In=Math.hypot,Q=null,Ei=n=>n?-yn:yn,sr=n=>n?-1:1,Zn=(n,e)=>n.m.st[e]+(n.lvl-1)*.5,st=(...n)=>Q.ev.push(n),It=(n,e)=>In(n.x-e.x,(n.z||0)-(e.z||0)),ys=n=>({x:Ei(n.team),z:0}),es=n=>In(Ei(n.team)-n.x,n.z),Un=n=>Q.teams[1-n.team],tr=(n,e)=>e.reduce((t,i)=>!t||It(i,n)<It(t,n)?i:t,null),fd=(n,e)=>Un(n).filter(t=>It(t,n)<e),cn=(n,e)=>{let t=e.x-n.x,i=(e.z||0)-n.z,s=In(t,i)||1;return[t/s,i/s]},kl=(n,e)=>{let[t,i]=cn(n,e);n.dx=t,n.dz=i};function Tb(n,e,t,i=1){return{m:vn[n],team:e,i:t,lvl:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,dx:sr(e),dz:0,hand:1,gnd:!0,stun:0,stun0:0,cd:vn[n].cd*.4,fx:{},ch:0,chT:0,dunk:null,hold:0,mv:null,mvc:0,spam:0,burst:0,beat:0,step:0,got:9,stl:0,safe:0,sw:0,ai:{},pts:0,blk:0,ste:0,ank:0,flair:0,tx:0,ty:0,tz:0,dr:0,sj:null,spins:n==="slack"?ns.uses:0,hum:null,name:"",load:Cl()}}function dd(n){let e=(i,s)=>i.map((r,o)=>Object.assign(Tb(r.id,s,o,r.lvl),{hum:r.hum||null,name:r.name||"",load:Cl(r.load)})),t=[...e(n.teams[0],0),...e(n.teams[1],1)];return Q={pl:t,teams:[t.filter(i=>!i.team),t.filter(i=>i.team)],score:[0,0],time:n.len*60,ph:"ready",pt:1.4,ot:!1,D:pi[n.foe]||pi.pro,o:n,inp:n.ctl||[null,null],ctl:[n.ctl&&n.ctl[0]?0:-1,n.ctl&&n.ctl[1]?0:-1],ent:[],eid:1,ev:[],b:{x:0,y:3,z:0,vx:0,vy:0,vz:0,own:null,last:null,shot:null,no:null,noT:0,to:null,fire:!1,snow:!1,spin:!1,idle:0}},pd(),st("call","Tip-off"),Q}function C0(n){let e=[["common"],["common","rare"],["rare","epic"],["epic","legend"]][jt(n-1,0,3)],t=i=>R0(i.filter(s=>e.includes(s.rar))).id;return{js:t(Dr),open:t(Ps),traf:t(Ps),cel:t(Nr)}}function P0(n){Q.teams.forEach((e,t)=>e.forEach((i,s)=>{let r=sr(t),o=[0,-4.6,4.6][s];i.x=n<0?-r*(1.4+s*1.2):t===n?-r*(s?1.5:5):-r*(s?-2.5+6:-1.5+1.2),n>=0&&t!==n&&(i.x=-r*(s?5:1.2)*1),i.z=n<0?o:o*1.1,i.y=i.vx=i.vy=i.vz=0,i.gnd=!0,i.dx=r,i.dz=0,i.stun=i.ch=i.beat=i.hold=i.burst=0,i.dunk=i.mv=i.leap=i.sj=null,i.ai={},i.fx={}}))}function pd(){P0(-1),Object.assign(Q.b,{x:0,y:1.6,z:0,vx:0,vy:0,vz:0,own:null,shot:null,to:null,fire:!1,snow:!1,spin:!1,no:null,idle:0}),Q.ph="ready",Q.pt=1.2,Q.tipping=!0}function ir(n){let e=Q.b;e.own=n,e.shot=e.to=null,e.fire=e.snow=e.spin=!1,e.last=n.team,n.safe=.5,n.ch=0,n.mv=null,n.got=0,n.ai.plan=null,e.idle=0,Q.ctl[n.team]>=0&&(Q.ctl[n.team]=n.i)}function Ab(n){P0(n),ir(Q.teams[n][0]),Q.ph="ready",Q.pt=.6,Q.tipping=!1}function ou(n,e,t,i){let s=Q.b;s.own&&(s.own.ch=0,s.own.dunk=s.own.mv=null),s.no=i||s.own,s.noT=.45,s.own=s.shot=s.to=null,s.vx=n,s.vy=e,s.vz=t,s.idle=0}var Ll=n=>!!n&&!!(n.dunk&&n.dunk.mega||n.sj);function Is(n,e,t=0,i=0,s=0){Q.dev?.god&&ra(n)||Ll(n)||(Q.b.own===n&&ou(-n.dx*2+t*.3,5,-n.dz*2+i*.3),n.stun=Math.max(n.stun,e),n.ch=0,n.dunk=n.mv=n.leap=null,n.hold=0,n.vx+=t,n.vz+=i,s&&(n.vy=s,n.gnd=!1),n.stun0=n.stun)}var oa={paint:{n:"Paint",w:.18,c:.6},mid:{n:"Mid-range",w:.126,c:.7},corner:{n:"Corner 3",w:.108,c:.74},three:{n:"Three",w:.09,c:.78},deep:{n:"Deep three",w:.058,c:.85},half:{n:"Way out",w:.027,c:.9}};function au(n){let e=es(n);return e<4?"paint":e<=nr?"mid":e>nr+6?"half":e>nr+2.1?"deep":Math.abs(n.z)>6.4&&Math.abs(Ei(n.team)-n.x)<4.6?"corner":"three"}function Rb(n){let e=0,[t,i]=cn(n,ys(n));for(let s of Un(n)){if(s.stun||s.beat>.15)continue;let r=It(n,s)*(s.m.big?.68:1);if(r>2.5)continue;let[o,a]=cn(n,s),h=o*t+a*i;e=Math.max(e,jt(1-(r-.75)/1.75,0,1)*(h>-.2?1:.5)*(s.y>.25||s.m.big?1.15:.85))}return Math.min(1,e)*(n.m.id==="cinder"?.5:1)}function md(n){let e=oa[au(n)],t=Pn[n.load.js],i=Rb(n)*(1-(t.hard||0)),s=e.w*(.62+Zn(n,2)*.065)*t.win*(1-.62*i);return n.mvg>2.5&&(s*=n.m.id==="cinder"?.89:.78),n.fx.heat>0&&(s*=2.4),n.step>0?s*=1.3:n.got<.9&&(s*=1.18),n.ink&&(s*=.35),n.fx.fire>0&&(s=1),{z:au(n),c:e.c,w:jt(s,.012,1),con:i}}function hu(n,e){return Q=n,md(e)}var mo=n=>n.chT/Pn[n.load.js].dur;function gd(n,e,t,i,s){let r=Math.max(t,n.y)+s,o=Math.sqrt(2*ts*(r-n.y)),a=o/ts+Math.sqrt(2*(r-t)/ts);n.vy=o,n.vx=(e-n.x)/a,n.vz=(i-n.z)/a}function Cb(n){let e=Q.b,t=Ei(n.team),i=es(n),s=mo(n),r=md(n),o=Math.max(0,Math.abs(s-r.c)-r.w),a=n.fx.fire>0,h=o===0||!!(Q.dev?.green&&ra(n)),[l,c]=cn(n,ys(n)),u=0,f=0;!a&&!h&&(u=(o*2.1+.1)*(s<r.c?-1:1)+po()*r.con*.3,f=po()*(.16+r.con*.35+o*.7)),i>20&&(u+=po()*(i-19)*.2),n.ch=0,e.own=null,e.x=n.x+l*.2,e.z=n.z+c*.2,e.y=n.y+2.95,gd(e,t+l*u-c*f,zt,c*u+l*f,.9+i*.17),e.no=n,e.noT=.5,e.last=n.team,e.fire=a,e.snow=!1,e.idle=0,e.shot={by:n,team:n.team,pts:(i>nr?3:2)+(a?1:0),live:!0,fire:a,perfect:h,t:0},n.fx.fire=0,n.sw=.5,n.step=0,n.dx=l,n.dz=c,st("shot",h?1:0),st("fb",Q.pl.indexOf(n),h?"Perfect":(s<r.c?r.c-s>.2?"Very early":"Early":s-r.c>.2?"Very late":"Late")+(r.con>.45?", contested":""),h?1:0)}function I0(n){let e=Un(n).some(t=>!t.stun&&It(n,t)<2.4);return Vn[e?n.load.traf:n.load.open]}function L0(n){if(n.y>.9)return!1;let e=es(n),t=I0(n);if(e<2.3)return!0;let[i,s]=cn(n,ys(n));return e<t.range+Zn(n,1)*.06&&n.vx*i+n.vz*s>2.6}function D0(n,e){let t=e?Vn[n.load.open]:I0(n),i=Ei(n.team),s=sr(n.team),r=n.x-i,o=n.z,a=In(r,o)||1;r/=a,o/=a,r*s>-.3&&(r=-.3*s,o=kr(n.z||1)*.954),n.ch=0,n.mv=null,n.dunk={id:t.id,t:0,d:e?Math.max(1,t.d*1.2):t.d,x0:n.x,y0:n.y,z0:n.z,tx:i+r*.62,tz:o*.62,ty:zt-2.73+(t.up||0),pts:e?3:2,mega:e,tried:new Set},n.dx=-r,n.dz=-o,n.gnd=!1,st("jump")}function Pb(n,e,t){if(Q.b.own!==n||n.ch||n.dunk||n.stun||n.mvc>0||!n.gnd)return;let[s,r]=cn(n,ys(n)),o=In(e,t),a,h=-r,l=s,c=0,u=0,f=0,d=0;o>.2&&(f=(e*s+t*r)/o,d=(e*h+t*l)/o);let m=tr(n,Un(n)),S=6.2+Zn(n,0)*.28;if(o<=.2?a="hesi":f<-.5?a="step":f>.72?a="spin":a=n.lastMv==="cross"&&n.spam>.2?"behind":n.lastMv==="behind"&&n.spam>.2?"tween":"cross",a==="hesi")c=n.vx*.15,u=n.vz*.15;else if(a==="step")c=-s*(S+1.2)+h*d*2,u=-r*(S+1.2)+l*d*2,n.step=.85;else if(a==="spin"){let[w,E]=cn(n,m),M=kr(-(w*h+E*l)||tn()-.5);c=s*S*.95+h*M*3.6,u=r*S*.95+l*M*3.6}else{let w=kr(d);c=h*w*S*1.02+s*2.4,u=l*w*S*1.02+r*2.4,n.hand=0}let g=n.fx.slith>0,p=n.m.id==="slack",v=A0[a].d*(g?.76:1),b=n.handS??-1,_=b;a!=="hesi"&&(_=-b),g&&(c*=1.18,u*=1.18),n.mv={k:a,t:0,d:v,vx:c,vz:u,h0:b},n.handS=_,n.mvc=v+(g?.015:.14),n.lastMv=a,n.burst=a==="hesi"?.9:.4,st("move",a);for(let w of Un(n)){if(It(n,w)>(g?3.1:2.5)||w.stun||w.fx.spikes>0)continue;let M=(g?p?.7:.78:.42)+(Zn(n,0)-Zn(w,0))*.03+(w.sw>0||w.stl>.3?.25:0)+(w.y>.2?.2:0)-n.spam*(g?.02:.16)+(a==="hesi"?.05:0),x=ra(w)&&!ra(n)?n.team&&Q.o.foe!=="friend"?Q.D.fool:.65:1;tn()<jt(M,.1,g?.97:.9)*x&&((g||a!=="hesi")&&!(w.up>0)&&tn()<(g?p?.55:.72:.2+Zn(n,0)*.012)?(Is(w,1.25,c*.12,u*.12),w.up=2.1,n.ank++,st("call","Ankle breaker"),st("hit",w.x,w.y,w.z)):w.beat=.62)}n.spam=Math.min(3,n.spam+1)}function Ib(n){let e=Q.b;if(n.stun||n.dunk||n.hold||n.sj)return;if(e.own===n){L0(n)?D0(n):n.ch||(n.ch=1,n.chT=0,n.mv=null,n.mvg=In(n.vx,n.vz)*(n.step>0?.2:1),n.hop=!n.gnd);return}if(n.stl>0)return;n.stl=.7,n.sw=.3;let t=e.own;if(t&&t.team!==n.team&&It(n,t)<1.65&&Math.abs(t.y-n.y)<1.2&&!t.dunk&&!t.sj){if(kl(n,t),t.fx.spikes>0)return Is(n,.9,-n.dx*5,-n.dz*5,3);if(t.safe>0)return;let[i,s]=cn(t,n),r=i*t.dx+s*t.dz<-.2;tn()<jt(.34+(Zn(n,3)-Zn(t,3))*.03+(r?.15:0),.1,.7)*(t.mv?.35:1)*(t.ch?.6:1)?(ir(n),n.ste++,st("call","Steal"),st("steal")):n.beat=Math.max(n.beat,.28)}}function Lb(n,e,t){let i=Q.b,s=Q.teams[n.team];if(!n.stun){if(i.own===n){let r=s.filter(d=>d!==n);if(!r.length||n.dunk)return;let o=In(e,t),a=o>.2?e/o:n.dx,h=o>.2?t/o:n.dz,l=d=>{let[m,S]=cn(n,d);return m*a+S*h-It(n,d)*.02-(d.stun?1:0)},c=r.sort((d,m)=>l(m)-l(d))[0],u=It(n,c),f=.18+u/22;kl(n,c),i.x=n.x+n.dx*.4,i.z=n.z+n.dz*.4,i.y=n.y+1.8,i.own=null,i.vx=(c.x+c.vx*f*.7-i.x)/f,i.vz=(c.z+c.vz*f*.7-i.z)/f,i.vy=(c.y+1.7-i.y)/f+ts*f/2,i.no=n,i.noT=.4,i.to=c,i.last=n.team,i.shot=null,i.idle=0,n.ch=0,n.mv=null,n.sw=.2,st("pass")}else if(Q.ctl[n.team]>=0&&s.length>1){let r=s.filter(o=>o!==n).sort((o,a)=>It(o,i)-It(a,i));Q.ctl[n.team]=r[0].i}}}function Db(n){n.stun||n.dunk||n.hold||(n.gnd||n.fx.flutter>0)&&(n.vy=n.gnd?6.5+Zn(n,1)*.18:5.4,n.gnd=!1,st("jump"))}function ud(n,e,t,i,s){Q.ent.push({id:Q.eid++,k:e,p:n,team:n.team,x:t,z:i,nx:n.dx,nz:n.dz,l:s,t:0})}var fi=(n,e,t=3)=>{let i=Q.b.own;return i&&i.team!==n.team&&It(n,i)<e&&Math.abs(i.y-n.y)<t},ia=n=>(kl(n,Q.b),!0),E0=n=>Q.b.own===n&&It(tr(n,Un(n)),n)<2,Nb={inside:[1,.7],outside:[.8,.6]},N0=(n,e)=>e.some(t=>!t.stun&&It(t,n)<1.9&&t.y+2>n.y);function kb(n){let e=Q.b,t=Ei(n.team),i=es(n),s=i>nr,r=tn()<Nb[s?"outside":"inside"][N0(n,Un(n))?1:0],[o,a]=cn(n,ys(n));n.ch=0,n.mv=null,n.dx=o,n.dz=a,n.fx.hook=.6,n.gnd&&(n.vy=5,n.gnd=!1),e.own=null,e.x=n.x,e.z=n.z,e.y=n.y+3.15;let h=r?0:(tn()<.5?-1:1)*(vs+.05);gd(e,t+o*h,zt+(r?0:.15),a*h,1.2+i*.15),e.no=n,e.noT=.5,e.last=n.team,e.fire=!1,e.snow=!0,e.idle=0,e.to=null,e.shot={by:n,team:n.team,pts:s?3:2,live:!0,fire:!1,hook:r?"in":"out",perfect:r,t:0},st("shot",0)}function Ub(n){let e=es(n);n.spins--,n.ch=0,n.mv=null,n.mvc=ns.d,n.fx.spinj=ns.d,n.sj={t:0,pts:e>nr?3:2,up:!n.gnd},n.vx*=.4,n.vz*=.4,st("spin",Q.pl.indexOf(n))}function Fb(n,e){let t=Q.b,i=n.sj,[s,r]=cn(n,ys(n));i.t+=e,n.dx=s,n.dz=r;let o=Math.exp(-5*e);if(n.vx*=o,n.vz*=o,!i.up&&i.t>=ns.up&&(i.up=!0,n.vy=6,n.gnd=!1,st("jump")),i.t<ns.d)return;let a=es(n);n.sj=null,n.fx.spinj=n.fx.slith=0,t.own=null,t.x=n.x,t.z=n.z,t.y=n.y+3.1,gd(t,Ei(n.team),zt,0,1.1+a*.16),t.no=n,t.noT=.5,t.last=n.team,t.fire=t.snow=!1,t.spin=!0,t.idle=0,t.to=null,t.shot={by:n,team:n.team,pts:i.pts,live:!0,fire:!1,hook:"in",spin:!0,perfect:!0,t:0},n.sw=.5,st("shot",1),st("fb",Q.pl.indexOf(n),n.spins?"Spin shot, "+n.spins+" left":"Spin shot, last one",1)}var sa=n=>n.shot&&(n.shot.fire||n.shot.hook&&n.shot.live),Dl=n=>Q.b.shot&&Q.b.shot.live&&Q.b.shot.team!==n.team&&!sa(Q.b);function k0(n){let e=Q.b,t=Math.max(0,e.vy),i=e.vy*e.vy+2*ts*Math.max(0,e.y-zt-.1),s=(e.vy+Math.sqrt(i))/ts,r=jt(Math.min(.3,s-.05),.06,.3);n.fx.arm=0,n.fx.snat=r,n.leap={t:0,d:r,x0:n.x,y0:n.y,z0:n.z,tx:jt(e.x+e.vx*r,-Bi,Bi),tz:jt(e.z+e.vz*r,-di,di),ty:Math.max(.6,e.y+e.vy*r-ts*r*r/2-2.95*1.1),bx:e.x+e.vx*r,bz:e.z+e.vz*r},n.gnd=!1,n.ch=0,kl(n,{x:n.leap.tx,z:n.leap.tz}),st("leap",n.x,n.y,n.z)}var lu={slink:{u(n){n.fx.slith=8,n.mvc=0,n.spam=0},ai:n=>Q.b.own===n&&It(tr(n,Un(n)),n)<6},slack:{u(n){n.fx.slith=8,n.mvc=0,n.spam=0,n.spins&&st("call",n.spins+" spin shot"+(n.spins>1?"s":"")+" ready")},ai:n=>Q.b.own===n&&It(tr(n,Un(n)),n)<7},stretch:{quick:1,u(n){Dl(n)?k0(n):n.fx.arm=1.4},ai:n=>Dl(n)||Q.b.own&&Q.b.own.team!==n.team&&Q.b.own.ch>0},cinder:{u(n){n.fx.heat=8},ai:n=>Q.b.own===n&&es(n)<15},patch:{u(n){n.fx.leaf=25,n.had=Q.b.own?.team===n.team,n.vx=n.dx*13,n.vz=n.dz*13},ai:n=>Q.b.own===n||Q.b.own?.team===n.team},flurry:{needsBall:!0,u:kb,ai:n=>Q.b.own===n&&es(n)<(N0(n,Un(n))?nr:11)},nugget:{u(n){n.fx.flutter=4,n.vy=8,n.gnd=!1},ai:n=>!Q.b.own&&Q.b.y>2.8&&It(Q.b,n)<3},slick:{u(n){fi(n,6)&&ia(n),n.fx.slide=.6,n.hit=new Set},ai:n=>fi(n,4.5,1)&&ia(n)},bonk:{u(n){fi(n,6)&&ia(n),n.fx.ram=.5,n.hit=new Set},ai:n=>fi(n,4,1)&&ia(n)},ribbit:{u(n){let e=Q.b,t=e.own;kl(n,e);let i=t!==n&&It(e,n)<15&&!(t&&t.team===n.team)&&!Ll(t)&&!sa(e);n.fx.tongue=.36,n.tx=i?e.x:n.x+n.dx*5,n.tz=i?e.z:n.z+n.dz*5,n.ty=i?e.y:n.y+2.2,i&&(t&&(t.ch=0,t.dunk=t.mv=null),ir(n),st("call","Snatched"))},ai:n=>fi(n,13,5)||!Q.b.own&&!Q.b.shot&&It(Q.b,n)<13},boulder:{u(n){n.vy=8.5,n.gnd=!1,n.fx.quake=3},ai:n=>fi(n,5,.5)},inky:{u(n){let e=Q.b.own===n?0:1.5;ud(n,"ink",n.x+n.dx*e,n.z+n.dz*e,5)},ai:n=>fi(n,4,3)},prickle:{u(n){n.fx.spikes=4},ai:n=>E0(n)||fi(n,2,1)},gizmo:{u(n){n.fx.magnet=3;let e=Q.b.own;e&&e.team!==n.team&&It(e,n)<4.5&&!Ll(e)&&(ou((n.x-e.x)*2,5,(n.z-e.z)*2,e),st("call","Yoink"))},ai:n=>fi(n,4,3)||!Q.b.own&&!Q.b.shot},brrutus:{u(n){let e=Q.b.own&&Q.b.own.team!==n.team?Q.b.own:tr(n,Un(n));It(e,n)>18||(Is(e,2.3),e.stun&&(e.fx.ice=e.stun,st("frost",e.x,e.y,e.z),st("call","Frozen")))},ai:n=>fi(n,10,9)||E0(n)},boo:{u(n){let e=Q.b,t=e.own;if(st("puff",n.x,n.y,n.z),t===n){let[i,s]=cn(n,ys(n)),r=Math.min(10,Math.max(0,es(n)-2));n.x+=i*r,n.z+=s*r,n.dx=i,n.dz=s}else if(t&&t.team===n.team)n.x=Ei(n.team)-sr(n.team)*3,n.z=0;else{let i=t?t.dx*.9:0,s=t?t.dz*.9:0;n.x=jt(e.x+i,-Bi,Bi),n.z=jt(e.z+s,-di,di),n.y=t?t.y:jt(e.y-1.6,0,2),n.gnd=!1,n.vy=0,!Ll(t)&&!sa(e)&&(t&&(t.ch=0,t.dunk=t.mv=null),ir(n),st("call","Boo"))}st("puff",n.x,n.y,n.z)},ai:n=>fi(n,30,2)||Q.b.own===n&&es(n)>6},tank:{u(n){fi(n,8)&&ia(n),ud(n,"wall",jt(n.x+n.dx*1.5,-Bi,Bi),jt(n.z+n.dz*1.5,-di,di),5)},ai:n=>fi(n,4,2)&&ia(n)},ember:{u(n){n.fx.fire=7},ai:n=>Q.b.own===n&&es(n)<14},orbit:{u(n){let e=Q.b.own&&Q.b.own.team!==n.team?Q.b.own:tr(n,Un(n)),[t,i]=cn(e,n);ud(n,"hole",jt(e.x+t*1.6,-yn,yn),jt(e.z+i*1.6,-di,di),2.8)},ai:n=>fi(n,30,9)},regal:{u(n){Q.b.own===n?D0(n,!0):(fd(n,5.5).forEach(e=>{let[t,i]=cn(n,e);Is(e,1.4,t*9,i*9,4)}),st("ring",n.x,n.z),st("call","Roar"))},ai:n=>Q.b.own===n||fi(n,4,2)}};function Ob(n){if(Q.ph==="play"&&Q.b.own===n&&cu(n))return Ub(n);n.sj||n.cd>0||n.stun||n.dunk||n.leap||n.hold||Q.ph!=="play"||n.fx.leaf>0||lu[n.m.id].needsBall&&Q.b.own!==n||(n.cd=n.m.cd,lu[n.m.id].u(n),st("power",n.x,n.z))}function U0(n,e,t,i,s,r){if(Q.ph!=="play")return;Q.score[n]+=e,t&&t.team===n&&(t.pts+=e),Q.ph="dead",Q.pt=1.9,Q.win=n;for(let a of Q.pl)a.fx.leaf=a.fx.push=0;t&&t.fx.heat>0&&(t.fx.heat=Math.min(12,t.fx.heat+4)),st("score",n,i||"",s?1:0),s&&t&&t.team===n&&!t.stun&&(t.fx.cel=1.85,st("green",Q.pl.indexOf(t)));let o=r&&Vn[r].name;st("call",i==="mega"?"Royal "+o.toLowerCase():i==="poster"?"Poster, "+o.toLowerCase():i==="dunk"?o:i==="fire"?"Fireball, +"+e:i==="hook"?"Snow hook, "+e+" points":i==="spin"?"Spin shot, "+e+" points":s?e>2?"Swish, 3 points":"Swish":e>2?"3 points":"Bucket"),Q.ot&&(Q.over=!0)}var Bb={paint:1.25,mid:1.1,corner:1,three:.9,deep:.5,half:.2};function zb(n,e){let t=md(n),i=jt(e.green*(.55+Zn(n,2)*.065)*Bb[t.z]*(1-.85*t.con)*(n.fx.heat>0?2:1)*(n.mvg>2.5?.8:1),.02,.85);if(n.fx.fire>0||tn()<i)return t.c+po()*t.w*.5;let s=t.w+.012+Math.abs(po())*e.slop*(1+t.con*.9)+tn()*e.slop*.3;return jt(t.c+s*(tn()<.55?-1:1),.12,1.17)}function Hb(n,e){if(Q.dev?.freeze&&n.team)return{mx:0,mz:0};let t=Q.b,i={mx:0,mz:0},s=sr(n.team),r=ys(n),o=t.own,a=Q.teams[n.team],h=n.team&&Q.o.foe!=="friend"||Q.o.auto?Q.D:pi.pro,l=tr(n,Un(n)),c=It(l,n),u=n.ai;if(n.stun||n.dunk||n.hold||n.sj)return i;let f=T=>tn()<T*e,d=(T,y,A=.3)=>{let I=T-n.x,L=y-n.z,P=In(I,L);if(P>A){let z=Math.min(1,P/.9);i.mx=I/P*z,i.mz=L/P*z}},m=(T,y)=>[r.x-s*T*Math.cos(y),jt(T*Math.sin(y),-8.9,8.9)];if(n.cd<=0&&f(h.pw*(lu[n.m.id].quick?6:1.6))&&lu[n.m.id].ai(n)&&(i.power=1),o===n&&n.spins&&cu(n)&&f(h.pw*.45)&&(i.power=1),o===n){let T=es(n);if(u.held=(u.held||0)+e,n.ch)return mo(n)>=u.rel&&(i.release=1),i;if(!u.plan){let F=Zn(n,2),$=tn()<(F>7?.42:.62);u.plan=$?"rim":m(R0([5.6,9.2,9.4,9.3]),po()*1.5),u.held=0,u.wig=po()}let y=u.plan==="rim",A=y?[r.x-s*1.2,u.wig*1.4]:u.plan,[I,L]=cn(n,{x:A[0],z:A[1]}),[P,z]=cn(n,l),G=c<2.1&&P*I+z*L>.35&&!l.stun&&l.beat<=0;if(y&&L0(n)&&(T<2.6||tn()<.2))return i.act=1,i.mx=I,i.mz=L,i;let V=!y&&In(A[0]-n.x,A[1]-n.z)<.5,H=c>2.4||l.stun||l.beat>0;if(V||u.held>5.5&&T<11||H&&T<9.6&&T>4&&f(.55+(n.step>0?3:0))||n.fx.fire>0&&T<12)return i.act=1,u.rel=zb(n,h),i;if(d(A[0],A[1]),G){let F=-L,$=I,q=Math.sin(Q.time*1.7+n.i)>0?1:-1;if(i.mx=i.mx*.55+F*q*.75,i.mz=i.mz*.55+$*q*.75,f(h.dr*2.6*(n.fx.slith>0?2.5:1))){let ge=tn();i.dr=1,ge<.5?(i.mx=F*q,i.mz=$*q):ge<.75?(i.mx=I,i.mz=L):ge<.9?(i.mx=-I,i.mz=-L):i.mx=i.mz=0}a.length>1&&f(1.1)&&(i.pass=1)}return i}if(!o){let T=(t.vy+Math.sqrt(Math.max(0,t.vy*t.vy+2*ts*Math.max(0,t.y-.8))))/ts,y={x:jt(t.x+t.vx*Math.min(T,1.2),-Bi,Bi),z:jt(t.z+t.vz*Math.min(T,1.2),-di,di)};if(t.shot&&t.shot.live){let I=sr(t.shot.team);y={x:Ei(t.shot.team)-I*(1.5+n.i*.7),z:[.4,-1.8,1.8][n.i]*(n.team?-1:1)}}return tr(y,a.filter(I=>!I.stun))===n||t.to===n||t.shot&&t.shot.live?(d(y.x,y.z,.2),n.gnd&&t.y>2.7&&t.y<4.5&&It(t,n)<1.1&&t.vy<2&&f(7*h.react+2)&&(i.jump=1)):d(y.x-s*(3+n.i*1.5),y.z+(n.i%2?3.5:-3.5),.8),i}if(o.team===n.team){let T=a.filter(P=>P!==o).indexOf(n),y=Math.atan2(o.z,(r.x-o.x)*s);u.cut=(u.cut||0)-e,u.cut<-3-n.i&&f(.35)&&(u.cut=1.3);let A=jt(y+(T?-1:1)*(y>.4?-1.15:(y<-.4,1.15))*(T&&Math.abs(y)>.4?1.6:1),-1.45,1.45),[I,L]=u.cut>0?[r.x-s*2.2,Math.sin(A)*1.6]:m(9.1,A);return d(I,L,.6),i.look=o,i}let S=Un(n),g={x:-r.x,z:0},p=a.filter(T=>!T.stun),v=S[n.i]||o;if(v!==o){let T=a[o.i];(!T||T.stun||T.beat>0)&&tr(o,p)===n&&(v=o)}let b=1-Math.exp(-h.lag*e);u.gx=u.gx==null?v.x:er(u.gx,v.x+v.vx*.12,b),u.gz=u.gz==null?v.z:er(u.gz,v.z+v.vz*.12,b);let _={x:u.gx,z:u.gz},w=cn(_,g),E=It(_,g),M=v===o?E>13?2.4:E>9.5?1.5:1.1:Math.min(3,E*.3);d(_.x+w[0]*Math.min(M,E*.7),_.z+w[1]*Math.min(M,E*.7),.2),i.look=v===o?o:t;let x=It(n,o);if(v===o){let T=n.m.big?1.5:1;(o.ch||o.dunk)&&x<(n.m.big?3.2:2.3)&&n.gnd&&f((o.dunk?8:5.5)*h.react*T)&&(i.jump=1),x<1.5&&!o.ch&&f(h.steal*1.3)&&(i.act=1)}else(o.dunk||n.m.big&&o.ch)&&x<(n.m.big?3.4:2.6)&&n.gnd&&f(5*h.react*(n.m.big?1.8:1))&&(i.jump=1);return i}var F0=(n,e,t)=>{t&&!n[e]&&(n["e"+e]=1),n[e]=t};function Gb(n,e){let t={mx:n.mx||0,mz:n.mz||0};for(let s of["jump","act","pass","power","dr"])n["e"+s]&&(t[s]=1,n["e"+s]=0);e.ch&&!n.act&&(t.release=1,n.hold!=null&&(Math.abs(n.hold-e.chT)<.3&&(e.chT=n.hold),n.hold=null));let i=Q.b.own;return i&&i.team!==e.team&&It(e,i)<3.6&&(t.look=i),t}var ra=n=>n.hum||(Q.ctl[n.team]===n.i?Q.inp[n.team]:null);function O0(n,e=Nl){Q=n;let t=Q.b;if(Q.ph==="over")return;if(Q.ph==="ready"){if(Q.pt-=e,Q.pt<=0){Q.ph="play",Q.tipping&&(t.vy=10,t.vx=(tn()-.5)*1.2,t.vz=tn()-.5,st("whistle"));for(let s of Q.pl){let r=ra(s);r&&(r.ejump=r.eact=r.epass=r.epower=r.edr=0)}}}else if(Q.ph==="play"){if(Q.time-=e,Q.time<=0&&(Q.time=0,!Q.ot&&!(t.shot&&t.shot.live)&&!(t.own&&(t.own.dunk||t.own.sj))))if(st("buzz"),Q.score[0]===Q.score[1])Q.ot=!0,st("call","Overtime, next basket wins"),pd();else{Q.ph="over";return}}else if(Q.ph==="dead"&&(Q.pt-=e,Q.pt<=0)){if(Q.over||Q.time<=0&&Q.score[0]!==Q.score[1]&&!Q.ot){st("buzz"),Q.ph="over";return}Q.time<=0&&!Q.ot&&(Q.ot=!0,st("call","Overtime, next basket wins")),Ab(1-Q.win)}let i=Q.ph==="play";for(let s of Q.pl){for(let l in s.fx)s.fx[l]=Math.max(0,s.fx[l]-e);s.up=Math.max(0,(s.up||0)-e);for(let l of["stun","stl","safe","sw","mvc","beat","burst","step","hold"])s[l]=Math.max(0,s[l]-e);if(s.spam=Math.max(0,s.spam-e*.75),s.got+=e,i&&!(s.fx.leaf>0)&&(s.cd=Math.max(0,s.cd-e)),s.fx.push>0&&t.own!==s&&(s.fx.push=0),s.armed&&!(s.fx.arm>0)&&!s.leap&&(s.cd=Math.min(s.cd,2.5)),s.armed=s.fx.arm>0,s.armed&&!s.stun&&!s.dunk&&i&&Dl(s)&&(k0(s),s.armed=!1),s.fx.leaf>0){let l=t.own;l&&l.team===s.team?s.had=!0:l&&s.had&&(s.fx.leaf=0)}let r=ra(s),o=i?r?Gb(r,s):Hb(s,e):{mx:0,mz:0},a=In(o.mx,o.mz);a>1&&(o.mx/=a,o.mz/=a,a=1),s.ink=!1;let h=(4.7+Zn(s,0)*.33)*(r?1:s.team&&Q.o.foe!=="friend"?Q.D.spd:.95);t.own===s&&(h*=.93),s.ch&&(h*=.12),s.fx.flutter>0&&(h*=1.2),s.fx.leaf>0&&(h*=1.65),s.fx.push>0&&(h*=1.6),s.burst>0&&!s.mv&&(h*=1.28),s.beat>0&&(h*=.22),Q.dev&&r&&(h*=Q.dev.spd,Q.dev.inf&&(s.cd=0,s.m.id==="slack"&&(s.spins=ns.uses)),Q.dev.god&&(s.beat=0));for(let l of Q.ent)l.k==="ink"&&l.team!==s.team&&It(s,l)<2.7&&s.y<2&&(s.ink=!0,h*=.3);if(s.stun){let l=Math.exp(-3.5*e);s.vx*=l,s.vz*=l}else if(s.sj)t.own===s?Fb(s,e):(s.sj=null,s.fx.spinj=0);else if(!s.dunk&&!s.leap){if(o.power&&Ob(s),o.jump&&Db(s),o.dr&&Pb(s,o.mx,o.mz),o.act&&Ib(s),o.pass&&Lb(s,o.mx,o.mz),s.ch&&t.own===s&&(o.release||mo(s)>1.18)&&Cb(s),s.ch){let u=Pn[s.load.js];if(s.chT+=e,!s.hop&&s.gnd&&s.chT>u.dur*.22&&(s.hop=!0,s.vy=4.6*Math.sqrt(u.hop),s.gnd=!1,u.drift)){let[f,d]=cn(s,ys(s));s.vx+=f*u.drift,s.vz+=d*u.drift}}if(s.mv){let u=s.mv;u.t+=e;let f=u.t/u.d,d=u.k==="hesi"?1:1-.35*f;s.vx=u.vx*d,s.vz=u.vz*d,f>=1&&(s.mv=null)}else if(!s.dunk){let u=(s.gnd?44:s.fx.push>0?24:9)*(s.fx.leaf>0||s.fx.push>0?1.5:1)*e,f=o.mx*h-s.vx,d=o.mz*h-s.vz,m=In(f,d);if(s.gnd||a>.1){let S=Math.min(1,u/(m||1));s.vx+=f*S,s.vz+=d*S}}let l=0,c=0;if(s.ch?[l,c]=cn(s,ys(s)):o.look&&t.own!==s?[l,c]=cn(s,o.look):a>.15&&!(s.mv&&s.mv.k==="step")?(l=o.mx/a,c=o.mz/a):t.own===s&&a<=.15&&([l,c]=cn(s,ys(s))),l||c){let u=Math.atan2(s.dz,s.dx),d=Math.atan2(c,l)-u;d=Math.atan2(Math.sin(d),Math.cos(d));let m=u+jt(d,-14*e,14*e);s.dx=Math.cos(m),s.dz=Math.sin(m)}}if(s.fx.slide>0&&(s.vx=s.dx*13,s.vz=s.dz*13),s.fx.ram>0&&(s.vx=s.dx*12,s.vz=s.dz*12),s.fx.slide>0||s.fx.ram>0){for(let l of Un(s))if(!s.hit.has(l)&&It(l,s)<1.2&&Math.abs(l.y-s.y)<1.3){s.hit.add(l);let c=t.own===l,u=s.fx.ram>0,f=u?10:3;if(Is(l,u?1.5:1.2,s.dx*f,s.dz*f,u?4:2.5),!l.stun)continue;st("hit",l.x,l.y,l.z),st("call",u?"Bonk":"Wipeout"),c&&!u&&ir(s)}}if(s.fx.slide>0&&!t.own&&!t.shot&&It(t,s)<1.2&&t.y<1.6&&ir(s),s.fx.spikes>0){for(let l of Un(s))if(!l.stun&&It(l,s)<1.2&&Math.abs(l.y-s.y)<1.5){let[c,u]=cn(s,l);Is(l,1,c*7,u*7,3),l.stun&&st("hit",l.x,l.y,l.z)}}if(s.leap){let l=s.leap;l.t+=e;let c=jt(l.t/l.d,0,1),u=1-(1-c)**2;if(s.x=er(l.x0,l.tx,u),s.z=er(l.z0,l.tz,u),s.y=er(l.y0,l.ty,u),s.vx=s.vy=s.vz=0,s.gnd=!1,c>=1||!Dl(s)){let f=Dl(s);s.leap=null,s.fx.snat=0,f&&(ir(s),s.blk++,s.safe=1.1,s.fx.push=3.8,s.vx=sr(s.team)*8,s.dx=sr(s.team),s.dz=0,s.vy=-1,st("call","Snatch block"),st("block"),st("snatch",s.x,s.y+2.9,s.z))}}else if(s.dunk){let l=s.dunk,c=Vn[l.id];l.t+=e;let u=jt(l.t/l.d,0,1),f=u<.9?u/.9:1;if(s.x=er(l.x0,l.tx,f),s.z=er(l.z0,l.tz,f),s.y=er(l.y0,l.ty,f)+Math.sin(u*fo)*(c.h+(l.mega?.6:0)),s.vx=s.vy=s.vz=0,!l.mega)for(let d of Un(s))s.dunk&&!d.gnd&&!d.stun&&!l.tried.has(d)&&u>.15&&u<.92&&It(d,s)<(d.m.big?1.9:1.25)&&Math.abs(d.y-s.y)<1.7&&(l.tried.add(d),tn()<jt(.52+(d.m.big?.12:0)+(Zn(d,3)-Zn(s,3))*.035,.15,.8)*(1-c.pow)&&(ou(-s.dx*6,4,-s.dz*6),d.blk++,d.sw=.4,st("call","Rejected"),st("block"),s.stun=.4,s.stun0=.4));if(s.dunk&&u>=1){let d=!l.mega&&Un(s).filter(m=>!m.stun&&It(m,s)<1.7);t.own=null,t.x=Ei(s.team),t.z=0,t.y=zt-.25,t.vx=t.vz=0,t.vy=-8,t.no=s,t.noT=.8,t.shot=null,s.dunk=null,s.hold=c.hang||.08,s.sw=.4,s.flair+=c.fl,Q.ph==="play"&&U0(s.team,l.pts,s,l.mega?"mega":d.length&&l.tried.size?"poster":"dunk",!1,l.id),d.length&&d.forEach(m=>{let[S,g]=cn(s,m);Is(m,1.3,S*4,g*4,2)}),l.mega&&fd(s,5).forEach(m=>{let[S,g]=cn(s,m);Is(m,1.2,S*6,g*6,3)})}}else if(s.hold>0)s.vx=s.vy=s.vz=0,s.gnd=!1;else{let l=ts;s.fx.flutter>0&&s.vy<0&&(l*=.3),(s.ch||s.sj)&&s.vy<1.5&&(l*=.55),s.vy-=l*e,s.y+=s.vy*e,s.x+=s.vx*e,s.z+=s.vz*e,s.y<=0?(!s.gnd&&s.fx.quake>0&&(s.fx.quake=0,fd(s,6.5).filter(c=>c.y<.5).forEach(c=>Is(c,1.6,0,0,2.5)),st("quake",s.x,s.z),st("call","Quake")),s.y=0,s.vy=0,s.gnd=!0):s.y>0&&(s.gnd=!1)}s.x=jt(s.x,-Bi,Bi),s.z=jt(s.z,-di,di);for(let l of Q.ent)if(l.k==="wall"&&l.team!==s.team&&!s.dunk&&s.y<3){let c=(s.x-l.x)*l.nx+(s.z-l.z)*l.nz,u=-(s.x-l.x)*l.nz+(s.z-l.z)*l.nx;if(Math.abs(c)<.85&&Math.abs(u)<2.4){let f=kr(c)*.85-c;s.x+=l.nx*f,s.z+=l.nz*f}}}for(let s of Q.teams[0])for(let r of Q.teams[1]){let o=r.x-s.x,a=r.z-s.z,h=In(o,a);if(h<.82&&Math.abs(r.y-s.y)<1.5&&!s.dunk&&!r.dunk&&!s.stun&&!r.stun&&!s.hold&&!r.hold){h<.01?(o=1,a=0):(o/=h,a/=h);let l=s.mv||r.mv?.3:1,c=(.82-h)*.5*l,u=Zn(r,3)/(Zn(s,3)+Zn(r,3));s.x-=o*c*u*2,s.z-=a*c*u*2,r.x+=o*c*(1-u)*2,r.z+=a*c*(1-u)*2}}for(let s of Q.teams)for(let r=0;r<s.length;r++)for(let o=r+1;o<s.length;o++){let a=s[o].x-s[r].x,h=s[o].z-s[r].z,l=In(a,h)||.01;if(l<.95){let c=(.95-l)*.1/l;s[r].x-=a*c,s[r].z-=h*c,s[o].x+=a*c,s[o].z+=h*c}}for(let s of Q.ent)if(s.l-=e,s.t+=e,s.k==="hole"){let r=!1;for(let o of Un(s.p))if(!Ll(o)&&It(o,s)<8){let[a,h]=cn(o,s),l=Math.min(6*e,It(o,s));o.x+=a*l,o.z+=h*l,t.own===o&&It(o,s)<1&&(ou(0,0,0,o),o.stun=.8,r=!0)}if(!t.own&&!t.shot&&!t.to&&It(t,s)<5&&(r=!0),r&&!t.own){let o=s.p,a=It(o,t),h=.25+a/19;t.vx=(o.x-t.x)/h,t.vz=(o.z-t.z)/h,t.vy=(o.y+1.6-t.y)/h+ts*h/2,t.to=o,t.last=o.team}}Q.ent=Q.ent.filter(s=>s.l>0),T0(e/2,i),T0(e/2,Q.ph==="play")}function xd(n){let e=n.handS??-1;if(n.mv){let t=n.mv,i=jt(t.t/t.d,0,1),s=er(t.h0,e,i*i*(3-2*i)),r=.26+Math.abs(Math.cos(fo*i))*.72;return t.k==="cross"?[.52,r,s*.4]:t.k==="behind"?[.3-.68*Math.sin(fo*i),r,s*.4]:t.k==="tween"?[.28-.3*Math.sin(fo*i),r*.85,s*.36]:t.k==="spin"?[.4,1.2,s*.22]:t.k==="step"?[.42,r,s*.38]:[.45,.95+.35*Math.sin(fo*i),e*.42]}if(!n.gnd&&n.fx.push>0)return[.2,2.85,0];if(n.gnd&&!n.stun){let t=In(n.vx,n.vz)>.6,i=Math.abs(Math.cos(n.dr*(t?1:.9)));return[t?.5:.32,ii+.02+i*(t?1.02:.95),e*(t?.36:.44)]}return[.4,1.7,e*.1]}function T0(n,e){let t=Q.b;if(t.noT-=n,t.noT<=0&&(t.no=null),t.own){let r=t.own;t.vx=r.vx,t.vz=r.vz,t.vy=0,t.idle=0;let o=r.dr;r.dr=o+n*(In(r.vx,r.vz)>.6?6.6:5.4);let a=xd(r);r.ch&&(a=[.2,1.4+Math.min(1,mo(r))*1.55,0]),r.sj&&(a=[.2,1.4+r.sj.t/ns.d*1.6,0]),r.dunk&&(a=[.3,2.8,0]),r.gnd&&!r.ch&&!r.sj&&Math.floor(o/fo+.5)!==Math.floor(r.dr/fo+.5)&&st("bounce",3),t.x=r.x+r.dx*a[0]+r.dz*a[2],t.z=r.z+r.dz*a[0]-r.dx*a[2],t.y=r.y+a[1];return}if(Q.ph==="ready")return;if(t.idle+=n,t.idle>7&&e)return pd();let i=t.y;t.vy-=ts*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.shot&&(t.shot.t+=n);let s=Q.pl.find(r=>r.fx.magnet>0&&!r.stun);if(s&&!sa(t)&&!(t.shot&&t.shot.team===s.team)&&t.to?.team!==s.team){let r=s.x-t.x,o=s.y+1.5-t.y,a=s.z-t.z,h=In(r,o,a)||1;t.vx+=r/h*70*n,t.vz+=a/h*70*n,t.vy+=(o/h*42+10)*n,t.vx*=.992,t.vz*=.992,t.shot&&(t.shot.t=9)}t.y<ii&&(t.y=ii,t.vy<-1.5&&st("bounce",+(-t.vy).toFixed(1)),t.vy=Math.abs(t.vy)*.72,t.vy<.8&&(t.vy=0),t.vx*=.9,t.vz*=.9,t.shot=t.to=null,t.fire=t.snow=t.spin=!1),Math.abs(t.x)>S0-ii&&(t.x=kr(t.x)*(S0-ii),t.vx*=-.6),Math.abs(t.z)>w0-ii&&(t.z=kr(t.z)*(w0-ii),t.vz*=-.6);for(let r of Q.ent)if(r.k==="wall"&&t.last!==r.team&&!sa(t)&&t.y<4.3){let o=(t.x-r.x)*r.nx+(t.z-r.z)*r.nz,a=-(t.x-r.x)*r.nz+(t.z-r.z)*r.nx;if(Math.abs(o)<.65&&Math.abs(a)<2.3){let h=t.vx*r.nx+t.vz*r.nz,l=kr(o)*.67-o;t.x+=r.nx*l,t.z+=r.nz*l,t.vx-=1.6*h*r.nx,t.vz-=1.6*h*r.nz,t.shot&&(t.shot=null,st("call","Denied"),st("block"))}}for(let r of[-1,1]){let o=r*yn,a=t.shot&&(t.shot.fire||t.shot.hook==="in");if(Math.abs(t.x-o)>2.5||Math.abs(t.z)>2.5)continue;let h=t.x-o;if(!a&&t.y>zt-.15&&t.y<zt+1.3&&Math.abs(t.z)<Mb&&Math.abs(t.x-r*Il)<ii+.05){let c=kr(t.x-t.vx*n-r*Il||-r);t.x=r*Il+c*(ii+.06),t.vx*c<0&&(t.vx*=-.58),t.shot&&(t.shot.live=!1),st("rim",0)}let l=In(h,t.z);if(!a&&l>.01){let c=h/l*vs,u=t.z/l*vs,f=h-c,d=t.y-zt,m=t.z-u,S=In(f,d,m),g=ii+.025;if(S<g&&S>0){let p=f/S,v=d/S,b=m/S,_=t.vx*p+t.vy*v+t.vz*b;t.x=o+c+p*(g+.004),t.y=zt+v*(g+.004),t.z=u+b*(g+.004),_<0&&(t.vx-=1.5*_*p,t.vy-=1.5*_*v,t.vz-=1.5*_*b,t.vx+=(tn()-.5)*.4,t.vz+=(tn()-.5)*.4,_<-1.5&&st("rim",1)),t.shot&&(t.shot.live=!1)}}if(e&&i>=zt&&t.y<zt&&t.vy<0&&In(t.x-o,t.z)<vs-.02){if(t.shot?.hook==="out"){t.y=zt+.03,t.vy=2.6,t.vx=-r*(1.6+tn()*1.5),t.vz=(tn()-.5)*3,t.shot.live=!1,st("rim",1);continue}let c=r>0?0:1,u=t.shot;t.vx*=.12,t.vz*=.12,t.vy=-4,t.shot=null,t.no=null,U0(c,u&&u.team===c?u.pts:2,u&&u.by,u&&u.fire?"fire":u&&u.spin?"spin":u&&u.hook?"hook":"",u&&u.perfect&&u.live);return}}if(t.shot&&t.shot.live&&t.shot.t>2.8&&(t.shot.live=!1),!!e)for(let r of Q.pl){if(r===t.no||r.stun||r.dunk||r.hold||r.leap)continue;let o=It(t,r),a=t.y-(r.y+1.5);if(t.shot&&t.shot.live){if(r.team===t.shot.team||r.gnd||sa(t)||r.leap)continue;let l=r.m.big;if((t.vy>0||t.y<(l?3.7:3.1))&&o<(l?1.5:.85)&&Math.abs(a)<(l?2.3:1.75)){let c=sr(t.shot.team);t.vx=-c*(5+tn()*3),t.vz=(tn()-.5)*6,t.vy=2+tn()*2,t.shot=null,t.no=r,t.noT=.15,t.last=r.team,r.blk++,r.sw=.4,st("call","Blocked"),st("block");return}continue}let h=t.to?t.to===r?1.15:r.team===t.to.team?0:.62:r.m.big?1.2:.95;if(In(o,a*.62)<h){t.to&&r.team!==t.to.team&&(st("call","Intercepted"),r.ste++),ir(r),st("catch");return}}}function B0(n,e){Q=n,ir(e),Q.ph==="ready"&&(Q.pt=0),e.stun=0}function z0(n,e){Q=n,Q.teams[e].forEach(t=>Is(t,2.5,0,0,3))}function H0(n){return[...n.pl].sort((e,t)=>t.pts*2+t.blk+t.ste+t.ank-e.pts*2-e.blk-e.ste-e.ank)[0]}function G0(n,e){n.time=e.t,n.ph=e.ph,n.ot=!!e.ot,n.score=e.sc,n.win=e.w,n.ev.push(...e.ev),e.p.forEach((i,s)=>{let r=n.pl[s],o,a;[r.x,r.y,r.z,r.vx,r.vy,r.vz,r.dx,r.dz,r.gnd,r.stun,r.stun0,r.ch,r.chT,r.cd,o,a,r.handS,r.sw,r.hold,r.dr,,r.tx,r.ty,r.tz,r.ink,r.step,r.got,r.mvg,r.beat,r.pts,r.blk,r.ste,r.spins]=i,r.dunk=o?{id:Eb[o[0]],t:o[1],d:1,mega:o[2]}:null,r.mv=a?{k:wb[a[0]],t:a[1],d:1,h0:a[2]}:null,Sb.forEach((h,l)=>r.fx[h]=i[20][l])});let t=n.b;[t.x,t.y,t.z,t.vx,t.vy,t.vz]=e.b,t.own=n.pl[e.b[6]]||null,t.fire=e.b[7]===1,t.snow=e.b[7]===2,t.spin=e.b[7]===3,n.ent=e.e.map(i=>({id:i[0],k:i[1],x:i[2],z:i[3],l:i[4],t:i[5],team:i[6],nx:i[7],nz:i[8]}))}var Vb=(n,e,t)=>new mt().setFromMatrix4(new bt().makeRotationFromEuler(new qi(n,e,t)).transpose()).elements,Wb=n=>{let e=new Xe(n);return[e.r,e.g,e.b]},K=(n,e,t,i,s,r,o,a={})=>({t:0,x:n,y:e,z:t,rx:i,ry:s,rz:r,c:o,...a}),ct=(n,e,t,i,s,r={})=>({t:1,a:n,b:e,ra:t,rb:i,c:s,...r}),Jn=(n,e,t,i,s,r,o,a,h={})=>({t:2,x:n,y:e,z:t,rx:i,ry:s,rz:r,r:o,c:a,...h});function Xb(n){if(n.rot&&(n.m=Vb(...n.rot)),n.c&&(n.col=Wb(n.c)),n.t===1){let e=n.d=[n.b[0]-n.a[0],n.b[1]-n.a[1],n.b[2]-n.a[2]];n.dd=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}return n}function Ul(n,e,t,i){if(n.t===1){e-=n.a[0],t-=n.a[1],i-=n.a[2];let h=n.d,l=(e*h[0]+t*h[1]+i*h[2])/n.dd;return l=l<0?0:l>1?1:l,e-=h[0]*l,t-=h[1]*l,i-=h[2]*l,Math.sqrt(e*e+t*t+i*i)-n.ra-(n.rb-n.ra)*l}if(e-=n.x,t-=n.y,i-=n.z,n.m){let h=n.m,l=h[0]*e+h[3]*t+h[6]*i,c=h[1]*e+h[4]*t+h[7]*i;i=h[2]*e+h[5]*t+h[8]*i,e=l,t=c}if(n.t===0){let h=e/n.rx,l=t/n.ry,c=i/n.rz,u=Math.sqrt(h*h+l*l+c*c),f=h/n.rx,d=l/n.ry,m=c/n.rz,S=Math.sqrt(f*f+d*d+m*m);return S<1e-6?-Math.min(n.rx,n.ry,n.rz):u*(u-1)/S}let s=n.r,r=Math.abs(e)-n.rx+s,o=Math.abs(t)-n.ry+s,a=Math.abs(i)-n.rz+s;return Math.hypot(Math.max(r,0),Math.max(o,0),Math.max(a,0))+Math.min(Math.max(r,o,a),0)-s}function dn(n,e){let t=n.map(Xb),i=t.filter(H=>!H.cut&&!H.paint),s=t.filter(H=>H.cut),r=t.filter(H=>H.paint),o=e.sym,a=e.warp,h=(H,F,$)=>{let q=o?Math.abs(H):H,ge=9;for(let Ae of i){let Y=Ul(Ae,q,F,$),xe=Ae.k??.05;if(ge>8)ge=Y;else{let Re=Math.max(xe-Math.abs(ge-Y),0)/xe;ge=Math.min(ge,Y)-Re*Re*xe*.25}}for(let Ae of s){let Y=-Ul(Ae,q,F,$),xe=Ae.k??.02,Re=Math.max(xe-Math.abs(ge-Y),0)/xe;ge=Math.max(ge,Y)+Re*Re*xe*.25}return e.clip&&(ge=Math.max(ge,e.clip(q,F,$))),a?ge+a(H,F,$):ge},l=e.step,[c,u,f]=e.min,d=Math.ceil((e.max[0]-c)/l)+1,m=Math.ceil((e.max[1]-u)/l)+1,S=Math.ceil((e.max[2]-f)/l)+1,g=new Float32Array(d*m*S).fill(1),p=4,v=l*p*1.35;for(let H=0;H<S;H+=p)for(let F=0;F<m;F+=p)for(let $=0;$<d;$+=p){let q=h(c+($+1.5)*l,u+(F+1.5)*l,f+(H+1.5)*l),ge=Math.abs(q)>v;for(let Ae=H;Ae<Math.min(S,H+p);Ae++)for(let Y=F;Y<Math.min(m,F+p);Y++)for(let xe=$;xe<Math.min(d,$+p);xe++)g[xe+d*(Y+m*Ae)]=ge?q:h(c+xe*l,u+Y*l,f+Ae*l)}let b=new Int32Array(d*m*S).fill(-1),_=[],w=[],E=(H,F,$)=>H+d*(F+m*$),M=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let H=0;H<S-1;H++)for(let F=0;F<m-1;F++)for(let $=0;$<d-1;$++){let q=[],ge=0;for(let Pe=0;Pe<8;Pe++){let U=g[E($+(Pe&1),F+(Pe>>1&1),H+(Pe>>2))];q.push(U),U<0&&(ge|=1<<Pe)}if(!ge||ge===255)continue;let Ae=0,Y=0,xe=0,Re=0;for(let[Pe,U]of M)if((ge>>Pe&1)!==(ge>>U&1)){let O=q[Pe]/(q[Pe]-q[U]);Ae+=(Pe&1)+((U&1)-(Pe&1))*O,Y+=(Pe>>1&1)+((U>>1&1)-(Pe>>1&1))*O,xe+=(Pe>>2)+((U>>2)-(Pe>>2))*O,Re++}b[E($,F,H)]=_.length/3,_.push(c+($+Ae/Re)*l,u+(F+Y/Re)*l,f+(H+xe/Re)*l)}let x=(H,F,$,q,ge)=>{H<0||F<0||$<0||q<0||(ge?w.push(H,$,F,H,q,$):w.push(H,F,$,H,$,q))};for(let H=1;H<S-1;H++)for(let F=1;F<m-1;F++)for(let $=1;$<d-1;$++){let q=g[E($,F,H)]<0;q!==g[E($+1,F,H)]<0&&x(b[E($,F-1,H-1)],b[E($,F,H-1)],b[E($,F,H)],b[E($,F-1,H)],!q),q!==g[E($,F+1,H)]<0&&x(b[E($-1,F,H-1)],b[E($-1,F,H)],b[E($,F,H)],b[E($,F,H-1)],!q),q!==g[E($,F,H+1)]<0&&x(b[E($-1,F-1,H)],b[E($,F-1,H)],b[E($,F,H)],b[E($-1,F,H)],!q)}let T=_.length/3,y=new Float32Array(T*3),A=new Float32Array(T*3),I=new Float32Array(T),L=l*.35,P=e.uv?new Float32Array(T*2):null,z=e.bones?new Uint16Array(T*4):null,G=e.bones?new Float32Array(T*4):null;for(let H=0;H<T;H++){let F=_[H*3],$=_[H*3+1],q=_[H*3+2],ge,Ae,Y,xe;for(let ee=0;ee<2;ee++)if(ge=h(F+L,$,q)-h(F-L,$,q),Ae=h(F,$+L,q)-h(F,$-L,q),Y=h(F,$,q+L)-h(F,$,q-L),xe=Math.hypot(ge,Ae,Y)||1,ge/=xe,Ae/=xe,Y/=xe,!ee){let te=Math.max(-l*.5,Math.min(l*.5,h(F,$,q)));F-=ge*te,$-=Ae*te,q-=Y*te}if(_[H*3]=F,_[H*3+1]=$,_[H*3+2]=q,y[H*3]=ge,y[H*3+1]=Ae,y[H*3+2]=Y,P){let ee=e.uv(F,$,q,ge,Ae,Y);P[H*2]=ee[0],P[H*2+1]=ee[1]}let Re=o?Math.abs(F):F,Pe=0,U=0,O=0,pe=0,le=0,de=z?new Float32Array(e.bones):null;for(let ee of i){let te=Math.max(0,Ul(ee,Re,$,q)),ie=Math.exp(-te*(ee.sharp||90))+1e-9;Pe+=ie,ee.col&&(U+=ee.col[0]*ie,O+=ee.col[1]*ie,pe+=ee.col[2]*ie),le+=(ee.fur??1)*ie,de&&ee.bone!=null&&(de[ee.bone]+=Math.exp(-te*26))}U/=Pe,O/=Pe,pe/=Pe,le/=Pe;for(let ee of r){let te=Ul(ee,Re,$,q),ie=ee.col?Math.max(0,Math.min(1,.5-te/(ee.soft||.02))):0;U+=(ee.col[0]-U)*ie,O+=(ee.col[1]-O)*ie,pe+=(ee.col[2]-pe)*ie,ee.fur!=null&&(le+=(ee.fur-le)*ie)}for(let ee of s)if(ee.col){let te=Math.max(0,Math.min(1,.5-(Ul(ee,Re,$,q)-.004)/.012));U+=(ee.col[0]-U)*te,O+=(ee.col[1]-O)*te,pe+=(ee.col[2]-pe)*te,le*=1-te}if(e.tint){let ee=e.tint(F,$,q,U,O,pe);U=ee[0],O=ee[1],pe=ee[2]}if(A[H*3]=U,A[H*3+1]=O,A[H*3+2]=pe,I[H]=le,de){let ee=[...de].map((ie,he)=>[ie,he]).sort((ie,he)=>he[0]-ie[0]).slice(0,4),te=ee.reduce((ie,he)=>ie+he[0],0)||1;ee.forEach(([ie,he],Me)=>{z[H*4+Me]=he,G[H*4+Me]=ie/te})}}let V=new qt;return V.setAttribute("position",new Kt(new Float32Array(_),3)),V.setAttribute("normal",new Kt(y,3)),V.setAttribute("color",new Kt(A,3)),V.setAttribute("aFur",new Kt(I,1)),P&&V.setAttribute("uv",new Kt(P,2)),z&&(V.setAttribute("skinIndex",new Kt(z,4)),V.setAttribute("skinWeight",new Kt(G,4))),V.setIndex(w),V}function rr(n,e){let t=n.userData.sh||(n.userData.sh={});if(t[e])return t[e];let i=t[e]=new ml;i.index=n.index;for(let r in n.attributes)i.setAttribute(r,n.attributes[r]);let s=new Float32Array(e);for(let r=0;r<e;r++)s[r]=(r+1)/e;return i.setAttribute("aShell",new Mr(s,1)),i.instanceCount=e,i.boundingSphere=new Di(new k(0,1.4,0),3),i}var zi={uDen:{value:70}},W0=`vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}
`,V0=`varying vec3 vRest;varying vec3 vRN;varying float vSh;varying float vFu;
`,vd={};function Ti(n="#ffffff",e=.05,t=!0){let i=n+e+t;if(vd[i])return vd[i];let s=vd[i]=new Mn({color:n,vertexColors:!0,roughness:.92,envMapIntensity:.75});return s.onBeforeCompile=r=>{r.uniforms.uDen=zi.uDen,r.uniforms.uLen={value:e},r.vertexShader=V0+(t?"attribute float aShell;":"")+`attribute float aFur;uniform float uLen;
`+r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;vRest=position;vRN=normal;vFu=aFur;vSh=${t?"aShell":"0."};float L=aFur*uLen;transformed+=normal*L*vSh+vec3(0.,-.75,-.12)*L*vSh*vSh;`),r.fragmentShader=V0+`uniform float uDen;
`+W0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 q=vRest*uDen/(.55+.45*clamp(vFu,0.,2.));vec3 c=floor(q);vec3 rr=h3(c);vec3 f=q-c-.5-(rr-.5)*.4;vec3 n=normalize(vRN);f-=n*dot(f,n);float clump=vn(vRest*uDen*.22);
      float h=.35+.5*rr.x+.3*clump;${t?"if(vFu<.04||length(f)>.62*(1.-vSh/h))discard;":""}
      diffuseColor.rgb*=mix(1.,${t?"mix(.42,1.12,pow(vSh,.75))":".5"},clamp(vFu*3.,0.,1.))*(.82+.22*rr.y+.22*clump);}`).replace("#include <opaque_fragment>",`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vSh*.35;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fur"+t+"|"+e,s}function Pt(n,{scale:e=60,bump:t=.3,tone:i=.12,weave:s=0,fold:r=0,plaid:o="",key:a=""}){return n.onBeforeCompile=h=>{h.vertexShader=`varying vec3 vRest;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),h.fragmentShader=`varying vec3 vRest;
`+W0+`float gr(vec3 p){${s?`return (sin(p.x*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)})+sin(p.z*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)}))*.35+vn(p*${e.toFixed(1)})*.4;`:`return vn(p*${e.toFixed(1)})*.6+vn(p*${(e*2.7).toFixed(1)})*.4;`}}
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float g0=gr(vRest);diffuseColor.rgb*=1.+(g0-.5)*${i.toFixed(3)}+(vn(vRest*4.)-.5)*${(i*.8).toFixed(3)};${o}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(g0),hy=dFdy(g0);${r?`float hf=vn(vRest*vec3(15.,5.,15.)+vn(vRest*6.)*2.)*.7+vn(vRest*vec3(9.,22.,9.)+3.)*.3;vec3 gf=sign(dot(dx,cross(dy,normal)))*(dFdx(hf)*cross(dy,normal)+dFdy(hf)*cross(normal,dx));normal=normalize(abs(dot(dx,cross(dy,normal)))*normal+gf*${r.toFixed(4)});`:""}vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gd=sign(det)*(hx*r1+hy*r2);float px=length(fwidth(vRest))*${(s?s*.5:e).toFixed(1)};normal=normalize(abs(det)*normal+gd*${(t*.004).toFixed(5)}*clamp(1.3-px,0.,1.));}`)},n.customProgramCacheKey=()=>"gr"+e+"|"+t+"|"+i+"|"+s+"|"+r+a,n}var Ee=(n,e=.6,t={})=>new Mn({color:n,roughness:e,...t}),Sn=(n,e=.3,t={})=>new un({color:n,roughness:e,...t});function Qt(n,e,t,i={}){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new qa(s);return i.data||(r.colorSpace=oi),r.anisotropy=8,i.rep&&(r.wrapS=r.wrapT=ds,r.repeat.set(...i.rep)),r}function Ur(n,e,t,i=2,s){return Qt(n,e,r=>{let o=r.createImageData(n,e),a=o.data;for(let h=0;h<e;h++)for(let l=0;l<n;l++){let c=t((l+1)%n,h)-t((l+n-1)%n,h),u=t(l,(h+1)%e)-t(l,(h+e-1)%e),f=1/Math.hypot(c*i,u*i,1),d=(h*n+l)*4;a[d]=(-c*i*f*.5+.5)*255,a[d+1]=(u*i*f*.5+.5)*255,a[d+2]=(f*.5+.5)*255,a[d+3]=255}r.putImageData(o,0,0)},{data:1,rep:s})}function aa(n,e=1){let t=new Float32Array(n*n),i=e*9301+49297;for(let s=0;s<n*n;s++)i=i*1103515245+12345&2147483647,t[s]=i/2147483647;return(s,r)=>{s=(s%n+n)%n,r=(r%n+n)%n;let o=s|0,a=r|0,h=s-o,l=r-a,c=h*h*(3-2*h),u=l*l*(3-2*l),f=(o+1)%n,d=(a+1)%n;return(t[o+a*n]*(1-c)+t[f+a*n]*c)*(1-u)+(t[o+d*n]*(1-c)+t[f+d*n]*c)*u}}var Fr=Math.PI,$b=(n,e,t)=>n+(e-n)*t,Ns=(n,e,t)=>Math.max(e,Math.min(t,n)),j0=.38,xo=Math.sin(j0),vo=Math.cos(j0),go=.37,Bl=.34,Ol=.575,wd=.545,or=1.265,zl=.325,Hl=1.985,ar=[zl+go*xo,Hl-go*vo,0],Or=[ar[0]+Bl*xo,ar[1]-Bl*vo,0],X0=n=>[Or[0]+n*xo,Or[1]-n*vo];var $0=[[0,1.34,0],[0,1.62,0],[0,2.2,.02],[zl,Hl,0],ar,[Or[0],Or[1],0],[-zl,Hl,0],[-ar[0],ar[1],0],[-Or[0],Or[1],0],[.135,or,0],[.15,or-Ol,.01],[.155,or-Ol-wd,-.02],[-.135,or,0],[-.15,or-Ol,.01],[-.155,or-Ol-wd,-.02]],yd=[-1,0,1,1,3,4,1,6,7,0,9,10,0,12,13],uu=n=>[...n(1,0),...n(-1,3)],la=15,mi=null,_d=(n,e)=>(t,i,s)=>(Math.sin(t*e+i*e*.6)*Math.sin(i*e*.8-s*e*.7)+Math.sin(i*e*1.7+t*e*1.1)*.5)*n;function qb(){if(mi)return mi;mi={};let n=.06,e="#ffffff";mi.skin=dn([...uu((u,f)=>[ct([u*.135,or,0],[u*.15,.72,.015],.125,.083,e,{bone:9+f,k:n}),K(u*.145,1,.035,.1,.2,.085,e,{bone:9+f,k:.08}),K(u*.15,.7,.036,.05,.07,.045,e,{bone:10+f,k:.05}),ct([u*.15,.69,.005],[u*.155,.16,-.02],.074,.044,e,{bone:10+f,k:n}),K(u*.162,.5,-.042,.062,.145,.058,e,{bone:10+f,k:.06}),K(u*.13,.47,-.035,.05,.12,.05,e,{bone:10+f,k:.05})]),ct([0,2,-.01],[0,2.35,.03],.092,.084,e,{bone:2})],{step:.021,min:[-.36,.08,-.26],max:[.36,2.46,.24],bones:la});let t=u=>{let f=(v,b,_=0)=>{let[w,E]=X0(v);return[u*(w+_*vo),E+_*xo,b]},d=u>0?5:8,m=[ct(f(-.06,0),f(.03,0),.04,.043,e,{bone:u>0?4:7,k:.04}),ct(f(.05,-.026),f(.115,-.035),.034,.029,e,{bone:d,k:.03}),ct(f(.05,.026),f(.12,.033),.034,.029,e,{bone:d,k:.03})];[[-.058,.085,.0158],[-.021,.108,.0172],[.017,.115,.018],[.055,.1,.0172]].forEach(([v,b,_])=>{let w=f(.135,v),E=f(.135+b*.55,v*1.12,-.012),M=f(.135+b,v*1.14,-.045);m.push(ct(w,E,_*1.08,_,e,{bone:d,k:.014}),ct(E,M,_,_*.84,e,{bone:d,k:.008}))});let S=f(.03,.04,-.01),g=f(.085,.092,-.025),p=f(.135,.112,-.042);return m.push(ct(S,g,.027,.021,e,{bone:d,k:.03}),ct(g,p,.02,.016,e,{bone:d,k:.01})),m},[i,s]=X0(.1);mi.hands=[1,-1].map(u=>dn(t(u),{step:.0098,min:[u>0?i-.17:-i-.2,s-.22,-.12],max:[u>0?i+.2:-i+.17,s+.26,.15],bones:la}));let r="#ffffff";mi.suit=dn([K(0,1.82,0,.275,.27,.18,r,{bone:1,k:.1,fur:0,sharp:40}),K(0,1.6,0,.235,.25,.17,r,{bone:1,k:.1,fur:0}),ct([0,2.1,-.01],[.26,2,-.01],.1,.1,r,{bone:1,k:.08}),ct([0,2.1,-.01],[-.26,2,-.01],.1,.1,r,{bone:1,k:.08}),...uu((u,f)=>[ct([u*zl,Hl,0],[u*ar[0],ar[1],0],.125,.1,r,{bone:3+f,k:.07}),ct([u*ar[0],ar[1],0],[u*(Or[0]-.02*xo),Or[1]+.02*vo,0],.1,.082,r,{bone:4+f,k:.07})])],{step:.026,min:[-.82,1.16,-.32],max:[.82,2.32,.32],bones:la,warp:_d(.007,17)});let o=(u,f,d,m,S,g)=>[g>=0?Ns(.25+u*.62,.002,.498):Ns(.75-u*.62,.502,.998),(f-1.2)/.96],a="#ffffff";mi.jersey=dn([K(0,1.86,.005,.325,.29,.232,a,{bone:1,k:.1}),K(0,1.6,.01,.3,.3,.225,a,{bone:1,k:.1}),K(0,1.36,0,.305,.2,.235,a,{bone:0,k:.12}),ct([.12,2.08,-.01],[.235,2.03,-.01],.098,.09,a,{bone:1,k:.07}),ct([-.12,2.08,-.01],[-.235,2.03,-.01],.098,.09,a,{bone:1,k:.07}),K(.43,1.93,0,.155,.23,.3,null,{cut:1,k:.03}),K(0,2.24,.07,.17,.235,.2,null,{cut:1,k:.02})],{sym:0,step:.021,min:[-.4,1.2,-.32],max:[.4,2.24,.34],bones:la,uv:o,clip:(u,f)=>Math.max(1.285-f,-(Math.hypot((Math.abs(u)-.45)/.16,(f-1.93)/.235)-1)*.14),warp:_d(.0075,13)}),mi.shorts=dn([K(0,1.3,0,.262,.17,.2,a,{bone:0,k:.1}),...uu((u,f)=>[ct([u*.125,1.2,0],[u*.162,.84,.01],.162,.172,a,{bone:9+f,k:.04})])],{step:.023,min:[-.44,.72,-.32],max:[.44,1.56,.32],bones:la,uv:(u,f,d)=>[u*1.1+.5,(f-.76)/.75],clip:(u,f)=>.845-f,warp:_d(.011,11)});let h="#eeece6",l="#2b2f35",c="#d8d5cd";return mi.shoes=dn(uu((u,f)=>[ct([u*.153,.39,-.018],[u*.155,.14,-.02],.085,.064,h,{bone:10+f,k:.02,sharp:200}),ct([u*.155,.2,-.03],[u*.157,.1,-.045],.076,.08,l,{bone:11+f,k:.02,sharp:200}),K(u*.16,.105,.055,.078,.1,.15,l,{bone:11+f,k:.06,sharp:200}),K(u*.163,.085,.175,.082,.07,.115,l,{bone:11+f,k:.06,sharp:200}),K(u*.16,.16,.06,.034,.06,.1,c,{bone:11+f,k:.03,sharp:200}),K(u*.155,.15,-.11,.05,.09,.05,c,{bone:11+f,k:.03,sharp:200}),K(u*.225,.1,.05,.03,.022,.11,c,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),K(u*.095,.1,.05,.03,.022,.11,c,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),{t:2,x:u*.162,y:.034,z:.055,rx:.076,ry:.03,rz:.2,r:.034,c:"#e9e6de",bone:11+f,k:.01,sharp:260}]),{step:.0165,min:[-.28,-.01,-.2],max:[.28,.5,.34],bones:la}),mi.furSuit=u=>mi["fs"+u]=mi["fs"+u]||rr(mi.suit,u),mi.mShoes=Pt(Ee("#ffffff",.62,{vertexColors:!0}),{scale:90,bump:.35,tone:.1,key:"sh"}),mi}var bd={},Yb=[{base:"#1c4aa8",trim:"#f4f2ec",num:"#ffffff",short:"#173f92"},{base:"#b3222c",trim:"#f4f2ec",num:"#ffffff",short:"#971a24"}];function Zb(n,e,t){let i=n+e+t;if(bd[i])return bd[i];let s=Yb[n],r=Qt(1024,1024,(h,l,c)=>{h.fillStyle=s.base,h.fillRect(0,0,l,c);let u=f=>c-(f-1.2)/.96*c;h.fillStyle=s.trim,h.fillRect(0,u(1.315),l,12),h.fillRect(0,u(1.35),l,7),[[.25,1],[.75,0]].forEach(([f,d])=>{let m=f*l;h.strokeStyle=s.trim,h.lineWidth=17,h.beginPath(),d?h.ellipse(m,u(2.24),.172*.62*l,.245/.96*c,0,0,Fr):h.ellipse(m,u(2.24),.172*.62*l,.16/.96*c,0,0,Fr),h.stroke(),h.textAlign="center",h.fillStyle=s.num,h.font=(d?"800 170":"800 250")+'px "Barlow Condensed","Arial Narrow",Arial,sans-serif',h.textBaseline="middle",h.save(),h.translate(m,u(d?1.62:1.63)),h.scale(1,1.08),h.fillText(e,0,0),h.restore(),h.font='700 64px "Barlow Condensed","Arial Narrow",Arial,sans-serif',h.fillText((d?"MASCOTBALL":t).toUpperCase(),m,u(d?1.82:1.9),250)})}),o=Pt(new un({map:r,roughness:.82,side:fn}),{scale:40,bump:.5,tone:.07,weave:520,fold:.035,key:"j"}),a=Pt(new un({color:s.short,roughness:.7}),{scale:40,bump:.45,tone:.08,weave:520,fold:.045,key:"s"});return bd[i]={m:o,sh:a,t:r}}var q0={},Md=n=>q0[n]=q0[n]||Pt(Ee(n,.85,{side:2}),{scale:40,bump:.5,tone:.1,weave:420,fold:.045,key:"pl"}),Y0={},Z0=n=>Y0[n]=Y0[n]||Pt(new un({color:n,roughness:.52,sheen:.25,sheenRoughness:.5,sheenColor:new Xe("#ff9a78")}),{scale:150,bump:.22,tone:.1,key:"k"}),gi=new k,Ds=new k,Fl=new k,fu=new k,Sd=new ai,Jb=new ai,J0=[new k(xo,-vo,0),new k(-xo,-vo,0)],K0=new bt,ca=class{constructor(e){let t=qb();this.o=e,e.seed=e.seed||0;let i=this.root=new ft;this.in=new ft,i.add(this.in);let s=this.b=$0.map((l,c)=>{let u=new Wo,f=yd[c]<0?[0,0,0]:$0[yd[c]];return u.position.set(l[0]-f[0],l[1]-f[1],l[2]-f[2]),u});yd.forEach((l,c)=>l>=0&&s[l].add(s[c])),this.in.add(s[0]),this.in.updateMatrixWorld(!0);let r=this.sk=new Xa(s),o=(l,c,u=!0)=>{let f=new Wa(l,c);return f.castShadow=u,f.receiveShadow=!0,f.frustumCulled=!1,f.bind(r,new bt),this.in.add(f),f},a=e.plain?{m:Md(e.plain),sh:Md(e.short)}:Zb(e.team||0,e.num||"7",e.name||"");this.parts=[o(t.skin,Z0(e.skin)),...t.hands.map(l=>o(l,Z0(e.skin))),o(t.jersey,a.m),o(t.shorts,a.sh),o(t.shoes,t.mShoes)],o(t.suit,e.sleeve||(e.plain?Md(e.plain):Ti(e.fur,e.furLen||.045,!1))),!e.sleeve&&(e.furLen??.045)>0&&(this.fur=o(t.furSuit(e.shells||14),Ti(e.fur,e.furLen||.045,!0),!1));let h=e.wide||1;this.in.scale.set(h*(e.tall||1),e.tall||1,h*(e.tall||1)),this.ph=Math.random()*6,this.hand=[new k(.5,1.25,.1),new k(-.5,1.25,.1)],this.v={lean:0,hip:or,fall:0,tw:0,hx:0,hy:0,thL:0,thR:0,knL:.1,knR:.1,ftL:0,ftR:0,sp:0,hb:0,crouch:0}}arm(e,t,i){let s=e?6:3,r=this.b,o=e?-1:1;this.hand[e].lerp(t,i),gi.copy(this.hand[e]).sub(Ds.set(o*zl,Hl-1.62,0));let a=Ns(gi.length(),.16,go+Bl-.004);gi.normalize();let h=Math.acos(Ns((go*go+a*a-Bl*Bl)/(2*go*a),-1,1));Fl.set(o*.75,-.75,-.75),Fl.addScaledVector(gi,-Fl.dot(gi)).normalize(),fu.copy(gi).multiplyScalar(Math.cos(h)).addScaledVector(Fl,Math.sin(h)),Sd.setFromUnitVectors(J0[e],fu),r[s].quaternion.copy(Sd),Ds.copy(gi).multiplyScalar(a).addScaledVector(fu,-go).normalize().applyQuaternion(Jb.copy(Sd).invert()),r[s+1].quaternion.setFromUnitVectors(J0[e],Ds)}pose(e,t,i){let s=this.v,r=this.b;if(e.ice)return;let o=e.fwd||0,a=e.lat||0,h=Math.hypot(o,a),l=Ns(h/5.6,0,1.2),c=Math.sin,u=Math.cos,f=h>.3?Math.atan2(a,o):0,d=1;Math.abs(f)>2&&(f-=Math.sign(f)*Fr,d=-1),f=Ns(f,-1.15,1.15)*Math.min(1,l*2),this.ph+=h*t*1.62*d;let m=this.ph,S=this.o.seed,g=1-Math.exp(-14*t),p=1-Math.exp(-26*t),v=N=>1-Math.exp(-N*t),b=(N,nt,Ue=g)=>s[N]=$b(s[N]??0,nt,Ue),_=e.dunk,w=e.shot,E=e.mv,M=.05+Ns(o/5.6,-.6,1.1)*.2,x=-a*.018,T=.12+(e.guard?.36:0)+(e.ball&&!w&&!_&&!e.air?.12:0),y,A,I,L,P=0,z=0,G=0,V=N=>[(c(N)*.82-.12)*l,(.22+1.35*Math.max(0,u(N-.25))**1.4)*l];if(_)[y,I,A,L]=_.legs,P=z=.5,M=_.lean,x=_.roll,T=0;else if(e.hang){let N=c(i*7)*.25;y=-.25+N,A=-.1+N,I=.5,L=.8,P=z=.5,M=-.05+N*.3,T=0}else if(e.air){let N=(e.vy||0)>0;y=-.15,I=N?.5:.35,A=N?-.95:-.35,L=N?1.35:.6,P=z=.5,M=.08,T=0,(w||e.follow)&&(y=-.04,A=-.1,I=.16,L=.22,M=w?w.lean:s.lean,w&&w.tuck&&(I=L=1.3*w.tuck,y=A=-.3*w.tuck),w&&w.kick&&(A=-.95*w.kick,L=.35))}else{let[N,nt]=V(m),[Ue,rt]=V(m+Fr);y=-N,I=nt,A=-Ue,L=rt,P=-c(m)*.25*l,z=c(m)*.25*l}let H=e.cel;H&&(M=H.lean,x=H.roll,T=H.cr,H.tuck&&(y=A=-1.7*H.tuck,I=L=2*H.tuck)),w&&!e.air&&(T=.36*(1-Math.min(1,e.su*2.2)),M=w.lean*.6),E&&(T=.5,x=-(E.s*c(E.u*Fr))*.34,G=.16,M=E.k==="step"?-.16:E.k==="hesi"?-.02:.26),e.slide&&(M=1.2,y=A=.15,I=.25,L=.4,x=0),e.ram&&(M=.95);let F=e.stun>0,$=F&&e.stun0>.85?Ns(Math.min((e.stun0-e.stun)*4.5,e.stun*2.6),0,1):0;b("fall",$,v(20)),b("lean",F?.1+c(i*7)*.08:M+c(i*1.9+S)*.012,_||w?p:g),b("roll",F?0:x,v(18)),b("crouch",T,v(18)),b("yaw",_||w||e.air?0:f,v(12));let q=s.crouch*.75,ge=s.crouch*1.5;b("thL",y-q,p),b("thR",A-q,p),b("knL",I+ge,p),b("knR",L+ge,p),b("ftL",P,g),b("ftR",z,g);let Ae=.07+s.crouch*.28*(1-Math.min(1,l)*.7)+G;r[9].rotation.set(s.thL,0,Ae*.9),r[12].rotation.set(s.thR,0,-Ae*.9),r[10].rotation.x=s.knL,r[13].rotation.x=s.knR;let Y=Math.min(1,l),xe=-(s.thL+s.knL)*(e.air?.45:1-Y*.35)+s.ftL,Re=-(s.thR+s.knR)*(e.air?.45:1-Y*.35)+s.ftR;r[11].rotation.set(xe,0,-Ae*.8),r[14].rotation.set(Re,0,Ae*.8);let Pe=(N,nt)=>Ol*u(N)*u(Ae*.9)+wd*u(N+nt),U=Math.max(Pe(s.thL,s.knL),Pe(s.thR,s.knR))+.145+(e.air?0:Math.abs(c(m))*.05*Y);b("hip",e.air||_||e.hang?or:U,v(30));let O=c(m)*Y;r[0].position.y=s.hip+.075,r[0].rotation.set(s.lean*.25,s.yaw+O*.12,s.roll*.4),r[1].rotation.set(s.lean*.75+s.crouch*.45,-s.yaw*.9-O*.22+(e.ball&&!_&&!w?e.hand?-.18:.18:0),s.roll*.6);let pe=_?-.25:w||e.follow?-.3:-(s.lean+s.crouch*.45)*.82+(e.look||0);b("hb",pe+c(i*1.3+S)*.02,v(9)),b("tilt",H?H.tilt:0,v(12)),r[2].rotation.set(s.hb+(H?H.look:0),c(i*.7+S)*.05*(1-Y),-s.roll*.6+c(m)*.035*Y+(s.tilt||0));let le=e.back?1:-1,de=s.fall*1.42*le+(e.slide?.32:0)+(_?_.flip:H?H.flip:0),ee=1.45*(this.o.tall||1),te=_?_.flip:H?H.flip:0;this.in.rotation.x=de,this.in.position.set(0,s.fall*.2+(e.slide?-.42:0)+c(s.fall*Fr)*.15+ee*(1-u(te)),s.fall*.5*-le-ee*c(te));let ie=Fl.clone(),he=fu.clone(),Me=e.hand?1:0,we=e.ball||e.sw||e.hang||e.cel,ve=1-Math.exp(-(_||w?60:we?30:13)*t),oe=-1.62,Be=Me?he:ie,re=Me?ie:he,_e=Me?-1:1;if(ie.set(.34+.1*(1-Y),1.36+.2*Y+oe+Math.max(0,-O)*.18,.1+.04*Y-O*.42),he.set(-.34-.1*(1-Y),1.36+.2*Y+oe+Math.max(0,O)*.18,.1+.04*Y+O*.42),e.guard&&(ie.set(.72,1.78+oe+c(i*5)*.06,.3),he.set(-.72,1.82+oe+u(i*4.6)*.06,.3)),e.guardUp&&(ie.set(.42,2.6+oe,.25),he.set(-.42,2.6+oe,.25)),e.air&&(ie.set(.3,2.62+oe,.2),he.set(-.3,2.62+oe,.2)),e.cheer&&(ie.set(.42,2.5+oe+c(i*9+S)*.12,.1),he.set(-.42,2.5+oe+u(i*9+S)*.12,.1)),H&&(ie.set(H.L[0],H.L[1]+oe,H.L[2]),he.set(H.R[0],H.R[1]+oe,H.R[2])),e.flap){let N=c(i*22)*.45;ie.set(.68,1.98+oe+N,.05),he.set(-.68,1.98+oe+N,.05)}if(F&&(ie.set(.62,1.7+oe+c(i*8)*.1,.18),he.set(-.62,1.7+oe-c(i*8)*.1,.18)),e.slide&&(ie.set(.2,2.65+oe,.16),he.set(-.2,2.65+oe,.16)),e.ram&&(ie.set(.32,1.35+oe,-.2),he.set(-.32,1.35+oe,-.2)),e.wide&&(ie.set(.8,2.05+oe,.1),he.set(-.8,2.05+oe,.1)),e.sw>0&&!e.ball)if(e.follow)Be.set(_e*.1,2.9+oe,.36),re.set(-_e*.2,2.5+oe,.26);else{let N=Ns(e.sw*3,0,1);Be.set(_e*.1,(e.air?2.75:1.75)+oe,.62*N+.1)}if(e.hook){let N=Ns(1-e.hook/.6,0,1)*Fr;Be.set(_e*(.5-.35*N/Fr),2.1+c(N*.62)*.82+oe,-.25+N*.26),re.set(-_e*.42,1.95+oe,.38)}if(e.hang&&(Be.set(_e*.06,2.86+oe,.5),e.hang>1?re.set(-_e*.1,2.86+oe,.5):re.set(-_e*.45,1.6+oe,.15)),e.hold&&(ie.set(.17,1.62+oe,.4),he.set(-.17,1.62+oe,.4)),e.ball){r[0].updateMatrix(),r[1].updateMatrix(),K0.multiplyMatrices(r[0].matrix,r[1].matrix).invert();let N=this.in.scale;gi.set(e.ball[2]/N.x,e.ball[1]/N.y,e.ball[0]/N.z).applyMatrix4(K0),_||w?(_||w).both?(ie.copy(gi).add(Ds.set(.17,-.02,-.03)),he.copy(gi).add(Ds.set(-.17,-.02,-.03))):(Be.copy(gi).add(Ds.set(_e*.04,-.08,-.15)),_?re.set(-_e*.55,1.95+oe,.25):w.solo?re.set(-_e*.5,1.7+oe,.2):re.copy(gi).add(Ds.set(-_e*.19,-.03,0))):e.air||e.two?(ie.copy(gi).add(Ds.set(.17,-.02,-.02)),he.copy(gi).add(Ds.set(-.17,-.02,-.02))):(Be.copy(gi).add(Ds.set(_e*.02,.2,-.04)),Be.y=Math.max(Be.y,1.14+oe),re.set(-_e*.5,1.72+oe,.34))}this.tail&&this.tail.rotation.set(-s.lean*.3+(e.air?.35:0),c(i*2.4+S)*.14+c(m)*.22*Y-s.yaw*.4,0),this.arm(0,ie,ve),this.arm(1,he,ve),r[5].rotation.set(e.ball&&!Me?-.5:-.12,0,-.1),r[8].rotation.set(e.ball&&Me?-.5:-.12,0,.1),e.follow&&e.sw>0&&((Me?r[8]:r[5]).rotation.x=1.05)}};var Gt=Math.PI,et=Math.sin,Ln=Math.cos,Ad=(n={})=>Pt(Ee("#ffffff",.6,{vertexColors:!0,...n}),{scale:70,bump:.35,tone:.1,key:"fo"+(n.metalness||0)+(n.roughness||0)}),ha=(n,e=.12)=>Sn(n,e,{clearcoat:1,clearcoatRoughness:.06}),Br=n=>Pt(new un({color:n,roughness:.85,sheen:.5,sheenRoughness:.6,side:fn}),{scale:50,bump:.5,tone:.1,weave:420,key:"cl"}),ze=(n,e,t,i=[0,0,0],s=[0,0,0],r=1)=>{let o=new Mt(e,t);return o.position.set(...i),o.rotation.set(...s),Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r),o.castShadow=o.receiveShadow=!0,n.add(o),o},Q0={};function rg(n,e=.5,t="#f3f0e8"){let i=n+e+t;return Q0[i]=Q0[i]||new un({roughness:.16,clearcoat:1,clearcoatRoughness:.04,map:Qt(1024,512,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);let a=r/4,h=o/2,l=92,c=s.createRadialGradient(a,h,Math.abs(l*e*.8),a,h,l);c.addColorStop(0,n),c.addColorStop(.75,n),c.addColorStop(1,"#0c0a0a"),s.fillStyle=c,s.beginPath(),s.arc(a,h,l,0,7),s.fill(),s.strokeStyle="rgba(255,255,255,.13)",s.lineWidth=2;for(let u=0;u<70;u++){let f=u*Gt/35;s.beginPath(),s.moveTo(a+Ln(f)*l*e,h+et(f)*l*e),s.lineTo(a+Ln(f)*l*.9,h+et(f)*l*.9),s.stroke()}s.fillStyle="#070707",s.beginPath(),e<0?s.ellipse(a,h,l*.2,l*.86,0,0,7):s.arc(a,h,l*e,0,7),s.fill()})})}var ss=new Wt(1,40,28);function Hi(n,e,t,i,s,r,o,a={}){for(let h of[-1,1]){let l=new ft;if(l.position.set(h*e,t,i),l.rotation.set(a.up||0,h*(a.out??.16),0),n.add(l),ze(l,ss,rg(r,a.pup,a.white),[0,0,0],[0,0,0],[s*(a.w||1),s*(a.h||1),s*.8]),o){let c=new Wt(1.07,36,16,0,Gt*2,0,Gt*(a.open??.36));ze(l,c,Br(o),[0,0,0],[(a.droop??.5)-.42,0,-h*(a.tilt||0)],[s*(a.w||1),s*(a.h||1),s*.86])}}}var eg=(n,e,t={})=>dn(n,{step:e,sym:1,min:[-.62,-.6,-.66],max:[.62,.86,.72],...t}),Vl=(n,e)=>new Ji(n,e,14,3),Gl=(n,e,t,i,s,r,o)=>{let a=[];for(let c=0;c<e.length-1;c++){let u=c/(e.length-1),f=(c+1)/(e.length-1);a.push(ct(e[c],e[c+1],t+(i-t)*u,t+(i-t)*f,c>=e.length-2&&o?o:s,{k:.06}))}let h=dn(a,{step:.026,min:[-.7,-.6,-1.1],max:[.7,.9,.1]});ze(n,h,Ti("#ffffff",r,!1));let l=ze(n,rr(h,12),Ti("#ffffff",r,!0));l.castShadow=!1},xi="#0b0808",du=(n,e,t)=>{let i=et(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)},Pd=n=>{let e=new Xe(n);return[e.r,e.g,e.b]},Kb=Pd("#e2c48c"),jb=Pd("#7c431a"),Qb=Pd("#8f5423"),eM=(n,e,t)=>{let s=n*6.4,r=e*6.4*.85,o=t*6.4,a=Math.floor(s),h=Math.floor(r),l=Math.floor(o),c=9,u=9,f=0;for(let m=-1;m<2;m++)for(let S=-1;S<2;S++)for(let g=-1;g<2;g++){let p=a+m,v=h+S,b=l+g,_=Math.hypot(p+.15+.7*du(p,v,b)-s,v+.15+.7*du(v,b,p+9)-r,b+.15+.7*du(b,p,v+5)-o);_<c?(u=c,c=_,f=du(p,v,b)):_<u&&(u=_)}let d=Math.max(0,Math.min(1,(u-c-.12)/.07));return Kb.map((m,S)=>m+((f>.5?jb:Qb)[S]-m)*d)},Rd=()=>Rd.m=Rd.m||Pt(new un({color:"#ffffff",roughness:.92,sheen:.4,sheenRoughness:.6}),{scale:130,bump:.8,tone:.16,key:"coat",plaid:"{vec3 X=vRest*vec3(6.4,5.4,6.4),c0=floor(X);float f1=9.,f2=9.,id=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int l=-1;l<2;l++){vec3 q=c0+vec3(i,j,l),r=h3(q+31.);float d=length(q+.15+.7*r-X);if(d<f1){f2=f1;f1=d;id=r.x;}else if(d<f2)f2=d;}vec3 c=mix(vec3(.75,.55,.26),id>.5?vec3(.2,.057,.011):vec3(.27,.089,.017),smoothstep(.12,.19,f2-f1));diffuseColor.rgb=c*(.86+g0*.28);}"}),og=n=>`{vec3 w=vRest;float cx=abs(w.x)>.27?.0:atan(w.x,w.z+.02)*.3;vec2 q=vec2(abs(w.x)>.27?w.z+abs(w.x)*.55:cx,w.y*.82)*${n.toFixed(1)};q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float d=length(vec2(f.x,f.y*.85-.1));float ed=smoothstep(.3,.52,d);diffuseColor.rgb*=mix(1.16-.35*f.y,.34,ed);}`,ag=(n={},e=26,t="")=>Pt(new un({color:"#ffffff",vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,...n}),{scale:60,bump:.3,tone:.12,plaid:og(e),key:"snk"+t}),tg={},ng=(n="#157a63",e=".62,.36,.045")=>tg[n]=tg[n]||Pt(new un({color:n,roughness:.45,clearcoat:.3,clearcoatRoughness:.4}),{scale:60,bump:.3,tone:.12,plaid:`{float y=vRest.y*5.2+abs(vRest.z)*3.;float m=smoothstep(.09,.13,abs(fract(y)-.5));diffuseColor.rgb=mix(vec3(${e}),diffuseColor.rgb,m);}`+og(24),key:"snksl"+n}),tM=(()=>{let n=new Bt(1,1,6,14),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t)*2,s=e.getY(t)+.5,r=Math.pow(Math.sin(Math.min(1,s*1.02+.04)*Gt),.55)*(1-s*.25)*.5;e.setXYZ(t,i*r*.34,s,-s*s*.22+Math.abs(i)*r*.07)}return n.computeVertexNormals(),n})(),ig={},pu=(n,e,t,i,s,r=1)=>{let o=ig[e]=ig[e]||Pt(new un({color:e,roughness:.5,sheen:.8,sheenRoughness:.35,sheenColor:new Xe("#ffb45a"),side:fn}),{scale:24,bump:1,tone:.3,key:"fe"});return ze(n,tM,o,t,i,[s*r,s,s])},ks=(n,e,t,i,s,r,o=.5)=>{let a=ks.m=ks.m||Ee("#d3a94e",.75),h=new Cn(ks.g=ks.g||new wt(.0035,.0055,1,5).translate(0,-.5,0),a,i),l=new Jt,c=new Xe;for(let u=0;u<i;u++){let f=u*2.4,d=r*(.75+.3*et(u*7.3)),m=o*(.5+.7*Math.abs(et(u*3.7)));l.position.set(Ln(f)*d,et(u*5.1)*.02,et(f)*d),l.rotation.set(-et(f)*-m*-1,0,Ln(f)*m),l.scale.set(1,s*(.6+.6*Math.abs(et(u*1.9))),1),l.updateMatrix(),h.setMatrixAt(u,l.matrix),h.setColorAt(u,c.setRGB(.8+.35*Math.abs(et(u*2.3)),.8+.3*Math.abs(et(u*2.3)),.75))}return h.position.set(...e),h.rotation.set(...t),h.castShadow=!0,h.frustumCulled=!1,n.add(h),h},Cd=()=>Cd.m=Cd.m||Pt(new un({color:"#ffffff",roughness:.9}),{scale:60,bump:.5,tone:.14,weave:430,fold:.05,key:"plaid",plaid:"{vec3 q=vRest;float s=q.x+q.z*.6;float a=smoothstep(.0,.04,abs(fract(s*7.)-.5)-.18),b=smoothstep(.0,.04,abs(fract(q.y*7.)-.5)-.18);vec3 c=mix(vec3(.36,.045,.03),vec3(.05,.035,.03),a*.75);c=mix(c,c*.35,b*.8);c=mix(c,vec3(.55,.42,.2),.55*(step(.965,fract(s*7.+.5))+step(.965,fract(q.y*7.+.5))));diffuseColor.rgb=c*(.85+g0*.3);}"}),sg=n=>({head(e){Hi(e,.155,.165,.2,.062,n.eye,n.lid,{droop:.5,open:.34,tilt:.38,pup:-.3,out:.62});let t=ha("#f3ecd8",.2);for(let r of[-1,1])ze(e,Vl(.017,.12),t,[r*.072,-.015,.375],[Gt-.12,0,0]),ze(e,Vl(.011,.05),t,[r*.06,-.125,.36],[.1,0,0]);let i=Sn("#c2183c",.3,{clearcoat:.6}),s=(r,o,a)=>new xs(new Er(new k(...r),new k(...o),new k(...a)),16,.011,8);ze(e,s([0,-.07,.3],[0,-.07,.45],[0,-.12,.53]),i);for(let r of[-1,1])ze(e,s([0,-.12,.53],[r*.01,-.14,.57],[r*.045,-.13,.62]),i);return{snake:1,foam:[K(0,.15,.06,.215,.17,.25,n.a),K(0,.1,.28,.15,.085,.14,n.a,{k:.08}),K(.09,.235,.16,.07,.035,.1,n.brow,{k:.04}),K(0,-.105,.2,.135,.05,.19,n.belly,{k:.03}),K(0,-.08,-.09,.2,.36,.1,n.a,{k:.1}),K(.2,-.06,-.1,.235*n.hood,.3*n.hood,.05,n.a,{k:.1,rot:[0,-.28,-.1]}),ct([0,.05,-.06],[0,-.36,-.03],.145,.185,n.a,{k:.08}),K(0,-.028,.3,.115,.04,.17,"#3a0a12",{cut:1,k:.012}),K(.05,.135,.415,.012,.009,.02,xi,{cut:1,k:.005}),K(0,-.24,.11,.115,.3,.1,n.belly,{paint:1,soft:.03}),K(.25,-.03,-.02,.075,.1,.07,n.spot,{paint:1,soft:.025}),K(.25,-.03,-.02,.036,.05,.09,"#12211c",{paint:1,soft:.02})],fs:.0165,foamOpt:{min:[-.56,-.6,-.28],max:[.56,.4,.56],tint:(r,o,a,h,l,c)=>{if(n.isB(h,l,c)&&Math.abs(r)<.16){let u=et(o*62)>.72?.5:1;return[h*u,l*u,c*u]}return n.isA(h,l,c)&&a<-.02&&Math.abs(((o*6.2+Math.abs(r)*2.1)%1+1)%1-.5)<.09?n.line:[h,l,c]}}}},body(e){let t=[[0,.02,-.16],[.02,-.22,-.34],[-.1,-.6,-.5],[.06,-.98,-.72],[.3,-1.1,-1],[.16,-1.12,-1.36],[-.16,-1.12,-1.5],[-.34,-1.1,-1.8],[-.16,-1.04,-2.08]],i=new gs(t.map(h=>new k(...h))),s=i.getPoints(30),r=[];for(let h=0;h<30;h++){let l=h/30,c=u=>.12*(1-u)**.8+.026;r.push(ct(s[h].toArray(),s[h+1].toArray(),c(l),c(l+1/30),h%5===2?n.band:n.tail,{k:.03,sharp:70}))}let o=new ft;e[0].add(o),ze(o,dn(r,{step:.027,min:[-.6,-1.36,-2.3],max:[.6,.2,.02]}),ag({},26,"t"));let a=Ee("#cfa763",.6);for(let h=0;h<n.rat;h++)ze(o,ss,a,[-.14+h*.03,-1.02+h*.035,-2.12-h*.045],[0,0,0],[.042-h*.005,.034-h*.004,.03]);e.tail=o}}),lg={nugget:{skin:"#c98e6b",fur:"#f0bd2c",len:.05,tall:.96,wide:.98,num:"12",head(n){return Hi(n,.135,.085,.275,.086,"#3a2412","#e8b021",{droop:.2,open:.33}),{len:.06,fur:[K(0,.02,0,.335,.35,.325,"#f2c233"),K(.17,-.12,.16,.16,.14,.15,"#f5cb48",{k:.1}),K(0,.36,-.02,.06,.1,.12,"#f0bd2c",{k:.08,fur:1.8}),K(0,.2,.26,.18,.08,.09,"#eebb2c",{k:.08})],foam:[K(0,-.045,.4,.1,.052,.15,"#e0761a",{k:.03}),K(0,-.02,.36,.12,.05,.1,"#e0761a",{k:.04}),K(0,-.115,.37,.075,.028,.11,"#c9620f",{k:.008}),K(0,-.083,.4,.085,.012,.13,xi,{k:.004}),K(.03,-.24,.345,.036,.08,.026,"#b3201c",{k:.04}),K(0,.43,.13,.04,.085,.075,"#bb231e",{k:.05}),K(0,.47,.01,.04,.1,.08,"#bb231e",{k:.05}),K(0,.43,-.11,.04,.085,.075,"#bb231e",{k:.05})]}},body(n){Gl(n[0],[[0,.02,-.15],[0,.14,-.3],[0,.3,-.36]],.11,.05,"#f0bd2c",.07)}},slick:{skin:"#8a5a3c",fur:"#232a38",len:.03,num:"20",head(n){Hi(n,.13,.07,.285,.076,"#2a1a10","#1c2230",{droop:.35,open:.34});let e=ze(n,new bn(.375,.022,12,40,Gt),Sn("#c9ccd2",.25,{metalness:.9}),[0,.02,0]);for(let t of[-1,1]){let i=dn([K(0,0,0,.06,.115,.115,"#c8304a")],{step:.02,min:[-.1,-.16,-.16],max:[.1,.16,.16]});ze(n,i,Ti("#ffffff",.04,!1),[t*.365,0,0]),ze(n,rr(i,10),Ti("#ffffff",.04,!0),[t*.365,0,0]).castShadow=!1}return{len:.026,fur:[K(0,.03,0,.335,.355,.325,"#222938"),K(.12,-.14,.14,.2,.16,.19,"#222938",{k:.1}),K(.125,.02,.31,.14,.19,.2,"#efece4",{paint:1,soft:.03}),K(0,-.17,.26,.2,.15,.22,"#efece4",{paint:1,soft:.03})],foam:[K(0,-.055,.4,.07,.045,.16,"#e88a1c",{k:.03}),K(0,-.1,.37,.055,.02,.12,"#c96f10",{k:.008})]}},body(n){let e=dn([ct([.17,.5,-.02],[.1,.5,.15],.06,.06,"#1f8f9c"),ct([.1,.5,.15],[0,.49,.18],.06,.06,"#1f8f9c"),ct([.17,.5,-.02],[.09,.53,-.15],.06,.06,"#1f8f9c"),ct([.09,.53,-.15],[0,.54,-.16],.06,.06,"#1f8f9c")],{step:.022,sym:1,min:[-.32,.34,-.3],max:[.32,.66,.32],warp:(t,i,s)=>et(Math.atan2(s,t)*26+i*30)*.005});ze(n[1],e,Br("#1d8793"))}},bonk:{skin:"#e0aa88",fur:"#e9e0cf",len:.085,tall:1,wide:1.06,num:"55",head(n){Hi(n,.125,.085,.265,.062,"#a8701c","#3a2c22",{droop:.55,open:.36,tilt:.35,pup:.45});let e=[];for(let t=0;t<26;t++){let i=.5+t*.235,s=.215*(1-t*.02),r=.5+(t+1)*.235,o=.215*(1-(t+1)*.02),a=.088*(1-t*.03);e.push(ct([.27+t*.0085,.1+et(i)*s,-.06-Ln(i)*s],[.27+(t+1)*.0085,.1+et(r)*o,-.06-Ln(r)*o],a*(t%2?1:.9),a*(t%2?.9:1),t%2?"#b99a6c":"#8f7148",{k:.012}))}return{len:.1,fur:[K(0,.02,.03,.235,.29,.26,"#4a372a",{fur:.18}),K(0,-.15,.25,.135,.125,.155,"#5d4636",{k:.08,fur:.15}),K(0,.27,-.02,.24,.13,.24,"#ece3d2",{k:.05,fur:1.2}),K(.12,.22,.13,.11,.08,.09,"#ece3d2",{k:.05,fur:1.2}),K(0,.02,-.16,.28,.31,.2,"#ece3d2",{k:.05}),K(0,-.27,-.05,.22,.13,.22,"#ece3d2",{k:.06}),K(.36,-.06,.08,.11,.045,.065,"#4a372a",{k:.04,rot:[0,-.3,-.4],fur:.2}),K(.045,-.135,.41,.022,.014,.03,xi,{cut:1}),K(0,-.215,.37,.085,.012,.07,xi,{cut:1})],foam:e,fs:.016}},body(n){Gl(n[0],[[0,.04,-.16],[0,0,-.3]],.09,.07,"#e9e0cf",.08)}},ribbit:{skin:"#f0c6a8",fur:"#4d8f35",len:.012,tall:.98,wide:.96,num:"9",head(n){return Hi(n,.185,.275,.12,.112,"#c8961a","#427d2c",{droop:.15,open:.32,pup:.42,out:.25}),{len:.01,step:.017,fur:[K(0,-.02,0,.375,.275,.33,"#4d8f35"),K(.19,.24,.07,.125,.12,.125,"#4d8f35",{k:.07}),K(0,-.16,.08,.33,.13,.28,"#c9cf8e",{k:.05}),K(.05,.06,.315,.03,.018,.03,"#3b7228",{k:.03}),K(0,-.105,.27,.3,.03,.16,xi,{cut:1,k:.02}),K(.22,.1,-.2,.06,.045,.06,"#35691f",{k:.05}),K(.1,.2,-.22,.05,.04,.05,"#35691f",{k:.05}),K(.29,-.03,-.12,.05,.05,.06,"#35691f",{k:.05})],foam:[K(0,-.12,.25,.13,.016,.14,"#b8434a")]}}},boulder:{skin:"#6d4630",fur:"#7d7c78",len:.02,tall:1.07,wide:1.16,num:"99",head(n){for(let t of[-1,1])ze(n,ss,Ee("#1a0d02",.4,{emissive:"#ff8a1e",emissiveIntensity:2.2}),[t*.125,.035,.275],[0,0,t*.15],[.055,.032,.03]);return{len:.05,foamOpt:{warp:(t,i,s)=>{let r=et(t*9.1+i*4)+et(i*11+s*7)+et(s*8.3-t*6);return Math.round(r*1.6)/1.6*.012+et(t*31)*et(i*37)*et(s*29)*.004}},foam:[Jn(0,.04,-.01,.31,.27,.27,.06,"#8b8a84",{k:.04}),Jn(0,.15,.2,.27,.06,.12,.03,"#75746e",{k:.02}),Jn(0,-.2,.11,.24,.1,.2,.05,"#7f7e78",{k:.02}),Jn(.27,-.02,0,.09,.13,.14,.04,"#6f6e69",{k:.02,rot:[0,.2,.1]}),Jn(0,-.01,.28,.05,.07,.06,.02,"#918f88",{k:.02}),Jn(0,-.12,.31,.16,.012,.06,.005,"#1b1917",{cut:1,k:.008}),Jn(.13,.04,.3,.075,.045,.06,.02,"#15120f",{cut:1,k:.01}),Jn(.12,.3,-.08,.13,.07,.13,.04,"#85847d",{k:.02,rot:[.1,.3,-.2]})],fur:[K(.13,.36,-.08,.15,.035,.14,"#55762f"),K(-0,.32,-.1,.22,.03,.17,"#4b6b2a",{k:.05}),K(.35,.1,-.02,.06,.03,.1,"#5d7f35",{k:.02})]}},body(n){let e=Ad();for(let t of[1,-1]){let i=dn([Jn(0,0,0,.17,.12,.17,.04,"#82817b"),Jn(.05,.07,.03,.1,.08,.1,.03,"#6f6e69",{k:.02})],{step:.024,min:[-.26,-.2,-.24],max:[.26,.24,.24],warp:(s,r,o)=>et(s*21+r*13)*et(o*19+r*9)*.014});ze(n[t>0?3:6],i,e,[t*.05,.03,0],[0,0,-t*.3],[t,1,1])}}},inky:{skin:"#d9a07c",fur:"#a83245",len:.012,num:"8",head(n){Hi(n,.15,0,.275,.092,"#d08a1c","#93293a",{droop:.3,open:.36,pup:.4});let e=[K(0,.13,-.05,.335,.375,.33,"#ab3347"),K(0,-.1,.02,.28,.2,.26,"#ab3347",{k:.1}),K(.09,.36,.16,.05,.04,.05,"#8a2436",{k:.05}),K(.2,.3,-.12,.05,.05,.05,"#8a2436",{k:.05}),K(.24,.2,.15,.035,.04,.04,"#8a2436",{k:.05}),K(0,.28,.24,.03,.03,.03,"#8a2436",{k:.04}),ct([0,-.2,.27],[0,-.2,.37],.05,.035,"#93293a",{k:.04}),K(0,-.2,.41,.022,.022,.05,xi,{cut:1})];return[[.1,.2],[.26,.05],[.24,-.16],[.08,-.25]].forEach(([t,i],s)=>{let r=[t*.75,-.2,i*.75+.02],o=.075;for(let a=0;a<6;a++){let h=(a+1)/6,l=[t*(1+h*.75)+et(h*5+s)*.03,-.22-h*.36+Math.max(0,h-.65)*.5,i*(1+h*.8)+Ln(h*5+s)*.03];e.push(ct(r,l,o,o-.0095,"#a83245",{k:.03})),r=l,o-=.0095}}),{len:.01,step:.0185,fur:e,o:{min:[-.66,-.66,-.62]}}}},prickle:{skin:"#a8704a",fur:"#3f7a4c",len:.014,wide:1.02,num:"33",head(n){Hi(n,.12,.05,.3,.07,"#4a2a14","#356a41",{droop:.4,open:.36});let e=Ee("#efe6c8",.5),t=new Ji(.006,.09,6),i=new Cn(t,e,150),s=new Jt,r=0;for(let h=0;h<10;h++)for(let l=0;l<15;l++){let c=h*Gt/5+Gt/10*0,u=-.2+l*.045,f=.315*Math.sqrt(Math.max(.05,1-Math.max(0,(u-.16)/.34)**2)),d=Math.abs(et(c/1))<.45&&Ln(c)>0&&u<.2;s.position.set(et(c)*f*1.05,u+.02,Ln(c)*f*1.05),s.lookAt(et(c+(l%3-1)*.5)*3,u+.6,Ln(c+(l%3-1)*.5)*3),s.rotateX(Gt/2),s.scale.setScalar(d?.001:1),s.updateMatrix(),i.setMatrixAt(r++,s.matrix)}i.castShadow=!0,n.add(i);let o=Ee("#d2487a",.6,{side:2}),a=new Wt(1,14,10);for(let h=0;h<2;h++)for(let l=0;l<9;l++){let c=l*Gt*2/9+h*.3;ze(n,a,o,[et(c)*(.07-h*.025),.5+h*.025,Ln(c)*(.07-h*.025)],[Ln(c)*(1-h*.35),0,-et(c)*(1-h*.35)],[.032,.085,.012])}return ze(n,ss,Ee("#e0b030",.8),[0,.53,0],[0,0,0],.032),{len:.01,fur:[ct([0,-.2,0],[0,.16,0],.3,.315,"#437f50"),K(.07,-.14,.3,.075,.025,.04,"#2b5636",{k:.03})],o:{warp:(h,l,c)=>-Ln(Math.atan2(h,c)*10)*.016*Math.min(1,Math.hypot(h,c)*5)}}}},gizmo:{skin:"#8d5b3e",fur:"#9aa0a6",len:0,tall:1.02,wide:1.04,num:"01",head(n){let e=Ee("#b9bec4",.32,{metalness:.85});ze(n,new Bt(.46,.24),new un({color:"#05080c",roughness:.08,clearcoat:1}),[0,.05,.307]);for(let t of[-1,1])ze(n,new wr(.052,28),new Hn({color:new Xe("#7fe9ff").multiplyScalar(1.6)}),[t*.11,.06,.312]),ze(n,new wr(.02,20),new Hn({color:"#05080c"}),[t*.11,.06,.318]),ze(n,new wt(.1,.1,.07,28),e,[t*.34,.03,0],[0,0,Gt/2]),ze(n,new wt(.06,.06,.1,28),Ee("#c44a1e",.5),[t*.35,.03,0],[0,0,Gt/2]),ze(n,new wt(.009,.013,.3,12),e,[t*.2,.44,-.05],[0,0,-t*.2]),ze(n,ss,ha("#c81e1e"),[t*.231,.595,-.05],[0,0,0],.028);for(let t=0;t<7;t++)ze(n,new ot(.028,.07,.012),Ee("#15181b",.5),[(t-3)*.045,-.18,.287]);for(let t of[-.27,.27])for(let i of[-.22,.29])ze(n,new wt(.013,.013,.014,10),e,[t,i,.287],[Gt/2,0,0]);return{foam:[Jn(0,.04,0,.32,.3,.28,.05,"#c3c8cd"),Jn(0,.05,.27,.26,.15,.035,.03,"#4a5058",{k:.01}),Jn(0,-.18,.25,.19,.06,.035,.02,"#8a9097",{k:.01}),Jn(0,.33,0,.2,.03,.18,.02,"#8a9097",{k:.01}),Jn(0,-.3,0,.18,.07,.18,.03,"#4a5058",{k:.01})],fm:{metalness:.55,roughness:.38}}},body(n){let e=Ee("#aab0b6",.35,{metalness:.8});for(let t of[1,-1])ze(n[t>0?3:6],new Wt(.15,28,18,0,Gt*2,0,Gt*.6),e,[t*.02,.02,0],[0,0,-t*.5]),ze(n[t>0?4:7],new wt(.112,.092,.22,28,1),e,[t*.07,-.17,0],[0,0,t*.38]),ze(n[t>0?4:7],new bn(.1,.016,10,28),Ee("#c44a1e",.5),[t*.105,-.27,0],[Gt/2,t*.38,0])}},brrutus:{skin:"#f1cdb4",fur:"#dfe7ec",len:.12,tall:1.07,wide:1.12,num:"0",head(n){Hi(n,.11,.075,.285,.056,"#4a90b8","#5f8ba3",{droop:.55,open:.36,tilt:.3,pup:.4});let e=ha("#f2ecdc",.3);for(let t of[-1,1])ze(n,Vl(.022,.085),e,[t*.085,-.135,.335],[.1,0,0]);return{len:.15,fur:[K(0,.04,-.02,.33,.35,.31,"#e2eaee"),K(0,-.02,.2,.21,.21,.14,"#7fa6ba",{k:.06,fur:.06}),K(0,-.11,.27,.15,.09,.09,"#86adc0",{k:.06,fur:.06}),K(0,.15,.27,.18,.045,.07,"#e2eaee",{k:.04,fur:.5}),K(0,-.3,.12,.2,.12,.17,"#e2eaee",{k:.05,fur:1.3}),K(0,.3,0,.2,.14,.2,"#e2eaee",{k:.1,fur:1.3}),K(0,0,.35,.05,.035,.035,"#4d7386",{k:.04,fur:0}),K(0,-.14,.35,.115,.032,.08,xi,{cut:1})],foam:[ct([.24,.28,0],[.36,.42,-.02],.06,.045,"#4b4f55"),ct([.36,.42,-.02],[.38,.58,.03],.045,.012,"#33373c",{k:.02})]}}},boo:{skin:"#b87f5c",fur:"#e8e6e0",len:0,tall:1,num:"13",head(n){let e=new Mn({color:"#060607",roughness:.95});for(let i of[-1,1])ze(n,ss,e,[i*.12,.06,.29],[-.1,i*.35,i*.08],[.062,.1,.03]);ze(n,ss,e,[0,-.14,.325],[.1,0,0],[.055,.07,.03]);let t=Pt(Ee("#1a1a1f",.55),{scale:60,bump:.4,tone:.15,key:"hat"});return ze(n,new wt(.33,.33,.018,48),t,[.02,.35,-.02],[-.06,0,-.1]),ze(n,new wt(.215,.195,.3,48),t,[.037,.505,-.03],[-.06,0,-.1]),ze(n,new wt(.2,.199,.06,48),Br("#6c1f86"),[.026,.39,-.022],[-.06,0,-.1]),{cloth:"#ebe9e3",foam:[K(0,.05,0,.31,.34,.31,"#fff"),ct([0,-.05,0],[0,-.45,0],.31,.44,"#fff",{k:.12})],o:{min:[-.68,-.66,-.66],clip:(i,s,r)=>-.46-et(Math.atan2(r,i)*6)*.035-s,warp:(i,s,r)=>{let o=Math.atan2(r,i),a=Math.max(0,.08-s);return et(o*9+et(o*2)*1.5)*.045*Math.min(1,a*2.1)+et(o*17+1)*.012*Math.min(1,a*2)}}}}},tank:{skin:"#e3b08d",fur:"#5f8a4a",len:0,tall:1,wide:1.12,num:"50",head(n){Hi(n,.135,.085,.235,.075,"#5a3a16","#547c41",{droop:.5,open:.36,tilt:.25}),ze(n,new bn(.287,.034,14,64),Br("#a8271f"),[0,.205,-.005],[Gt/2-.06,0,0],[1,1,1.25]);for(let e of[-1,1])ze(n,new Zi(.026,.17,6,12),Br("#a8271f"),[e*.05,.12,-.35],[.5,0,e*.4],[1,1,.35]);return{foam:[K(0,.04,0,.295,.31,.29,"#5f8a4a"),K(0,-.09,.15,.215,.135,.2,"#6b9653",{k:.1}),K(0,-.02,.31,.085,.05,.06,"#6b9653",{k:.08}),K(0,-.175,.13,.18,.07,.17,"#a3b274",{k:.06}),K(0,-.31,0,.17,.14,.15,"#8aa565",{k:.06}),K(0,-.125,.3,.17,.011,.13,xi,{cut:1}),K(.03,-.005,.37,.012,.009,.02,xi,{cut:1,k:.005}),...[[.17,.18,-.2],[.24,.02,-.12],[.1,.28,-.16],[.2,-.1,-.16]].map(e=>K(...e,.05,.05,.05,"#476d36",{k:.04}))],o:{warp:(e,t,i)=>et(e*40)*et(t*38)*et(i*42)*.0035}}},body(n){ze(n[1],Id(),Ad({roughness:.4}),[0,.06,-.2],[0,0,0],1)}},slink:{skin:"#8d5b3e",fur:"#157a63",len:0,tall:1.02,wide:.97,num:"21",sleeve:()=>ng(),...sg({eye:"#f2b71d",lid:"#0d4a3d",a:"#17886d",brow:"#0f6350",belly:"#e3cf8a",spot:"#e9b63a",band:"#d79a26",tail:"#157a63",line:[.55,.32,.04],hood:1,rat:5,isB:(n,e,t)=>n>.55&&t<.5,isA:n=>n<.1})},slack:{skin:"#5f3a26",fur:"#4a2596",len:0,tall:1.09,wide:1.02,num:"13",sleeve:()=>ng("#4a2596",".02,.2,.85"),...sg({eye:"#58c4ff",lid:"#2c1466",a:"#5429a6",brow:"#341672",belly:"#9cc6f2",spot:"#2b8cf5",band:"#1d74e8",tail:"#4a2596",line:[.015,.2,.85],hood:1.12,rat:7,isB:(n,e)=>e>.42,isA:(n,e)=>e<.06})},ember:{skin:"#7a4c32",fur:"#8f231b",len:.014,tall:1.03,num:"77",head(n){Hi(n,.135,.12,.19,.07,"#e0a011","#7d1d16",{droop:.6,open:.38,tilt:.42,pup:.35});let e=ha("#efe6d2",.3);for(let t of[-1,1])for(let i=0;i<5;i++)ze(n,Vl(.013,.05),e,[t*(.06+i*.018),-.115-i*.004,.43-i*.06],[Gt,0,0]);return{len:.01,step:.0175,fur:[K(0,.06,-.02,.27,.28,.28,"#96261d"),K(0,-.04,.24,.165,.105,.22,"#96261d",{k:.08}),K(0,-.17,.18,.14,.055,.22,"#7f1f17",{k:.03}),K(.065,.03,.42,.035,.028,.04,"#a93226",{k:.04}),K(.13,.2,.19,.09,.04,.08,"#7d1d16",{k:.05,rot:[0,0,.35]}),K(.25,-.02,.02,.06,.12,.09,"#7d1d16",{k:.06}),K(.067,.036,.455,.014,.011,.02,xi,{cut:1,k:.01}),K(0,-.12,.3,.12,.018,.2,"#2a0806",{cut:1}),K(0,-.26,0,.17,.16,.16,"#c08a3e",{k:.08})],o:{warp:(t,i,s)=>-Math.max(0,et(t*62+Math.floor(i*18)%2*3.1)*et(i*58))*.006},foam:[ct([.13,.26,-.06],[.22,.42,-.2],.052,.036,"#4a3424"),ct([.22,.42,-.2],[.24,.55,-.4],.036,.008,"#231811",{k:.02}),...[0,1,2,3].map(t=>ct([0,.3-t*.075,-.16-t*.045],[0,.42-t*.1,-.27-t*.045],.042,.006,"#c08a3e",{k:.02}))]}},body(n){let e=Pt(Ee("#7d1d16",.6,{side:2}),{scale:40,bump:.6,tone:.2,key:"w"}),t=new qo;t.moveTo(0,0),t.quadraticCurveTo(.2,.42,.62,.52),t.quadraticCurveTo(.5,.36,.52,.2),t.quadraticCurveTo(.4,.22,.34,.04),t.quadraticCurveTo(.24,.1,.16,-.08),t.lineTo(0,-.12);let i=new rl(t,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});for(let s of[1,-1]){let r=new ft;r.position.set(s*.1,.26,-.21),r.rotation.y=s*.5,r.scale.x=s,n[1].add(r),ze(r,i,e),ze(r,new xs(new Er(new k(0,0,0),new k(.2,.42,0),new k(.62,.52,0)),20,.018,8),Ee("#5c150f",.6)),(n.wings=n.wings||[]).push(r)}Gl(n[0],[[0,0,-.14],[0,-.12,-.34],[0,-.2,-.56],[0,-.14,-.78],[0,.02,-.9]],.1,.025,"#8f231b",.012,"#c08a3e")}},orbit:{skin:"#c58a66",fur:"#e6e7e8",len:0,tall:1.01,num:"42",head(n){for(let[s,r,o,a]of[[-.15,.07,.225,.07],[.15,.07,.225,.07],[0,.15,.262,.074]]){let h=new ft;h.position.set(s,r,o),h.rotation.y=s*1.2,n.add(h),ze(h,ss,rg("#1c120a",.75),[0,0,0],[0,0,0],[a,a*1.05,a*.8])}let e=new un({color:"#ffffff",roughness:.03,transparent:!0,opacity:.16,envMapIntensity:2.2,depthWrite:!1,clearcoat:1,side:Ts}),t=ze(n,new Wt(.43,48,32,0,Gt*2,0,Gt*.76),e,[0,.07,0]);t.castShadow=!1,t.renderOrder=5;let i=Ee("#c9ccd0",.3,{metalness:.85});return ze(n,new bn(.295,.035,14,48),i,[0,-.245,0],[Gt/2,0,0]),ze(n,new bn(.305,.018,12,48),Ee("#d06a1a",.5),[0,-.295,0],[Gt/2,0,0]),{foam:[K(0,.07,0,.27,.265,.25,"#8fae4a"),K(0,-.1,.04,.19,.14,.19,"#9ab955",{k:.1}),K(0,-.1,.235,.08,.01,.04,xi,{cut:1}),ct([.11,.28,-.02],[.15,.38,-.03],.017,.014,"#8fae4a",{k:.04}),K(.155,.395,-.03,.032,.032,.032,"#c4568a",{k:.01}),K(.1,.2,-.14,.04,.04,.04,"#728f36",{k:.04}),K(.2,.1,-.1,.04,.05,.05,"#728f36",{k:.04})],fs:.0165}},body(n){for(let t of[1,-1])for(let[i,s,r]of[[t>0?3:6,-.16,.135],[t>0?4:7,-.06,.118],[t>0?4:7,-.27,.104]])ze(n[i],new bn(r,.014,10,32),Ee(s===-.06?"#8b9097":"#d06a1a",.5),[-s*t*.4,s,0],[Gt/2,t*.38,0]);let e=Ee("#d9dbdd",.45);ze(n[1],new ot(.4,.46,.16,4,4,4),e,[0,.2,-.31]);for(let t of[-1,1])ze(n[1],new wt(.075,.075,.46,24),Ee("#b9bdc2",.35,{metalness:.5}),[t*.12,.2,-.42])}},regal:{skin:"#5f3c28",fur:"#c58a3a",len:.04,tall:1.05,wide:1.05,num:"1",head(n){Hi(n,.12,.095,.275,.062,"#b8731a","#a8712c",{droop:.5,open:.36,tilt:.28,pup:.38}),ze(n,ss,Pt(Sn("#2a1612",.35,{clearcoat:.5}),{scale:120,bump:.5,key:"n"}),[0,-.005,.415],[.2,0,0],[.06,.04,.035]);let e=Sn("#d9a52c",.22,{metalness:1}),t=[],i=new wt(.205,.195,.11,60,1,!0);ze(n,i,Object.assign(e.clone(),{side:2}),[0,.43,0],[-.08,0,0]),ze(n,new bn(.198,.016,12,60),e,[0,.378,0],[Gt/2-.08,0,0]);for(let s=0;s<8;s++){let r=s*Gt/4;ze(n,Vl(.05,.12),e,[et(r)*.2,.535,Ln(r)*.2-.01],[-.08,r,0],[1,1,.28]),ze(n,ss,e,[et(r)*.2,.605,Ln(r)*.2-.014],[0,0,0],.017),ze(n,ss,ha(s%2?"#b01530":"#175fae",.05),[et(r+.39)*.207,.43,Ln(r+.39)*.207],[0,0,0],.022)}for(let s of[-1,1])for(let r=0;r<4;r++)ze(n,new wt(.0012,.002,.24,5),Ee("#f5f0e4",.4),[s*.17,-.06-r*.018,.39],[0,s*.35,Gt/2-s*(.12-r*.1)]);return{len:.14,fur:[K(0,.04,.04,.265,.28,.27,"#c98d3c",{fur:.28}),K(.06,-.08,.3,.085,.07,.1,"#e8d3a8",{k:.05,fur:.16}),K(0,0,.32,.06,.07,.11,"#c98d3c",{k:.05,fur:.14}),K(0,-.17,.26,.09,.05,.08,"#e8d3a8",{k:.04,fur:.35}),K(0,.03,-.12,.37,.39,.2,"#6e3716",{k:.04,fur:1.35}),K(0,-.26,.02,.28,.19,.22,"#7a3f19",{k:.05,fur:1.35}),K(0,.27,.03,.2,.1,.17,"#8a4a1e",{k:.06,fur:1}),K(.245,.28,.06,.075,.08,.045,"#b97e33",{k:.03,fur:.35}),K(0,-.125,.36,.075,.014,.06,xi,{cut:1,k:.01})]}},body(n){Gl(n[0],[[0,.02,-.15],[.05,-.12,-.32],[.1,-.26,-.46],[.12,-.2,-.64],[.1,-.02,-.72]],.045,.035,"#c58a3a",.02);let e=dn([K(.1,0,-.72,.06,.12,.06,"#6e3716")],{step:.022,min:[-.05,-.16,-.82],max:[.22,.16,-.6]}),t=ze(n[0],rr(e,12),Ti("#ffffff",.08,!0));t.castShadow=!1;let i=new Bt(1,1,36,40),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=.5-s.getY(r),h=.3+a*.2;s.setXYZ(r,o*2*h,.42-a*1.25,-.17-Math.sqrt(a)*.16+Math.abs(o)**2*.4*(1-a)+et(o*19)*.03*a)}i.computeVertexNormals(),n.cape=ze(n[1],i,Br("#7d0f22"))}},patch:{skin:"#d9a47f",fur:"#7a2f20",len:0,tall:1.04,num:"31",sleeve:Cd,head(n){let e=ha("#17120f",.25),t=Ee("#2a1c12",.9),i=Pt(Ee("#b98d45",.85,{side:2}),{scale:30,bump:1,tone:.35,weave:210,key:"sh"});for(let l of[-1,1]){ze(n,new wt(.062,.062,.018,32),e,[l*.125,.06,.292],[Gt/2-.05,0,-l*.38]),ze(n,new bn(.055,.009,10,32),e,[l*.129,.06,.304],[0,l*.38,0]);for(let c of[-1,1])ze(n,new wt(.004,.004,.05,6),Ee("#c9b27a",.9),[l*.13,.06,.31],[0,0,c*Gt/4])}for(let l=-5;l<=5;l++){let c=l*.033,u=-.135+c*c*1.5,f=.302-c*c*1.25;ze(n,new wt(.005,.005,.052,6),t,[c,u,f],[0,0,l*.06])}let s=new gs(Array.from({length:13},(l,c)=>{let u=(c-6)*.031;return new k(u,-.135+u*u*1.5,.303-u*u*1.25)}));ze(n,new xs(s,40,.0055,6),t);let r=[[.001,.3],[.06,.305],[.12,.285],[.165,.22],[.19,.12],[.21,.02],[.23,0],[.34,-.012],[.46,-.035],[.53,-.015]].map(l=>new be(...l)),o=new al(new eo(r).getPoints(44),72),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getZ(l),f=Math.hypot(c,u),d=Math.atan2(u,c);a.setY(l,a.getY(l)+(f>.22?(f-.22)*(et(d*2+.6)*.2+et(d*5)*.05):-Math.max(0,.1-Math.abs(c))*.5*(1-f*4)))}o.computeVertexNormals();let h=new ft;h.position.set(0,.235,-.02),h.rotation.set(-.1,0,.07),n.add(h),ze(h,o,i),ze(h,new wt(.203,.218,.055,60,1,!0),Br("#6b2417"),[0,.045,0]);for(let l of[-1,1])ks(n,[l*.22,.2,.02],[0,0,l*.75],34,.2,.05,.6);return ks(n,[0,.21,-.2],[.6,0,0],40,.22,.09,.5),ks(n,[0,-.27,0],[0,0,0],120,.2,.17,.95),{foam:[K(0,.03,0,.305,.325,.295,"#b08a58"),K(0,-.2,.02,.2,.12,.19,"#b08a58",{k:.12}),K(0,-.005,.295,.045,.04,.035,"#8d3a22",{k:.03}),ct([0,-.27,0],[0,-.3,0],.175,.185,"#8a6a40",{k:.03}),Jn(.17,-.1,.2,.06,.05,.1,.01,"#7a4a2a",{paint:1,soft:.006,rot:[0,.5,.2]})],fm:{},sack:1,foamOpt:{warp:(l,c,u)=>{let f=Math.atan2(u,l);return et(f*13+c*9)*.008*Math.max(0,-c*3+.1)+et(l*23+c*17)*et(u*21)*.0035}}}},body(n){for(let e of[1,-1])ks(n[e>0?4:7],[e*.115,-.285,0],[0,0,e*.38],60,.15,.07,.75),ze(n[e>0?4:7],new bn(.082,.011,8,28),Ee("#8a6a40",.95),[e*.115,-.285,0],[Gt/2,e*.38,0]);ks(n[1],[0,.5,-.02],[0,0,0],70,.14,.16,1.2),ks(n[0],[0,-.02,-.19],[-.7,0,0],50,.3,.06,.5)}},flurry:{skin:"#e6b797",fur:"#e9eef2",len:.018,tall:1,wide:1.1,num:"25",head(n){let e=Ee("#14161a",.5),t=new Ka(1,1);{let l=t.attributes.position;for(let c=0;c<l.count;c++){let u=1+.16*et(l.getX(c)*7+l.getY(c)*5)*et(l.getZ(c)*6);l.setXYZ(c,l.getX(c)*u,l.getY(c)*u,l.getZ(c)*u)}t.computeVertexNormals()}for(let l of[-1,1])ze(n,t,e,[l*.125,.085,.302],[l,l*2,1],[.047,.05,.035]);for(let l=-3;l<=3;l++){let c=l*.054;ze(n,t,e,[c,-.165+c*c*2.1,.336-c*c*1.1],[l,l*2,0],[.023,.022,.02])}let i=Pt(new un({color:"#ffffff",roughness:.95,vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn"}),s=dn([K(0,.13,-.03,.335,.31,.33,"#a3202b",{sharp:200})],{step:.0175,sym:1,min:[-.42,.02,-.46],max:[.42,.5,.42],clip:(l,c)=>.1-c,warp:(l,c,u)=>et(Math.atan2(u,l)*34)*.0045}),r=s.attributes.position,o=s.attributes.color,a=new Xe("#e9e3d8");for(let l=0;l<r.count;l++){let c=r.getY(l);(c>.25&&c<.285||c>.32&&c<.345)&&o.setXYZ(l,a.r,a.g,a.b)}ze(n,s,i),ze(n,new bn(.338,.042,16,72),Pt(Ee("#e9e3d8",.95),{scale:50,bump:.9,tone:.2,weave:190,key:"kn3"}),[0,.125,-.02],[Gt/2-.04,0,0],[1,.985,1.15]);let h=dn([K(0,.49,-.03,.07,.065,.07,"#eee9df")],{step:.02,min:[-.12,.38,-.15],max:[.12,.6,.1]});return ze(n,h,Ti("#ffffff",.06,!1)),ze(n,rr(h,12),Ti("#ffffff",.06,!0)).castShadow=!1,{foam:[K(0,0,0,.35,.345,.335,"#eef2f5"),K(.15,-.1,.2,.13,.11,.12,"#eef2f5",{k:.1}),ct([0,-.02,.3],[0,-.05,.64],.055,.009,"#d8701c",{k:.004,sharp:260})],snow:1,foamOpt:{max:[.62,.86,.8],warp:(l,c,u)=>et(l*37+et(c*29)*1.3)*et(c*41)*et(u*35)*.0055+(u>.36?et(u*95)*.0022:0)}}},body(n){let e="#a3202b",t="#e9e3d8",i=[];for(let r=0;r<16;r++){let o=r*Gt/8,a=(r+1)*Gt/8;i.push(ct([et(o)*.165,.52+Ln(o)*-.02,Ln(o)*.155],[et(a)*.165,.52+Ln(a)*-.02,Ln(a)*.155],.066,.066,r%4<2?e:t,{k:.01,sharp:240}))}for(let r=0;r<5;r++)i.push({t:2,x:.1+r*.006,y:.43-r*.085,z:.2+r*.012,rx:.062,ry:.045,rz:.024,r:.02,c:r%2?e:t,k:.008,sharp:240});let s=dn(i,{step:.0185,min:[-.28,-.04,-.28],max:[.28,.64,.36],warp:(r,o,a)=>et(Math.atan2(a,r)*30)*.004});ze(n[1],s,Pt(Ee("#ffffff",.95,{vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn2"}))}},stretch:{skin:"#70462f",fur:"#b98a4c",len:0,tall:1.15,wide:1.12,num:"00",sleeve:Rd,head(n){Hi(n,.118,.8,.135,.056,"#2a170c","#8f6230",{droop:.5,open:.36,out:.5,pup:.62});for(let e of[-1,1])for(let t=0;t<5;t++)ze(n,new wt(.0012,.003,.06,5),Ee("#120c08",.8),[e*(.15+t*.006),.842-t*.004,.185-t*.02],[.5,0,-e*(.7+t*.12)]);return ze(n,ss,Pt(Ee("#15100c",.9),{scale:260,bump:1.5,tone:1.4,key:"mesh"}),[0,.03,.135],[-.04,0,0],[.1,.062,.075]),{len:.03,step:.0215,o:{min:[-.42,-.56,-.4],max:[.42,1.2,.52],tint:(e,t,i,s,r,o)=>{if(o<.36)return[s,r,o];let a=(o-.36)/.64,h=eM(e,t,i),l=[.79,.62,.35];return h.map((c,u)=>c*a+l[u]*(1-a))}},fur:[ct([0,-.26,-.01],[0,.66,0],.205,.128,"#ffffff",{k:.06,fur:.25}),K(0,-.3,0,.26,.17,.215,"#ffffff",{k:.1,fur:.25}),K(0,.76,.05,.14,.135,.17,"#ffffff",{k:.06,fur:.2}),K(0,.685,.235,.09,.078,.14,"#e6cfa0",{k:.07,fur:.12}),K(0,.662,.34,.078,.06,.06,"#d9bd88",{k:.04,fur:.1}),K(.2,.82,-.02,.115,.042,.055,"#e2c48c",{k:.03,rot:[0,.25,.28],fur:.3}),K(0,.28,-.17,.028,.5,.045,"#5a2f14",{k:.03,fur:2.4}),K(0,.86,-.09,.03,.08,.05,"#5a2f14",{k:.04,fur:2}),K(.036,.69,.385,.012,.009,.02,xi,{cut:1}),K(0,.635,.33,.07,.008,.07,xi,{cut:1})],foam:[ct([.058,.86,.015],[.075,1,-.005],.028,.021,"#c9a566",{k:.02}),K(.077,1.02,-.008,.038,.034,.038,"#3a2112",{k:.02})],foamOpt:{min:[-.2,.8,-.12],max:[.2,1.12,.12]},fs:.0135}},body(n){Gl(n[0],[[0,.02,-.15],[.03,-.16,-.27],[.05,-.36,-.3]],.032,.022,"#b98a4c",.012);let e=dn([K(.05,-.44,-.3,.045,.11,.045,"#4a2611")],{step:.02,min:[-.06,-.6,-.4],max:[.16,-.28,-.2]});ze(n[0],rr(e,12),Ti("#ffffff",.1,!0)).castShadow=!1}},cinder:{skin:"#9c6242",fur:"#b5331a",len:.045,tall:1.05,num:"88",head(n){Hi(n,.135,.075,.318,.066,"#f0b31c","#8e1d12",{droop:.5,open:.36,tilt:.42,pup:.4,out:.3});let e=["#ffd25a","#f59a1f","#e2571a","#c22a17","#8e1420"];for(let t=0;t<5;t++)for(let i=-2-t%2;i<=2+t%2;i++)pu(n,e[t],[i*.04,.27-t*.02,.12-t*.085],[-.35-t*.28-Math.abs(i)*.05,i*.12,-i*(.2+t*.045)],.42+t*.06-Math.abs(i)*.05,.62);for(let t of[-1,1])for(let i=0;i<5;i++)pu(n,e[1+i%3],[t*(.28-i*.008),.1-i*.07,-.03-i*.012],[-.5,t*.5,-t*(1.15+i*.17)],.26-i*.02,.6);return{len:.055,fur:[K(0,.02,0,.305,.325,.3,"#c23a1a"),K(.12,-.02,.2,.13,.15,.1,"#e8861f",{k:.08,fur:.45}),K(0,-.2,.12,.2,.13,.18,"#f0ab34",{k:.1}),K(0,-.3,-.02,.22,.12,.2,"#b5331a",{k:.08,fur:1.3}),K(.14,.175,.27,.095,.032,.07,"#8e1d12",{k:.04,rot:[0,.3,.38],fur:.5})],foam:[K(0,-.01,.36,.085,.06,.14,"#e0a526",{k:.03}),ct([0,-.02,.42],[0,-.09,.52],.05,.012,"#d08c14",{k:.04}),K(0,-.1,.35,.06,.026,.1,"#b97a12",{k:.008}),K(.03,.02,.43,.01,.007,.014,xi,{cut:1,k:.004})]}},body(n){let e=["#8e1420","#b5261a","#e2571a","#f59a1f","#ffd25a"];n.wings=[];for(let t of[1,-1]){let i=new ft;i.position.set(t*.1,.3,-.2),i.rotation.y=t*.5,n[1].add(i);for(let s=0;s<3;s++)for(let r=0;r<9-s*2;r++){let o=r/(8-s*2);pu(i,e[Math.min(4,s+(r>5?1:0))],[t*(.06+o*.34),.02+o*.2-s*.02,.012*s+.02],[-.1,0,-t*(2.35-o*1.75)],(.92-s*.24)*(.62+.5*Math.sin(o*2.4)),.72)}n.wings.push(i)}for(let t=-3;t<=3;t++)pu(n[0],e[Math.abs(t)+1],[t*.025,0,-.16],[-2.35+Math.abs(t)*.08,0,t*.24],1-Math.abs(t)*.08,.5)}}},Ed;function Id(){if(Ed)return Ed;let n=[[0,.12,.1],[0,.36,.07],[0,-.12,.08],[.2,.25,.06],[.2,-0,.06]];return Ed=dn([K(0,.12,0,.34,.4,.19,"#5e4020"),...n.map(([e,t,i])=>K(e,t,-.13-.03*(1-e*3),.105,.115,.085,"#87602c",{k:.015})),ct([0,.49,0],[.24,.4,0],.045,.045,"#a88a48",{k:.02}),ct([.24,.4,0],[.33,.12,0],.045,.045,"#a88a48",{k:.02}),ct([.33,.12,0],[.24,-.17,0],.045,.045,"#a88a48",{k:.02}),ct([.24,-.17,0],[0,-.26,0],.045,.045,"#a88a48",{k:.02})],{step:.021,sym:1,min:[-.46,-.4,-.32],max:[.46,.62,.26],warp:(e,t,i)=>et(e*55)*et(t*50)*.003})}var Td={};function nM(n){if(Td[n])return Td[n];let e=lg[n],t=new ft,i=e.head(t),s={solid:t},r=i.o||{};return i.fur&&(s.fur=eg(i.fur,i.step||.0195,r),s.len=i.len),i.foam&&(s.foam=eg(i.foam,i.fs||.0175,i.fur?i.foamOpt||{}:{...r,...i.foamOpt})),s.fm=i.cloth?Br(i.cloth):i.sack?Pt(Ee("#ffffff",.95,{vertexColors:!0}),{scale:40,bump:1,tone:.3,weave:300,fold:.03,key:"sack"}):i.snake?ag():i.snow?Pt(new un({color:"#ffffff",roughness:.8,vertexColors:!0,sheen:.6,sheenRoughness:.4,sheenColor:new Xe("#cfe4ff")}),{scale:110,bump:1.1,tone:.1,key:"snow"}):Ad(i.fm||{}),Td[n]=s}function Wl(n,e={}){let t=lg[n],i=nM(n),s=e.shells||16,r=new ca({skin:t.skin,fur:t.fur,furLen:t.len,tall:t.tall,wide:t.wide,num:t.num,name:vn[n].name.replace("King ",""),team:e.team||0,shells:s,sleeve:t.sleeve&&t.sleeve(),seed:n.length*3+n.charCodeAt(1)}),o=r.head=new ft;if(o.position.set(0,.29,.015),o.scale.setScalar(1.03),r.b[2].add(o),o.add(i.solid.clone()),i.fur){ze(o,i.fur,Ti("#ffffff",i.len,!1));let a=ze(o,rr(i.fur,s+4),Ti("#ffffff",i.len,!0));a.castShadow=!1}return i.foam&&ze(o,i.foam,i.fm),t.body&&t.body(r.b),r.wings=r.b.wings,r.tail=r.b.tail,r.cape=r.b.cape,r.id=n,r}function zr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,h=new qt;h.morphTargetsRelative=a;let l=0;for(let c=0;c<n.length;++c){let u=n[c],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,m,c),l+=m}}if(t){let c=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+c);c+=n[f].attributes.position.count}h.setIndex(u)}for(let c in r){let u=cg(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[c].length;++S)d.push(o[c][S][f]);let m=cg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(m)}}}return h}function cg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let o=new e(r),a=new Kt(o,t,i),h=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let u=h/t;for(let f=0,d=c.count;f<d;f++)for(let m=0;m<t;m++){let S=c.getComponent(f,m);a.setComponent(f+u,m,S)}}else o.set(c.array,h);h+=c.count*t}return s!==void 0&&(a.gpuType=s),a}var hn=Math.PI,Fs=Math.sin,mu=Math.cos,on=new Jt,hg=new Xe,Ld=(n,e,t)=>n+(e-n)*t,yo=(n,e)=>new Hn({color:new Xe(n).multiplyScalar(e)}),Hr=(n,e,t,i,s,r,o,a,h=1,l=1)=>{let c=n.mesh(e,new Bt(t,i),s,[r,o,a],[-hn/2,0,0],1,!1),u=c.geometry.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,u.getX(f)*h,u.getY(f)*l);return c},Us=n=>(n.wrapS=n.wrapT=ds,n);function ug(n){let{mesh:e,tube:t,R:i,rr:s,pick:r,n1:o,n2:a,n3:h}=n,l=new ft,c=Us(n.canvasNoise(512,512,(y,A)=>{let I=.8+h(y/2,A/2)*.2+a(y/16,A/16)*.16;return[222*I,188*I,140*I]})),u=Us(Ur(512,512,(y,A)=>a(y/10,A/10)*1.4+a(y/21,A/21)*1.6+h(y/2,A/2)*.35,1.6));Hr(n,l,360,120,Pt(Ee("#ffffff",.97,{map:c,normalMap:u}),{scale:.35,bump:0,tone:.35,key:"sand"}),0,-.04,24,46,15);let f=Us(Ur(256,256,(y,A)=>a(y/16,A/8)*1.3+a(y/7,A/4)*.6,2.6)),d=Sn("#1c6f7d",.12,{normalMap:f,normalScale:new be(.55,.55),envMapIntensity:1.3});Hr(n,l,420,190,d,0,-.09,-130,60,34);let m=Qt(1024,128,(y,A,I)=>{for(let L=0;L<900;L++){let P=i()*A,z=I*(.45+.16*Fs(P/A*hn*8)+.08*Fs(P/A*hn*22)),G=z+i()**2*I*.4*(i()<.5?-1:1);y.fillStyle=`rgba(255,250,240,${s(.1,.55)})`,y.beginPath(),y.ellipse(P,G,s(3,16),s(1,3.4),0,0,7),y.fill()}});Us(m);let S=[0,1].map(y=>Hr(n,l,360,5,Ee("#ffffff",.8,{map:m,transparent:!0,depthWrite:!1}),y*7,-.02+y*.004,-35.4+y*1.3,9,1)),g=Hr(n,l,360,7,Sn("#a98a62",.28,{transparent:!0,opacity:.75,depthWrite:!1}),0,-.03,-33,1,1);g.renderOrder=-1;let p=Us(Qt(512,256,(y,A,I)=>{for(let L=0;L<8;L++){let P=s(.8,1.15);y.fillStyle=`rgb(${150*P|0},${116*P|0},${82*P|0})`,y.fillRect(L*64,0,61,I),y.strokeStyle="rgba(50,34,20,.25)";for(let z=0;z<6;z++)y.beginPath(),y.moveTo(L*64+s(4,56),0),y.lineTo(L*64+s(4,56),I),y.stroke()}}));Hr(n,l,140,3.4,Ee("#ffffff",.85,{map:p}),0,.02,-17.5,36,1);let v=Ee("#e8e2d2",.7);for(let y=-60;y<=60;y+=3)e(l,new ot(.11,1.15,.11),v,[y,.57,-19.3]);for(let y of[.55,1.12])e(l,new ot(122,.07,.09),v,[0,y,-19.3]);["#2b8488","#d9663f","#f0c25a","#2b8488","#d9663f","#f0c25a","#2b8488"].forEach((y,A)=>e(l,new ot(6.02,.62,.4),Pt(Ee(y,.85),{scale:14,bump:.6,tone:.35,key:"wall"}),[-18+A*6,.31,-11.6])),e(l,new ot(42.3,.08,.52),Ee("#e9e0cb",.8),[0,.66,-11.6]);let b=Qt(512,192,(y,A,I)=>{y.strokeStyle="#8c8a3e",y.lineWidth=7,y.beginPath(),y.moveTo(0,I/2),y.lineTo(A*.97,I/2),y.stroke();for(let L=0;L<64;L++){let P=18+L*7.5,z=(1-(L/64)**2.2)*I*.47+6;for(let G of[-1,1]){let V=s(.65,1.15);y.strokeStyle=`rgb(${92*V|0},${118*V|0},${44*V|0})`,y.lineWidth=s(3.4,5.4),y.beginPath(),y.moveTo(P,I/2),y.quadraticCurveTo(P+14,I/2+G*z*.55,P+30,I/2+G*z),y.stroke()}}}),_=Ee("#ffffff",.6,{map:b,alphaTest:.35,side:2,alphaToCoverage:!0}),w=Pt(Ee("#8d745a",.95),{scale:9,bump:1.6,tone:.5,key:"palm"}),E=y=>{let A=new Bt(1,1,10,2),I=A.attributes.position;for(let L=0;L<I.count;L++){let P=I.getX(L)+.5,z=I.getY(L);I.setXYZ(L,P*3.6,-P*P*y+P*.75,z*1.15+0),I.setY(L,I.getY(L)-Math.abs(z)*.42)}return A.computeVertexNormals(),A},M=[E(1.7),E(2.6),E(.9)],x=(y,A,I,L,P=!0)=>{let z=new ft;z.position.set(y,-.1,A),z.rotation.y=i()*7,l.add(z);let G=new gs([new k(0,0,0),new k(L*.25,I*.4,0),new k(L,I,0)]),V=new xs(G,26,.2,10),H=V.attributes.position;e(z,V,w);for(let F=0;F<19;F++)e(z,M[F%3],_,[L,I-.05,0],[0,F*2.4,(F%3-1)*.16]).scale.setScalar(s(.85,1.15));for(let F=0;F<4;F++)e(z,new Wt(.15,14,10),Ee("#6d4a26",.8),[L+mu(F*1.7)*.2,I-.2,Fs(F*1.7)*.2]);P||z.traverse(F=>{if(F.isMesh){let $=F.material===_;F.material=new Hn({colorWrite:!1,depthWrite:!1,side:2,...$?{map:b,alphaTest:.35}:{}})}})};[[-25,-14],[-17.5,-21.5],[-9,-22.5],[2.5,-21.8],[12,-22.6],[20,-21.3],[26,-13.5],[-34,-22],[33,-23],[46,-20],[-47,-21]].forEach(([y,A])=>x(y,A,s(6.4,9.2),s(.6,2.2))),x(-21,13,9,1.5,!1),x(-24.5,9,8,1,!1);{let y=new ft;y.position.set(17,0,-27),y.rotation.y=-.3,l.add(y);let A=Pt(Ee("#f0ead9",.8),{scale:12,bump:.8,tone:.2,key:"lt"}),I=Ee("#c8452f",.7);for(let P of[-1.2,1.2])for(let z of[-1,1])t(y,[P*1.25,0,z*1.25],[P,2.3,z],.09,A);e(y,new ot(3.6,.14,3.2),A,[0,2.35,0]),e(y,new ot(2.2,1.9,1.9),A,[0,3.35,-.3]),e(y,new Bt(1.4,.8),Sn("#2a3a44",.1),[0,3.6,.67]);let L=e(y,new wt(.15,2.25,.8,4),I,[0,4.7,-.2],[0,hn/4,0]);for(let P of[1.55])for(let z of[2.9,3.3])e(y,new ot(3.6,.06,.06),I,[0,z,P]);for(let P=0;P<6;P++)e(y,new ot(.8,.05,.16),A,[-1.1,.3+P*.36,2.9-P*.27])}let T=[["#d9663f","#f4ecd8"],["#2b8488","#f4ecd8"],["#f0c25a","#ffffff"]];[[-13,-26.5],[-6.5,-29],[4,-27.2],[25,-28],[-22,-29],[10,-30]].forEach(([y,A],I)=>{let L=T[I%3],P=new ft;P.position.set(y,0,A),P.rotation.z=.12,l.add(P),t(P,[0,0,0],[0,2.3,0],.035,n.steel);for(let z=0;z<8;z++)e(P,new Ji(1.45,.62,4,1,!0,z*hn/4,hn/4),Ee(L[z%2],.85,{side:2}),[0,2.2,0]);e(l,new ot(1,.03,2),Ee(L[0],.95),[y+1.3,0,A+.4],[0,.3,0])}),[[-20.6,-12.6,"#e9e3d3","#2b8488"],[-19.9,-12.7,"#f0c25a","#d9663f"],[20.2,-12.6,"#ffffff","#c8452f"]].forEach(([y,A,I,L])=>{let P=e(l,new Wt(1,24,18),Sn(I,.2,{clearcoat:1}),[y,1.25,A],[-.1,0,.05],[.3,1.45,.05]);e(l,new Wt(1,20,12),Sn(L,.2,{clearcoat:1}),[y,1.25,A+.012],[-.1,0,.05],[.07,1.38,.05])});for(let y of[-6.4,7])n.bench(l,y,-10.5,0);return{g:l,tick(y){f.offset.set(y*.006,y*.012),S.forEach((A,I)=>A.position.z=-35.4+I*1.3+Fs(y*.55+I*2)*.55)}}}function fg(n){let{mesh:e,tube:t,R:i,rr:s,pick:r,n2:o,n3:a}=n,h=new ft,l=Ee("#2b2e33",.7,{metalness:.3}),c=Pt(Ee("#8d9296",.55,{metalness:.5}),{scale:20,bump:.4,tone:.25,key:"ac"}),u=Us(n.canvasNoise(512,512,(p,v)=>{let b=.75+a(p/1.2,v/1.2)*.3+o(p/20,v/20)*.22;return[84*b,86*b,92*b]}));Hr(n,h,62,36,Ee("#ffffff",.95,{map:u,normalMap:n.detN}),0,-.04,1.5,12,7);let f=Us(Qt(512,256,(p,v,b)=>{p.fillStyle="#5a4a42",p.fillRect(0,0,v,b);for(let _=0;_<8;_++)for(let w=-1;w<8;w++){let E=s(.7,1.1);p.fillStyle=`rgb(${126*E|0},${72*E|0},${56*E|0})`,p.fillRect(w*64+_%2*32+2,_*32+2,60,28)}})),d=(p,v,b,_)=>{let w=e(h,new ot(p,1.35,.4),Ee("#ffffff",.92,{map:f}),[v,.63,b],[0,_,0]),E=w.geometry.attributes.uv;for(let M=0;M<E.count;M++)E.setX(M,E.getX(M)*p/3.2);e(h,new ot(p+.1,.12,.56),Ee("#85888c",.8),[v,1.36,b],[0,_,0])};d(62,0,-16.4,0),d(36,-31,1.5,hn/2),d(36,31,1.5,hn/2),n.fence(h,-21.2,-11.4,21.2,-11.4,5.2),n.fence(h,-21.2,-11.4,-21.2,9,5.2),n.fence(h,21.2,-11.4,21.2,9,5.2);let m=[0,1,2,3].map(p=>{let _=[],w=M=>Qt(320,832,(x,T,y)=>{x.fillStyle=M?"#000":["#22242b","#2a2523","#1d2229","#2b2a2e"][p],x.fillRect(0,0,T,y);for(let A=0;A<26;A++)for(let I=0;I<10;I++){let L=A*10+I;M||(_[L]=i()<.4?r(["#ffd9a0","#ffc67a","#fff0d2","#cfe0ff"]):0),x.fillStyle=M?_[L]||"#000":_[L]||"#11141a",x.fillRect(I*32+7,A*32+6,18,20)}}),E=w(0);return Ee("#ffffff",.6,{map:E,emissiveMap:w(1),emissive:"#ffffff",emissiveIntensity:1.15})});for(let p=0;p<58;p++){let v=s(9,17),b=s(38,96),_=-hn*.98+p/58*hn*.96,w=s(44,120),E=mu(_)*w*1.25,M=Fs(_)*w-6,x=m[p%4],T=new ot(v,b,v*.8),y=T.attributes.uv;for(let A=0;A<y.count;A++)y.setXY(A,y.getX(A)*Math.round(v/10*1.4)/1.4,y.getY(A)*b/70);e(h,T,x,[E,b/2-46,M],[0,s(-.4,.4),0],1,!1),b>78&&e(h,new Wt(.4,10,8),yo("#ff2a1a",3),[E,b-45.4,M],[0,0,0],1,!1)}Hr(n,h,500,400,yo("#1a130d",1),0,-46,-90);{let p=new ft;p.position.set(-24.5,0,-13.2),h.add(p);let v=Pt(Ee("#6d4c33",.9),{scale:10,bump:1,tone:.5,key:"wt"});for(let b of[-1,1])for(let _ of[-1,1])t(p,[b,0,_],[b*.85,3.2,_*.85],.09,l);e(p,new wt(1.55,1.6,2.9,28),v,[0,4.65,0]);for(let b of[3.5,4.6,5.7])e(p,new bn(1.6,.03,8,40),l,[0,b,0],[hn/2,0,0]);e(p,new Ji(1.75,1.1,28),l,[0,6.6,0])}[[24.5,-13.6,2.6,1.6,2],[27.5,-8,2,1.3,2.6],[-27,-4,2.2,1.4,3],[25.5,3,2.4,1.2,1.8]].forEach(([p,v,b,_,w])=>{e(h,new ot(b,_,w),c,[p,_/2,v]),e(h,new wt(b*.34,b*.34,.12,28),l,[p,_+.05,v]);for(let E=0;E<5;E++)e(h,new ot(b*.8,.04,.02),l,[p,_*.25+E*_*.13,v+w/2+.01])});for(let[p,v]of[[-12,-14],[4,-14.4],[17,-13.8]])e(h,new wt(.16,.16,1.1,16),c,[p,.55,v]),e(h,new Ji(.3,.25,16),c,[p,1.2,v]);for(let[p,v]of[[-20.4,-12.2],[20.4,-12.2],[-22,10.5],[22,10.5]]){t(h,[p,0,v],[p,8.4,v],.1,l);for(let _=0;_<4;_++){let w=new ft;w.position.set(p+(_%2-.5)*1.1,8.4+(_>1?.5:0),v),w.lookAt(0,0,0),h.add(w),e(w,new ot(.95,.42,.2),l),e(w,new Bt(.84,.32),yo("#eef3ff",v<0?3.2:1),[0,0,.11],[0,0,0],1,!1)}}{let p=Qt(1400,230,(v,b,_)=>{v.clearRect(0,0,b,_),v.font='800 210px "Barlow Condensed","Arial Narrow",Arial,sans-serif',v.textAlign="center",v.textBaseline="middle",v.fillStyle="#fff",v.fillText("MASCOTBALL",b/2,_/2+10,b-30)});e(h,new Bt(13,2.14),new Hn({map:p,color:new Xe("#ff5a3c").multiplyScalar(2.6),transparent:!0,depthWrite:!1}),[0,7.4,-15.7],[0,0,0],1,!1);for(let v=-6;v<=6;v+=3)t(h,[v,1.3,-16.1],[v,8.4,-16.1],.06,l);for(let v of[6.2,8.6])t(h,[-6.8,v,-16],[6.8,v,-16],.045,l)}let S=[];for(let p of[-11.2])for(let v=0;v<6;v++)for(let b=0;b<9;b++){let _=b/9;S.push([-21+v*7+_*7,5.1-Fs(_*hn)*.7,p])}let g=new Cn(new Wt(.07,10,8),yo("#ffcf8a",3),S.length);S.forEach((p,v)=>{on.position.set(...p),on.rotation.set(0,0,0),on.scale.setScalar(1),on.updateMatrix(),g.setMatrixAt(v,on.matrix)}),h.add(g);for(let p of[-7,7])n.bench(h,p,-10.5,0);return{g:h}}function dg(n){let{mesh:e,R:t,rr:i,pick:s}=n,r=new ft,o=Ee("#14161b",.8),a=["#1a3f86","#7d1a24"];Hr(n,r,180,120,Ee("#15181e",.55),0,-.05,-10),e(r,new ot(190,60,1),Ee("#0b0d12",1),[0,25,-46],[0,0,0],1,!1);let h=[],l=[],c=15,u=(x,T,y,A,I)=>{let L=new ft;L.position.set(x,0,T),L.rotation.y=y,r.add(L),L.updateMatrix();for(let P=0;P<I;P++){let z=.5+P*.62;e(L,new ot(A,z,1.06),o,[0,z/2,-P*1.06],[0,0,0],1,!1);let G=Math.floor(A/.78);for(let V=0;V<G;V++){let H=-A/2+.5+V*.78;if(Math.abs(V%22-21)<.5)continue;let F=new k(H,z,-P*1.06).applyMatrix4(L.matrix);l.push([F.x,F.y,F.z,y,P]),t()<.86&&h.push({x:F.x,y:F.y,z:F.z,ry:y+i(-.25,.25),p:t()*7,s:i(.9,1.08),e:t()})}}};u(0,-14.2,0,52,c),u(-27.5,-1,hn/2,24,9),u(27.5,-1,-hn/2,24,9);let f=zr([new ot(.6,.08,.5).translate(0,.4,.05),new ot(.6,.62,.08).translate(0,.72,-.22)]),d=new Cn(f,Ee("#ffffff",.6),l.length);l.forEach((x,T)=>{on.position.set(x[0],x[1],x[2]),on.rotation.set(0,x[3],0),on.scale.setScalar(1),on.updateMatrix(),d.setMatrixAt(T,on.matrix),d.setColorAt(T,hg.set(a[x[4]>8?1:0]))}),d.receiveShadow=!0,d.frustumCulled=!1,r.add(d);let m=zr([new Zi(.2,.42,5,12).scale(1.12,1,.8).translate(0,.86,0),new Zi(.07,.36,4,8).rotateX(-.75).translate(.27,.86,.14),new Zi(.07,.36,4,8).rotateX(-.75).translate(-.27,.86,.14)]),S=zr([new Zi(.1,.34,4,8).rotateX(hn/2).translate(.12,.54,.24),new Zi(.1,.34,4,8).rotateX(hn/2).translate(-.12,.54,.24)]),g=zr([new Wt(.15,14,12).scale(.88,1.12,.95).translate(0,1.48,.02),new Wt(.06,8,6).translate(.27,.78,.36),new Wt(.06,8,6).translate(-.27,.78,.36)]),p=new Wt(.162,14,10,0,hn*2,0,hn*.55).scale(.92,1.1,1).translate(0,1.5,-.015),v=[[m,()=>s(["#1c4aa8","#b3222c","#e8e6e0","#2a2d33","#50606e","#c9a24a","#3d5a45","#7a4b6a","#d9d4c8","#1c4aa8","#b3222c"])],[S,()=>s(["#2b3240","#3a3f47","#5b5648","#22252b"])],[g,()=>s(["#d9a27e","#8a5a3c","#f0c6a6","#5f3d28","#c08a64","#a8704c"])],[p,()=>s(["#1c130e","#3a2416","#0d0b0a","#6b4a28","#8c6a3e"])]].map(([x,T])=>{let y=new Cn(x,Ee("#ffffff",.8),h.length);for(let A=0;A<h.length;A++)y.setColorAt(A,hg.set(T()));return y.frustumCulled=!1,y.receiveShadow=!0,r.add(y),y}),b=(x,T)=>{h.forEach((y,A)=>{let I=T>y.e*.55?Math.abs(Fs(x*6.5+y.p))*.34*Math.min(1,T*1.6)+.2:Fs(x*1.2+y.p)*.008;on.position.set(y.x,y.y+I,y.z),on.rotation.set(0,y.ry,Fs(x*1.1+y.p)*.03),on.scale.setScalar(y.s),on.updateMatrix(),v.forEach(L=>L.setMatrixAt(A,on.matrix))}),v.forEach(y=>y.instanceMatrix.needsUpdate=!0)};b(0,0);let _=Us(Qt(1024,64,(x,T,y)=>{x.fillStyle="#0a1a3c",x.fillRect(0,0,T,y),x.fillStyle="#fff",x.font='800 50px "Barlow Condensed","Arial Narrow",Arial,sans-serif',x.textBaseline="middle",x.fillText("MASCOTBALL",40,y/2+3),x.fillStyle="#ff7a3c",x.fillText("GET LOUD",420,y/2+3),x.fillStyle="#fff",x.fillText("GREEN LIGHT",720,y/2+3)})),w=x=>new Hn({map:x,color:new Xe(1.5,1.5,1.5)}),E=(x,T,y,A,I,L)=>{let P=e(r,new Bt(x,T),w(_),[y,A,I],[0,L,0],1,!1),z=P.geometry.attributes.uv;for(let G=0;G<z.count;G++)z.setX(G,z.getX(G)*x/(T*16))};e(r,new ot(52,1,.16),o,[0,.5,-13.5]),E(52,.8,0,.52,-13.4,0),e(r,new ot(.16,1,24),o,[-26.8,.5,-1]),E(24,.8,-26.7,.52,-1,hn/2),e(r,new ot(.16,1,24),o,[26.8,.5,-1]),E(24,.8,26.7,.52,-1,-hn/2),E(70,1.5,0,11.6,-31,0),e(r,new ot(9,.95,.9),Ee("#101c3a",.5),[0,.48,-11.9]),E(8.8,.7,0,.5,-11.44,0);for(let x=0;x<4;x++)e(r,new ot(.5,.34,.04),o,[-3+x*2,1.14,-11.9],[-.2,0,0]);for(let x of[-1,1])e(r,new ot(.75,2.2,.8),Sn("#1c4aa8",.4,{clearcoat:.4}),[x*(n.HX+3.15),1.1,0]);{let x=new ft;x.position.set(0,15.5,-20),r.add(x),e(x,new ot(9,4.6,.5),o);let T=Qt(900,460,(y,A,I)=>{let L=y.createLinearGradient(0,0,A,I);L.addColorStop(0,"#14336f"),L.addColorStop(1,"#7d1a24"),y.fillStyle=L,y.fillRect(0,0,A,I),y.fillStyle="#fff",y.textAlign="center",y.font='800 150px "Barlow Condensed","Arial Narrow",Arial,sans-serif',y.fillText("MASCOTBALL",A/2,I/2+20,A-80),y.font='700 60px "Barlow Condensed","Arial Narrow",Arial,sans-serif',y.fillText("LIVE TONIGHT",A/2,I/2+110)});e(x,new Bt(8.6,4.2),w(T),[0,0,.27],[0,0,0],1,!1)}let M=[];for(let x=-4;x<=4;x++)for(let T of[-24,-12])M.push([x*7,T]),e(r,new wt(.34,.26,.5,16),o,[x*7,20,T]),e(r,new wr(.28,20),yo("#fff3dc",6),[x*7,19.74,T],[hn/2,0,0],1,!1);for(let x of[-24,-12])e(r,new ot(64,.16,.16),o,[0,20.4,x],[0,0,0],1,!1);return{g:r,env(x){x.background=new Xe(.05,.055,.07);let T=(A,I,L,P,z,G,V="#fff3df")=>{let H=new Mt(new Bt(A,I),yo(V,G));H.material.side=2,H.position.set(L,P,z),H.lookAt(0,0,0),x.add(H)};for(let A=-3;A<=3;A++)for(let I=-2;I<=2;I++)T(4.2,2.2,A*11,20,I*11,9);T(80,16,0,4,-40,.28,"#6a7fae"),T(80,16,0,4,40,.3,"#8a7a6a");let y=new Mt(new Bt(90,60),yo("#9a744a",.45));y.rotation.x=-hn/2,y.position.y=-2,x.add(y)},tick(x,T,y){_.offset.x=x*.045,(y>.05||!this.q)&&(this.q=y<=.05,b(x,y))},detail(x){let T=Math.round(h.length*[.45,.75,1][x]);v.forEach(y=>y.count=T)}}}function pg(n,e,t){let{mesh:i,R:s,rr:r,n2:o,n3:a}=n,h=new ft,l=Us(n.canvasNoise(512,512,(G,V)=>{let H=.9+o(G/22,V/22)*.08+a(G/2,V/2)*.05;return[236*H,241*H,248*H]})),c=Us(Ur(512,512,(G,V)=>o(G/18,V/18)*2.6+o(G/6,V/6)*.5+a(G/2,V/2)*.12,1.5)),u=Ee("#ffffff",.82,{map:l,normalMap:c});l.repeat.set(1,1);let f=new Mn({roughness:.82,map:l.clone(),normalMap:c.clone(),color:"#f4f8ff"});f.map.repeat.set(52,52),f.normalMap.repeat.set(52,52);let d=new Wt(1,22,12),m=170,S=new Cn(d,u,m);for(let G=0;G<m;G++){let V=G%5,H=V<3?r(-20.8,20.8):(V===3?-1:1)*r(19.6,20.9),F=V<3?r(-11.2,-10.95)+.15:r(-11,9);on.position.set(H,-.06,F),on.rotation.set(0,s()*7,0),on.scale.set(r(.6,1.5),r(.14,.4),r(.35,.6)),on.updateMatrix(),S.setMatrixAt(G,on.matrix)}S.castShadow=S.receiveShadow=!0,h.add(S);let g=(G,V,H,F,$,q=0)=>i(h,new Zi(.5,1,6,12),u,[H,F,$],[0,q,hn/2],[.13,G/2,V]);for(let G of[-7.2,6.8,14.5])g(2.1,.5,G,.63,-10.6);for(let G of[-14,12])g(2.1,.5,G,.63,-15.8);for(let G=0;G<14;G++)g(3,.08,-19.6+G*3.02,4.45,-11.4);for(let[G,V]of[[-18.5,-15.9],[-3.5,-15.9],[11.8,-15.9],[27,-15.9]])i(h,d,u,[G,6.04,V],[0,0,0],[.3,.12,.3]);let p=n.tex2||Qt(256,256,(G,V,H)=>{for(let F=0;F<150;F++){let $=r(-1.25,1.25)-hn/2*-1,q=r(60,124),ge=V/2,Ae=10,Y=r(.5,1),xe=s()<.42;G.strokeStyle=xe?`rgba(${232+s()*20|0},240,250,1)`:`rgb(${40*Y|0},${66*Y|0},${50*Y|0})`,G.lineWidth=xe?5:4;let Re=ge+mu($)*q*1.05,Pe=Ae+Fs($)*q*1.8;G.beginPath(),G.moveTo(ge+mu($)*12,Ae),G.quadraticCurveTo((ge+Re)/2,(Ae+Pe)/2-10,Re,Pe),G.stroke()}}),v=Ee("#ffffff",.85,{map:p,alphaTest:.4,side:2,alphaToCoverage:!0}),b=[];for(let G=0;G<13;G++){let V=G/12,H=Math.round(Ld(13,5,V)),F=Ld(1.75,.35,V);for(let $=0;$<H;$++){let q=new Bt(F*1.05,F*1.25,2,3);q.translate(0,-F*.6,0),q.rotateX(-1.08+V*.35),q.translate(0,0,.04),q.rotateY($/H*hn*2+G*.7),q.translate(0,Ld(1.5,6.2,V),0),b.push(q)}}let _=zr(b),w=_.attributes.position,E=_.attributes.normal;for(let G=0;G<w.count;G++){let V=w.getX(G),H=w.getZ(G),F=Math.hypot(V,H)||1;E.setXYZ(G,V/F*.75,.65,H/F*.75)}let M=[];for(let G=0;G<30;G++)M.push([-56+G*3.9+r(-1.2,1.2),-21-s()*17,r(.95,1.6)]);M.push([-25.5,-9,1.05],[26.5,-8,1.1],[29,2,1.2],[-29.5,1,1.15]);let x=new Cn(_,v,M.length),T=new Cn(new wt(.1,.2,2.4,10).translate(0,1,0),Ee("#4a3a2e",.95),M.length);M.forEach(([G,V,H],F)=>{on.position.set(G,0,V),on.rotation.set(0,F*2.1,0),on.scale.setScalar(H),on.updateMatrix(),x.setMatrixAt(F,on.matrix),T.setMatrixAt(F,on.matrix)}),x.receiveShadow=!0,h.add(x,T);let y=1500,A=new qt,I=new Float32Array(y*3),L=new Float32Array(y);for(let G=0;G<y;G++)I[G*3]=r(-26,26),I[G*3+1]=r(0,17),I[G*3+2]=r(-22,17),L[G]=s();A.setAttribute("position",new Kt(I,3)),A.setAttribute("sd",new Kt(L,1));let P={t:{value:0},h:{value:900}},z=new Qr(A,new Gn({transparent:!0,depthWrite:!1,uniforms:P,vertexShader:"attribute float sd;uniform float t,h;void main(){vec3 p=position;p.y=mod(p.y-t*(1.1+sd*.9),17.);p.x+=sin(t*.7+sd*40.)*.5;p.z+=cos(t*.6+sd*30.)*.4;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(1.4,(.05+sd*.045)*h*projectionMatrix[1][1]*.5/-m.z);}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.96,1.)*.8,smoothstep(.5,.15,d)*.85);}"}));return z.frustumCulled=!1,z.renderOrder=3,h.add(z),{g:h,ground:f,tick(G){P.t.value=G,P.h.value=innerHeight*Math.min(2,devicePixelRatio||1)},detail(G){A.setDrawRange(0,[500,1e3,1500][G])}}}var pn=Math.PI,vi=Math.sin,Xl=Math.cos,Dd=7,Ut=()=>(Dd=Dd*16807%2147483647,Dd/2147483647),xt=(n,e)=>n+(e-n)*Ut(),mg=n=>n[Ut()*n.length|0],Nd=new k(-.56,.62,.55).normalize(),Os=new Jt,St=(n,e,t,i=[0,0,0],s=[0,0,0],r=1,o=!0)=>{let a=new Mt(e,t);return a.position.set(...i),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=o,a.receiveShadow=!0,n.add(a),a},rs=(n,e,t,i,s,r=!0)=>{let o=new k(...e),a=new k(...t),h=a.clone().sub(o),l=new Mt(new wt(i,i,h.length(),12),s);return l.position.copy(o).addScaledVector(h,.5),l.quaternion.setFromUnitVectors(new k(0,1,0),h.normalize()),l.castShadow=r,l.receiveShadow=!0,n.add(l),l},ua=(n,e,t)=>({value:new k(n,e,t)});function iM(){return new Gn({side:Dn,depthWrite:!1,fog:!1,uniforms:{fla:ua(-1,0,0),lo:ua(.78,.8,.78),hi:ua(.16,.34,.66),glow:ua(1,.82,.58),gnd:ua(.17,.2,.11),vs:ua(0,1,0),cl:{value:1},st:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 fla,lo,hi,glow,gnd,vs;uniform float cl,st;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
 void main(){if(fla.x>=0.){gl_FragColor=vec4(fla,1.);return;}vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(lo,hi,pow(y,.48));c=mix(c,glow,exp(-y*7.)*.35);float s=max(dot(v,vs),0.),day=1.-st;c+=glow*pow(s,8.)*.3*day+vec3(1.,.9,.7)*pow(s,900.)*40.*day;
 if(st>0.){vec2 g=v.xz/(y+.25)*60.;vec2 i=floor(g);float r=h(i);float b=smoothstep(.12,0.,length(fract(g)-.5))*step(.965,r);c+=b*st*(.5+r)*smoothstep(.1,.4,y);}
 vec2 q=v.xz/(y+.12)*1.15;float k=fb(q+vec2(3.,1.)),l=fb(q*1.02+vs.xz*.12+vec2(3.,1.));float a=smoothstep(.78-.28*min(cl,1.4),.8,k)*smoothstep(.02,.2,v.y)*min(cl,1.);vec3 w=mix(mix(hi,lo,.55)*.95,mix(lo,vec3(1.12,1.06,.98),.6),clamp(.55+(k-l)*4.,0.,1.));c=mix(c,w,a*.85*day);if(v.y<0.)c=mix(lo*.78,gnd,clamp(-v.y*6.,0.,1.));gl_FragColor=vec4(c,1.);}`})}function sM(){return Qt(512,512,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<95;i++){let s=e/2+(Ut()+Ut()-1)*e*.42,r=t/2+(Ut()+Ut()-1)*t*.42,o=Ut()*7,a=xt(24,40),h=a*xt(.34,.46),l=xt(.55,1.1);n.save(),n.translate(s,r),n.rotate(o),n.fillStyle=`rgb(${92*l+xt(0,26)|0},${122*l+12|0},${44*l|0})`,n.beginPath(),n.moveTo(-a,0),n.bezierCurveTo(-a*.4,-h*1.3,a*.5,-h,a,0),n.bezierCurveTo(a*.5,h,-a*.4,h*1.3,-a,0),n.fill(),n.strokeStyle=`rgba(200,210,130,${.25*l})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-a,0),n.lineTo(a*.9,0),n.stroke(),n.restore()}})}function kd(n,e,t){let i=[],s=[],r=[],o=[],a=[],h=[],l=[],c=(m,S,g,p,v)=>{let b=m.clone().addScaledVector(S,g),_=new wt(p*.72,p,g*1.04,v>2?10:5,1);if(_.applyQuaternion(new ai().setFromUnitVectors(new k(0,1,0),S)),_.translate((m.x+b.x)/2,(m.y+b.y)/2,(m.z+b.z)/2),i.push(_),v<=2&&l.push([b,v]),!v)return;let w=v>3?3:v>1?4:3;for(let E=0;E<w;E++){let M=new k(xt(-1,1),xt(-.15,.75),xt(-1,1)).normalize(),x=S.clone().multiplyScalar(v>3?.75:.55).addScaledVector(M,e).normalize();c(b,x,g*xt(.62,.82),p*.58,v-1)}};c(new k(0,-.1,0),new k(xt(-.05,.05),1,xt(-.05,.05)).normalize(),n*.3,n*.034,4);let u=new k;l.forEach(m=>u.add(m[0])),u.divideScalar(l.length);let f=0;l.forEach(m=>f=Math.max(f,m[0].distanceTo(u)));for(let m=0;m<t;m++){let S=mg(l)[0],g=S.clone().add(new k(xt(-.5,.5),xt(-.4,.5),xt(-.5,.5)).multiplyScalar(n*.1)),p=n*xt(.055,.1);Os.position.copy(g),Os.rotation.set(xt(-1.3,1.3),Ut()*7,Ut()*7),Os.updateMatrix();let v=g.clone().sub(u),b=Math.min(1,v.length()/f);v.normalize(),v.y+=.35,v.normalize();let _=(.42+.62*b*b)*(.8+.35*Ut()),w=s.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([E,M],x)=>{let T=new k(E*p,M*p,0).applyMatrix4(Os.matrix);s.push(T.x,T.y,T.z),r.push(v.x,v.y,v.z),o.push(x==1||x==2?1:0,x>1?1:0),a.push(_*1.02,_,_*.85)}),h.push(w,w+1,w+2,w,w+2,w+3)}let d=new qt;return d.setAttribute("position",new gt(s,3)),d.setAttribute("normal",new gt(r,3)),d.setAttribute("uv",new gt(o,2)),d.setAttribute("color",new gt(a,3)),d.setIndex(h),{bark:zr(i),leaf:d}}function xu(n,e,t){return Qt(n,e,i=>{let s=i.createImageData(n,e);for(let r=0;r<e;r++)for(let o=0;o<n;o++){let a=t(o,r),h=(r*n+o)*4;s.data[h]=a[0],s.data[h+1]=a[1],s.data[h+2]=a[2],s.data[h+3]=255}i.putImageData(s,0,0)})}function rM(n){let e=["#2a1a12","#0f0c0b","#6b4422","#3a2416","#8a6a3c","#191310"][n%6],t=n%2,i=dn([K(0,.165,-.012,.114,.148,.138,"#ffffff"),K(0,.062,.03,.08,.085,.09,"#ffffff",{k:.06}),K(0,.2,.1,.08,.018,.03,"#f4e6de",{k:.03}),ct([0,.16,.122],[0,.112,.148],.012,.021,"#f6ded4",{k:.025}),K(0,.05,.112,.034,.014,.016,"#c97a70",{k:.015,sharp:160}),K(.117,.135,-.01,.014,.036,.024,"#f3d5c8",{k:.012}),K(.043,.155,.128,.024,.013,.016,"#e8d2c6",{cut:1,k:.02}),K(.043,.182,.125,.028,.007,.012,e,{paint:1})],{step:.0125,sym:1,min:[-.16,-.06,-.18],max:[.16,.34,.2]}),s=dn([K(0,.195,-.03,.132,.15,.145,e),K(0,.1,-.09,.1+t*.02,.12+t*.06,.07,e,{k:.06}),...t?[K(.1,.06,-.05,.035,.16,.06,e,{k:.05})]:[]],{step:.014,sym:1,min:[-.2,-.2,-.22],max:[.2,.38,.16],clip:(r,o,a)=>Math.max(a-.02-(o-.16)*.75,0)*.8-(a>.12,0)-.001,warp:(r,o,a)=>vi(r*130+vi(o*20)*2)*.0035});return{f:i,h:s}}var Fd=[["park","City park"],["beach","Beach sunset"],["roof","Rooftop night"],["arena","Arena"],["snow","Winter park"]];function gg(n,e,t,i="park"){let s=iM(),r=new Mt(new Wt(180,40,24),s);r.frustumCulled=!1,e.add(r);let o=new io("#ffd9a6",3.9);o.castShadow=!0,Object.assign(o.shadow.camera,{left:-25,right:25,top:19,bottom:-16,near:5,far:90}),o.shadow.bias=-4e-4,o.shadow.normalBias=.025,e.add(o,o.target);let a=new ft,h={},l={hide:[]},c={},u={};e.add(a);let f=null,d=t,m=aa(16,3),S=aa(64,5),g=aa(256,9),p=Ur(512,512,(U,O)=>g(U/2,O/2)*.9+g(U/1.01,O/1.01)*.5+S(U/8,O/8)*.4,1.5,[1,1]),v=xu(512,512,(U,O)=>{let pe=g(U/1.5,O/1.5),le=150+pe*80+(g(U/2+90,O/2)>.86?38:0)-(g(U/2,O/2+50)>.88?50:0);return[le,le*.99,le*.965]});[p,v].forEach(U=>{U.wrapS=U.wrapT=ds});let b=41,_=22.6,w=58,E=U=>Qt(b*w,_*w|0,(O,pe,le)=>{O.fillStyle=U.outer,O.fillRect(0,0,pe,le);let de=pe/2,ee=le/2;if(U.wood){for(let ve=0,oe=0;ve<le;ve+=13,oe++)for(let Be=-(oe*271%330);Be<pe;Be+=330){let re=xt(.9,1.08);O.fillStyle=`rgb(${214*re|0},${164*re|0},${104*re|0})`,O.fillRect(Be,ve,329,12.4)}O.fillStyle=U.outer,O.fillRect(0,0,pe,ee-Ls*w-1),O.fillRect(0,ee+Ls*w+1,pe,le),O.fillRect(0,0,de-is*w-1,le),O.fillRect(de+is*w+1,0,pe,le)}U.wood||(O.fillStyle=U.area,O.fillRect(de-is*w,ee-Ls*w,is*2*w,Ls*2*w)),O.fillStyle=U.key,U.wood&&(O.globalAlpha=.9);let te=7.25,ie=3.05,he=2.25;for(let ve of[-1,1]){let oe=de+ve*is*w,Be=de+ve*(is-te)*w;O.fillRect(Math.min(oe,Be),ee-ie*w,te*w,ie*2*w)}O.beginPath(),O.arc(de,ee,he*w,0,7),O.fill(),O.globalAlpha=1,U.logo&&(O.save(),O.fillStyle=U.line,O.textAlign="center",O.textBaseline="middle",O.font='800 78px "Barlow Condensed","Arial Narrow",Arial,sans-serif',O.fillText(U.logo,de,ee,he*1.75*w),O.restore()),U.art&&U.art(O,pe,le,de,ee,w),O.strokeStyle=U.line,O.lineWidth=4.2,O.strokeRect(de-is*w,ee-Ls*w,is*2*w,Ls*2*w),O.beginPath(),O.moveTo(de,ee-Ls*w),O.lineTo(de,ee+Ls*w),O.stroke(),O.beginPath(),O.arc(de,ee,he*w,0,7),O.stroke();for(let ve of[-1,1]){let oe=de+ve*is*w,Be=de+ve*(is-te)*w;O.strokeRect(Math.min(oe,Be),ee-ie*w,te*w,ie*2*w),O.beginPath(),O.arc(Be,ee,he*w,0,7),O.stroke();let re=de+ve*yn*w,_e=nr*w;O.beginPath(),O.arc(re,ee,_e,ve>0?pn/2:-pn/2,ve>0?pn*1.5:pn/2),O.stroke();for(let N of[-1,1])O.beginPath(),O.moveTo(re,ee+N*_e),O.lineTo(oe,ee+N*_e),O.stroke();O.beginPath(),O.arc(re,ee,1.55*w,ve>0?pn/2:-pn/2,ve>0?pn*1.5:pn/2),O.stroke();for(let N=0;N<4;N++)for(let nt of[-1,1]){let Ue=oe-ve*(2.2+N*1.1)*w;O.beginPath(),O.moveTo(Ue,ee+nt*ie*w),O.lineTo(Ue,ee+nt*(ie+.22)*w),O.stroke()}}let Me=O.getImageData(0,0,pe,le),we=Me.data;for(let ve=0;ve<le;ve++)for(let oe=0;oe<pe;oe++){let Be=(ve*pe+oe)*4,re=m(oe/140,ve/140)*.6+S(oe/34,ve/34)*.4,_e=g(oe/5,ve/5),N=S(oe/11,ve/11)*.5+g(oe/3,ve/3)*.5,nt=Math.max(0,N*.75+re*.5-.72)*2.4*U.wear,Ue=U.wood?.95+re*.07+(_e-.5)*.03:.84+re*.26+(_e-.5)*.09;for(let rt=0;rt<3;rt++){let ye=U.base[rt];we[Be+rt]=(we[Be+rt]*(1-Math.min(.75,nt))+ye*Math.min(.75,nt))*Ue}}O.putImageData(Me,0,0),O.lineCap="round";for(let ve=0;ve<U.cracks;ve++){let oe=Ut()*pe,Be=Ut()*le,re=Ut()*7;O.strokeStyle="rgba(28,26,24,.62)";for(let _e=0;_e<70;_e++)O.lineWidth=xt(1,2.6),O.beginPath(),O.moveTo(oe,Be),re+=xt(-.55,.55),oe+=Xl(re)*13,Be+=vi(re)*13,O.lineTo(oe,Be),O.stroke()}if(U.snow)for(let ve=0;ve<2600;ve++){let oe=Ut()<.5,Be=oe?Ut()*pe:Ut()<.5?Ut()**2.2*pe*.13:pe-Ut()**2.2*pe*.13,re=oe?Ut()<.5?Ut()**2.2*le*.16:le-Ut()**2.2*le*.16:Ut()*le,_e=xt(8,46),N=O.createRadialGradient(Be,re,0,Be,re,_e);N.addColorStop(0,"rgba(236,241,247,.34)"),N.addColorStop(1,"rgba(236,241,247,0)"),O.fillStyle=N,O.fillRect(Be-_e,re-_e,_e*2,_e*2)}for(let ve=0;ve<U.oil;ve++){let oe=Ut()*pe,Be=Ut()*le,re=xt(50,130),_e=O.createRadialGradient(oe,Be,0,oe,Be,re);_e.addColorStop(0,"rgba(25,24,24,.26)"),_e.addColorStop(1,"rgba(25,24,24,0)"),O.fillStyle=_e,O.fillRect(oe-re,Be-re,re*2,re*2)}}),M={value:1},x=new Mn({normalMap:p,roughness:.88,normalScale:new be(.75,.75)});x.onBeforeCompile=U=>{U.uniforms.det={value:v},U.uniforms.dk=M,U.fragmentShader=`uniform sampler2D det;uniform float dk;
`+U.fragmentShader.replace("#include <normal_fragment_maps>",Et.normal_fragment_maps.replace(/vNormalMapUv/g,"(vNormalMapUv*vec2(30.,16.5))")).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 q=texture2D(det,vMapUv*vec2(26.,14.3)).rgb;diffuseColor.rgb*=mix(vec3(1.),.42+q*.98,dk);}`)};let T=St(a,new Bt(b,_),x,[0,0,0],[-pn/2,0,0],1,!1),y=Ee("#9da3a6",.42,{metalness:.85}),A=Qt(128,128,(U,O,pe)=>{U.lineWidth=7;for(let[le,de]of[["#6f7578",2],["#c9ced0",-1]]){U.strokeStyle=le,U.lineWidth=le==="#6f7578"?8:4,U.beginPath();for(let ee of[-1,0,1])U.moveTo(ee*O,de),U.lineTo((ee+1)*O,pe+de),U.moveTo((ee+1)*O,de),U.lineTo(ee*O,pe+de);U.stroke()}},{rep:[1,1]}),I=(U,O,pe,le,de,ee=4.4)=>{let te=Math.hypot(le-O,de-pe),ie=Math.atan2(-(de-pe),le-O),he=A.clone();he.repeat.set(te/.19,ee/.19),he.needsUpdate=!0;let Me=St(U,new Bt(te,ee),Ee("#ffffff",.45,{metalness:.5,map:he,transparent:!0,side:fn,depthWrite:!1}),[(O+le)/2,ee/2,(pe+de)/2],[0,ie,0],1,!1);Me.renderOrder=1;let we=Math.round(te/3.1);for(let ve=0;ve<=we;ve++){let oe=O+(le-O)*ve/we,Be=pe+(de-pe)*ve/we;rs(U,[oe,0,Be],[oe,ee+.06,Be],.045,y),St(U,new Wt(.055,12,8),y,[oe,ee+.08,Be])}rs(U,[O,ee,pe],[le,ee,de],.032,y),rs(U,[O,.09,pe],[le,.09,de],.02,y)},L=Pt(Ee("#8a6238",.72),{scale:18,bump:.8,tone:.5,key:"wd"}),P=Ee("#1f2422",.5,{metalness:.6}),z=(U,O,pe,le)=>{let de=new ft;de.position.set(O,0,pe),de.rotation.y=le,U.add(de);for(let ee=0;ee<4;ee++)St(de,new ot(2.2,.045,.11),L,[0,.58,-.2+ee*.135]);for(let ee=0;ee<3;ee++)St(de,new ot(2.2,.11,.04),L,[0,.76+ee*.15,-.3-ee*.035],[-.2,0,0]);for(let ee of[-.9,.9])rs(de,[ee,0,.18],[ee,.56,.18],.03,P),rs(de,[ee,0,-.28],[ee,1.14,-.37],.03,P),rs(de,[ee,.55,.2],[ee,.55,-.28],.03,P)},G=()=>{let U=new ft,O=Qt(1024,1024,(re,_e,N)=>{re.fillStyle="#3c4a1f",re.fillRect(0,0,_e,N);for(let nt=0;nt<26e3;nt++){let Ue=Ut()*_e,rt=Ut()*N,ye=xt(8,20),dt=xt(.55,1.25);re.strokeStyle=`rgb(${84*dt|0},${102*dt|0},${40*dt|0})`,re.lineWidth=xt(1,2.2);for(let qe of[0,Ue<24?_e:Ue>_e-24?-_e:0])re.beginPath(),re.moveTo(Ue+qe,rt),re.quadraticCurveTo(Ue+qe+xt(-4,4),rt-ye*.6,Ue+qe+xt(-8,8),rt-ye),re.stroke()}},{rep:[70,70]}),pe=l.grass=Pt(Ee("#ffffff",.95,{map:O}),{scale:.25,bump:0,tone:.9,key:"gr"});l.ground=St(U,new Bt(340,340),pe,[0,-.035,0],[-pn/2,0,0],1,!1);let le=Ee("#b5aa96",.95,{normalMap:p,map:v});for(let[re,_e]of[[-18,2.8]]){let nt=St(U,new Bt(120,_e),le,[0,-.02,re],[-pn/2,0,0],1,!1).geometry.attributes.uv;for(let Ue=0;Ue<nt.count;Ue++)nt.setXY(Ue,nt.getX(Ue)*60,nt.getY(Ue)*1.4)}let de=Qt(256,256,(re,_e,N)=>{for(let nt=0;nt<46;nt++){let Ue=xt(.12,.88)*_e,rt=xt(.4,.95)*N,ye=xt(.6,1.25);re.fillStyle=`rgb(${96*ye|0},${116*ye|0},${46*ye|0})`;let dt=xt(-45,45);re.beginPath(),re.moveTo(Ue-3.5,N),re.quadraticCurveTo(Ue+dt*.3,N-rt*.6,Ue+dt,N-rt),re.quadraticCurveTo(Ue+dt*.3+5,N-rt*.55,Ue+4,N),re.fill()}}),ee=Ee("#ffffff",.9,{map:de,alphaTest:.4,side:fn,alphaToCoverage:!0});{let re=new Bt(.75,.34);re.translate(0,.15,0);let _e=re.attributes.normal;for(let rt=0;rt<_e.count;rt++)_e.setXYZ(rt,0,1,0);let N=5200,nt=h.grass=new Cn(re,ee,N);l.hide.push(nt);let Ue=0;for(;Ue<N;){let rt=Ut()<.35,ye=xt(-31,31),dt=rt?xt(11.4,15):-11.3-Ut()**1.6*18;!rt&&Math.abs(dt+18)<1.45||(Math.abs(ye)>20.8&&Ut()<.5?Os.position.set(ye,-.03,xt(-11,11)):Os.position.set(ye,-.03,dt),Os.rotation.set(0,Ut()*7,0),Os.scale.setScalar(xt(.5,1.25)),Os.updateMatrix(),nt.setMatrixAt(Ue++,Os.matrix))}nt.receiveShadow=!0,U.add(nt)}let te=sM(),ie=new Mn({map:te,vertexColors:!0,alphaTest:.38,alphaToCoverage:!0,side:fn,roughness:.8,envMapIntensity:.85});ie.onBeforeCompile=re=>{re.uniforms.sn={value:Nd},re.fragmentShader=`uniform vec3 sn;
`+re.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.1,1.,.35)*(.35+.5*pow(max(0.,dot(-normalize(vViewPosition),(viewMatrix*vec4(sn,0.)).xyz)),2.));
#include <opaque_fragment>`)};let he=Ur(128,256,(re,_e)=>Math.abs(vi(re/128*pn*9+S(re/6,_e/20)*5))*1.2+g(re,_e/3)*.5,2.2,[2,3]);he.wrapS=he.wrapT=ds;let Me=Ee("#5d5046",.95,{normalMap:he}),we=h.kinds=[kd(11,.82,2300),kd(13.5,.7,2600),kd(9,.95,1900)],ve=[[],[],[]];for(let re=0;re<34;re++){let _e=-58+re*3.6+xt(-1.4,1.4),N=-23-Ut()*22;ve[re%3].push([_e,N,xt(.85,1.25)])}for(let re=0;re<30;re++)ve[re%3].push([-95+re*6.5+xt(-2,2),xt(-60,-46),xt(1.2,1.7)]);ve[0].push([-26,-14,1],[25.5,-15,.95]),ve[2].push([29,-1,1.05]),ve[1].push([-30,-3,1]),we.forEach((re,_e)=>{[[re.bark,Me],[re.leaf,ie]].forEach(([N,nt])=>{let Ue=new Cn(N,nt,ve[_e].length),rt=new Xe;ve[_e].forEach((ye,dt)=>{let qe=new Jt;qe.position.set(ye[0],0,ye[1]),qe.rotation.y=ye[0]*3.1+ye[1],qe.scale.setScalar(ye[2]),qe.updateMatrix(),Ue.setMatrixAt(dt,qe.matrix),nt===ie&&Ue.setColorAt(dt,rt.setRGB(.92+.3*(dt*37%10/10),.95+.12*(dt*53%10/10),.75+.3*(dt*17%10/10)))}),Ue.receiveShadow=!0,Ue.frustumCulled=!1,U.add(Ue),nt===ie&&l.hide.push(Ue)})});{let re=we[2],_e=new ft;_e.position.set(-24,0,15),l.hide.push(_e),_e.scale.setScalar(1.15);for(let[N,nt]of[[re.bark,Me],[re.leaf,ie]]){let Ue=new Mt(N,new Hn({colorWrite:!1,depthWrite:!1,side:2,...nt===ie?{map:te,alphaTest:.38}:{}}));Ue.castShadow=!0,_e.add(Ue)}U.add(_e)}for(let re=0;re<13;re++){let _e=xt(11,19),N=xt(17,44),nt=["#8a5a45","#a08a72","#77665a","#9a9389","#6f4b3d"][re%5],Ue=Math.round(_e/2.6),rt=Math.round(N/3),ye=Qt(Ue*48,rt*48,(dt,qe,ut)=>{dt.fillStyle=nt,dt.fillRect(0,0,qe,ut);for(let D=0;D<rt;D++)for(let R=0;R<Ue;R++){dt.fillStyle="#c9beac",dt.fillRect(R*48+11,D*48+9,26,32);let Z=xt(40,95);dt.fillStyle=Ut()<.16?"#d8c498":`rgb(${Z*.8|0},${Z*.95|0},${Z*1.1|0})`,dt.fillRect(R*48+14,D*48+11,20,27),dt.fillStyle="rgba(20,20,20,.5)",dt.fillRect(R*48+14,D*48+24,20,2)}});St(U,new ot(_e,N,12),Ee("#fff",.85,{map:ye}),[-100+re*17+xt(-3,3),N/2,-82-Ut()*22],[0,xt(-.15,.15),0],1,!1)}I(U,-21.2,-11.4,21.2,-11.4),I(U,-21.2,-11.4,-21.2,8),I(U,21.2,-11.4,21.2,8),z(U,-7.2,-10.6,0),z(U,6.8,-10.6,0),z(U,14.5,-10.6,0),z(U,-14,-15.8,0),z(U,12,-15.8,0);for(let re of[-18.5,-3.5,11.8,27])rs(U,[re,0,-15.9],[re,5.4,-15.9],.065,P),St(U,new wt(.13,.17,.7,14),P,[re,.35,-15.9]),St(U,new Wt(.27,24,16),Sn("#f4efe0",.25,{transmission:0}),[re,5.7,-15.9]),St(U,new wt(.05,.3,.14,20),P,[re,5.96,-15.9]);{let re=new ft;re.position.set(9.6,0,-10.6),U.add(re),St(re,new wt(.32,.28,.95,28,1,!0),Ee("#2d4638",.55,{metalness:.4,side:2}),[0,.5,0]),St(re,new bn(.32,.03,10,30),P,[0,.98,0],[pn/2,0,0])}let oe=dn([K(0,.19,0,.42,.19,.2,"#26343f"),ct([-.25,.33,0],[.25,.33,0],.03,.03,"#12181c",{k:.04})],{step:.03,min:[-.5,-.02,-.3],max:[.5,.44,.3]}),Be=Pt(Ee("#fff",.8,{vertexColors:!0}),{scale:50,bump:.5,weave:300,key:"bag"});St(U,oe,Be,[-5.2,0,-10.5],[0,.3,0]),St(U,oe,Be,[4.7,0,-10.4],[0,-.4,0],.9);for(let[re,_e]of[[-5.9,"#2f7fb5"],[5.4,"#c9502a"],[5.6,"#dfe4e6"]])St(U,new wt(.045,.045,.26,16),Sn(_e,.2,{clearcoat:.5}),[re,.13,-10.3]),St(U,new wt(.022,.026,.06,12),Ee("#eee",.5),[re,.29,-10.3]);return{g:U}},V=[],H=Ee("#c8441a",.42,{metalness:.35}),F=Qt(256,256,(U,O,pe)=>{U.strokeStyle="#f4f1e8",U.lineWidth=20,U.beginPath();for(let le of[-1,0,1])U.moveTo(le*O,0),U.lineTo((le+1)*O,pe),U.moveTo((le+1)*O,0),U.lineTo(le*O,pe);U.stroke(),U.fillStyle="#f4f1e8";for(let[le,de]of[[0,0],[O,0],[0,pe],[O,pe],[O/2,pe/2]])U.beginPath(),U.arc(le,de,13,0,7),U.fill()},{rep:[10,3.5]});F.generateMipmaps=!1,F.minFilter=qn;let $=Qt(1024,604,(U,O,pe)=>{U.fillStyle="#e9e8e3",U.fillRect(0,0,O,pe),U.strokeStyle="#c23a22",U.lineWidth=20,U.strokeRect(12,12,O-24,pe-24),U.lineWidth=15,U.strokeRect(O/2-172,pe-342,344,250),U.globalAlpha=.1;for(let le=0;le<60;le++)U.fillStyle=Ut()<.5?"#5a4a3a":"#fff",U.beginPath(),U.arc(xt(.15,.85)*O,xt(.2,.95)*pe,xt(6,32),0,7),U.fill()});for(let U of[-1,1]){let O=new ft;O.position.x=U*yn,a.add(O);let pe=U*(Il-yn+.07),le=Ee("#3d4346",.5,{metalness:.6}),de=zt+.57,ee=St(O,new ot(2.3,1.36,.07),[le,le,le,le,Sn("#ffffff",.22,{map:$,clearcoat:.6}),Ee("#b9bab6",.5)],[pe,de,0],[0,-U*pn/2,0]);St(O,new bn(vs,.026,12,48),H,[0,zt,0],[pn/2,0,0]),St(O,new ot(.3,.035,.22),H,[U*(vs+.1),zt-.01,0]),rs(O,[U*(vs-.02),zt,.1],[pe-U*.03,zt-.12,.2],.018,H),rs(O,[U*(vs-.02),zt,-.1],[pe-U*.03,zt-.12,-.2],.018,H);let te=new wt(vs*.97,vs*.6,.82,30,8,!0),ie=te.attributes.position;for(let ve=0;ve<ie.count;ve++){let oe=ie.getY(ve),Be=1-.14*vi((oe+.41)/.82*pn);ie.setX(ve,ie.getX(ve)*Be),ie.setZ(ve,ie.getZ(ve)*Be)}te.translate(0,-.41,0);let he=St(O,te,Ee("#ffffff",.9,{map:F,alphaTest:.3,side:fn}),[0,zt,0]);V[U>0?1:0]=he;let Me=U*3.15,we=new gs([new k(Me,0,0),new k(Me,2.6,0),new k(Me-U*.12,3.7,0),new k(Me-U*.75,4.35,0),new k(pe+U*.1,4.42,0)]);St(O,new xs(we,50,.105,18),le),rs(O,[Me-U*.75,4.35,0],[pe+U*.06,zt+.15,.45],.032,le),rs(O,[Me-U*.75,4.35,0],[pe+U*.06,zt+.15,-.45],.032,le),St(O,new wt(.24,.26,.06,24),le,[Me,.03,0]);for(let ve=0;ve<6;ve++)St(O,new wt(.02,.02,.04,6),y,[Me+vi(ve*pn/3)*.2,.075,Xl(ve*pn/3)*.2])}let q=[];[-13.5,-12.4,-10.8,-3.4,-2.2,-.6,8.6,11.9,13].forEach((U,O)=>{let pe=new ca({skin:["#c98e6b","#6d4630","#e8bd9c","#8d5b3e","#dba583","#5a3a28"][O%6],fur:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][O%7],furLen:0,plain:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][O%7],short:["#2b2f36","#5f5a4a","#343d4c","#6a6258"][O%4],seed:O*1.7,tall:.93+O*37%10/70}),le=rM(O),de=new ft;de.position.set(0,0,0),pe.b[2].add(de),St(de,le.f,pe.parts[0].material.userData.vc||(pe.parts[0].material.userData.vc=Object.assign(pe.parts[0].material.clone(),{vertexColors:!0,onBeforeCompile:()=>{},customProgramCacheKey:()=>"fh"}))),St(de,le.h,Ee("#ffffff",.75,{vertexColors:!0}));for(let ee of[-1,1])St(de,new Wt(.0185,14,10),Sn("#f1ede6",.15),[ee*.043,.157,.103],[0,0,0],1,!1),St(de,new Wt(.0095,12,8),Sn(O%3?"#2a1a10":"#3f5a6a",.1),[ee*.043,.157,.1135],[0,0,0],1,!1);pe.root.position.set(U,0,-10.15-O*29%10/16),pe.root.rotation.y=-U*.02+(O*13%7-3)*.08,pe.kind=O%4,a.add(pe.root),q.push(pe)});let Ae={scene:e,mesh:St,tube:rs,fence:I,bench:z,wood:L,iron:P,steel:y,detN:p,det:v,n1:m,n2:S,n3:g,R:Ut,rr:xt,pick:mg,HX:yn,HL:is,HW:Ls,canvasNoise:xu},Y={park:{make:G,sun:[-.56,.62,.55],col:"#ffd9a6",int:3.9,env:.8,ex:1,fog:["#c2c8bf",38,190],sky:{lo:[.78,.8,.78],hi:[.16,.34,.66],glow:[1,.82,.58],gnd:[.17,.2,.11],cl:1,st:0},court:{outer:"#77746e",area:"#59666c",key:"#8d4636",line:"#e2dfd4",base:[104,100,94],wear:1,cracks:9,oil:5}},beach:{make:()=>ug(Ae),sun:[-.66,.42,.52],col:"#ffb877",int:4.2,env:.85,ex:1,fog:["#f0b98e",50,230],sky:{lo:[1.02,.6,.36],hi:[.2,.3,.6],glow:[1.3,.62,.3],gnd:[.55,.4,.26],cl:.75,st:0,vs:[.42,.07,-.9]},court:{outer:"#c9b48d",area:"#2b8488",key:"#d9663f",line:"#f4ecd8",base:[196,178,140],wear:.75,cracks:3,oil:1}},roof:{make:()=>fg(Ae),sun:[-.34,.84,.42],col:"#e4ecff",int:4.2,env:.85,ex:1.25,fog:["#1c1a26",60,260],sky:{lo:[.2,.12,.13],hi:[.012,.016,.04],glow:[.3,.16,.12],gnd:[.02,.02,.03],cl:.12,st:1},court:{outer:"#4a4c50",area:"#2c3036",key:"#8e1f2c",line:"#e9e6dd",base:[84,86,90],wear:.7,cracks:4,oil:4}},arena:{make:()=>dg(Ae),sun:[-.26,.9,.36],col:"#fff3df",int:3.6,env:.75,ex:1,fog:["#0c0e13",45,130],sky:{flat:[.012,.014,.02]},court:{outer:"#16305f",area:"#d6a468",key:"#1a4591",line:"#fbf8f0",base:[214,164,104],wear:0,cracks:0,oil:0,wood:1,logo:"MASCOTBALL"},rough:.3},snow:{make:()=>pg(Ae,c.park||(c.park=G()),l),sun:[-.5,.6,.6],col:"#eaf1ff",int:2.1,env:1.15,ex:.92,fog:["#ccd5de",26,120],sky:{lo:[.84,.87,.9],hi:[.56,.63,.72],glow:[.9,.92,.95],gnd:[.8,.84,.9],cl:1.5,st:0},court:{outer:"#8b8f93",area:"#5d6f80",key:"#7c4038",line:"#f0f2f2",base:[116,118,120],wear:.9,cracks:7,oil:2,snow:1}}};function xe(U){let O=Y[U]||Y.park;if(Y[U]||(U="park"),f===U)return;let pe=s.uniforms,le=O.sky;Nd.set(...O.sun).normalize(),pe.fla.value.set(...le.flat||[-1,0,0]),le.flat||(pe.lo.value.set(...le.lo),pe.hi.value.set(...le.hi),pe.glow.value.set(...le.glow),pe.gnd.value.set(...le.gnd),pe.cl.value=le.cl,pe.st.value=le.st,pe.vs.value.set(...le.vs||O.sun).normalize()),o.position.copy(Nd).multiplyScalar(40),o.color.set(O.col),o.intensity=O.int,e.fog=new Ha(...O.fog),c[U]||(c[U]=O.make());for(let de in c){let ee=c[de].g;ee.parent!==e&&e.add(ee),ee.visible=de===U||U==="snow"&&de==="park"}if(l.hide.forEach(de=>de.visible=U!=="snow"),l.ground&&(l.ground.material=U==="snow"?c.snow.ground:l.grass),!u[U]){let de=new Yi;c[U].env?c[U].env(de):de.add(r.clone()),u[U]=new Lr(n).fromScene(de,0,.1,400).texture}e.environment=u[U],e.environmentIntensity=O.env,c[U].court=c[U].court||E(O.court),x.map=c[U].court,x.roughness=O.rough||.88,x.normalScale.setScalar(O.court.wood?.06:.75),M.value=O.court.wood?0:1,x.needsUpdate=!0,f=U,Pe.ex=O.ex,Re(d)}let Re=U=>{d=U,h.grass&&(h.grass.count=[1200,2800,5200][U],h.kinds.forEach(pe=>pe.leaf.setDrawRange(0,Math.round(pe.leaf.index.count/6*[.58,.8,1][U])*6)));for(let pe in c)c[pe].detail?.(U);q.forEach((pe,le)=>pe.root.visible=U>0||le%2===0);let O=[1024,2048,4096][U];o.shadow.mapSize.x!==O&&(o.shadow.mapSize.set(O,O),o.shadow.map?.dispose(),o.shadow.map=null)},Pe={nets:V,fans:q,sun:o,sky:r,detail:Re,setPlace:xe,ex:1,get place(){return f},tick(U,O,pe,le){c[f]?.tick?.(U,O,pe),V.forEach(de=>{de.k=Math.max(0,(de.k||0)-O*1.9);let ee=de.k;de.scale.set(1-ee*.2*vi(ee*11),1+ee*.4*Math.abs(Xl(ee*9)),1-ee*.2*vi(ee*11)),de.rotation.z=ee*.1*vi(ee*17)}),q.forEach((de,ee)=>{if(!de.root.visible)return;let te=pe>.25+ee*7%5*.1;de.pose({cheer:te&&ee%3!==2,hold:!te&&de.kind===1,look:0,sw:0},O,U+ee*2.1),de.b[2].rotation.y=Kh.clamp(Math.atan2(le-de.root.position.x,6),-.9,.9)*.8,te&&ee%3===0?de.root.position.y=Math.abs(vi(U*7+ee))*.12:de.root.position.y=0})}};return xe(i),Pe}function xg(n){let e=aa(256,21),t=1024,i=512,s=(l,c)=>{let u=l/t*pn*2,f=c/i*pn,d=Xl(u)*vi(f),m=Xl(f),S=vi(u)*vi(f);return Math.min(Math.abs(d),Math.abs(m),Math.abs(Math.abs(d)-.66)*1.3)},r=(l,c)=>{let u=Math.max(.15,vi(c/i*pn)),f=l*u/5.2,d=c/5.2,m=Math.floor(d)%2*.5,S=(f+m)%1-.5,g=d%1-.5;return Math.max(0,1-(S*S+g*g)*5)},o=xu(t,i,(l,c)=>{if(s(l,c)<.018)return[24,18,16];let f=.8+e(l/18,c/18)*.22+r(l,c)*.12;return[178*f,84*f,38*f]}),a=Ur(t,i,(l,c)=>{let u=s(l,c);return u<.026?-.9*(1-u/.026):r(l,c)*.42},1.4),h=new Mt(new Wt(n,40,28),new Mn({map:o,normalMap:a,roughness:.62}));return h.castShadow=!0,h}var gu,Ud={};function vg(n){if(Ud[n]){let d=Ud[n];return d.open(0),d.rotation.set(0,0,0),d.position.set(0,0,0),d.scale.set(1,1,1),d}let e=Ud[n]=new ft,t=aa(64,31);gu=gu||xu(512,512,(d,m)=>{let S=vi(m*.16+t(d/60,m/14)*7)*.5+.5,g=t(d/2.5,m*1.3),p=.66+S*.18+g*.2;return[196*p,152*p,102*p]});let i=1.75,s=3.55,r=1.4,o=n==="street",a=o?Ee("#ffffff",.82,{map:gu}):Pt(Ee(n==="arena"?"#1b1d20":"#4a0f1a",.55),{scale:110,bump:.8,tone:.15,key:"pl"}),h=o?Ee("#d3b48a",.85,{map:gu}):n==="arena"?Ee("#c3c7ca",.3,{metalness:.9}):Sn("#c8962e",.25,{metalness:1}),l=Ee(o?"#6b4c2f":"#232323",.95),c=Ee("#8c9194",.4,{metalness:.9}),u=(d,m,S,g,p=[0,0,0])=>{let v=new ft;if(v.position.set(...g),v.rotation.set(...p),d.add(v),o){let b=Math.round(S/.29);for(let _=0;_<b;_++)St(v,new ot(m-.012,S/b-.016,.05),a,[0,-S/2+(_+.5)*S/b,0],[0,0,0],[1,1,1+_*7%3*.12]);for(let _ of[-1,1])St(v,new ot(.15,S,.045),h,[_*(m/2-.085),0,.045]);St(v,new ot(.14,Math.hypot(m-.3,S-.5),.04),h,[0,0,.043],[0,0,Math.atan2(m-.3,S-.5)]);for(let _ of[-1,1])for(let w=0;w<5;w++)St(v,new Wt(.013,8,6),c,[_*(m/2-.085),-S/2+.2+w*(S-.4)/4,.07],[0,0,0],1,!1)}else{St(v,new ot(m,S,.05),a);for(let b of[-1,1]){St(v,new ot(.05,S,.07),h,[b*(m/2-.02),0,0]),St(v,new ot(m,.05,.07),h,[0,b*(S/2-.02),0]);for(let _ of[-1,1])St(v,new Wt(.06,18,12),h,[b*(m/2-.02),_*(S/2-.02),.015])}St(v,new ot(Math.min(.24,m*.3),.17,.03),h,[0,-.15,.035]),St(v,new bn(.045,.01,8,20),c,[0,-.15,.06])}return v};u(e,i,s,[0,s/2,-r/2],[0,pn,0]),u(e,r,s,[-i/2,s/2,0],[0,-pn/2,0]),u(e,r,s,[i/2,s/2,0],[0,pn/2,0]),St(e,new ot(i+.08,.1,r+.08),o?a:h,[0,s+.03,0]),St(e,new ot(i+.08,.12,r+.08),o?a:h,[0,.06,0]),St(e,new ot(i-.1,s-.1,.02),l,[0,s/2,-r/2+.06]),e.doors=[-1,1].map(d=>{let m=new ft;return m.position.set(d*i/2,s/2,r/2),e.add(m),u(m,i/2,s-.06,[-d*i/4,0,0]),m});let f=Qt(512,256,(d,m,S)=>{d.clearRect(0,0,m,S),d.fillStyle=o?"rgba(30,24,20,.85)":"rgba(240,238,230,.92)",d.textAlign="center",d.font='800 92px "Barlow Condensed","Arial Narrow",Arial',d.fillText("MASCOT",m/2,100),d.font='700 46px "Barlow Condensed","Arial Narrow",Arial',d.fillText("THIS WAY UP",m/2,160),d.fillRect(m/2-90,186,60,8),d.fillRect(m/2+30,186,60,8)});return St(e.doors[0],new Bt(.62,.31),Ee("#fff",.9,{map:f,transparent:!0,depthWrite:!1}),[i/4,.62,o?.075:.03],[0,0,0],1,!1),e.open=d=>{e.doors[0].rotation.y=-d*2.05,e.doors[1].rotation.y=d*2.05},e}var oM=`precision highp float;varying vec2 uv0;uniform sampler2D tc;uniform highp sampler2D td;uniform vec2 px;uniform float nr,fr,foc,amt,ex,asp,tf,tm;
float lz(vec2 u){float z=texture2D(td,u).r*2.-1.;return 2.*nr*fr/(fr+nr-z*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float coc(float z){return clamp((z-foc-3.2)/(z*.55),0.,1.)*amt;}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){float z=lz(uv0),c=coc(z),r0=ign(gl_FragCoord.xy)*6.2832;vec3 col=min(texture2D(tc,uv0).rgb,vec3(12.));float W=1.;
 if(c>.4)for(int i=0;i<26;i++){float f=sqrt((float(i)+.5)/26.),a=float(i)*2.39996+r0*.15;vec2 o=vec2(cos(a),sin(a))*f*c;vec2 u=uv0+o*px;float zz=lz(u),w=step(f*c*.8,coc(zz)+.01)*step(z*.75,zz+.6);vec3 s=min(texture2D(tc,u).rgb,vec3(9.));w*=1.+dot(s,vec3(.33))*.25;col+=s*w;W+=w;}
 col/=W;
 if(c<2.&&z<60.){float o=0.,rad=.42/(z*tf);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996+r0;vec2 u=uv0+vec2(cos(a)/asp,sin(a))*f*rad;float d=z-lz(u);o+=smoothstep(.015,.12,d)*(1.-smoothstep(.45,1.1,d));}col*=1.-o/12.*.72;}
 col*=ex;col=aces(col);col=pow(col,vec3(.4545));col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.06);vec2 q=uv0-.5;col*=1.-dot(q,q)*.42;col+=(ign(gl_FragCoord.xy+tm)-.5)*.022;gl_FragColor=vec4(col,1.);}`,vu=class{constructor(e,t,i=1,s=!0){this.scale=i,this.auto=s,this.fps=0,this.gl=new ea({canvas:e,antialias:!0,powerPreference:"high-performance"});let r=this.gl;r.shadowMap.enabled=!0,r.shadowMap.type=so,r.toneMapping=ao,r.toneMappingExposure=1.05,this.q=t,this.u={tc:{value:null},td:{value:null},px:{value:new be},nr:{value:.5},fr:{value:400},foc:{value:10},amt:{value:8},ex:{value:1.65},asp:{value:1},tf:{value:1},tm:{value:0}},this.qs=new Yi,this.qs.add(new Mt(new Bt(2,2),new Gn({uniforms:this.u,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:oM,depthTest:!1,depthWrite:!1,toneMapped:!1}))),this.qc=new no(-1,1,1,-1,0,1),this.slow=0,this.n=0}ratio(e=this.scale){let t=Math.min(devicePixelRatio||1,2)*e,i=this.gl.getContext(),s=Math.min(8192,i.getParameter(i.MAX_RENDERBUFFER_SIZE));return Math.min(t,Math.sqrt(332e5/(this.w*this.h)),s/this.w,s/this.h)}pixels(e){let t=this.ratio(e);return[Math.round(this.w*t),Math.round(this.h*t),t<Math.min(devicePixelRatio||1,2)*e-.001]}size(e,t){this.w=e,this.h=t;let i=this.ratio();this.gl.setPixelRatio(i),this.gl.setSize(e,t,!1);let s=e*i|0,r=t*i|0,o=s*r;this.rt?.depthTexture?.dispose(),this.rt?.dispose(),this.rt=null,this.q>0&&(this.rt=new ci(s,r,{type:Oi,samples:o>9e6?0:o>5e6||this.q===1?2:4,depthTexture:new ms(s,r,Ui)}),this.u.tc.value=this.rt.texture,this.u.td.value=this.rt.depthTexture,this.u.px.value.set(1/s,1/r),this.blur=r/900)}render(e,t,i,s=8){if(!this.skip)if(this.gl.info.autoReset=!1,this.gl.info.reset(),this.rt){let r=this.u;r.foc.value=i,r.amt.value=s*this.blur,r.nr.value=t.near,r.fr.value=t.far,r.asp.value=this.w/this.h,r.tf.value=Math.tan(t.fov*Math.PI/360)*2,r.tm.value=(r.tm.value+5.3)%61,this.gl.setRenderTarget(this.rt),this.gl.render(e,t),this.gl.setRenderTarget(null),this.gl.render(this.qs,this.qc)}else this.gl.render(e,t)}pace(e){if(e>.2||(this.n++,this.slow+=e,this.n<50))return!1;let t=this.slow/this.n;return this.n=this.slow=0,this.fps=1/t,this.auto&&t>.03&&(this.q>0||this.scale>.7)?(this.q>0?this.q--:this.scale=Math.max(.5,this.scale-.2),this.q===0&&(this.scale=Math.min(this.scale,.8)),this.size(this.w,this.h),!0):!1}};var aM="bfe9c5e75a85c78281efa212",lM="134bd0e91c7e749caf3485562dd5d3d1673d3fff03c178abdfd313ac7f23aff5";var _g=[],bg=[];{let n=2,e=0,t=i=>(i-Math.floor(i))*4294967296|0;for(;e<64;){let i=!0;for(let s=2;s*s<=n;s++)if(n%s===0){i=!1;break}i&&(e<8&&bg.push(t(Math.sqrt(n))),_g.push(t(Math.cbrt(n))),e++),n++}}var _o=new Int32Array(64);function yg(n){let e=n.length,t=((e+8>>6)+1)*64,i=new Uint8Array(t);i.set(n),i[e]=128;let s=new DataView(i.buffer);s.setUint32(t-4,e*8),s.setUint32(t-8,Math.floor(e/536870912));let r=bg.slice();for(let h=0;h<t;h+=64){for(let p=0;p<16;p++)_o[p]=s.getInt32(h+p*4);for(let p=16;p<64;p++){let v=_o[p-15],b=_o[p-2];_o[p]=_o[p-16]+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)+_o[p-7]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0}let[l,c,u,f,d,m,S,g]=r;for(let p=0;p<64;p++){let v=g+((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))+(d&m^~d&S)+_g[p]+_o[p]|0,b=((l>>>2|l<<30)^(l>>>13|l<<19)^(l>>>22|l<<10))+(l&c^l&u^c&u)|0;g=S,S=m,m=d,d=f+v|0,f=u,u=c,c=l,l=v+b|0}[l,c,u,f,d,m,S,g].forEach((p,v)=>r[v]=r[v]+p|0)}let o=new Uint8Array(32),a=new DataView(o.buffer);return r.forEach((h,l)=>a.setInt32(l*4,h)),o}var cM=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join("");async function hM(n,e=aM){let t=new TextEncoder,i=t.encode(e),s=yg(t.encode(e+"\0"+n)),r=new Uint8Array(32+i.length);r.set(i,32);for(let o=0;o<3e4;o++)r.set(s),s=yg(r),o%600===599&&await new Promise(a=>setTimeout(a,0));return cM(s)}var uM=(n,e)=>{n=String(n),e=String(e);let t=n.length^e.length;for(let i=0;i<Math.max(n.length,e.length);i++)t|=(n.charCodeAt(i)||0)^(e.charCodeAt(i)||0);return t===0},Mg=async n=>typeof n=="string"&&n.length<200&&uM(await hM(n),lM);var Je={on:!1,pw:"",page:"items",inf:!1,green:!1,god:!1,freeze:!1,spd:1,time:1,zoom:1,info:!1,auto:!1,force:"",foes:["","",""],foeLvl:0,diff:"pro",srv:null,msg:""},fM=JSON.parse(JSON.stringify(pi));function Sg(n){let{$:e,esc:t}=n,i=0,s=0,r=0,o="",a=(x,T,y)=>`<div class="seg" id="${x}">${T.map(([A,I])=>`<button id="${x}-${A}" data-v="${A}" aria-pressed="${A===y}">${I}</button>`).join("")}</div>`,h=(x,T,y="")=>`<label class="sw" for="d-${x}"><span>${T}${y?`<small>${y}</small>`:""}</span><input type="checkbox" role="switch" id="d-${x}" data-sw="${x}" ${Je[x]?"checked":""}></label>`,l=(x,T,y,A,I,L,P)=>`<div class="row"><label for="d-${x}">${T} <span id="dv-${x}">${P(y)}</span></label><input type="range" id="d-${x}" min="${A}" max="${I}" step="${L}" value="${y}"></div>`,c=(x,T,y="")=>`<button class="alt" id="b-${x}" data-do="${x}" ${y}>${T}</button>`,u=x=>`<div class="dgrid">${x}</div>`,f=(x,T,y)=>`<option value="${x}" ${x===y?"selected":""}>${T}</option>`,d=hi.slice().sort((x,T)=>x.name.localeCompare(T.name));function m(x=""){n.panel(`<h2>Developer menu</h2><form id="dform"><label for="dpw">Password</label><input id="dpw" type="password" autocomplete="off" autocapitalize="off" spellcheck="false">${x?`<p class="err" role="alert">${x}</p>`:""}<button class="go" id="dgo">Unlock</button></form><button class="alt" id="dback" style="margin-top:10px">Back to settings</button>`,"dpw"),e("dback").onclick=n.settings,e("dform").onsubmit=async T=>{T.preventDefault();let y=e("dpw").value,A=Date.now();if(A<s)return m(`Too many tries. Wait ${Math.ceil((s-A)/1e3)} seconds.`);e("dgo").disabled=!0,e("dgo").textContent="Checking",await Mg(y)?(i=0,Je.on=!0,Je.pw=y,n.sfx.click(),n.attach(),g()):(++i>=5&&(i=0,s=Date.now()+6e4),e("dpw")&&m("That password is not right."))}}let S={items(){let x=n.sv;return`<h3>Coins and rolls</h3><div class="join"><input id="d-coins" type="number" min="0" max="9999999" value="${x.coins}" aria-label="Coins" style="text-transform:none;letter-spacing:0">${c("coins","Set coins")}</div>${u(c("c1","+1,000")+c("c2","+10,000")+c("crates","+5 free crates")+c("packs","+5 free packs"))}
    <div class="row"><label for="d-force">Next roll gives</label><select id="d-force">${f("","Normal odds",Je.force)}${ji.map(T=>f(T,ui[T][0],Je.force)).join("")}</select></div>
    <h3>Unlocks</h3>${u(c("allm","Unlock all mascots")+c("maxm","Max every level")+c("alla","Unlock all animations")+c("nonea","Lock animations"))}
    <div class="two" style="margin:0 0 10px"><select id="d-who" aria-label="Mascot">${d.map(T=>f(T.id,T.name+(x.own[T.id]?` (${x.own[T.id]})`:""),n.sel)).join("")}</select><select id="d-lvl" aria-label="Level">${[1,2,3,4,5].map(T=>f(T,"Level "+T,1)).join("")}</select></div>${u(c("give","Give mascot")+c("take","Take away"))}
    <h3>Save file</h3><textarea id="d-save" rows="3" aria-label="Save text" spellcheck="false" placeholder="Paste a save here to load it"></textarea>${u(c("exp","Show my save")+c("imp","Load this save"))}${c("wipe",o==="wipe"?"Tap again to erase everything":"Erase all progress")}`},match(){let x=n.M&&!n.net;return`${n.net?'<p class="err">These tools are off in online matches. The server runs those.</p>':""}<h3>Your player</h3>${h("green","Green every shot")}${h("inf","Power always ready")}${h("god","Cannot be knocked down")}${l("spd","Player speed",Je.spd,.5,3,.1,T=>T+"x")}
    <h3>Match</h3>${h("freeze","Freeze opponents")}${h("auto","Computer plays your team","Starts with the next match. No coins.")}${h("info","Show debug numbers")}${l("time","Game speed",Je.time,.1,3,.1,T=>T+"x")}${l("zoom","Camera zoom",Je.zoom,.5,2.5,.1,T=>T+"x")}
    ${x?u(c("ball","Give me the ball")+c("fill","Fill my power")+c("us","+3 for blue")+c("them","+3 for red")+c("zero","Reset score")+c("t30","+30 seconds")+c("t5","5 seconds left")+c("down","Knock red down")+c("cel","Celebrate")+c("end","End match")):'<p class="note" style="margin-bottom:12px">Pause a solo match and open this menu to change the score, clock and ball.</p>'}
    <h3>Next opponents</h3><div class="three">${[0,1,2].map(T=>`<select id="d-f${T}" data-foe="${T}" aria-label="Opponent ${T+1}">${f("","Random",Je.foes[T])}${d.map(y=>f(y.id,y.name,Je.foes[T])).join("")}</select>`).join("")}</div><div class="row"><label for="d-flvl">Opponent level</label><select id="d-flvl">${f(0,"From difficulty",Je.foeLvl)}${[1,2,3,4,5].map(T=>f(T,"Level "+T,Je.foeLvl)).join("")}</select></div>`},ai(){let x=pi[Je.diff],T=y=>Math.round(y*100)+"%";return`<p>Tune how the computer plays. Changes last until the page is reloaded and only affect solo matches.</p>${a("d-diff",Object.entries(pi).map(([y,A])=>[y,A.n]),Je.diff)}<div style="height:14px"></div>
    ${l("a_green","Greens when open",x.green,0,1,.01,T)}${l("a_slop","How far off misses are",x.slop,.02,.5,.005,y=>y.toFixed(3))}${l("a_spd","Running speed",x.spd,.5,1.5,.01,T)}${l("a_react","Jumps to block",x.react,0,1.5,.05,T)}${l("a_steal","Steal attempts",x.steal,0,2,.05,T)}${l("a_dr","Dribble moves",x.dr,0,3,.05,T)}${l("a_fool","Dribbles fool you",x.fool,0,1.5,.05,T)}${l("a_pw","Uses powers",x.pw,0,3,.05,T)}${l("a_lvl","Mascot level",x.lvl,1,5,1,y=>y)}${l("a_win","Coins for a win",x.win,0,2e3,10,y=>y)}
    ${u(c("aireset","Reset "+x.n)+c("aitext","Show as text"))}<textarea id="d-ai" rows="4" aria-label="Difficulty numbers" spellcheck="false" hidden></textarea>`},online(){if(!n.hasNet)return"<p>This copy of the game has no server. Open the menu on your hosted site to see rooms and players.</p>";let x=Je.srv;if(!x)return`<p>${t(Je.msg||"Connecting to the server.")}</p>`;let T=x.up>3600?Math.floor(x.up/3600)+" h "+Math.floor(x.up%3600/60)+" min":Math.floor(x.up/60)+" min";return`<p><b>${x.online}</b> connected, <b>${x.rooms.length}</b> rooms. Running for ${T}, using ${x.mem} MB. Each update takes ${x.cost} ms of 16.7.</p><label for="d-say">Message to everyone</label><div class="join"><input id="d-say" maxlength="160" style="text-transform:none;letter-spacing:0" value="${t(e("d-say")?.value||"")}">${c("say","Send")}</div>
    <h3>Rooms</h3>${x.rooms.length?x.rooms.map(y=>`<div class="rm"><b>${t(y.code)}</b> ${y.size} v ${y.size}, ${y.pub?"public":"private"}${y.live?`, ${y.score.join(" to ")}, ${y.time} s left`:", waiting"}${y.players.map(A=>`<div><span>${t(A.name)} <small>${t(vn[A.id]?.name||"")}, ${A.team?"red":"blue"}</small></span><button class="alt" data-op="kick" data-sid="${t(A.sid)}">Remove</button></div>`).join("")}<div class="dgrid" style="margin:8px 0 0">${y.live?`<button class="alt" data-op="time" data-code="${t(y.code)}" data-add="60">+60 seconds</button><button class="alt" data-op="end" data-code="${t(y.code)}">End match</button>`:""}<button class="alt" data-op="close" data-code="${t(y.code)}">Close room</button></div></div>`).join(""):"<p>Nobody is in a room right now.</p>"}`}};function g(x){if(!Je.on)return m();clearInterval(r),n.panel(`<h2>Developer menu</h2>${a("dpage",[["items","Items"],["match","Match"],["ai","AI"],["online","Online"]],Je.page)}<div id="dbody">${S[Je.page]()}</div><button class="go" id="ddone" style="margin-top:16px">Done</button><button class="alt" id="dback" style="margin-top:10px">Back to settings</button>`,x||"dpage-"+Je.page),e("ddone").onclick=n.close,e("dback").onclick=n.settings,e("dpage").onclick=T=>{let y=T.target.closest("button");y&&(Je.page=y.dataset.v,o="",n.sfx.click(),n.top(),g())},_(),Je.page==="online"&&n.hasNet&&(v(),r=setInterval(()=>{if(!e("dpage")||Je.page!=="online")return clearInterval(r);v()},2500))}let p=()=>{let x=document.activeElement?.id,T=x==="d-say"?e(x).selectionStart:0;e("dbody").innerHTML=S[Je.page](),_(),x&&e(x)&&(e(x).focus({preventScroll:!0}),x==="d-say"&&e(x).setSelectionRange(T,T))};async function v(x="status",T={}){let y=await n.ask(x,T);y&&y.ok?Je.srv=y.status:(Je.srv=null,Je.msg=y&&y.wait?"The server has locked sign-in for a minute after too many wrong passwords.":"The server did not accept the password. It may have its own set in DEV_PASSWORD."),e("dbody")&&Je.page==="online"&&p()}let b=x=>n.toast(x);function _(){let x=e("dbody");x.querySelectorAll("[data-sw]").forEach(A=>A.onchange=()=>{Je[A.dataset.sw]=A.checked,n.sfx.click(),n.info()});let T=(A,I)=>{let L=e("d-"+A);L&&(L.oninput=()=>I(+L.value,P=>e("dv-"+A).textContent=P))};for(let A of["spd","time","zoom"])T(A,(I,L)=>{Je[A]=I,L(I+"x")});let y=A=>Math.round(A*100)+"%";for(let A of["green","slop","spd","react","steal","dr","fool","pw","lvl","win"])T("a_"+A,(I,L)=>{pi[Je.diff][A]=I,L(A==="slop"?I.toFixed(3):A==="lvl"||A==="win"?I:y(I))});e("d-diff")&&(e("d-diff").onclick=A=>{let I=A.target.closest("button");I&&(Je.diff=I.dataset.v,n.sfx.click(),p())}),e("d-force")&&(e("d-force").onchange=A=>{Je.force=A.target.value}),x.querySelectorAll("[data-foe]").forEach(A=>A.onchange=()=>{Je.foes[+A.dataset.foe]=A.value}),e("d-flvl")&&(e("d-flvl").onchange=A=>{Je.foeLvl=+A.target.value}),x.querySelectorAll("[data-op]").forEach(A=>A.onclick=()=>{n.sfx.click(),v(A.dataset.op,{sid:A.dataset.sid,code:A.dataset.code,add:+A.dataset.add||0})}),x.querySelectorAll("[data-do]").forEach(A=>A.onclick=()=>{n.sfx.click(),w(A.dataset.do)})}function w(x){let T=n.sv,y=n.M,A=y&&y.teams[0][Math.max(0,y.ctl[0])],I=L=>{n.changed(),b(L),p()};if(x!=="wipe"&&(o=""),x==="coins")T.coins=Math.max(0,Math.min(9999999,Math.round(+e("d-coins").value||0))),I("Coins set to "+T.coins);else if(x==="c1"||x==="c2")T.coins+=x==="c1"?1e3:1e4,I("You have "+T.coins+" coins");else if(x==="crates")T.free+=5,I(T.free+" free crates");else if(x==="packs")T.fp+=5,I(T.fp+" free packs");else if(x==="allm")hi.forEach(L=>T.own[L.id]=T.own[L.id]||1),I("All "+hi.length+" mascots unlocked");else if(x==="maxm"){for(let L in T.own)T.own[L]=5;I("Every mascot you own is level 5")}else if(x==="alla")T.an=n.allAnims(),I("All animations unlocked");else if(x==="nonea")T.an=["base","one","two","pump"],T.load={js:"base",open:"one",traf:"two",cel:"pump"},I("Back to the starting animations");else if(x==="give"){let L=e("d-who").value;T.own[L]=+e("d-lvl").value,T.team.length<3&&!T.team.includes(L)&&T.team.push(L),I(vn[L].name+" is level "+T.own[L])}else if(x==="take"){let L=e("d-who").value;delete T.own[L],T.team=T.team.filter(P=>P!==L),I(vn[L].name+" removed")}else if(x==="exp"){let L=e("d-save");L.value=JSON.stringify(T),L.focus(),L.select(),navigator.clipboard?.writeText(L.value).then(()=>b("Copied"),()=>b("Select the text and copy it"))}else if(x==="imp")try{let L=JSON.parse(e("d-save").value);if(!L||typeof L!="object"||!L.own)throw 0;n.load(L),I("Save loaded")}catch{b("That is not a Mascotball save")}else if(x==="wipe"){if(o!=="wipe"){o="wipe",p();return}o="",n.wipe(),I("Progress erased")}else if(x==="aireset")Object.assign(pi[Je.diff],fM[Je.diff]),p();else if(x==="aitext"){let L=e("d-ai");L.hidden=!1,L.value=Object.entries(pi).map(([P,z])=>P+": "+JSON.stringify(z)).join(`
`),L.focus(),L.select(),navigator.clipboard?.writeText(L.value).then(()=>b("Copied"),()=>{})}else if(x==="say"){let L=e("d-say").value.trim();L&&(e("d-say").value="",v("say",{text:L}))}else y&&!n.net&&(x==="ball"?(B0(y,A),b("You have the ball")):x==="fill"?(A.cd=0,A.m.id==="slack"&&(A.spins=ns.uses),b("Power ready")):x==="us"||x==="them"?(y.score[x==="us"?0:1]+=3,b(y.score.join(" to "))):x==="zero"?(y.score=[0,0],b("Score reset")):x==="t30"?(y.time+=30,b(Math.ceil(y.time)+" seconds left")):x==="t5"?(y.time=5,b("5 seconds left")):x==="down"?(z0(y,1),b("Red is down")):x==="cel"?(A.fx.cel=1.85,b("Celebrating")):x==="end"&&(n.close(),n.resume(),y.ph="over"))}let E=0;function M(x){let T=e("dbg");if(T.hidden=!(Je.on&&Je.info),T.hidden||(E+=x)<.2)return;E=0;let y=n.M,A=n.view.gl.info,I=[`${Math.round(n.view.fps)} FPS, ${n.view.gl.domElement.width} x ${n.view.gl.domElement.height}, quality ${n.view.q}`,`${A.render.calls} draw calls, ${(A.render.triangles/1e6).toFixed(2)}M triangles, ${A.memory.textures} textures, ${A.programs.length} shaders`];if(y){let L=y.b;I.push(`${y.ph} ${y.time.toFixed(1)} s, ball ${L.x.toFixed(1)} ${L.y.toFixed(1)} ${L.z.toFixed(1)}, held by ${L.own?L.own.m.name:"nobody"}`),y.pl.forEach(P=>{let z=hu(y,P);I.push(`${P.team?"R":"B"} ${P.m.name}: ${P.x.toFixed(1)} ${P.z.toFixed(1)}, speed ${Math.hypot(P.vx,P.vz).toFixed(1)}, power ${P.cd.toFixed(1)} s, ${oa[z.z].n} window ${z.w.toFixed(3)}, guarded ${Math.round(z.con*100)}%`)})}T.textContent=I.join(`
`)}return{show:g,info:M,login:()=>n.ask("login",{pw:Je.pw})}}var $l=420,kt=Math.random,yu=class{constructor(e,t){let i=this.g=new qt;this.p=new Float32Array($l*3),this.a=new Float32Array($l*4),this.s=new Float32Array($l*2),i.setAttribute("position",new Kt(this.p,3)),i.setAttribute("tint",new Kt(this.a,4)),i.setAttribute("sz",new Kt(this.s,2)),this.m=new Gn({transparent:!0,depthWrite:!1,blending:t?gl:Cr,uniforms:{h:{value:800}},vertexShader:"attribute vec4 tint;attribute vec2 sz;uniform float h;varying vec4 c;varying float r;void main(){c=tint;r=sz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz.x*h*projectionMatrix[1][1]*.5/-m.z,900.);}",fragmentShader:`varying vec4 c;varying float r;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 q=gl_PointCoord*2.-1.;float a=cos(r),b=sin(r);vec2 u=mat2(a,b,-b,a)*q;float k=n(u*2.+r*9.)*.55+n(u*4.6+r*3.)*.3+n(u*10.)*.15;float d=length(q);float o=smoothstep(1.,.1,d+(k-.5)*.9)*c.a;if(o<.004)discard;vec3 col=c.rgb*(${t?"1.":".62+.55*k-.28*q.y"});gl_FragColor=vec4(col,o);${t?"":`
#include <tonemapping_fragment>
#include <colorspace_fragment>`}}`});let s=this.o=new Qr(i,this.m);s.frustumCulled=!1,s.renderOrder=4,e.add(s),this.l=Array.from({length:$l},()=>({t:0,d:1})),this.i=0}emit(e,t,i,s){let r=this.l[this.i];this.i=(this.i+1)%$l;let o=s.v||0,a=kt()*6.28,h=kt()*2-1,l=Math.sqrt(1-h*h);Object.assign(r,{x:e,y:t,z:i,vx:Math.cos(a)*l*o*kt()+(s.vx||0),vy:h*o*kt()+(s.vy||0),vz:Math.sin(a)*l*o*kt()+(s.vz||0),t:s.life*(.7+kt()*.6),g:s.g||0,drag:s.drag??1.5,s0:s.s0*(.7+kt()*.6),s1:s.s1*(.7+kt()*.6),c:s.c,al:s.al??.5,r:kt()*6,rv:(kt()-.5)*1.2}),r.d=r.t}tick(e,t){this.m.uniforms.h.value=t,this.l.forEach((i,s)=>{let r=0;if(i.t>0){i.t-=e;let o=Math.exp(-i.drag*e);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*e,i.x+=i.vx*e,i.y=Math.max(.03,i.y+i.vy*e),i.z+=i.vz*e,i.r+=i.rv*e;let a=1-Math.max(0,i.t)/i.d;r=i.al*Math.min(1,a*9)*(1-a)**1.2,this.p[s*3]=i.x,this.p[s*3+1]=i.y,this.p[s*3+2]=i.z,this.s[s*2]=(i.s0+(i.s1-i.s0)*Math.sqrt(a))*2,this.s[s*2+1]=i.r;let h=i.c;this.a[s*4]=h[0],this.a[s*4+1]=h[1],this.a[s*4+2]=h[2]}else this.s[s*2]=0;this.a[s*4+3]=r});for(let i in this.g.attributes)this.g.attributes[i].needsUpdate=!0}},Od=110,fa=new Jt,Bd=class{constructor(e){let t=new Bt(.15,.1,4,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r)/.075;i.setY(r,i.getY(r)*(1-o*o*.92)),i.setZ(r,Math.abs(i.getY(r))*.5+o*o*.02)}t.computeVertexNormals(),this.m=new Cn(t,new Mn({roughness:.75,side:fn}),Od),this.m.frustumCulled=!1,this.m.castShadow=!0,e.add(this.m);let s=new Xe;this.l=Array.from({length:Od},(r,o)=>(this.m.setColorAt(o,s.set(["#b5501c","#c98a24","#8f2f16","#a8741f","#6d4a1a"][o%5])),{t:0})),this.i=0}emit(e,t,i,s,r=0){let o=this.l[this.i];this.i=(this.i+1)%Od;let a=kt()*6.28;Object.assign(o,{x:e+Math.cos(a)*.5,y:t+kt()*2,z:i+Math.sin(a)*.5,vx:s*.35-Math.sin(a)*2.4,vy:1+kt()*1.6,vz:r*.35+Math.cos(a)*2.4,t:1.3+kt()*.8,a,w:4+kt()*8})}tick(e){this.l.forEach((t,i)=>{t.t>0?(t.t-=e,t.vx*=1-1.6*e,t.vz*=1-1.6*e,t.vy-=3.2*e,t.vy=Math.max(t.vy,-1.5),t.x+=t.vx*e,t.y=Math.max(.02,t.y+t.vy*e),t.z+=t.vz*e,t.y>.03&&(t.a+=t.w*e),fa.position.set(t.x,t.y,t.z),fa.rotation.set(t.y>.03?t.a:-1.57,t.a*.7,t.a*.4),fa.scale.setScalar(Math.min(1,t.t*3))):fa.scale.setScalar(0),fa.updateMatrix(),this.m.setMatrixAt(i,fa.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},_u=class{constructor(e){this.n=new yu(e,!1),this.f=new yu(e,!0),this.lv=new Bd(e)}tick(e,t){this.n.tick(e,t),this.f.tick(e,t),this.lv.tick(e)}leaves(e,t,i,s,r,o){for(let a=0;a<s;a++)kt()<.6&&this.lv.emit(e,t,i,r,o)}dust(e,t,i,s=10,r=1.6){for(let o=0;o<s;o++)this.n.emit(e+(kt()-.5)*.4,t+.08,i+(kt()-.5)*.4,{c:[.62,.57,.5],al:.3,v:r,vy:.35,life:.9,s0:.12,s1:.55})}ring(e,t,i=[.62,.57,.5]){for(let s=0;s<46;s++){let r=s/46*6.28;this.n.emit(e+Math.cos(r)*.6,.12,t+Math.sin(r)*.5,{c:i,al:.42,vx:Math.cos(r)*8.5,vz:Math.sin(r)*4.5,vy:.9,life:1,drag:2.6,s0:.25,s1:1.1})}}puff(e,t,i,s=[.8,.79,.84],r=20){for(let o=0;o<r;o++)this.n.emit(e+(kt()-.5)*.5,t+kt()*2.3,i+(kt()-.5)*.4,{c:s,al:.62,v:1.6,vy:.4,life:1,s0:.35,s1:1.1})}ink(e,t){this.n.emit(e+(kt()-.5)*3.4,.2+kt()*1.2,t+(kt()-.5)*2.6,{c:[.045,.04,.06],al:.8,v:.5,vy:.45,life:1.5,s0:.5,s1:1.5,drag:.6})}fire(e,t,i){for(let s=0;s<2;s++)this.f.emit(e+(kt()-.5)*.14,t+(kt()-.5)*.14,i+(kt()-.5)*.14,{c:kt()<.5?[3.6,1.1,.16]:[3,.45,.05],al:.55,v:.5,vy:1.5,life:.4,s0:.22,s1:.04});kt()<.3&&this.n.emit(e,t+.2,i,{c:[.1,.09,.09],al:.22,v:.3,vy:1.2,life:.8,s0:.15,s1:.5})}spark(e,t,i,s,r=12,o=4){for(let a=0;a<r;a++)this.f.emit(e,t,i,{c:s,al:.8,v:o,vy:1,g:5,life:.5,s0:.05,s1:.015,drag:.8})}frost(e,t,i,s=26){for(let r=0;r<s;r++)this.n.emit(e+(kt()-.5)*.8,t+kt()*2.6,i+(kt()-.5)*.6,{c:[.82,.92,1],al:.5,v:1.4,life:1.1,s0:.2,s1:.8,g:.3})}swirl(e,t,i,s){for(let r=0;r<3;r++){let o=kt()*6.28,a=1+kt()*1.7;this.f.emit(e+Math.cos(o)*a,t+Math.sin(o)*a*.32+(kt()-.5)*.2,i+Math.sin(o)*a*.8,{c:kt()<.5?[1.9,.85,.3]:[.7,.8,1.9],al:.55,vx:-Math.sin(o)*4-Math.cos(o)*2.4,vz:Math.cos(o)*3.4-Math.sin(o)*2,vy:Math.cos(o)*1.3,life:.5,s0:.15,s1:.04,drag:.2})}}};var se=n=>document.getElementById(n),Ct=Math.random,bi=Math.PI,sn=Math.sin,mn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ft=(n,e,t)=>n+(e-n)*t,Jl=n=>n[Ct()*n.length|0],va=matchMedia("(prefers-reduced-motion:reduce)").matches,ga=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Cu=matchMedia("(pointer:coarse)").matches,ql={q:Cu?1:2,scale:Cu?.7:1,auto:!0,vol:1,shake:!0,fps:!1,cam:0,dcam:!0,place:"park"},tt={...ql},Wn,bu,ur,ya=!1,ku=()=>{try{Wn||(Wn=new(window.AudioContext||window.webkitAudioContext),ur=Wn.createGain(),ur.connect(Wn.destination),ur.gain.value=tt.vol),Wn.state==="suspended"&&Wn.resume()}catch{}};addEventListener("pointerdown",ku);addEventListener("keydown",ku);function Gi(n,e,t,i,s=n,r=0){if(!Wn||ya)return;let o=Wn.currentTime+r,a=Wn.createOscillator(),h=Wn.createGain();a.type=t,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+e),h.gain.setValueAtTime(i,o),h.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(h).connect(ur),a.start(o),a.stop(o+e)}function Kn(n,e,t,i=1,s=0){if(!Wn||ya)return;if(!bu){bu=Wn.createBuffer(1,Wn.sampleRate*2,Wn.sampleRate);let l=bu.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Ct()*2-1}let r=Wn.currentTime,o=Wn.createBufferSource(),a=Wn.createBiquadFilter(),h=Wn.createGain();o.buffer=bu,a.type="bandpass",a.frequency.value=e,a.Q.value=i,h.gain.setValueAtTime(s?1e-4:t,r),s&&h.gain.exponentialRampToValueAtTime(t,r+s),h.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a).connect(h).connect(ur),o.start(r,Ct()),o.stop(r+n)}var vt={bounce:n=>{let e=mn(n*.03,.03,.22);Gi(118,.11,"sine",e*1.5,62),Kn(.05,900,e*.5)},rim:()=>{Gi(412,.34,"triangle",.07,402),Gi(1130,.2,"sine",.03,1110),Kn(.06,2400,.08)},swish:()=>Kn(.34,3600,.2,.8),cheer:()=>{Kn(1.9,1100,.16,.6,.18),Kn(1.6,2300,.06,.8,.25)},shoe:()=>Kn(.09,2900,.035,5),thud:()=>{Gi(74,.22,"sine",.28,42),Kn(.12,320,.2)},steal:()=>Kn(.09,1400,.16),block:()=>{Gi(95,.14,"sine",.25,55),Kn(.07,1500,.2)},power:()=>{Kn(.5,700,.14,1,.06),Gi(90,.4,"sine",.14,210)},buzz:()=>Gi(212,1,"sawtooth",.07,210),whistle:()=>{Gi(2350,.28,"sine",.05,2300),Kn(.28,2350,.05,12)},tick:()=>Kn(.025,2600,.12,4),click:()=>Kn(.03,1800,.07,3),crate:()=>{Gi(88,.2,"sine",.3,50),Kn(.22,620,.25)},win:n=>{Kn(2.4,1200,.12+n*.03,.6,.2)}},Xd={street:{n:"Wood",price:100,o:[62,28,8.8,1,.2]},arena:{n:"Road case",price:250,o:[22,46,24,7,1]},royal:{n:"Gold case",price:600,o:[0,0,61,34,5]}},X={coins:100,free:3,own:{},team:[],size:1,foe:"rookie",len:2,muted:!1,w:0,l:0,crate:"street",name:"",osize:1,opt:null,an:["base","one","two","pump"],load:null,fp:2,pack:"basic",pt:"js"},Kl=n=>{if(n&&n.own){X={...X,...n},X.own=Object.fromEntries(Object.entries(X.own).filter(([t])=>vn[t]).map(([t,i])=>[t,mn(Math.round(+i)||1,1,5)]));for(let[t,i]of[["coins",100],["free",0],["fp",0],["w",0],["l",0]])X[t]=Math.max(0,Math.round(+X[t])||(X[t]===0?0:X[t]==null?i:0));["street","arena","royal"].includes(X.crate)||(X.crate="street"),["basic","pro","elite"].includes(X.pack)||(X.pack="basic"),["js","dk","cl"].includes(X.pt)||(X.pt="js"),!pi[X.foe]&&X.foe!=="friend"&&(X.foe="rookie"),Array.isArray(X.team)||(X.team=[]),X.team=X.team.filter(t=>X.own[t])}X.an=["base","one","two","pump",...X.an||[]].filter((t,i,s)=>(Pn[t]||Vn[t]||wi[t])&&s.indexOf(t)===i);let e=Cl(X.load);X.load={js:X.an.includes(e.js)?e.js:"base",open:X.an.includes(e.open)?e.open:"one",traf:X.an.includes(e.traf)?e.traf:"two",cel:X.an.includes(e.cel)?e.cel:"pump"}};Kl({});var Pi=()=>{try{localStorage.setItem("mascotball-v2",JSON.stringify(X))}catch{}},Xt,ma,En,as,_t,an,cr,Bs,Tn=1,si=1,ht="boot",_i="regal",We=null,Jd=[],Ri=!1,Hs=0,hr=0,bo=0,Su=0,wu=0,Eu=0,lr=0,Bg=18,wn=null,$e=null,yi=null,zs=[],Ye=null;var Ai=yn-5.2,wg=new k,dM=new k(0,1,0),Pu={},nn=new k,Eg=new k(Ai,1.6,0),da=[0,0],dr=[{},{}],pM="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",zg=()=>[6,11,17][Xt.q];function Iu(n){for(;n.children.length;)n.remove(n.children[0])}var _a=(n,e="")=>`<img data-f="${n}" ${Pu[n]?`src="${Pu[n]}"`:""} alt="" ${e}>`;function zd(n,e){Pu[n]=e,document.querySelectorAll(`img[data-f="${n}"]`).forEach(t=>t.src=e)}async function mM(){let n=document.createElement("canvas"),e=new ea({canvas:n,antialias:!0,preserveDrawingBuffer:!0});e.setSize(224,224,!1),e.toneMapping=ao,e.toneMappingExposure=.95;let t=new Yi,i=new Lr(e);t.environment=i.fromScene(new nu,.04).texture,t.environmentIntensity=.6,t.background=new Xe("#8b9886");let s=new io("#ffe0b4",3);s.position.set(-4,5,6),t.add(s);let r=new $n(17,1,.1,30);r.position.set(.9,2.75,5.6),r.lookAt(0,2.46,0);let o=[...X.team,...Object.keys(X.own),...hi.map(l=>l.id)].filter((l,c,u)=>u.indexOf(l)===c);for(;o.length;){await new Promise(m=>setTimeout(m,We?500:30));let l=We&&o.find(m=>We.pl.some(S=>S.m.id===m));if(We&&!l)continue;let c=l||o[0];o.splice(o.indexOf(c),1);let u=Wl(c,{shells:14}),f=(vn[c].up||0)*.92;r.position.y=2.75+f,r.lookAt(0,2.46+f,0),u.root.rotation.y=.12;for(let m=0;m<40;m++)u.pose({},.05,m*.05);t.add(u.root);let d=zi.uDen.value;zi.uDen.value=88,e.render(t,r),zi.uDen.value=d,zd(c,n.toDataURL("image/jpeg",.88)),t.remove(u.root)}let a=Wl(X.team[0]||"slick",{shells:8}),h=an.clone();t.add(a.root,h),r.fov=24,r.position.set(0,2.1,8.4),r.lookAt(0,1.68,0),r.updateProjectionMatrix();for(let l of[...Dr,...Ps]){for(await new Promise(d=>setTimeout(d,We?600:25));We&&!Ri;)await new Promise(d=>setTimeout(d,500));let c=!!Pn[l.id],u=c?Pl(l.id,l.turn?.6:.78):ru(l.id,xM[l.id]||.6);a.root.rotation.y=1.05+u.spin,a.v={lean:0,hip:1.265,fall:0,yaw:0,roll:0,crouch:0};for(let d=0;d<50;d++)a.pose({air:1,ball:u.ball,hand:u.hand,[c?"shot":"dunk"]:u},.05,1);a.root.updateMatrixWorld(!0),Kd(a,u.ball,h.position);let f=zi.uDen.value;zi.uDen.value=60,e.render(t,r),zi.uDen.value=f,zd("a:"+l.id,n.toDataURL("image/jpeg",.88))}h.visible=!1;for(let l of Nr){for(await new Promise(f=>setTimeout(f,We?600:25));We&&!Ri;)await new Promise(f=>setTimeout(f,500));let c=su(l.id,gM[l.id]||.8);a.root.rotation.y=.35+c.yaw,a.root.position.y=c.hop*.45,a.v={lean:0,hip:1.265,fall:0,yaw:0,roll:0,crouch:0};for(let f=0;f<50;f++)a.pose({cel:c,fwd:c.fwd,air:c.hop>.3},.05,1);let u=zi.uDen.value;zi.uDen.value=60,e.render(t,r),zi.uDen.value=u,zd("a:"+l.id,n.toDataURL("image/jpeg",.88))}e.dispose(),e.forceContextLoss()}var gM={pump:.68,arms:.7,shimmy:.1,salute:.7,cold:.14,nap:.9,bow:.95,archer:.85,crown:.6,robot:.3,bflip:.6},xM={one:.72,toma:.66,two:.74,reverse:.9,clutch:.55,hammer:.62,statue:.6,wind:.56,t360:.5,cradle:.55,behind:.5,east:.5,scorp:.78,wind360:.6,east360:.5,honey:.8,flip:.42};function Kd(n,e,t){let i=n.in.scale;return n.in.localToWorld(t.set(e[2]/i.x,e[1]/i.y,e[0]/i.z))}var vM=["#2f6ae0","#d8323e"],yM=new un({color:"#bfe3f2",transparent:!0,opacity:.46,roughness:.08,envMapIntensity:1.8,clearcoat:1}),Tu,Hg;function _M(n){let e=new ft;e.position.set(0,.25,0),n.b[1].add(e);let t=Ee("#e9dfbd",.5),i=new Ji(.018,.52,8);for(let s=0;s<46;s++){let r=1-2*(s+.5)/46,o=s*2.4,a=Math.sqrt(1-r*r),h=new k(Math.cos(o)*a,r,sn(o)*a),l=new Mt(i,t);l.position.set(h.x*.5,h.y*.62,h.z*.42),l.quaternion.setFromUnitVectors(new k(0,1,0),h),l.castShadow=!0,e.add(l)}return e}function jd(n,e){Iu(cr),Iu(Bs),zs=[],yi=null,Bs.add(an),an.visible=!0,Jd=n.pl.map(t=>{let i=Wl(t.m.id,{team:t.team,shells:Math.round(zg()*(n.pl.length>3?.65:.85))});Bs.add(i.root);let s=new Mt(new ll(.5,.56,40),new Hn({color:vM[t.team],transparent:!0,opacity:.85,depthWrite:!1}));return s.rotation.x=-bi/2,Bs.add(s),{r:i,ring:s,a:Math.atan2(t.dx,t.dz),fol:0,ch:0}}),se("names").innerHTML=e?n.pl.map((t,i)=>`<span class="nm" id="n${i}">${ga(t.name||t.m.name)}</span>`).join(""):"",n.vent={},n.bl=1,wu=Eu=0,lr=0,Hs=0}function bM(n){let e=se("call");e.textContent=n,e.classList.remove("on1"),e.offsetWidth,e.classList.add("on1")}function MM(n){for(let[e,t,i,s]of n.ev)if(e==="call")bM(t);else if(e==="bounce")vt.bounce(t);else if(e==="shot")Kn(.06,1900,.06);else if(e==="jump")vt.shoe();else if(e==="score"){let r=Ei(t);as.nets[t?0:1].k=1,Hs=1,vt.swish(),vt.cheer(),(i==="dunk"||i==="mega"||i==="poster")&&(vt.rim(),vt.thud(),hr=i==="dunk"?.35:.6),i==="fire"&&_t.spark(r,zt,0,[4,1.4,.2],40,7),i==="spin"&&_t.spark(r,zt,0,[1.5,.6,4.2],44,7)}else if(e==="fb"){if(SM(n,t,i,s),s){n.gr=1;let r=n.pl[t];_t.spark(r.x,r.y+3,r.z,[.4,3.2,.9],18,4),Gi(880,.16,"sine",.05,1320)}}else if(e==="green"){let r=n.pl[t];_t.ring(r.x,r.z,[.35,.95,.5]),_t.spark(Ei(r.team),zt-.3,0,[.4,3.4,1],46,6),Gi(660,.3,"triangle",.06,660),Gi(990,.45,"triangle",.06,990,.09)}else if(e==="move")vt.shoe();else if(e==="power")vt.power(),_t.dust(t,0,i,12,2);else if(e==="quake")vt.thud(),hr=.6,_t.ring(t,i),_t.dust(t,0,i,24,4);else if(e==="ring")vt.power(),hr=.3,_t.ring(t,i);else if(e==="spin"){let r=n.pl[t];vt.power(),_t.ring(r.x,r.z,[.5,.3,1]),Gi(330,.5,"triangle",.07,990)}else e==="leap"?(vt.power(),_t.dust(t,i,s,16,3)):e==="snatch"?(vt.thud(),hr=.35,Hs=.8,_t.spark(t,i,s,[3,2.2,.9],26,6)):e==="puff"?_t.puff(t,i,s):e==="frost"?_t.frost(t,i,s):e==="hit"?(vt.thud(),hr=.2,_t.dust(t,i+.8,s,10,2)):vt[e]&&vt[e]();n.ev=[]}function Gg(n,e){return Ye?e===Ye.you:n.ctl[n.pl[e].team]===n.pl[e].i}function SM(n,e,t,i){if(!Gg(n,e))return;let s=n.pl[e],r=se("fb");nn.set(s.x,s.y+3.6,s.z).project(En),r.textContent=t,r.className="",r.offsetWidth,r.className=i?"on2 good":"on2",r.style.left=mn((nn.x+1)/2*Tn,70,Tn-70)+"px",r.style.top=(1-nn.y)/2*si+"px"}function wM(n,e){if(e.dunk){let i=ru(e.dunk.id,mn(e.dunk.t/e.dunk.d,0,1));return{ball:i.ball,dunk:i,spin:i.spin,hand:i.hand}}if(e.fx.spinj>0){let i=mn(1-e.fx.spinj/ns.d,0,1),s=Pl("base",mn((i-.3)/.7,0,1));return{ball:s.ball,shot:s,spin:bi*4*(1-(1-i)**1.7),hand:1,su:i}}if(e.ch){let i=mo(e)/oa[au(e)].c,s=Pl(e.load.js,i);return{ball:s.ball,shot:s,spin:s.spin,hand:1,su:i}}let t={ball:xd(e),spin:0,hand:(e.handS??-1)<0?1:0};if(e.mv){let i=mn(e.mv.t/e.mv.d,0,1);t.mv={k:e.mv.k,u:i,s:e.handS??-1},e.mv.k==="spin"&&(t.spin=-(e.handS??-1)*bi*2*i*i*(3-2*i))}return t}function EM(n,e,t){let i=n.b,s=i.own;if(n.pl.forEach((c,u)=>{let f=Jd[u],d=f.r,m=s===c,S=c.fx.ice>0,g=m?wM(n,c):null;c.dunk&&(f.dk=c.dunk.id);let p=Math.atan2(c.dx,c.dz),v=p-f.a;v=Math.atan2(sn(v),Math.cos(v)),f.a+=v*(c.dunk?1:1-Math.exp(-16*e));let b=f.dk&&Vn[f.dk],_=c.hold>.02&&b?b.both?2:1:0;d.root.position.set(c.x,c.y,c.z),d.root.rotation.y=f.a+(g?g.spin:_?(b.spin||0)%(bi*2):0),f.ch&&!c.ch&&!m&&!c.stun&&(f.fol=.55),f.ch=c.ch||c.fx.spinj>0,f.fol=Math.max(0,f.fol-e),c.fx.cel>0&&!f.cel&&(f.cs=bo),f.cel=c.fx.cel>0&&!c.stun&&!m;let w=f.cel?su(c.load.cel,Math.min(1.85,bo-f.cs)):null;if(w){f.ca=Ft(f.ca??0,1,1-Math.exp(-10*e));let y=Math.atan2(sn(-f.a),Math.cos(f.a));d.root.rotation.y=f.a+y*f.ca+w.yaw,d.root.position.y=c.y+w.hop,d.root.position.z=c.z,d.root.translateZ(w.back),Ct()<.5&&_t.f.emit(c.x+(Ct()-.5)*1.1,.1+Ct()*.4,c.z+(Ct()-.5)*1.1,{c:[.35,2.4,.8],al:.45,vy:2.4,v:.3,life:.6,s0:.09,s1:.02})}else f.ca=0;let E=Math.hypot(c.vx,c.vz),M=s&&s.team!==c.team&&Math.hypot(s.x-c.x,s.z-c.z)<3.4&&c.gnd;d.pose({fwd:w&&w.fwd?w.fwd:c.vx*c.dx+c.vz*c.dz,lat:c.vx*c.dz-c.vz*c.dx,vy:c.vy,air:(!c.gnd||w&&w.hop>.25)&&!_,ball:g&&g.ball,hand:g?g.hand:1,shot:g&&g.shot,su:g&&g.su,dunk:g&&g.dunk,mv:g&&g.mv,hang:_,stun:S?0:c.stun,stun0:c.stun0,back:c.vx*c.dx+c.vz*c.dz<=0,sw:f.fol||c.sw,follow:f.fol>0,guard:M,cel:w,cheer:!w&&n.ph==="dead"&&n.win===c.team&&c.gnd,slide:c.fx.slide>0,ram:c.fx.ram>0,flap:c.fx.flutter>0&&!c.gnd&&!m,guardUp:c.fx.arm>0,ice:S,hook:c.fx.hook>0?c.fx.hook:0,wide:c.fx.magnet>0||c.fx.spikes>0&&!m,look:i.y>3&&!m?-.25:0},e,t),c.gnd&&E>3.5&&Math.floor(d.ph/bi)!==f.st&&(f.st=Math.floor(d.ph/bi),Ct()<.3&&vt.shoe()),f.air&&c.gnd&&_t.dust(c.x,0,c.z,4,.9),f.air=!c.gnd;let x=Gg(n,u);if(f.ring.position.set(c.x,.018,c.z),f.ring.scale.setScalar(x?1.35:.95),f.ring.material.opacity=(x?1:.45)*mn(1-c.y*.4,.25,1),S&&!f.ice&&(f.ice=new Mt(Tu,yM),f.ice.position.y=1.45,d.root.add(f.ice)),!S&&f.ice&&(d.root.remove(f.ice),f.ice=null,_t.frost(c.x,c.y,c.z,18),Kn(.2,4200,.2)),c.fx.spikes>0&&!f.sp&&(f.sp=_M(d)),f.sp&&(c.fx.spikes>0?f.sp.scale.setScalar(Math.min(1,(4-c.fx.spikes)*7+.05)):(f.sp.removeFromParent(),f.sp=null)),c.fx.magnet>0&&Ct()<.6){let y=Ct();_t.f.emit(Ft(i.x,c.x,y),Ft(i.y,c.y+1.6,y),Ft(i.z,c.z,y),{c:[.5,1.3,2.4],al:.5,v:.6,life:.3,s0:.06,s1:.02})}if((c.fx.slide>0||c.fx.ram>0||c.mv)&&_t.dust(c.x,c.y,c.z,c.mv?Ct()<.3?1:0:1,.8),c.fx.snat>0||c.fx.push>0&&E>4)for(let y=0;y<(c.fx.snat>0?4:1);y++)_t.n.emit(c.x+(Ct()-.5)*.7,c.y+Ct()*2.6,c.z+(Ct()-.5)*.7,{c:[.93,.86,.7],al:.34,v:.4,life:.45,s0:.2,s1:.5});if(c.fx.heat>0&&_t.f.emit(c.x+(Ct()-.5)*.9,c.y+.3+Ct()*2.3,c.z+(Ct()-.5)*.9,{c:Ct()<.5?[3.2,1,.15]:[2.8,.4,.06],al:.45,v:.4,vy:2.2,life:.5,s0:.2,s1:.04}),c.fx.slith>0&&c.gnd){let y=sn(t*9)*.5;_t.f.emit(c.x-c.dx*.3+c.dz*y,.07,c.z-c.dz*.3-c.dx*y,{c:c.m.id==="slack"?Ct()<.5?[1.3,.35,2.6]:[.1,.8,2.8]:Ct()<.5?[.2,1.9,1]:[2,1.2,.2],al:.5,v:.12,life:.75,s0:.17,s1:.04,drag:2}),c.mv&&_t.f.emit(c.x,c.y+.6+Ct()*1.4,c.z,{c:c.m.id==="slack"?[.8,.4,2.6]:[.15,1.6,.9],al:.45,v:.7,life:.35,s0:.2,s1:.05})}if(c.fx.spinj>0)for(let y=0;y<5;y++){let A=1-c.fx.spinj/ns.d,I=t*26+y*2.1+Ct()*.4;_t.f.emit(c.x+sn(I)*.75,c.y+.2+A*2.4+Ct()*.7,c.z+Math.cos(I)*.75,{c:y%2?[1.5,.35,3]:[.1,.9,3],al:.6,v:.2,vy:1,life:.5,s0:.16,s1:.03})}if(c.fx.leaf>0&&_t.leaves(c.x,c.y+.2,c.z,E>2?2:1,c.vx,c.vz),d.wings&&d.wings.forEach((y,A)=>y.rotation.y=(A?-1:1)*(.5+sn(t*(c.gnd?2:16))*(c.gnd?.06:.45))),c.m.id==="ribbit")if(c.fx.tongue>0){f.tg||(f.tg=new Mt(new wt(.045,.03,1,12),Hg),f.tg.castShadow=!0,Bs.add(f.tg));let y=new k(c.x+c.dx*.35,c.y+2.4,c.z+c.dz*.35),A=new k(c.tx,c.ty,c.tz).sub(y).multiplyScalar(sn(c.fx.tongue/.36*bi)),I=A.length()||.01;f.tg.position.copy(y).addScaledVector(A,.5),f.tg.scale.set(1,I,1),f.tg.quaternion.setFromUnitVectors(dM,A.normalize()),f.tg.visible=!0}else f.tg&&(f.tg.visible=!1);if(m){n.lo!==c&&(n.bl=n.lo===void 0?1:.12,n.lo=c),n.bl=Math.min(1,n.bl+e*8),d.root.updateMatrixWorld(!0),Kd(d,g.ball,wg),an.position.lerp(wg,n.bl);let y=E>.6?9:5;c.gnd&&!c.ch&&an.rotateOnWorldAxis(nn.set(c.dz,0,-c.dx),y*e)}let T=se("n"+u);T&&(nn.set(c.x,c.y+3.3+(c.m.up||0),c.z).project(En),T.style.transform=`translate(${(nn.x+1)/2*Tn}px,${(1-nn.y)/2*si}px) translate(-50%,-100%)`)}),!s){n.lo=null,an.position.lerp(nn.set(i.x,i.y,i.z),1-Math.exp(-60*e));let c=Math.hypot(i.vx,i.vz);c>.1&&an.rotateOnWorldAxis(nn.set(i.vz/c,0,-i.vx/c),(i.y>.5?-9:c/ii)*e)}let r=an.position;if((i.fire||s&&s.fx.fire>0)&&_t.fire(r.x,r.y,r.z),(s||n.ph==="ready")&&(n.gr=0),i.spin)for(let c=0;c<3;c++){let u=t*22+c*2.1;_t.f.emit(r.x+sn(u)*.2,r.y+Math.cos(u)*.2,r.z+Math.cos(u)*.12,{c:c%2?[1.6,.35,3.2]:[.1,.9,3.2],al:.6,v:.15,life:.55,s0:.17,s1:.03,drag:.4})}else if(n.gr&&i.y>.4)for(let c=0;c<2;c++)_t.f.emit(r.x+(Ct()-.5)*.1,r.y+(Ct()-.5)*.1,r.z+(Ct()-.5)*.1,{c:[.3,2.8,.85],al:.5,v:.25,life:.42,s0:.17,s1:.03,drag:.4});i.snow&&(_t.frost(r.x,r.y-1.1,r.z,1),_t.n.emit(r.x,r.y,r.z,{c:[.95,.98,1],al:.85,v:.5,life:.8,s0:.12,s1:.2,g:1.5}));let o={};n.ent.forEach(c=>{o[c.id]=1;let u=n.vent[c.id];if(!u){if(u=n.vent[c.id]=new ft,u.position.set(c.x,0,c.z),Bs.add(u),c.k==="wall"){let f=new Mt(Id(),n.shM||(n.shM=Pt(Ee("#fff",.4,{vertexColors:!0}),{scale:50,bump:.5,key:"sw"})));f.scale.set(6,3.9,2.4),f.position.y=1.2,f.rotation.y=Math.atan2(-c.nx,-c.nz),f.castShadow=f.receiveShadow=!0,u.add(f),vt.thud(),_t.dust(c.x,0,c.z,20,3)}if(c.k==="hole"){let f=new Mt(new Wt(.55,36,24),new Hn({color:"#000"}));f.position.y=1.7,u.add(f);let d=new Mt(new bn(.6,.025,10,60),new Hn({color:new Xe(4,2,.8)}));d.position.y=1.7,d.rotation.x=-.9,u.add(d)}}c.k==="wall"&&(u.position.y=-4.6*(1-Math.min(1,c.t*5,c.l*3))),c.k==="hole"&&(u.children.forEach(f=>f.scale.setScalar(Math.min(1,c.t*4,c.l*4)+.01)),_t.swirl(c.x,1.7,c.z,t)),c.k==="ink"&&c.l>.8&&Ct()<.8&&_t.ink(c.x,c.z)});for(let c in n.vent)o[c]||(Bs.remove(n.vent[c]),delete n.vent[c]);let a=c=>Ye?n.pl[Ye.you].team===c?n.pl[Ye.you]:null:n.ctl[c]>=0?n.teams[c][n.ctl[c]]:null;[0,1].forEach(c=>{let u=a(c),f=se("m"+c);if(u&&u.ch&&s===u){nn.set(u.x,u.y+3.5+(u.m.up||0)*.6,u.z).project(En),f.hidden=!1,f.style.transform=`translate(${mn((nn.x+1)/2*Tn,72,Tn-72)}px,${Math.max(96,(1-nn.y)/2*si)}px)`;let g=hu(n,u),p=1.15;f.querySelector("i").style.cssText=`left:${mn((g.c-g.w)/p*100,0,100)}%;width:${mn(g.w*2/p*100,2,100)}%`,f.querySelector("b").style.left=mn(mo(u)/p*100,0,100)+"%",f.querySelector("span").textContent=oa[g.z].n+(g.con>.45?", contested":g.con>.12?", guarded":", open")}else f.hidden=!0;let d=u||n.teams[c][0],m=se("w"+c);m.style.transform=`scaleX(${1-d.cd/d.m.cd})`;let S=se(c?"pa":"ph");S.dataset.f!==d.m.id&&(S.dataset.f=d.m.id,S.src=Pu[d.m.id]||pM),se("s"+c).textContent=n.score[c]});let h=Math.ceil(n.time);se("clock").textContent=n.ot?"OT":(h/60|0)+":"+String(h%60).padStart(2,"0");let l=a(0)||Ye&&a(1);if(l){let c=cu(l)&&s===l;se("powT").textContent=c?"Spin shot":"Power",se("bPower").classList.toggle("spin",c),se("bPower").firstElementChild.style.height=(c?l.fx.slith/8:1-l.cd/l.m.cd)*100+"%";let u=s===l;se("shootT").textContent=u?Math.hypot(Ei(l.team)-l.x,l.z)<2.3?"Dunk":"Shoot":"Steal",se("passT").textContent=u||Ye?"Pass":"Switch",se("bDr").classList.toggle("off",!u)}}function fr(){Iu(cr),zs=[],yi=bs=null;let n=(t,i,s,r={})=>{let o=Wl(t,{team:r.team||0,shells:zg()});return o.root.position.set(Ai+i,0,s),o.o2=r,o.root.rotation.y=r.f||0,cr.add(o.root),zs.push(o),o},e=()=>{yi=vg(X.crate),yi.position.set(Ai,0,.6),yi.rotation.y=-.32,cr.add(yi)};if(ht==="crates")e();else if(ht==="packs")bs=IM(X.pack,X.pt),bs.position.set(Ai,1.75,1.2),cr.add(bs);else if(ht==="anim"||ht==="areveal"){let t=n(X.team[0]||"slick",0,0);t.show=ht==="areveal"?$e.id:_s,t.st=-.2,t.root.position.x=yn-5,t.root.rotation.y=bi/2,an.visible=!0,cr.add(an)}else if(ht==="reveal"){e(),yi.rotation.y=0,yi.position.z=-.6,yi.open(1),yi.scale.y=vn[$e.id].up?1.22:1;let t=n($e.id,0,-.5,{walk:1});t.t=0}else ht==="locker"?n(_i,0,1,{dim:!X.own[_i]}):ht==="result"&&wn?wn.ids.forEach((t,i)=>n(t,[0,-1.45,1.45][i],i?.1:1.1,{cheer:1,f:[0,.2,-.2][i],team:wn.win})):((X.team.length?X.team.slice(0,ht==="online"?1:X.size):["regal","brrutus","ember"]).forEach((i,s)=>n(i,[0,-1.4,1.4][s],s?.1:1.2,{f:[0,.28,-.28][s],hold:!s})),zs[0]&&(an.visible=!0,cr.add(an)));ht==="locker"&&!X.own[_i]&&zs[0].root.traverse(t=>{t.isMesh&&(t.material=TM)})}var TM=new Mn({color:"#171b19",roughness:.9}),bs=null,_s="base",Vi="js";function AM(n,e,t){n.st+=e;let i=Pn[n.show],s=Vn[n.show],r=yn-(i?5.6:4.7),o=n.st,a={hand:1},h=null,l=0,c=r,u=0;if(wi[n.show]){o>2.5&&(n.st=o=-.35);let f=o<0?null:su(n.show,Math.min(o,1.85));f&&o<1.95&&(a.cel=f,a.fwd=f.fwd,a.air=f.hop>.25,u=f.hop),n.root.position.set(yn-2.7,u,.4),n.root.rotation.y=-.12+(a.cel?f.yaw:0),a.cel&&n.root.translateZ(f.back),n.pose(a,e,t),an.position.set(yn-1.7,ii,.6);return}if(i)if(o<0)h=[.36,1.2+0,-.14],a.hold=0,a.two=1;else if(o<.75){let d=o/.75,m=Pl(i.id,d);l=m.spin,h=m.ball,a.shot=m,a.su=d;let S=Math.max(0,(d-.28)/.72);u=sn(S*bi*.5)*.55*i.hop,a.air=S>0,a.vy=2,i.drift&&(c=r+i.drift*.14*S),n.rel=null}else{let d=o-.75;n.rel||(n.rel=an.position.clone(),n.y0=.55*i.hop,vt.swishAt=0);let m=.95,S=12,g=d/m;if(c=r+(i.drift||0)*.14,u=Math.max(0,n.y0-9*d*d*.6),a.air=u>0,a.vy=-1,d<.6&&(a.follow=1,a.sw=.5),g<1){let p=(zt-n.rel.y)/m+S*m/2;an.position.set(Ft(n.rel.x,yn,g),n.rel.y+p*d-S*d*d/2,Ft(n.rel.z,0,g)),an.rotation.z+=e*9}else n.net||(n.net=1,as.nets[1].k=1),an.position.y=Math.max(ii,zt-(d-m)*(d-m)*9-(d-m)*3);o>.75+2&&(n.st=-.35,n.net=0)}else{let d=s.d*1.55,m=Math.max(.12,s.hang||0),S=yn-.62,g=zt-2.73+(s.up||0);if(o<0)h=[.36,1.2,-.3];else if(o<.42){let p=o/.42;c=r+1.7*p,a.fwd=5,h=[.4,.9,-.34]}else if(o<.42+d){let p=(o-.42)/d,v=p<.9?p/.9:1,b=ru(s.id,p);c=Ft(r+1.7,S,v),u=g*v+sn(p*bi)*s.h,l=b.spin,h=b.ball,a.dunk=b,a.air=1,a.hand=b.hand,n.net=0}else{let p=o-.42-d;if(l=(s.spin||0)%(bi*2),c=S,n.net||(n.net=1,as.nets[1].k=1,vt.rim(),an.position.set(yn,zt-.3,0)),an.position.x=Ft(an.position.x,yn,.2),an.position.z*=.8,an.position.y=Math.max(ii,zt-.3-p*p*10-p*4),p<m)u=g,a.hang=s.both?2:1;else{let v=p-m;u=Math.max(0,g-10*v*v),a.air=u>0,a.vy=-1,u||(a.cheer=1)}p>m+1.5&&(n.st=-.4)}}n.root.position.set(c,u,0),n.root.rotation.y=bi/2+l,a.ball=h,n.pose(a,e,t),h&&(n.root.updateMatrixWorld(!0),Kd(n,h,an.position))}function RM(n,e){if(zs.forEach((t,i)=>{let s=t.o2;if(t.show)return AM(t,n,e);let r=0,o=s.cheer;if(s.walk){t.t+=n;let h=t.root.position.z;t.root.position.z=Math.min(2,-.5+Math.max(0,t.t-.45)*1.9),r=(t.root.position.z-h)/Math.max(n,.001),o=t.t>1.9&&t.t<4}t.pose({fwd:r,cheer:o&&!(s.cheer&&i===2&&sn(e)>0),hold:s.hold,look:0},n,e+i*1.7);let a=(s.f||0)+(ht==="locker"?sn(e*.5)*.9:sn(e*.6+i)*.05);t.root.rotation.y=Ft(t.root.rotation.y,a,1-Math.exp(-5*n)),s.hold&&(t.root.updateMatrixWorld(!0),nn.set(0,1.62,.47).multiplyScalar(t.o.tall||1),t.root.localToWorld(nn),an.position.lerp(nn,1),an.rotation.set(.3,.5,.2))}),bs&&ht==="packs"&&LM(n,e),yi&&ht==="crates")if($e&&$e.st==="spin"){$e.t+=n;let t=mn($e.t/$e.d,0,1),i=(1-(1-t)**3.4)*$e.end;se("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==$e.c&&($e.c=s,vt.tick());let r=va?0:t*t;yi.rotation.z=sn(e*31)*.018*r,yi.position.y=Math.abs(sn(e*15))*.05*r,yi.open(r*.06*(1+sn(e*23))),Ct()<r*.6&&_t.n.emit(Ai+(Ct()-.5)*1.2,.2+Ct()*3,1.4,{c:[.85,.85,.83],al:.35,vz:1.2,v:.4,life:.8,s0:.1,s1:.6}),t>=1&&($e.st="hold",$e.t=0)}else $e&&$e.st==="hold"?($e.t+=n,$e.t>.35&&kM()):yi.rotation.y=-.32+sn(e*.4)*.12}function Tg(){Tn=innerWidth,si=innerHeight,En.aspect=Tn/si,En.updateProjectionMatrix(),Xt.size(Tn,si)}function Vg(){Xt.u.ex.value=1.65*as.ex,Xt.gl.toneMappingExposure=1.05*as.ex}var $d=[["Top-down",58],["Angled",40],["Low",24]];function Wg(n,e){let t,i,s,r,o,a=0,h=0,l=0,c=Tn/si,u;if(We){En.fov=26;let g=Math.tan(En.fov*bi/360),p=We.b,v=p.own,b=tt.dcam&&We.pl.find(L=>L.dunk||L.hold>.1);lr=Ft(lr,b?1:0,1-Math.exp(-(b?7:4)*n));let _=Ft(mn(6.5+c*8.4,11.5,22),mn(5+c*3.4,7,11),lr),w=Ft($d[tt.cam][1],Math.min(20,$d[tt.cam][1]),lr)*bi/180,E=Math.max(_/(2*g*c),Ft(13,6.6,lr)/(2*g))/(Je.on?Je.zoom:1),M=Math.max(0,20-_/2),x=Ye?We.pl[Ye.you]:We.ctl[0]>=0&&We.ctl[1]<0?We.teams[0][We.ctl[0]]:null,T=c<1?.5:.3,y=v||p,A=b||(x?{x:y.x+(x.x-y.x)*T,z:y.z+(x.z-y.z)*T}:y),I=v&&!b?v.team?-1.6:1.6:0;wu=Ft(wu,mn(A.x+I,-M,M),1-Math.exp(-(b?9:3.8)*n)),Eu=Ft(Eu,mn(A.z*.75,-6,6),1-Math.exp(-(b?9:3.4)*n)),t=r=wu,a=Eu+(c<1?1.2:-.9)*(1-lr),o=Ft(1.1,2.5,lr),i=o+sn(w)*E,s=a+Math.cos(w)*E,u=E}else{En.fov=27;let g=Math.tan(En.fov*bi/360),p=Tn>=900,v=!p&&si<=480,b=ht==="anim"||ht==="areveal",_=b?7.4:ht==="play"&&(X.team.length?X.size:3)>1||ht==="result"&&wn&&wn.ids.length>1?5:3.2,w=p?Tn-Math.min(430,Tn*.42)-30:v?Tn*.48:Tn,E=p?si-70:v?si-40:si*.48-56,M=b?5.7:ht==="reveal"&&vn[$e.id].up?5:ht==="crates"||ht==="reveal"?4.35:(ht==="locker"?vn[_i].up:zs.some(y=>vn[y.id]?.up))?4.7:3.75,x=Math.max(M/(2*g)*si/E,_/(2*g*c)*Tn/w);p?h=-(Tn-w)/2:v?h=Tn*.26:l=si*.5-(60+E/2),$e&&!se("reel").hidden&&!p&&(l-=40);let T=b?yn-2.3:Ai;t=T-(b?.8:x*.1)+sn(bo*.12)*.25,r=T,o=b?2.55:1.62+(M>4.6?.48:M>4?.2:0),i=b?2.3:1.75,s=x+1,u=x}Bg=u;let f=e?1:1-Math.exp(-(We?9:4)*n);En.position.lerp(nn.set(t,i,s),f),Eg.lerp(nn.set(r,o,a),f),da[0]=Ft(da[0],h,f),da[1]=Ft(da[1],l,f);let d=va||!tt.shake?0:hr*.16,m=En.position.x,S=En.position.y;En.position.x+=(Ct()-.5)*d,En.position.y+=(Ct()-.5)*d,En.lookAt(Eg),En.setViewOffset(Tn,si,da[0],da[1],Tn,si),zi.uDen.value=Ft(zi.uDen.value,We?58:84,f),Xt.render(ma,En,u,We?Ft(2.2,6,lr):9),En.position.x=m,En.position.y=S}var Ag=0,Rg=0,Ci=!1;function Xg(n){requestAnimationFrame(Xg);let e=(n-Ag)/1e3||0,t=Math.min(.05,e);if(Ag=n,!document.hidden){if(Xt.pace(e)&&(as.detail(Xt.q),We||fr(),Ci===!0&&Vr()),Ql.info(e),tt.fps&&(Rg+=e)>.5&&(Rg=0,se("fps").textContent=Math.round(Xt.fps)+" FPS"),Ri&&!Ye){Xt.render(ma,En,Bg,We?2.2:6);return}if(bo+=t,Hs=Math.max(0,Hs-t*.42),hr=Math.max(0,hr-t),We){if(Ye)BM(t);else{let i=tt.dcam&&We.pl.find(s=>s.dunk&&(s.dunk.mega||Vn[s.dunk.id].fl>3)&&s.dunk.t/s.dunk.d>.2);for(Su+=t*(i?.55:1)*(Je.on?Je.time:1);Su>=Nl&&We.ph!=="over";)O0(We,Nl),Su-=Nl}MM(We),EM(We,t,bo),!Ye&&We.ph==="over"&&FM()}else RM(t,bo);as.tick(bo,t,Hs,We?We.b.x:Ai),_t.tick(t,Xt.gl.domElement.height),Wg(t)}}var Au=(n,e,t,i)=>`<div class="row"><span>${e}</span><div class="seg" data-k="${n}">${t.map(s=>`<button id="${n}-${s[0]}" data-v="${s[0]}" aria-pressed="${s[0]==i}" ${s[2]?"disabled":""}>${s[1]}</button>`).join("")}</div></div>`,$g=(n,e)=>n.querySelectorAll(".seg").forEach(t=>t.onclick=i=>{let s=i.target.closest("button");if(!s||s.disabled)return;let r=t.dataset.k;X[r]=r==="foe"?s.dataset.v:+s.dataset.v,Pi(),vt.click(),Mi(),se(s.id)?.focus(),e&&e(r)}),Cg=(n,e)=>`<div class="stats">${["Speed","Jump","Shooting","Strength"].map((t,i)=>`<div class="stat"><span>${t}</span><div><i style="width:${Math.min(100,(vn[n].st[i]+(e-1)*.5)*8.4)}%"></i></div></div>`).join("")}</div>`,Ru=n=>`<span class="tag" style="--c:${ui[n.rar][1]}">${ui[n.rar][0]}</span>`;function Mi(){let n=Object.keys(X.own).length,e=se("body");se("coins").textContent=X.coins;let t=ht==="reveal"?"crates":ht==="packs"||ht==="areveal"?"anim":ht==="result"?wn&&wn.online?"online":"play":ht;if(document.querySelectorAll("#tabs button").forEach(i=>i.setAttribute("aria-selected",i.dataset.t===t)),se("mute").innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="${ya?"M16 9l6 6m0-6l-6 6":"M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,ht==="play"){if(!n){e.innerHTML=`<h2>Open your first crate</h2><p>You have ${X.free} free crates. Each one holds a player in a mascot costume, and every costume has its own power.</p><button class="go" id="first">Go to the crates</button><p class="note">Win matches to earn coins for more crates. Progress is saved in this browser.</p>`,se("first").onclick=()=>_n("crates");return}for(X.size=Math.min(X.size,n,3);X.team.length<Math.min(3,n);)X.team.push(Object.keys(X.own).find(i=>!X.team.includes(i)));e.innerHTML=Au("size","Team size",[[1,"1 v 1"],[2,"2 v 2",n<2],[3,"3 v 3",n<3]],X.size)+Au("foe","Opponent",[["rookie","Rookie"],["pro","Pro"],["star","All-star"],["friend","Friend"]],X.foe)+Au("len","Match length",[[1,"1 min"],[2,"2 min"],[3,"3 min"]],X.len)+`<button class="go" id="start">Play ball</button><p class="note">${X.foe==="friend"?"Two players share this keyboard. Your friend gets random mascots.":`${{rookie:"Misses a lot. Greens about 1 shot in 8.",pro:"Solid. Greens about 1 shot in 4.",star:"Dangerous when open. Greens more than 1 shot in 3."}[X.foe]} A win pays ${pi[X.foe].win} coins plus 4 per point.`} Record: ${X.w} won, ${X.l} lost.</p>`,$g(e,i=>i==="size"&&fr()),se("start").onclick=Fg}if(ht==="crates"){let i=Xd[X.crate],s=X.crate==="street"&&X.free>0,r=s||X.coins>=i.price,o=!!$e;e.innerHTML=`<div class="crates">${Object.entries(Xd).map(([a,h])=>`<button id="c-${a}" data-c="${a}" aria-pressed="${a===X.crate}" ${o?"disabled":""}>${h.n}<small>${a==="street"&&X.free?X.free+" free":h.price+" coins"}</small></button>`).join("")}</div><div class="odds">${i.o.map((a,h)=>a?`<div style="width:${a}%;background:${ui[ji[h]][1]}"></div>`:"").join("")}</div><div class="okey">${i.o.map((a,h)=>a?`<span style="color:${ui[ji[h]][1]}">${ui[ji[h]][0]} ${a}%</span>`:"").join("")}</div><button class="go" id="open" ${r&&!o?"":"disabled"}>${o?"Rolling":s?"Roll for free":r?`Roll for ${i.price}`:`Need ${i.price-X.coins} more coins`}</button><p class="note">${r?"Rolling a mascot you already have levels it up, to a maximum of level 5.":"Play a match to earn coins. You get paid even when you lose."}</p>`,e.querySelectorAll("[data-c]").forEach(a=>a.onclick=()=>{X.crate=a.dataset.c,vt.click(),fr(),Mi(),se(a.id).focus()}),se("open").onclick=kg}if(ht==="reveal"){let i=vn[$e.id];e.innerHTML=`<h2>${i.name}</h2><p>${Ru(i)} ${i.kind}. <b>${$e.msg}</b></p><p><b>${i.pow}.</b> ${i.txt}</p>${i.pas?`<p><b>Always on.</b> ${i.pas}</p>`:""}${Cg(i.id,X.own[i.id])}<button class="go" id="again">${X.free?`Roll again, ${X.free} free left`:"Back to the crates"}</button><div class="two"><button class="alt" id="use">Make starter</button><button class="alt" id="toplay">Play</button></div>`,se("again").onclick=()=>{let s=X.free>0;s&&(X.crate="street"),$e=null,_n("crates"),s&&kg()},se("use").onclick=()=>{Ig(i.id),se("use").textContent="Starting"},se("toplay").onclick=()=>{$e=null,_n("play")}}if(ht==="locker"){let i=vn[_i],s=X.own[_i],r=X.team.indexOf(_i);e.innerHTML=`<h2>${i.name}</h2><p>${Ru(i)} ${i.kind}${s?`, level ${s}`:", not rolled yet"}</p><p><b>${i.pow}.</b> ${i.txt} Recharges in ${i.cd} seconds.</p>${i.pas?`<p><b>Always on.</b> ${i.pas}</p>`:""}${Cg(_i,s||1)}${s?`<button class="go" id="use" ${r===0?"disabled":""}>${r===0?"Your starter":"Make starter"}</button>`:`<button class="go" id="toc">Roll for ${i.name}</button>`}<div class="grid">${hi.map(o=>`<button class="card ${X.own[o.id]?"":"no"} ${o.id===_i?"on":""}" id="k-${o.id}" data-m="${o.id}" style="--c:${ui[o.rar][1]}">${_a(o.id)}${o.name}${X.own[o.id]?`<b>Lv ${X.own[o.id]}</b>`:""}${X.team.includes(o.id)?`<i>${X.team.indexOf(o.id)+1}</i>`:""}</button>`).join("")}</div><p class="note">${n} of ${hi.length} collected. Blue numbers are your lineup order.</p>`,se("use")&&(se("use").onclick=()=>{Ig(_i),Mi()}),se("toc")&&(se("toc").onclick=()=>_n("crates")),e.querySelectorAll("[data-m]").forEach(o=>o.onclick=()=>{_i=o.dataset.m,vt.click(),fr();let a=e.scrollTop;Mi(),e.scrollTop=Tn<900?0:a,se(o.id).focus({preventScroll:!0})})}if((ht==="anim"||ht==="packs")&&CM(e),ht==="areveal"){let i=Pn[$e.id]||Vn[$e.id]||wi[$e.id],s=!!Pn[$e.id];e.innerHTML=`<h2>${i.name}</h2><p>${Ru(i)} ${s?"Jump shot":wi[i.id]?"Green celebration":"Dunk"}. <b>${$e.msg}</b></p><p>${i.txt}</p>${qg(i)}${Yg(i)}<button class="alt" id="pagain" style="margin-top:10px">${X.fp?`Open another, ${X.fp} free left`:"Back to packs"}</button>`,Zg(i),se("pagain").onclick=()=>{let r=X.fp>0;r&&(X.pack="basic"),$e=null,_n("packs"),r&&Jg()}}if(ht==="online"&&zM(e),ht==="result"){let i=wn.mvp;e.innerHTML=`<h2>${wn.draw||(wn.fr?wn.win?"Red wins":"Blue wins":wn.won?"You win":"You lost")}, ${Math.max(...wn.sc)} to ${Math.min(...wn.sc)}</h2><p>Player of the match: <b>${ga(i.name||vn[i.id].name)}</b> with ${i.pts} points, ${i.blk} blocks, ${i.ste} steals and ${i.ank||0} ankle breakers.</p><p class="cn" style="font-size:30px;display:flex;gap:10px;align-items:center"><span class="coin"></span>+${wn.earn} coins</p>${wn.style?`<p>That includes ${wn.style} for dunk style.</p>`:""}<button class="go" id="re">${wn.online?"Back to the room":"Play again"}</button><div class="two"><button class="alt" id="rc">Roll a crate</button><button class="alt" id="rl">Change setup</button></div>`,se("re").onclick=wn.online?()=>_n("online"):Fg,se("rc").onclick=()=>_n("crates"),se("rl").onclick=()=>_n(wn.online?"online":"play")}}var xa={js:{n:"Jump shot packs",one:"jump shot",many:"jump shots",art:"JUMP SHOT",pic:"high",l:Dr},dk:{n:"Dunk packs",one:"dunk",many:"dunks",art:"DUNK",pic:"toma",l:Ps},cl:{n:"Green packs",one:"green celebration",many:"green celebrations",art:"GREEN",pic:"flex",l:Nr}},jl={basic:{n:"Street pack",price:80,o:[60,30,9,1],c:["#2f5d8a","#dfe6ea"]},pro:{n:"Pro pack",price:200,o:[20,48,25,7],c:["#8c1f2a","#f0d9a8"]},elite:{n:"Elite pack",price:500,o:[0,0,62,38],c:["#17191c","#d9a52c"]}},Pg={common:30,rare:60,epic:120,legend:240},pa=(n,e)=>`<div class="stat"><span>${n}</span><div><i style="width:${mn(e,6,100)}%"></i></div></div>`,qg=n=>wi[n.id]?"":`<div class="stats">${Pn[n.id]?pa("Speed",(.68-n.dur)/.34*100)+pa("Window",(n.win-.8)/.68*100)+pa("Contest",20+(n.hard||0)*220):pa("Takeoff",(n.range-2.2)/2.3*100)+pa("Power",n.pow*200)+pa("Style",8+n.fl*5)}</div>`,Hd=n=>[X.load.js===n&&"Equipped",X.load.open===n&&"Open lane",X.load.traf===n&&"In traffic",X.load.cel===n&&"Equipped"].filter(Boolean);function Yg(n){return X.an.includes(n.id)?wi[n.id]?`<button class="go" id="eqc" ${X.load.cel===n.id?"disabled":""}>${X.load.cel===n.id?"Equipped":"Use this celebration"}</button>`:Pn[n.id]?`<button class="go" id="eqj" ${X.load.js===n.id?"disabled":""}>${X.load.js===n.id?"Equipped":"Use this jump shot"}</button>`:`<div class="two" style="margin-top:0"><button class="go sm" id="eqo" ${X.load.open===n.id?"disabled":""}>${X.load.open===n.id?"On open lane":"Use on open lane"}</button><button class="go sm" id="eqt" ${X.load.traf===n.id?"disabled":""}>${X.load.traf===n.id?"In traffic":"Use in traffic"}</button></div>`:'<button class="go" id="topk">Find it in a pack</button>'}function Zg(n){let e=(t,i)=>{se(t)&&(se(t).onclick=()=>{X.load[i]=n.id,Pi(),vt.click(),Wi&&Ht.emit("load",X.load),Mi(),se(t)?.focus()})};e("eqj","js"),e("eqc","cel"),e("eqo","open"),e("eqt","traf"),se("topk")&&(se("topk").onclick=()=>{X.pt=Pn[n.id]?"js":wi[n.id]?"cl":"dk",_n("packs")})}function CM(n){let e=`<div class="seg" id="aseg" style="margin-bottom:14px">${[["js","Jump shots"],["dk","Dunks"],["cl","Celebrate"],["pk","Packs"]].map(([t,i])=>`<button id="as-${t}" data-a="${t}" aria-pressed="${t===(ht==="packs"?"pk":Vi)}" ${$e?"disabled":""}>${i}</button>`).join("")}</div>`;if(ht==="packs"){let t=jl[X.pack],i=xa[X.pt]||xa.js,s=X.pack==="basic"&&X.fp>0,r=s||X.coins>=t.price,o=!!$e,a=i.l.filter(l=>X.an.includes(l.id)).length,h=o?"disabled":"";n.innerHTML=e+`<div class="ptypes">${Object.entries(xa).map(([l,c])=>`<button id="pt-${l}" data-pt="${l}" aria-pressed="${l===X.pt}" ${h}>${_a("a:"+c.pic)}<span>${c.n.replace(" packs","")}s</span><small>${c.l.filter(u=>X.an.includes(u.id)).length} of ${c.l.length}</small></button>`).join("")}</div><div class="crates">${Object.entries(jl).map(([l,c])=>`<button id="p-${l}" data-p="${l}" aria-pressed="${l===X.pack}" ${h}>${c.n}<small>${l==="basic"&&X.fp?X.fp+" free":c.price+" coins"}</small></button>`).join("")}</div><div class="odds">${t.o.map((l,c)=>l?`<div style="width:${l}%;background:${ui[ji[c]][1]}"></div>`:"").join("")}</div><div class="okey">${t.o.map((l,c)=>l?`<span style="color:${ui[ji[c]][1]}">${ui[ji[c]][0]} ${l}%</span>`:"").join("")}</div><button class="go" id="popen" ${r&&!o?"":"disabled"}>${o?"Opening":s?"Open for free":r?`Open for ${t.price}`:`Need ${t.price-X.coins} more coins`}</button><p class="note">${a===i.l.length?`You have every ${i.one}, so this pack can only give coins back.`:`This pack always holds one ${i.one}. If you already have it, you get coins back.`}${X.fp?" Free packs work for any of the three types.":""}</p>`,n.querySelectorAll("[data-p]").forEach(l=>l.onclick=()=>{X.pack=l.dataset.p,Pi(),vt.click(),fr(),Mi(),se(l.id).focus()}),n.querySelectorAll("[data-pt]").forEach(l=>l.onclick=()=>{X.pt=l.dataset.pt,Pi(),vt.click(),fr(),Mi(),se(l.id).focus()}),se("popen").onclick=Jg}else{let t=Vi==="js"?Dr:Vi==="cl"?Nr:Ps,i=Pn[_s]||Vn[_s]||wi[_s],s=X.an.includes(i.id);n.innerHTML=e+`<h2>${i.name}</h2><p>${Ru(i)} ${s?Hd(i.id).join(", ")||"Owned":"Not found yet"}</p><p>${i.txt}</p>${qg(i)}${Yg(i)}<div class="grid">${t.map(r=>`<button class="card ${X.an.includes(r.id)?"":"no"} ${r.id===_s?"on":""}" id="a-${r.id}" data-n="${r.id}" style="--c:${ui[r.rar][1]}">${_a("a:"+r.id)}${r.name}${Hd(r.id).length?`<i>${Vi!=="dk"?"On":Hd(r.id).map(o=>o==="Open lane"?"Open":"Traffic").join(" + ")}</i>`:""}</button>`).join("")}</div><p class="note">${Vi==="js"?"Faster shots and wider windows are easier to hit. Contest is how little a defender bothers it.":Vi==="cl"?"Plays when you green a jump shot and it goes in.":"Open lane plays when nobody is close, in traffic when a defender is. Style earns bonus coins for every dunk."}</p>`,Zg(i),n.querySelectorAll("[data-n]").forEach(r=>r.onclick=()=>{_s=r.dataset.n,vt.click(),zs[0].show=_s,zs[0].st=-.2,zs[0].net=0;let o=n.scrollTop;Mi(),n.scrollTop=Tn<900?0:o,se(r.id).focus({preventScroll:!0})})}se("aseg").onclick=t=>{let i=t.target.closest("button");if(!i||i.disabled)return;vt.click();let s=i.dataset.a;if(s==="pk")return X.pt=Vi,_n("packs");Vi=s,_s=s==="js"?X.load.js:s==="cl"?X.load.cel:X.load.open,_n("anim")}}var PM=[...Dr,...Ps,...Nr];function Jg(){let n=jl[X.pack],e=!1;if(X.pack==="basic"&&X.fp>0)X.fp--,e=!0;else if(X.coins>=n.price)X.coins-=n.price;else return;let t=(xa[X.pt]||xa.js).l,i=["base","one","two","pump"],s=Je.on&&Je.force?Je.force==="mythic"?"legend":Je.force:ec(n.o),r=t.filter(c=>c.rar===s&&!i.includes(c.id));if(e){let c=r.filter(f=>!X.an.includes(f.id)),u=t.filter(f=>!X.an.includes(f.id)&&f.rar!=="legend");r=c.length?c:u.length?u:r}let o=Jl(r),a;X.an.includes(o.id)?(X.coins+=Pg[o.rar],a=`You have this one, so you get ${Pg[o.rar]} coins back`):(X.an.push(o.id),a="New animation"),Pi();let h=va?10:30,l=Array.from({length:h+8},()=>{let c=ec(n.o);return Jl(t.filter(u=>u.rar===c)).id});l[h]=o.id,se("strip").innerHTML=l.map(c=>_a("a:"+c,`style="--c:${ui[(Pn[c]||Vn[c]||wi[c]).rar][1]}"`)).join(""),se("strip").style.transform="translateX(0)",se("reel").hidden=!1,$e={id:o.id,msg:a,st:"spin",t:0,d:va?1:3.2,end:h*100+46+(Ct()-.5)*60,c:0},ku(),Mi()}var Gd={};function IM(n,e="js"){let t=n+e;if(Gd[t]){let l=Gd[t];return l.rotation.set(0,0,0),l.scale.setScalar(1),l.top.position.set(0,0,0),l.top.rotation.set(0,0,0),l}let i=Gd[t]=new ft,[s,r]=jl[n].c,o=Qt(640,960,(l,c,u)=>{l.fillStyle=s,l.fillRect(0,0,c,u),l.fillStyle=r,l.beginPath(),l.moveTo(0,u*.6),l.lineTo(c,u*.44),l.lineTo(c,u*.6),l.lineTo(0,u*.76),l.fill(),l.textAlign="center",l.font='800 128px "Barlow Condensed","Arial Narrow",Arial',l.fillText("MASCOTBALL",c/2,u*.3,c-90),l.fillStyle=s,l.save(),l.translate(c/2,u*.615),l.rotate(-.235),l.font='800 92px "Barlow Condensed","Arial Narrow",Arial',l.fillText(xa[e].art,0,20,c-120),l.restore(),l.fillStyle=r,l.font='600 46px "Barlow Condensed","Arial Narrow",Arial',l.fillText(jl[n].n+", one inside",c/2,u*.88)}),a=Pt(new un({map:o,metalness:.55,roughness:.28,clearcoat:.6,side:fn}),{scale:9,bump:9,tone:.1,fold:.05,key:"foil"}),h=(l,c,u,f)=>{let d=new Bt(1,1,40,50),m=d.attributes.position,S=d.attributes.uv;for(let p=0;p<m.count;p++){let v=m.getX(p),b=Ft(l,c,m.getY(p)+.5),_=Math.max(0,(1-(v*2)**2)*(1-((b-.5)*2.12)**2));m.setXYZ(p,v*1.5,(b-.5)*2.25,u*(Math.sqrt(_)*.2+(_<.02?sn(v*150)*.008:0)+sn(v*13+b*9)*.008*_)),S.setY(p,b),u<0&&S.setX(p,1-S.getX(p))}d.computeVertexNormals();let g=new Mt(d,a);g.castShadow=!0,f.add(g)};return i.top=new ft,i.add(i.top),h(0,.9,1,i),h(0,.9,-1,i),h(.9,1,1,i.top),h(.9,1,-1,i.top),i}function LM(n,e){if(bs.position.y=1.75+sn(e*1.6)*.05,$e&&$e.st==="spin"){$e.t+=n;let t=mn($e.t/$e.d,0,1),i=(1-(1-t)**3.4)*$e.end;se("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==$e.c&&($e.c=s,vt.tick()),bs.rotation.set(0,sn(e*9)*.12*t,sn(e*34)*.05*t*t),t>=1&&($e.st="hold",$e.t=0,vt.crate(),_t.spark(Ai,2.8,1.3,[4,3,1.4],26,4))}else if($e&&$e.st==="hold"){$e.t+=n;let t=$e.t/.6;if(bs.top.position.set(t*1.4,t*1.1-t*t*.8,t*.5),bs.top.rotation.z=-t*2.2,bs.scale.setScalar(1+t*.12),Ct()<.8&&_t.f.emit(Ai+(Ct()-.5)*1.2,2.75,1.2,{c:[2.6,2,1],al:.5,vy:2.5,v:.8,life:.5,s0:.12,s1:.02}),t>=1){let i=Pn[$e.id]||Vn[$e.id]||wi[$e.id],s=ji.indexOf(i.rar);$e.st="done",_s=$e.id,Vi=Pn[$e.id]?"js":wi[$e.id]?"cl":"dk",_n("areveal"),Hs=.2+s*.28,vt.win(s),s>1&&_t.spark(yn-3,2.5,.5,[4,2.4,.6],40,6)}}else bs.rotation.y=sn(e*.7)*.45}function Ig(n){X.team=[n,...X.team.filter(e=>e!==n)].slice(0,3),Pi(),vt.click(),Wi&&Ht.emit("pick",n)}function _n(n){ht=n,["reveal","crates","packs","areveal"].includes(n)||($e=null),n==="anim"&&!(Vi==="js"?Pn:Vi==="cl"?wi:Vn)[_s]&&(_s=Vi==="js"?X.load.js:Vi==="cl"?X.load.cel:X.load.open);for(let e of["panel","head","credit","shade"])se(e).hidden=!1;se("reel").hidden=!0,se("hud").hidden=!0,se("body").scrollTop=0,Mi(),fr()}document.querySelectorAll("#tabs button").forEach(n=>n.onclick=()=>{ht==="boot"||$e&&$e.st!=="done"||(vt.click(),$e=null,n.dataset.t==="locker"&&X.team[0]&&(_i=X.team[0]),_n(n.dataset.t))});var DM=["Low","Medium","High"],NM=["Simple lighting, no background blur, thinner fur. The fastest.","Background blur and soft shading, with lighter fur and shadows.","Full fur, the sharpest shadows and the thickest trees."];function os(){X.opt={...tt},Pi()}function Yl(n){try{n?localStorage.setItem("mascotball-gfx",1):localStorage.removeItem("mascotball-gfx")}catch{}}var Lg;function Vd(n,e){let t=n!==Xt.q;Xt.q=n,Xt.scale=e,Xt.auto=tt.auto,Xt.n=Xt.slow=0;let[i,s]=Xt.pixels(e);clearTimeout(Lg),i*s>9e6?(Yl(1),Lg=setTimeout(()=>Yl(0),6e3)):Yl(0),Xt.size(Tn,si),t&&(as.detail(n),We?jd(We,!!Ye):fr())}var Mu=(n,e,t)=>`<label class="sw" for="o-${n}"><span>${e}<small>${t}</small></span><input type="checkbox" role="switch" id="o-${n}" ${tt[n]?"checked":""}></label>`;function Wd(n){let[e,t,i]=Xt.pixels(n);return`<b>${n.toFixed(1)}x</b> ${e} \xD7 ${t} pixels${i?", the most allowed here":""}`}function Vr(){let n=Ci?document.activeElement?.id:"";Ci=!0;let e=Xt.q,t=Math.round(Xt.scale*10)/10,i=se("overB"),s=i.scrollTop;se("over").classList.add("clear"),se("over").hidden=!1,i.innerHTML=`<h2>Settings</h2><h3>Graphics</h3><div class="row"><span>Quality</span><div class="seg" id="o-q">${[2,1,0].map(o=>`<button id="q-${o}" data-q="${o}" aria-pressed="${o===e}">${DM[o]}</button>`).join("")}</div><p class="note" style="margin-top:6px">${NM[e]}</p></div>
  <div class="row"><label for="o-scale">Resolution scale</label><input type="range" id="o-scale" min="0.5" max="2" step="0.1" value="${t}"><div class="ends"><span>0.5x</span><span id="o-st">${Wd(t)}</span><span>2.0x</span></div></div>
  ${Mu("auto","Lower graphics if the game lags","Turns off when you pick your own graphics")}${Mu("fps","Show frame rate","")}<h3>Court</h3><div class="places" id="o-place">${Fd.map(([o,a])=>`<button id="pl-${o}" data-pl="${o}" aria-pressed="${o===as.place}"><i class="pi ${o}"></i>${a}</button>`).join("")}</div><h3>Game</h3><div class="row"><span>Camera</span><div class="seg" id="o-cam">${$d.map((o,a)=>`<button id="c-${a}" data-c="${a}" aria-pressed="${a===tt.cam}">${o[0]}</button>`).join("")}</div></div>${Mu("dcam","Dunk camera","Swoops in and slows down for big dunks")}<div class="row"><label for="o-vol">Volume <span id="o-vt">${Math.round(tt.vol*100)}%</span></label><input type="range" id="o-vol" min="0" max="1" step="0.05" value="${tt.vol}"></div>${Mu("shake","Camera shake","On dunks and big hits")}<button class="go" id="o-done">Done</button><button class="alt" id="o-def" style="margin-top:10px">Reset to defaults</button><button class="lnk" id="o-dev">Developer menu</button>`,i.scrollTop=s,se("o-q").onclick=o=>{let a=o.target.closest("button");a&&(tt.q=+a.dataset.q,tt.scale=Xt.scale,tt.auto=!1,os(),vt.click(),Vd(tt.q,tt.scale),Vr())};let r=se("o-scale");r.oninput=()=>se("o-st").innerHTML=Wd(+r.value),r.onchange=()=>{se("o-st").innerHTML=Wd(+r.value),tt.scale=+r.value,tt.q=Xt.q,tt.auto=!1,os(),Vd(tt.q,tt.scale),se("o-auto").checked=!1},se("o-place").onclick=o=>{let a=o.target.closest("button");a&&(vt.click(),Dg(a.dataset.pl),os(),Vr())},se("o-cam").onclick=o=>{let a=o.target.closest("button");a&&(tt.cam=+a.dataset.c,os(),vt.click(),Vr())},se("o-dcam").onchange=o=>{tt.dcam=o.target.checked,os()},se("o-auto").onchange=o=>{tt.auto=Xt.auto=o.target.checked,Xt.n=Xt.slow=0,os()},se("o-fps").onchange=o=>{tt.fps=o.target.checked,os(),qd()},se("o-shake").onchange=o=>{tt.shake=o.target.checked,os()},se("o-vol").oninput=o=>{tt.vol=+o.target.value,ur&&(ur.gain.value=tt.vol),se("o-vt").textContent=Math.round(tt.vol*100)+"%",os()},se("o-vol").onchange=()=>vt.bounce(4),se("o-done").onclick=Uu,se("o-dev").onclick=()=>{vt.click(),Ql.show()},se("o-def").onclick=()=>{tt={...ql},Dg(tt.place),os(),ur&&(ur.gain.value=tt.vol),qd(),Vd(tt.q,tt.scale),Vr()},(n&&se(n)||se("q-"+e)).focus({preventScroll:!0})}function Dg(n){as.setPlace(n),tt.place=as.place,Vg()}function Uu(){Ci=!1,se("over").classList.remove("clear"),We&&Ri?ba(Yd[0],Yd[1]):(se("over").hidden=!0,se("gear").focus())}var Ng;function Kg(n){let e=se("toast");e.textContent=n,e.hidden=!1,clearTimeout(Ng),Ng=setTimeout(()=>e.hidden=!0,Math.max(2200,n.length*70))}var Ql=Sg({$:se,esc:ga,sfx:vt,toast:Kg,settings:()=>{Ci=!1,Vr()},close:()=>Uu(),top:()=>{se("overB").scrollTop=0},panel(n,e){let t=se("overB"),i=Ci===2?t.scrollTop:0;Ci=2,se("over").classList.add("clear"),se("over").hidden=!1,t.innerHTML=n,t.scrollTop=i,se(e)?.focus({preventScroll:!0})},resume:()=>{Ri&&Lu()},attach(){We&&!Ye&&(We.dev=Je),window.io&&ht!=="boot"&&(e1(),Ht.connected&&Ql.login())},ask:(n,e)=>new Promise(t=>{if(!Ht||!Ht.connected)return t(null);let i=setTimeout(()=>t(null),6e3),s=()=>Ht.emit("dev",n,e,r=>{clearTimeout(i),t(r)});n==="login"||Ht.devIn?s():Ht.emit("dev","login",{pw:Je.pw},r=>{r&&r.ok?(Ht.devIn=!0,s()):(clearTimeout(i),t(r))})}),changed(){Kl(X),Pi(),Object.keys(X.own).includes(_i)||(_i=Object.keys(X.own)[0]||"regal"),!We&&ht!=="boot"&&(ht==="reveal"||ht==="areveal"||ht==="result"?_n("play"):(Mi(),fr()))},allAnims:()=>PM.map(n=>n.id),load:n=>Kl(n),wipe(){X={...X,coins:100,free:3,fp:2,own:{},team:[],size:1,w:0,l:0,an:[],load:null,seen:0}},info:()=>Ql.info(1),get sv(){return X},get M(){return We},get net(){return Ye},get view(){return Xt},get sel(){return _i},hasNet:!!window.io});addEventListener("keydown",n=>{n.code==="Backquote"&&Je.on&&ht!=="boot"&&!/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)&&(n.preventDefault(),Ci===2?Uu():(We&&!Ri&&ba(),Ql.show()))});function qd(){se("fps").hidden=!tt.fps}se("gear").onclick=()=>{ht!=="boot"&&(vt.click(),Vr())};addEventListener("keydown",n=>{Ci&&n.code==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),Uu())});se("gl").addEventListener("webglcontextlost",()=>{tt={...tt,q:1,scale:Cu?.6:1,auto:!0},os(),Yl(0),Ci=!1,se("over").classList.remove("clear"),se("over").hidden=!1,se("overB").innerHTML='<h2>Graphics stopped</h2><p>Those settings were too much for this device, so they are back to Medium at a safe resolution. Reload the page to carry on. Your mascots and coins are saved.</p><button class="go" id="rl2">Reload</button>',se("rl2").onclick=()=>location.reload()});se("mute").onclick=()=>{ya=X.muted=!ya,Pi(),ht!=="boot"&&Mi()};var ec=n=>{let e=Ct()*100,t=0;for(;t<n.length-1&&e>=n[t];)e-=n[t++];return ji[t]};function kg(){let n=Xd[X.crate],e=!1;if(X.crate==="street"&&X.free>0)X.free--,e=!0;else if(X.coins>=n.price)X.coins-=n.price;else return;let t=Je.on&&Je.force?Je.force:ec(n.o),i=hi.filter(h=>h.rar===t);e&&(i=i.filter(h=>!X.own[h.id])),i.length||(i=hi.filter(h=>!X.own[h.id]&&h.rar!=="legend"&&h.rar!=="mythic")),i.length||(i=hi.filter(h=>h.rar===t));let s=Jl(i).id,r;if(!X.own[s])X.own[s]=1,r="New mascot",X.team.length<3&&X.team.push(s);else if(X.own[s]<5)X.own[s]++,r=`Up to level ${X.own[s]}`;else{let h=n.price/2;X.coins+=h,r=`Already level 5, so you get ${h} coins back`}Pi();let o=va?10:34,a=Array.from({length:o+8},()=>Jl(hi.filter(h=>h.rar===ec(n.o))||hi)?.id||"nugget");a[o]=s,se("strip").innerHTML=a.map(h=>_a(h,`style="--c:${ui[vn[h].rar][1]}"`)).join(""),se("strip").style.transform="translateX(0)",se("reel").hidden=!1,$e={id:s,msg:r,st:"spin",t:0,d:va?1:3.6,end:o*100+46+(Ct()-.5)*60,c:0},ku(),Mi()}function kM(){let n=ji.indexOf(vn[$e.id].rar);$e.st="done",_n("reveal");for(let e=0;e<34;e++)_t.n.emit(Ai+(Ct()-.5)*1.4,.2+Ct()*3,.2,{c:[.86,.86,.84],al:.55,vz:2.4+Ct()*2,v:1,life:1.5,s0:.3,s1:1.5,drag:1.6});n>1&&_t.spark(Ai,2,.5,n>3?[4,.5,.9]:n>2?[4,2.4,.6]:[2.4,.9,3],50+n*20,6),n>3&&(_t.ring(Ai,.8,[.9,.5,.55]),setTimeout(()=>{ht==="reveal"&&_t.spark(Ai,3,1.5,[4,2.4,.6],80,8)},500)),Hs=.2+n*.28,hr=n>3?.6:.25,vt.crate(),vt.win(n),se("again").focus({preventScroll:!0})}se("gl").onclick=()=>{$e&&$e.st==="spin"&&($e.t=Math.max($e.t,$e.d-.35))};var Ug={solo:[["W A S D or arrows","Move anywhere on the court"],["J or Z","Hold to shoot, release in the green. Close to the hoop it dunks. Steals on defence"],["I, V or Shift","Dribble move. Hold a direction: sideways crosses over, at the hoop spins, away steps back, none hesitates"],["Space","Jump: block and rebound"],["K or X","Pass towards where you point, or switch player"],["L or C","Use your power"]],duo:[["Blue: W A S D","Move. Space jumps"],["F, G, H, E","Shoot or steal, pass, power, dribble move"],["Red: arrows","Move. Right Shift jumps"],[", . / M","Shoot or steal, pass, power, dribble move"]]},UM=[["Stick","Move anywhere"],["Shoot","Hold, release in the green. Close to the hoop it dunks"],["Dribble","Beat your defender. The stick picks the move"],["Steal","Same button as Shoot when you are defending"],["Power","Tap when the button is full"]],jg=()=>document.body.classList.contains("touch");function Qg(){for(let n of["panel","head","credit","shade","reel"])se(n).hidden=!0;se("hud").hidden=!1,dr[0]={},dr[1]={},document.activeElement?.blur()}function Fg(){let n=X.team.slice(0,X.size),e=hi.filter(r=>!n.includes(r.id)),t=[],i={star:[8,28,34,24,6],pro:[30,40,20,9,1]}[X.foe]||[60,30,8,2];for(Je.on&&Je.foes.slice(0,X.size).forEach(r=>r&&t.push(r));t.length<X.size;){let r=ec(i),o=e.filter(a=>a.rar===r&&!t.includes(a.id));o.length&&t.push(Jl(o).id)}ht="match",Qg();let s=X.foe==="friend";We=dd({teams:[n.map(r=>({id:r,lvl:X.own[r]||1,load:X.load})),t.map(r=>({id:r,lvl:Je.on&&Je.foeLvl||(s?2:pi[X.foe].lvl),load:C0(s?3:pi[X.foe].lvl)}))],foe:X.foe,len:X.len,ctl:[Je.on&&Je.auto?null:dr[0],s?dr[1]:null]}),Je.on&&(We.dev=Je,We.watch=Je.auto),jd(We),Su=0,se("bPass").hidden=X.size<2,se("padR").hidden=s,(X.seen!==2||s)&&(X.seen=2,Pi(),ba("How to play","Tip off"))}var Yd=["Paused","Keep playing"];function ba(n="Paused",e="Keep playing"){if(!We)return;Ri=!0,Yd=[n,e];let t=We.teams.map(i=>i.map(s=>`<b>${s.m.name}</b>: ${s.m.pow.toLowerCase()}`).join("<br>"));se("overB").innerHTML=`<h2>${Ye?"Menu":n}</h2><div class="keysl">${(!Ye&&X.foe==="friend"?Ug.duo:jg()?UM:Ug.solo).map(i=>`<b>${i[0]}</b><span>${i[1]}</span>`).join("")}</div><p>Blue, scoring to the right<br>${t[0]}</p><p>Red, scoring to the left<br>${t[1]}</p><button class="go" id="res">${e}</button><div class="two"><button class="alt" id="pset">Settings</button><button class="alt" id="quit">Leave match</button></div>`,se("over").hidden=!1,se("res").onclick=Lu,se("pset").onclick=()=>{vt.click(),Vr()},se("quit").onclick=()=>{Lu();let i=Ye;Zl(),i?(Ht.emit("leave"),Wi=null,_n("online")):_n("play")},se("res").focus()}function Lu(){Ci=!1,se("over").classList.remove("clear"),se("over").hidden=!0,Ri=!1;for(let n of dr)for(let e in n)delete n[e];document.activeElement?.blur()}function Zl(){Ci=!1,se("over").classList.remove("clear"),We=null,Ye=null,Iu(Bs),Jd=[]}function FM(){let[n,e]=We.score,t=n>e,i=X.foe==="friend",s=H0(We),r=i?0:We.teams[0].reduce((a,h)=>a+h.flair,0),o=We.watch?0:i?40:Math.round(We.D.win*(t?1:.4)+n*4)+r;X.coins+=o,!i&&!We.watch&&(t?X.w++:X.l++),Pi(),wn={sc:[n,e],style:r,won:t,fr:i,earn:o,win:t?0:1,mvp:{id:s.m.id,pts:s.pts,blk:s.blk,ste:s.ste,ank:s.ank},ids:We.teams[t?0:1].map(a=>a.m.id)},Zl(),t&&vt.win(3),Hs=t?1:0,_n("result")}se("pause").onclick=()=>ba();addEventListener("blur",()=>{dr.forEach((n,e)=>{for(let t in n)(t.startsWith("d_")||t==="jump")&&(n[t]=!1);We&&Nu(e,0,0)})});document.addEventListener("visibilitychange",()=>{document.hidden&&We&&!Ri&&!Ye&&ba()});var Ht=null,Wi=null,Gr="",Du=0,OM=(n,e,t)=>Ht.volatile?Ht.emit("k",n,e?1:0,t):0;function e1(){if(Ht)return;Ht=window.io({transports:["websocket","polling"]});let n=()=>{if(ht==="online"){let e=document.activeElement?.id;Mi(),e&&se(e)?.focus()}};Ht.on("connect",()=>{Gr="",Ht.devIn=!1,n()}),Ht.on("say",e=>Kg(String(e))),Ht.on("disconnect",()=>{Wi=null,Gr="Lost the connection to the server. Trying again.",Ye?(Zl(),se("over").hidden=!0,Ri=!1,_n("online")):n()}),Ht.on("connect_error",()=>{Gr="The game server is not answering. Trying again.",n()}),Ht.on("err",e=>{Gr=e,n()}),Ht.on("room",e=>{Wi=e,Gr="",n()}),Ht.on("begin",e=>{ht="match",$e=null,Qg(),Ci=!1,se("over").classList.remove("clear"),se("over").hidden=!0,Ri=!1,We=dd({teams:e.teams,foe:"pro",len:e.len}),We.ev=[],Ye={you:e.you,buf:[],px:null},jd(We,!0),se("bPass").hidden=e.teams[0].length<2,se("padR").hidden=!1}),Ht.on("s",e=>{if(!Ye||!We)return;e.at=performance.now(),Ye.buf.push(e),Ye.buf.length>30&&Ye.buf.shift();let t=e.ev;e.ev=[],We.ev.push(...t)}),Ht.on("end",e=>{if(!Ye)return;let t=We.pl[Ye.you],i=e.sc[t.team]>e.sc[1-t.team],s=Math.round((i?180:70)+e.sc[t.team]*3),r=e.sc[0]>e.sc[1]?0:1;X.coins+=s,i?X.w++:X.l++,Pi(),wn={online:1,sc:e.sc,won:i,win:r,earn:s,mvp:e.mvp,ids:We.teams[r].map(o=>o.m.id)},Zl(),se("over").hidden=!0,Ri=!1,Hs=i?1:0,i&&vt.win(3),_n("result")}),Ht.on("closed",e=>{Wi=null,Gr=e,Ye?(Zl(),_n("online")):n()})}function BM(n){let e=Ye.buf;if(!e.length)return;let t=performance.now()-80,i=e.length-1;for(;i>0&&e[i].at>t;)i--;let s=e[i],r=e[i+1]||s,o=r===s?0:mn((t-s.at)/Math.max(1,r.at-s.at),0,1),a=e[e.length-1];G0(We,o>.5?r:s),We.pl.forEach((b,_)=>{let w=s.p[_],E=r.p[_];Math.hypot(E[0]-w[0],E[2]-w[2])>7||(b.x=Ft(w[0],E[0],o),b.y=Ft(w[1],E[1],o),b.z=Ft(w[2],E[2],o));let x=Ft(w[6],E[6],o),T=Ft(w[7],E[7],o),y=Math.hypot(x,T)||1;b.dx=x/y,b.dz=T/y,w[14]&&E[14]&&w[14][0]===E[14][0]&&(b.dunk.t=Ft(w[14][1],E[14][1],o)),w[15]&&E[15]&&w[15][1]<=E[15][1]&&b.mv&&(b.mv.t=Ft(w[15][1],E[15][1],o)),w[11]&&E[11]&&(b.chT=Ft(w[12],E[12],o)),w[19]<=E[19]&&(b.dr=Ft(w[19],E[19],o))}),Math.hypot(r.b[0]-s.b[0],r.b[2]-s.b[2])<3&&(We.b.x=Ft(s.b[0],r.b[0],o),We.b.y=Ft(s.b[1],r.b[1],o),We.b.z=Ft(s.b[2],r.b[2],o));let h=We.pl[Ye.you],l=dr[0],c=a.p[Ye.you],u=We.ph==="play"&&!h.stun&&!h.dunk&&!h.mv&&!h.hold&&!(h.beat>0)&&!h.fx.slide&&!h.fx.ram&&!(h.fx.leaf>0)&&!(h.fx.snat>0)&&!(h.fx.push>0);if(h.ch&&l.act&&Du&&(h.chT=(performance.now()-Du)/1e3),Ye.px==null||!u||Math.hypot(Ye.px-c[0],Ye.pz-c[2])>2.4){Ye.px=h.x,Ye.pz=h.z,Ye.vx=h.vx,Ye.vz=h.vz;return}let f=(4.7+h.m.st[0]*.33+.33)*(We.b.own===h?.93:1)*(h.ch?.12:1)*(h.ink?.3:1),d=(h.gnd?44:9)*n,m=(l.mx||0)*f-Ye.vx,S=(l.mz||0)*f-Ye.vz,g=Math.hypot(m,S)||1,p=Math.min(1,d/g);Ye.vx+=m*p,Ye.vz+=S*p,Ye.px=mn(Ye.px+Ye.vx*n,-Bi,Bi),Ye.pz=mn(Ye.pz+Ye.vz*n,-di,di);let v=1-Math.exp(-5*n);Ye.px+=(c[0]+c[3]*.05-Ye.px)*v,Ye.pz+=(c[2]+c[5]*.05-Ye.pz)*v,h.x=Ye.px,h.z=Ye.pz,h.vx=Ye.vx,h.vz=Ye.vz}function zM(n){e1();let e=Gr?`<p class="err">${ga(Gr)}</p>`:"";if(!Object.keys(X.own).length){n.innerHTML=`<h2>Play real people</h2><p>You need a mascot first. You have ${X.free} free crates waiting.</p><button class="go" id="first">Go to the crates</button>`,se("first").onclick=()=>_n("crates");return}if(Wi){let r=Wi,o=a=>Array.from({length:r.size},(h,l)=>{let c=r.players.filter(u=>u.team===a)[l];return`<div style="--c:${a?"#b3222c":"#1c4aa8"}">${c?_a(c.id):""}<span>${c?ga(c.name)+(c.you?" (you)":""):"Open spot"}<small>${c?vn[c.id].name:"computer fills in"}</small></span></div>`}).join("");n.innerHTML=`${e}<h2>${r.pub?"Finding players":"Private room"}</h2>${r.pub?"":`<p>Send friends this code:</p><p class="cn code">${r.code}</p>`}<div class="slots"><div style="all:unset;display:grid;gap:8px;align-content:start">${o(0)}</div><div style="all:unset;display:grid;gap:8px;align-content:start">${o(1)}</div></div>${r.starts!=null?`<p><b>Tip-off in <span id="cd">${r.starts}</span> seconds.</b></p>`:""}${r.host?`<button class="go" id="ns">${r.players.length<r.size*2?"Start with computer players":"Start the game"}</button>`:"<p>Waiting for the host to start.</p>"}<div class="two"><button class="alt" id="sw">Switch side</button><button class="alt" id="lv">Leave</button></div><p class="note">You play as your starter. Change it in the Locker.</p>`,r.host&&(se("ns").onclick=()=>Ht.emit("start")),se("sw").onclick=()=>Ht.emit("side"),se("lv").onclick=()=>{Ht.emit("leave"),Wi=null,Mi()};return}let t=Ht.connected;n.innerHTML=`${e}<h2>Play real people</h2><label for="nick">Your name</label><input id="nick" maxlength="14" autocomplete="nickname" value="${ga(X.name)}" placeholder="Player">${Au("osize","Game size",[[1,"1 v 1"],[2,"2 v 2"],[3,"3 v 3"]],X.osize)}<button class="go" id="quick" ${t?"":"disabled"}>${t?"Find a game":"Connecting"}</button><button class="alt" id="mk" style="margin:10px 0 14px" ${t?"":"disabled"}>Make a private room</button><label for="jc">Have a room code?</label><div class="join"><input id="jc" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="Code"><button class="alt" id="jn" ${t?"":"disabled"}>Join</button></div>`;let i=()=>(X.name=se("nick").value.trim().slice(0,14),Pi(),{name:X.name,id:X.team[0],size:X.osize,load:X.load});se("nick").onchange=i,$g(n),se("quick").onclick=()=>Ht.emit("quick",i()),se("mk").onclick=()=>Ht.emit("create",i());let s=()=>Ht.emit("join",{...i(),code:se("jc").value});se("jn").onclick=s,se("jc").onkeydown=r=>r.key==="Enter"&&s()}setInterval(()=>{let n=se("cd");n&&Wi&&Wi.starts>0&&(n.textContent=--Wi.starts)},1e3);var HM={KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",Space:"jump",KeyJ:"act",KeyZ:"act",KeyK:"pass",KeyX:"pass",KeyL:"power",KeyC:"power",KeyI:"dr",KeyV:"dr",ShiftLeft:"dr",ShiftRight:"dr"},GM=[{KeyA:"l",KeyD:"r",KeyW:"u",KeyS:"d",Space:"jump",KeyF:"act",KeyG:"pass",KeyH:"power",KeyE:"dr"},{ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d",ShiftRight:"jump",Comma:"act",Period:"pass",Slash:"power",KeyM:"dr"}];function Nu(n,e,t){let i=Math.hypot(e,t),s=dr[n];if(i>1&&(e/=i,t/=i),i<.18&&(e=t=0),s.mx=e,s.mz=t,Ye){let r=Math.round(e*20)/20,o=Math.round(t*20)/20;(r!==Ye.sx||o!==Ye.sz)&&(Ye.sx=r,Ye.sz=o,Ht.emit("m",r,o))}}function Zd(n,e,t){let i=dr[n];if("lrud".includes(e)){i["d_"+e]=t,Nu(n,(i.d_r?1:0)-(i.d_l?1:0),(i.d_d?1:0)-(i.d_u?1:0));return}let s=i[e];if(!Ye)return F0(i,e,t);i[e]=t,!!s!=!!t&&(e==="act"&&t&&(Du=performance.now()),OM(e,t,e==="act"&&!t?Math.round(performance.now()-Du)/1e3:void 0))}function t1(n,e){if(!(!We||n.ctrlKey||n.metaKey||Ci)){if(e&&(n.code==="Escape"||n.code==="KeyP")){n.preventDefault(),Ri?Lu():ba();return}Ri||((!Ye&&X.foe==="friend"?GM:[HM]).forEach((t,i)=>{let s=t[n.code];s&&(n.preventDefault(),n.repeat||Zd(i,s,e))}),e&&jg()&&Qd(!1))}}addEventListener("keydown",n=>t1(n,!0));addEventListener("keyup",n=>t1(n,!1));var Qd=n=>{document.body.classList.toggle("touch",n),document.body.classList.toggle("keys",!n)};Qd(matchMedia("(pointer:coarse)").matches);addEventListener("touchstart",()=>Qd(!0),{passive:!0});Object.entries({bJump:"jump",bShoot:"act",bPass:"pass",bPower:"power",bDr:"dr"}).forEach(([n,e])=>{let t=se(n),i=()=>{t.classList.remove("dn"),Zd(0,e,!1)};t.tabIndex=-1,t.addEventListener("pointerdown",s=>{s.preventDefault(),t.classList.add("dn");try{t.setPointerCapture(s.pointerId)}catch{}Zd(0,e,!0)}),["pointerup","pointercancel","lostpointercapture"].forEach(s=>t.addEventListener(s,i)),t.addEventListener("contextmenu",s=>s.preventDefault())});{let n=se("padL"),e=se("knob"),t=!1,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,h=(r.clientX-o.left-a)/a*1.35,l=(r.clientY-o.top-a)/a*1.35,c=Math.hypot(h,l);c>1&&(h/=c,l/=c),e.style.transform=`translate(${h*a*.62}px,${l*a*.62}px)`,Nu(0,h,l)},s=()=>{t=!1,e.style.transform="",Nu(0,0,0)};n.addEventListener("pointerdown",r=>{r.preventDefault(),t=!0;try{n.setPointerCapture(r.pointerId)}catch{}i(r)}),n.addEventListener("pointermove",r=>t&&i(r)),["pointerup","pointercancel","lostpointercapture"].forEach(r=>n.addEventListener(r,s)),n.addEventListener("contextmenu",r=>r.preventDefault())}async function Og(n){try{Kl(JSON.parse(localStorage.getItem("mascotball-v2")))}catch{}Kl(n&&n.sv),ya=X.muted,tt={...ql,...X.opt||{}},tt.q=[0,1,2].includes(tt.q)?tt.q:ql.q,tt.scale=mn(+tt.scale||ql.scale,.5,2),tt.vol=mn(+tt.vol,0,1),tt.cam=[0,1,2].includes(tt.cam)?tt.cam:0,Fd.some(t=>t[0]===tt.place)||(tt.place="park");try{localStorage.getItem("mascotball-gfx")&&(tt={...tt,q:1,scale:Cu?.6:1,auto:!0},os(),Yl(0))}catch{}qd(),await new Promise(t=>setTimeout(t,40)),await Promise.race([document.fonts?.load('800 40px "Barlow Condensed"').catch(()=>{}),new Promise(t=>setTimeout(t,1500))]);let e=new URLSearchParams(location.search).get("q");try{Xt=new vu(se("gl"),e?+e:tt.q,tt.scale,tt.auto)}catch{se("body").innerHTML="<h2>3D is switched off</h2><p>Mascotball needs WebGL. Turn on hardware acceleration in your browser settings, or open this page in another browser.</p>";return}ma=new Yi,En=new $n(27,1,.5,400),En.position.set(Ai,1.8,12),Tu=new ol(1,3);{let t=Tu.attributes.position;for(let i=0;i<t.count;i++){nn.fromBufferAttribute(t,i);let s=Math.max(Math.abs(nn.x),Math.abs(nn.y),Math.abs(nn.z)),r=1/Ft(1,s,.8)*(.95+.07*sn(nn.x*9+nn.y*7)*sn(nn.z*8));t.setXYZ(i,nn.x*r*.72,nn.y*r*1.5,nn.z*r*.62)}Tu.computeVertexNormals()}Hg=Sn("#b8384a",.35,{clearcoat:.6}),as=gg(Xt.gl,ma,Xt.q,tt.place),Vg(),_t=new _u(ma),an=xg(ii),cr=new ft,Bs=new ft,ma.add(cr,Bs),Tg(),addEventListener("resize",Tg),window.io&&(se("t-online").hidden=!1),_n("play"),Wg(1,!0),requestAnimationFrame(Xg),setTimeout(mM,600)}window.claude?.hot?.snapshot?.(()=>({sv:X}));window.mascotball={get M(){return We},get view(){return Xt},get room(){return Wi},get net(){return Ye}};window.claude?.hot?.ready?window.claude.hot.ready(Og):Og(window.claude?.hot?.data??{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
