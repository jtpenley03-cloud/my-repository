(()=>{var Bd=0,hu=1,kd=2;var dr=1,zd=2,ra=3,ki=0,fn=1,Qt=2,pr=0,zs=1,bo=2,uu=3,fu=4,Hd=5;var mr=100,Gd=101,Vd=102,Wd=103,Xd=104,qd=200,Yd=201,$d=202,Zd=203,du=204,pu=205,Jd=206,Kd=207,jd=208,Qd=209,ep=210,tp=211,np=212,ip=213,sp=214,Ll=0,Dl=1,Nl=2,Wr=3,Ul=4,Fl=5,Ol=6,Bl=7,hc=0,rp=1,ap=2,zi=0,mu=1,gu=2,xu=3,gr=4,_u=5,vu=6,yu=7,Kh="attached",op="detached",Mu=300,xr=301,aa=302,uc=303,fc=304,os=1e3,Fi=1001,kl=1002,vn=1003,lp=1004;var So=1005;var Sn=1006,dc=1007;var cs=1008;var Yn=1009,bu=1010,Su=1011,oa=1012,pc=1013,ri=1014,ai=1015,oi=1016,mc=1017,gc=1018,_r=1020,Eu=35902,wu=35899,Tu=1021,Au=1022,xi=1023,ls=1026,hs=1027,xc=1028,_c=1029,Hs=1030,vc=1031;var yc=1033,Eo=33776,wo=33777,To=33778,Ao=33779,Mc=35840,bc=35841,Sc=35842,Ec=35843,wc=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,Ro=37490,Pc=37491,Ic=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,kc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,$c=36283,Zc=36284,Co=36285,Jc=36286;var Ba=2300,zl=2301,Pl=2302,jh=2303,Qh=2400,eu=2401,tu=2402;var cp=3200,Ru=3201;var Po=0,hp=1,us="",zn="srgb",ka="srgb-linear",za="linear",At="srgb";var Il=7680;var up=519,fp=512,dp=513,pp=514,Cu=515,mp=516,gp=517,Pu=518,Iu=519,xp=35044;var Lu="300 es",pi=2e3,Xr=2001;function g0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function x0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){let n=Ha("canvas");return n.style.display="block",n}var Qf={},qr=null;function Du(...n){let e="THREE."+n.shift();qr?qr("log",e,...n):console.log(e,...n)}function vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=vp(n);let e="THREE."+n.shift();if(qr)qr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=vp(n);let e="THREE."+n.shift();if(qr)qr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function or(...n){let e=n.join(" ");e in Qf||(Qf[e]=!0,Ze(...n))}function yp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Mp={[Ll]:Ll,[Nl]:Ol,[Ul]:Ul,[Wr]:Fl,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Fl]:Wr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,Na=Math.PI/180,Yr=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function _0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function v0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ua(n,e,t){return(1-t)*n+t*e}function y0(n,e,t,i){return Ua(n,e,1-Math.exp(-t*i))}function M0(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function S0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function E0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function w0(n,e){return n+Math.random()*(e-n)}function T0(n){return n*(.5-Math.random())}function A0(n){n!==void 0&&(ed=n);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(n){return n*Na}function C0(n){return n*Yr}function P0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function I0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Uu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bp(n,e){if(e.constructor===Float32Array)return n;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sp(n,e){if(e.constructor===Float32Array)return n;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Kc={DEG2RAD:Na,RAD2DEG:Yr,generateUUID:Gs,clamp:gt,euclideanModulo:Nu,mapLinear:_0,inverseLerp:v0,lerp:Ua,damp:y0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:E0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:L0,normalize:Sp,denormalize:bp},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new P,td=new Hn,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],_=s[1],M=s[4],v=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*T,r[3]=a*m+o*M+l*w,r[6]=a*g+o*v+l*x,r[1]=c*y+h*_+u*T,r[4]=c*m+h*M+u*w,r[7]=c*g+h*v+u*x,r[2]=f*y+d*_+p*T,r[5]=f*m+d*M+p*w,r[8]=f*g+d*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new et,nd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:e,whitePoint:i,transfer:za,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var yt=D0();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cr===void 0&&(Cr=Ha("canvas")),Cr.width=e.width,Cr.height=e.height;let s=Cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(as(t[i]/255)*255):t[i]=as(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var U0=0,Ch=new P,Gn=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=Sn,a=cs,o=xi,l=Yn,c=n.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Gs(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Mu;Gn.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(g+1)/2,w=(h+f)/4,x=(u+y)/4,S=(p+m)/4;return M>v&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=x/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ga=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,y,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,O0)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ts.crossVectors(i,Qn),Ts.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ts.crossVectors(i,Qn)),Ts.normalize(),sl.crossVectors(Qn,Ts),s[0]=Ts.x,s[4]=sl.x,s[8]=Qn.x,s[1]=Ts.y,s[5]=sl.y,s[9]=Qn.y,s[2]=Ts.z,s[6]=sl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],T=i[15],w=s[0],x=s[4],S=s[8],I=s[12],C=s[1],N=s[5],z=s[9],$=s[13],L=s[2],Y=s[6],Q=s[10],V=s[14],k=s[3],U=s[7],B=s[11],J=s[15];return r[0]=a*w+o*C+l*L+c*k,r[4]=a*x+o*N+l*Y+c*U,r[8]=a*S+o*z+l*Q+c*B,r[12]=a*I+o*$+l*V+c*J,r[1]=h*w+u*C+f*L+d*k,r[5]=h*x+u*N+f*Y+d*U,r[9]=h*S+u*z+f*Q+d*B,r[13]=h*I+u*$+f*V+d*J,r[2]=p*w+y*C+m*L+g*k,r[6]=p*x+y*N+m*Y+g*U,r[10]=p*S+y*z+m*Q+g*B,r[14]=p*I+y*$+m*V+g*J,r[3]=_*w+M*C+v*L+T*k,r[7]=_*x+M*N+v*Y+T*U,r[11]=_*S+M*z+v*Q+T*B,r[15]=_*I+M*$+v*V+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],_=l*d-c*f,M=o*d-c*u,v=o*f-l*u,T=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return t*(y*_-m*M+g*v)-i*(p*_-m*T+g*w)+s*(p*M-y*T+g*x)-r*(p*v-y*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],_=t*o-i*a,M=t*l-s*a,v=t*c-r*a,T=i*l-s*o,w=i*c-r*o,x=s*c-r*l,S=h*y-u*p,I=h*m-f*p,C=h*g-d*p,N=u*m-f*y,z=u*g-d*y,$=f*g-d*m,L=_*$-M*z+v*N+T*C-w*I+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return e[0]=(o*$-l*z+c*N)*Y,e[1]=(s*z-i*$-r*N)*Y,e[2]=(y*x-m*w+g*T)*Y,e[3]=(f*w-u*x-d*T)*Y,e[4]=(l*C-a*$-c*I)*Y,e[5]=(t*$-s*C+r*I)*Y,e[6]=(m*v-p*x-g*M)*Y,e[7]=(h*x-f*v+d*M)*Y,e[8]=(a*z-o*C+c*S)*Y,e[9]=(i*C-t*z-r*S)*Y,e[10]=(p*w-y*v+g*_)*Y,e[11]=(u*v-h*w-d*_)*Y,e[12]=(o*I-a*N-l*S)*Y,e[13]=(t*N-i*I+s*S)*Y,e[14]=(y*M-p*T-m*_)*Y,e[15]=(h*T-u*M+f*_)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,y=a*h,m=a*u,g=o*u,_=l*c,M=l*h,v=l*u,T=i.x,w=i.y,x=i.z;return s[0]=(1-(y+g))*T,s[1]=(d+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Xr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===pi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Xr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new P,Si=new ct,F0=new P(0,0,0),O0=new P(1,1,1),Ts=new P,sl=new P,Qn=new P,sd=new ct,rd=new Hn,mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,ad=new P,Ir=new Hn,ts=new ct,rl=new P,Ta=new P,k0=new P,z0=new Hn,od=new P(1,0,0),ld=new P(0,1,0),cd=new P(0,0,1),hd={type:"added"},H0={type:"removed"},Lr={type:"childadded",child:null},Ph={type:"childremoved",child:null},Ot=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new mi,i=new Hn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new et}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rl.copy(e):rl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Ta,rl,this.up):ts.lookAt(rl,Ta,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ts),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new P(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},al={h:0,s:0,l:0};function Ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Nu(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ih(a,r,e+1/3),this.g=Ih(a,r,e),this.b=Ih(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return yt.workingToColorSpace(Ln.copy(this),e),Math.round(gt(Ln.r*255,0,255))*65536+Math.round(gt(Ln.g*255,0,255))*256+Math.round(gt(Ln.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=zn){yt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(al);let i=Ua(As.h,al.h,t),s=Ua(As.s,al.s,t),r=Ua(As.l,al.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new We;We.NAMES=Ep;var Wa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new P,ns=new P,Lh=new P,is=new P,Dr=new P,Nr=new P,ud=new P,Dh=new P,Nh=new P,Uh=new P,Fh=new It,Oh=new It,Bh=new It,Is=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),ns.subVectors(i,t),Lh.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ns),l=Ei.dot(Lh),c=ns.dot(ns),h=ns.dot(Lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,i),Bh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),ns.subVectors(e,t),Ei.cross(ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ei.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,i),Nr.subVectors(r,i),Dh.subVectors(e,i);let l=Dr.dot(Dh),c=Nr.dot(Dh);if(l<=0&&c<=0)return t.copy(i);Nh.subVectors(e,s);let h=Dr.dot(Nh),u=Nr.dot(Nh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Dr,a);Uh.subVectors(e,r);let d=Dr.dot(Uh),p=Nr.dot(Uh);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Nr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ud.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(ud,o);let g=1/(m+y+f);return a=y*g,o=f*g,t.copy(i).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),ll.subVectors(this.max,Aa),Ur.subVectors(e.a,Aa),Fr.subVectors(e.b,Aa),Or.subVectors(e.c,Aa),Rs.subVectors(Fr,Ur),Cs.subVectors(Or,Fr),nr.subVectors(Ur,Or);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-nr.z,nr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,nr.z,0,-nr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-nr.y,nr.x,0];return!kh(t,Ur,Fr,Or,ll)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Ur,Fr,Or,ll))?!1:(cl.crossVectors(Rs,Cs),t=[cl.x,cl.y,cl.z],kh(t,Ur,Fr,Or,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new P,new P,new P,new P,new P,new P,new P,new P],wi=new P,ol=new Ai,Ur=new P,Fr=new P,Or=new P,Rs=new P,Cs=new P,nr=new P,Aa=new P,ll=new P,cl=new P,ir=new P;function kh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ir.fromArray(n,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new P,hl=new _e,V0=0,Wt=class extends Oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xp,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sp(e,this.array)}};var Xa=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qa=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},W0=new Ai,Ra=new P,zh=new P,ti=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):W0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(zh)),this.expandByPoint(Ra.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,di=new ct,Hh=new Ot,Br=new P,ei=new Ai,Ca=new Ai,_n=new P,Dt=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?qa:Xa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(ei.min,Ca.min),ei.expandByPoint(_n),_n.addVectors(ei.max,Ca.max),ei.expandByPoint(_n)):(ei.expandByPoint(Ca.min),ei.expandByPoint(Ca.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),_n.add(Br)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new P,l[I]=new P;let h=new P,u=new P,f=new P,d=new _e,p=new _e,y=new _e,m=new P,g=new P;function _(I,C,N){c[I]=c[C]=c[N]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let z=1/(p.x*y.y-y.x*p.y);isFinite(z)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(z),o[I].add(m),o[C].add(m),o[N].add(m),l[I].add(g),l[C].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,C=M.length;I<C;++I){let N=M[I],z=N.start,$=N.count;for(let L=z,Y=z+$;L<Y;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new P,T=new P,w=new P,x=new P;function S(I){w.fromBufferAttribute(s,I),x.copy(w);let C=o[I];v.copy(C),v.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(x,C);let z=T.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,z)}for(let I=0,C=i.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Wt(f,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new P,q0=new P,Y0=new et,Ti=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gh.subVectors(i,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Y0.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,Bi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=zs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new P,Vh=new P,ul=new P,fl=new P,Jr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vh.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),fl.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=fl.dot(this.direction),l=-fl.dot(ul),c=fl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(ul,f),d}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,S,I,C,N,z,$,L,Y,Q,V,k;if(v>=T&&v>=w?(I=l,z=u,Y=p,k=g,l>=0?(x=c,S=h,C=f,N=d,$=y,L=m,Q=_,V=M):(x=h,S=c,C=d,N=f,$=m,L=y,Q=M,V=_)):T>=w?(I=c,z=f,Y=y,k=_,c>=0?(x=h,S=l,C=d,N=u,$=m,L=p,Q=M,V=g):(x=l,S=h,C=u,N=d,$=p,L=m,Q=g,V=M)):(I=h,z=d,Y=m,k=M,h>=0?(x=l,S=c,C=u,N=f,$=p,L=y,Q=g,V=_):(x=c,S=l,C=f,N=u,$=y,L=p,Q=_,V=g)),I===0)return null;let U=x/I,B=S/I,J=1/I,se=C-U*z,Ie=N-B*z,H=$-U*Y,ue=L-B*Y,be=Q-U*k,Ee=V-B*k,A=be*ue-Ee*H,G=se*Ee-Ie*be,pe=H*Ie-ue*se;if(s){if(A<0||G<0||pe<0)return null}else if((A<0||G<0||pe<0)&&(A>0||G>0||pe>0))return null;let te=A+G+pe;if(te===0)return null;let K=J*(A*z+G*Y+pe*k);return(te>0?K<0:K>0)?null:this.at(K/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new ct,sr=new Jr,dl=new ti,dd=new P,pl=new P,ml=new P,gl=new P,Wh=new P,xl=new P,pd=new P,_l=new P,xt=class extends Ot{constructor(e=new Dt,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Wh.fromBufferAttribute(u,e),a?xl.addScaledVector(Wh,h):xl.addScaledVector(Wh.sub(t),h))}t.add(xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(dl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(dl,dd)===null||sr.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),sr.copy(e.ray).applyMatrix4(fd),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let w=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=vl(this,g,e,i,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=vl(this,a,e,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let w=v,x=v+1,S=v+2;s=vl(this,g,e,i,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=m,M=m+1,v=m+2;s=vl(this,a,e,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Z0(n,e,t,i,s,r,a,o){let l;if(e.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;_l.copy(o),_l.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:n}}function vl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,gl);let h=Z0(n,e,t,i,pl,ml,gl,pd);if(h){let u=new P;Is.getBarycoord(pd,pl,ml,gl,u),s&&(h.uv=Is.getInterpolatedAttribute(s,o,l,c,u,new _e)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,l,c,u,new _e)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Is.getNormal(pl,ml,gl,f.normal),h.face=f,h.barycoord=u}return h}var Pa=new It,md=new It,gd=new It,J0=new It,xd=new ct,yl=new P,Xh=new ti,_d=new ct,qh=new Jr,Ya=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),e.ray.intersectsSphere(Xh)!==!1&&(_d.copy(s).invert(),qh.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;md.fromBufferAttribute(s.attributes.skinIndex,e),gd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pa.copy(t),t.set(0,0,0,0)):(Pa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gd.getComponent(r);if(a!==0){let o=md.getComponent(r);xd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(J0.copy(Pa).applyMatrix4(xd),a)}}return t.isVector4&&(t.w=Pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},jr=class extends Gn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vn,h=vn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new ct,K0=new ct,$a=class n{constructor(e=[],t=[]){this.uuid=Gs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:K0;vd.multiplyMatrices(o,t[r]),vd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new jr(t,e,e,xi,ai);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ls=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new ct,yd=new ct,Ml=[],Md=new Ai,j0=new ct,Ia=new xt,La=new ti,ni=class extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Md.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),La.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),yd.multiplyMatrices(i,kr),Ia.matrixWorld=yd,Ia.raycast(e,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,t.push(l)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,xc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rr=new ti,Q0=new _e(.5,.5),bl=new P,Ds=class{constructor(e=new Ti,t=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-_).normalize(),s[1].setComponents(c+a,d+h,g+p,T+_).normalize(),s[2].setComponents(c+o,d+u,g+y,T+M).normalize(),s[3].setComponents(c-o,d-u,g-y,T-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,g-m,T-v).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-v).normalize(),t===pi)s[5].setComponents(c+l,d+f,g+m,T+v).normalize();else if(t===Xr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=Q0.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bl.x=s.normal.x>0?e.max.x:e.min.x,bl.y=s.normal.y>0?e.max.y:e.min.y,bl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new ct,Wl=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ds),i[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xl=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new ct,nu=new Jr,Sl=new ti,El=new P,Za=class extends Ot{constructor(e=new Dt,t=new Xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;Sd.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);El.fromBufferAttribute(u,m),Ed(El,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)El.fromBufferAttribute(u,p),Ed(El,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ed(n,e,t,i,s,r,a){let o=nu.distanceSqToPoint(n);if(o<t){let l=new P;nu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ja=class extends Gn{constructor(e=[],t=xr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ka=class extends Gn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Gn{constructor(e,t,i=ri,s,r,a,o=vn,l=vn,c,h=ls,u=1){if(h!==ls&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends Ci{constructor(e,t=ri,i=xr,s,r,a=vn,o=vn,l,c=ls){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bt=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(y,m,g,_,M,v,T,w,x,S,I){let C=v/x,N=T/S,z=v/2,$=T/2,L=w/2,Y=x+1,Q=S+1,V=0,k=0,U=new P;for(let B=0;B<Q;B++){let J=B*N-$;for(let se=0;se<Y;se++){let Ie=se*C-z;U[y]=Ie*_,U[m]=J*M,U[g]=L,c.push(U.x,U.y,U.z),U[y]=0,U[m]=0,U[g]=w>0?1:-1,h.push(U.x,U.y,U.z),u.push(se/x),u.push(1-B/S),V+=1}}for(let B=0;B<S;B++)for(let J=0;J<x;J++){let se=f+J+Y*B,Ie=f+J+Y*(B+1),H=f+(J+1)+Y*(B+1),ue=f+(J+1)+Y*B;l.push(se,Ie,ue),l.push(Ie,H,ue),k+=6}o.addGroup(d,k,I),d+=k,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},eo=class n extends Dt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,y=s+1,m=new P,g=new P;for(let _=0;_<=p;_++){let M=0,v=0,T=0,w=0;if(_<=i){let I=_/i,C=I*Math.PI/2;v=-h-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),M=I*u}else if(_<=i+r){let I=(_-i)/r;v=-h+I*t,T=e,w=0,M=u+I*f}else{let I=(_-i-r)/i,C=I*Math.PI/2;v=h+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),M=u+f+I*u}let x=Math.max(0,Math.min(1,M/d)),S=0;_===0?S=.5/s:_===p&&(S=-.5/s);for(let I=0;I<=s;I++){let C=I/s,N=C*Math.PI*2,z=Math.sin(N),$=Math.cos(N);g.x=-T*$,g.y=v,g.z=T*z,o.push(g.x,g.y,g.z),m.set(-T*$,w,T*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+S,x)}if(_>0){let I=(_-1)*y;for(let C=0;C<s;C++){let N=I+C,z=I+C+1,$=_*y+C,L=_*y+C+1;a.push(N,z,$),a.push(z,L,$)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qr=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function _(){let v=new P,T=new P,w=0,x=(t-e)/i;for(let S=0;S<=r;S++){let I=[],C=S/r,N=C*(t-e)+e;for(let z=0;z<=s;z++){let $=z/s,L=$*l+o,Y=Math.sin(L),Q=Math.cos(L);T.x=N*Y,T.y=-C*i+m,T.z=N*Q,u.push(T.x,T.y,T.z),v.set(Y,x,Q).normalize(),f.push(v.x,v.y,v.z),d.push($,1-C),I.push(p++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=y[I][S],N=y[I+1][S],z=y[I+1][S+1],$=y[I][S+1];(e>0||I!==0)&&(h.push(C,N,$),w+=3),(t>0||I!==r-1)&&(h.push(N,z,$),w+=3)}c.addGroup(g,w,0),g+=w}function M(v){let T=p,w=new _e,x=new P,S=0,I=v===!0?e:t,C=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let L=z/s*l+o,Y=Math.cos(L),Q=Math.sin(L);x.x=I*Q,x.y=m*C,x.z=I*Y,u.push(x.x,x.y,x.z),f.push(0,C,0),w.x=Y*.5+.5,w.y=Q*.5*C+.5,d.push(w.x,w.y),p++}for(let z=0;z<s;z++){let $=T+z,L=N+z;v===!0?h.push(L,L+1,$):h.push(L+1,L,$),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ns=class n extends bt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new P,v=new P,T=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],v),d(t[w+2],T),l(M,v,T,_)}function l(_,M,v,T){let w=T+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let I=_.clone().lerp(v,S/w),C=M.clone().lerp(v,S/w),N=w-S;for(let z=0;z<=N;z++)z===0&&S===w?x[S][z]=I:x[S][z]=I.clone().lerp(C,z/N)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let C=Math.floor(I/2);I%2===0?(f(x[S][C+1]),f(x[S+1][C]),f(x[S][C])):(f(x[S][C+1]),f(x[S+1][C+1]),f(x[S+1][C]))}}function c(_){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(v,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],T=a[_+4],w=Math.max(M,v,T),x=Math.min(M,v,T);w>.9&&x<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let _=new P,M=new P,v=new P,T=new P,w=new _e,x=new _e,S=new _e;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),w.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(_).add(M).add(v).divideScalar(3);let N=m(T);y(w,C+0,_,N),y(x,C+2,M,N),y(S,C+4,v,N)}}function y(_,M,v,T){T<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},no=class n extends to{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new ct;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ea=class extends ii{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends ea{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var wd=new P,Td=new P,Yh=new Ou,$h=new Ou,Zh=new Ou,Us=class extends ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Yh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),$h.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),Zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$h.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Yh.calc(l),$h.calc(l),Zh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function eg(n,e){let t=1-n;return t*t*e}function tg(n,e){return 2*(1-n)*n*e}function ng(n,e){return n*n*e}function Fa(n,e,t,i){return eg(n,e)+tg(n,t)+ng(n,i)}function ig(n,e){let t=1-n;return t*t*t*e}function sg(n,e){let t=1-n;return 3*t*t*n*e}function rg(n,e){return 3*(1-n)*n*n*e}function ag(n,e){return n*n*n*e}function Oa(n,e,t,i,s){return ig(n,e)+sg(n,t)+rg(n,i)+ag(n,s)}var io=class extends ii{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Oa(e,s.x,r.x,a.x,o.x),Oa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends ii{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Oa(e,s.x,r.x,a.x,o.x),Oa(e,s.y,r.y,a.y,o.y),Oa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends ii{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ii{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends ii{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(e,s.x,r.x,a.x),Fa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends ii{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(e,s.x,r.x,a.x),Fa(e,s.y,r.y,a.y),Fa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ad(o,l.x,c.x,h.x,u.x),Ad(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Us,CubicBezierCurve:io,CubicBezierCurve3:Yl,EllipseCurve:ea,LineCurve:so,LineCurve3:$l,QuadraticBezierCurve:ro,QuadraticBezierCurve3:lr,SplineCurve:cr}),Jl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ao=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new so(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ro(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new io(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ea(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ta=class extends ao{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};function og(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=wp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=fg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oo(r,a,t,o,l,c,0),a}function wp(n,e,t,i,s){let r;if(s===Sg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Rd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Rd(a/i|0,n[a],n[a+1],r);return r&&na(r,r.next)&&(co(r),r=r.next),r}function hr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||Zt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&xg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cg(n,i,s,r):lg(n)){e.push(l.i,n.i,c.i),co(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=hg(hr(n),e),oo(n,e,t,i,s,r,2)):a===2&&ug(n,e,t,i,s,r):oo(hr(n),e,t,i,s,r,1);break}}}function lg(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Da(s,o,r,l,a,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),g=iu(d,p,e,t,i),_=iu(y,m,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Da(o,h,l,u,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Da(o,h,l,u,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Da(o,h,l,u,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Da(o,h,l,u,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!na(i,s)&&Ap(i,t,t.next,s)&&lo(i,s)&&lo(s,i)&&(e.push(i.i,t.i,s.i),co(t),co(t.next),t=n=s),t=t.next}while(t!==n);return hr(t)}function ug(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yg(a,o)){let l=Rp(a,o);a=hr(a,a.next),l=hr(l,l.next),oo(a,e,t,i,s,r,0),oo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=wp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vg(c))}s.sort(dg);for(let r=0;r<s.length;r++)t=pg(s[r],t);return t}function dg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function pg(n,e){let t=mg(n,e);if(!t)return e;let i=Rp(t,n);return hr(i,i.next),hr(t,t.next)}function mg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(na(n,t))return t;do{if(na(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Tp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);lo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&gg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function gg(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function xg(n,e,t,i){let s=n;do s.z===0&&(s.z=iu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function iu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Tp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Da(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Tp(n,e,t,i,s,r,a,o)}function yg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Mg(n,e)&&(lo(n,e)&&lo(e,n)&&bg(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||na(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function Ap(n,e,t,i){let s=Tl(Zt(n,e,t)),r=Tl(Zt(n,e,i)),a=Tl(Zt(t,i,n)),o=Tl(Zt(t,i,e));return!!(s!==r&&a!==o||s===0&&wl(n,t,e)||r===0&&wl(n,i,e)||a===0&&wl(t,n,i)||o===0&&wl(t,e,i))}function wl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Tl(n){return n>0?1:n<0?-1:0}function Mg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lo(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function bg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rp(n,e){let t=su(n.i,n.x,n.y),i=su(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Rd(n,e,t,i){let s=su(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function su(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ru=class{static triangulate(e,t,i=2){return og(e,t,i)}},ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Cd(e),Pd(i,e);let a=e.length;t.forEach(Cd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pd(i,t[l]);let o=ru.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Pd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends Dt{constructor(e=new ta([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Eg,M,v=!1,T,w,x,S;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let W=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,W),w=new P,x=new P,S=new P}f||(m=0,d=0,p=0,y=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;if(!ar.isClockWise(C)){C=C.reverse();for(let W=0,ee=N.length;W<ee;W++){let me=N[W];ar.isClockWise(me)&&(N[W]=me.reverse())}}function $(W){let me=10000000000000001e-36,ye=W[0];for(let he=1;he<=W.length;he++){let Me=he%W.length,we=W[Me],qe=we.x-ye.x,Ke=we.y-ye.y,dt=qe*qe+Ke*Ke,F=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ye.x),Math.abs(ye.y)),Gt=me*F*F;if(dt<=Gt){W.splice(Me,1),he--;continue}ye=we}}$(C),N.forEach($);let L=N.length,Y=C;for(let W=0;W<L;W++){let ee=N[W];C=C.concat(ee)}function Q(W,ee,me){return ee||Qe("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ee,me)}let V=C.length;function k(W,ee,me){let ye,he,Me,we=W.x-ee.x,qe=W.y-ee.y,Ke=me.x-W.x,dt=me.y-W.y,F=we*we+qe*qe,Gt=we*dt-qe*Ke;if(Math.abs(Gt)>Number.EPSILON){let rt=Math.sqrt(F),Ct=Math.sqrt(Ke*Ke+dt*dt),Le=ee.x-qe/rt,Jt=ee.y+we/rt,Je=me.x-dt/Ct,tt=me.y+Ke/Ct,R=((Je-Le)*dt-(tt-Jt)*Ke)/(we*dt-qe*Ke);ye=Le+we*R-W.x,he=Jt+qe*R-W.y;let b=ye*ye+he*he;if(b<=2)return new _e(ye,he);Me=Math.sqrt(b/2)}else{let rt=!1;we>Number.EPSILON?Ke>Number.EPSILON&&(rt=!0):we<-Number.EPSILON?Ke<-Number.EPSILON&&(rt=!0):Math.sign(qe)===Math.sign(dt)&&(rt=!0),rt?(ye=-qe,he=we,Me=Math.sqrt(F)):(ye=we,he=qe,Me=Math.sqrt(F/2))}return new _e(ye/Me,he/Me)}let U=[];for(let W=0,ee=Y.length,me=ee-1,ye=W+1;W<ee;W++,me++,ye++)me===ee&&(me=0),ye===ee&&(ye=0),U[W]=k(Y[W],Y[me],Y[ye]);let B=[],J,se=U.concat();for(let W=0,ee=L;W<ee;W++){let me=N[W];J=[];for(let ye=0,he=me.length,Me=he-1,we=ye+1;ye<he;ye++,Me++,we++)Me===he&&(Me=0),we===he&&(we=0),J[ye]=k(me[ye],me[Me],me[we]);B.push(J),se=se.concat(J)}let Ie;if(m===0)Ie=ar.triangulateShape(Y,N);else{let W=[],ee=[];for(let me=0;me<m;me++){let ye=me/m,he=d*Math.cos(ye*Math.PI/2),Me=p*Math.sin(ye*Math.PI/2)+y;for(let we=0,qe=Y.length;we<qe;we++){let Ke=Q(Y[we],U[we],Me);G(Ke.x,Ke.y,-he),ye===0&&W.push(Ke)}for(let we=0,qe=L;we<qe;we++){let Ke=N[we];J=B[we];let dt=[];for(let F=0,Gt=Ke.length;F<Gt;F++){let rt=Q(Ke[F],J[F],Me);G(rt.x,rt.y,-he),ye===0&&dt.push(rt)}ye===0&&ee.push(dt)}}Ie=ar.triangulateShape(W,ee)}let H=Ie.length,ue=p+y;for(let W=0;W<V;W++){let ee=f?Q(C[W],se[W],ue):C[W];v?(x.copy(T.normals[0]).multiplyScalar(ee.x),w.copy(T.binormals[0]).multiplyScalar(ee.y),S.copy(M[0]).add(x).add(w),G(S.x,S.y,S.z)):G(ee.x,ee.y,0)}for(let W=1;W<=h;W++)for(let ee=0;ee<V;ee++){let me=f?Q(C[ee],se[ee],ue):C[ee];v?(x.copy(T.normals[W]).multiplyScalar(me.x),w.copy(T.binormals[W]).multiplyScalar(me.y),S.copy(M[W]).add(x).add(w),G(S.x,S.y,S.z)):G(me.x,me.y,u/h*W)}for(let W=m-1;W>=0;W--){let ee=W/m,me=d*Math.cos(ee*Math.PI/2),ye=p*Math.sin(ee*Math.PI/2)+y;for(let he=0,Me=Y.length;he<Me;he++){let we=Q(Y[he],U[he],ye);G(we.x,we.y,u+me)}for(let he=0,Me=N.length;he<Me;he++){let we=N[he];J=B[he];for(let qe=0,Ke=we.length;qe<Ke;qe++){let dt=Q(we[qe],J[qe],ye);v?G(dt.x,dt.y+M[h-1].y,M[h-1].x+me):G(dt.x,dt.y,u+me)}}}be(),Ee();function be(){let W=s.length/3;if(f){let ee=0,me=V*ee;for(let ye=0;ye<H;ye++){let he=Ie[ye];pe(he[2]+me,he[1]+me,he[0]+me)}ee=h+m*2,me=V*ee;for(let ye=0;ye<H;ye++){let he=Ie[ye];pe(he[0]+me,he[1]+me,he[2]+me)}}else{for(let ee=0;ee<H;ee++){let me=Ie[ee];pe(me[2],me[1],me[0])}for(let ee=0;ee<H;ee++){let me=Ie[ee];pe(me[0]+V*h,me[1]+V*h,me[2]+V*h)}}i.addGroup(W,s.length/3-W,0)}function Ee(){let W=s.length/3,ee=0;A(Y,ee),ee+=Y.length;for(let me=0,ye=N.length;me<ye;me++){let he=N[me];A(he,ee),ee+=he.length}i.addGroup(W,s.length/3-W,1)}function A(W,ee){let me=W.length;for(;--me>=0;){let ye=me,he=me-1;he<0&&(he=W.length-1);for(let Me=0,we=h+m*2;Me<we;Me++){let qe=V*Me,Ke=V*(Me+1),dt=ee+ye+qe,F=ee+he+qe,Gt=ee+he+Ke,rt=ee+ye+Ke;te(dt,F,Gt,rt)}}}function G(W,ee,me){l.push(W),l.push(ee),l.push(me)}function pe(W,ee,me){K(W),K(ee),K(me);let ye=s.length/3,he=_.generateTopUV(i,s,ye-3,ye-2,ye-1);ae(he[0]),ae(he[1]),ae(he[2])}function te(W,ee,me,ye){K(W),K(ee),K(ye),K(ee),K(me),K(ye);let he=s.length/3,Me=_.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);ae(Me[0]),ae(Me[1]),ae(Me[3]),ae(Me[1]),ae(Me[2]),ae(Me[3])}function K(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function ae(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return wg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zl[s.type]().fromJSON(s)),new n(i,e.options)}},Eg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-u),new _e(f,1-p),new _e(y,1-g)]:[new _e(o,1-l),new _e(h,1-u),new _e(d,1-p),new _e(m,1-g)]}};function wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var uo=class n extends to{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fo=class n extends Dt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,f=new _e,d=new P,p=new P,y=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(p)}for(let _=0;_<=t;_++){let M=i+_*h*s,v=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*T,a.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),o.push(f.x,f.y);let x=l[3*w+0]*v,S=l[3*w+1],I=l[3*w+0]*T;c.push(x,S,I)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let v=M+_*e.length,T=v,w=v+e.length,x=v+e.length+1,S=v+1;r.push(T,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var hn=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-_,0),y.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,v=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;d.push(M,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},po=class n extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new P,p=new _e;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,T=_+i+2,w=_+1;o.push(M,v,w),o.push(v,T,w)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var rn=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=a+M*o,T=e*Math.cos(v),w=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,C=s+I*r;u.x=-w*Math.cos(C),u.y=T,u.z=w*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(I+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let M=h[g][_+1],v=h[g][_],T=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&d.push(M,v,w),(g!==i-1||l<Math.PI)&&d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var an=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,d=new P,p=new P;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fs=class n extends Dt{constructor(e=new lr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new _e,h=new P,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),g()}function m(M){h=e.getPointAt(M/t,h);let v=a.normals[M],T=a.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*v.x+S*T.x,l.y=I*v.y+S*T.y,l.z=I*v.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(T,w,S),p.push(w,x,S)}}function _(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Id(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=vr(n[t]);for(let s in i)e[s]=i[s]}return e}function Id(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Cp={clone:vr,merge:Nn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new It().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mo=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ia=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-i;break;case tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,l=2*i-t;break;case tu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+M*a[l+T]+v*a[u+T];return r}},ec=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},tc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Os{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],M=u[g+1],v=e*f+p*2,T=h[v],w=h[v+1],x=Pg(i,t,_,T,s);r[p]=Pp(x,y,M,w,m)}return r}};function Pp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Cg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Pg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Pp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Cg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Al(e.settings)&&(i.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Al(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Al(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&x0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=zl;var Bs=class extends si{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ba;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends si{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var sc=class extends si{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends si{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends si{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ba;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends si{constructor(e,t,i,s){super(e,t,i,s)}};ac.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ip=new oc,lc=class{constructor(e){this.manager=e!==void 0?e:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Jh=new ct,Nd=new P,Ud=new P,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nd),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Jh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rl=new P,Cl=new Hn,Ui=new P,vo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rl,Cl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Rl,Cl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new P,Fd=new _e,Od=new _e,bn=class extends vo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Od),t.subVectors(Od,Fd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var au=class extends _o{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends xo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ur=class extends vo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends _o{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mo=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hr=-90,Gr=1,sa=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Hr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new bn(Hr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new bn(Hr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new bn(Hr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new bn(Hr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new bn(Hr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",Ig=new RegExp("["+ku+"]","g"),zu="[^"+ku+"]",Lg="[^"+ku.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",zu),Ng=/(WCOD+)?/.source.replace("WCOD",Lg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Og=new RegExp("^"+Dg+Ng+Ug+Fg+"$"),Bg=["material","materials","bones","map"],lu=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=lu;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AM=new Float32Array(1);var cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Hu(n,e,t,i){let s=kg(i);switch(t){case Tu:return n*e;case xc:return n*e/s.components*s.byteLength;case _c:return n*e/s.components*s.byteLength;case Hs:return n*e*2/s.components*s.byteLength;case vc:return n*e*2/s.components*s.byteLength;case Au:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case yc:return n*e*4/s.components*s.byteLength;case Eo:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case wc:case Tc:case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ro:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(n){switch(n){case Yn:case bu:return{byteLength:1,components:1};case oa:case Su:case oi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ri:case pc:case ai:return{byteLength:4,components:1};case Eu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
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
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,vv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Yg,alphahash_pars_fragment:$g,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:_x,displacementmap_vertex:vx,emissivemap_fragment:yx,emissivemap_pars_fragment:Mx,colorspace_fragment:bx,colorspace_pars_fragment:Sx,envmap_fragment:Ex,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:e_,map_particle_fragment:t_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:a_,morphnormal_vertex:o_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:f_,normal_pars_vertex:d_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:__,iridescence_pars_fragment:v_,opaque_fragment:y_,packing:M_,premultiplied_alpha_fragment:b_,project_vertex:S_,dithering_fragment:E_,dithering_pars_fragment:w_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:P_,shadowmask_pars_fragment:I_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:U_,specularmap_fragment:F_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:k_,transmission_fragment:z_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:X_,background_vert:q_,background_frag:Y_,backgroundCube_vert:$_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:K_,depth_vert:j_,depth_frag:Q_,distance_vert:ev,distance_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:_v,meshtoon_frag:vv,points_vert:yv,points_frag:Mv,shadow_vert:bv,shadow_frag:Sv,sprite_vert:Ev,sprite_frag:wv},Fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Gi={basic:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Nn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Nn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Nn([Fe.points,Fe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Nn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Nn([Fe.common,Fe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Nn([Fe.sprite,Fe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Nn([Fe.common,Fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Nn([Fe.lights,Fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Gi.physical={uniforms:Nn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var jc={r:0,b:0,g:0},Tv=new ct,em=new et;em.set(-1,0,0,0,1,0,0,0,1);function Av(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(_){let M=!1,v=d(_);v===null?m(a,o):v&&v.isColor&&(m(v,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new xt(new Bt(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:vr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=yt.getTransfer(v.colorSpace)!==At,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new hn(2,2),new Dn({name:"BackgroundMaterial",uniforms:vr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(jc,Bu(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:y,dispose:g}}function Rv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,z,$,L,Y){let Q=!1,V=u(N,L,$,z);r!==V&&(r=V,c(r.object)),Q=d(N,L,$,Y),Q&&p(N,L,$,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(N,z,$,L),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,z,$,L){let Y=L.wireframe===!0,Q=i[z.id];Q===void 0&&(Q={},i[z.id]=Q);let V=N.isInstancedMesh===!0?N.id:0,k=Q[V];k===void 0&&(k={},Q[V]=k);let U=k[$.id];U===void 0&&(U={},k[$.id]=U);let B=U[Y];return B===void 0&&(B=f(l()),U[Y]=B),B}function f(N){let z=[],$=[],L=[];for(let Y=0;Y<t;Y++)z[Y]=0,$[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:L,object:N,attributes:{},index:null}}function d(N,z,$,L){let Y=r.attributes,Q=z.attributes,V=0,k=$.getAttributes();for(let U in k)if(k[U].location>=0){let J=Y[U],se=Q[U];if(se===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),J===void 0||J.attribute!==se||se&&J.data!==se.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(N,z,$,L){let Y={},Q=z.attributes,V=0,k=$.getAttributes();for(let U in k)if(k[U].location>=0){let J=Q[U];J===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let se={};se.attribute=J,J&&J.data&&(se.data=J.data),Y[U]=se,V++}r.attributes=Y,r.attributesNum=V,r.index=L}function y(){let N=r.newAttributes;for(let z=0,$=N.length;z<$;z++)N[z]=0}function m(N){g(N,0)}function g(N,z){let $=r.newAttributes,L=r.enabledAttributes,Y=r.attributeDivisors;$[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),Y[N]!==z&&(n.vertexAttribDivisor(N,z),Y[N]=z)}function _(){let N=r.newAttributes,z=r.enabledAttributes;for(let $=0,L=z.length;$<L;$++)z[$]!==N[$]&&(n.disableVertexAttribArray($),z[$]=0)}function M(N,z,$,L,Y,Q,V){V===!0?n.vertexAttribIPointer(N,z,$,Y,Q):n.vertexAttribPointer(N,z,$,L,Y,Q)}function v(N,z,$,L){y();let Y=L.attributes,Q=$.getAttributes(),V=z.defaultAttributeValues;for(let k in Q){let U=Q[k];if(U.location>=0){let B=Y[k];if(B===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let J=B.normalized,se=B.itemSize,Ie=e.get(B);if(Ie===void 0)continue;let H=Ie.buffer,ue=Ie.type,be=Ie.bytesPerElement,Ee=ue===n.INT||ue===n.UNSIGNED_INT||B.gpuType===pc;if(B.isInterleavedBufferAttribute){let A=B.data,G=A.isInterleavedBuffer===!0?A.stride:A.itemSize,pe=B.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)g(U.location+te,A.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let te=0;te<U.locationSize;te++)m(U.location+te);n.bindBuffer(n.ARRAY_BUFFER,H);for(let te=0;te<U.locationSize;te++)M(U.location+te,se/U.locationSize,ue,J,G*be,(pe+se/U.locationSize*te)*be,Ee)}else{if(B.isInstancedBufferAttribute){for(let A=0;A<U.locationSize;A++)g(U.location+A,B.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let A=0;A<U.locationSize;A++)m(U.location+A);n.bindBuffer(n.ARRAY_BUFFER,H);for(let A=0;A<U.locationSize;A++)M(U.location+A,se/U.locationSize,ue,J,se*be,se/U.locationSize*A*be,Ee)}}else if(V!==void 0){let J=V[k];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(U.location,J);break;case 3:n.vertexAttrib3fv(U.location,J);break;case 4:n.vertexAttrib4fv(U.location,J);break;default:n.vertexAttrib1fv(U.location,J)}}}}_()}function T(){I();for(let N in i){let z=i[N];for(let $ in z){let L=z[$];for(let Y in L){let Q=L[Y];for(let V in Q)h(Q[V].object),delete Q[V];delete L[Y]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let $ in z){let L=z[$];for(let Y in L){let Q=L[Y];for(let V in Q)h(Q[V].object),delete Q[V];delete L[Y]}}delete i[N.id]}function x(N){for(let z in i){let $=i[z];for(let L in $){let Y=$[L];if(Y[N.id]===void 0)continue;let Q=Y[N.id];for(let V in Q)h(Q[V].object),delete Q[V];delete Y[N.id]}}}function S(N){for(let z in i){let $=i[z],L=N.isInstancedMesh===!0?N.id:0,Y=$[L];if(Y!==void 0){for(let Q in Y){let V=Y[Q];for(let k in V)h(V[k].object),delete V[k];delete Y[Q]}delete $[L],Object.keys($).length===0&&delete i[z]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Cv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==ai&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:w}}function Iv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ti,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=h(p,f,M,d);for(let T=0;T!==M;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Do=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:pr});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=Sn),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Lp=256,Lv=3,Dv=20,tm=256,nm=16,Nv=3,Uv=new P,Fv=new We,Vs=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new xt(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Fv));let m=new sa(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lp,Uu(e))}_fromTexture(e,t){e.mapping===xr||e.mapping===aa?this._setSize(e.image.length===0?Lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Dp(e,!1,!1),i=Math.log2(e)-Lv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xr||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=Bv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Nv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Dp(n,e,t){return new Do(n,{minFilter:cs,generateMipmaps:e,type:oi,colorSpace:ka,depthBuffer:t})}function No(n,e,t){return new Dn({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:fn,blending:pr,depthTest:!1,depthWrite:!1})}function Ov(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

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
	`)}function Bv(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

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
	`)}function kv(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function Np(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Up(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uc||d===fc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Do(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===uc||d===fc,y=d===xr||d===aa;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Vs(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Vs(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===uc?f.mapping=xr:d===fc&&(f.mapping=aa),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Hv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,M=m.count>=65535?qa:Xa,v=new M(Math.ceil(_/3)*6,1),T=v.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,I=0;S<_;S+=3){let C=x[S+0],N=x[S+1],z=x[S+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=z,T[I++]=z,T[I++]=C}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let I=x+0,C=x+1,N=x+2;T[S++]=I,T[S++]=C,T[S++]=C,T[S++]=N,T[S++]=N,T[S++]=I}}v.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,v)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Vv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,e,t){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*T*4*u),x=new Ga(w,v,T,u);x.type=ai,x.needsUpdate=!0;let S=M*4;for(let C=0;C<u;C++){let N=m[C],z=g[C],$=_[C],L=v*T*4*C;for(let Y=0;Y<N.count;Y++){let Q=Y*S;d===!0&&(s.fromBufferAttribute(N,Y),w[L+Q+0]=s.x,w[L+Q+1]=s.y,w[L+Q+2]=s.z,w[L+Q+3]=0),p===!0&&(s.fromBufferAttribute(z,Y),w[L+Q+4]=s.x,w[L+Q+5]=s.y,w[L+Q+6]=s.z,w[L+Q+7]=0),y===!0&&(s.fromBufferAttribute($,Y),w[L+Q+8]=s.x,w[L+Q+9]=s.y,w[L+Q+10]=s.z,w[L+Q+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new _e(v,T)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Yv={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[gr]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function $v(n,e,t,i,s,r){let a=new Vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xt(h,u),d=new ur(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,M=[],v=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new Vn(w,x,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(w,x,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ci(w,x),r===!0&&(c.format=hs,c.type=_r)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(w,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===zi&&M.length===0)return!1;if(_=w,w!==null){let x=w.width,S=w.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=g,m=!0;let x=a,S=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(T,S,x,w),C.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,u.defines={},yt.getTransfer(p)===At&&(u.defines.SRGB_TRANSFER="");let I=Yv[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var im=new Gn,sm=new Ci(1,1),rm=new ja(1),am=new Ga,om=new Vl,lm=new Ja,Fp=[],Op=[],Bp=new Float32Array(16),kp=new Float32Array(9),zp=new Float32Array(4);function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),pn(t,i)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;kp.set(i),n.uniformMatrix3fv(this.addr,!1,kp),pn(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;Bp.set(i),n.uniformMatrix4fv(this.addr,!1,Bp),pn(t,i)}}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function th(n){return n.version===0&&(n.compareFunction=Iu,n.needsUpdate=!0),n}function hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=th(sm):r=im,t.setTexture2D(e||r,s)}function uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||om,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=th(rm):r=lm,t.setTextureCube(e||r,s)}function dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||am,s)}function py(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function my(n,e){n.uniform1fv(this.addr,e)}function gy(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function xy(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function _y(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function vy(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yy(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function My(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function by(n,e){n.uniform1iv(this.addr,e)}function Sy(n,e){n.uniform2iv(this.addr,e)}function Ey(n,e){n.uniform3iv(this.addr,e)}function wy(n,e){n.uniform4iv(this.addr,e)}function Ty(n,e){n.uniform1uiv(this.addr,e)}function Ay(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function Cy(n,e){n.uniform4uiv(this.addr,e)}function Py(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=th(sm):a=im;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Iy(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||om,r[a])}function Ly(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=th(rm):a=lm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dy(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||am,r[a])}function Ny(n){switch(n){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return vy;case 35675:return yy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var Wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=py(t.type)}},Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ny(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Hp(n,e){n.seq.push(e),n.map[e.id]=e}function Uy(n,e,t){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hp(t,c===void 0?new Wu(o,n,e):new Xu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new qu(o),Hp(t,u)),t=u}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Uy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fy=37297,Oy=0;function By(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Vp=new et;function ky(n){yt._getMatrix(Vp,yt.workingColorSpace,n);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case za:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+By(n.getShaderSource(e),o)}else return r}function zy(n,e){let t=ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[gr]:"ACESFilmic",[vu]:"AgX",[yu]:"Neutral",[_u]:"Custom"};function Gy(n,e){let t=Hy[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new P;function Vy(){yt.getLuminanceCoefficients(Qc);let n=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Xy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lo(n){return n!==""}function Xp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(Yy,$y)}function $y(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(n){return n.replace(Zy,Jy)}function Jy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ky={[dr]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function jy(n){return Ky[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[aa]:"ENVMAP_MODE_REFRACTION"};function e1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[hc]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function n1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":t1[n.combine]||"ENVMAP_BLENDING_NONE"}function i1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e1(t),u=n1(t),f=Wy(t),d=Xy(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(y=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?ut.tonemapping_pars_fragment:"",t.toneMapping!==zi?Gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,zy("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=Yu(a),a=Xp(a,t),a=qp(a,t),o=Yu(o),o=Xp(o,t),o=qp(o,t),a=Yp(a),o=Yp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,M=g+m+o,v=Gp(s,s.VERTEX_SHADER,_),T=Gp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(v)||"",$=s.getShaderInfoLog(T)||"",L=N.trim(),Y=z.trim(),Q=$.trim(),V=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,T);else{let U=Wp(s,v,"vertex"),B=Wp(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+U+`
`+B)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(Y===""||Q==="")&&(k=!1);k&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:Y,prefix:y},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new la(s,p),S=qy(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Fy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var s1=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zu(e),t.set(e,i)),i}},Zu=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function r1(n){return n===Hs||n===Ro||n===Co}function a1(n,e,t,i,s,r){let a=new Va,o=new $u,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,C,N,z){let $=C.fog,L=N.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||Y,Q),k=f[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=B!==void 0?B.length:0,se=0;L.morphAttributes.position!==void 0&&(se=1),L.morphAttributes.normal!==void 0&&(se=2),L.morphAttributes.color!==void 0&&(se=3);let Ie,H,ue,be;if(k){let Ue=Gi[k];Ie=Ue.vertexShader,H=Ue.fragmentShader}else{Ie=x.vertexShader,H=x.fragmentShader;let Ue=o.getVertexShaderStage(x),Pt=o.getFragmentShaderStage(x);o.update(x,Ue,Pt),ue=Ue.id,be=Pt.id}let Ee=n.getRenderTarget(),A=n.state.buffers.depth.getReversed(),G=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,te=!!x.map,K=!!x.matcap,ae=!!V,W=ae&&V.isPMREMTexture===!0,ee=!!x.aoMap,me=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,Me=!!x.displacementMap,we=!!x.emissiveMap,qe=!!x.metalnessMap,Ke=!!x.roughnessMap,dt=x.anisotropy>0,F=x.clearcoat>0,Gt=x.diffuseRoughness>0,rt=x.dispersion>0,Ct=x.retroreflectivity>0,Le=x.iridescence>0,Jt=x.sheen>0,Je=x.transmission>0,tt=dt&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,xe=Gt&&!!x.diffuseRoughnessMap,fe=Le&&!!x.iridescenceMap,Te=Le&&!!x.iridescenceThicknessMap,De=Jt&&!!x.sheenColorMap,re=Jt&&!!x.sheenRoughnessMap,le=!!x.specularMap,Re=!!x.specularColorMap,D=!!x.specularIntensityMap,ce=Je&&!!x.transmissionMap,ne=Je&&!!x.thicknessMap,Ce=!!x.gradientMap,Se=!!x.alphaMap,Ae=x.alphaTest>0,Ye=!!x.alphaHash,mt=!!x.extensions,ve=zi;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ve=n.toneMapping);let $e=W?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,pt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:H,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:G,instancingColor:G&&N.instanceColor!==null,instancingMorph:G&&N.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:K,envMap:ae,envMapMode:ae&&V.mapping,envMapPMREM:W,envMapMaxLod:W?$e.length-1:null,envMapSize:W?$e[0].width:null,aoMap:ee,lightMap:me,bumpMap:ye,normalMap:he,displacementMap:Me,emissiveMap:we,normalMapObjectSpace:he&&x.normalMapType===hp,normalMapTangentSpace:he&&x.normalMapType===Po,packedNormalMap:he&&x.normalMapType===Po&&r1(x.normalMap.format),metalnessMap:qe,roughnessMap:Ke,anisotropy:dt,anisotropyMap:tt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Gt,diffuseRoughnessMap:xe,dispersion:rt,retroreflection:Ct,iridescence:Le,iridescenceMap:fe,iridescenceThicknessMap:Te,sheen:Jt,sheenColorMap:De,sheenRoughnessMap:re,specularMap:le,specularColorMap:Re,specularIntensityMap:D,transmission:Je,transmissionMap:ce,thicknessMap:ne,gradientMap:Ce,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ae,alphaHash:Ye,combine:x.combine,mapUv:te&&d(x.map.channel),aoMapUv:ee&&d(x.aoMap.channel),lightMapUv:me&&d(x.lightMap.channel),bumpMapUv:ye&&d(x.bumpMap.channel),normalMapUv:he&&d(x.normalMap.channel),displacementMapUv:Me&&d(x.displacementMap.channel),emissiveMapUv:we&&d(x.emissiveMap.channel),metalnessMapUv:qe&&d(x.metalnessMap.channel),roughnessMapUv:Ke&&d(x.roughnessMap.channel),anisotropyMapUv:tt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(x.sheenRoughnessMap.channel),specularMapUv:le&&d(x.specularMap.channel),specularColorMapUv:Re&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:ce&&d(x.transmissionMap.channel),thicknessMapUv:ne&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(he||dt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(te||Se),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:A,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],I;if(S){let C=Gi[S];I=Cp.clone(C.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new i1(n,S,x,s),c.push(I),h.set(S,I)),I}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:w}}function o1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function l1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,d,p,y,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,y,m,g){let _=o(f,d,p,y,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||l1),i.length>1&&i.sort(d||Zp),s.length>1&&s.sort(d||Zp)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function c1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jp,n.set(i,[a])):s>=r.length?(a=new Jp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function h1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function u1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var f1=0;function d1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p1(n){let e=new h1,t=u1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new ct,a=new ct;function o(c){let h=0,u=0,f=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,_=0,M=0,v=0,T=0,w=0,x=0,S=0,I=0,C=0;c.sort(d1);for(let z=0,$=c.length;z<$;z++){let L=c[z],Y=L.color,Q=L.intensity,V=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hs?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=Y.r*Q,u+=Y.g*Q,f+=Y.b*Q;else if(L.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(L.sh.coefficients[U],Q);C++}else if(L.isSunLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=k;let se=B.getViewportCount();for(let Ie=0;Ie<se;Ie++)i.sunShadowMatrix[y+Ie]=B.getMatrix(Ie),i.sunShadowCascade[y+Ie]=B._cascadeData[Ie];y+=se,p++}i.sun[d]=U,d++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=U,m++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(Y).multiplyScalar(Q),U.distance=V,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,i.spot[_]=U;let B=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,B.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[_]=B.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=k,x++}_++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(Y).multiplyScalar(Q),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=U,M++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=U,g++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(Q),U.groundColor.copy(L.groundColor).multiplyScalar(Q),i.hemi[v]=U,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let N=i.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==M||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=_,N.rectAreaLength=M,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=C,i.version=f1++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Kp(n){let e=new p1(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kp(n),e.set(s,[o])):r>=a.length?(o=new Kp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,_1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],v1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jp=new ct,Io=new P,Vu=new P;function y1(n,e,t){let i=new Ds,s=new _e,r=new _e,a=new It,o=new ia,l=new jl,c={},h=t.maxTextureSize,u={[ki]:fn,[fn]:ki,[Qt]:Qt},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(pr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=g!==this.type;$&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=w.length;L<Y;L++){let Q=w[L],V=Q.shadow;if(V===void 0){Ze("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let k=V.getFrameExtents();s.multiply(k),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,V.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=U,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ra){if(Q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vn(s.x,s.y,{format:Hs,type:oi,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new Ci(s.x,s.y,ai),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=ls,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else Q.isPointLight?(V.map=new Do(s.x),V.map.depthTexture=new ja(s.x,ri)):(V.map=new Vn(s.x,s.y),V.map.depthTexture=new Ci(s.x,s.y,ri)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=ls,this.type===dr?(V.map.depthTexture.compareFunction=U?Pu:Cu,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,S);let J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let se=0;se<B;se++){let Ie=V.getCamera(se);if(Q.isPointLight){let H=V.camera,ue=V.matrix,be=Q.distance||H.far;be!==H.far&&(H.far=be,H.updateProjectionMatrix()),Io.setFromMatrixPosition(Q.matrixWorld),H.position.copy(Io),Vu.copy(H.position),Vu.add(_1[se]),H.up.copy(v1[se]),H.lookAt(Vu),H.updateMatrixWorld(),ue.makeTranslation(-Io.x,-Io.y,-Io.z),jp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V._frustum.setFromProjectionMatrix(jp,H.coordinateSystem,H.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,se),n.clear();else{se===0&&(n.setRenderTarget(V.map),n.clear());let H=V.getViewport(se);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(a)}i=V.getFrustum(se),v(x,S,Ie,Q,J,this.type)}V.isPointLightShadow!==!0&&this.type===ra&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,N)};function _(w,x){let S=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(s.x,s.y,{format:Hs,type:oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,S,d,y,null)}function M(w,x,S,I){let C=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=C.uuid,$=x.uuid,L=c[z];L===void 0&&(L={},c[z]=L);let Y=L[$];Y===void 0&&(Y=C.clone(),L[$]=Y,x.addEventListener("dispose",T)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,I===ra?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=S}return C}function v(w,x,S,I,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ra)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=e.update(w),Y=w.material;if(Array.isArray(Y)){let Q=L.groups;for(let V=0,k=Q.length;V<k;V++){let U=Q[V],B=Y[U.materialIndex];if(B&&B.visible){let J=M(w,B,I,N);w.onBeforeShadow(n,w,x,S,L,J,U),n.renderBufferDirect(S,null,L,J,w,U),w.onAfterShadow(n,w,x,S,L,J,U)}}}else if(Y.visible){let Q=M(w,Y,I,N);w.onBeforeShadow(n,w,x,S,L,Q,null),n.renderBufferDirect(S,null,L,Q,w,null),w.onAfterShadow(n,w,x,S,L,Q,null)}}let $=w.children;for(let L=0,Y=$.length;L<Y;L++)v($[L],x,S,I,C,N)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function M1(n,e){function t(){let D=!1,ce=new It,ne=null,Ce=new It(0,0,0,0);return{setMask:function(Se){ne!==Se&&!D&&(n.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Ae,Ye,mt,ve){ve===!0&&(Se*=mt,Ae*=mt,Ye*=mt),ce.set(Se,Ae,Ye,mt),Ce.equals(ce)===!1&&(n.clearColor(Se,Ae,Ye,mt),Ce.copy(ce))},reset:function(){D=!1,ne=null,Ce.set(-1,0,0,0)}}}function i(){let D=!1,ce=!1,ne=null,Ce=null,Se=null;return{setReversed:function(Ae){if(ce!==Ae){let Ye=e.get("EXT_clip_control");Ae?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ce=Ae;let mt=Se;Se=null,this.setClear(mt)}},getReversed:function(){return ce},setTest:function(Ae){Ae?A(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(Ae){ne!==Ae&&!D&&(n.depthMask(Ae),ne=Ae)},setFunc:function(Ae){if(ce&&(Ae=Mp[Ae]),Ce!==Ae){switch(Ae){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,ce&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){D=!1,ne=null,Ce=null,Se=null,ce=!1}}}function s(){let D=!1,ce=null,ne=null,Ce=null,Se=null,Ae=null,Ye=null,mt=null,ve=null;return{setTest:function($e){D||($e?A(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function($e){ce!==$e&&!D&&(n.stencilMask($e),ce=$e)},setFunc:function($e,pt,Ue){(ne!==$e||Ce!==pt||Se!==Ue)&&(n.stencilFunc($e,pt,Ue),ne=$e,Ce=pt,Se=Ue)},setOp:function($e,pt,Ue){(Ae!==$e||Ye!==pt||mt!==Ue)&&(n.stencilOp($e,pt,Ue),Ae=$e,Ye=pt,mt=Ue)},setLocked:function($e){D=$e},setClear:function($e){ve!==$e&&(n.clearStencil($e),ve=$e)},reset:function(){D=!1,ce=null,ne=null,Ce=null,Se=null,Ae=null,Ye=null,mt=null,ve=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,T=null,w=null,x=null,S=new We(0,0,0),I=0,C=!1,N=null,z=null,$=null,L=null,Y=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=k>=2);let B=null,J={},se=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),H=new It().fromArray(se),ue=new It().fromArray(Ie);function be(D,ce,ne,Ce){let Se=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(D,Ae),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ne;Ye++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ce+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ae}let Ee={};Ee[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(n.DEPTH_TEST),a.setFunc(Wr),ye(!1),he(hu),A(n.CULL_FACE),ee(pr);function A(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function G(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function pe(D,ce){return f[D]!==ce?(n.bindFramebuffer(D,ce),f[D]=ce,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function te(D,ce){let ne=p,Ce=!1;if(D){ne=d.get(ce),ne===void 0&&(ne=[],d.set(ce,ne));let Se=D.textures;if(ne.length!==Se.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Ye=Se.length;Ae<Ye;Ae++)ne[Ae]=n.COLOR_ATTACHMENT0+Ae;ne.length=Se.length,Ce=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ne)}function K(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let ae={[mr]:n.FUNC_ADD,[Gd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};ae[Wd]=n.MIN,ae[Xd]=n.MAX;let W={[qd]:n.ZERO,[Yd]:n.ONE,[$d]:n.SRC_COLOR,[du]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Jd]:n.DST_ALPHA,[Zd]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[Qd]:n.ONE_MINUS_DST_COLOR,[Kd]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(D,ce,ne,Ce,Se,Ae,Ye,mt,ve,$e){if(D===pr){m===!0&&(G(n.BLEND),m=!1);return}if(m===!1&&(A(n.BLEND),m=!0),D!==Hd){if(D!==g||$e!==C){if((_!==mr||T!==mr)&&(n.blendEquation(n.FUNC_ADD),_=mr,T=mr),$e)switch(D){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",D);break}else switch(D){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",D);break}M=null,v=null,w=null,x=null,S.set(0,0,0),I=0,g=D,C=$e}return}Se=Se||ce,Ae=Ae||ne,Ye=Ye||Ce,(ce!==_||Se!==T)&&(n.blendEquationSeparate(ae[ce],ae[Se]),_=ce,T=Se),(ne!==M||Ce!==v||Ae!==w||Ye!==x)&&(n.blendFuncSeparate(W[ne],W[Ce],W[Ae],W[Ye]),M=ne,v=Ce,w=Ae,x=Ye),(mt.equals(S)===!1||ve!==I)&&(n.blendColor(mt.r,mt.g,mt.b,ve),S.copy(mt),I=ve),g=D,C=!1}function me(D,ce){D.side===Qt?G(n.CULL_FACE):A(n.CULL_FACE);let ne=D.side===fn;ce&&(ne=!ne),ye(ne),D.blending===zs&&D.transparent===!1?ee(pr):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ce=D.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),we(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?A(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(D){N!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),N=D)}function he(D){D!==Bd?(A(n.CULL_FACE),D!==z&&(D===hu?n.cullFace(n.BACK):D===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),z=D}function Me(D){D!==$&&(V&&n.lineWidth(D),$=D)}function we(D,ce,ne){D?(A(n.POLYGON_OFFSET_FILL),(L!==ce||Y!==ne)&&(L=ce,Y=ne,a.getReversed()&&(ce=-ce,ne=-ne),n.polygonOffset(ce,ne))):G(n.POLYGON_OFFSET_FILL)}function qe(D){D?A(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=n.TEXTURE0+Q-1),B!==D&&(n.activeTexture(D),B=D)}function dt(D,ce,ne){ne===void 0&&(B===null?ne=n.TEXTURE0+Q-1:ne=B);let Ce=J[ne];Ce===void 0&&(Ce={type:void 0,texture:void 0},J[ne]=Ce),(Ce.type!==D||Ce.texture!==ce)&&(B!==ne&&(n.activeTexture(ne),B=ne),n.bindTexture(D,ce||Ee[D]),Ce.type=D,Ce.texture=ce)}function F(){let D=J[B];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Le(){try{n.texSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Je(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function tt(){try{n.texStorage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function b(){try{n.texImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function q(){try{n.texImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function xe(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function fe(D,ce){u[D]!==ce&&(n.pixelStorei(D,ce),u[D]=ce)}function Te(D){H.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function De(D){ue.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function re(D,ce){let ne=c.get(ce);ne===void 0&&(ne=new WeakMap,c.set(ce,ne));let Ce=ne.get(D);Ce===void 0&&(Ce=n.getUniformBlockIndex(ce,D.name),n.uniformBlockBinding(ce,Ce,Ce),ne.set(D,Ce))}function le(D,ce,ne){let Se=c.get(ce).get(D);l[Se]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ne),l[Se]=ne)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,J={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,M=null,v=null,T=null,w=null,x=null,S=new We(0,0,0),I=0,C=!1,N=null,z=null,$=null,L=null,Y=null,H.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:G,bindFramebuffer:pe,drawBuffers:te,useProgram:K,setBlending:ee,setMaterial:me,setFlipSided:ye,setCullFace:he,setLineWidth:Me,setPolygonOffset:we,setScissorTest:qe,activeTexture:Ke,bindTexture:dt,unbindTexture:F,compressedTexImage2D:Gt,compressedTexImage3D:rt,texImage2D:b,texImage3D:q,pixelStorei:fe,getParameter:xe,updateUBOMapping:re,uniformBlockBinding:le,texStorage2D:tt,texStorage3D:R,texSubImage2D:Ct,texSubImage3D:Le,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Je,scissor:Te,viewport:De,reset:Re}}function b1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):Ha("canvas")}function _(R,b,q){let xe=1,fe=tt(R);if((fe.width>q||fe.height>q)&&(xe=q/Math.max(fe.width,fe.height)),xe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Te=Math.floor(xe*fe.width),De=Math.floor(xe*fe.height);f===void 0&&(f=g(Te,De));let re=b?g(Te,De):f;return re.width=Te,re.height=De,re.getContext("2d").drawImage(R,0,0,Te,De),Ze("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Te+"x"+De+")."),re}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,q,xe,fe,Te=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let De;xe&&(De=e.get("EXT_texture_norm16"),De||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=b;if(b===n.RED&&(q===n.FLOAT&&(re=n.R32F),q===n.HALF_FLOAT&&(re=n.R16F),q===n.UNSIGNED_BYTE&&(re=n.R8),q===n.UNSIGNED_SHORT&&De&&(re=De.R16_EXT),q===n.SHORT&&De&&(re=De.R16_SNORM_EXT)),b===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.R8UI),q===n.UNSIGNED_SHORT&&(re=n.R16UI),q===n.UNSIGNED_INT&&(re=n.R32UI),q===n.BYTE&&(re=n.R8I),q===n.SHORT&&(re=n.R16I),q===n.INT&&(re=n.R32I)),b===n.RG&&(q===n.FLOAT&&(re=n.RG32F),q===n.HALF_FLOAT&&(re=n.RG16F),q===n.UNSIGNED_BYTE&&(re=n.RG8),q===n.UNSIGNED_SHORT&&De&&(re=De.RG16_EXT),q===n.SHORT&&De&&(re=De.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RG8UI),q===n.UNSIGNED_SHORT&&(re=n.RG16UI),q===n.UNSIGNED_INT&&(re=n.RG32UI),q===n.BYTE&&(re=n.RG8I),q===n.SHORT&&(re=n.RG16I),q===n.INT&&(re=n.RG32I)),b===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),q===n.UNSIGNED_INT&&(re=n.RGB32UI),q===n.BYTE&&(re=n.RGB8I),q===n.SHORT&&(re=n.RGB16I),q===n.INT&&(re=n.RGB32I)),b===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),q===n.UNSIGNED_INT&&(re=n.RGBA32UI),q===n.BYTE&&(re=n.RGBA8I),q===n.SHORT&&(re=n.RGBA16I),q===n.INT&&(re=n.RGBA32I)),b===n.RGB&&(q===n.UNSIGNED_SHORT&&De&&(re=De.RGB16_EXT),q===n.SHORT&&De&&(re=De.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),b===n.RGBA){let le=Te?za:yt.getTransfer(fe);q===n.FLOAT&&(re=n.RGBA32F),q===n.HALF_FLOAT&&(re=n.RGBA16F),q===n.UNSIGNED_BYTE&&(re=le===At?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&De&&(re=De.RGBA16_EXT),q===n.SHORT&&De&&(re=De.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(R,b){let q;return R?b===null||b===ri||b===_r?q=n.DEPTH24_STENCIL8:b===ai?q=n.DEPTH32F_STENCIL8:b===oa&&(q=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ri||b===_r?q=n.DEPTH_COMPONENT24:b===ai?q=n.DEPTH_COMPONENT32F:b===oa&&(q=n.DEPTH_COMPONENT16),q}function S(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){let b=new WeakRef(R);i.get(R).__ref=b,p.add(b),y.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function N(R){$(R.target)}function z(R){L(R.target)}function $(R){R.removeEventListener("dispose",N),C(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",z),C(R),k(R)}function Y(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):$(b))}p.clear(),u.clear()}function Q(R){let b=i.get(R);if(b.__webglInit===void 0)return;let q=R.source,xe=d.get(q);if(xe){let fe=xe[b.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&V(R),Object.keys(xe).length===0&&d.delete(q)}i.remove(R)}function V(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let q=R.source,xe=d.get(q);delete xe[b.__cacheKey],a.memory.textures--}function k(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&$(q),R.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(b.__webglFramebuffer[fe]))for(let Te=0;Te<b.__webglFramebuffer[fe].length;Te++)n.deleteFramebuffer(b.__webglFramebuffer[fe][Te]);else n.deleteFramebuffer(b.__webglFramebuffer[fe]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[fe])}else{if(Array.isArray(b.__webglFramebuffer))for(let fe=0;fe<b.__webglFramebuffer.length;fe++)n.deleteFramebuffer(b.__webglFramebuffer[fe]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let fe=0;fe<b.__webglColorRenderbuffer.length;fe++)b.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[fe]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xe=R.textures;for(let fe=0,Te=xe.length;fe<Te;fe++){let De=i.get(xe[fe]);De.__webglTexture&&(n.deleteTexture(De.__webglTexture),a.memory.textures--),i.remove(xe[fe])}i.remove(R)}let U=0;function B(){U=0}function J(){return U}function se(R){U=R}function Ie(){let R=U;return R>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function H(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ue(R,b){let q=i.get(R);if(R.isVideoTexture&&Jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let xe=R.image;if(xe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{me(q,R,b);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+b)}function be(R,b){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){me(q,R,b);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+b)}function Ee(R,b){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){me(q,R,b);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+b)}function A(R,b){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ye(q,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+b)}let G={[os]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},pe={[vn]:n.NEAREST,[lp]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},te={[fp]:n.NEVER,[Iu]:n.ALWAYS,[dp]:n.LESS,[Cu]:n.LEQUAL,[pp]:n.EQUAL,[Pu]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function K(R,b){if(b.type===ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===dc||b.magFilter===So||b.magFilter===cs||b.minFilter===Sn||b.minFilter===dc||b.minFilter===So||b.minFilter===cs)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,G[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,G[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,G[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pe[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==So&&b.minFilter!==cs||b.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(R,b){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),I(b));let xe=b.source,fe=d.get(xe);fe===void 0&&(fe={},d.set(xe,fe));let Te=H(b);if(Te!==R.__cacheKey){fe[Te]===void 0&&(fe[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),fe[Te].usedTimes++;let De=fe[R.__cacheKey];De!==void 0&&(fe[R.__cacheKey].usedTimes--,De.usedTimes===0&&V(b)),R.__cacheKey=Te,R.__webglTexture=fe[Te].texture}return q}function W(R,b,q){return Math.floor(Math.floor(R/q)/b)}function ee(R,b,q,xe){let Te=R.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,q,xe,b.data);else{Te.sort((D,ce)=>D.start-ce.start);let De=0;for(let D=1;D<Te.length;D++){let ce=Te[De],ne=Te[D],Ce=ce.start+ce.count,Se=W(ne.start,b.width,4),Ae=W(ce.start,b.width,4);ne.start<=Ce+1&&Se===Ae&&W(ne.start+ne.count-1,b.width,4)===Se?ce.count=Math.max(ce.count,ne.start+ne.count-ce.start):(++De,Te[De]=ne)}Te.length=De+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let D=0,ce=Te.length;D<ce;D++){let ne=Te[D],Ce=Math.floor(ne.start/4),Se=Math.ceil(ne.count/4),Ae=Ce%b.width,Ye=Math.floor(Ce/b.width),mt=Se,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Ye,mt,ve,q,xe,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function me(R,b,q){let xe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=n.TEXTURE_3D);let fe=ae(R,b),Te=b.source;t.bindTexture(xe,R.__webglTexture,n.TEXTURE0+q);let De=i.get(Te);if(Te.version!==De.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ve=yt.getPrimaries(yt.workingColorSpace),$e=b.colorSpace===us?null:yt.getPrimaries(b.colorSpace),pt=b.colorSpace===us||ve===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let le=_(b.image,!1,s.maxTextureSize);le=Je(b,le);let Re=r.convert(b.format,b.colorSpace),D=r.convert(b.type),ce=w(b.internalFormat,Re,D,b.normalized,b.colorSpace,b.isVideoTexture);K(xe,b);let ne,Ce=b.mipmaps,Se=b.isVideoTexture!==!0,Ae=De.__version===void 0||fe===!0,Ye=Te.dataReady,mt=S(b,le);if(b.isDepthTexture)ce=x(b.format===hs,b.type),Ae&&(Se?t.texStorage2D(n.TEXTURE_2D,1,ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Re,D,null));else if(b.isDataTexture)if(Ce.length>0){Se&&Ae&&t.texStorage2D(n.TEXTURE_2D,mt,ce,Ce[0].width,Ce[0].height);for(let ve=0,$e=Ce.length;ve<$e;ve++)ne=Ce[ve],Se?Ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ne.width,ne.height,Re,D,ne.data):t.texImage2D(n.TEXTURE_2D,ve,ce,ne.width,ne.height,0,Re,D,ne.data);b.generateMipmaps=!1}else Se?(Ae&&t.texStorage2D(n.TEXTURE_2D,mt,ce,le.width,le.height),Ye&&ee(b,le,Re,D)):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Re,D,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,ce,Ce[0].width,Ce[0].height,le.depth);for(let ve=0,$e=Ce.length;ve<$e;ve++)if(ne=Ce[ve],b.format!==xi)if(Re!==null)if(Se){if(Ye)if(b.layerUpdates.size>0){let pt=Hu(ne.width,ne.height,b.format,b.type);for(let Ue of b.layerUpdates){let Pt=ne.data.subarray(Ue*pt/ne.data.BYTES_PER_ELEMENT,(Ue+1)*pt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ue,ne.width,ne.height,1,Re,Pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,le.depth,Re,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ce,ne.width,ne.height,le.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,le.depth,Re,D,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,ce,ne.width,ne.height,le.depth,0,Re,D,ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&Ae&&t.texStorage2D(n.TEXTURE_2D,mt,ce,Ce[0].width,Ce[0].height);for(let ve=0,$e=Ce.length;ve<$e;ve++)ne=Ce[ve],b.format!==xi?Re!==null?Se?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,ne.width,ne.height,Re,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,ce,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ne.width,ne.height,Re,D,ne.data):t.texImage2D(n.TEXTURE_2D,ve,ce,ne.width,ne.height,0,Re,D,ne.data)}else if(b.isDataArrayTexture)if(Se){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,ce,le.width,le.height,le.depth),Ye)if(b.layerUpdates.size>0){let ve=Hu(le.width,le.height,b.format,b.type);for(let $e of b.layerUpdates){let pt=le.data.subarray($e*ve/le.data.BYTES_PER_ELEMENT,($e+1)*ve/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,le.width,le.height,1,Re,D,pt)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,D,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,le.width,le.height,le.depth,0,Re,D,le.data);else if(b.isData3DTexture)Se?(Ae&&t.texStorage3D(n.TEXTURE_3D,mt,ce,le.width,le.height,le.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,D,le.data)):t.texImage3D(n.TEXTURE_3D,0,ce,le.width,le.height,le.depth,0,Re,D,le.data);else if(b.isFramebufferTexture){if(Ae)if(Se)t.texStorage2D(n.TEXTURE_2D,mt,ce,le.width,le.height);else{let ve=le.width,$e=le.height;for(let pt=0;pt<mt;pt++)t.texImage2D(n.TEXTURE_2D,pt,ce,ve,$e,0,Re,D,null),ve>>=1,$e>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),le.parentNode!==ve){ve.appendChild(le),u.add(b),ve.onpaint=$e=>{let pt=$e.changedElements;for(let Ue of u)pt.includes(Ue.image)&&(Ue.needsUpdate=!0)},ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let pt=n.RGBA,Ue=n.RGBA,Pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,Ue,Pt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Se&&Ae){let ve=tt(Ce[0]);t.texStorage2D(n.TEXTURE_2D,mt,ce,ve.width,ve.height)}for(let ve=0,$e=Ce.length;ve<$e;ve++)ne=Ce[ve],Se?Ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Re,D,ne):t.texImage2D(n.TEXTURE_2D,ve,ce,Re,D,ne);b.generateMipmaps=!1}else if(Se){if(Ae){let ve=tt(le);t.texStorage2D(n.TEXTURE_2D,mt,ce,ve.width,ve.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,D,le)}else t.texImage2D(n.TEXTURE_2D,0,ce,Re,D,le);M(b)&&b.mipmapsAutoUpdate===!0&&v(xe),De.__version=Te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ye(R,b,q){if(b.image.length!==6)return;let xe=ae(R,b),fe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let Te=i.get(fe);if(fe.version!==Te.__version||xe===!0){t.activeTexture(n.TEXTURE0+q);let De=yt.getPrimaries(yt.workingColorSpace),re=b.colorSpace===us?null:yt.getPrimaries(b.colorSpace),le=b.colorSpace===us||De===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Ue=0;Ue<6;Ue++)!Re&&!D?ce[Ue]=_(b.image[Ue],!0,s.maxCubemapSize):ce[Ue]=D?b.image[Ue].image:b.image[Ue],ce[Ue]=Je(b,ce[Ue]);let ne=ce[0],Ce=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ae=w(b.internalFormat,Ce,Se,b.normalized,b.colorSpace),Ye=b.isVideoTexture!==!0,mt=Te.__version===void 0||xe===!0,ve=fe.dataReady,$e=S(b,ne);K(n.TEXTURE_CUBE_MAP,b);let pt;if(b.isDepthTexture){if(Ae=x(b.format===hs,b.type),mt)if(Ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ae,ne.width,ne.height,0,Ce,Se,null)}else if(Re){Ye&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Ae,ne.width,ne.height);for(let Ue=0;Ue<6;Ue++){pt=ce[Ue].mipmaps;for(let Pt=0;Pt<pt.length;Pt++){let gn=pt[Pt];b.format!==xi?Ce!==null?Ye?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt,0,0,gn.width,gn.height,Ce,gn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt,Ae,gn.width,gn.height,0,gn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt,0,0,gn.width,gn.height,Ce,Se,gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt,Ae,gn.width,gn.height,0,Ce,Se,gn.data)}}}else{if(pt=b.mipmaps,Ye&&mt){pt.length>0&&$e++;let Ue=tt(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Ae,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(D){Ye?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ce[Ue].width,ce[Ue].height,Ce,Se,ce[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ae,ce[Ue].width,ce[Ue].height,0,Ce,Se,ce[Ue].data);for(let Pt=0;Pt<pt.length;Pt++){let Es=pt[Pt].image[Ue].image;Ye?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt+1,0,0,Es.width,Es.height,Ce,Se,Es.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt+1,Ae,Es.width,Es.height,0,Ce,Se,Es.data)}}else{Ye?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Ce,Se,ce[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ae,Ce,Se,ce[Ue]);for(let Pt=0;Pt<pt.length;Pt++){let gn=pt[Pt];Ye?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt+1,0,0,Ce,Se,gn.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Pt+1,Ae,Ce,Se,gn.image[Ue])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Te.__version=fe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function he(R,b,q,xe,fe,Te){let De=r.convert(q.format,q.colorSpace),re=r.convert(q.type),le=w(q.internalFormat,De,re,q.normalized,q.colorSpace),Re=i.get(b),D=i.get(q);if(D.__renderTarget=b,!Re.__hasExternalTextures){let ce=Math.max(1,b.width>>Te),ne=Math.max(1,b.height>>Te);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Te,le,ce,ne,b.depth,0,De,re,null):t.texImage2D(fe,Te,le,ce,ne,0,De,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,fe,D.__webglTexture,0,Ct(b)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,fe,D.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(R,b,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let xe=b.depthTexture,fe=xe&&xe.isDepthTexture?xe.type:null,Te=x(b.stencilBuffer,fe),De=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(b),Te,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(b),Te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{let xe=b.textures;for(let fe=0;fe<xe.length;fe++){let Te=xe[fe],De=r.convert(Te.format,Te.colorSpace),re=r.convert(Te.type),le=w(Te.internalFormat,De,re,Te.normalized,Te.colorSpace);Le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(b),le,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(b),le,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,le,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(R,b,q){let xe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=i.get(b.depthTexture);fe.__renderTarget=b;let Te=xe?b.depthTexture.image[0]:b.depthTexture.image;(!fe.__webglTexture||Te.width!==b.width||Te.height!==b.height)&&(Te.width=b.width,Te.height=b.height,b.depthTexture.needsUpdate=!0),xe?A(b.depthTexture,0):ue(b.depthTexture,0);let De=fe.__webglTexture,re=Ct(b),le=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Re=b.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ls)Le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,De,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,De,0);else if(b.depthTexture.format===hs)Le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,De,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(R){let b=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let xe=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){let fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",fe)};xe.addEventListener("dispose",fe),b.__depthDisposeCallback=fe}b.__boundDepthTexture=xe}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let xe=0;xe<6;xe++)we(b.__webglFramebuffer[xe],R,xe);else R.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],R,0):we(b.__webglFramebuffer,R,0);else if(q){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=n.createRenderbuffer(),Me(b.__webglDepthbuffer[xe],R,!1);else{let fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Me(b.__webglDepthbuffer,R,!1);else{let fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,b,q){let xe=i.get(R);b!==void 0&&he(xe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&qe(R)}function dt(R){let b=R.texture,q=i.get(R),xe=i.get(b);R.addEventListener("dispose",z),I(R);let fe=R.textures,Te=R.isWebGLCubeRenderTarget===!0,De=fe.length>1;if(De||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=b.version,a.memory.textures++),Te){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let le=0;le<b.mipmaps.length;le++)q.__webglFramebuffer[re][le]=n.createFramebuffer()}else q.__webglFramebuffer[re]=n.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)q.__webglFramebuffer[re]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(De)for(let re=0,le=fe.length;re<le;re++){let Re=i.get(fe[re]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Le(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<fe.length;re++){let le=fe[re];q.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let Re=r.convert(le.format,le.colorSpace),D=r.convert(le.type),ce=w(le.internalFormat,Re,D,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),ne=Ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,q.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),K(n.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)he(q.__webglFramebuffer[re][le],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else he(q.__webglFramebuffer[re],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(De){for(let re=0,le=fe.length;re<le;re++){let Re=fe[re],D=i.get(Re),ce=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,D.__webglTexture),K(ce,Re),he(q.__webglFramebuffer,R,Re,n.COLOR_ATTACHMENT0+re,ce,0),M(Re)&&v(ce)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),K(re,b),b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)he(q.__webglFramebuffer[le],R,b,n.COLOR_ATTACHMENT0,re,le);else he(q.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,re,0);M(b)?v(re):b.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&qe(R)}function F(R){let b=R.textures;for(let q=0,xe=b.length;q<xe;q++){let fe=b[q];if(M(fe)&&fe.mipmapsAutoUpdate===!0){let Te=T(R),De=i.get(fe).__webglTexture;t.bindTexture(Te,De),v(Te),t.unbindTexture()}}}let Gt=[];function rt(R){if(R.samples>0){if(Le(R)===!1){let b=R.textures,q=R.width,xe=R.height,fe=n.COLOR_BUFFER_BIT,Te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),re=b.length>1;if(re)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let D=i.get(b[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,q,xe,0,0,q,xe,fe,n.NEAREST),l===!0&&(Gt.length=0,Gt.push(n.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Gt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let D=i.get(b[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ct(R){return Math.min(s.maxSamples,R.samples)}function Le(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Jt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Je(R,b){let q=R.colorSpace,xe=R.format,fe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==ka&&q!==us&&(yt.getTransfer(q)===At?(xe!==xi||fe!==Yn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),b}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=B,this.getTextureUnits=J,this.setTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=be,this.setTexture3D=Ee,this.setTextureCube=A,this.rebindTextures=Ke,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Le,this.dispose=Y}function S1(n,e){function t(i,s=us){let r,a=yt.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bu)return n.BYTE;if(i===Su)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===Tu)return n.ALPHA;if(i===Au)return n.RGB;if(i===xi)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===Eo||i===wo||i===To||i===Ao)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===bc||i===Sc||i===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Ro||i===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Tc)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===qc||i===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Zc||i===Co||i===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:E1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Ju,g={},_=t.getContextAttributes(),M=null,v=null,T=[],w=[],x=new _e,S=null,I=null,C=new bn;C.viewport=new It;let N=new bn;N.viewport=new It;let z=[C,N],$=new cc,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ue=T[H];return ue===void 0&&(ue=new Zr,T[H]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(H){let ue=T[H];return ue===void 0&&(ue=new Zr,T[H]=ue),ue.getGripSpace()},this.getHand=function(H){let ue=T[H];return ue===void 0&&(ue=new Zr,T[H]=ue),ue.getHandSpace()};function Q(H){let ue=w.indexOf(H.inputSource);if(ue===-1)return;let be=T[ue];be!==void 0&&(be.update(H.inputSource,H.frame,c||a),be.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",k);for(let H=0;H<T.length;H++){let ue=w[H];ue!==null&&(w[H]=null,T[H].disconnect(ue))}L=null,Y=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ee=null,A=null;_.depth&&(A=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?hs:ls,Ee=_.stencil?_r:ri);let G={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(G),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:xi,type:Yn,depthTexture:new Ci(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(H){for(let ue=0;ue<H.removed.length;ue++){let be=H.removed[ue],Ee=w.indexOf(be);Ee>=0&&(w[Ee]=null,T[Ee].disconnect(be))}for(let ue=0;ue<H.added.length;ue++){let be=H.added[ue],Ee=w.indexOf(be);if(Ee===-1){for(let G=0;G<T.length;G++)if(G>=w.length){w.push(be),Ee=G;break}else if(w[G]===null){w[G]=be,Ee=G;break}if(Ee===-1)break}let A=T[Ee];A&&A.connect(be)}}function U(H,ue){ue===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ue.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ue=H.near,be=H.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(be=m.depthFar)),$.near=N.near=C.near=ue,$.far=N.far=C.far=be,(L!==$.near||Y!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),L=$.near,Y=$.far),$.layers.mask=H.layers.mask|6,C.layers.mask=$.layers.mask&-5,N.layers.mask=$.layers.mask&-3;let Ee=H.parent,A=$.cameras;U($,Ee);for(let G=0;G<A.length;G++)U(A[G],Ee);$.projectionMatrix.copy(C.projectionMatrix),$.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),B(H,$,Ee)};function B(H,ue,be){be===null?H.matrix.copy(ue.matrixWorld):(H.matrix.copy(be.matrixWorld),H.matrix.invert(),H.matrix.multiply(ue.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ue.projectionMatrix),H.projectionMatrixInverse.copy(ue.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(H){return g[H]};let J=null;function se(H,ue){if(h=ue.getViewerPose(c||a),p=ue,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ee=!1;be.length!==$.cameras.length&&($.cameras.length=0,Ee=!0);for(let te=0;te<be.length;te++){let K=be[te],ae=null;if(d!==null)ae=d.getViewport(K);else{let ee=u.getViewSubImage(f,K);ae=ee.viewport,te===0&&(e.setRenderTargetTextures(v,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(v))}let W=z[te];W===void 0&&(W=new bn,W.layers.enable(te),W.viewport=new It,z[te]=W),W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(K.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ae.x,ae.y,ae.width,ae.height),te===0&&($.matrix.copy(W.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ee===!0&&$.cameras.push(W)}let A=s.enabledFeatures;if(A&&A.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let te=u.getDepthInformation(be[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(A&&A.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let te=0;te<be.length;te++){let K=be[te].camera;if(K){let ae=g[K];ae||(ae=new Qa,g[K]=ae);let W=u.getCameraImage(K);ae.sourceTexture=W}}}}for(let be=0;be<T.length;be++){let Ee=w[be],A=T[be];Ee!==null&&A!==void 0&&A.update(Ee,ue,c||a)}J&&J(H,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ie=new Qp;Ie.setAnimationLoop(se),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},T1=new ct,cm=new et;cm.set(-1,0,0,0,1,0,0,0,1);function A1(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Bu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R1(n,e,t,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=n.createBuffer(),v=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)h(S[I],w,I,T);else h(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,T){if(f(_,M,v,T)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let C=x[I],N=y(C,!0);u(C,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,T){let w=_.value,x=M+"_"+v;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let S=T[x],I=!1;for(let C=0;C<w.length;C++)d(w[C],S,C)===!0&&(I=!0);return I}return d(w,T,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let T=M[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,T=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,N=I.length;C<N;C++){let z=I[C],$=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(M[x])||Array.isArray(z.value),Y=v;for(let V=0,k=$.length;V<k;V++){let U=$[V],B=y(U,L),J=v%T,se=J%B.boundary,Ie=J+se;v+=se,Ie!==0&&T-Ie<B.storage&&(v+=T-Ie),V===0&&(Y=v),v+=B.storage}let Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((v-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}let w=v%T;return w>0&&(v+=T-w),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function P1(){return Hi===null&&(Hi=new jr(C1,16,16,Hs,oi),Hi.name="DFG_LUT",Hi.minFilter=Sn,Hi.magFilter=Sn,Hi.wrapS=Fi,Hi.wrapT=Fi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ca=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,m=new Set([yc,vc,_c]),g=new Set([Yn,ri,oa,_r,mc,gc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,z=null,$=null,L=null,Y=null;this._outputColorSpace=zn;let Q=0,V=0,k=null,U=-1,B=null,J=new It,se=new It,Ie=null,H=new We(0),ue=0,be=t.width,Ee=t.height,A=1,G=null,pe=null,te=new It(0,0,be,Ee),K=new It(0,0,be,Ee),ae=!1,W=new Ds,ee=new Wl,me=!1,ye=!1,he=new ct,Me=new P,we=new It,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function dt(){return k===null?A:1}let F=i;function Gt(E,O){return t.getContext(E,O)}let rt,Ct,Le,Jt,Je,tt,R,b,q,xe,fe,Te,De,re,le,Re,D,ce,ne,Ce,Se,Ae,Ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),F===null){let O="webgl2";if(F=Gt(O,E),F===null)throw Gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(E){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Qe("WebGLRenderer: "+E.message),E}function mt(){rt=new Hv(F),rt.init(),Se=new S1(F,rt),Ct=new Pv(F,rt,e,Se),Le=new M1(F,rt),Ct.reversedDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),$=F.createFramebuffer(),L=F.createFramebuffer(),Y=F.createFramebuffer(),Jt=new Wv(F),Je=new o1,tt=new b1(F,rt,Le,Je,Ct,Se,Jt),R=new zv(C),b=new qg(F),Ae=new Rv(F,b),q=new Gv(F,b,Jt,Ae),xe=new qv(F,q,b,Ae,Jt),ce=new Xv(F,Ct,tt),le=new Iv(Je),fe=new a1(C,R,rt,Ct,Ae,le),Te=new A1(C,Je),De=new c1,re=new m1(rt),D=new Av(C,R,Le,xe,p,l),Re=new y1(C,xe,Ct),Ye=new R1(F,Jt,Ct,Le),ne=new Cv(F,rt,Jt),Ce=new Vv(F,rt,Jt),Jt.programs=fe.programs,C.capabilities=Ct,C.extensions=rt,C.properties=Je,C.renderLists=De,C.shadowMap=Re,C.state=Le,C.info=Jt}y!==Yn&&(I=new $v(y,t.width,t.height,o,s,r));let ve=new Ku(C,F);this.xr=ve,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(E){E!==void 0&&(A=E,this.setSize(be,Ee,!1))},this.getSize=function(E){return E.set(be,Ee)},this.setSize=function(E,O,j=!0){if(ve.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}be=E,Ee=O,t.width=Math.floor(E*A),t.height=Math.floor(O*A),j===!0&&(t.style.width=E+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(be*A,Ee*A).floor()},this.setDrawingBufferSize=function(E,O,j){be=E,Ee=O,A=j,t.width=Math.floor(E*j),t.height=Math.floor(O*j),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(y===Yn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,O,j,X){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,O,j,X),Le.viewport(J.copy(te).multiplyScalar(dt()).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,O,j,X){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,O,j,X),Le.scissor(se.copy(K).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){Le.setScissorTest(ae=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,j=!0){let X=0;if(E){let Z=!1;if(k!==null){let Ne=k.texture.format;Z=m.has(Ne)}if(Z){let Ne=k.texture.type,ke=g.has(Ne),Pe=D.getClearColor(),Oe=D.getClearAlpha(),Ge=Pe.r,at=Pe.g,_t=Pe.b;ke?(_[0]=Ge,_[1]=at,_[2]=_t,_[3]=Oe,F.clearBufferuiv(F.COLOR,0,_)):(M[0]=Ge,M[1]=at,M[2]=_t,M[3]=Oe,F.clearBufferiv(F.COLOR,0,M))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),D.dispose(),De.dispose(),re.dispose(),tt.dispose(),Je.dispose(),R.dispose(),xe.dispose(),q.dispose(),Ae.dispose(),Ye.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Vf),ve.removeEventListener("sessionend",Wf),Qs.stop()};function $e(E){E.preventDefault(),Du("WebGLRenderer: Context Lost."),N=!0}function pt(){Du("WebGLRenderer: Context Restored."),N=!1;let E=Jt.autoReset,O=Re.enabled,j=Re.autoUpdate,X=Re.needsUpdate,Z=Re.type;mt(),Jt.autoReset=E,Re.enabled=O,Re.autoUpdate=j,Re.needsUpdate=X,Re.type=Z}function Ue(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Pt(E){let O=E.target;O.removeEventListener("dispose",Pt),gn(O)}function gn(E){Es(E),Je.remove(E)}function Es(E){let O=Je.get(E).programs;O!==void 0&&(O.forEach(function(j){fe.releaseProgram(j)}),E.isShaderMaterial&&fe.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,j,X,Z,Ne){O===null&&(O=qe);let ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pe=d0(E,O,j,X,Z);Le.setMaterial(X,ke);let Oe=j.index,Ge=1;if(X.wireframe===!0){if(Oe=q.getWireframeAttribute(j),Oe===void 0)return;Ge=2}let at=j.drawRange,_t=j.attributes.position,ze=at.start*Ge,vt=(at.start+at.count)*Ge;Ne!==null&&(ze=Math.max(ze,Ne.start*Ge),vt=Math.min(vt,(Ne.start+Ne.count)*Ge)),Oe!==null?(ze=Math.max(ze,0),vt=Math.min(vt,Oe.count)):_t!=null&&(ze=Math.max(ze,0),vt=Math.min(vt,_t.count));let nn=vt-ze;if(nn<0||nn===1/0)return;Ae.setup(Z,X,Pe,j,Oe);let zt,Ft=ne;if(Oe!==null&&(zt=b.get(Oe),Ft=Ce,Ft.setIndex(zt)),Z.isMesh)X.wireframe===!0?(Le.setLineWidth(X.wireframeLinewidth*dt()),Ft.setMode(F.LINES)):Ft.setMode(F.TRIANGLES);else if(Z.isLine){let Cn=X.linewidth;Cn===void 0&&(Cn=1),Le.setLineWidth(Cn*dt()),Z.isLineSegments?Ft.setMode(F.LINES):Z.isLineLoop?Ft.setMode(F.LINE_LOOP):Ft.setMode(F.LINE_STRIP)}else Z.isPoints?Ft.setMode(F.POINTS):Z.isSprite&&Ft.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Cn=Z._multiDrawStarts,He=Z._multiDrawCounts,kn=Z._multiDrawCount,Tt=Oe?b.get(Oe).bytesPerElement:1,er=Je.get(X).currentProgram.getUniforms();for(let Pn=0;Pn<kn;Pn++)er.setValue(F,"_gl_DrawID",Pn),Ft.render(Cn[Pn]/Tt,He[Pn])}else if(Z.isInstancedMesh)Ft.renderInstances(ze,nn,Z.count);else if(j.isInstancedBufferGeometry){let Cn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,He=Math.min(j.instanceCount,Cn);Ft.renderInstances(ze,nn,He)}else Ft.render(ze,nn)};function Gf(E,O,j,X){z!==null&&E.isNodeMaterial&&z.setObject(X,E),me===!0&&le.setState(E,j,!1),E.transparent===!0&&E.side===Qt&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,wa(E,O,X),E.side=ki,E.needsUpdate=!0,wa(E,O,X),E.side=Qt):wa(E,O,X)}this.compile=function(E,O,j=null){j===null&&(j=E),z!==null&&z.renderStart(E,O,j),w=re.get(j),w.init(O),S.push(w),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),ye=this.localClippingEnabled,me=le.init(this.clippingPlanes,ye),me===!0&&le.setGlobalState(this.clippingPlanes,O),z!==null&&Re.render(w.state.shadowsArray,j,O);let X=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ne=Z.material;if(Ne)if(Array.isArray(Ne))for(let ke=0;ke<Ne.length;ke++){let Pe=Ne[ke];Gf(Pe,j,O,Z),X.add(Pe)}else Gf(Ne,j,O,Z),X.add(Ne)}),w=S.pop(),z!==null&&z.renderEnd(),X},this.compileAsync=function(E,O,j=null){let X=this.compile(E,O,j);return new Promise(Z=>{function Ne(){if(X.forEach(function(ke){let Oe=Je.get(ke).currentProgram;(Oe===void 0||Oe.isReady())&&X.delete(ke)}),X.size===0){Z(E);return}setTimeout(Ne,10)}rt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Eh=null;function u0(E){Eh&&Eh(E)}function Vf(){Qs.stop()}function Wf(){Qs.start()}let Qs=new Qp;Qs.setAnimationLoop(u0),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(E){Eh=E,ve.setAnimationLoop(E),E===null?Qs.stop():Qs.start()},ve.addEventListener("sessionstart",Vf),ve.addEventListener("sessionend",Wf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,O);let j=ve.enabled===!0&&ve.isPresenting===!0,X=I!==null&&(k===null||j)&&I.begin(C,k);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(O),O=ve.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,k),w=re.get(E,S.length),w.init(O),w.state.textureUnits=tt.getTextureUnits(),S.push(w),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ee.setFromArrayCamera(O):W.setFromProjectionMatrix(he,pi,O.reversedDepth),ye=this.localClippingEnabled,me=le.init(this.clippingPlanes,ye),T=De.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let ke=C.xr.getDepthSensingMesh();ke!==null&&wh(ke,O,-1/0,C.sortObjects)}wh(E,O,0,C.sortObjects),T.finish(),z!==null&&z.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(G,pe),Ke=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ke&&D.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&le.beginShadows();let Z=w.state.shadowsArray;if(Re.render(Z,E,O),me===!0&&le.endShadows(),(X&&I.hasRenderPass())===!1){let ke=T.opaque,Pe=T.transmissive;if(w.setupLights(),O.isArrayCamera){let Oe=O.cameras;if(Pe.length>0)for(let Ge=0,at=Oe.length;Ge<at;Ge++){let _t=Oe[Ge];qf(ke,Pe,E,_t)}Ke&&D.render(E);for(let Ge=0,at=Oe.length;Ge<at;Ge++){let _t=Oe[Ge];Xf(T,E,_t,_t.viewport)}}else Pe.length>0&&qf(ke,Pe,E,O),Ke&&D.render(E),Xf(T,E,O)}k!==null&&V===0&&(tt.updateMultisampleRenderTarget(k),tt.updateRenderTargetMipmap(k)),X&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),Ae.resetDefaultState(),U=-1,B=null,S.pop(),S.length>0?(w=S[S.length-1],tt.setTextureUnits(w.state.textureUnits),me===!0&&le.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,z!==null&&z.renderEnd()};function wh(E,O,j,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ke=O.isArrayCamera?ee:W;if(!E.frustumCulled||E.intersectsFrustum(ke)){X&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(he);let Pe=xe.update(E),Oe=E.material;Oe.visible&&T.push(E,Pe,Oe,j,we.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let ke=O.isArrayCamera?ee:W;if(!E.frustumCulled||E.intersectsFrustum(ke)){let Pe=xe.update(E),Oe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),we.copy(Pe.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(he)),Array.isArray(Oe)){let Ge=Pe.groups;for(let at=0,_t=Ge.length;at<_t;at++){let ze=Ge[at],vt=Oe[ze.materialIndex];vt&&vt.visible&&T.push(E,Pe,vt,j,we.z,ze,O)}}else Oe.visible&&T.push(E,Pe,Oe,j,we.z,null,O)}}}let Ne=E.children;for(let ke=0,Pe=Ne.length;ke<Pe;ke++)wh(Ne[ke],O,j,X)}function Xf(E,O,j,X){let{opaque:Z,transmissive:Ne,transparent:ke}=E;w.setupLightsView(j),me===!0&&le.setGlobalState(C.clippingPlanes,j),X&&Le.viewport(J.copy(X)),Z.length>0&&nl(Z,O,j),Ne.length>0&&nl(Ne,O,j),ke.length>0&&nl(ke,O,j),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function qf(E,O,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let ze=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Vn(1,1,{generateMipmaps:!0,type:ze?oi:Yn,minFilter:cs,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[X.id],ke=X.viewport||J;Ne.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),Oe=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Ne),C.getClearColor(H),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),Ke&&D.render(j);let at=C.toneMapping;C.toneMapping=zi;let _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),me===!0&&le.setGlobalState(C.clippingPlanes,X),nl(E,j,X),tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let vt=0,nn=O.length;vt<nn;vt++){let zt=O[vt],{object:Ft,geometry:Cn,material:He,group:kn}=zt;if(He.side===Qt&&Ft.layers.test(X.layers)){let Tt=He.side;He.side=fn,He.needsUpdate=!0,Yf(Ft,j,X,Cn,He,kn),He.side=Tt,He.needsUpdate=!0,ze=!0}}ze===!0&&(tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne))}C.setRenderTarget(Pe,Oe,Ge),C.setClearColor(H,ue),_t!==void 0&&(X.viewport=_t),C.toneMapping=at}function nl(E,O,j){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Ne=E.length;Z<Ne;Z++){let ke=E[Z],{object:Pe,geometry:Oe,group:Ge}=ke,at=ke.material;at.allowOverride===!0&&X!==null&&(at=X),Pe.layers.test(j.layers)&&Yf(Pe,O,j,Oe,at,Ge)}}function Yf(E,O,j,X,Z,Ne){z!==null&&Z.isNodeMaterial&&z.setObject(E,Z),E.onBeforeRender(C,O,j,X,Z,Ne),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(C,O,j,X,E,Ne),Z.transparent===!0&&Z.side===Qt&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,C.renderBufferDirect(j,O,X,Z,E,Ne),Z.side=ki,Z.needsUpdate=!0,C.renderBufferDirect(j,O,X,Z,E,Ne),Z.side=Qt):C.renderBufferDirect(j,O,X,Z,E,Ne),E.onAfterRender(C,O,j,X,Z,Ne)}function $f(E){let O=0;for(let j of E)j.texture!==null&&O++;return O}function wa(E,O,j){O.isScene!==!0&&(O=qe);let X=Je.get(E),Z=w.state.lights,Ne=w.state.shadowsArray,ke=Z.state.version,Pe=fe.getParameters(E,Z.state,Ne,O,j,w.state.lightProbeGridArray),Oe=fe.getProgramCacheKey(Pe),Ge=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let at=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,at),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Pt),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let _t=Ge.get(Oe);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===ke)return Jf(E,Pe),_t}else Pe.uniforms=fe.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,j,Pe),E.onBeforeCompile(Pe,C),_t=fe.acquireProgram(Pe,Oe),Ge.set(Oe,_t),X.uniforms=Pe.uniforms;let ze=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=le.uniform),Jf(E,Pe),X.needsLights=m0(E),X.lightsStateVersion=ke,X.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.sunLights.value=Z.state.sun,ze.sunLightShadows.value=Z.state.sunShadow,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.sunShadowMatrix.value=Z.state.sunShadowMatrix,ze.sunShadowCascade.value=Z.state.sunShadowCascade,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=$f(w.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function f0(E,O,j,X,Z){let Ne=Je.get(E),ke=Ne.currentProgram.id+","+X+","+Z,Pe=Ne.programVariants.get(ke);return Pe===void 0?(Pe=wa(E,O,j),Ne.programVariants.set(ke,Pe)):(Ne.currentProgram=Pe,Ne.uniformsList=null,Ne.outputColorSpace=X,Ne.toneMapping=Z),Pe}function Zf(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=la.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Jf(E,O){let j=Je.get(E);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function d0(E,O,j,X,Z){O.isScene!==!0&&(O=qe),tt.resetTextureUnits();let Ne=O.fog,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Pe=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:yt.workingColorSpace,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=R.get(X.envMap||ke,Oe),at=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_t=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!j.morphAttributes.position,vt=!!j.morphAttributes.normal,nn=!!j.morphAttributes.color,zt=zi;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(zt=C.toneMapping);let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Cn=Ft!==void 0?Ft.length:0,He=Je.get(X),kn=w.state.lights;if(me===!0&&(ye===!0||E!==B)){let $t=E===B&&X.id===U;le.setState(X,E,$t)}let Tt=!1,er=!1;X.version===He.__version?He.needsLights&&He.lightsStateVersion!==kn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Ge||X.fog===!0&&He.fog!==Ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==at||He.vertexTangents!==_t||He.morphTargets!==ze||He.morphNormals!==vt||He.morphColors!==nn||He.morphTargetsCount!==Cn||He.numLightProbeGrids!==$f(w.state.lightProbeGridArray)?Tt=!0:(He.outputColorSpace!==Pe||He.toneMapping!==zt)&&(er=!0):(Tt=!0,He.__version=X.version);let Pn=He.currentProgram;(Tt===!0||er===!0)&&(Pn=er===!0?f0(X,O,Z,Pe,zt):wa(X,O,Z),z&&X.isNodeMaterial&&z.onUpdateProgram(X,Pn,He));let il=!1,ws=!1,tr=!1,Et=Pn.getUniforms(),Mn=He.uniforms;if(Le.useProgram(Pn.program)&&(il=!0,ws=!0,tr=!0),X.id!==U&&(U=X.id,ws=!0),il||B!==E){Le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(F,"projectionMatrix",E.projectionMatrix),Et.setValue(F,"viewMatrix",E.matrixWorldInverse);let xn=Et.map.cameraPosition;xn!==void 0&&xn.setValue(F,Me.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,ws=!0,tr=!0)}if(He.needsLights&&(kn.state.sunShadowMap.length>0&&Et.setValue(F,"sunShadowMap",kn.state.sunShadowMap,tt),kn.state.directionalShadowMap.length>0&&Et.setValue(F,"directionalShadowMap",kn.state.directionalShadowMap,tt),kn.state.spotShadowMap.length>0&&Et.setValue(F,"spotShadowMap",kn.state.spotShadowMap,tt),kn.state.pointShadowMap.length>0&&Et.setValue(F,"pointShadowMap",kn.state.pointShadowMap,tt)),Z.isSkinnedMesh){Et.setOptional(F,Z,"bindMatrix"),Et.setOptional(F,Z,"bindMatrixInverse");let $t=Z.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Et.setValue(F,"boneTexture",$t.boneTexture,tt))}Z.isBatchedMesh&&(Et.setOptional(F,Z,"batchingTexture"),Et.setValue(F,"batchingTexture",Z._matricesTexture,tt),Et.setOptional(F,Z,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",Z._indirectTexture,tt),Et.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",Z._colorsTexture,tt));let bi=j.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ce.update(Z,j,Pn),(ws||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,Et.setValue(F,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=P1()),ws){if(Et.setValue(F,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&p0(Mn,tr),Ne&&X.fog===!0&&Te.refreshFogUniforms(Mn,Ne),Te.refreshMaterialUniforms(Mn,X,A,Ee,w.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){let $t=v,xn=0;for(let es of w.state.lightProbeGridArray)es.texture!==null&&($t.textures[xn]=es.texture,$t.min[xn]=es.boundingBox.min,$t.max[xn]=es.boundingBox.max,$t.resolution[xn]=es.resolution,xn++);for(let es in $t)$t[es].length=xn;Mn.probesSH.value=$t.textures,Mn.probesMin.value=$t.min,Mn.probesMax.value=$t.max,Mn.probesResolution.value=$t.resolution}la.upload(F,Zf(He),Mn,tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(la.upload(F,Zf(He),Mn,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(F,"center",Z.center),Et.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(F,"normalMatrix",Z.normalMatrix),Et.setValue(F,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let $t=X.uniformsGroups;for(let xn=0,es=$t.length;xn<es;xn++){let jf=$t[xn];Ye.update(jf,Pn),Ye.bind(jf,Pn)}}return Pn}function p0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function m0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,O,j){let X=Je.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Je.get(E.texture).__webglTexture=O,Je.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let j=Je.get(E);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,j=0){k=E,Q=O,V=j;let X=null,Z=!1,Ne=!1;if(E){let Pe=Je.get(E);if(Pe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(F.FRAMEBUFFER,Pe.__webglFramebuffer),J.copy(E.viewport),se.copy(E.scissor),Ie=E.scissorTest,Le.viewport(J),Le.scissor(se),Le.setScissorTest(Ie),U=-1;return}else if(Pe.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Pe.__hasExternalTextures)tt.rebindTextures(E,Je.get(E.texture).__webglTexture,Je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let at=E.depthTexture;if(Pe.__boundDepthTexture!==at){if(at!==null&&Je.has(at)&&(E.width!==at.image.width||E.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);let Ge=Je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?X=Ge[O][j]:X=Ge[O],Z=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?X=Je.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[j]:X=Ge,J.copy(E.viewport),se.copy(E.scissor),Ie=E.scissorTest}else J.copy(te).multiplyScalar(A).floor(),se.copy(K).multiplyScalar(A).floor(),Ie=ae;if(j!==0&&(X=$),Le.bindFramebuffer(F.FRAMEBUFFER,X)&&Le.drawBuffers(E,X),Le.viewport(J),Le.scissor(se),Le.setScissorTest(Ie),Z){let Pe=Je.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pe.__webglTexture,j)}else if(Ne){let Pe=O;for(let Oe=0;Oe<E.textures.length;Oe++){let Ge=Je.get(E.textures[Oe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,j,Pe)}}else if(E!==null&&j!==0){let Pe=Je.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,j)}U=-1};function Kf(E){let O=Je.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Ct.textureFormatReadable(E.format),O.__typeReadable=Ct.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,j,X,Z,Ne,ke,Pe=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Le.bindFramebuffer(F.FRAMEBUFFER,Oe);try{let Ge=E.textures[Pe],at=Ge.format,_t=Ge.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe);let ze=Kf(Ge);if(ze.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&j>=0&&j<=E.height-Z&&F.readPixels(O,j,X,Z,Se.convert(at),Se.convert(_t),Ne)}finally{let Ge=k!==null?Je.get(k).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,O,j,X,Z,Ne,ke,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(O>=0&&O<=E.width-X&&j>=0&&j<=E.height-Z){Le.bindFramebuffer(F.FRAMEBUFFER,Oe);let Ge=E.textures[Pe],at=Ge.format,_t=Ge.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe);let ze=Kf(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.bufferData(F.PIXEL_PACK_BUFFER,Ne.byteLength,F.STREAM_READ),F.readPixels(O,j,X,Z,Se.convert(at),Se.convert(_t),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let nn=k!==null?Je.get(k).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,nn);let zt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yp(F,zt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ne),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(vt),F.deleteSync(zt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,j=0){let X=Math.pow(2,-j),Z=Math.floor(E.image.width*X),Ne=Math.floor(E.image.height*X),ke=O!==null?O.x:0,Pe=O!==null?O.y:0;tt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,ke,Pe,Z,Ne),Le.unbindTexture()},this.copyTextureToTexture=function(E,O,j=null,X=null,Z=0,Ne=0){let ke,Pe,Oe,Ge,at,_t,ze,vt,nn,zt=E.isCompressedTexture?E.mipmaps[Ne]:E.image;if(j!==null)ke=j.max.x-j.min.x,Pe=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,at=j.min.y,_t=j.isBox3?j.min.z:0;else{let Et=Math.pow(2,-Z);ke=Math.floor(zt.width*Et),Pe=Math.floor(zt.height*Et),E.isDataArrayTexture?Oe=zt.depth:E.isData3DTexture?Oe=Math.floor(zt.depth*Et):Oe=1,Ge=0,at=0,_t=0}X!==null?(ze=X.x,vt=X.y,nn=X.z):(ze=0,vt=0,nn=0);let Ft=Se.convert(O.format),Cn=Se.convert(O.type),He;O.isData3DTexture?(tt.setTexture3D(O,0),He=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(tt.setTexture2DArray(O,0),He=F.TEXTURE_2D_ARRAY):(tt.setTexture2D(O,0),He=F.TEXTURE_2D),Le.activeTexture(F.TEXTURE0),Le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),Le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Le.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let kn=Le.getParameter(F.UNPACK_ROW_LENGTH),Tt=Le.getParameter(F.UNPACK_IMAGE_HEIGHT),er=Le.getParameter(F.UNPACK_SKIP_PIXELS),Pn=Le.getParameter(F.UNPACK_SKIP_ROWS),il=Le.getParameter(F.UNPACK_SKIP_IMAGES);Le.pixelStorei(F.UNPACK_ROW_LENGTH,zt.width),Le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt.height),Le.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),Le.pixelStorei(F.UNPACK_SKIP_ROWS,at),Le.pixelStorei(F.UNPACK_SKIP_IMAGES,_t);let ws=E.isDataArrayTexture||E.isData3DTexture,tr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Et=Je.get(E),Mn=Je.get(O),bi=Je.get(Et.__renderTarget),$t=Je.get(Mn.__renderTarget);Le.bindFramebuffer(F.READ_FRAMEBUFFER,bi.__webglFramebuffer),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let xn=0;xn<Oe;xn++)ws&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.get(E).__webglTexture,Z,_t+xn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.get(O).__webglTexture,Ne,nn+xn)),F.blitFramebuffer(Ge,at,Ge+ke,at+Pe,ze,vt,ze+ke,vt+Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Je.has(E)){let Et=Je.get(E),Mn=Je.get(O);Le.bindFramebuffer(F.READ_FRAMEBUFFER,L),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let bi=0;bi<Oe;bi++)ws?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,Z,_t+bi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,Z),tr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,nn+bi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,Ne),Z!==0?F.blitFramebuffer(Ge,at,Ge+ke,at+Pe,ze,vt,ze+ke,vt+Pe,F.COLOR_BUFFER_BIT,F.NEAREST):tr?F.copyTexSubImage3D(He,Ne,ze,vt,nn+bi,Ge,at,ke,Pe):F.copyTexSubImage2D(He,Ne,ze,vt,Ge,at,ke,Pe);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else tr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(He,Ne,ze,vt,nn,ke,Pe,Oe,Ft,Cn,zt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(He,Ne,ze,vt,nn,ke,Pe,Oe,Ft,zt.data):F.texSubImage3D(He,Ne,ze,vt,nn,ke,Pe,Oe,Ft,Cn,zt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ne,ze,vt,ke,Pe,Ft,Cn,zt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ne,ze,vt,zt.width,zt.height,Ft,zt.data):F.texSubImage2D(F.TEXTURE_2D,Ne,ze,vt,ke,Pe,Ft,Cn,zt);Le.pixelStorei(F.UNPACK_ROW_LENGTH,kn),Le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt),Le.pixelStorei(F.UNPACK_SKIP_PIXELS,er),Le.pixelStorei(F.UNPACK_SKIP_ROWS,Pn),Le.pixelStorei(F.UNPACK_SKIP_IMAGES,il),Ne===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(He),Le.unbindTexture()},this.initRenderTarget=function(E){Je.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),Le.unbindTexture()},this.resetState=function(){Q=0,V=0,k=null,Le.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var nh=class extends gi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Bt;e.deleteAttribute("uv");let t=new on({side:fn}),i=new on,s=new yo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new xt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ni(e,i,6),o=new Ot;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new xt(e,ua(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new xt(e,ua(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new xt(e,ua(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new xt(e,ua(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new xt(e,ua(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new xt(e,ua(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ua(n){return new mo({color:0,emissive:16777215,emissiveIntensity:n})}var Vi=[{id:"nugget",name:"Nugget",kind:"Chick",rar:"common",st:[7,8,5,3],cd:9,pow:"Big flap",txt:"Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds."},{id:"slick",name:"Slick",kind:"Penguin",rar:"common",st:[8,5,6,4],cd:8,pow:"Belly slide",txt:"Dives across the court, takes out anyone in the way and comes up with the ball."},{id:"bonk",name:"Bonk",kind:"Ram",rar:"common",st:[6,5,4,9],cd:8,pow:"Headbutt",txt:"Charges horns first, flattening opponents and knocking the ball loose."},{id:"ribbit",name:"Ribbit",kind:"Frog",rar:"common",st:[5,9,6,3],cd:9,pow:"Tongue snatch",txt:"Whips out the costume tongue and pulls the ball in from up to half a court away."},{id:"boulder",name:"Boulder",kind:"Golem",rar:"rare",st:[3,4,5,10],cd:12,pow:"Quake slam",txt:"Leaps up and stomps the court. Every grounded opponent nearby falls over."},{id:"inky",name:"Inky",kind:"Octopus",rar:"rare",st:[6,6,7,5],cd:11,pow:"Ink smoke",txt:"Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim."},{id:"prickle",name:"Prickle",kind:"Cactus",rar:"rare",st:[4,5,9,6],cd:11,pow:"Spike armour",txt:"Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball."},{id:"gizmo",name:"Gizmo",kind:"Robot",rar:"rare",st:[6,4,8,6],cd:12,pow:"Ball magnet",txt:"Rips the ball from anyone close, then pulls loose balls in for 3 seconds."},{id:"brrutus",name:"Brrutus",kind:"Yeti",rar:"epic",st:[5,6,7,9],cd:12,pow:"Deep freeze",txt:"Locks the closest opponent in a block of ice for over 2 seconds."},{id:"boo",name:"Boo",kind:"Ghost",rar:"epic",st:[8,7,7,3],cd:10,pow:"Vanish",txt:"With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it."},{id:"tank",name:"Tank",kind:"Turtle",rar:"epic",st:[4,4,8,9],cd:13,pow:"Shell wall",txt:"Plants a giant shell for 5 seconds. Opponents and their shots bounce off it."},{id:"ember",name:"Ember",kind:"Dragon",rar:"legend",st:[7,8,9,7],cd:12,pow:"Fireball",txt:"Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra."},{id:"orbit",name:"Orbit",kind:"Alien",rar:"legend",st:[6,8,10,5],cd:14,pow:"Black hole",txt:"Opens a black hole that drags opponents in and flings the ball back to Orbit."},{id:"regal",name:"King Regal",kind:"Lion",rar:"legend",st:[7,9,7,9],cd:13,pow:"Royal slam",txt:"Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near."},{id:"patch",name:"Patch",kind:"Scarecrow",rar:"legend",st:[8,7,8,6],cd:13,pow:"Leaf dash",txt:"Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession."},{id:"flurry",name:"Flurry",kind:"Snowman",rar:"legend",st:[5,6,9,8],cd:12,pow:"Snow hook",txt:"Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside."}],$n=Object.fromEntries(Vi.map(n=>[n.id,n])),Xs={common:["Common","#5d6b78"],rare:["Rare","#1f6fb2"],epic:["Epic","#8b3a9c"],legend:["Legendary","#b5730a"]},fa=["common","rare","epic","legend"];var ps=17.5,br=9.4,Fn=15.5,Nt=3.85,vi=.44,Wi=.2,sf=Fn+.72,hm=18.5,ds=17.6,yi=20,Fo=8.4,Oo=1/60,da={rookie:{n:"Rookie",spread:.2,spd:.82,react:.35,steal:.35,pw:.25,lvl:1,win:100},pro:{n:"Pro",spread:.11,spd:.93,react:.6,steal:.7,pw:.6,lvl:2,win:160},star:{n:"All-star",spread:.055,spd:1,react:.85,steal:1.1,pw:1.2,lvl:4,win:240}},I1=["flutter","slide","ram","tongue","quake","spikes","magnet","ice","fire","leaf","hook"],On=Math.random,ef=Math.PI,li=(n,e,t)=>Math.max(e,Math.min(t,n)),ih=(n,e,t)=>n+(e-n)*t,Un=n=>n<0?-1:1,L1=n=>n[On()*n.length|0],dm=()=>(On()+On()+On()-1.5)/1.5,oe=null,Zn=n=>n?-Fn:Fn,hi=n=>n?-1:1,Pi=(n,e)=>n.m.st[e]+(n.lvl-1)*.5,ht=(...n)=>oe.ev.push(n),ci=n=>oe.teams[1-n.team],fs=(n,e)=>e.reduce((t,i)=>!t||Math.abs(i.x-n.x)<Math.abs(t.x-n.x)?i:t,null),tf=(n,e)=>ci(n).filter(t=>Math.abs(t.x-n.x)<e);function D1(n,e,t,i=1){return{m:$n[n],team:e,i:t,lvl:i,x:0,y:0,z:[0,-1.5,1.5][t]+(e?-.3:.3),vx:0,vy:0,face:hi(e),gnd:!0,stun:0,cd:$n[n].cd*.4,fx:{},ch:0,chT:0,dunk:null,stl:0,safe:0,sw:0,ai:{},pts:0,blk:0,ste:0,tx:0,ty:0,hum:null,name:""}}function rf(n){let e=(i,s)=>i.map((r,a)=>Object.assign(D1(r.id,s,a,r.lvl),{hum:r.hum||null,name:r.name||""})),t=[...e(n.teams[0],0),...e(n.teams[1],1)];return oe={pl:t,teams:[t.filter(i=>!i.team),t.filter(i=>i.team)],score:[0,0],time:n.len*60,ph:"ready",pt:1.4,ot:!1,D:da[n.foe]||da.pro,o:n,inp:n.ctl||[null,null],ctl:[n.ctl&&n.ctl[0]?0:-1,n.ctl&&n.ctl[1]?0:-1],ent:[],eid:1,ev:[],b:{x:0,y:3,z:0,vx:0,vy:0,own:null,last:null,shot:null,no:null,noT:0,to:null,fire:!1,idle:0}},af(),ht("call","Tip-off"),oe}function pm(n){oe.teams.forEach((e,t)=>e.forEach((i,s)=>{let r=hi(t);i.x=n<0?-r*(1.5+s*3):t===n?-r*(9-s*4):-r*(1.6+s*3.8),i.y=i.vx=i.vy=0,i.gnd=!0,i.face=r,i.stun=i.ch=0,i.dunk=null,i.ai={},i.fx={}}))}function af(){pm(-1),Object.assign(oe.b,{x:0,y:1.6,vx:0,vy:0,own:null,shot:null,to:null,fire:!1,no:null,idle:0}),oe.ph="ready",oe.pt=1.2,oe.tipping=!0}function Mr(n){let e=oe.b;e.own=n,e.shot=e.to=null,e.fire=e.snow=!1,e.last=n.team,n.safe=.55,n.ch=0,n.ai.plan=null,e.idle=0,oe.ctl[n.team]>=0&&(oe.ctl[n.team]=n.i)}function N1(n){pm(n),Mr(oe.teams[n][0]),oe.ph="ready",oe.pt=.6,oe.tipping=!1}function sh(n,e,t){let i=oe.b;i.own&&(i.own.ch=0,i.own.dunk=null),i.no=t||i.own,i.noT=.45,i.own=i.shot=i.to=null,i.vx=n,i.vy=e,i.idle=0}function yr(n,e,t=0,i=0){n.dunk&&n.dunk.mega||(oe.b.own===n&&sh(-n.face*2+t*.3,5),n.stun=Math.max(n.stun,e),n.ch=0,n.dunk=null,n.vx+=t,i&&(n.vy=i,n.gnd=!1),n.stun0=n.stun)}function mm(n){let e=Math.abs(Zn(n.team)-n.x),t=fs(n,ci(n)),i=.055+Pi(n,2)*.0115-e*.0032;return t&&Math.abs(t.x-n.x)<1.5&&!t.stun&&t.y+2>n.y&&(i-=.03),n.ink&&(i*=.35),n.fx.fire>0&&(i=1),li(i,.022,1)}function gm(n,e){return oe=n,mm(e)}var of=n=>{let e=n.chT/.72%2;return e>1?2-e:e};function U1(n){let e=oe.b,t=Zn(n.team),i=Math.abs(t-n.x),s=of(n),r=mm(n),a=Math.max(0,Math.abs(s-.78)-r),o=n.fx.fire>0,l=a===0,c=o?0:a*3.1*(s<.78?-1:1);i>16&&(c+=dm()*(i-15)*.2),n.ch=0,e.own=null,e.x=n.x+n.face*.2,e.y=n.y+3.05;let h=t+c*hi(n.team),u=Math.max(Nt,e.y)+1+i*.15,f=Math.sqrt(2*yi*(u-e.y)),d=f/yi+Math.sqrt(2*(u-Nt)/yi);e.vy=f,e.vx=(h-e.x)/d,e.no=n,e.noT=.5,e.last=n.team,e.fire=o,e.shot={by:n,team:n.team,pts:(i>Fo?3:2)+(o?1:0),live:!0,fire:o,perfect:l,t:0},n.fx.fire=0,n.sw=.45,n.face=hi(n.team),ht("shot",l?1:0)}function xm(n,e){n.ch=0,n.dunk={t:0,d:e?1:.55,x0:n.x,y0:n.y,tx:Zn(n.team)-hi(n.team)*.62,pts:e?3:2,mega:e,tried:new Set},n.face=hi(n.team),n.gnd=!1,ht("jump")}function F1(n){let e=oe.b;if(n.stun||n.dunk)return;if(e.own===n){Math.abs(Zn(n.team)-n.x)<2.5&&n.y<1.8?xm(n):n.ch||(n.ch=1,n.chT=0);return}if(n.stl>0)return;n.stl=.65,n.sw=.3;let t=e.own;if(t&&t.team!==n.team&&Math.abs(t.x-n.x)<1.6&&Math.abs(t.y-n.y)<1.4&&!t.dunk){if(n.face=Un(t.x-n.x),t.fx.spikes>0)return yr(n,.9,-n.face*5,3);if(t.safe>0)return;On()<li(.42+(Pi(n,3)-Pi(t,3))*.035,.15,.75)&&(Mr(n),n.ste++,ht("call","Steal"),ht("steal"))}}function O1(n){let e=oe.b,t=oe.teams[n.team];if(!n.stun){if(e.own===n){let i=t.filter(l=>l!==n);if(!i.length||n.dunk)return;let s=i.filter(l=>Un(l.x-n.x)===n.face),r=fs(n,s.length?s:i),a=Math.abs(r.x-n.x),o=.2+a/20;e.x=n.x,e.y=n.y+1.8,e.own=null,e.vx=(r.x+r.vx*o*.7-n.x)/o,e.vy=(r.y+1.7-e.y)/o+yi*o/2,e.no=n,e.noT=.4,e.to=r,e.last=n.team,e.shot=null,e.idle=0,n.ch=0,n.sw=.2,ht("pass")}else if(oe.ctl[n.team]>=0&&t.length>1){let i=t.filter(s=>s!==n).sort((s,r)=>Math.abs(s.x-e.x)-Math.abs(r.x-e.x));oe.ctl[n.team]=i[0].i}}}function B1(n){n.stun||n.dunk||(n.gnd||n.fx.flutter>0)&&(n.vy=n.gnd?6.5+Pi(n,1)*.18:5.4,n.gnd=!1,ht("jump"))}function ju(n,e,t,i){oe.ent.push({id:oe.eid++,k:e,p:n,team:n.team,x:t,l:i,t:0})}var _i=(n,e,t)=>{let i=oe.b.own;return i&&i.team!==n.team&&Math.abs(i.x-n.x)<e&&Math.abs(i.y-n.y)<t},Qu=n=>(n.face=Un(oe.b.x-n.x),!0),um=n=>oe.b.own===n&&Math.abs(fs(n,ci(n)).x-n.x)<2,k1={inside:[1,.7],outside:[.8,.6]},_m=(n,e)=>e.some(t=>!t.stun&&Math.abs(t.x-n.x)<1.6&&t.y+2>n.y);function z1(n){let e=oe.b,t=Zn(n.team),i=hi(n.team),s=Math.abs(t-n.x),r=s>Fo,a=On()<k1[r?"outside":"inside"][_m(n,ci(n))?1:0];n.ch=0,n.face=i,n.fx.hook=.6,n.gnd&&(n.vy=5,n.gnd=!1),e.own=null,e.x=n.x,e.y=n.y+3.15;let o=t+(a?0:(On()<.5?-1:1)*(vi+.06)),l=Math.max(Nt,e.y)+1.3+s*.15,c=Math.sqrt(2*yi*(l-e.y)),h=c/yi+Math.sqrt(2*(l-Nt-(a?0:.2))/yi);e.vy=c,e.vx=(o-e.x)/h,e.no=n,e.noT=.5,e.last=n.team,e.fire=!1,e.snow=!0,e.idle=0,e.to=null,e.shot={by:n,team:n.team,pts:r?3:2,live:!0,fire:!1,hook:a?"in":"out",perfect:a,t:0},ht("shot",0)}var Uo=n=>n.shot&&(n.shot.fire||n.shot.hook&&n.shot.live),nf={patch:{u(n){n.fx.leaf=25,n.had=oe.b.own?.team===n.team,n.vx=n.face*13},ai:n=>oe.b.own===n||oe.b.own?.team===n.team},flurry:{needsBall:!0,u:z1,ai:n=>oe.b.own===n&&Math.abs(Zn(n.team)-n.x)<(_m(n,ci(n))?Fo:11)},nugget:{u(n){n.fx.flutter=4,n.vy=8,n.gnd=!1},ai:n=>um(n)||!oe.b.own&&oe.b.y>2.8&&Math.abs(oe.b.x-n.x)<3},slick:{u(n){n.fx.slide=.6,n.hit=new Set},ai:n=>_i(n,4.5,1)&&Qu(n)},bonk:{u(n){n.fx.ram=.5,n.hit=new Set},ai:n=>_i(n,4,1)&&Qu(n)},ribbit:{u(n){let e=oe.b,t=e.own;n.face=Un(e.x-n.x);let i=t!==n&&Math.abs(e.x-n.x)<15&&!(t&&t.team===n.team)&&!(t&&t.dunk&&t.dunk.mega)&&!Uo(e);n.fx.tongue=.36,n.tx=i?e.x:n.x+n.face*5,n.ty=i?e.y:n.y+2.2,i&&(t&&(t.ch=0,t.dunk=null),Mr(n),ht("call","Snatched"))},ai:n=>_i(n,13,5)||!oe.b.own&&!oe.b.shot&&Math.abs(oe.b.x-n.x)<13},boulder:{u(n){n.vy=8.5,n.gnd=!1,n.fx.quake=3},ai:n=>_i(n,5.5,.5)},inky:{u(n){ju(n,"ink",n.x+(oe.b.own===n?0:n.face*1.5),5)},ai:n=>_i(n,4,3)},prickle:{u(n){n.fx.spikes=4},ai:n=>um(n)||_i(n,2,1)},gizmo:{u(n){n.fx.magnet=3;let e=oe.b.own;e&&e.team!==n.team&&Math.abs(e.x-n.x)<4.5&&!(e.dunk&&e.dunk.mega)&&(sh((n.x-e.x)*2,5,e),ht("call","Yoink"))},ai:n=>_i(n,4,3)||!oe.b.own&&!oe.b.shot},brrutus:{u(n){let e=oe.b.own&&oe.b.own.team!==n.team?oe.b.own:fs(n,ci(n));Math.abs(e.x-n.x)>18||(yr(e,2.3),e.fx.ice=e.stun,ht("frost",e.x,e.y,e.z),ht("call","Frozen"))},ai:n=>_i(n,10,9)||oe.b.own===n},boo:{u(n){let e=oe.b,t=e.own;if(ht("puff",n.x,n.y,n.z),t===n){let i=Zn(n.team),s=hi(n.team);n.x=s>0?Math.min(n.x+10,i-2):Math.max(n.x-10,i+2)}else t&&t.team===n.team?n.x=Zn(n.team)-hi(n.team)*3:(n.x=li(e.x+(t?t.face*.9:0),-ds,ds),n.y=t?t.y:li(e.y-1.6,0,2),n.gnd=!1,n.vy=0,!(t&&t.dunk&&t.dunk.mega)&&!Uo(e)&&(t&&(t.ch=0,t.dunk=null),Mr(n),ht("call","Boo")));ht("puff",n.x,n.y,n.z)},ai:n=>_i(n,30,2)||oe.b.own===n&&Math.abs(Zn(n.team)-n.x)>5},tank:{u(n){ju(n,"wall",li(n.x+n.face*1.5,1-Fn,Fn-1),5)},ai:n=>_i(n,4,2)&&Qu(n)},ember:{u(n){n.fx.fire=7},ai:n=>oe.b.own===n},orbit:{u(n){let e=oe.b.own&&oe.b.own.team!==n.team?oe.b.own:fs(n,ci(n));ju(n,"hole",li(e.x+(n.x>e.x?1.6:-1.6),-Fn,Fn),2.8)},ai:n=>_i(n,30,9)},regal:{u(n){oe.b.own===n?xm(n,!0):(tf(n,5.5).forEach(e=>yr(e,1.4,Un(e.x-n.x)*9,4)),ht("ring",n.x,n.z),ht("call","Roar"))},ai:n=>oe.b.own===n||_i(n,4,2)}};function H1(n){n.cd>0||n.stun||n.dunk||oe.ph!=="play"||n.fx.leaf>0||nf[n.m.id].needsBall&&oe.b.own!==n||(n.cd=n.m.cd,nf[n.m.id].u(n),ht("power",n.x,n.z))}function vm(n,e,t,i,s){if(oe.ph==="play"){oe.score[n]+=e,t&&t.team===n&&(t.pts+=e),oe.ph="dead",oe.pt=1.8,oe.win=n;for(let r of oe.pl)r.fx.leaf=0;ht("score",n,i||""),ht("call",i==="mega"?"Royal slam":i==="dunk"?"Slam dunk":i==="fire"?"Fireball, +"+e:i==="hook"?"Snow hook, "+e+" points":s?e>2?"Swish, 3 points":"Swish":e>2?"3 points":"Bucket"),oe.ot&&(oe.over=!0)}}function G1(n,e){let t=oe.b,i={mx:0},s=Zn(n.team),r=hi(n.team),a=t.own,o=oe.teams[n.team],l=n.team&&oe.o.foe!=="friend"||oe.o.auto?oe.D:da.pro,c=fs(n,ci(n)),h=Math.abs(c.x-n.x),u=n.ai;if(n.stun||n.dunk)return i;let f=(M,v=.25)=>{let T=M-n.x;Math.abs(T)>v&&(i.mx=Un(T))},d=M=>On()<M*e;if(n.cd<=0&&d(l.pw*1.6)&&nf[n.m.id].ai(n)&&(i.power=1),a===n){let M=Math.abs(s-n.x);if(u.held=(u.held||0)+e,n.ch)return n.chT>=u.hold&&(i.release=1),i;if(!u.plan){let T=Pi(n,2);u.plan=s-r*(On()<(T>7?.35:.6)?1.7:L1([3.6,5.8,9.1,9.8])),u.held=0}let v=!(h<1.8&&Un(c.x-n.x)===r);return Math.abs(u.plan-n.x)<.5||M<10.5&&u.held>4.5||v&&M<9.4&&d(.5)||n.fx.fire>0&&M<12?(i.act=1,u.hold=li(.78+dm()*l.spread*1.6,.2,1.2)*.72,h<2&&n.gnd&&On()<.6&&(i.jump=1)):(f(u.plan),v||(d(1.7)&&(i.jump=1),o.length>1&&d(1.4)&&(i.pass=1))),i}if(!a){let M=(t.vy+Math.sqrt(Math.max(0,t.vy*t.vy+2*yi*Math.max(0,t.y-.8))))/yi,v=li(t.x+t.vx*Math.min(M,1.2),-ds,ds);return t.shot&&t.shot.live&&(v=Zn(t.shot.team)-hi(t.shot.team)*1.4),fs({x:v},o.filter(w=>!w.stun))===n||t.to===n?(f(v,.2),n.gnd&&t.y>2.7&&t.y<4.5&&Math.abs(t.x-n.x)<1&&t.vy<2&&d(7*l.react+2)&&(i.jump=1)):f(v-r*(2.5+n.i*1.5)*(n.i%2?1:-1),.8),i}if(a.team===n.team){let M=o.filter(v=>v!==a).indexOf(n);return f(li(a.x+r*(M?-4.5:5.5)+Math.sin(oe.time*.9+n.i*2)*1.6,-Fn,Fn),.7),i}let p=ci(n),y=o.filter(M=>!M.stun),m=o.length===1||fs(a,y)===n?a:p.filter(M=>M!==a)[o.filter(M=>M!==fs(a,o)).indexOf(n)%Math.max(1,p.length-1)]||a,g=-s;f(m.x+Un(g-m.x)*(m===a?1.1:1.8),.22);let _=Math.abs(a.x-n.x);return m===a&&((a.ch||a.dunk)&&_<2.4&&n.gnd&&d(a.dunk?8*l.react:4.2*l.react)&&(i.jump=1),_<1.5&&!a.ch&&d(l.steal*1.7)&&(i.act=1),a.y>.8&&_<2&&n.gnd&&d(3*l.react)&&(i.jump=1)),i}var ym=(n,e,t)=>{t&&!n[e]&&(n["e"+e]=1),n[e]=t};function V1(n,e){let t={mx:(n.r?1:0)-(n.l?1:0)};for(let i of["jump","act","pass","power"])n["e"+i]&&(t[i]=1,n["e"+i]=0);return e.ch&&!n.act&&(t.release=1,n.hold!=null&&(Math.abs(n.hold-e.chT)<.3&&(e.chT=n.hold),n.hold=null)),t}var fm=n=>n.hum||(oe.ctl[n.team]===n.i?oe.inp[n.team]:null);function Mm(n,e=Oo){oe=n;let t=oe.b;if(oe.ph==="over")return;if(oe.ph==="ready"){if(oe.pt-=e,oe.pt<=0){oe.ph="play",oe.tipping&&(t.vy=10,t.vx=(On()-.5)*1.2,ht("whistle"));for(let s of oe.pl){let r=fm(s);r&&(r.ejump=r.eact=r.epass=r.epower=0)}}}else if(oe.ph==="play"){if(oe.time-=e,oe.time<=0&&(oe.time=0,!oe.ot&&!(t.shot&&t.shot.live)&&!(t.own&&t.own.dunk)))if(ht("buzz"),oe.score[0]===oe.score[1])oe.ot=!0,ht("call","Overtime, next basket wins"),af();else{oe.ph="over";return}}else if(oe.ph==="dead"&&(oe.pt-=e,oe.pt<=0)){if(oe.over||oe.time<=0&&oe.score[0]!==oe.score[1]&&!oe.ot){ht("buzz"),oe.ph="over";return}oe.time<=0&&!oe.ot&&(oe.ot=!0,ht("call","Overtime, next basket wins")),N1(1-oe.win)}let i=oe.ph==="play";for(let s of oe.pl){for(let l in s.fx)s.fx[l]=Math.max(0,s.fx[l]-e);for(let l of["stun","stl","safe","sw"])s[l]=Math.max(0,s[l]-e);if(i&&!(s.fx.leaf>0)&&(s.cd=Math.max(0,s.cd-e)),s.fx.leaf>0){let l=t.own;l&&l.team===s.team?s.had=!0:l&&s.had&&(s.fx.leaf=0)}let r=fm(s),a=i?r?V1(r,s):G1(s,e):{mx:0};s.ink=!1;let o=(4.7+Pi(s,0)*.33)*(r?1:s.team&&oe.o.foe!=="friend"?oe.D.spd:.94);t.own===s&&(o*=.93),s.ch&&(o*=.3),s.fx.flutter>0&&(o*=1.2),s.fx.leaf>0&&(o*=1.65);for(let l of oe.ent)l.k==="ink"&&l.team!==s.team&&Math.abs(s.x-l.x)<2.5&&s.y<2&&(s.ink=!0,o*=.3);if(s.stun)s.vx*=Math.exp(-3.5*e);else if(!s.dunk){a.power&&H1(s),a.jump&&B1(s),a.act&&F1(s),a.pass&&O1(s),a.release&&s.ch&&t.own===s&&U1(s),s.ch&&(s.chT+=e),a.mx&&!s.ch&&(s.face=a.mx),s.ch&&(s.face=hi(s.team));let l=(s.gnd?42:20)*(s.fx.leaf>0?1.5:1);s.vx+=li(a.mx*o-s.vx,-l*e,l*e)}if(s.fx.slide>0&&(s.vx=s.face*13),s.fx.ram>0&&(s.vx=s.face*12),s.fx.slide>0||s.fx.ram>0){for(let l of ci(s))if(!s.hit.has(l)&&Math.abs(l.x-s.x)<1.2&&Math.abs(l.y-s.y)<1.3){s.hit.add(l);let c=t.own===l,h=s.fx.ram>0;yr(l,h?1.5:1.2,s.face*(h?10:3),h?4:2.5),ht("hit",l.x,l.y,l.z),ht("call",h?"Bonk":"Wipeout"),c&&!h&&Mr(s)}}if(s.fx.slide>0&&!t.own&&!t.shot&&Math.abs(t.x-s.x)<1.2&&t.y<1.6&&Mr(s),s.fx.spikes>0)for(let l of ci(s))!l.stun&&Math.abs(l.x-s.x)<1.2&&Math.abs(l.y-s.y)<1.5&&(yr(l,1,Un(l.x-s.x)*7,3),ht("hit",l.x,l.y,l.z));if(s.dunk){let l=s.dunk;l.t+=e;let c=li(l.t/l.d,0,1);if(s.x=ih(l.x0,l.tx,c),s.y=ih(l.y0,Nt-2.75,c)+Math.sin(c*ef)*(l.mega?1.7:.55),s.vx=s.vy=0,!l.mega)for(let h of ci(s))s.dunk&&!h.gnd&&!h.stun&&!l.tried.has(h)&&c<.9&&Math.abs(h.x-s.x)<1.2&&Math.abs(h.y-s.y)<1.5&&(l.tried.add(h),On()<li(.5+(Pi(h,3)-Pi(s,3))*.04,.2,.8)&&(sh(-s.face*6,4),h.blk++,h.sw=.4,ht("call","Rejected"),ht("block"),s.stun=.4));s.dunk&&c>=1&&(t.own=null,t.x=Zn(s.team),t.y=Nt-.25,t.vx=0,t.vy=-8,t.no=s,t.noT=.6,t.shot=null,s.dunk=null,s.vx=-s.face*1.5,s.sw=.5,oe.ph==="play"&&vm(s.team,l.pts,s,l.mega?"mega":"dunk"),l.mega&&tf(s,5).forEach(h=>yr(h,1.2,-s.face*6,3)))}else{let l=yi;s.fx.flutter>0&&s.vy<0&&(l*=.3),s.vy-=l*e,s.y+=s.vy*e,s.x+=s.vx*e,s.y<=0&&(!s.gnd&&s.fx.quake>0&&(s.fx.quake=0,tf(s,7).filter(c=>c.y<.5).forEach(c=>yr(c,1.6,0,2.5)),ht("quake",s.x,s.z),ht("call","Quake")),s.y=0,s.vy=0,s.gnd=!0)}s.x=li(s.x,-ds,ds);for(let l of oe.ent)l.k==="wall"&&l.team!==s.team&&!s.dunk&&Math.abs(s.x-l.x)<.9&&s.y<3&&(s.x=l.x+Un(s.x-l.x)*.9,s.vx=0)}for(let s of oe.teams[0])for(let r of oe.teams[1]){let a=r.x-s.x;if(Math.abs(a)<.8&&Math.abs(r.y-s.y)<1.5&&!s.dunk&&!r.dunk&&!s.stun&&!r.stun){let o=(.8-Math.abs(a))*Un(a||1)*.35,l=Pi(r,3)/(Pi(s,3)+Pi(r,3));s.x-=o*l*2,r.x+=o*(1-l)*2}}for(let s of oe.teams)for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[a].x-s[r].x;if(Math.abs(o)<.9){let l=(.9-Math.abs(o))*Un(o||1)*.06;s[r].x-=l,s[a].x+=l}}for(let s of oe.ent)if(s.l-=e,s.t+=e,s.k==="hole"){let r=!1;for(let a of ci(s.p))!(a.dunk&&a.dunk.mega)&&Math.abs(a.x-s.x)<8&&(a.x+=Un(s.x-a.x)*Math.min(6*e,Math.abs(s.x-a.x)),t.own===a&&Math.abs(a.x-s.x)<1&&(sh(0,0,a),a.stun=.8,r=!0));if(!t.own&&!t.shot&&!t.to&&Math.abs(t.x-s.x)<5&&(r=!0),r&&!t.own){let a=s.p,o=a.x-t.x,l=.25+Math.abs(o)/19;t.vx=o/l,t.vy=(a.y+1.6-t.y)/l+yi*l/2,t.to=a,t.last=a.team}}oe.ent=oe.ent.filter(s=>s.l>0),W1(e,i)}function rh(n){let e=Math.abs(n.vx)>.6;if(n.ch)return[n.face*.2,2.82];if(n.dunk)return[n.face*.42,3.05];if(n.gnd&&!n.stun){let t=Math.abs(Math.cos(n.dr*(e?1:.9)));return[n.face*(e?.62:.48),Wi+.02+t*1.18]}return[n.face*.42,1.75]}function W1(n,e){let t=oe.b;if(t.noT-=n,t.noT<=0&&(t.no=null),t.own){let a=t.own;t.vx=a.vx,t.vy=0,t.idle=0;let o=a.dr||0;a.dr=o+n*(Math.abs(a.vx)>.6?6.4:5.4);let[l,c]=rh(a);a.gnd&&!a.ch&&Math.floor(o/ef+.5)!==Math.floor(a.dr/ef+.5)&&ht("bounce",3),t.x=ih(t.x,a.x+l,1-Math.exp(-32*n)),t.y=ih(t.y,a.y+c,1-Math.exp(-34*n));return}if(oe.ph==="ready")return;if(t.idle+=n,t.idle>7&&e)return af();let i=t.x,s=t.y;t.vy-=yi*n,t.x+=t.vx*n,t.y+=t.vy*n,t.shot&&(t.shot.t+=n);let r=oe.pl.find(a=>a.fx.magnet>0&&!a.stun);if(r&&!Uo(t)&&!(t.shot&&t.shot.team===r.team)&&t.to?.team!==r.team){let a=r.x-t.x,o=r.y+1.5-t.y,l=Math.hypot(a,o)||1;t.vx+=a/l*70*n,t.vy+=(o/l*42+10)*n,t.vx*=.985,t.shot&&(t.shot.t=9)}t.y<Wi&&(t.y=Wi,t.vy<-1.5&&ht("bounce",+(-t.vy).toFixed(1)),t.vy=Math.abs(t.vy)*.72,t.vy<.8&&(t.vy=0),t.vx*=.88,t.shot=t.to=null,t.fire=t.snow=!1),Math.abs(t.x)>hm-Wi&&(t.x=Un(t.x)*(hm-Wi),t.vx*=-.6);for(let a of oe.ent)a.k==="wall"&&t.last!==a.team&&!Uo(t)&&Math.abs(t.x-a.x)<.7&&t.y<4.3&&(t.x=a.x+Un(i-a.x)*.72,t.vx=-t.vx*.6,t.shot&&(t.shot=null,ht("call","Denied"),ht("block")));for(let a of[-1,1]){let o=a*Fn,l=a*sf,c=t.shot&&(t.shot.fire||t.shot.hook==="in");if(t.y>Nt-.2&&t.y<Nt+1.35&&Math.abs(t.x-l)<Wi+.06&&!c){let h=Un(i-l);t.x=l+h*(Wi+.07),t.vx=h*Math.abs(t.vx)*.55,t.shot&&(t.shot.live=!1),ht("rim",0)}if(!c)for(let h of[-vi,vi]){let u=t.x-(o+h),f=t.y-Nt,d=Math.hypot(u,f),p=Wi+.03;if(d<p&&d>0){let y=u/d,m=f/d,g=t.vx*y+t.vy*m;t.x=o+h+y*(p+.005),t.y=Nt+m*(p+.005),g<0&&(t.vx-=1.55*g*y,t.vy-=1.55*g*m,t.vx+=(On()-.5)*.5,g<-1.5&&ht("rim",1)),t.shot&&(t.shot.live=!1)}}if(e&&s>=Nt&&t.y<Nt&&t.vy<0&&Math.abs(t.x-o)<vi-.02&&t.shot?.hook==="out")t.y=Nt+.03,t.vy=2.6,t.vx=-a*(1.6+On()*1.5),t.shot.live=!1,ht("rim",1);else if(e&&s>=Nt&&t.y<Nt&&t.vy<0&&Math.abs(t.x-o)<vi-.02){let h=a>0?0:1,u=t.shot;t.vx*=.12,t.vy=-4,t.shot=null,t.no=null,vm(h,u&&u.team===h?u.pts:2,u&&u.by,u&&u.fire?"fire":u&&u.hook?"hook":"",u&&u.perfect&&u.live);return}}if(t.shot&&t.shot.live&&t.shot.t>2.6&&(t.shot.live=!1),!!e)for(let a of oe.pl){if(a===t.no||a.stun||a.dunk)continue;let o=t.x-a.x,l=t.y-(a.y+1.5);if(t.shot&&t.shot.live){if(a.team===t.shot.team||a.gnd||Uo(t))continue;if((t.vy>0||t.y<3.1)&&Math.abs(o)<.85&&Math.abs(l)<1.75){t.vx=-hi(t.shot.team)*(5+On()*3),t.vy=2+On()*2,t.shot=null,t.no=a,t.noT=.15,t.last=a.team,a.blk++,a.sw=.4,ht("call","Blocked"),ht("block");return}continue}let c=t.to?t.to===a?1.15:a.team===t.to.team?0:.7:.95;if(Math.hypot(o,l*.62)<c){t.to&&a.team!==t.to.team&&(ht("call","Intercepted"),a.ste++),Mr(a),ht("catch");return}}}function bm(n){return[...n.pl].sort((e,t)=>t.pts*2+t.blk+t.ste-e.pts*2-e.blk-e.ste)[0]}function Sm(n,e){n.time=e.t,n.ph=e.ph,n.ot=!!e.ot,n.score=e.sc,n.win=e.w,n.ev.push(...e.ev),e.p.forEach((i,s)=>{let r=n.pl[s];[r.x,r.y,r.vx,r.vy,r.face,r.gnd,r.stun,r.stun0,r.ch,r.chT,r.cd]=i,r.dunk=i[11]?{mega:i[11]>1}:null,r.sw=i[12],r.dr=i[13],I1.forEach((a,o)=>r.fx[a]=i[14][o]),r.tx=i[15],r.ty=i[16],r.ink=i[17],r.pts=i[18],r.blk=i[19],r.ste=i[20]});let t=n.b;[t.x,t.y,t.vx,t.vy]=e.b,t.own=n.pl[e.b[4]]||null,t.fire=e.b[5]===1,t.snow=e.b[5]===2,t.to=n.pl[e.b[6]]||null,n.ent=e.e.map(i=>({id:i[0],k:i[1],x:i[2],l:i[3],t:i[4],team:i[5]}))}var X1=(n,e,t)=>new et().setFromMatrix4(new ct().makeRotationFromEuler(new mi(n,e,t)).transpose()).elements,q1=n=>{let e=new We(n);return[e.r,e.g,e.b]},ie=(n,e,t,i,s,r,a,o={})=>({t:0,x:n,y:e,z:t,rx:i,ry:s,rz:r,c:a,...o}),it=(n,e,t,i,s,r={})=>({t:1,a:n,b:e,ra:t,rb:i,c:s,...r}),En=(n,e,t,i,s,r,a,o,l={})=>({t:2,x:n,y:e,z:t,rx:i,ry:s,rz:r,r:a,c:o,...l});function Y1(n){if(n.rot&&(n.m=X1(...n.rot)),n.c&&(n.col=q1(n.c)),n.t===1){let e=n.d=[n.b[0]-n.a[0],n.b[1]-n.a[1],n.b[2]-n.a[2]];n.dd=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}return n}function Bo(n,e,t,i){if(n.t===1){e-=n.a[0],t-=n.a[1],i-=n.a[2];let l=n.d,c=(e*l[0]+t*l[1]+i*l[2])/n.dd;return c=c<0?0:c>1?1:c,e-=l[0]*c,t-=l[1]*c,i-=l[2]*c,Math.sqrt(e*e+t*t+i*i)-n.ra-(n.rb-n.ra)*c}if(e-=n.x,t-=n.y,i-=n.z,n.m){let l=n.m,c=l[0]*e+l[3]*t+l[6]*i,h=l[1]*e+l[4]*t+l[7]*i;i=l[2]*e+l[5]*t+l[8]*i,e=c,t=h}if(n.t===0){let l=e/n.rx,c=t/n.ry,h=i/n.rz,u=Math.sqrt(l*l+c*c+h*h),f=l/n.rx,d=c/n.ry,p=h/n.rz,y=Math.sqrt(f*f+d*d+p*p);return y<1e-6?-Math.min(n.rx,n.ry,n.rz):u*(u-1)/y}let s=n.r,r=Math.abs(e)-n.rx+s,a=Math.abs(t)-n.ry+s,o=Math.abs(i)-n.rz+s;return Math.hypot(Math.max(r,0),Math.max(a,0),Math.max(o,0))+Math.min(Math.max(r,a,o),0)-s}function Kt(n,e){let t=n.map(Y1),i=t.filter(k=>!k.cut&&!k.paint),s=t.filter(k=>k.cut),r=t.filter(k=>k.paint),a=e.sym,o=e.warp,l=(k,U,B)=>{let J=a?Math.abs(k):k,se=9;for(let Ie of i){let H=Bo(Ie,J,U,B),ue=Ie.k??.05;if(se>8)se=H;else{let be=Math.max(ue-Math.abs(se-H),0)/ue;se=Math.min(se,H)-be*be*ue*.25}}for(let Ie of s){let H=-Bo(Ie,J,U,B),ue=Ie.k??.02,be=Math.max(ue-Math.abs(se-H),0)/ue;se=Math.max(se,H)+be*be*ue*.25}return e.clip&&(se=Math.max(se,e.clip(J,U,B))),o?se+o(k,U,B):se},c=e.step,[h,u,f]=e.min,d=Math.ceil((e.max[0]-h)/c)+1,p=Math.ceil((e.max[1]-u)/c)+1,y=Math.ceil((e.max[2]-f)/c)+1,m=new Float32Array(d*p*y).fill(1),g=4,_=c*g*1.35;for(let k=0;k<y;k+=g)for(let U=0;U<p;U+=g)for(let B=0;B<d;B+=g){let J=l(h+(B+1.5)*c,u+(U+1.5)*c,f+(k+1.5)*c),se=Math.abs(J)>_;for(let Ie=k;Ie<Math.min(y,k+g);Ie++)for(let H=U;H<Math.min(p,U+g);H++)for(let ue=B;ue<Math.min(d,B+g);ue++)m[ue+d*(H+p*Ie)]=se?J:l(h+ue*c,u+H*c,f+Ie*c)}let M=new Int32Array(d*p*y).fill(-1),v=[],T=[],w=(k,U,B)=>k+d*(U+p*B),x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let k=0;k<y-1;k++)for(let U=0;U<p-1;U++)for(let B=0;B<d-1;B++){let J=[],se=0;for(let Ee=0;Ee<8;Ee++){let A=m[w(B+(Ee&1),U+(Ee>>1&1),k+(Ee>>2))];J.push(A),A<0&&(se|=1<<Ee)}if(!se||se===255)continue;let Ie=0,H=0,ue=0,be=0;for(let[Ee,A]of x)if((se>>Ee&1)!==(se>>A&1)){let G=J[Ee]/(J[Ee]-J[A]);Ie+=(Ee&1)+((A&1)-(Ee&1))*G,H+=(Ee>>1&1)+((A>>1&1)-(Ee>>1&1))*G,ue+=(Ee>>2)+((A>>2)-(Ee>>2))*G,be++}M[w(B,U,k)]=v.length/3,v.push(h+(B+Ie/be)*c,u+(U+H/be)*c,f+(k+ue/be)*c)}let S=(k,U,B,J,se)=>{k<0||U<0||B<0||J<0||(se?T.push(k,B,U,k,J,B):T.push(k,U,B,k,B,J))};for(let k=1;k<y-1;k++)for(let U=1;U<p-1;U++)for(let B=1;B<d-1;B++){let J=m[w(B,U,k)]<0;J!==m[w(B+1,U,k)]<0&&S(M[w(B,U-1,k-1)],M[w(B,U,k-1)],M[w(B,U,k)],M[w(B,U-1,k)],!J),J!==m[w(B,U+1,k)]<0&&S(M[w(B-1,U,k-1)],M[w(B-1,U,k)],M[w(B,U,k)],M[w(B,U,k-1)],!J),J!==m[w(B,U,k+1)]<0&&S(M[w(B-1,U-1,k)],M[w(B,U-1,k)],M[w(B,U,k)],M[w(B-1,U,k)],!J)}let I=v.length/3,C=new Float32Array(I*3),N=new Float32Array(I*3),z=new Float32Array(I),$=c*.35,L=e.uv?new Float32Array(I*2):null,Y=e.bones?new Uint16Array(I*4):null,Q=e.bones?new Float32Array(I*4):null;for(let k=0;k<I;k++){let U=v[k*3],B=v[k*3+1],J=v[k*3+2],se,Ie,H,ue;for(let ae=0;ae<2;ae++)if(se=l(U+$,B,J)-l(U-$,B,J),Ie=l(U,B+$,J)-l(U,B-$,J),H=l(U,B,J+$)-l(U,B,J-$),ue=Math.hypot(se,Ie,H)||1,se/=ue,Ie/=ue,H/=ue,!ae){let W=Math.max(-c*.5,Math.min(c*.5,l(U,B,J)));U-=se*W,B-=Ie*W,J-=H*W}if(v[k*3]=U,v[k*3+1]=B,v[k*3+2]=J,C[k*3]=se,C[k*3+1]=Ie,C[k*3+2]=H,L){let ae=e.uv(U,B,J,se,Ie,H);L[k*2]=ae[0],L[k*2+1]=ae[1]}let be=a?Math.abs(U):U,Ee=0,A=0,G=0,pe=0,te=0,K=Y?new Float32Array(e.bones):null;for(let ae of i){let W=Math.max(0,Bo(ae,be,B,J)),ee=Math.exp(-W*(ae.sharp||90))+1e-9;Ee+=ee,ae.col&&(A+=ae.col[0]*ee,G+=ae.col[1]*ee,pe+=ae.col[2]*ee),te+=(ae.fur??1)*ee,K&&ae.bone!=null&&(K[ae.bone]+=Math.exp(-W*26))}A/=Ee,G/=Ee,pe/=Ee,te/=Ee;for(let ae of r){let W=Bo(ae,be,B,J),ee=ae.col?Math.max(0,Math.min(1,.5-W/(ae.soft||.02))):0;A+=(ae.col[0]-A)*ee,G+=(ae.col[1]-G)*ee,pe+=(ae.col[2]-pe)*ee,ae.fur!=null&&(te+=(ae.fur-te)*ee)}for(let ae of s)if(ae.col){let W=Math.max(0,Math.min(1,.5-(Bo(ae,be,B,J)-.004)/.012));A+=(ae.col[0]-A)*W,G+=(ae.col[1]-G)*W,pe+=(ae.col[2]-pe)*W,te*=1-W}if(N[k*3]=A,N[k*3+1]=G,N[k*3+2]=pe,z[k]=te,K){let ae=[...K].map((ee,me)=>[ee,me]).sort((ee,me)=>me[0]-ee[0]).slice(0,4),W=ae.reduce((ee,me)=>ee+me[0],0)||1;ae.forEach(([ee,me],ye)=>{Y[k*4+ye]=me,Q[k*4+ye]=ee/W})}}let V=new Dt;return V.setAttribute("position",new Wt(new Float32Array(v),3)),V.setAttribute("normal",new Wt(C,3)),V.setAttribute("color",new Wt(N,3)),V.setAttribute("aFur",new Wt(z,1)),L&&V.setAttribute("uv",new Wt(L,2)),Y&&(V.setAttribute("skinIndex",new Wt(Y,4)),V.setAttribute("skinWeight",new Wt(Q,4))),V.setIndex(T),V}function qs(n,e){let t=n.userData.sh||(n.userData.sh={});if(t[e])return t[e];let i=t[e]=new Mo;i.index=n.index;for(let r in n.attributes)i.setAttribute(r,n.attributes[r]);let s=new Float32Array(e);for(let r=0;r<e;r++)s[r]=(r+1)/e;return i.setAttribute("aShell",new Ls(s,1)),i.instanceCount=e,i.boundingSphere=new ti(new P(0,1.4,0),3),i}var Sr={uDen:{value:70}},wm=`vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}
`,Em=`varying vec3 vRest;varying vec3 vRN;varying float vSh;varying float vFu;
`,lf={};function ui(n="#ffffff",e=.05,t=!0){let i=n+e+t;if(lf[i])return lf[i];let s=lf[i]=new on({color:n,vertexColors:!0,roughness:.92,envMapIntensity:.75});return s.onBeforeCompile=r=>{r.uniforms.uDen=Sr.uDen,r.uniforms.uLen={value:e},r.vertexShader=Em+(t?"attribute float aShell;":"")+`attribute float aFur;uniform float uLen;
`+r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;vRest=position;vRN=normal;vFu=aFur;vSh=${t?"aShell":"0."};float L=aFur*uLen;transformed+=normal*L*vSh+vec3(0.,-.75,-.12)*L*vSh*vSh;`),r.fragmentShader=Em+`uniform float uDen;
`+wm+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 q=vRest*uDen/(.55+.45*clamp(vFu,0.,2.));vec3 c=floor(q);vec3 rr=h3(c);vec3 f=q-c-.5-(rr-.5)*.4;vec3 n=normalize(vRN);f-=n*dot(f,n);float clump=vn(vRest*uDen*.22);
      float h=.35+.5*rr.x+.3*clump;${t?"if(vFu<.04||length(f)>.62*(1.-vSh/h))discard;":""}
      diffuseColor.rgb*=mix(1.,${t?"mix(.42,1.12,pow(vSh,.75))":".5"},clamp(vFu*3.,0.,1.))*(.82+.22*rr.y+.22*clump);}`).replace("#include <opaque_fragment>",`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vSh*.35;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fur"+t+"|"+e,s}function Ht(n,{scale:e=60,bump:t=.3,tone:i=.12,weave:s=0,fold:r=0,plaid:a="",key:o=""}){return n.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vRest;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),l.fragmentShader=`varying vec3 vRest;
`+wm+`float gr(vec3 p){${s?`return (sin(p.x*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)})+sin(p.z*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)}))*.35+vn(p*${e.toFixed(1)})*.4;`:`return vn(p*${e.toFixed(1)})*.6+vn(p*${(e*2.7).toFixed(1)})*.4;`}}
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float g0=gr(vRest);diffuseColor.rgb*=1.+(g0-.5)*${i.toFixed(3)}+(vn(vRest*4.)-.5)*${(i*.8).toFixed(3)};${a}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(g0),hy=dFdy(g0);${r?`float hf=vn(vRest*vec3(15.,5.,15.)+vn(vRest*6.)*2.)*.7+vn(vRest*vec3(9.,22.,9.)+3.)*.3;vec3 gf=sign(dot(dx,cross(dy,normal)))*(dFdx(hf)*cross(dy,normal)+dFdy(hf)*cross(normal,dx));normal=normalize(abs(dot(dx,cross(dy,normal)))*normal+gf*${r.toFixed(4)});`:""}vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gd=sign(det)*(hx*r1+hy*r2);float px=length(fwidth(vRest))*${(s?s*.5:e).toFixed(1)};normal=normalize(abs(det)*normal+gd*${(t*.004).toFixed(5)}*clamp(1.3-px,0.,1.));}`)},n.customProgramCacheKey=()=>"gr"+e+"|"+t+"|"+i+"|"+s+"|"+r+o,n}var Ve=(n,e=.6,t={})=>new on({color:n,roughness:e,...t}),Jn=(n,e=.3,t={})=>new un({color:n,roughness:e,...t});function Bn(n,e,t,i={}){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Ka(s);return i.data||(r.colorSpace=zn),r.anisotropy=8,i.rep&&(r.wrapS=r.wrapT=os,r.repeat.set(...i.rep)),r}function ah(n,e,t,i=2,s){return Bn(n,e,r=>{let a=r.createImageData(n,e),o=a.data;for(let l=0;l<e;l++)for(let c=0;c<n;c++){let h=t((c+1)%n,l)-t((c+n-1)%n,l),u=t(c,(l+1)%e)-t(c,(l+e-1)%e),f=1/Math.hypot(h*i,u*i,1),d=(l*n+c)*4;o[d]=(-h*i*f*.5+.5)*255,o[d+1]=(u*i*f*.5+.5)*255,o[d+2]=(f*.5+.5)*255,o[d+3]=255}r.putImageData(a,0,0)},{data:1,rep:s})}function pa(n,e=1){let t=new Float32Array(n*n),i=e*9301+49297;for(let s=0;s<n*n;s++)i=i*1103515245+12345&2147483647,t[s]=i/2147483647;return(s,r)=>{s=(s%n+n)%n,r=(r%n+n)%n;let a=s|0,o=r|0,l=s-a,c=r-o,h=l*l*(3-2*l),u=c*c*(3-2*c),f=(a+1)%n,d=(o+1)%n;return(t[a+o*n]*(1-h)+t[f+o*n]*h)*(1-u)+(t[a+d*n]*(1-h)+t[f+d*n]*h)*u}}var xa=Math.PI,$1=(n,e,t)=>n+(e-n)*t,Ys=(n,e,t)=>Math.max(e,Math.min(t,n)),Dm=.38,wr=Math.sin(Dm),Tr=Math.cos(Dm),Er=.37,Ho=.34,zo=.575,pf=.545,ms=1.265,Go=.325,Vo=1.985,gs=[Go+Er*wr,Vo-Er*Tr,0],$s=[gs[0]+Ho*wr,gs[1]-Ho*Tr,0],Tm=n=>[$s[0]+n*wr,$s[1]-n*Tr];var Am=[[0,1.34,0],[0,1.62,0],[0,2.2,.02],[Go,Vo,0],gs,[$s[0],$s[1],0],[-Go,Vo,0],[-gs[0],gs[1],0],[-$s[0],$s[1],0],[.135,ms,0],[.15,ms-zo,.01],[.155,ms-zo-pf,-.02],[-.135,ms,0],[-.15,ms-zo,.01],[-.155,ms-zo-pf,-.02]],cf=[-1,0,1,1,3,4,1,6,7,0,9,10,0,12,13],oh=n=>[...n(1,0),...n(-1,3)],ma=15,Wn=null,hf=(n,e)=>(t,i,s)=>(Math.sin(t*e+i*e*.6)*Math.sin(i*e*.8-s*e*.7)+Math.sin(i*e*1.7+t*e*1.1)*.5)*n;function Z1(){if(Wn)return Wn;Wn={};let n=.06,e="#ffffff";Wn.skin=Kt([...oh((u,f)=>[it([u*.135,ms,0],[u*.15,.72,.015],.125,.083,e,{bone:9+f,k:n}),ie(u*.145,1,.035,.1,.2,.085,e,{bone:9+f,k:.08}),ie(u*.15,.7,.036,.05,.07,.045,e,{bone:10+f,k:.05}),it([u*.15,.69,.005],[u*.155,.16,-.02],.074,.044,e,{bone:10+f,k:n}),ie(u*.162,.5,-.042,.062,.145,.058,e,{bone:10+f,k:.06}),ie(u*.13,.47,-.035,.05,.12,.05,e,{bone:10+f,k:.05})]),it([0,2,-.01],[0,2.35,.03],.092,.084,e,{bone:2})],{step:.021,min:[-.36,.08,-.26],max:[.36,2.46,.24],bones:ma});let t=u=>{let f=(_,M,v=0)=>{let[T,w]=Tm(_);return[u*(T+v*Tr),w+v*wr,M]},d=u>0?5:8,p=[it(f(-.06,0),f(.03,0),.04,.043,e,{bone:u>0?4:7,k:.04}),it(f(.05,-.026),f(.115,-.035),.034,.029,e,{bone:d,k:.03}),it(f(.05,.026),f(.12,.033),.034,.029,e,{bone:d,k:.03})];[[-.058,.085,.0158],[-.021,.108,.0172],[.017,.115,.018],[.055,.1,.0172]].forEach(([_,M,v])=>{let T=f(.135,_),w=f(.135+M*.55,_*1.12,-.012),x=f(.135+M,_*1.14,-.045);p.push(it(T,w,v*1.08,v,e,{bone:d,k:.014}),it(w,x,v,v*.84,e,{bone:d,k:.008}))});let y=f(.03,.04,-.01),m=f(.085,.092,-.025),g=f(.135,.112,-.042);return p.push(it(y,m,.027,.021,e,{bone:d,k:.03}),it(m,g,.02,.016,e,{bone:d,k:.01})),p},[i,s]=Tm(.1);Wn.hands=[1,-1].map(u=>Kt(t(u),{step:.0098,min:[u>0?i-.17:-i-.2,s-.22,-.12],max:[u>0?i+.2:-i+.17,s+.26,.15],bones:ma}));let r="#ffffff";Wn.suit=Kt([ie(0,1.82,0,.275,.27,.18,r,{bone:1,k:.1,fur:0,sharp:40}),ie(0,1.6,0,.235,.25,.17,r,{bone:1,k:.1,fur:0}),it([0,2.1,-.01],[.26,2,-.01],.1,.1,r,{bone:1,k:.08}),it([0,2.1,-.01],[-.26,2,-.01],.1,.1,r,{bone:1,k:.08}),...oh((u,f)=>[it([u*Go,Vo,0],[u*gs[0],gs[1],0],.125,.1,r,{bone:3+f,k:.07}),it([u*gs[0],gs[1],0],[u*($s[0]-.02*wr),$s[1]+.02*Tr,0],.1,.082,r,{bone:4+f,k:.07})])],{step:.026,min:[-.82,1.16,-.32],max:[.82,2.32,.32],bones:ma,warp:hf(.007,17)});let a=(u,f,d,p,y,m)=>[m>=0?Ys(.25+u*.62,.002,.498):Ys(.75-u*.62,.502,.998),(f-1.2)/.96],o="#ffffff";Wn.jersey=Kt([ie(0,1.86,.005,.325,.29,.232,o,{bone:1,k:.1}),ie(0,1.6,.01,.3,.3,.225,o,{bone:1,k:.1}),ie(0,1.36,0,.305,.2,.235,o,{bone:0,k:.12}),it([.12,2.08,-.01],[.235,2.03,-.01],.098,.09,o,{bone:1,k:.07}),it([-.12,2.08,-.01],[-.235,2.03,-.01],.098,.09,o,{bone:1,k:.07}),ie(.43,1.93,0,.155,.23,.3,null,{cut:1,k:.03}),ie(0,2.24,.07,.17,.235,.2,null,{cut:1,k:.02})],{sym:0,step:.021,min:[-.4,1.2,-.32],max:[.4,2.24,.34],bones:ma,uv:a,clip:(u,f)=>Math.max(1.285-f,-(Math.hypot((Math.abs(u)-.45)/.16,(f-1.93)/.235)-1)*.14),warp:hf(.0075,13)}),Wn.shorts=Kt([ie(0,1.3,0,.262,.17,.2,o,{bone:0,k:.1}),...oh((u,f)=>[it([u*.125,1.2,0],[u*.162,.84,.01],.162,.172,o,{bone:9+f,k:.04})])],{step:.023,min:[-.44,.72,-.32],max:[.44,1.56,.32],bones:ma,uv:(u,f,d)=>[u*1.1+.5,(f-.76)/.75],clip:(u,f)=>.845-f,warp:hf(.011,11)});let l="#eeece6",c="#2b2f35",h="#d8d5cd";return Wn.shoes=Kt(oh((u,f)=>[it([u*.153,.39,-.018],[u*.155,.14,-.02],.085,.064,l,{bone:10+f,k:.02,sharp:200}),it([u*.155,.2,-.03],[u*.157,.1,-.045],.076,.08,c,{bone:11+f,k:.02,sharp:200}),ie(u*.16,.105,.055,.078,.1,.15,c,{bone:11+f,k:.06,sharp:200}),ie(u*.163,.085,.175,.082,.07,.115,c,{bone:11+f,k:.06,sharp:200}),ie(u*.16,.16,.06,.034,.06,.1,h,{bone:11+f,k:.03,sharp:200}),ie(u*.155,.15,-.11,.05,.09,.05,h,{bone:11+f,k:.03,sharp:200}),ie(u*.225,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),ie(u*.095,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),{t:2,x:u*.162,y:.034,z:.055,rx:.076,ry:.03,rz:.2,r:.034,c:"#e9e6de",bone:11+f,k:.01,sharp:260}]),{step:.0165,min:[-.28,-.01,-.2],max:[.28,.5,.34],bones:ma}),Wn.furSuit=u=>Wn["fs"+u]=Wn["fs"+u]||qs(Wn.suit,u),Wn.mShoes=Ht(Ve("#ffffff",.62,{vertexColors:!0}),{scale:90,bump:.35,tone:.1,key:"sh"}),Wn}var uf={},J1=[{base:"#1c4aa8",trim:"#f4f2ec",num:"#ffffff",short:"#173f92"},{base:"#b3222c",trim:"#f4f2ec",num:"#ffffff",short:"#971a24"}];function K1(n,e,t){let i=n+e+t;if(uf[i])return uf[i];let s=J1[n],r=Bn(1024,1024,(l,c,h)=>{l.fillStyle=s.base,l.fillRect(0,0,c,h);let u=f=>h-(f-1.2)/.96*h;l.fillStyle=s.trim,l.fillRect(0,u(1.315),c,12),l.fillRect(0,u(1.35),c,7),[[.25,1],[.75,0]].forEach(([f,d])=>{let p=f*c;l.strokeStyle=s.trim,l.lineWidth=17,l.beginPath(),d?l.ellipse(p,u(2.24),.172*.62*c,.245/.96*h,0,0,xa):l.ellipse(p,u(2.24),.172*.62*c,.16/.96*h,0,0,xa),l.stroke(),l.textAlign="center",l.fillStyle=s.num,l.font=(d?"800 170":"800 250")+'px "Barlow Condensed","Arial Narrow",Arial,sans-serif',l.textBaseline="middle",l.save(),l.translate(p,u(d?1.62:1.63)),l.scale(1,1.08),l.fillText(e,0,0),l.restore(),l.font='700 64px "Barlow Condensed","Arial Narrow",Arial,sans-serif',l.fillText((d?"MASCOTBALL":t).toUpperCase(),p,u(d?1.82:1.9),250)})}),a=Ht(new un({map:r,roughness:.82,side:Qt}),{scale:40,bump:.5,tone:.07,weave:520,fold:.035,key:"j"}),o=Ht(new un({color:s.short,roughness:.7}),{scale:40,bump:.45,tone:.08,weave:520,fold:.045,key:"s"});return uf[i]={m:a,sh:o,t:r}}var Rm={},ff=n=>Rm[n]=Rm[n]||Ht(Ve(n,.85,{side:2}),{scale:40,bump:.5,tone:.1,weave:420,fold:.045,key:"pl"}),Cm={},Pm=n=>Cm[n]=Cm[n]||Ht(new un({color:n,roughness:.52,sheen:.25,sheenRoughness:.5,sheenColor:new We("#ff9a78")}),{scale:150,bump:.22,tone:.1,key:"k"}),Ii=new P,ga=new P,ko=new P,lh=new P,df=new Hn,j1=new Hn,Im=[new P(wr,-Tr,0),new P(-wr,-Tr,0)],Lm=new ct,_a=class{constructor(e){let t=Z1();this.o=e,e.seed=e.seed||0;let i=this.root=new wt;this.in=new wt,i.add(this.in);let s=this.b=Am.map((c,h)=>{let u=new Kr,f=cf[h]<0?[0,0,0]:Am[cf[h]];return u.position.set(c[0]-f[0],c[1]-f[1],c[2]-f[2]),u});cf.forEach((c,h)=>c>=0&&s[c].add(s[h])),this.in.add(s[0]),this.in.updateMatrixWorld(!0);let r=this.sk=new $a(s),a=(c,h,u=!0)=>{let f=new Ya(c,h);return f.castShadow=u,f.receiveShadow=!0,f.frustumCulled=!1,f.bind(r,new ct),this.in.add(f),f},o=e.plain?{m:ff(e.plain),sh:ff(e.short)}:K1(e.team||0,e.num||"7",e.name||"");this.parts=[a(t.skin,Pm(e.skin)),...t.hands.map(c=>a(c,Pm(e.skin))),a(t.jersey,o.m),a(t.shorts,o.sh),a(t.shoes,t.mShoes)],a(t.suit,e.sleeve||(e.plain?ff(e.plain):ui(e.fur,e.furLen||.045,!1))),!e.sleeve&&(e.furLen??.045)>0&&(this.fur=a(t.furSuit(e.shells||14),ui(e.fur,e.furLen||.045,!0),!1));let l=e.wide||1;this.in.scale.set(l*(e.tall||1),e.tall||1,l*(e.tall||1)),this.ph=Math.random()*6,this.hand=[new P(.5,1.25,.1),new P(-.5,1.25,.1)],this.v={lean:0,hip:ms,fall:0,tw:0,hx:0,hy:0,thL:0,thR:0,knL:.1,knR:.1,ftL:0,ftR:0,sp:0,hb:0,crouch:0}}arm(e,t,i){let s=e?6:3,r=this.b,a=e?-1:1;this.hand[e].lerp(t,i),Ii.copy(this.hand[e]).sub(ga.set(a*Go,Vo-1.62,0));let o=Ys(Ii.length(),.16,Er+Ho-.004);Ii.normalize();let l=Math.acos(Ys((Er*Er+o*o-Ho*Ho)/(2*Er*o),-1,1));ko.set(a*.75,-.75,-.75),ko.addScaledVector(Ii,-ko.dot(Ii)).normalize(),lh.copy(Ii).multiplyScalar(Math.cos(l)).addScaledVector(ko,Math.sin(l)),df.setFromUnitVectors(Im[e],lh),r[s].quaternion.copy(df),ga.copy(Ii).multiplyScalar(o).addScaledVector(lh,-Er).normalize().applyQuaternion(j1.copy(df).invert()),r[s+1].quaternion.setFromUnitVectors(Im[e],ga)}pose(e,t,i){let s=this.v,r=this.b,a=Ys(Math.abs(e.vx||0)/5.5,0,1.15),o=(e.vx||0)*(e.face||1)<0?-1:1;if(e.ice)return;this.ph+=Math.abs(e.vx||0)*t*1.62*o;let l=this.ph,c=Math.sin,h=Math.cos,u=1-Math.exp(-14*t),f=(H,ue,be=u)=>s[H]=$1(s[H],ue,be),d=.05+a*.2*o,p=.12+(e.guard?.34:0),y,m,g,_,M=0,v=0,T=c(i*1.9+this.o.seed)*.012,w=H=>[(c(H)*.82-.12)*a,(.22+1.35*Math.max(0,h(H-.25))**1.4)*a];if(e.air){let H=(e.vy||0)>0;y=-.15,g=H?.5:.35,m=H?-.95:-.35,_=H?1.35:.6,M=v=.5,d=.08,e.dunk&&(y=.25,g=.9,m=-1.1,_=1.5,d=.16),p=0}else{let[H,ue]=w(l),[be,Ee]=w(l+xa);y=-H,g=ue,m=-be,_=Ee,M=-c(l)*.25*a,v=c(l)*.25*a}e.ch&&!e.air&&(p=.3),e.slide&&(d=1.2,y=m=.15,g=.25,_=.4),e.ram&&(d=.95);let x=e.stun>0,S=x&&e.stun0>.85?Ys(Math.min((e.stun0-e.stun)*4.5,e.stun*2.6),0,1):0;f("fall",S,1-Math.exp(-20*t)),f("lean",x?.1+c(i*7)*.08:d+T),f("crouch",p);let I=s.crouch*.75,C=s.crouch*1.5;f("thL",y-I,1-Math.exp(-24*t)),f("thR",m-I,1-Math.exp(-24*t)),f("knL",g+C,1-Math.exp(-24*t)),f("knR",_+C,1-Math.exp(-24*t)),f("ftL",M,u),f("ftR",v,u);let N=.07+s.crouch*.28*(1-a*.7);r[9].rotation.set(s.thL,0,N*.9),r[12].rotation.set(s.thR,0,-N*.9),r[10].rotation.x=s.knL,r[13].rotation.x=s.knR;let z=-(s.thL+s.knL)*(e.air?.45:1-a*.35)+s.ftL,$=-(s.thR+s.knR)*(e.air?.45:1-a*.35)+s.ftR;r[11].rotation.set(z,0,-N*.8),r[14].rotation.set($,0,N*.8);let L=(H,ue)=>zo*h(H)*h(N*.9)+pf*h(H+ue),Y=Math.max(L(s.thL,s.knL),L(s.thR,s.knR))+.145+(e.air?0:Math.abs(c(l))*.05*a);f("hip",e.air?ms:Y,1-Math.exp(-30*t)),r[0].position.y=s.hip+.075,r[0].rotation.set(s.lean*.25,c(l)*.12*a,0),r[1].rotation.set(s.lean*.75+s.crouch*.45,-c(l)*.22*a+(e.ball?e.face>0?.18:-.18:0),0);let Q=-(s.lean+s.crouch*.45)*.82+(e.look||0);f("hb",Q+c(i*1.3+this.o.seed)*.02,1-Math.exp(-9*t)),r[2].rotation.set(s.hb,c(i*.7+this.o.seed)*.05,c(l*1)*.035*a+(e.tilt||0));let V=e.back?1:-1;this.in.rotation.x=s.fall*1.42*V+(e.slide?.32:0),this.in.position.y=s.fall*.2+(e.slide?-.42:0)+Math.sin(s.fall*xa)*.15,this.in.position.z=s.fall*.5*-V;let k=ko.clone(),U=lh.clone(),B=e.face>0?1:0,J=1-Math.exp(-(e.ball||e.sw?26:13)*t),se=-1.62,Ie=c(l)*a;if(k.set(.34+.1*(1-a),1.36+.2*a+se+Math.max(0,-Ie)*.18,.1+.04*a-Ie*.42),U.set(-.34-.1*(1-a),1.36+.2*a+se+Math.max(0,Ie)*.18,.1+.04*a+Ie*.42),e.guard&&(k.set(.72,1.78+se+c(i*5)*.06,.3),U.set(-.72,1.82+se+h(i*4.6)*.06,.3)),e.air&&(k.set(.3,2.62+se,.2),U.set(-.3,2.62+se,.2)),e.cheer&&(k.set(.42,2.5+se+c(i*9+this.o.seed)*.12,.1),U.set(-.42,2.5+se+h(i*9+this.o.seed)*.12,.1)),e.flap){let H=c(i*22)*.45;k.set(.68,1.98+se+H,.05),U.set(-.68,1.98+se+H,.05)}if(x&&(k.set(.62,1.7+se+c(i*8)*.1,.18),U.set(-.62,1.7+se-c(i*8)*.1,.18)),e.slide&&(k.set(.2,2.65+se,.16),U.set(-.2,2.65+se,.16)),e.ram&&(k.set(.32,1.35+se,-.2),U.set(-.32,1.35+se,-.2)),e.wide&&(k.set(.8,2.05+se,.1),U.set(-.8,2.05+se,.1)),e.sw>0&&!e.ball){let H=Ys(e.sw*3,0,1);(B?U:k).set((B?-1:1)*.1,(e.air?2.75:1.75)+se,.62*H+.1)}if(e.hook){let H=Ys(1-e.hook/.6,0,1)*xa;(B?U:k).set((B?-1:1)*(.5-.35*H/xa),2.1+Math.sin(H*.62)*.82+se,-.25+H*.26),(B?k:U).set((B?1:-1)*.42,1.95+se,.38)}if(e.hold&&(k.set(.17,1.62+se,.4),U.set(-.17,1.62+se,.4)),e.ball){r[0].updateMatrix(),r[1].updateMatrix(),Lm.multiplyMatrices(r[0].matrix,r[1].matrix).invert();let H=1/(this.o.tall||1);if(Ii.set((B?-1:1)*e.ball[2]*H,e.ball[1]*H,e.ball[0]*H).applyMatrix4(Lm),e.ch||e.dunk||e.air){let ue=B?U:k,be=B?k:U,Ee=B?-1:1;ue.copy(Ii).add(ga.set(Ee*.04,-.06,-.17)),e.dunk?be.set(-Ee*.5,1.8+se,.2):be.copy(Ii).add(ga.set(-Ee*.19,-.02,-.02))}else{let ue=B?U:k;ue.copy(Ii).add(ga.set(0,.2,-.04)),ue.y=Math.max(ue.y,1.22+se),ue.z=Math.min(ue.z,.62)}}this.arm(0,k,J),this.arm(1,U,J),r[5].rotation.set(e.ball&&!B?-.5:-.12,0,-.1),r[8].rotation.set(e.ball&&B?-.5:-.12,0,.1),e.sw>0&&e.shotFollow&&((B?r[8]:r[5]).rotation.x=.9)}};var Rt=Math.PI,Xe=Math.sin,ln=Math.cos,_f=(n={})=>Ht(Ve("#ffffff",.6,{vertexColors:!0,...n}),{scale:70,bump:.35,tone:.1,key:"fo"+(n.metalness||0)+(n.roughness||0)}),Wo=(n,e=.12)=>Jn(n,e,{clearcoat:1,clearcoatRoughness:.06}),Zs=n=>Ht(new un({color:n,roughness:.85,sheen:.5,sheenRoughness:.6,side:Qt}),{scale:50,bump:.5,tone:.1,weave:420,key:"cl"}),Be=(n,e,t,i=[0,0,0],s=[0,0,0],r=1)=>{let a=new xt(e,t);return a.position.set(...i),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=a.receiveShadow=!0,n.add(a),a},Nm={};function Fm(n,e=.5,t="#f3f0e8"){let i=n+e+t;return Nm[i]=Nm[i]||new un({roughness:.16,clearcoat:1,clearcoatRoughness:.04,map:Bn(1024,512,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a);let o=r/4,l=a/2,c=92,h=s.createRadialGradient(o,l,c*e*.8,o,l,c);h.addColorStop(0,n),h.addColorStop(.75,n),h.addColorStop(1,"#0c0a0a"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,7),s.fill(),s.strokeStyle="rgba(255,255,255,.13)",s.lineWidth=2;for(let u=0;u<70;u++){let f=u*Rt/35;s.beginPath(),s.moveTo(o+ln(f)*c*e,l+Xe(f)*c*e),s.lineTo(o+ln(f)*c*.9,l+Xe(f)*c*.9),s.stroke()}s.fillStyle="#070707",s.beginPath(),s.arc(o,l,c*e,0,7),s.fill()})})}var qi=new rn(1,40,28);function Xi(n,e,t,i,s,r,a,o={}){for(let l of[-1,1]){let c=new wt;if(c.position.set(l*e,t,i),c.rotation.set(o.up||0,l*(o.out??.16),0),n.add(c),Be(c,qi,Fm(r,o.pup,o.white),[0,0,0],[0,0,0],[s*(o.w||1),s*(o.h||1),s*.8]),a){let h=new rn(1.07,36,16,0,Rt*2,0,Rt*(o.open??.36));Be(c,h,Zs(a),[0,0,0],[(o.droop??.5)-.42,0,-l*(o.tilt||0)],[s*(o.w||1),s*(o.h||1),s*.86])}}}var Um=(n,e,t={})=>Kt(n,{step:e,sym:1,min:[-.62,-.6,-.66],max:[.62,.86,.72],...t}),mf=(n,e)=>new Ns(n,e,14,3),ch=(n,e,t,i,s,r,a)=>{let o=[];for(let h=0;h<e.length-1;h++){let u=h/(e.length-1),f=(h+1)/(e.length-1);o.push(it(e[h],e[h+1],t+(i-t)*u,t+(i-t)*f,h>=e.length-2&&a?a:s,{k:.06}))}let l=Kt(o,{step:.026,min:[-.7,-.6,-1.1],max:[.7,.9,.1]});Be(n,l,ui("#ffffff",r,!1));let c=Be(n,qs(l,12),ui("#ffffff",r,!0));c.castShadow=!1},Li="#0b0808",Yi=(n,e,t,i,s,r,a=.5)=>{let o=Yi.m=Yi.m||Ve("#d3a94e",.75),l=new ni(Yi.g=Yi.g||new bt(.0035,.0055,1,5).translate(0,-.5,0),o,i),c=new Ot,h=new We;for(let u=0;u<i;u++){let f=u*2.4,d=r*(.75+.3*Xe(u*7.3)),p=a*(.5+.7*Math.abs(Xe(u*3.7)));c.position.set(ln(f)*d,Xe(u*5.1)*.02,Xe(f)*d),c.rotation.set(-Xe(f)*-p*-1,0,ln(f)*p),c.scale.set(1,s*(.6+.6*Math.abs(Xe(u*1.9))),1),c.updateMatrix(),l.setMatrixAt(u,c.matrix),l.setColorAt(u,h.setRGB(.8+.35*Math.abs(Xe(u*2.3)),.8+.3*Math.abs(Xe(u*2.3)),.75))}return l.position.set(...e),l.rotation.set(...t),l.castShadow=!0,l.frustumCulled=!1,n.add(l),l},vf=()=>vf.m=vf.m||Ht(new un({color:"#ffffff",roughness:.9}),{scale:60,bump:.5,tone:.14,weave:430,fold:.05,key:"plaid",plaid:"{vec3 q=vRest;float s=q.x+q.z*.6;float a=smoothstep(.0,.04,abs(fract(s*7.)-.5)-.18),b=smoothstep(.0,.04,abs(fract(q.y*7.)-.5)-.18);vec3 c=mix(vec3(.36,.045,.03),vec3(.05,.035,.03),a*.75);c=mix(c,c*.35,b*.8);c=mix(c,vec3(.55,.42,.2),.55*(step(.965,fract(s*7.+.5))+step(.965,fract(q.y*7.+.5))));diffuseColor.rgb=c*(.85+g0*.3);}"}),Om={nugget:{skin:"#c98e6b",fur:"#f0bd2c",len:.05,tall:.96,wide:.98,num:"12",head(n){return Xi(n,.135,.085,.275,.086,"#3a2412","#e8b021",{droop:.2,open:.33}),{len:.06,fur:[ie(0,.02,0,.335,.35,.325,"#f2c233"),ie(.17,-.12,.16,.16,.14,.15,"#f5cb48",{k:.1}),ie(0,.36,-.02,.06,.1,.12,"#f0bd2c",{k:.08,fur:1.8}),ie(0,.2,.26,.18,.08,.09,"#eebb2c",{k:.08})],foam:[ie(0,-.045,.4,.1,.052,.15,"#e0761a",{k:.03}),ie(0,-.02,.36,.12,.05,.1,"#e0761a",{k:.04}),ie(0,-.115,.37,.075,.028,.11,"#c9620f",{k:.008}),ie(0,-.083,.4,.085,.012,.13,Li,{k:.004}),ie(.03,-.24,.345,.036,.08,.026,"#b3201c",{k:.04}),ie(0,.43,.13,.04,.085,.075,"#bb231e",{k:.05}),ie(0,.47,.01,.04,.1,.08,"#bb231e",{k:.05}),ie(0,.43,-.11,.04,.085,.075,"#bb231e",{k:.05})]}},body(n){ch(n[0],[[0,.02,-.15],[0,.14,-.3],[0,.3,-.36]],.11,.05,"#f0bd2c",.07)}},slick:{skin:"#8a5a3c",fur:"#232a38",len:.03,num:"20",head(n){Xi(n,.13,.07,.285,.076,"#2a1a10","#1c2230",{droop:.35,open:.34});let e=Be(n,new an(.375,.022,12,40,Rt),Jn("#c9ccd2",.25,{metalness:.9}),[0,.02,0]);for(let t of[-1,1]){let i=Kt([ie(0,0,0,.06,.115,.115,"#c8304a")],{step:.02,min:[-.1,-.16,-.16],max:[.1,.16,.16]});Be(n,i,ui("#ffffff",.04,!1),[t*.365,0,0]),Be(n,qs(i,10),ui("#ffffff",.04,!0),[t*.365,0,0]).castShadow=!1}return{len:.026,fur:[ie(0,.03,0,.335,.355,.325,"#222938"),ie(.12,-.14,.14,.2,.16,.19,"#222938",{k:.1}),ie(.125,.02,.31,.14,.19,.2,"#efece4",{paint:1,soft:.03}),ie(0,-.17,.26,.2,.15,.22,"#efece4",{paint:1,soft:.03})],foam:[ie(0,-.055,.4,.07,.045,.16,"#e88a1c",{k:.03}),ie(0,-.1,.37,.055,.02,.12,"#c96f10",{k:.008})]}},body(n){let e=Kt([it([.17,.5,-.02],[.1,.5,.15],.06,.06,"#1f8f9c"),it([.1,.5,.15],[0,.49,.18],.06,.06,"#1f8f9c"),it([.17,.5,-.02],[.09,.53,-.15],.06,.06,"#1f8f9c"),it([.09,.53,-.15],[0,.54,-.16],.06,.06,"#1f8f9c")],{step:.022,sym:1,min:[-.32,.34,-.3],max:[.32,.66,.32],warp:(t,i,s)=>Xe(Math.atan2(s,t)*26+i*30)*.005});Be(n[1],e,Zs("#1d8793"))}},bonk:{skin:"#e0aa88",fur:"#e9e0cf",len:.085,tall:1,wide:1.06,num:"55",head(n){Xi(n,.125,.085,.265,.062,"#a8701c","#3a2c22",{droop:.55,open:.36,tilt:.35,pup:.45});let e=[];for(let t=0;t<26;t++){let i=.5+t*.235,s=.215*(1-t*.02),r=.5+(t+1)*.235,a=.215*(1-(t+1)*.02),o=.088*(1-t*.03);e.push(it([.27+t*.0085,.1+Xe(i)*s,-.06-ln(i)*s],[.27+(t+1)*.0085,.1+Xe(r)*a,-.06-ln(r)*a],o*(t%2?1:.9),o*(t%2?.9:1),t%2?"#b99a6c":"#8f7148",{k:.012}))}return{len:.1,fur:[ie(0,.02,.03,.235,.29,.26,"#4a372a",{fur:.18}),ie(0,-.15,.25,.135,.125,.155,"#5d4636",{k:.08,fur:.15}),ie(0,.27,-.02,.24,.13,.24,"#ece3d2",{k:.05,fur:1.2}),ie(.12,.22,.13,.11,.08,.09,"#ece3d2",{k:.05,fur:1.2}),ie(0,.02,-.16,.28,.31,.2,"#ece3d2",{k:.05}),ie(0,-.27,-.05,.22,.13,.22,"#ece3d2",{k:.06}),ie(.36,-.06,.08,.11,.045,.065,"#4a372a",{k:.04,rot:[0,-.3,-.4],fur:.2}),ie(.045,-.135,.41,.022,.014,.03,Li,{cut:1}),ie(0,-.215,.37,.085,.012,.07,Li,{cut:1})],foam:e,fs:.016}},body(n){ch(n[0],[[0,.04,-.16],[0,0,-.3]],.09,.07,"#e9e0cf",.08)}},ribbit:{skin:"#f0c6a8",fur:"#4d8f35",len:.012,tall:.98,wide:.96,num:"9",head(n){return Xi(n,.185,.275,.12,.112,"#c8961a","#427d2c",{droop:.15,open:.32,pup:.42,out:.25}),{len:.01,step:.017,fur:[ie(0,-.02,0,.375,.275,.33,"#4d8f35"),ie(.19,.24,.07,.125,.12,.125,"#4d8f35",{k:.07}),ie(0,-.16,.08,.33,.13,.28,"#c9cf8e",{k:.05}),ie(.05,.06,.315,.03,.018,.03,"#3b7228",{k:.03}),ie(0,-.105,.27,.3,.03,.16,Li,{cut:1,k:.02}),ie(.22,.1,-.2,.06,.045,.06,"#35691f",{k:.05}),ie(.1,.2,-.22,.05,.04,.05,"#35691f",{k:.05}),ie(.29,-.03,-.12,.05,.05,.06,"#35691f",{k:.05})],foam:[ie(0,-.12,.25,.13,.016,.14,"#b8434a")]}}},boulder:{skin:"#6d4630",fur:"#7d7c78",len:.02,tall:1.07,wide:1.16,num:"99",head(n){for(let t of[-1,1])Be(n,qi,Ve("#1a0d02",.4,{emissive:"#ff8a1e",emissiveIntensity:2.2}),[t*.125,.035,.275],[0,0,t*.15],[.055,.032,.03]);return{len:.05,foamOpt:{warp:(t,i,s)=>{let r=Xe(t*9.1+i*4)+Xe(i*11+s*7)+Xe(s*8.3-t*6);return Math.round(r*1.6)/1.6*.012+Xe(t*31)*Xe(i*37)*Xe(s*29)*.004}},foam:[En(0,.04,-.01,.31,.27,.27,.06,"#8b8a84",{k:.04}),En(0,.15,.2,.27,.06,.12,.03,"#75746e",{k:.02}),En(0,-.2,.11,.24,.1,.2,.05,"#7f7e78",{k:.02}),En(.27,-.02,0,.09,.13,.14,.04,"#6f6e69",{k:.02,rot:[0,.2,.1]}),En(0,-.01,.28,.05,.07,.06,.02,"#918f88",{k:.02}),En(0,-.12,.31,.16,.012,.06,.005,"#1b1917",{cut:1,k:.008}),En(.13,.04,.3,.075,.045,.06,.02,"#15120f",{cut:1,k:.01}),En(.12,.3,-.08,.13,.07,.13,.04,"#85847d",{k:.02,rot:[.1,.3,-.2]})],fur:[ie(.13,.36,-.08,.15,.035,.14,"#55762f"),ie(-0,.32,-.1,.22,.03,.17,"#4b6b2a",{k:.05}),ie(.35,.1,-.02,.06,.03,.1,"#5d7f35",{k:.02})]}},body(n){let e=_f();for(let t of[1,-1]){let i=Kt([En(0,0,0,.17,.12,.17,.04,"#82817b"),En(.05,.07,.03,.1,.08,.1,.03,"#6f6e69",{k:.02})],{step:.024,min:[-.26,-.2,-.24],max:[.26,.24,.24],warp:(s,r,a)=>Xe(s*21+r*13)*Xe(a*19+r*9)*.014});Be(n[t>0?3:6],i,e,[t*.05,.03,0],[0,0,-t*.3],[t,1,1])}}},inky:{skin:"#d9a07c",fur:"#a83245",len:.012,num:"8",head(n){Xi(n,.15,0,.275,.092,"#d08a1c","#93293a",{droop:.3,open:.36,pup:.4});let e=[ie(0,.13,-.05,.335,.375,.33,"#ab3347"),ie(0,-.1,.02,.28,.2,.26,"#ab3347",{k:.1}),ie(.09,.36,.16,.05,.04,.05,"#8a2436",{k:.05}),ie(.2,.3,-.12,.05,.05,.05,"#8a2436",{k:.05}),ie(.24,.2,.15,.035,.04,.04,"#8a2436",{k:.05}),ie(0,.28,.24,.03,.03,.03,"#8a2436",{k:.04}),it([0,-.2,.27],[0,-.2,.37],.05,.035,"#93293a",{k:.04}),ie(0,-.2,.41,.022,.022,.05,Li,{cut:1})];return[[.1,.2],[.26,.05],[.24,-.16],[.08,-.25]].forEach(([t,i],s)=>{let r=[t*.75,-.2,i*.75+.02],a=.075;for(let o=0;o<6;o++){let l=(o+1)/6,c=[t*(1+l*.75)+Xe(l*5+s)*.03,-.22-l*.36+Math.max(0,l-.65)*.5,i*(1+l*.8)+ln(l*5+s)*.03];e.push(it(r,c,a,a-.0095,"#a83245",{k:.03})),r=c,a-=.0095}}),{len:.01,step:.0185,fur:e,o:{min:[-.66,-.66,-.62]}}}},prickle:{skin:"#a8704a",fur:"#3f7a4c",len:.014,wide:1.02,num:"33",head(n){Xi(n,.12,.05,.3,.07,"#4a2a14","#356a41",{droop:.4,open:.36});let e=Ve("#efe6c8",.5),t=new Ns(.006,.09,6),i=new ni(t,e,150),s=new Ot,r=0;for(let l=0;l<10;l++)for(let c=0;c<15;c++){let h=l*Rt/5+Rt/10*0,u=-.2+c*.045,f=.315*Math.sqrt(Math.max(.05,1-Math.max(0,(u-.16)/.34)**2)),d=Math.abs(Xe(h/1))<.45&&ln(h)>0&&u<.2;s.position.set(Xe(h)*f*1.05,u+.02,ln(h)*f*1.05),s.lookAt(Xe(h+(c%3-1)*.5)*3,u+.6,ln(h+(c%3-1)*.5)*3),s.rotateX(Rt/2),s.scale.setScalar(d?.001:1),s.updateMatrix(),i.setMatrixAt(r++,s.matrix)}i.castShadow=!0,n.add(i);let a=Ve("#d2487a",.6,{side:2}),o=new rn(1,14,10);for(let l=0;l<2;l++)for(let c=0;c<9;c++){let h=c*Rt*2/9+l*.3;Be(n,o,a,[Xe(h)*(.07-l*.025),.5+l*.025,ln(h)*(.07-l*.025)],[ln(h)*(1-l*.35),0,-Xe(h)*(1-l*.35)],[.032,.085,.012])}return Be(n,qi,Ve("#e0b030",.8),[0,.53,0],[0,0,0],.032),{len:.01,fur:[it([0,-.2,0],[0,.16,0],.3,.315,"#437f50"),ie(.07,-.14,.3,.075,.025,.04,"#2b5636",{k:.03})],o:{warp:(l,c,h)=>-ln(Math.atan2(l,h)*10)*.016*Math.min(1,Math.hypot(l,h)*5)}}}},gizmo:{skin:"#8d5b3e",fur:"#9aa0a6",len:0,tall:1.02,wide:1.04,num:"01",head(n){let e=Ve("#b9bec4",.32,{metalness:.85});Be(n,new hn(.46,.24),new un({color:"#05080c",roughness:.08,clearcoat:1}),[0,.05,.307]);for(let t of[-1,1])Be(n,new Qr(.052,28),new Ri({color:new We("#7fe9ff").multiplyScalar(1.6)}),[t*.11,.06,.312]),Be(n,new Qr(.02,20),new Ri({color:"#05080c"}),[t*.11,.06,.318]),Be(n,new bt(.1,.1,.07,28),e,[t*.34,.03,0],[0,0,Rt/2]),Be(n,new bt(.06,.06,.1,28),Ve("#c44a1e",.5),[t*.35,.03,0],[0,0,Rt/2]),Be(n,new bt(.009,.013,.3,12),e,[t*.2,.44,-.05],[0,0,-t*.2]),Be(n,qi,Wo("#c81e1e"),[t*.231,.595,-.05],[0,0,0],.028);for(let t=0;t<7;t++)Be(n,new Bt(.028,.07,.012),Ve("#15181b",.5),[(t-3)*.045,-.18,.287]);for(let t of[-.27,.27])for(let i of[-.22,.29])Be(n,new bt(.013,.013,.014,10),e,[t,i,.287],[Rt/2,0,0]);return{foam:[En(0,.04,0,.32,.3,.28,.05,"#c3c8cd"),En(0,.05,.27,.26,.15,.035,.03,"#4a5058",{k:.01}),En(0,-.18,.25,.19,.06,.035,.02,"#8a9097",{k:.01}),En(0,.33,0,.2,.03,.18,.02,"#8a9097",{k:.01}),En(0,-.3,0,.18,.07,.18,.03,"#4a5058",{k:.01})],fm:{metalness:.55,roughness:.38}}},body(n){let e=Ve("#aab0b6",.35,{metalness:.8});for(let t of[1,-1])Be(n[t>0?3:6],new rn(.15,28,18,0,Rt*2,0,Rt*.6),e,[t*.02,.02,0],[0,0,-t*.5]),Be(n[t>0?4:7],new bt(.112,.092,.22,28,1),e,[t*.07,-.17,0],[0,0,t*.38]),Be(n[t>0?4:7],new an(.1,.016,10,28),Ve("#c44a1e",.5),[t*.105,-.27,0],[Rt/2,t*.38,0])}},brrutus:{skin:"#f1cdb4",fur:"#dfe7ec",len:.12,tall:1.07,wide:1.12,num:"0",head(n){Xi(n,.11,.075,.285,.056,"#4a90b8","#5f8ba3",{droop:.55,open:.36,tilt:.3,pup:.4});let e=Wo("#f2ecdc",.3);for(let t of[-1,1])Be(n,mf(.022,.085),e,[t*.085,-.135,.335],[.1,0,0]);return{len:.15,fur:[ie(0,.04,-.02,.33,.35,.31,"#e2eaee"),ie(0,-.02,.2,.21,.21,.14,"#7fa6ba",{k:.06,fur:.06}),ie(0,-.11,.27,.15,.09,.09,"#86adc0",{k:.06,fur:.06}),ie(0,.15,.27,.18,.045,.07,"#e2eaee",{k:.04,fur:.5}),ie(0,-.3,.12,.2,.12,.17,"#e2eaee",{k:.05,fur:1.3}),ie(0,.3,0,.2,.14,.2,"#e2eaee",{k:.1,fur:1.3}),ie(0,0,.35,.05,.035,.035,"#4d7386",{k:.04,fur:0}),ie(0,-.14,.35,.115,.032,.08,Li,{cut:1})],foam:[it([.24,.28,0],[.36,.42,-.02],.06,.045,"#4b4f55"),it([.36,.42,-.02],[.38,.58,.03],.045,.012,"#33373c",{k:.02})]}}},boo:{skin:"#b87f5c",fur:"#e8e6e0",len:0,tall:1,num:"13",head(n){let e=new on({color:"#060607",roughness:.95});for(let i of[-1,1])Be(n,qi,e,[i*.12,.06,.29],[-.1,i*.35,i*.08],[.062,.1,.03]);Be(n,qi,e,[0,-.14,.325],[.1,0,0],[.055,.07,.03]);let t=Ht(Ve("#1a1a1f",.55),{scale:60,bump:.4,tone:.15,key:"hat"});return Be(n,new bt(.33,.33,.018,48),t,[.02,.35,-.02],[-.06,0,-.1]),Be(n,new bt(.215,.195,.3,48),t,[.037,.505,-.03],[-.06,0,-.1]),Be(n,new bt(.2,.199,.06,48),Zs("#6c1f86"),[.026,.39,-.022],[-.06,0,-.1]),{cloth:"#ebe9e3",foam:[ie(0,.05,0,.31,.34,.31,"#fff"),it([0,-.05,0],[0,-.45,0],.31,.44,"#fff",{k:.12})],o:{min:[-.68,-.66,-.66],clip:(i,s,r)=>-.46-Xe(Math.atan2(r,i)*6)*.035-s,warp:(i,s,r)=>{let a=Math.atan2(r,i),o=Math.max(0,.08-s);return Xe(a*9+Xe(a*2)*1.5)*.045*Math.min(1,o*2.1)+Xe(a*17+1)*.012*Math.min(1,o*2)}}}}},tank:{skin:"#e3b08d",fur:"#5f8a4a",len:0,tall:1,wide:1.12,num:"50",head(n){Xi(n,.135,.085,.235,.075,"#5a3a16","#547c41",{droop:.5,open:.36,tilt:.25}),Be(n,new an(.287,.034,14,64),Zs("#a8271f"),[0,.205,-.005],[Rt/2-.06,0,0],[1,1,1.25]);for(let e of[-1,1])Be(n,new eo(.026,.17,6,12),Zs("#a8271f"),[e*.05,.12,-.35],[.5,0,e*.4],[1,1,.35]);return{foam:[ie(0,.04,0,.295,.31,.29,"#5f8a4a"),ie(0,-.09,.15,.215,.135,.2,"#6b9653",{k:.1}),ie(0,-.02,.31,.085,.05,.06,"#6b9653",{k:.08}),ie(0,-.175,.13,.18,.07,.17,"#a3b274",{k:.06}),ie(0,-.31,0,.17,.14,.15,"#8aa565",{k:.06}),ie(0,-.125,.3,.17,.011,.13,Li,{cut:1}),ie(.03,-.005,.37,.012,.009,.02,Li,{cut:1,k:.005}),...[[.17,.18,-.2],[.24,.02,-.12],[.1,.28,-.16],[.2,-.1,-.16]].map(e=>ie(...e,.05,.05,.05,"#476d36",{k:.04}))],o:{warp:(e,t,i)=>Xe(e*40)*Xe(t*38)*Xe(i*42)*.0035}}},body(n){Be(n[1],yf(),_f({roughness:.4}),[0,.06,-.2],[0,0,0],1)}},ember:{skin:"#7a4c32",fur:"#8f231b",len:.014,tall:1.03,num:"77",head(n){Xi(n,.135,.12,.19,.07,"#e0a011","#7d1d16",{droop:.6,open:.38,tilt:.42,pup:.35});let e=Wo("#efe6d2",.3);for(let t of[-1,1])for(let i=0;i<5;i++)Be(n,mf(.013,.05),e,[t*(.06+i*.018),-.115-i*.004,.43-i*.06],[Rt,0,0]);return{len:.01,step:.0175,fur:[ie(0,.06,-.02,.27,.28,.28,"#96261d"),ie(0,-.04,.24,.165,.105,.22,"#96261d",{k:.08}),ie(0,-.17,.18,.14,.055,.22,"#7f1f17",{k:.03}),ie(.065,.03,.42,.035,.028,.04,"#a93226",{k:.04}),ie(.13,.2,.19,.09,.04,.08,"#7d1d16",{k:.05,rot:[0,0,.35]}),ie(.25,-.02,.02,.06,.12,.09,"#7d1d16",{k:.06}),ie(.067,.036,.455,.014,.011,.02,Li,{cut:1,k:.01}),ie(0,-.12,.3,.12,.018,.2,"#2a0806",{cut:1}),ie(0,-.26,0,.17,.16,.16,"#c08a3e",{k:.08})],o:{warp:(t,i,s)=>-Math.max(0,Xe(t*62+Math.floor(i*18)%2*3.1)*Xe(i*58))*.006},foam:[it([.13,.26,-.06],[.22,.42,-.2],.052,.036,"#4a3424"),it([.22,.42,-.2],[.24,.55,-.4],.036,.008,"#231811",{k:.02}),...[0,1,2,3].map(t=>it([0,.3-t*.075,-.16-t*.045],[0,.42-t*.1,-.27-t*.045],.042,.006,"#c08a3e",{k:.02}))]}},body(n){let e=Ht(Ve("#7d1d16",.6,{side:2}),{scale:40,bump:.6,tone:.2,key:"w"}),t=new ta;t.moveTo(0,0),t.quadraticCurveTo(.2,.42,.62,.52),t.quadraticCurveTo(.5,.36,.52,.2),t.quadraticCurveTo(.4,.22,.34,.04),t.quadraticCurveTo(.24,.1,.16,-.08),t.lineTo(0,-.12);let i=new ho(t,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});for(let s of[1,-1]){let r=new wt;r.position.set(s*.1,.26,-.21),r.rotation.y=s*.5,r.scale.x=s,n[1].add(r),Be(r,i,e),Be(r,new Fs(new lr(new P(0,0,0),new P(.2,.42,0),new P(.62,.52,0)),20,.018,8),Ve("#5c150f",.6)),(n.wings=n.wings||[]).push(r)}ch(n[0],[[0,0,-.14],[0,-.12,-.34],[0,-.2,-.56],[0,-.14,-.78],[0,.02,-.9]],.1,.025,"#8f231b",.012,"#c08a3e")}},orbit:{skin:"#c58a66",fur:"#e6e7e8",len:0,tall:1.01,num:"42",head(n){for(let[s,r,a,o]of[[-.15,.07,.225,.07],[.15,.07,.225,.07],[0,.15,.262,.074]]){let l=new wt;l.position.set(s,r,a),l.rotation.y=s*1.2,n.add(l),Be(l,qi,Fm("#1c120a",.75),[0,0,0],[0,0,0],[o,o*1.05,o*.8])}let e=new un({color:"#ffffff",roughness:.03,transparent:!0,opacity:.16,envMapIntensity:2.2,depthWrite:!1,clearcoat:1,side:ki}),t=Be(n,new rn(.43,48,32,0,Rt*2,0,Rt*.76),e,[0,.07,0]);t.castShadow=!1,t.renderOrder=5;let i=Ve("#c9ccd0",.3,{metalness:.85});return Be(n,new an(.295,.035,14,48),i,[0,-.245,0],[Rt/2,0,0]),Be(n,new an(.305,.018,12,48),Ve("#d06a1a",.5),[0,-.295,0],[Rt/2,0,0]),{foam:[ie(0,.07,0,.27,.265,.25,"#8fae4a"),ie(0,-.1,.04,.19,.14,.19,"#9ab955",{k:.1}),ie(0,-.1,.235,.08,.01,.04,Li,{cut:1}),it([.11,.28,-.02],[.15,.38,-.03],.017,.014,"#8fae4a",{k:.04}),ie(.155,.395,-.03,.032,.032,.032,"#c4568a",{k:.01}),ie(.1,.2,-.14,.04,.04,.04,"#728f36",{k:.04}),ie(.2,.1,-.1,.04,.05,.05,"#728f36",{k:.04})],fs:.0165}},body(n){for(let t of[1,-1])for(let[i,s,r]of[[t>0?3:6,-.16,.135],[t>0?4:7,-.06,.118],[t>0?4:7,-.27,.104]])Be(n[i],new an(r,.014,10,32),Ve(s===-.06?"#8b9097":"#d06a1a",.5),[-s*t*.4,s,0],[Rt/2,t*.38,0]);let e=Ve("#d9dbdd",.45);Be(n[1],new Bt(.4,.46,.16,4,4,4),e,[0,.2,-.31]);for(let t of[-1,1])Be(n[1],new bt(.075,.075,.46,24),Ve("#b9bdc2",.35,{metalness:.5}),[t*.12,.2,-.42])}},regal:{skin:"#5f3c28",fur:"#c58a3a",len:.04,tall:1.05,wide:1.05,num:"1",head(n){Xi(n,.12,.095,.275,.062,"#b8731a","#a8712c",{droop:.5,open:.36,tilt:.28,pup:.38}),Be(n,qi,Ht(Jn("#2a1612",.35,{clearcoat:.5}),{scale:120,bump:.5,key:"n"}),[0,-.005,.415],[.2,0,0],[.06,.04,.035]);let e=Jn("#d9a52c",.22,{metalness:1}),t=[],i=new bt(.205,.195,.11,60,1,!0);Be(n,i,Object.assign(e.clone(),{side:2}),[0,.43,0],[-.08,0,0]),Be(n,new an(.198,.016,12,60),e,[0,.378,0],[Rt/2-.08,0,0]);for(let s=0;s<8;s++){let r=s*Rt/4;Be(n,mf(.05,.12),e,[Xe(r)*.2,.535,ln(r)*.2-.01],[-.08,r,0],[1,1,.28]),Be(n,qi,e,[Xe(r)*.2,.605,ln(r)*.2-.014],[0,0,0],.017),Be(n,qi,Wo(s%2?"#b01530":"#175fae",.05),[Xe(r+.39)*.207,.43,ln(r+.39)*.207],[0,0,0],.022)}for(let s of[-1,1])for(let r=0;r<4;r++)Be(n,new bt(.0012,.002,.24,5),Ve("#f5f0e4",.4),[s*.17,-.06-r*.018,.39],[0,s*.35,Rt/2-s*(.12-r*.1)]);return{len:.14,fur:[ie(0,.04,.04,.265,.28,.27,"#c98d3c",{fur:.28}),ie(.06,-.08,.3,.085,.07,.1,"#e8d3a8",{k:.05,fur:.16}),ie(0,0,.32,.06,.07,.11,"#c98d3c",{k:.05,fur:.14}),ie(0,-.17,.26,.09,.05,.08,"#e8d3a8",{k:.04,fur:.35}),ie(0,.03,-.12,.37,.39,.2,"#6e3716",{k:.04,fur:1.35}),ie(0,-.26,.02,.28,.19,.22,"#7a3f19",{k:.05,fur:1.35}),ie(0,.27,.03,.2,.1,.17,"#8a4a1e",{k:.06,fur:1}),ie(.245,.28,.06,.075,.08,.045,"#b97e33",{k:.03,fur:.35}),ie(0,-.125,.36,.075,.014,.06,Li,{cut:1,k:.01})]}},body(n){ch(n[0],[[0,.02,-.15],[.05,-.12,-.32],[.1,-.26,-.46],[.12,-.2,-.64],[.1,-.02,-.72]],.045,.035,"#c58a3a",.02);let e=Kt([ie(.1,0,-.72,.06,.12,.06,"#6e3716")],{step:.022,min:[-.05,-.16,-.82],max:[.22,.16,-.6]}),t=Be(n[0],qs(e,12),ui("#ffffff",.08,!0));t.castShadow=!1;let i=new hn(1,1,36,40),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=.5-s.getY(r),l=.3+o*.2;s.setXYZ(r,a*2*l,.42-o*1.25,-.17-Math.sqrt(o)*.16+Math.abs(a)**2*.4*(1-o)+Xe(a*19)*.03*o)}i.computeVertexNormals(),n.cape=Be(n[1],i,Zs("#7d0f22"))}},patch:{skin:"#d9a47f",fur:"#7a2f20",len:0,tall:1.04,num:"31",sleeve:vf,head(n){let e=Wo("#17120f",.25),t=Ve("#2a1c12",.9),i=Ht(Ve("#b98d45",.85,{side:2}),{scale:30,bump:1,tone:.35,weave:210,key:"sh"});for(let c of[-1,1]){Be(n,new bt(.062,.062,.018,32),e,[c*.125,.06,.292],[Rt/2-.05,0,-c*.38]),Be(n,new an(.055,.009,10,32),e,[c*.129,.06,.304],[0,c*.38,0]);for(let h of[-1,1])Be(n,new bt(.004,.004,.05,6),Ve("#c9b27a",.9),[c*.13,.06,.31],[0,0,h*Rt/4])}for(let c=-5;c<=5;c++){let h=c*.033,u=-.135+h*h*1.5,f=.302-h*h*1.25;Be(n,new bt(.005,.005,.052,6),t,[h,u,f],[0,0,c*.06])}let s=new Us(Array.from({length:13},(c,h)=>{let u=(h-6)*.031;return new P(u,-.135+u*u*1.5,.303-u*u*1.25)}));Be(n,new Fs(s,40,.0055,6),t);let r=[[.001,.3],[.06,.305],[.12,.285],[.165,.22],[.19,.12],[.21,.02],[.23,0],[.34,-.012],[.46,-.035],[.53,-.015]].map(c=>new _e(...c)),a=new fo(new cr(r).getPoints(44),72),o=a.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getZ(c),f=Math.hypot(h,u),d=Math.atan2(u,h);o.setY(c,o.getY(c)+(f>.22?(f-.22)*(Xe(d*2+.6)*.2+Xe(d*5)*.05):-Math.max(0,.1-Math.abs(h))*.5*(1-f*4)))}a.computeVertexNormals();let l=new wt;l.position.set(0,.235,-.02),l.rotation.set(-.1,0,.07),n.add(l),Be(l,a,i),Be(l,new bt(.203,.218,.055,60,1,!0),Zs("#6b2417"),[0,.045,0]);for(let c of[-1,1])Yi(n,[c*.22,.2,.02],[0,0,c*.75],34,.2,.05,.6);return Yi(n,[0,.21,-.2],[.6,0,0],40,.22,.09,.5),Yi(n,[0,-.27,0],[0,0,0],120,.2,.17,.95),{foam:[ie(0,.03,0,.305,.325,.295,"#b08a58"),ie(0,-.2,.02,.2,.12,.19,"#b08a58",{k:.12}),ie(0,-.005,.295,.045,.04,.035,"#8d3a22",{k:.03}),it([0,-.27,0],[0,-.3,0],.175,.185,"#8a6a40",{k:.03}),En(.17,-.1,.2,.06,.05,.1,.01,"#7a4a2a",{paint:1,soft:.006,rot:[0,.5,.2]})],fm:{},sack:1,foamOpt:{warp:(c,h,u)=>{let f=Math.atan2(u,c);return Xe(f*13+h*9)*.008*Math.max(0,-h*3+.1)+Xe(c*23+h*17)*Xe(u*21)*.0035}}}},body(n){for(let e of[1,-1])Yi(n[e>0?4:7],[e*.115,-.285,0],[0,0,e*.38],60,.15,.07,.75),Be(n[e>0?4:7],new an(.082,.011,8,28),Ve("#8a6a40",.95),[e*.115,-.285,0],[Rt/2,e*.38,0]);Yi(n[1],[0,.5,-.02],[0,0,0],70,.14,.16,1.2),Yi(n[0],[0,-.02,-.19],[-.7,0,0],50,.3,.06,.5)}},flurry:{skin:"#e6b797",fur:"#e9eef2",len:.018,tall:1,wide:1.1,num:"25",head(n){let e=Ve("#14161a",.5),t=new no(1,1);{let c=t.attributes.position;for(let h=0;h<c.count;h++){let u=1+.16*Xe(c.getX(h)*7+c.getY(h)*5)*Xe(c.getZ(h)*6);c.setXYZ(h,c.getX(h)*u,c.getY(h)*u,c.getZ(h)*u)}t.computeVertexNormals()}for(let c of[-1,1])Be(n,t,e,[c*.125,.085,.302],[c,c*2,1],[.047,.05,.035]);for(let c=-3;c<=3;c++){let h=c*.054;Be(n,t,e,[h,-.165+h*h*2.1,.336-h*h*1.1],[c,c*2,0],[.023,.022,.02])}let i=Ht(new un({color:"#ffffff",roughness:.95,vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn"}),s=Kt([ie(0,.13,-.03,.335,.31,.33,"#a3202b",{sharp:200})],{step:.0175,sym:1,min:[-.42,.02,-.46],max:[.42,.5,.42],clip:(c,h)=>.1-h,warp:(c,h,u)=>Xe(Math.atan2(u,c)*34)*.0045}),r=s.attributes.position,a=s.attributes.color,o=new We("#e9e3d8");for(let c=0;c<r.count;c++){let h=r.getY(c);(h>.25&&h<.285||h>.32&&h<.345)&&a.setXYZ(c,o.r,o.g,o.b)}Be(n,s,i),Be(n,new an(.338,.042,16,72),Ht(Ve("#e9e3d8",.95),{scale:50,bump:.9,tone:.2,weave:190,key:"kn3"}),[0,.125,-.02],[Rt/2-.04,0,0],[1,.985,1.15]);let l=Kt([ie(0,.49,-.03,.07,.065,.07,"#eee9df")],{step:.02,min:[-.12,.38,-.15],max:[.12,.6,.1]});return Be(n,l,ui("#ffffff",.06,!1)),Be(n,qs(l,12),ui("#ffffff",.06,!0)).castShadow=!1,{foam:[ie(0,0,0,.35,.345,.335,"#eef2f5"),ie(.15,-.1,.2,.13,.11,.12,"#eef2f5",{k:.1}),it([0,-.02,.3],[0,-.05,.64],.055,.009,"#d8701c",{k:.004,sharp:260})],snow:1,foamOpt:{max:[.62,.86,.8],warp:(c,h,u)=>Xe(c*37+Xe(h*29)*1.3)*Xe(h*41)*Xe(u*35)*.0055+(u>.36?Xe(u*95)*.0022:0)}}},body(n){let e="#a3202b",t="#e9e3d8",i=[];for(let r=0;r<16;r++){let a=r*Rt/8,o=(r+1)*Rt/8;i.push(it([Xe(a)*.165,.52+ln(a)*-.02,ln(a)*.155],[Xe(o)*.165,.52+ln(o)*-.02,ln(o)*.155],.066,.066,r%4<2?e:t,{k:.01,sharp:240}))}for(let r=0;r<5;r++)i.push({t:2,x:.1+r*.006,y:.43-r*.085,z:.2+r*.012,rx:.062,ry:.045,rz:.024,r:.02,c:r%2?e:t,k:.008,sharp:240});let s=Kt(i,{step:.0185,min:[-.28,-.04,-.28],max:[.28,.64,.36],warp:(r,a,o)=>Xe(Math.atan2(o,r)*30)*.004});Be(n[1],s,Ht(Ve("#ffffff",.95,{vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn2"}))}}},gf;function yf(){if(gf)return gf;let n=[[0,.12,.1],[0,.36,.07],[0,-.12,.08],[.2,.25,.06],[.2,-0,.06]];return gf=Kt([ie(0,.12,0,.34,.4,.19,"#5e4020"),...n.map(([e,t,i])=>ie(e,t,-.13-.03*(1-e*3),.105,.115,.085,"#87602c",{k:.015})),it([0,.49,0],[.24,.4,0],.045,.045,"#a88a48",{k:.02}),it([.24,.4,0],[.33,.12,0],.045,.045,"#a88a48",{k:.02}),it([.33,.12,0],[.24,-.17,0],.045,.045,"#a88a48",{k:.02}),it([.24,-.17,0],[0,-.26,0],.045,.045,"#a88a48",{k:.02})],{step:.021,sym:1,min:[-.46,-.4,-.32],max:[.46,.62,.26],warp:(e,t,i)=>Xe(e*55)*Xe(t*50)*.003})}var xf={};function Q1(n){if(xf[n])return xf[n];let e=Om[n],t=new wt,i=e.head(t),s={solid:t},r=i.o||{};return i.fur&&(s.fur=Um(i.fur,i.step||.0195,r),s.len=i.len),i.foam&&(s.foam=Um(i.foam,i.fs||.0175,i.fur?i.foamOpt||{}:{...r,...i.foamOpt})),s.fm=i.cloth?Zs(i.cloth):i.sack?Ht(Ve("#ffffff",.95,{vertexColors:!0}),{scale:40,bump:1,tone:.3,weave:300,fold:.03,key:"sack"}):i.snow?Ht(new un({color:"#ffffff",roughness:.8,vertexColors:!0,sheen:.6,sheenRoughness:.4,sheenColor:new We("#cfe4ff")}),{scale:110,bump:1.1,tone:.1,key:"snow"}):_f(i.fm||{}),xf[n]=s}function hh(n,e={}){let t=Om[n],i=Q1(n),s=e.shells||16,r=new _a({skin:t.skin,fur:t.fur,furLen:t.len,tall:t.tall,wide:t.wide,num:t.num,name:$n[n].name.replace("King ",""),team:e.team||0,shells:s,sleeve:t.sleeve&&t.sleeve(),seed:n.length*3+n.charCodeAt(1)}),a=r.head=new wt;if(a.position.set(0,.29,.015),a.scale.setScalar(1.03),r.b[2].add(a),a.add(i.solid.clone()),i.fur){Be(a,i.fur,ui("#ffffff",i.len,!1));let o=Be(a,qs(i.fur,s+4),ui("#ffffff",i.len,!0));o.castShadow=!1}return i.foam&&Be(a,i.foam,i.fm),t.body&&t.body(r.b),r.wings=r.b.wings,r.cape=r.b.cape,r.id=n,r}function km(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=Bm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Wt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var qt=Math.PI,Xn=Math.sin,Xo=Math.cos,Mf=7,Xt=()=>(Mf=Mf*16807%2147483647,Mf/2147483647),ot=(n,e)=>n+(e-n)*Xt(),eM=n=>n[Xt()*n.length|0],Ef=new P(-.56,.62,.55).normalize(),$i=new Ot,ft=(n,e,t,i=[0,0,0],s=[0,0,0],r=1,a=!0)=>{let o=new xt(e,t);return o.position.set(...i),o.rotation.set(...s),Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r),o.castShadow=a,o.receiveShadow=!0,n.add(o),o},Di=(n,e,t,i,s,r=!0)=>{let a=new P(...e),o=new P(...t),l=o.clone().sub(a),c=new xt(new bt(i,i,l.length(),12),s);return c.position.copy(a).addScaledVector(l,.5),c.quaternion.setFromUnitVectors(new P(0,1,0),l.normalize()),c.castShadow=r,c.receiveShadow=!0,n.add(c),c};function tM(){return new Dn({side:fn,depthWrite:!1,fog:!1,uniforms:{sun:{value:Ef}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.78,.80,.78),vec3(.16,.34,.66),pow(y,.48));c=mix(c,vec3(1.,.82,.58),exp(-y*7.)*.35);float s=max(dot(v,sun),0.);c+=vec3(1.,.8,.5)*pow(s,8.)*.25+vec3(1.,.9,.7)*pow(s,900.)*40.;
 vec2 q=v.xz/(y+.12)*1.15;float k=fb(q+vec2(3.,1.)),l=fb(q*1.02+sun.xz*.12+vec2(3.,1.));float a=smoothstep(.5,.78,k)*smoothstep(.02,.2,v.y);vec3 cl=mix(vec3(.66,.68,.74),vec3(1.12,1.06,.98),clamp(.55+(k-l)*4.,0.,1.));c=mix(c,cl,a*.85);if(v.y<0.)c=mix(vec3(.6,.62,.58),vec3(.17,.2,.11),clamp(-v.y*6.,0.,1.));gl_FragColor=vec4(c,1.);}`})}function nM(){return Bn(512,512,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<95;i++){let s=e/2+(Xt()+Xt()-1)*e*.42,r=t/2+(Xt()+Xt()-1)*t*.42,a=Xt()*7,o=ot(24,40),l=o*ot(.34,.46),c=ot(.55,1.1);n.save(),n.translate(s,r),n.rotate(a),n.fillStyle=`rgb(${92*c+ot(0,26)|0},${122*c+12|0},${44*c|0})`,n.beginPath(),n.moveTo(-o,0),n.bezierCurveTo(-o*.4,-l*1.3,o*.5,-l,o,0),n.bezierCurveTo(o*.5,l,-o*.4,l*1.3,-o,0),n.fill(),n.strokeStyle=`rgba(200,210,130,${.25*c})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-o,0),n.lineTo(o*.9,0),n.stroke(),n.restore()}})}function bf(n,e,t){let i=[],s=[],r=[],a=[],o=[],l=[],c=[],h=(p,y,m,g,_)=>{let M=p.clone().addScaledVector(y,m),v=new bt(g*.72,g,m*1.04,_>2?10:5,1);if(v.applyQuaternion(new Hn().setFromUnitVectors(new P(0,1,0),y)),v.translate((p.x+M.x)/2,(p.y+M.y)/2,(p.z+M.z)/2),i.push(v),_<=2&&c.push([M,_]),!_)return;let T=_>3?3:_>1?4:3;for(let w=0;w<T;w++){let x=new P(ot(-1,1),ot(-.15,.75),ot(-1,1)).normalize(),S=y.clone().multiplyScalar(_>3?.75:.55).addScaledVector(x,e).normalize();h(M,S,m*ot(.62,.82),g*.58,_-1)}};h(new P(0,-.1,0),new P(ot(-.05,.05),1,ot(-.05,.05)).normalize(),n*.3,n*.034,4);let u=new P;c.forEach(p=>u.add(p[0])),u.divideScalar(c.length);let f=0;c.forEach(p=>f=Math.max(f,p[0].distanceTo(u)));for(let p=0;p<t;p++){let y=eM(c)[0],m=y.clone().add(new P(ot(-.5,.5),ot(-.4,.5),ot(-.5,.5)).multiplyScalar(n*.1)),g=n*ot(.055,.1);$i.position.copy(m),$i.rotation.set(ot(-1.3,1.3),Xt()*7,Xt()*7),$i.updateMatrix();let _=m.clone().sub(u),M=Math.min(1,_.length()/f);_.normalize(),_.y+=.35,_.normalize();let v=(.42+.62*M*M)*(.8+.35*Xt()),T=s.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([w,x],S)=>{let I=new P(w*g,x*g,0).applyMatrix4($i.matrix);s.push(I.x,I.y,I.z),r.push(_.x,_.y,_.z),a.push(S==1||S==2?1:0,S>1?1:0),o.push(v*1.02,v,v*.85)}),l.push(T,T+1,T+2,T,T+2,T+3)}let d=new Dt;return d.setAttribute("position",new nt(s,3)),d.setAttribute("normal",new nt(r,3)),d.setAttribute("uv",new nt(a,2)),d.setAttribute("color",new nt(o,3)),d.setIndex(l),{bark:km(i),leaf:d}}function wf(n,e,t){return Bn(n,e,i=>{let s=i.createImageData(n,e);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let o=t(a,r),l=(r*n+a)*4;s.data[l]=o[0],s.data[l+1]=o[1],s.data[l+2]=o[2],s.data[l+3]=255}i.putImageData(s,0,0)})}function iM(n){let e=["#2a1a12","#0f0c0b","#6b4422","#3a2416","#8a6a3c","#191310"][n%6],t=n%2,i=Kt([ie(0,.165,-.012,.114,.148,.138,"#ffffff"),ie(0,.062,.03,.08,.085,.09,"#ffffff",{k:.06}),ie(0,.2,.1,.08,.018,.03,"#f4e6de",{k:.03}),it([0,.16,.122],[0,.112,.148],.012,.021,"#f6ded4",{k:.025}),ie(0,.05,.112,.034,.014,.016,"#c97a70",{k:.015,sharp:160}),ie(.117,.135,-.01,.014,.036,.024,"#f3d5c8",{k:.012}),ie(.043,.155,.128,.024,.013,.016,"#e8d2c6",{cut:1,k:.02}),ie(.043,.182,.125,.028,.007,.012,e,{paint:1})],{step:.0125,sym:1,min:[-.16,-.06,-.18],max:[.16,.34,.2]}),s=Kt([ie(0,.195,-.03,.132,.15,.145,e),ie(0,.1,-.09,.1+t*.02,.12+t*.06,.07,e,{k:.06}),...t?[ie(.1,.06,-.05,.035,.16,.06,e,{k:.05})]:[]],{step:.014,sym:1,min:[-.2,-.2,-.22],max:[.2,.38,.16],clip:(r,a,o)=>Math.max(o-.02-(a-.16)*.75,0)*.8-(o>.12,0)-.001,warp:(r,a,o)=>Xn(r*130+Xn(a*20)*2)*.0035});return{f:i,h:s}}function zm(n,e,t){let i=new xt(new rn(180,40,24),tM());i.frustumCulled=!1;{let A=new gi,G=i.clone();A.add(G);let pe=new Vs(n);e.environment=pe.fromScene(A,0,.1,400).texture,e.environmentIntensity=.8}e.add(i),e.fog=new Wa("#c2c8bf",38,190);let s=new fr("#ffd9a6",3.9);s.position.copy(Ef).multiplyScalar(40),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-25,right:25,top:19,bottom:-16,near:5,far:90}),s.shadow.bias=-4e-4,s.shadow.normalBias=.025,e.add(s,s.target);let r=new wt,a={};e.add(r);let o=pa(16,3),l=pa(64,5),c=pa(256,9),h=ah(512,512,(A,G)=>c(A/2,G/2)*.9+c(A/1.01,G/1.01)*.5+l(A/8,G/8)*.4,1.5,[1,1]),u=wf(512,512,(A,G)=>{let pe=c(A/1.5,G/1.5),te=150+pe*80+(c(A/2+90,G/2)>.86?38:0)-(c(A/2,G/2+50)>.88?50:0);return[te,te*.99,te*.965]});[h,u].forEach(A=>{A.wrapS=A.wrapT=os});let f=41,d=22.6,p=58,y=Bn(f*p,d*p|0,(A,G,pe)=>{A.fillStyle="#77746e",A.fillRect(0,0,G,pe);let te=G/2,K=pe/2;A.fillStyle="#59666c",A.fillRect(te-ps*p,K-br*p,ps*2*p,br*2*p),A.fillStyle="#8d4636";let ae=7.25,W=3.05,ee=2.25;for(let he of[-1,1]){let Me=te+he*ps*p,we=te+he*(ps-ae)*p;A.fillRect(Math.min(Me,we),K-W*p,ae*p,W*2*p)}A.beginPath(),A.arc(te,K,ee*p,0,7),A.fill(),A.strokeStyle="#e2dfd4",A.lineWidth=4.2,A.strokeRect(te-ps*p,K-br*p,ps*2*p,br*2*p),A.beginPath(),A.moveTo(te,K-br*p),A.lineTo(te,K+br*p),A.stroke(),A.beginPath(),A.arc(te,K,ee*p,0,7),A.stroke();for(let he of[-1,1]){let Me=te+he*ps*p,we=te+he*(ps-ae)*p;A.strokeRect(Math.min(Me,we),K-W*p,ae*p,W*2*p),A.beginPath(),A.arc(we,K,ee*p,0,7),A.stroke();let qe=te+he*Fn*p,Ke=Fo*p;A.beginPath(),A.arc(qe,K,Ke,he>0?qt/2:-qt/2,he>0?qt*1.5:qt/2),A.stroke();for(let dt of[-1,1])A.beginPath(),A.moveTo(qe,K+dt*Ke),A.lineTo(Me,K+dt*Ke),A.stroke();A.beginPath(),A.arc(qe,K,1.55*p,he>0?qt/2:-qt/2,he>0?qt*1.5:qt/2),A.stroke();for(let dt=0;dt<4;dt++)for(let F of[-1,1]){let Gt=Me-he*(2.2+dt*1.1)*p;A.beginPath(),A.moveTo(Gt,K+F*W*p),A.lineTo(Gt,K+F*(W+.22)*p),A.stroke()}}let me=A.getImageData(0,0,G,pe),ye=me.data;for(let he=0;he<pe;he++)for(let Me=0;Me<G;Me++){let we=(he*G+Me)*4,qe=o(Me/140,he/140)*.6+l(Me/34,he/34)*.4,Ke=c(Me/5,he/5),dt=l(Me/11,he/11)*.5+c(Me/3,he/3)*.5,F=Math.max(0,dt*.75+qe*.5-.72)*2.4,Gt=.84+qe*.26+(Ke-.5)*.09;for(let rt=0;rt<3;rt++){let Ct=[104,100,94][rt];ye[we+rt]=(ye[we+rt]*(1-Math.min(.75,F))+Ct*Math.min(.75,F))*Gt}}A.putImageData(me,0,0),A.lineCap="round";for(let he=0;he<9;he++){let Me=Xt()*G,we=Xt()*pe,qe=Xt()*7;A.strokeStyle="rgba(28,26,24,.62)";for(let Ke=0;Ke<70;Ke++)A.lineWidth=ot(1,2.6),A.beginPath(),A.moveTo(Me,we),qe+=ot(-.55,.55),Me+=Xo(qe)*13,we+=Xn(qe)*13,A.lineTo(Me,we),A.stroke()}for(let he=0;he<5;he++){let Me=Xt()*G,we=Xt()*pe,qe=ot(50,130),Ke=A.createRadialGradient(Me,we,0,Me,we,qe);Ke.addColorStop(0,"rgba(25,24,24,.26)"),Ke.addColorStop(1,"rgba(25,24,24,0)"),A.fillStyle=Ke,A.fillRect(Me-qe,we-qe,qe*2,qe*2)}}),m=new on({map:y,normalMap:h,roughness:.88,normalScale:new _e(.75,.75)});m.onBeforeCompile=A=>{A.uniforms.det={value:u},A.fragmentShader=`uniform sampler2D det;
`+A.fragmentShader.replace("#include <normal_fragment_maps>",ut.normal_fragment_maps.replace(/vNormalMapUv/g,"(vNormalMapUv*vec2(30.,16.5))")).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 q=texture2D(det,vMapUv*vec2(26.,14.3)).rgb;diffuseColor.rgb*=.42+q*.98;}`)};let g=ft(r,new hn(f,d),m,[0,0,0],[-qt/2,0,0],1,!1),_=Bn(1024,1024,(A,G,pe)=>{A.fillStyle="#3c4a1f",A.fillRect(0,0,G,pe);for(let te=0;te<26e3;te++){let K=Xt()*G,ae=Xt()*pe,W=ot(8,20),ee=ot(.55,1.25);A.strokeStyle=`rgb(${84*ee|0},${102*ee|0},${40*ee|0})`,A.lineWidth=ot(1,2.2);for(let me of[0,K<24?G:K>G-24?-G:0])A.beginPath(),A.moveTo(K+me,ae),A.quadraticCurveTo(K+me+ot(-4,4),ae-W*.6,K+me+ot(-8,8),ae-W),A.stroke()}},{rep:[70,70]}),M=Ht(Ve("#ffffff",.95,{map:_}),{scale:.25,bump:0,tone:.9,key:"gr"});ft(r,new hn(340,340),M,[0,-.035,0],[-qt/2,0,0],1,!1);let v=Ve("#b5aa96",.95,{normalMap:h,map:u});for(let[A,G]of[[-18,2.8]]){let te=ft(r,new hn(120,G),v,[0,-.02,A],[-qt/2,0,0],1,!1).geometry.attributes.uv;for(let K=0;K<te.count;K++)te.setXY(K,te.getX(K)*60,te.getY(K)*1.4)}let T=Bn(256,256,(A,G,pe)=>{for(let te=0;te<46;te++){let K=ot(.12,.88)*G,ae=ot(.4,.95)*pe,W=ot(.6,1.25);A.fillStyle=`rgb(${96*W|0},${116*W|0},${46*W|0})`;let ee=ot(-45,45);A.beginPath(),A.moveTo(K-3.5,pe),A.quadraticCurveTo(K+ee*.3,pe-ae*.6,K+ee,pe-ae),A.quadraticCurveTo(K+ee*.3+5,pe-ae*.55,K+4,pe),A.fill()}}),w=Ve("#ffffff",.9,{map:T,alphaTest:.4,side:Qt,alphaToCoverage:!0});{let A=new hn(.75,.34);A.translate(0,.15,0);let G=A.attributes.normal;for(let ae=0;ae<G.count;ae++)G.setXYZ(ae,0,1,0);let pe=5200,te=a.grass=new ni(A,w,pe),K=0;for(;K<pe;){let ae=Xt()<.35,W=ot(-31,31),ee=ae?ot(11.4,15):-11.3-Xt()**1.6*18;!ae&&Math.abs(ee+18)<1.45||(Math.abs(W)>20.8&&Xt()<.5?$i.position.set(W,-.03,ot(-11,11)):$i.position.set(W,-.03,ee),$i.rotation.set(0,Xt()*7,0),$i.scale.setScalar(ot(.5,1.25)),$i.updateMatrix(),te.setMatrixAt(K++,$i.matrix))}te.receiveShadow=!0,r.add(te)}let x=nM(),S=new on({map:x,vertexColors:!0,alphaTest:.38,alphaToCoverage:!0,side:Qt,roughness:.8,envMapIntensity:.85});S.onBeforeCompile=A=>{A.uniforms.sn={value:Ef},A.fragmentShader=`uniform vec3 sn;
`+A.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.1,1.,.35)*(.35+.5*pow(max(0.,dot(-normalize(vViewPosition),(viewMatrix*vec4(sn,0.)).xyz)),2.));
#include <opaque_fragment>`)};let I=ah(128,256,(A,G)=>Math.abs(Xn(A/128*qt*9+l(A/6,G/20)*5))*1.2+c(A,G/3)*.5,2.2,[2,3]);I.wrapS=I.wrapT=os;let C=Ve("#5d5046",.95,{normalMap:I}),N=[bf(11,.82,2300),bf(13.5,.7,2600),bf(9,.95,1900)],z=[[],[],[]];for(let A=0;A<34;A++){let G=-58+A*3.6+ot(-1.4,1.4),pe=-23-Xt()*22;z[A%3].push([G,pe,ot(.85,1.25)])}for(let A=0;A<30;A++)z[A%3].push([-95+A*6.5+ot(-2,2),ot(-60,-46),ot(1.2,1.7)]);z[0].push([-26,-14,1],[25.5,-15,.95]),z[2].push([29,-1,1.05]),z[1].push([-30,-3,1]),N.forEach((A,G)=>{[[A.bark,C],[A.leaf,S]].forEach(([pe,te])=>{let K=new ni(pe,te,z[G].length),ae=new We;z[G].forEach((W,ee)=>{let me=new Ot;me.position.set(W[0],0,W[1]),me.rotation.y=W[0]*3.1+W[1],me.scale.setScalar(W[2]),me.updateMatrix(),K.setMatrixAt(ee,me.matrix),te===S&&K.setColorAt(ee,ae.setRGB(.92+.3*(ee*37%10/10),.95+.12*(ee*53%10/10),.75+.3*(ee*17%10/10)))}),K.receiveShadow=!0,K.frustumCulled=!1,r.add(K)})});{let A=N[2],G=new wt;G.position.set(-24,0,15),G.scale.setScalar(1.15);for(let[pe,te]of[[A.bark,C],[A.leaf,S]]){let K=new xt(pe,te);K.castShadow=!0,K.customDepthMaterial=te===S?new ia({depthPacking:Ru,map:x,alphaTest:.38}):void 0,G.add(K)}r.add(G)}for(let A=0;A<13;A++){let G=ot(11,19),pe=ot(17,44),te=["#8a5a45","#a08a72","#77665a","#9a9389","#6f4b3d"][A%5],K=Math.round(G/2.6),ae=Math.round(pe/3),W=Bn(K*48,ae*48,(ee,me,ye)=>{ee.fillStyle=te,ee.fillRect(0,0,me,ye);for(let he=0;he<ae;he++)for(let Me=0;Me<K;Me++){ee.fillStyle="#c9beac",ee.fillRect(Me*48+11,he*48+9,26,32);let we=ot(40,95);ee.fillStyle=Xt()<.16?"#d8c498":`rgb(${we*.8|0},${we*.95|0},${we*1.1|0})`,ee.fillRect(Me*48+14,he*48+11,20,27),ee.fillStyle="rgba(20,20,20,.5)",ee.fillRect(Me*48+14,he*48+24,20,2)}});ft(r,new Bt(G,pe,12),Ve("#fff",.85,{map:W}),[-100+A*17+ot(-3,3),pe/2,-82-Xt()*22],[0,ot(-.15,.15),0],1,!1)}let $=Ve("#9da3a6",.42,{metalness:.85}),L=Bn(128,128,(A,G,pe)=>{A.lineWidth=7;for(let[te,K]of[["#6f7578",2],["#c9ced0",-1]]){A.strokeStyle=te,A.lineWidth=te==="#6f7578"?8:4,A.beginPath();for(let ae of[-1,0,1])A.moveTo(ae*G,K),A.lineTo((ae+1)*G,pe+K),A.moveTo((ae+1)*G,K),A.lineTo(ae*G,pe+K);A.stroke()}},{rep:[1,1]}),Y=(A,G,pe,te,K=4.4)=>{let ae=Math.hypot(pe-A,te-G),W=Math.atan2(-(te-G),pe-A),ee=L.clone();ee.repeat.set(ae/.19,K/.19),ee.needsUpdate=!0;let me=ft(r,new hn(ae,K),Ve("#ffffff",.45,{metalness:.5,map:ee,transparent:!0,side:Qt,depthWrite:!1}),[(A+pe)/2,K/2,(G+te)/2],[0,W,0],1,!1);me.renderOrder=1;let ye=Math.round(ae/3.1);for(let he=0;he<=ye;he++){let Me=A+(pe-A)*he/ye,we=G+(te-G)*he/ye;Di(r,[Me,0,we],[Me,K+.06,we],.045,$),ft(r,new rn(.055,12,8),$,[Me,K+.08,we])}Di(r,[A,K,G],[pe,K,te],.032,$),Di(r,[A,.09,G],[pe,.09,te],.02,$)};Y(-21.2,-11.4,21.2,-11.4),Y(-21.2,-11.4,-21.2,8),Y(21.2,-11.4,21.2,8);let Q=[],V=Ve("#c8441a",.42,{metalness:.35}),k=Bn(256,256,(A,G,pe)=>{A.strokeStyle="#f4f1e8",A.lineWidth=20,A.beginPath();for(let te of[-1,0,1])A.moveTo(te*G,0),A.lineTo((te+1)*G,pe),A.moveTo((te+1)*G,0),A.lineTo(te*G,pe);A.stroke(),A.fillStyle="#f4f1e8";for(let[te,K]of[[0,0],[G,0],[0,pe],[G,pe],[G/2,pe/2]])A.beginPath(),A.arc(te,K,13,0,7),A.fill()},{rep:[10,3.5]});k.generateMipmaps=!1,k.minFilter=Sn;let U=Bn(1024,604,(A,G,pe)=>{A.fillStyle="#e9e8e3",A.fillRect(0,0,G,pe),A.strokeStyle="#c23a22",A.lineWidth=20,A.strokeRect(12,12,G-24,pe-24),A.lineWidth=15,A.strokeRect(G/2-172,pe-342,344,250),A.globalAlpha=.1;for(let te=0;te<60;te++)A.fillStyle=Xt()<.5?"#5a4a3a":"#fff",A.beginPath(),A.arc(ot(.15,.85)*G,ot(.2,.95)*pe,ot(6,32),0,7),A.fill()});for(let A of[-1,1]){let G=new wt;G.position.x=A*Fn,r.add(G);let pe=A*(sf-Fn+.07),te=Ve("#3d4346",.5,{metalness:.6}),K=Nt+.57,ae=ft(G,new Bt(2.3,1.36,.07),[te,te,te,te,Jn("#ffffff",.22,{map:U,clearcoat:.6}),Ve("#b9bab6",.5)],[pe,K,0],[0,-A*qt/2,0]);ft(G,new an(vi,.026,12,48),V,[0,Nt,0],[qt/2,0,0]),ft(G,new Bt(.3,.035,.22),V,[A*(vi+.1),Nt-.01,0]),Di(G,[A*(vi-.02),Nt,.1],[pe-A*.03,Nt-.12,.2],.018,V),Di(G,[A*(vi-.02),Nt,-.1],[pe-A*.03,Nt-.12,-.2],.018,V);let W=new bt(vi*.97,vi*.6,.82,30,8,!0),ee=W.attributes.position;for(let Me=0;Me<ee.count;Me++){let we=ee.getY(Me),qe=1-.14*Xn((we+.41)/.82*qt);ee.setX(Me,ee.getX(Me)*qe),ee.setZ(Me,ee.getZ(Me)*qe)}W.translate(0,-.41,0);let me=ft(G,W,Ve("#ffffff",.9,{map:k,alphaTest:.3,side:Qt}),[0,Nt,0]);Q[A>0?1:0]=me;let ye=A*3.15,he=new Us([new P(ye,0,0),new P(ye,2.6,0),new P(ye-A*.12,3.7,0),new P(ye-A*.75,4.35,0),new P(pe+A*.1,4.42,0)]);ft(G,new Fs(he,50,.105,18),te),Di(G,[ye-A*.75,4.35,0],[pe+A*.06,Nt+.15,.45],.032,te),Di(G,[ye-A*.75,4.35,0],[pe+A*.06,Nt+.15,-.45],.032,te),ft(G,new bt(.24,.26,.06,24),te,[ye,.03,0]);for(let Me=0;Me<6;Me++)ft(G,new bt(.02,.02,.04,6),$,[ye+Xn(Me*qt/3)*.2,.075,Xo(Me*qt/3)*.2])}let B=Ht(Ve("#8a6238",.72),{scale:18,bump:.8,tone:.5,key:"wd"}),J=Ve("#1f2422",.5,{metalness:.6}),se=(A,G,pe)=>{let te=new wt;te.position.set(A,0,G),te.rotation.y=pe,r.add(te);for(let K=0;K<4;K++)ft(te,new Bt(2.2,.045,.11),B,[0,.58,-.2+K*.135]);for(let K=0;K<3;K++)ft(te,new Bt(2.2,.11,.04),B,[0,.76+K*.15,-.3-K*.035],[-.2,0,0]);for(let K of[-.9,.9])Di(te,[K,0,.18],[K,.56,.18],.03,J),Di(te,[K,0,-.28],[K,1.14,-.37],.03,J),Di(te,[K,.55,.2],[K,.55,-.28],.03,J)};se(-7.2,-10.6,0),se(6.8,-10.6,0),se(14.5,-10.6,0),se(-14,-15.8,0),se(12,-15.8,0);for(let A of[-18.5,-3.5,11.8,27])Di(r,[A,0,-15.9],[A,5.4,-15.9],.065,J),ft(r,new bt(.13,.17,.7,14),J,[A,.35,-15.9]),ft(r,new rn(.27,24,16),Jn("#f4efe0",.25,{transmission:0}),[A,5.7,-15.9]),ft(r,new bt(.05,.3,.14,20),J,[A,5.96,-15.9]);{let A=new wt;A.position.set(9.6,0,-10.6),r.add(A),ft(A,new bt(.32,.28,.95,28,1,!0),Ve("#2d4638",.55,{metalness:.4,side:2}),[0,.5,0]),ft(A,new an(.32,.03,10,30),J,[0,.98,0],[qt/2,0,0])}let Ie=Kt([ie(0,.19,0,.42,.19,.2,"#26343f"),it([-.25,.33,0],[.25,.33,0],.03,.03,"#12181c",{k:.04})],{step:.03,min:[-.5,-.02,-.3],max:[.5,.44,.3]}),H=Ht(Ve("#fff",.8,{vertexColors:!0}),{scale:50,bump:.5,weave:300,key:"bag"});ft(r,Ie,H,[-5.2,0,-10.5],[0,.3,0]),ft(r,Ie,H,[4.7,0,-10.4],[0,-.4,0],.9);for(let[A,G]of[[-5.9,"#2f7fb5"],[5.4,"#c9502a"],[5.6,"#dfe4e6"]])ft(r,new bt(.045,.045,.26,16),Jn(G,.2,{clearcoat:.5}),[A,.13,-10.3]),ft(r,new bt(.022,.026,.06,12),Ve("#eee",.5),[A,.29,-10.3]);let ue=[];[-13.5,-12.4,-10.8,-3.4,-2.2,-.6,8.6,11.9,13].forEach((A,G)=>{let pe=new _a({skin:["#c98e6b","#6d4630","#e8bd9c","#8d5b3e","#dba583","#5a3a28"][G%6],fur:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][G%7],furLen:0,plain:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][G%7],short:["#2b2f36","#5f5a4a","#343d4c","#6a6258"][G%4],seed:G*1.7,tall:.93+G*37%10/70}),te=iM(G),K=new wt;K.position.set(0,0,0),pe.b[2].add(K),ft(K,te.f,pe.parts[0].material.userData.vc||(pe.parts[0].material.userData.vc=Object.assign(pe.parts[0].material.clone(),{vertexColors:!0,onBeforeCompile:()=>{},customProgramCacheKey:()=>"fh"}))),ft(K,te.h,Ve("#ffffff",.75,{vertexColors:!0}));for(let ae of[-1,1])ft(K,new rn(.0185,14,10),Jn("#f1ede6",.15),[ae*.043,.157,.103],[0,0,0],1,!1),ft(K,new rn(.0095,12,8),Jn(G%3?"#2a1a10":"#3f5a6a",.1),[ae*.043,.157,.1135],[0,0,0],1,!1);pe.root.position.set(A,0,-10.15-G*29%10/16),pe.root.rotation.y=-A*.02+(G*13%7-3)*.08,pe.kind=G%4,e.add(pe.root),ue.push(pe)});let Ee=A=>{a.grass.count=[1200,2800,5200][A],N.forEach(pe=>pe.leaf.setDrawRange(0,Math.round(pe.leaf.index.count/6*[.58,.8,1][A])*6)),ue.forEach((pe,te)=>pe.root.visible=A>0||te%2===0);let G=[1024,2048,4096][A];s.shadow.mapSize.x!==G&&(s.shadow.mapSize.set(G,G),s.shadow.map?.dispose(),s.shadow.map=null)};return Ee(t),{nets:Q,fans:ue,sun:s,sky:i,detail:Ee,tick(A,G,pe,te){Q.forEach(K=>{K.k=Math.max(0,(K.k||0)-G*1.9);let ae=K.k;K.scale.set(1-ae*.2*Xn(ae*11),1+ae*.4*Math.abs(Xo(ae*9)),1-ae*.2*Xn(ae*11)),K.rotation.z=ae*.1*Xn(ae*17)}),ue.forEach((K,ae)=>{if(!K.root.visible)return;let W=pe>.25+ae*7%5*.1;K.pose({vx:0,face:1,cheer:W&&ae%3!==2,hold:!W&&K.kind===1,look:0,sw:0},G,A+ae*2.1),K.b[2].rotation.y=Kc.clamp(Math.atan2(te-K.root.position.x,6),-.9,.9)*.8,W&&ae%3===0?K.root.position.y=Math.abs(Xn(A*7+ae))*.12:K.root.position.y=0})}}}function Hm(n){let e=pa(256,21),t=1024,i=512,s=(c,h)=>{let u=c/t*qt*2,f=h/i*qt,d=Xo(u)*Xn(f),p=Xo(f),y=Xn(u)*Xn(f);return Math.min(Math.abs(d),Math.abs(p),Math.abs(Math.abs(d)-.66)*1.3)},r=(c,h)=>{let u=Math.max(.15,Xn(h/i*qt)),f=c*u/5.2,d=h/5.2,p=Math.floor(d)%2*.5,y=(f+p)%1-.5,m=d%1-.5;return Math.max(0,1-(y*y+m*m)*5)},a=wf(t,i,(c,h)=>{if(s(c,h)<.018)return[24,18,16];let f=.8+e(c/18,h/18)*.22+r(c,h)*.12;return[178*f,84*f,38*f]}),o=ah(t,i,(c,h)=>{let u=s(c,h);return u<.026?-.9*(1-u/.026):r(c,h)*.42},1.4),l=new xt(new rn(n,40,28),new on({map:a,normalMap:o,roughness:.62}));return l.castShadow=!0,l}var uh,Sf={};function Gm(n){if(Sf[n]){let d=Sf[n];return d.open(0),d.rotation.set(0,0,0),d.position.set(0,0,0),d}let e=Sf[n]=new wt,t=pa(64,31);uh=uh||wf(512,512,(d,p)=>{let y=Xn(p*.16+t(d/60,p/14)*7)*.5+.5,m=t(d/2.5,p*1.3),g=.66+y*.18+m*.2;return[196*g,152*g,102*g]});let i=1.75,s=3.55,r=1.4,a=n==="street",o=a?Ve("#ffffff",.82,{map:uh}):Ht(Ve(n==="arena"?"#1b1d20":"#4a0f1a",.55),{scale:110,bump:.8,tone:.15,key:"pl"}),l=a?Ve("#d3b48a",.85,{map:uh}):n==="arena"?Ve("#c3c7ca",.3,{metalness:.9}):Jn("#c8962e",.25,{metalness:1}),c=Ve(a?"#6b4c2f":"#232323",.95),h=Ve("#8c9194",.4,{metalness:.9}),u=(d,p,y,m,g=[0,0,0])=>{let _=new wt;if(_.position.set(...m),_.rotation.set(...g),d.add(_),a){let M=Math.round(y/.29);for(let v=0;v<M;v++)ft(_,new Bt(p-.012,y/M-.016,.05),o,[0,-y/2+(v+.5)*y/M,0],[0,0,0],[1,1,1+v*7%3*.12]);for(let v of[-1,1])ft(_,new Bt(.15,y,.045),l,[v*(p/2-.085),0,.045]);ft(_,new Bt(.14,Math.hypot(p-.3,y-.5),.04),l,[0,0,.043],[0,0,Math.atan2(p-.3,y-.5)]);for(let v of[-1,1])for(let T=0;T<5;T++)ft(_,new rn(.013,8,6),h,[v*(p/2-.085),-y/2+.2+T*(y-.4)/4,.07],[0,0,0],1,!1)}else{ft(_,new Bt(p,y,.05),o);for(let M of[-1,1]){ft(_,new Bt(.05,y,.07),l,[M*(p/2-.02),0,0]),ft(_,new Bt(p,.05,.07),l,[0,M*(y/2-.02),0]);for(let v of[-1,1])ft(_,new rn(.06,18,12),l,[M*(p/2-.02),v*(y/2-.02),.015])}ft(_,new Bt(Math.min(.24,p*.3),.17,.03),l,[0,-.15,.035]),ft(_,new an(.045,.01,8,20),h,[0,-.15,.06])}return _};u(e,i,s,[0,s/2,-r/2],[0,qt,0]),u(e,r,s,[-i/2,s/2,0],[0,-qt/2,0]),u(e,r,s,[i/2,s/2,0],[0,qt/2,0]),ft(e,new Bt(i+.08,.1,r+.08),a?o:l,[0,s+.03,0]),ft(e,new Bt(i+.08,.12,r+.08),a?o:l,[0,.06,0]),ft(e,new Bt(i-.1,s-.1,.02),c,[0,s/2,-r/2+.06]),e.doors=[-1,1].map(d=>{let p=new wt;return p.position.set(d*i/2,s/2,r/2),e.add(p),u(p,i/2,s-.06,[-d*i/4,0,0]),p});let f=Bn(512,256,(d,p,y)=>{d.clearRect(0,0,p,y),d.fillStyle=a?"rgba(30,24,20,.85)":"rgba(240,238,230,.92)",d.textAlign="center",d.font='800 92px "Barlow Condensed","Arial Narrow",Arial',d.fillText("MASCOT",p/2,100),d.font='700 46px "Barlow Condensed","Arial Narrow",Arial',d.fillText("THIS WAY UP",p/2,160),d.fillRect(p/2-90,186,60,8),d.fillRect(p/2+30,186,60,8)});return ft(e.doors[0],new hn(.62,.31),Ve("#fff",.9,{map:f,transparent:!0,depthWrite:!1}),[i/4,.62,a?.075:.03],[0,0,0],1,!1),e.open=d=>{e.doors[0].rotation.y=-d*2.05,e.doors[1].rotation.y=d*2.05},e}var sM=`precision highp float;varying vec2 uv0;uniform sampler2D tc;uniform highp sampler2D td;uniform vec2 px;uniform float nr,fr,foc,amt,ex,asp,tf,tm;
float lz(vec2 u){float z=texture2D(td,u).r*2.-1.;return 2.*nr*fr/(fr+nr-z*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float coc(float z){return clamp((z-foc-3.2)/(z*.55),0.,1.)*amt;}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){float z=lz(uv0),c=coc(z),r0=ign(gl_FragCoord.xy)*6.2832;vec3 col=min(texture2D(tc,uv0).rgb,vec3(12.));float W=1.;
 if(c>.4)for(int i=0;i<26;i++){float f=sqrt((float(i)+.5)/26.),a=float(i)*2.39996+r0*.15;vec2 o=vec2(cos(a),sin(a))*f*c;vec2 u=uv0+o*px;float zz=lz(u),w=step(f*c*.8,coc(zz)+.01)*step(z*.75,zz+.6);vec3 s=min(texture2D(tc,u).rgb,vec3(9.));w*=1.+dot(s,vec3(.33))*.25;col+=s*w;W+=w;}
 col/=W;
 if(c<2.&&z<60.){float o=0.,rad=.42/(z*tf);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996+r0;vec2 u=uv0+vec2(cos(a)/asp,sin(a))*f*rad;float d=z-lz(u);o+=smoothstep(.015,.12,d)*(1.-smoothstep(.45,1.1,d));}col*=1.-o/12.*.72;}
 col*=ex;col=aces(col);col=pow(col,vec3(.4545));col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.06);vec2 q=uv0-.5;col*=1.-dot(q,q)*.42;col+=(ign(gl_FragCoord.xy+tm)-.5)*.022;gl_FragColor=vec4(col,1.);}`,fh=class{constructor(e,t,i=1,s=!0){this.scale=i,this.auto=s,this.fps=0,this.gl=new ca({canvas:e,antialias:!0,powerPreference:"high-performance"});let r=this.gl;r.shadowMap.enabled=!0,r.shadowMap.type=dr,r.toneMapping=gr,r.toneMappingExposure=1.05,this.q=t,this.u={tc:{value:null},td:{value:null},px:{value:new _e},nr:{value:.5},fr:{value:400},foc:{value:10},amt:{value:8},ex:{value:1.65},asp:{value:1},tf:{value:1},tm:{value:0}},this.qs=new gi,this.qs.add(new xt(new hn(2,2),new Dn({uniforms:this.u,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:sM,depthTest:!1,depthWrite:!1,toneMapped:!1}))),this.qc=new ur(-1,1,1,-1,0,1),this.slow=0,this.n=0}ratio(e=this.scale){let t=Math.min(devicePixelRatio||1,2)*e,i=this.gl.getContext(),s=Math.min(8192,i.getParameter(i.MAX_RENDERBUFFER_SIZE));return Math.min(t,Math.sqrt(332e5/(this.w*this.h)),s/this.w,s/this.h)}pixels(e){let t=this.ratio(e);return[Math.round(this.w*t),Math.round(this.h*t),t<Math.min(devicePixelRatio||1,2)*e-.001]}size(e,t){this.w=e,this.h=t;let i=this.ratio();this.gl.setPixelRatio(i),this.gl.setSize(e,t,!1);let s=e*i|0,r=t*i|0,a=s*r;this.rt?.depthTexture?.dispose(),this.rt?.dispose(),this.rt=null,this.q>0&&(this.rt=new Vn(s,r,{type:oi,samples:a>9e6?0:a>5e6||this.q===1?2:4,depthTexture:new Ci(s,r,ri)}),this.u.tc.value=this.rt.texture,this.u.td.value=this.rt.depthTexture,this.u.px.value.set(1/s,1/r),this.blur=r/900)}render(e,t,i,s=8){if(!this.skip)if(this.rt){let r=this.u;r.foc.value=i,r.amt.value=s*this.blur,r.nr.value=t.near,r.fr.value=t.far,r.asp.value=this.w/this.h,r.tf.value=Math.tan(t.fov*Math.PI/360)*2,r.tm.value=(r.tm.value+5.3)%61,this.gl.setRenderTarget(this.rt),this.gl.render(e,t),this.gl.setRenderTarget(null),this.gl.render(this.qs,this.qc)}else this.gl.render(e,t)}pace(e){if(e>.2||(this.n++,this.slow+=e,this.n<50))return!1;let t=this.slow/this.n;return this.n=this.slow=0,this.fps=1/t,this.auto&&t>.03&&(this.q>0||this.scale>.7)?(this.q>0?this.q--:this.scale=Math.max(.5,this.scale-.2),this.q===0&&(this.scale=Math.min(this.scale,.8)),this.size(this.w,this.h),!0):!1}};var qo=420,Mt=Math.random,dh=class{constructor(e,t){let i=this.g=new Dt;this.p=new Float32Array(qo*3),this.a=new Float32Array(qo*4),this.s=new Float32Array(qo*2),i.setAttribute("position",new Wt(this.p,3)),i.setAttribute("tint",new Wt(this.a,4)),i.setAttribute("sz",new Wt(this.s,2)),this.m=new Dn({transparent:!0,depthWrite:!1,blending:t?bo:zs,uniforms:{h:{value:800}},vertexShader:"attribute vec4 tint;attribute vec2 sz;uniform float h;varying vec4 c;varying float r;void main(){c=tint;r=sz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz.x*h*projectionMatrix[1][1]*.5/-m.z,900.);}",fragmentShader:`varying vec4 c;varying float r;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 q=gl_PointCoord*2.-1.;float a=cos(r),b=sin(r);vec2 u=mat2(a,b,-b,a)*q;float k=n(u*2.+r*9.)*.55+n(u*4.6+r*3.)*.3+n(u*10.)*.15;float d=length(q);float o=smoothstep(1.,.1,d+(k-.5)*.9)*c.a;if(o<.004)discard;vec3 col=c.rgb*(${t?"1.":".62+.55*k-.28*q.y"});gl_FragColor=vec4(col,o);${t?"":`
#include <tonemapping_fragment>
#include <colorspace_fragment>`}}`});let s=this.o=new Za(i,this.m);s.frustumCulled=!1,s.renderOrder=4,e.add(s),this.l=Array.from({length:qo},()=>({t:0,d:1})),this.i=0}emit(e,t,i,s){let r=this.l[this.i];this.i=(this.i+1)%qo;let a=s.v||0,o=Mt()*6.28,l=Mt()*2-1,c=Math.sqrt(1-l*l);Object.assign(r,{x:e,y:t,z:i,vx:Math.cos(o)*c*a*Mt()+(s.vx||0),vy:l*a*Mt()+(s.vy||0),vz:Math.sin(o)*c*a*Mt()+(s.vz||0),t:s.life*(.7+Mt()*.6),g:s.g||0,drag:s.drag??1.5,s0:s.s0*(.7+Mt()*.6),s1:s.s1*(.7+Mt()*.6),c:s.c,al:s.al??.5,r:Mt()*6,rv:(Mt()-.5)*1.2}),r.d=r.t}tick(e,t){this.m.uniforms.h.value=t,this.l.forEach((i,s)=>{let r=0;if(i.t>0){i.t-=e;let a=Math.exp(-i.drag*e);i.vx*=a,i.vz*=a,i.vy=i.vy*a-i.g*e,i.x+=i.vx*e,i.y=Math.max(.03,i.y+i.vy*e),i.z+=i.vz*e,i.r+=i.rv*e;let o=1-Math.max(0,i.t)/i.d;r=i.al*Math.min(1,o*9)*(1-o)**1.2,this.p[s*3]=i.x,this.p[s*3+1]=i.y,this.p[s*3+2]=i.z,this.s[s*2]=(i.s0+(i.s1-i.s0)*Math.sqrt(o))*2,this.s[s*2+1]=i.r;let l=i.c;this.a[s*4]=l[0],this.a[s*4+1]=l[1],this.a[s*4+2]=l[2]}else this.s[s*2]=0;this.a[s*4+3]=r});for(let i in this.g.attributes)this.g.attributes[i].needsUpdate=!0}},Tf=110,va=new Ot,Af=class{constructor(e){let t=new hn(.15,.1,4,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r)/.075;i.setY(r,i.getY(r)*(1-a*a*.92)),i.setZ(r,Math.abs(i.getY(r))*.5+a*a*.02)}t.computeVertexNormals(),this.m=new ni(t,new on({roughness:.75,side:Qt}),Tf),this.m.frustumCulled=!1,this.m.castShadow=!0,e.add(this.m);let s=new We;this.l=Array.from({length:Tf},(r,a)=>(this.m.setColorAt(a,s.set(["#b5501c","#c98a24","#8f2f16","#a8741f","#6d4a1a"][a%5])),{t:0})),this.i=0}emit(e,t,i,s){let r=this.l[this.i];this.i=(this.i+1)%Tf;let a=Mt()*6.28;Object.assign(r,{x:e+Math.cos(a)*.5,y:t+Mt()*2,z:i+Math.sin(a)*.5,vx:s*.35-Math.sin(a)*2.4,vy:1+Mt()*1.6,vz:Math.cos(a)*2.4,t:1.3+Mt()*.8,a,w:4+Mt()*8})}tick(e){this.l.forEach((t,i)=>{t.t>0?(t.t-=e,t.vx*=1-1.6*e,t.vz*=1-1.6*e,t.vy-=3.2*e,t.vy=Math.max(t.vy,-1.5),t.x+=t.vx*e,t.y=Math.max(.02,t.y+t.vy*e),t.z+=t.vz*e,t.y>.03&&(t.a+=t.w*e),va.position.set(t.x,t.y,t.z),va.rotation.set(t.y>.03?t.a:-1.57,t.a*.7,t.a*.4),va.scale.setScalar(Math.min(1,t.t*3))):va.scale.setScalar(0),va.updateMatrix(),this.m.setMatrixAt(i,va.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},ph=class{constructor(e){this.n=new dh(e,!1),this.f=new dh(e,!0),this.lv=new Af(e)}tick(e,t){this.n.tick(e,t),this.f.tick(e,t),this.lv.tick(e)}leaves(e,t,i,s,r){for(let a=0;a<s;a++)Mt()<.6&&this.lv.emit(e,t,i,r)}dust(e,t,i,s=10,r=1.6){for(let a=0;a<s;a++)this.n.emit(e+(Mt()-.5)*.4,t+.08,i+(Mt()-.5)*.4,{c:[.62,.57,.5],al:.3,v:r,vy:.35,life:.9,s0:.12,s1:.55})}ring(e,t,i=[.62,.57,.5]){for(let s=0;s<46;s++){let r=s/46*6.28;this.n.emit(e+Math.cos(r)*.6,.12,t+Math.sin(r)*.5,{c:i,al:.42,vx:Math.cos(r)*8.5,vz:Math.sin(r)*4.5,vy:.9,life:1,drag:2.6,s0:.25,s1:1.1})}}puff(e,t,i,s=[.8,.79,.84],r=20){for(let a=0;a<r;a++)this.n.emit(e+(Mt()-.5)*.5,t+Mt()*2.3,i+(Mt()-.5)*.4,{c:s,al:.62,v:1.6,vy:.4,life:1,s0:.35,s1:1.1})}ink(e,t){this.n.emit(e+(Mt()-.5)*3.4,.2+Mt()*1.2,t+(Mt()-.5)*2.6,{c:[.045,.04,.06],al:.8,v:.5,vy:.45,life:1.5,s0:.5,s1:1.5,drag:.6})}fire(e,t,i){for(let s=0;s<2;s++)this.f.emit(e+(Mt()-.5)*.14,t+(Mt()-.5)*.14,i+(Mt()-.5)*.14,{c:Mt()<.5?[3.6,1.1,.16]:[3,.45,.05],al:.55,v:.5,vy:1.5,life:.4,s0:.22,s1:.04});Mt()<.3&&this.n.emit(e,t+.2,i,{c:[.1,.09,.09],al:.22,v:.3,vy:1.2,life:.8,s0:.15,s1:.5})}spark(e,t,i,s,r=12,a=4){for(let o=0;o<r;o++)this.f.emit(e,t,i,{c:s,al:.8,v:a,vy:1,g:5,life:.5,s0:.05,s1:.015,drag:.8})}frost(e,t,i,s=26){for(let r=0;r<s;r++)this.n.emit(e+(Mt()-.5)*.8,t+Mt()*2.6,i+(Mt()-.5)*.6,{c:[.82,.92,1],al:.5,v:1.4,life:1.1,s0:.2,s1:.8,g:.3})}swirl(e,t,i,s){for(let r=0;r<3;r++){let a=Mt()*6.28,o=1+Mt()*1.7;this.f.emit(e+Math.cos(a)*o,t+Math.sin(a)*o*.32+(Mt()-.5)*.2,i+Math.sin(a)*o*.8,{c:Mt()<.5?[1.9,.85,.3]:[.7,.8,1.9],al:.55,vx:-Math.sin(a)*4-Math.cos(a)*2.4,vz:Math.cos(a)*3.4-Math.sin(a)*2,vy:Math.cos(a)*1.3,life:.5,s0:.15,s1:.04,drag:.2})}}};var de=n=>document.getElementById(n),Rn=Math.random,vs=Math.PI,fi=Math.sin,jn=(n,e,t)=>Math.max(e,Math.min(t,n)),An=(n,e,t)=>n+(e-n)*t,If=n=>n[Rn()*n.length|0],vh=matchMedia("(prefers-reduced-motion:reduce)").matches,Zo=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),yh=matchMedia("(pointer:coarse)").matches,Jo={q:yh?1:2,scale:yh?.7:1,auto:!0,vol:1,shake:!0,fps:!1},lt={...Jo},yn,mh,ys,Ea=!1,Of=()=>{try{yn||(yn=new(window.AudioContext||window.webkitAudioContext),ys=yn.createGain(),ys.connect(yn.destination),ys.gain.value=lt.vol),yn.state==="suspended"&&yn.resume()}catch{}};addEventListener("pointerdown",Of);addEventListener("keydown",Of);function xs(n,e,t,i,s=n,r=0){if(!yn||Ea)return;let a=yn.currentTime+r,o=yn.createOscillator(),l=yn.createGain();o.type=t,o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+e),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(ys),o.start(a),o.stop(a+e)}function wn(n,e,t,i=1,s=0){if(!yn||Ea)return;if(!mh){mh=yn.createBuffer(1,yn.sampleRate*2,yn.sampleRate);let c=mh.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Rn()*2-1}let r=yn.currentTime,a=yn.createBufferSource(),o=yn.createBiquadFilter(),l=yn.createGain();a.buffer=mh,o.type="bandpass",o.frequency.value=e,o.Q.value=i,l.gain.setValueAtTime(s?1e-4:t,r),s&&l.gain.exponentialRampToValueAtTime(t,r+s),l.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(l).connect(ys),a.start(r,Rn()),a.stop(r+n)}var kt={bounce:n=>{let e=jn(n*.03,.03,.22);xs(118,.11,"sine",e*1.5,62),wn(.05,900,e*.5)},rim:()=>{xs(412,.34,"triangle",.07,402),xs(1130,.2,"sine",.03,1110),wn(.06,2400,.08)},swish:()=>wn(.34,3600,.2,.8),cheer:()=>{wn(1.9,1100,.16,.6,.18),wn(1.6,2300,.06,.8,.25)},shoe:()=>wn(.09,2900,.035,5),thud:()=>{xs(74,.22,"sine",.28,42),wn(.12,320,.2)},steal:()=>wn(.09,1400,.16),block:()=>{xs(95,.14,"sine",.25,55),wn(.07,1500,.2)},power:()=>{wn(.5,700,.14,1,.06),xs(90,.4,"sine",.14,210)},buzz:()=>xs(212,1,"sawtooth",.07,210),whistle:()=>{xs(2350,.28,"sine",.05,2300),wn(.28,2350,.05,12)},tick:()=>wn(.025,2600,.12,4),click:()=>wn(.03,1800,.07,3),crate:()=>{xs(88,.2,"sine",.3,50),wn(.22,620,.25)},win:n=>{wn(2.4,1200,.12+n*.03,.6,.2)}},Lf={street:{n:"Wood",price:100,o:[62,28,9,1]},arena:{n:"Road case",price:250,o:[22,46,25,7]},royal:{n:"Gold case",price:600,o:[0,0,65,35]}},ge={coins:100,free:3,own:{},team:[],size:1,foe:"rookie",len:2,muted:!1,w:0,l:0,crate:"street",name:"",osize:1,opt:null},Vm=n=>{n&&n.own&&(ge={...ge,...n},ge.own=Object.fromEntries(Object.entries(ge.own).filter(([e])=>$n[e])),ge.team=ge.team.filter(e=>ge.own[e]))},Ss=()=>{try{localStorage.setItem("mascotball-v2",JSON.stringify(ge))}catch{}},Ut,Ma,en,Qo,Yt,Ji,Ar,Zi,mn=1,qn=1,Lt="boot",Ni="regal",je=null,Bf=[],Ki=!1,js=0,Ks=0,Yo=0,gh=0,$o=0,cn=null,St=null,Kn=null,ba=[],st=null;var Qi=Fn-5.2,Mh={},tn=new P,Wm=new P(Qi,1.6,0),ya=[0,0],ji=[{},{}],rM="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",n0=()=>[6,11,17][Ut.q];function bh(n){for(;n.children.length;)n.remove(n.children[0])}var kf=(n,e="")=>`<img data-f="${n}" ${Mh[n]?`src="${Mh[n]}"`:""} alt="" ${e}>`;function aM(n,e){Mh[n]=e,document.querySelectorAll(`img[data-f="${n}"]`).forEach(t=>t.src=e)}async function oM(){let n=document.createElement("canvas"),e=new ca({canvas:n,antialias:!0,preserveDrawingBuffer:!0});e.setSize(224,224,!1),e.toneMapping=gr,e.toneMappingExposure=.95;let t=new gi,i=new Vs(e);t.environment=i.fromScene(new nh,.04).texture,t.environmentIntensity=.6,t.background=new We("#8b9886");let s=new fr("#ffe0b4",3);s.position.set(-4,5,6),t.add(s);let r=new bn(17,1,.1,30);r.position.set(.9,2.75,5.6),r.lookAt(0,2.46,0);let a=[...ge.team,...Object.keys(ge.own),...Vi.map(o=>o.id)].filter((o,l,c)=>c.indexOf(o)===l);for(;a.length;){await new Promise(u=>setTimeout(u,je?500:30));let o=je&&a.find(u=>je.pl.some(f=>f.m.id===u));if(je&&!o)continue;let l=o||a[0];a.splice(a.indexOf(l),1);let c=hh(l,{shells:14});c.root.rotation.y=.12;for(let u=0;u<40;u++)c.pose({vx:0,face:1,look:0},.05,u*.05);t.add(c.root);let h=Sr.uDen.value;Sr.uDen.value=88,e.render(t,r),Sr.uDen.value=h,aM(l,n.toDataURL("image/jpeg",.88)),t.remove(c.root)}e.dispose(),e.forceContextLoss()}var lM=["#2f6ae0","#d8323e"],cM=new un({color:"#bfe3f2",transparent:!0,opacity:.46,roughness:.08,envMapIntensity:1.8,clearcoat:1}),xh,i0;function hM(n){let e=new wt;e.position.set(0,.25,0),n.b[1].add(e);let t=Ve("#e9dfbd",.5),i=new Ns(.018,.52,8);for(let s=0;s<46;s++){let r=1-2*(s+.5)/46,a=s*2.4,o=Math.sqrt(1-r*r),l=new P(Math.cos(a)*o,r,fi(a)*o),c=new xt(i,t);c.position.set(l.x*.5,l.y*.62,l.z*.42),c.quaternion.setFromUnitVectors(new P(0,1,0),l),c.castShadow=!0,e.add(c)}return e}function zf(n,e){bh(Ar),bh(Zi),ba=[],Kn=null,Zi.add(Ji),Ji.visible=!0,Bf=n.pl.map(t=>{let i=hh(t.m.id,{team:t.team,shells:Math.round(n0()*(n.pl.length>3?.65:.85))});Zi.add(i.root);let s=new xt(new po(.5,.56,40),new Ri({color:lM[t.team],transparent:!0,opacity:.85,depthWrite:!1}));return s.rotation.x=-vs/2,Zi.add(s),{r:i,ring:s,x:t.x,y:t.y}}),de("names").innerHTML=e?n.pl.map((t,i)=>`<span class="nm" id="n${i}">${Zo(t.name||t.m.name)}</span>`).join(""):"",n.vent={},$o=0,js=0}function uM(n){let e=de("call");e.textContent=n,e.classList.remove("on1"),e.offsetWidth,e.classList.add("on1")}function fM(n){for(let[e,t,i,s]of n.ev)if(e==="call")uM(t);else if(e==="bounce")kt.bounce(t);else if(e==="shot")wn(.06,1900,.06);else if(e==="jump")kt.shoe();else if(e==="score"){let r=Zn(t);Qo.nets[t?0:1].k=1,js=1,kt.swish(),kt.cheer(),(i==="dunk"||i==="mega")&&(kt.rim(),Ks=.4),i==="fire"&&Yt.spark(r,Nt,0,[4,1.4,.2],40,7)}else e==="power"?(kt.power(),Yt.dust(t,0,i,12,2)):e==="quake"?(kt.thud(),Ks=.6,Yt.ring(t,i),Yt.dust(t,0,i,24,4)):e==="ring"?(kt.power(),Ks=.3,Yt.ring(t,i)):e==="puff"?Yt.puff(t,i,s):e==="frost"?Yt.frost(t,i,s):e==="hit"?(kt.thud(),Ks=.2,Yt.dust(t,i+.8,s,10,2)):kt[e]&&kt[e]();n.ev=[]}function dM(n,e,t){let i=n.b;n.pl.forEach((h,u)=>{let f=Bf[u],d=f.r;f.x=h.x,f.y=h.y,d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=An(d.root.rotation.y,h.face*(h.ch||h.dunk?1.25:1.08),1-Math.exp(-11*e));let p=i.own===h,y=null;if(p){let T=rh(h);y=[Math.abs(i.x-h.x)<1.4?(i.x-h.x)*h.face:T[0]*h.face,i.y-h.y,.4]}let m=i.own,g=m&&m.team!==h.team&&Math.abs(m.x-h.x)<3.2&&h.gnd,_=h.fx.ice>0;d.pose({vx:h.vx,vy:h.vy,face:h.face,air:!h.gnd,ball:y,ch:h.ch,dunk:h.dunk,stun:_?0:h.stun,stun0:h.stun0,back:h.vx*h.face<=0,sw:h.sw,shotFollow:h.sw>0&&!p,guard:g,cheer:n.ph==="dead"&&n.win===h.team&&h.gnd,slide:h.fx.slide>0,ram:h.fx.ram>0,flap:h.fx.flutter>0&&!h.gnd,ice:_,hook:h.fx.hook>0?h.fx.hook:0,wide:h.fx.magnet>0||h.fx.spikes>0&&!p,look:i.y>3&&!p?-.25:0},e,t),h.vx&&h.gnd&&Math.floor(d.ph/vs)!==f.st&&(f.st=Math.floor(d.ph/vs),Math.abs(h.vx)>3.5&&Rn()<.3&&kt.shoe()),f.air&&h.gnd&&Yt.dust(h.x,0,h.z,4,.9),f.air=!h.gnd,f.ring.position.set(h.x,.018,h.z);let M=st?u===st.you:n.ctl[h.team]===h.i;if(f.ring.scale.setScalar(M?1.25:.85),f.ring.material.opacity=(M?.95:.4)*jn(1-h.y*.4,.2,1),_&&!f.ice&&(f.ice=new xt(xh,cM),f.ice.position.y=1.45,d.root.add(f.ice)),!_&&f.ice&&(d.root.remove(f.ice),f.ice=null,Yt.frost(h.x,h.y,h.z,18),wn(.2,4200,.2)),h.fx.spikes>0&&!f.sp&&(f.sp=hM(d)),f.sp&&(h.fx.spikes>0?f.sp.scale.setScalar(Math.min(1,(4-h.fx.spikes)*7+.05)):(f.sp.removeFromParent(),f.sp=null)),h.fx.magnet>0&&Rn()<.6){let T=Rn();Yt.f.emit(An(i.x,h.x,T),An(i.y,h.y+1.6,T),h.z,{c:[.5,1.3,2.4],al:.5,v:.6,life:.3,s0:.06,s1:.02})}if((h.fx.slide>0||h.fx.ram>0)&&Yt.dust(h.x,h.y,h.z,1,.8),h.fx.leaf>0&&Yt.leaves(h.x,h.y+.2,h.z,Math.abs(h.vx)>2?2:1,h.vx),d.wings&&d.wings.forEach((T,w)=>T.rotation.y=(w?-1:1)*(.5+fi(t*(h.gnd?2:16))*(h.gnd?.06:.45))),h.m.id==="ribbit")if(h.fx.tongue>0){f.tg||(f.tg=new xt(new bt(.045,.03,1,12),i0),f.tg.castShadow=!0,Zi.add(f.tg));let T=h.x+h.face*.35,w=h.y+2.4,x=fi(h.fx.tongue/.36*vs),S=An(T,h.tx,x),I=An(w,h.ty,x),C=Math.hypot(S-T,I-w)||.01;f.tg.position.set((T+S)/2,(w+I)/2,h.z),f.tg.scale.set(1,C,1),f.tg.rotation.z=Math.atan2(I-w,S-T)-vs/2,f.tg.visible=!0}else f.tg&&(f.tg.visible=!1);let v=de("n"+u);v&&(tn.set(h.x,h.y+3.3,h.z).project(en),v.style.transform=`translate(${(tn.x+1)/2*mn}px,${(1-tn.y)/2*qn}px) translate(-50%,-100%)`)});let s=i.own,r=s?s.z+.4:i.to?i.to.z:0;i.z=An(i.z||0,r,1-Math.exp(-(s?16:5)*e)),Ji.position.set(i.x,i.y,i.z),Ji.rotation.z-=(s?s.vx*1.2+s.face*2:i.vx*2.2)*e,Ji.rotation.x+=(s?0:.8)*e,(i.fire||s&&s.fx.fire>0)&&Yt.fire(i.x,i.y,i.z),i.snow&&(Yt.frost(i.x,i.y-1.1,i.z,1),Yt.n.emit(i.x,i.y,i.z,{c:[.95,.98,1],al:.85,v:.5,life:.8,s0:.12,s1:.2,g:1.5}));let a={};n.ent.forEach(h=>{a[h.id]=1;let u=n.vent[h.id];if(!u){if(u=n.vent[h.id]=new wt,u.position.set(h.x,0,0),Zi.add(u),h.k==="wall"){let f=new xt(yf(),n.shM||(n.shM=Ht(Ve("#fff",.4,{vertexColors:!0}),{scale:50,bump:.5,key:"sw"})));f.scale.set(3.6,3.9,2.4),f.position.y=1.2,f.rotation.y=h.team?vs/2:-vs/2,f.castShadow=f.receiveShadow=!0,u.add(f),kt.thud(),Yt.dust(h.x,0,0,20,3)}if(h.k==="hole"){let f=new xt(new rn(.55,36,24),new Ri({color:"#000"}));f.position.y=1.7,u.add(f);let d=new xt(new an(.6,.025,10,60),new Ri({color:new We(4,2,.8)}));d.position.y=1.7,u.add(d)}}h.k==="wall"&&(u.position.y=-4.6*(1-Math.min(1,h.t*5,h.l*3))),h.k==="hole"&&(u.children.forEach(f=>f.scale.setScalar(Math.min(1,h.t*4,h.l*4)+.01)),Yt.swirl(h.x,1.7,0,t)),h.k==="ink"&&h.l>.8&&Rn()<.8&&Yt.ink(h.x,0)});for(let h in n.vent)a[h]||(Zi.remove(n.vent[h]),delete n.vent[h]);let o=h=>st?n.pl[st.you].team===h?n.pl[st.you]:null:n.ctl[h]>=0?n.teams[h][n.ctl[h]]:null;[0,1].forEach(h=>{let u=o(h),f=de("m"+h);if(u&&u.ch&&i.own===u){tn.set(u.x,u.y+3.55,u.z).project(en),f.hidden=!1,f.style.transform=`translate(${jn((tn.x+1)/2*mn,60,mn-60)}px,${(1-tn.y)/2*qn}px)`;let m=gm(n,u);f.children[0].style.cssText=`left:${jn((.78-m)*100,0,100)}%;right:${jn((.22-m)*100,0,100)}%`,f.children[1].style.left=of(u)*100+"%"}else f.hidden=!0;let d=u||n.teams[h][0],p=de("w"+h);p.style.transform=`scaleX(${1-d.cd/d.m.cd})`;let y=de(h?"pa":"ph");y.dataset.f!==d.m.id&&(y.dataset.f=d.m.id,y.src=Mh[d.m.id]||rM),de("s"+h).textContent=n.score[h]});let l=Math.ceil(n.time);de("clock").textContent=n.ot?"OT":(l/60|0)+":"+String(l%60).padStart(2,"0");let c=o(0)||st&&o(1);if(c){de("bPower").firstElementChild.style.height=(1-c.cd/c.m.cd)*100+"%";let h=i.own===c;de("shootT").textContent=h?"Shoot":"Steal",de("passT").textContent=h||st?"Pass":"Switch"}}function Sa(){bh(Ar),ba=[],Kn=null;let n=(t,i,s,r={})=>{let a=hh(t,{team:r.team||0,shells:n0()});return a.root.position.set(Qi+i,0,s),a.o2=r,a.root.rotation.y=r.f||0,Ar.add(a.root),ba.push(a),a},e=()=>{Kn=Gm(ge.crate),Kn.position.set(Qi,0,.6),Kn.rotation.y=-.32,Ar.add(Kn)};if(Lt==="crates")e();else if(Lt==="reveal"){e(),Kn.rotation.y=0,Kn.position.z=-.6,Kn.open(1);let t=n(St.id,0,-.5,{walk:1});t.t=0}else Lt==="locker"?n(Ni,0,1,{dim:!ge.own[Ni]}):Lt==="result"&&cn?cn.ids.forEach((t,i)=>n(t,[0,-1.45,1.45][i],i?.1:1.1,{cheer:1,f:[0,.2,-.2][i],team:cn.win})):((ge.team.length?ge.team.slice(0,Lt==="online"?1:ge.size):["regal","brrutus","ember"]).forEach((i,s)=>n(i,[0,-1.4,1.4][s],s?.1:1.2,{f:[0,.28,-.28][s],hold:!s})),ba[0]&&(Ji.visible=!0,Ar.add(Ji)));Lt==="locker"&&!ge.own[Ni]&&ba[0].root.traverse(t=>{t.isMesh&&(t.material=pM)})}var pM=new on({color:"#171b19",roughness:.9});function mM(n,e){if(ba.forEach((t,i)=>{let s=t.o2,r=0,a=s.cheer;if(s.walk){t.t+=n;let l=t.root.position.z;t.root.position.z=Math.min(2,-.5+Math.max(0,t.t-.45)*1.9),r=(t.root.position.z-l)/Math.max(n,.001),a=t.t>1.9&&t.t<4}t.pose({vx:r,face:1,cheer:a&&!(s.cheer&&i===2&&fi(e)>0),hold:s.hold,look:0},n,e+i*1.7);let o=(s.f||0)+(Lt==="locker"?fi(e*.5)*.9:fi(e*.6+i)*.05);t.root.rotation.y=An(t.root.rotation.y,o,1-Math.exp(-5*n)),s.hold&&(t.root.updateMatrixWorld(!0),tn.set(0,1.62,.47).multiplyScalar(t.o.tall||1),t.root.localToWorld(tn),Ji.position.lerp(tn,1),Ji.rotation.set(.3,.5,.2))}),Kn&&Lt==="crates")if(St&&St.st==="spin"){St.t+=n;let t=jn(St.t/St.d,0,1),i=(1-(1-t)**3.4)*St.end;de("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==St.c&&(St.c=s,kt.tick());let r=vh?0:t*t;Kn.rotation.z=fi(e*31)*.018*r,Kn.position.y=Math.abs(fi(e*15))*.05*r,Kn.open(r*.06*(1+fi(e*23))),Rn()<r*.6&&Yt.n.emit(Qi+(Rn()-.5)*1.2,.2+Rn()*3,1.4,{c:[.85,.85,.83],al:.35,vz:1.2,v:.4,life:.8,s0:.1,s1:.6}),t>=1&&(St.st="hold",St.t=0)}else St&&St.st==="hold"?(St.t+=n,St.t>.35&&_M()):Kn.rotation.y=-.32+fi(e*.4)*.12}function Xm(){mn=innerWidth,qn=innerHeight,en.aspect=mn/qn,en.updateProjectionMatrix(),Ut.size(mn,qn)}function s0(n,e){let t,i,s,r,a,o=0,l=0,c=mn/qn,h;if(je){en.fov=26;let y=Math.tan(en.fov*vs/360),m=jn(5.5+c*7.6,10,20),g=Math.max(m/(2*y*c),6.6/(2*y)),_=Math.max(0,19.4-m/2),M=je.b,v=M.own?M.own.x+M.own.face*1:M.x;$o=An($o,jn(v,-_,_),1-Math.exp(-3.6*n)),t=$o*.94,r=$o,a=(c<1?2:2.45)+jn((M.y-4.6)*.3,0,1.2),i=a+g*.085,s=g,h=g}else{en.fov=27;let y=Math.tan(en.fov*vs/360),m=mn>=900,g=!m&&qn<=480,_=Lt==="play"&&(ge.team.length?ge.size:3)>1||Lt==="result"&&cn&&cn.ids.length>1?5:3.2,M=m?mn-Math.min(430,mn*.42)-30:g?mn*.48:mn,v=m?qn-70:g?qn-40:qn*.48-56,T=Lt==="crates"||Lt==="reveal"?4.35:3.75,w=Math.max(T/(2*y)*qn/v,_/(2*y*c)*mn/M);m?o=-(mn-M)/2:g?o=mn*.26:l=qn*.5-(60+v/2),St&&!de("reel").hidden&&!m&&(l-=40),t=Qi-w*.1+fi(Yo*.12)*.25,r=Qi,a=1.62+(T>4?.2:0),i=1.75,s=w+1,h=w}let u=e?1:1-Math.exp(-(je?6:4)*n);en.position.lerp(tn.set(t,i,s),u),Wm.lerp(tn.set(r,a,0),u),ya[0]=An(ya[0],o,u),ya[1]=An(ya[1],l,u);let f=vh||!lt.shake?0:Ks*.16,d=en.position.x,p=en.position.y;en.position.x+=(Rn()-.5)*f,en.position.y+=(Rn()-.5)*f,en.lookAt(Wm),en.setViewOffset(mn,qn,ya[0],ya[1],mn,qn),Sr.uDen.value=An(Sr.uDen.value,je?58:84,u),Ut.render(Ma,en,h,je?5.5:9),en.position.x=d,en.position.y=p}var qm=0,Ym=0,bs=!1;function r0(n){requestAnimationFrame(r0);let e=(n-qm)/1e3||0,t=Math.min(.05,e);if(qm=n,!document.hidden){if(Ut.pace(e)&&(Qo.detail(Ut.q),je||Sa(),bs&&el()),lt.fps&&(Ym+=e)>.5&&(Ym=0,de("fps").textContent=Math.round(Ut.fps)+" FPS"),Ki&&!st){Ut.render(Ma,en,18,6);return}if(Yo+=t,js=Math.max(0,js-t*.42),Ks=Math.max(0,Ks-t),je){if(st)SM(t);else for(gh+=t;gh>=Oo&&je.ph!=="over";)Mm(je,Oo),gh-=Oo;fM(je),dM(je,t,Yo),!st&&je.ph==="over"&&yM()}else mM(t,Yo);Qo.tick(Yo,t,js,je?je.b.x:Qi),Yt.tick(t,Ut.gl.domElement.height),s0(t)}}var _h=(n,e,t,i)=>`<div class="row"><span>${e}</span><div class="seg" data-k="${n}">${t.map(s=>`<button id="${n}-${s[0]}" data-v="${s[0]}" aria-pressed="${s[0]==i}" ${s[2]?"disabled":""}>${s[1]}</button>`).join("")}</div></div>`,a0=(n,e)=>n.querySelectorAll(".seg").forEach(t=>t.onclick=i=>{let s=i.target.closest("button");if(!s||s.disabled)return;let r=t.dataset.k;ge[r]=r==="foe"?s.dataset.v:+s.dataset.v,Ss(),kt.click(),Ms(),de(s.id)?.focus(),e&&e(r)}),$m=(n,e)=>`<div class="stats">${["Speed","Jump","Shooting","Strength"].map((t,i)=>`<div class="stat"><span>${t}</span><div><i style="width:${Math.min(100,($n[n].st[i]+(e-1)*.5)*8.4)}%"></i></div></div>`).join("")}</div>`,Zm=n=>`<span class="tag" style="--c:${Xs[n.rar][1]}">${Xs[n.rar][0]}</span>`;function Ms(){let n=Object.keys(ge.own).length,e=de("body");de("coins").textContent=ge.coins;let t=Lt==="reveal"?"crates":Lt==="result"?cn&&cn.online?"online":"play":Lt;if(document.querySelectorAll("#tabs button").forEach(i=>i.setAttribute("aria-selected",i.dataset.t===t)),de("mute").innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="${Ea?"M16 9l6 6m0-6l-6 6":"M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,Lt==="play"){if(!n){e.innerHTML=`<h2>Open your first crate</h2><p>You have ${ge.free} free crates. Each one holds a player in a mascot costume, and every costume has its own power.</p><button class="go" id="first">Go to the crates</button><p class="note">Win matches to earn coins for more crates. Progress is saved in this browser.</p>`,de("first").onclick=()=>Tn("crates");return}for(ge.size=Math.min(ge.size,n,3);ge.team.length<Math.min(3,n);)ge.team.push(Object.keys(ge.own).find(i=>!ge.team.includes(i)));e.innerHTML=_h("size","Team size",[[1,"1 v 1"],[2,"2 v 2",n<2],[3,"3 v 3",n<3]],ge.size)+_h("foe","Opponent",[["rookie","Rookie"],["pro","Pro"],["star","All-star"],["friend","Friend"]],ge.foe)+_h("len","Match length",[[1,"1 min"],[2,"2 min"],[3,"3 min"]],ge.len)+`<button class="go" id="start">Play ball</button><p class="note">${ge.foe==="friend"?"Two players share this keyboard. Your friend gets random mascots.":`A win pays ${da[ge.foe].win} coins plus 4 per point you score.`} Record: ${ge.w} won, ${ge.l} lost.</p>`,a0(e,i=>i==="size"&&Sa()),de("start").onclick=e0}if(Lt==="crates"){let i=Lf[ge.crate],s=ge.crate==="street"&&ge.free>0,r=s||ge.coins>=i.price,a=!!St;e.innerHTML=`<div class="crates">${Object.entries(Lf).map(([o,l])=>`<button id="c-${o}" data-c="${o}" aria-pressed="${o===ge.crate}" ${a?"disabled":""}>${l.n}<small>${o==="street"&&ge.free?ge.free+" free":l.price+" coins"}</small></button>`).join("")}</div><div class="odds">${i.o.map((o,l)=>o?`<div style="width:${o}%;background:${Xs[fa[l]][1]}"></div>`:"").join("")}</div><div class="okey">${i.o.map((o,l)=>o?`<span style="color:${Xs[fa[l]][1]}">${Xs[fa[l]][0]} ${o}%</span>`:"").join("")}</div><button class="go" id="open" ${r&&!a?"":"disabled"}>${a?"Rolling":s?"Roll for free":r?`Roll for ${i.price}`:`Need ${i.price-ge.coins} more coins`}</button><p class="note">${r?"Rolling a mascot you already have levels it up, to a maximum of level 5.":"Play a match to earn coins. You get paid even when you lose."}</p>`,e.querySelectorAll("[data-c]").forEach(o=>o.onclick=()=>{ge.crate=o.dataset.c,kt.click(),Sa(),Ms(),de(o.id).focus()}),de("open").onclick=jm}if(Lt==="reveal"){let i=$n[St.id];e.innerHTML=`<h2>${i.name}</h2><p>${Zm(i)} ${i.kind}. <b>${St.msg}</b></p><p><b>${i.pow}.</b> ${i.txt}</p>${$m(i.id,ge.own[i.id])}<button class="go" id="again">${ge.free?`Roll again, ${ge.free} free left`:"Back to the crates"}</button><div class="two"><button class="alt" id="use">Make starter</button><button class="alt" id="toplay">Play</button></div>`,de("again").onclick=()=>{let s=ge.free>0;s&&(ge.crate="street"),St=null,Tn("crates"),s&&jm()},de("use").onclick=()=>{Jm(i.id),de("use").textContent="Starting"},de("toplay").onclick=()=>{St=null,Tn("play")}}if(Lt==="locker"){let i=$n[Ni],s=ge.own[Ni],r=ge.team.indexOf(Ni);e.innerHTML=`<h2>${i.name}</h2><p>${Zm(i)} ${i.kind}${s?`, level ${s}`:", not rolled yet"}</p><p><b>${i.pow}.</b> ${i.txt} Recharges in ${i.cd} seconds.</p>${$m(Ni,s||1)}${s?`<button class="go" id="use" ${r===0?"disabled":""}>${r===0?"Your starter":"Make starter"}</button>`:`<button class="go" id="toc">Roll for ${i.name}</button>`}<div class="grid">${Vi.map(a=>`<button class="card ${ge.own[a.id]?"":"no"} ${a.id===Ni?"on":""}" id="k-${a.id}" data-m="${a.id}" style="--c:${Xs[a.rar][1]}">${kf(a.id)}${a.name}${ge.own[a.id]?`<b>Lv ${ge.own[a.id]}</b>`:""}${ge.team.includes(a.id)?`<i>${ge.team.indexOf(a.id)+1}</i>`:""}</button>`).join("")}</div><p class="note">${n} of ${Vi.length} collected. Blue numbers are your lineup order.</p>`,de("use")&&(de("use").onclick=()=>{Jm(Ni),Ms()}),de("toc")&&(de("toc").onclick=()=>Tn("crates")),e.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>{Ni=a.dataset.m,kt.click(),Sa();let o=e.scrollTop;Ms(),e.scrollTop=mn<900?0:o,de(a.id).focus({preventScroll:!0})})}if(Lt==="online"&&EM(e),Lt==="result"){let i=cn.mvp;e.innerHTML=`<h2>${cn.draw||(cn.fr?cn.win?"Red wins":"Blue wins":cn.won?"You win":"You lost")}, ${Math.max(...cn.sc)} to ${Math.min(...cn.sc)}</h2><p>Player of the match: <b>${Zo(i.name||$n[i.id].name)}</b> with ${i.pts} points, ${i.blk} blocks and ${i.ste} steals.</p><p class="cn" style="font-size:30px;display:flex;gap:10px;align-items:center"><span class="coin"></span>+${cn.earn} coins</p><button class="go" id="re">${cn.online?"Back to the room":"Play again"}</button><div class="two"><button class="alt" id="rc">Roll a crate</button><button class="alt" id="rl">Change setup</button></div>`,de("re").onclick=cn.online?()=>Tn("online"):e0,de("rc").onclick=()=>Tn("crates"),de("rl").onclick=()=>Tn(cn.online?"online":"play")}}function Jm(n){ge.team=[n,...ge.team.filter(e=>e!==n)].slice(0,3),Ss(),kt.click(),Mi&&jt.emit("pick",n)}function Tn(n){Lt=n,n!=="reveal"&&n!=="crates"&&(St=null);for(let e of["panel","head","credit","shade"])de(e).hidden=!1;de("reel").hidden=!0,de("hud").hidden=!0,de("body").scrollTop=0,Ms(),Sa()}document.querySelectorAll("#tabs button").forEach(n=>n.onclick=()=>{Lt==="boot"||St&&St.st!=="done"||(kt.click(),St=null,n.dataset.t==="locker"&&ge.team[0]&&(Ni=ge.team[0]),Tn(n.dataset.t))});var gM=["Low","Medium","High"],xM=["Simple lighting, no background blur, thinner fur. The fastest.","Background blur and soft shading, with lighter fur and shadows.","Full fur, the sharpest shadows and the thickest trees."];function _s(){ge.opt={...lt},Ss()}function Ko(n){try{n?localStorage.setItem("mascotball-gfx",1):localStorage.removeItem("mascotball-gfx")}catch{}}var Km;function Rf(n,e){let t=n!==Ut.q;Ut.q=n,Ut.scale=e,Ut.auto=lt.auto,Ut.n=Ut.slow=0;let[i,s]=Ut.pixels(e);clearTimeout(Km),i*s>9e6?(Ko(1),Km=setTimeout(()=>Ko(0),6e3)):Ko(0),Ut.size(mn,qn),t&&(Qo.detail(n),je?zf(je,!!st):Sa())}var Cf=(n,e,t)=>`<label class="sw" for="o-${n}"><span>${e}<small>${t}</small></span><input type="checkbox" role="switch" id="o-${n}" ${lt[n]?"checked":""}></label>`;function Pf(n){let[e,t,i]=Ut.pixels(n);return`<b>${n.toFixed(1)}x</b> ${e} \xD7 ${t} pixels${i?", the most allowed here":""}`}function el(){let n=bs?document.activeElement?.id:"";bs=!0;let e=Ut.q,t=Math.round(Ut.scale*10)/10,i=de("overB"),s=i.scrollTop;de("over").classList.add("clear"),de("over").hidden=!1,i.innerHTML=`<h2>Settings</h2><h3>Graphics</h3><div class="row"><span>Quality</span><div class="seg" id="o-q">${[2,1,0].map(a=>`<button id="q-${a}" data-q="${a}" aria-pressed="${a===e}">${gM[a]}</button>`).join("")}</div><p class="note" style="margin-top:6px">${xM[e]}</p></div>
  <div class="row"><label for="o-scale">Resolution scale</label><input type="range" id="o-scale" min="0.5" max="2" step="0.1" value="${t}"><div class="ends"><span>0.5x</span><span id="o-st">${Pf(t)}</span><span>2.0x</span></div></div>
  ${Cf("auto","Lower graphics if the game lags","Turns off when you pick your own graphics")}${Cf("fps","Show frame rate","")}<h3>Game</h3><div class="row"><label for="o-vol">Volume <span id="o-vt">${Math.round(lt.vol*100)}%</span></label><input type="range" id="o-vol" min="0" max="1" step="0.05" value="${lt.vol}"></div>${Cf("shake","Camera shake","On dunks and big hits")}<button class="go" id="o-done">Done</button><button class="alt" id="o-def" style="margin-top:10px">Reset to defaults</button>`,i.scrollTop=s,de("o-q").onclick=a=>{let o=a.target.closest("button");o&&(lt.q=+o.dataset.q,lt.scale=Ut.scale,lt.auto=!1,_s(),kt.click(),Rf(lt.q,lt.scale),el())};let r=de("o-scale");r.oninput=()=>de("o-st").innerHTML=Pf(+r.value),r.onchange=()=>{de("o-st").innerHTML=Pf(+r.value),lt.scale=+r.value,lt.q=Ut.q,lt.auto=!1,_s(),Rf(lt.q,lt.scale),de("o-auto").checked=!1},de("o-auto").onchange=a=>{lt.auto=Ut.auto=a.target.checked,Ut.n=Ut.slow=0,_s()},de("o-fps").onchange=a=>{lt.fps=a.target.checked,_s(),Df()},de("o-shake").onchange=a=>{lt.shake=a.target.checked,_s()},de("o-vol").oninput=a=>{lt.vol=+a.target.value,ys&&(ys.gain.value=lt.vol),de("o-vt").textContent=Math.round(lt.vol*100)+"%",_s()},de("o-vol").onchange=()=>kt.bounce(4),de("o-done").onclick=o0,de("o-def").onclick=()=>{lt={...Jo},_s(),ys&&(ys.gain.value=lt.vol),Df(),Rf(lt.q,lt.scale),el()},(n&&de(n)||de("q-"+e)).focus({preventScroll:!0})}function o0(){bs=!1,de("over").classList.remove("clear"),je&&Ki?tl(Uf[0],Uf[1]):(de("over").hidden=!0,de("gear").focus())}function Df(){de("fps").hidden=!lt.fps}de("gear").onclick=()=>{Lt!=="boot"&&(kt.click(),el())};addEventListener("keydown",n=>{bs&&n.code==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),o0())});de("gl").addEventListener("webglcontextlost",()=>{lt={...lt,q:1,scale:yh?.6:1,auto:!0},_s(),Ko(0),bs=!1,de("over").classList.remove("clear"),de("over").hidden=!1,de("overB").innerHTML='<h2>Graphics stopped</h2><p>Those settings were too much for this device, so they are back to Medium at a safe resolution. Reload the page to carry on. Your mascots and coins are saved.</p><button class="go" id="rl2">Reload</button>',de("rl2").onclick=()=>location.reload()});de("mute").onclick=()=>{Ea=ge.muted=!Ea,Ss(),Lt!=="boot"&&Ms()};var Nf=n=>{let e=Rn()*100,t=0;for(;e>=n[t]&&t<3;)e-=n[t++];return fa[t]};function jm(){let n=Lf[ge.crate],e=!1;if(ge.crate==="street"&&ge.free>0)ge.free--,e=!0;else if(ge.coins>=n.price)ge.coins-=n.price;else return;let t=Nf(n.o),i=Vi.filter(l=>l.rar===t);e&&(i=i.filter(l=>!ge.own[l.id])),i.length||(i=Vi.filter(l=>!ge.own[l.id]&&l.rar!=="legend"));let s=If(i).id,r;if(!ge.own[s])ge.own[s]=1,r="New mascot",ge.team.length<3&&ge.team.push(s);else if(ge.own[s]<5)ge.own[s]++,r=`Up to level ${ge.own[s]}`;else{let l=n.price/2;ge.coins+=l,r=`Already level 5, so you get ${l} coins back`}Ss();let a=vh?10:34,o=Array.from({length:a+8},()=>If(Vi.filter(l=>l.rar===Nf(n.o))||Vi)?.id||"nugget");o[a]=s,de("strip").innerHTML=o.map(l=>kf(l,`style="--c:${Xs[$n[l].rar][1]}"`)).join(""),de("strip").style.transform="translateX(0)",de("reel").hidden=!1,St={id:s,msg:r,st:"spin",t:0,d:vh?1:3.6,end:a*100+46+(Rn()-.5)*60,c:0},Of(),Ms()}function _M(){let n=fa.indexOf($n[St.id].rar);St.st="done",Tn("reveal");for(let e=0;e<34;e++)Yt.n.emit(Qi+(Rn()-.5)*1.4,.2+Rn()*3,.2,{c:[.86,.86,.84],al:.55,vz:2.4+Rn()*2,v:1,life:1.5,s0:.3,s1:1.5,drag:1.6});n>1&&Yt.spark(Qi,2,.5,n>2?[4,2.4,.6]:[2.4,.9,3],50,6),js=.2+n*.28,Ks=.25,kt.crate(),kt.win(n),de("again").focus({preventScroll:!0})}de("gl").onclick=()=>{St&&St.st==="spin"&&(St.t=Math.max(St.t,St.d-.35))};var Qm={solo:[["A D or arrows","Move"],["Space, W or up","Jump"],["J or Z","Hold to aim and release in the green. Steals on defence. Dunks near the hoop"],["K or X","Pass, or switch player"],["L or C","Use your power"]],duo:[["Blue: A D W","Move and jump"],["F, G, H","Shoot or steal, pass, power"],["Red: arrows","Move and jump"],[", . /","Shoot or steal, pass, power"]]},vM=[["Arrows","Move"],["Shoot","Hold, then release in the green. Press near the hoop to dunk"],["Steal","Same button when you are defending"],["Power","Tap when the button is full"]],l0=()=>document.body.classList.contains("touch");function c0(){for(let n of["panel","head","credit","shade","reel"])de(n).hidden=!0;de("hud").hidden=!1,ji[0]={},ji[1]={},document.activeElement?.blur()}function e0(){let n=ge.team.slice(0,ge.size),e=Vi.filter(r=>!n.includes(r.id)),t=[],i={star:[10,30,35,25],pro:[30,40,20,10]}[ge.foe]||[60,30,8,2];for(;t.length<ge.size;){let r=Nf(i),a=e.filter(o=>o.rar===r&&!t.includes(o.id));a.length&&t.push(If(a).id)}Lt="match",c0();let s=ge.foe==="friend";je=rf({teams:[n.map(r=>({id:r,lvl:ge.own[r]||1})),t.map(r=>({id:r,lvl:s?2:da[ge.foe].lvl}))],foe:ge.foe,len:ge.len,ctl:[ji[0],s?ji[1]:null]}),zf(je),gh=0,de("bPass").hidden=ge.size<2,de("padR").hidden=s,(!ge.seen||s)&&(ge.seen=1,Ss(),tl("How to play","Tip off"))}var Uf=["Paused","Keep playing"];function tl(n="Paused",e="Keep playing"){if(!je)return;Ki=!0,Uf=[n,e];let t=je.teams.map(i=>i.map(s=>`<b>${s.m.name}</b>: ${s.m.pow.toLowerCase()}`).join("<br>"));de("overB").innerHTML=`<h2>${st?"Menu":n}</h2><div class="keysl">${(!st&&ge.foe==="friend"?Qm.duo:l0()?vM:Qm.solo).map(i=>`<b>${i[0]}</b><span>${i[1]}</span>`).join("")}</div><p>Blue, scoring to the right<br>${t[0]}</p><p>Red, scoring to the left<br>${t[1]}</p><button class="go" id="res">${e}</button><div class="two"><button class="alt" id="pset">Settings</button><button class="alt" id="quit">Leave match</button></div>`,de("over").hidden=!1,de("res").onclick=Ff,de("pset").onclick=()=>{kt.click(),el()},de("quit").onclick=()=>{Ff();let i=st;jo(),i?(jt.emit("leave"),Mi=null,Tn("online")):Tn("play")},de("res").focus()}function Ff(){bs=!1,de("over").classList.remove("clear"),de("over").hidden=!0,Ki=!1;for(let n of ji)for(let e in n)delete n[e];document.activeElement?.blur()}function jo(){bs=!1,de("over").classList.remove("clear"),je=null,st=null,bh(Zi),Bf=[]}function yM(){let[n,e]=je.score,t=n>e,i=ge.foe==="friend",s=bm(je),r=i?40:Math.round(je.D.win*(t?1:.4)+n*4);ge.coins+=r,i||(t?ge.w++:ge.l++),Ss(),cn={sc:[n,e],won:t,fr:i,earn:r,win:t?0:1,mvp:{id:s.m.id,pts:s.pts,blk:s.blk,ste:s.ste},ids:je.teams[t?0:1].map(a=>a.m.id)},jo(),t&&kt.win(3),js=t?1:0,Tn("result")}de("pause").onclick=()=>tl();addEventListener("blur",()=>{for(let n of ji)for(let e of["l","r","jump"])n[e]=!1});document.addEventListener("visibilitychange",()=>{document.hidden&&je&&!Ki&&!st&&tl()});var jt=null,Mi=null,Js="",Sh=0,MM=(n,e,t)=>jt.volatile?jt.emit("k",n,e?1:0,t):0;function bM(){if(jt)return;jt=window.io({transports:["websocket","polling"]});let n=()=>{if(Lt==="online"){let e=document.activeElement?.id;Ms(),e&&de(e)?.focus()}};jt.on("connect",()=>{Js="",n()}),jt.on("disconnect",()=>{Mi=null,Js="Lost the connection to the server. Trying again.",st?(jo(),de("over").hidden=!0,Ki=!1,Tn("online")):n()}),jt.on("connect_error",()=>{Js="The game server is not answering. Trying again.",n()}),jt.on("err",e=>{Js=e,n()}),jt.on("room",e=>{Mi=e,Js="",n()}),jt.on("begin",e=>{Lt="match",St=null,c0(),bs=!1,de("over").classList.remove("clear"),de("over").hidden=!0,Ki=!1,je=rf({teams:e.teams,foe:"pro",len:e.len}),je.ev=[],st={you:e.you,buf:[],px:null},zf(je,!0),de("bPass").hidden=e.teams[0].length<2,de("padR").hidden=!1}),jt.on("s",e=>{if(!st||!je)return;e.at=performance.now(),st.buf.push(e),st.buf.length>30&&st.buf.shift();let t=e.ev;e.ev=[],je.ev.push(...t)}),jt.on("end",e=>{if(!st)return;let t=je.pl[st.you],i=e.sc[t.team]>e.sc[1-t.team],s=Math.round((i?180:70)+e.sc[t.team]*3),r=e.sc[0]>e.sc[1]?0:1;ge.coins+=s,i?ge.w++:ge.l++,Ss(),cn={online:1,sc:e.sc,won:i,win:r,earn:s,mvp:e.mvp,ids:je.teams[r].map(a=>a.m.id)},jo(),de("over").hidden=!0,Ki=!1,js=i?1:0,i&&kt.win(3),Tn("result")}),jt.on("closed",e=>{Mi=null,Js=e,st?(jo(),Tn("online")):n()})}function SM(n){let e=st.buf;if(!e.length)return;let t=performance.now()-80,i=e.length-1;for(;i>0&&e[i].at>t;)i--;let s=e[i],r=e[i+1]||s,a=r===s?0:jn((t-s.at)/Math.max(1,r.at-s.at),0,1),o=e[e.length-1];Sm(je,a>.5?r:s),je.pl.forEach((y,m)=>{y.x=An(s.p[m][0],r.p[m][0],a),y.y=An(s.p[m][1],r.p[m][1],a),s.p[m][13]<=r.p[m][13]&&(y.dr=An(s.p[m][13],r.p[m][13],a))}),Math.abs(r.b[0]-s.b[0])<3&&(je.b.x=An(s.b[0],r.b[0],a),je.b.y=An(s.b[1],r.b[1],a));let l=je.pl[st.you],c=ji[0],h=o.p[st.you],u=je.ph==="play"&&!l.stun&&!l.dunk&&!l.fx.slide&&!l.fx.ram;if(st.px==null||!u||Math.abs(st.px-h[0])>2.2){st.px=l.x,st.vx=l.vx;return}let f=(4.7+l.m.st[0]*.33+.33)*(je.b.own===l?.93:1)*(l.ch?.3:1)*(l.ink?.3:1),d=(c.r?1:0)-(c.l?1:0);st.vx+=jn(d*f-st.vx,-(l.gnd?42:20)*n,(l.gnd?42:20)*n),st.px=jn(st.px+st.vx*n,-ds,ds),st.px+=(h[0]+h[2]*.05-st.px)*(1-Math.exp(-5*n));let p=st.px-l.x;l.x=st.px,l.vx=st.vx,d&&!l.ch&&(l.face=d),je.b.own===l&&(je.b.x+=p),l.ch&&c.act&&Sh&&(l.chT=(performance.now()-Sh)/1e3)}function EM(n){bM();let e=Js?`<p class="err">${Zo(Js)}</p>`:"";if(!Object.keys(ge.own).length){n.innerHTML=`<h2>Play real people</h2><p>You need a mascot first. You have ${ge.free} free crates waiting.</p><button class="go" id="first">Go to the crates</button>`,de("first").onclick=()=>Tn("crates");return}if(Mi){let r=Mi,a=o=>Array.from({length:r.size},(l,c)=>{let h=r.players.filter(u=>u.team===o)[c];return`<div style="--c:${o?"#b3222c":"#1c4aa8"}">${h?kf(h.id):""}<span>${h?Zo(h.name)+(h.you?" (you)":""):"Open spot"}<small>${h?$n[h.id].name:"computer fills in"}</small></span></div>`}).join("");n.innerHTML=`${e}<h2>${r.pub?"Finding players":"Private room"}</h2>${r.pub?"":`<p>Send friends this code:</p><p class="cn code">${r.code}</p>`}<div class="slots"><div style="all:unset;display:grid;gap:8px;align-content:start">${a(0)}</div><div style="all:unset;display:grid;gap:8px;align-content:start">${a(1)}</div></div>${r.starts!=null?`<p><b>Tip-off in <span id="cd">${r.starts}</span> seconds.</b></p>`:""}${r.host?`<button class="go" id="ns">${r.players.length<r.size*2?"Start with computer players":"Start the game"}</button>`:"<p>Waiting for the host to start.</p>"}<div class="two"><button class="alt" id="sw">Switch side</button><button class="alt" id="lv">Leave</button></div><p class="note">You play as your starter. Change it in the Locker.</p>`,r.host&&(de("ns").onclick=()=>jt.emit("start")),de("sw").onclick=()=>jt.emit("side"),de("lv").onclick=()=>{jt.emit("leave"),Mi=null,Ms()};return}let t=jt.connected;n.innerHTML=`${e}<h2>Play real people</h2><label for="nick">Your name</label><input id="nick" maxlength="14" autocomplete="nickname" value="${Zo(ge.name)}" placeholder="Player">${_h("osize","Game size",[[1,"1 v 1"],[2,"2 v 2"],[3,"3 v 3"]],ge.osize)}<button class="go" id="quick" ${t?"":"disabled"}>${t?"Find a game":"Connecting"}</button><button class="alt" id="mk" style="margin:10px 0 14px" ${t?"":"disabled"}>Make a private room</button><label for="jc">Have a room code?</label><div class="join"><input id="jc" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="Code"><button class="alt" id="jn" ${t?"":"disabled"}>Join</button></div>`;let i=()=>(ge.name=de("nick").value.trim().slice(0,14),Ss(),{name:ge.name,id:ge.team[0],size:ge.osize});de("nick").onchange=i,a0(n),de("quick").onclick=()=>jt.emit("quick",i()),de("mk").onclick=()=>jt.emit("create",i());let s=()=>jt.emit("join",{...i(),code:de("jc").value});de("jn").onclick=s,de("jc").onkeydown=r=>r.key==="Enter"&&s()}setInterval(()=>{let n=de("cd");n&&Mi&&Mi.starts>0&&(n.textContent=--Mi.starts)},1e3);var wM={KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyW:"jump",ArrowUp:"jump",Space:"jump",KeyJ:"act",KeyZ:"act",KeyK:"pass",KeyX:"pass",KeyL:"power",KeyC:"power"},TM=[{KeyA:"l",KeyD:"r",KeyW:"jump",Space:"jump",KeyF:"act",KeyG:"pass",KeyH:"power"},{ArrowLeft:"l",ArrowRight:"r",ArrowUp:"jump",Comma:"act",Period:"pass",Slash:"power"}];function Rr(n,e,t){let i=ji[n][e];if(!st)return ym(ji[n],e,t);ji[0][e]=t,!!i!=!!t&&(e==="act"&&t&&(Sh=performance.now()),MM(e,t,e==="act"&&!t?Math.round(performance.now()-Sh)/1e3:void 0))}function h0(n,e){if(!(!je||n.ctrlKey||n.metaKey)){if(e&&(n.code==="Escape"||n.code==="KeyP")){n.preventDefault(),Ki?Ff():tl();return}Ki||((!st&&ge.foe==="friend"?TM:[wM]).forEach((t,i)=>{let s=t[n.code];s&&(n.preventDefault(),n.repeat||Rr(i,s,e))}),e&&l0()&&Hf(!1))}}addEventListener("keydown",n=>h0(n,!0));addEventListener("keyup",n=>h0(n,!1));var Hf=n=>{document.body.classList.toggle("touch",n),document.body.classList.toggle("keys",!n)};Hf(matchMedia("(pointer:coarse)").matches);addEventListener("touchstart",()=>Hf(!0),{passive:!0});Object.entries({bJump:"jump",bShoot:"act",bPass:"pass",bPower:"power"}).forEach(([n,e])=>{let t=de(n),i=()=>{t.classList.remove("dn"),Rr(0,e,!1)};t.tabIndex=-1,t.addEventListener("pointerdown",s=>{s.preventDefault(),t.classList.add("dn");try{t.setPointerCapture(s.pointerId)}catch{}Rr(0,e,!0)}),["pointerup","pointercancel","lostpointercapture"].forEach(s=>t.addEventListener(s,i)),t.addEventListener("contextmenu",s=>s.preventDefault())});{let n=de("padL"),e=s=>{let r=n.getBoundingClientRect(),a=s.clientX>r.left+r.width/2;Rr(0,"l",!a),Rr(0,"r",a),de("bL").classList.toggle("dn",!a),de("bR").classList.toggle("dn",a)},t=()=>{Rr(0,"l",!1),Rr(0,"r",!1),de("bL").classList.remove("dn"),de("bR").classList.remove("dn")};de("bL").tabIndex=de("bR").tabIndex=-1;let i=!1;n.addEventListener("pointerdown",s=>{s.preventDefault(),i=!0;try{n.setPointerCapture(s.pointerId)}catch{}e(s)}),n.addEventListener("pointermove",s=>i&&e(s)),["pointerup","pointercancel","lostpointercapture"].forEach(s=>n.addEventListener(s,()=>{i=!1,t()})),n.addEventListener("contextmenu",s=>s.preventDefault())}async function t0(n){try{Vm(JSON.parse(localStorage.getItem("mascotball-v2")))}catch{}Vm(n&&n.sv),Ea=ge.muted,lt={...Jo,...ge.opt||{}},lt.q=[0,1,2].includes(lt.q)?lt.q:Jo.q,lt.scale=jn(+lt.scale||Jo.scale,.5,2),lt.vol=jn(+lt.vol,0,1);try{localStorage.getItem("mascotball-gfx")&&(lt={...lt,q:1,scale:yh?.6:1,auto:!0},_s(),Ko(0))}catch{}Df(),await new Promise(t=>setTimeout(t,40)),await Promise.race([document.fonts?.load('800 40px "Barlow Condensed"').catch(()=>{}),new Promise(t=>setTimeout(t,1500))]);let e=new URLSearchParams(location.search).get("q");try{Ut=new fh(de("gl"),e?+e:lt.q,lt.scale,lt.auto)}catch{de("body").innerHTML="<h2>3D is switched off</h2><p>Mascotball needs WebGL. Turn on hardware acceleration in your browser settings, or open this page in another browser.</p>";return}Ma=new gi,en=new bn(27,1,.5,400),en.position.set(Qi,1.8,12),xh=new uo(1,3);{let t=xh.attributes.position;for(let i=0;i<t.count;i++){tn.fromBufferAttribute(t,i);let s=Math.max(Math.abs(tn.x),Math.abs(tn.y),Math.abs(tn.z)),r=1/An(1,s,.8)*(.95+.07*fi(tn.x*9+tn.y*7)*fi(tn.z*8));t.setXYZ(i,tn.x*r*.72,tn.y*r*1.5,tn.z*r*.62)}xh.computeVertexNormals()}i0=Jn("#b8384a",.35,{clearcoat:.6}),Qo=zm(Ut.gl,Ma,Ut.q),Yt=new ph(Ma),Ji=Hm(Wi),Ar=new wt,Zi=new wt,Ma.add(Ar,Zi),Xm(),addEventListener("resize",Xm),window.io&&(de("t-online").hidden=!1),Tn("play"),s0(1,!0),requestAnimationFrame(r0),setTimeout(oM,600)}window.claude?.hot?.snapshot?.(()=>({sv:ge}));window.mascotball={get M(){return je},get view(){return Ut},get room(){return Mi},get net(){return st}};window.claude?.hot?.ready?window.claude.hot.ready(t0):t0(window.claude?.hot?.data??{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
