(()=>{var Gp=0,ff=1,Vp=2;var Jr=1,Wp=2,$o=3,vs=0,Pn=1,an=2,Kr=0,Mr=1,ol=2,df=3,pf=4,Xp=5;var jr=100,qp=101,$p=102,Yp=103,Zp=104,Jp=200,Kp=201,jp=202,Qp=203,mf=204,gf=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,om=212,am=213,lm=214,yc=0,Mc=1,bc=2,No=3,Sc=4,wc=5,Ec=6,Tc=7,Qc=0,cm=1,hm=2,_s=0,xf=1,vf=2,_f=3,Qr=4,yf=5,Mf=6,bf=7,ju="attached",um="detached",Sf=300,eo=301,Yo=302,eh=303,th=304,rs=1e3,ds=1001,Ac=1002,On=1003,fm=1004;var al=1005;var Xn=1006,nh=1007;var Xs=1008;var mi=1009,wf=1010,Ef=1011,Zo=1012,ih=1013,Ei=1014,Ti=1015,Ai=1016,sh=1017,rh=1018,to=1020,Tf=35902,Af=35899,Rf=1021,Cf=1022,Hi=1023,Ws=1026,qs=1027,oh=1028,ah=1029,br=1030,lh=1031;var ch=1033,ll=33776,cl=33777,hl=33778,ul=33779,hh=35840,uh=35841,fh=35842,dh=35843,ph=36196,mh=37492,gh=37496,xh=37488,vh=37489,fl=37490,_h=37491,yh=37808,Mh=37809,bh=37810,Sh=37811,wh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Lh=37820,Dh=37821,Nh=36492,Uh=36494,Fh=36495,kh=36283,Oh=36284,dl=36285,Bh=36286;var Ea=2300,Rc=2301,vc=2302,Qu=2303,ef=2400,tf=2401,nf=2402;var dm=3200;var pl=0,pm=1,$s="",ri="srgb",Ta="srgb-linear",Aa="linear",Vt="srgb";var _c=7680;var mm=519,gm=512,xm=513,vm=514,Pf=515,_m=516,ym=517,If=518,Lf=519,Mm=35044;var Df="300 es",Fi=2e3,Uo=2001;function zg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bm(){let n=Ra("canvas");return n.style.display="block",n}var ip={},Fo=null;function Nf(...n){let e="THREE."+n.shift();Fo?Fo("log",e,...n):console.log(e,...n)}function Sm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ot(...n){n=Sm(n);let e="THREE."+n.shift();if(Fo)Fo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=Sm(n);let e="THREE."+n.shift();if(Fo)Fo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vr(...n){let e=n.join(" ");e in ip||(ip[e]=!0,ot(...n))}function wm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Em={[yc]:yc,[bc]:Ec,[Sc]:Sc,[No]:wc,[Mc]:Mc,[Ec]:bc,[Tc]:Tc,[wc]:No},ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,Ma=Math.PI/180,ko=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function Uf(n,e){return(n%e+e)%e}function Gg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vg(n,e,t){return n!==e?(t-n)/(e-n):0}function ba(n,e,t){return(1-t)*n+t*e}function Wg(n,e,t,i){return ba(n,e,1-Math.exp(-t*i))}function Xg(n,e=1){return e-Math.abs(Uf(n,e*2)-e)}function qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zg(n,e){return n+Math.random()*(e-n)}function Jg(n){return n*(.5-Math.random())}function Kg(n){n!==void 0&&(sp=n);let e=sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(n){return n*Ma}function Qg(n){return n*ko}function e1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function t1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ff(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*h,a*l);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tm(n,e){if(e.constructor===Float32Array)return n;let t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Am(n,e){if(e.constructor===Float32Array)return n;let t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var zh={DEG2RAD:Ma,RAD2DEG:ko,generateUUID:Sr,clamp:Tt,euclideanModulo:Uf,mapLinear:Gg,inverseLerp:Vg,lerp:ba,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:$g,randInt:Yg,randFloat:Zg,randFloatSpread:Jg,seededRandom:Kg,degToRad:jg,radToDeg:Qg,isPowerOfTwo:e1,ceilPowerOfTwo:t1,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:n1,normalize:Am,denormalize:Tm},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+y*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+y*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Au.copy(this).projectOnVector(e),this.sub(Au)}reflect(e){return this.sub(Au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new U,rp=new oi,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],g=s[3],m=s[6],x=s[1],M=s[4],v=s[7],w=s[2],E=s[5],_=s[8];return r[0]=o*y+a*x+c*w,r[3]=o*g+a*M+c*E,r[6]=o*m+a*v+c*_,r[1]=l*y+h*x+u*w,r[4]=l*g+h*M+u*E,r[7]=l*m+h*v+u*_,r[2]=f*y+d*x+p*w,r[5]=f*g+d*M+p*E,r[8]=f*m+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new dt,op=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=Do(s.r),s.g=Do(s.g),s.b=Do(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}var It=i1();function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _o,Cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_o===void 0&&(_o=Ra("canvas")),_o.width=e.width,_o.height=e.height;let s=_o.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_o}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s1=0,Oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cu(s[o].image)):r.push(Cu(s[o]))}else r=Cu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var r1=0,Pu=new U,ai=class n extends ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ds,s=ds,r=Xn,o=Xs,a=Hi,c=mi,l=n.DEFAULT_ANISOTROPY,h=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Sr(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Sf;ai.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,w=(m+1)/2,E=(h+f)/4,_=(u+y)/4,S=(p+g)/4;return M>v&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=_/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,p,y,g)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/yo.setFromMatrixColumn(e,0).length(),r=1/yo.setFromMatrixColumn(e,1).length(),o=1/yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),cr.crossVectors(i,yi),cr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),cr.crossVectors(i,yi)),cr.normalize(),ql.crossVectors(yi,cr),s[0]=cr.x,s[4]=ql.x,s[8]=yi.x,s[1]=cr.y,s[5]=ql.y,s[9]=yi.y,s[2]=cr.z,s[6]=ql.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],g=i[10],m=i[14],x=i[3],M=i[7],v=i[11],w=i[15],E=s[0],_=s[4],S=s[8],C=s[12],b=s[1],R=s[5],L=s[9],k=s[13],P=s[2],G=s[6],H=s[10],V=s[14],z=s[3],F=s[7],X=s[11],$=s[15];return r[0]=o*E+a*b+c*P+l*z,r[4]=o*_+a*R+c*G+l*F,r[8]=o*S+a*L+c*H+l*X,r[12]=o*C+a*k+c*V+l*$,r[1]=h*E+u*b+f*P+d*z,r[5]=h*_+u*R+f*G+d*F,r[9]=h*S+u*L+f*H+d*X,r[13]=h*C+u*k+f*V+d*$,r[2]=p*E+y*b+g*P+m*z,r[6]=p*_+y*R+g*G+m*F,r[10]=p*S+y*L+g*H+m*X,r[14]=p*C+y*k+g*V+m*$,r[3]=x*E+M*b+v*P+w*z,r[7]=x*_+M*R+v*G+w*F,r[11]=x*S+M*L+v*H+w*X,r[15]=x*C+M*k+v*V+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],x=c*d-l*f,M=a*d-l*u,v=a*f-c*u,w=o*d-l*h,E=o*f-c*h,_=o*u-a*h;return t*(y*x-g*M+m*v)-i*(p*x-g*w+m*E)+s*(p*M-y*w+m*_)-r*(p*v-y*E+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],x=t*a-i*o,M=t*c-s*o,v=t*l-r*o,w=i*c-s*a,E=i*l-r*a,_=s*l-r*c,S=h*y-u*p,C=h*g-f*p,b=h*m-d*p,R=u*g-f*y,L=u*m-d*y,k=f*m-d*g,P=x*k-M*L+v*R+w*b-E*C+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return e[0]=(a*k-c*L+l*R)*G,e[1]=(s*L-i*k-r*R)*G,e[2]=(y*_-g*E+m*w)*G,e[3]=(f*E-u*_-d*w)*G,e[4]=(c*b-o*k-l*C)*G,e[5]=(t*k-s*b+r*C)*G,e[6]=(g*v-p*_-m*M)*G,e[7]=(h*_-f*v+d*M)*G,e[8]=(o*L-a*b+l*S)*G,e[9]=(i*b-t*L-r*S)*G,e[10]=(p*E-y*v+m*x)*G,e[11]=(u*v-h*E-d*x)*G,e[12]=(a*C-o*R-c*S)*G,e[13]=(t*R-i*C+s*S)*G,e[14]=(y*M-p*w-g*x)*G,e[15]=(h*w-u*M+f*x)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,y=o*h,g=o*u,m=a*u,x=c*l,M=c*h,v=c*u,w=i.x,E=i.y,_=i.z;return s[0]=(1-(y+m))*w,s[1]=(d+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+m))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(p+M)*_,s[9]=(g-x)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=yo.set(s[0],s[1],s[2]).length(),a=yo.set(s[4],s[5],s[6]).length(),c=yo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let l=1/o,h=1/a,u=1/c;return ts.elements[0]*=l,ts.elements[1]*=l,ts.elements[2]*=l,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=u,ts.elements[9]*=u,ts.elements[10]*=u,t.setFromRotationMatrix(ts),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Fi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===Fi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Uo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===Fi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Uo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},yo=new U,ts=new vt,o1=new U(0,0,0),a1=new U(1,1,1),cr=new U,ql=new U,yi=new U,lp=new vt,cp=new oi,ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,hp=new U,Mo=new oi,Os=new vt,$l=new U,da=new U,c1=new U,h1=new oi,up=new U(1,0,0),fp=new U(0,1,0),dp=new U(0,0,1),pp={type:"added"},u1={type:"removed"},bo={type:"childadded",child:null},Iu={type:"childremoved",child:null},Yt=class n extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new ki,i=new oi,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new dt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(fp,e)}rotateZ(e){return this.rotateOnAxis(dp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(fp,e)}translateZ(e){return this.translateOnAxis(dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$l.copy(e):$l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(da,$l,this.up):Os.lookAt($l,da,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(Os),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),bo.child=e,this.dispatchEvent(bo),bo.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),bo.child=e,this.dispatchEvent(bo),bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new U(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Lu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=It.workingColorSpace){if(e=Uf(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Lu(o,r,e+1/3),this.g=Lu(o,r,e),this.b=Lu(o,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=ri){function i(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=Rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return It.workingToColorSpace(ei.copy(this),e),Math.round(Tt(ei.r*255,0,255))*65536+Math.round(Tt(ei.g*255,0,255))*256+Math.round(Tt(ei.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=ri){It.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(Yl);let i=ba(hr.h,Yl.h,t),s=ba(hr.s,Yl.s,t),r=ba(hr.l,Yl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new We;We.NAMES=Rm;var Ia=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oi=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=new U,Bs=new U,Du=new U,zs=new U,So=new U,wo=new U,mp=new U,Nu=new U,Uu=new U,Fu=new U,ku=new $t,Ou=new $t,Bu=new $t,pr=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ns.subVectors(e,t),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ns.subVectors(s,t),Bs.subVectors(i,t),Du.subVectors(e,t);let o=ns.dot(ns),a=ns.dot(Bs),c=ns.dot(Du),l=Bs.dot(Bs),h=Bs.dot(Du),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zs.x),c.addScaledVector(o,zs.y),c.addScaledVector(a,zs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return ku.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),ku.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,i),Bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ku,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(e,t,i,s){return ns.subVectors(i,t),Bs.subVectors(e,t),ns.cross(Bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),ns.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,i),wo.subVectors(r,i),Nu.subVectors(e,i);let c=So.dot(Nu),l=wo.dot(Nu);if(c<=0&&l<=0)return t.copy(i);Uu.subVectors(e,s);let h=So.dot(Uu),u=wo.dot(Uu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(So,o);Fu.subVectors(e,r);let d=So.dot(Fu),p=wo.dot(Fu);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(wo,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return mp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(mp,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(So,o).addScaledVector(wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},os=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(is.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(is.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=is.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(e.matrixWorld),this.expandByPoint(is);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,is),is.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Jl.subVectors(this.max,pa),Eo.subVectors(e.a,pa),To.subVectors(e.b,pa),Ao.subVectors(e.c,pa),ur.subVectors(To,Eo),fr.subVectors(Ao,To),Or.subVectors(Eo,Ao);let t=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Or.z,Or.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Or.z,0,-Or.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Or.y,Or.x,0];return!zu(t,Eo,To,Ao,Jl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,Eo,To,Ao,Jl))?!1:(Kl.crossVectors(ur,fr),t=[Kl.x,Kl.y,Kl.z],zu(t,Eo,To,Ao,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,is).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(is).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hs=[new U,new U,new U,new U,new U,new U,new U,new U],is=new U,Zl=new os,Eo=new U,To=new U,Ao=new U,ur=new U,fr=new U,Or=new U,pa=new U,Jl=new U,Kl=new U,Br=new U;function zu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Br.fromArray(n,r);let a=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),c=e.dot(Br),l=t.dot(Br),h=i.dot(Br);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Tn=new U,jl=new Me,d1=0,Zt=class extends ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mm,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?kf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.array)}};var La=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},p1=new os,ma=new U,Hu=new U,bi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Hu)),this.expandByPoint(ma.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,Ui=new vt,Gu=new Yt,Ro=new U,Mi=new os,ga=new os,kn=new U,Wt=class n extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zg(e)?Da:La)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return Gu.lookAt(e),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(Mi.min,ga.min),Mi.expandByPoint(kn),kn.addVectors(Mi.max,ga.max),Mi.expandByPoint(kn)):(Mi.expandByPoint(ga.min),Mi.expandByPoint(ga.max))}Mi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)kn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kn.fromBufferAttribute(a,l),c&&(Ro.fromBufferAttribute(e,l),kn.add(Ro)),s=Math.max(s,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;let h=new U,u=new U,f=new U,d=new Me,p=new Me,y=new Me,g=new U,m=new U;function x(C,b,R){l[C]=l[b]=l[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),y.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let L=1/(p.x*y.y-y.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(L),a[C].add(g),a[b].add(g),a[R].add(g),c[C].add(m),c[b].add(m),c[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){let R=M[C],L=R.start,k=R.count;for(let P=L,G=L+k;P<G;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new U,w=new U,E=new U,_=new U;function S(C){E.fromBufferAttribute(s,C),_.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);let L=w.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,b=i.count;C<b;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Zt(f,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vu=new U,g1=new U,x1=new dt,ss=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vu.subVectors(i,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||x1.getNormalMatrix(e),s=this.coplanarPoint(Vu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v1=0,ms=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Mr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mf,this.blendDst=gf,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ss().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gs=new U,Wu=new U,Ql=new U,ec=new U,zo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wu.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Wu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ql),a=ec.dot(this.direction),c=-ec.dot(Ql),l=ec.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wu).addScaledVector(Ql,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=i.x-o.x,x=i.y-o.y,M=i.z-o.z,v=Math.abs(c),w=Math.abs(l),E=Math.abs(h),_,S,C,b,R,L,k,P,G,H,V,z;if(v>=w&&v>=E?(C=c,L=u,G=p,z=m,c>=0?(_=l,S=h,b=f,R=d,k=y,P=g,H=x,V=M):(_=h,S=l,b=d,R=f,k=g,P=y,H=M,V=x)):w>=E?(C=l,L=f,G=y,z=x,l>=0?(_=h,S=c,b=d,R=u,k=g,P=p,H=M,V=m):(_=c,S=h,b=u,R=d,k=p,P=g,H=m,V=M)):(C=h,L=d,G=g,z=M,h>=0?(_=c,S=l,b=u,R=f,k=p,P=y,H=m,V=x):(_=l,S=c,b=f,R=u,k=y,P=p,H=x,V=m)),C===0)return null;let F=_/C,X=S/C,$=1/C,ge=b-F*L,Ae=R-X*L,Y=k-F*G,xe=P-X*G,Re=H-F*z,Pe=V-X*z,N=Re*xe-Pe*Y,O=ge*Pe-Ae*Re,pe=Y*Ae-xe*ge;if(s){if(N<0||O<0||pe<0)return null}else if((N<0||O<0||pe<0)&&(N>0||O>0||pe>0))return null;let ae=N+O+pe;if(ae===0)return null;let de=$*(N*L+O*G+pe*z);return(ae>0?de<0:de>0)?null:this.at(de/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gp=new vt,zr=new zo,tc=new bi,xp=new U,nc=new U,ic=new U,sc=new U,Xu=new U,rc=new U,vp=new U,oc=new U,_t=class extends Yt{constructor(e=new Wt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xu.fromBufferAttribute(u,e),o?rc.addScaledVector(Xu,h):rc.addScaledVector(Xu.sub(t),h))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(tc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(tc,xp)===null||zr.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),zr.copy(e.ray).applyMatrix4(gp),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){let E=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=ac(this,m,e,i,l,h,u,E,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=ac(this,o,e,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){let E=v,_=v+1,S=v+2;s=ac(this,m,e,i,l,h,u,E,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let x=g,M=g+1,v=g+2;s=ac(this,o,e,i,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function _1(n,e,t,i,s,r,o,a){let c;if(e.side===Pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vs,a),c===null)return null;oc.copy(a),oc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(oc);return l<t.near||l>t.far?null:{distance:l,point:oc.clone(),object:n}}function ac(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,nc),n.getVertexPosition(c,ic),n.getVertexPosition(l,sc);let h=_1(n,e,t,i,nc,ic,sc,vp);if(h){let u=new U;pr.getBarycoord(vp,nc,ic,sc,u),s&&(h.uv=pr.getInterpolatedAttribute(s,a,c,l,u,new Me)),r&&(h.uv1=pr.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=pr.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};pr.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var xa=new $t,_p=new $t,yp=new $t,y1=new $t,Mp=new vt,lc=new U,qu=new bi,bp=new vt,$u=new zo,Na=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new os),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(s),e.ray.intersectsSphere(qu)!==!1&&(bp.copy(s).invert(),$u.copy(e.ray).applyMatrix4(bp),!(this.boundingBox!==null&&$u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;_p.fromBufferAttribute(s.attributes.skinIndex,e),yp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=yp.getComponent(r);if(o!==0){let a=_p.getComponent(r);Mp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(y1.copy(xa).applyMatrix4(Mp),o)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Go=class extends ai{constructor(e=null,t=1,i=1,s,r,o,a,c,l=On,h=On,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new vt,M1=new vt,Ua=class n{constructor(e=[],t=[]){this.uuid=Sr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new vt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:M1;Sp.multiplyMatrices(a,t[r]),Sp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Go(t,e,e,Hi,Ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(ot("Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new vt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},mr=class extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Co=new vt,wp=new vt,cc=[],Ep=new os,b1=new vt,va=new _t,_a=new bi,An=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Ep.copy(e.boundingBox).applyMatrix4(Co),this.boundingBox.union(Ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),_a.copy(e.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),wp.multiplyMatrices(i,Co),va.matrixWorld=wp,va.raycast(e,cc);for(let o=0,a=cc.length;o<a;o++){let c=cc[o];c.instanceId=r,c.object=this,t.push(c)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Go(new Float32Array(s*this.count),s,this.count,oh,Ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new bi,S1=new Me(.5,.5),hc=new U,gr=class{constructor(e=new ss,t=new ss,i=new ss,s=new ss,r=new ss,o=new ss){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],x=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,m-p,w-x).normalize(),s[1].setComponents(l+o,d+h,m+p,w+x).normalize(),s[2].setComponents(l+a,d+u,m+y,w+M).normalize(),s[3].setComponents(l-a,d-u,m-y,w-M).normalize(),i)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,m-g,w-v).normalize();else if(s[4].setComponents(l-c,d-f,m-g,w-v).normalize(),t===Fi)s[5].setComponents(l+c,d+f,m+g,w+v).normalize();else if(t===Uo)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=S1.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tp=new vt,Lc=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gr),i[s].setFromProjectionMatrix(Tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Dc=class extends ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ap=new vt,sf=new zo,uc=new bi,fc=new U,Wr=class extends Yt{constructor(e=new Wt,t=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;Ap.copy(s).invert(),sf.copy(e.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=l.getX(p);fc.fromBufferAttribute(u,g),Rp(fc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)fc.fromBufferAttribute(u,p),Rp(fc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rp(n,e,t,i,s,r,o){let a=sf.distanceSqToPoint(n);if(a<t){let c=new U;sf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fa=class extends ai{constructor(e=[],t=eo,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends ai{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends ai{constructor(e,t,i=Ei,s,r,o,a=On,c=On,l,h=Ws,u=1){if(h!==Ws&&h!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends as{constructor(e,t=Ei,i=eo,s,r,o=On,a=On,c,l=Ws){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},st=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function p(y,g,m,x,M,v,w,E,_,S,C){let b=v/_,R=w/S,L=v/2,k=w/2,P=E/2,G=_+1,H=S+1,V=0,z=0,F=new U;for(let X=0;X<H;X++){let $=X*R-k;for(let ge=0;ge<G;ge++){let Ae=ge*b-L;F[y]=Ae*x,F[g]=$*M,F[m]=P,l.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[m]=E>0?1:-1,h.push(F.x,F.y,F.z),u.push(ge/_),u.push(1-X/S),V+=1}}for(let X=0;X<S;X++)for(let $=0;$<_;$++){let ge=f+$+G*X,Ae=f+$+G*(X+1),Y=f+($+1)+G*(X+1),xe=f+($+1)+G*X;c.push(ge,Ae,xe),c.push(Ae,Y,xe),z+=6}a.addGroup(d,z,C),d+=z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Bi=class n extends Wt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,y=s+1,g=new U,m=new U;for(let x=0;x<=p;x++){let M=0,v=0,w=0,E=0;if(x<=i){let C=x/i,b=C*Math.PI/2;v=-h-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),M=C*u}else if(x<=i+r){let C=(x-i)/r;v=-h+C*t,w=e,E=0,M=u+C*f}else{let C=(x-i-r)/i,b=C*Math.PI/2;v=h+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),M=u+f+C*u}let _=Math.max(0,Math.min(1,M/d)),S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let C=0;C<=s;C++){let b=C/s,R=b*Math.PI*2,L=Math.sin(R),k=Math.cos(R);m.x=-w*k,m.y=v,m.z=w*L,a.push(m.x,m.y,m.z),g.set(-w*k,E,w*L),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+S,_)}if(x>0){let C=(x-1)*y;for(let b=0;b<s;b++){let R=C+b,L=C+b+1,k=x*y+b,P=x*y+b+1;o.push(R,L,k),o.push(L,P,k)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xr=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],g=i/2,m=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function x(){let v=new U,w=new U,E=0,_=(t-e)/i;for(let S=0;S<=r;S++){let C=[],b=S/r,R=b*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,P=k*c+a,G=Math.sin(P),H=Math.cos(P);w.x=R*G,w.y=-b*i+g,w.z=R*H,u.push(w.x,w.y,w.z),v.set(G,_,H).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-b),C.push(p++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let b=y[C][S],R=y[C+1][S],L=y[C+1][S+1],k=y[C][S+1];(e>0||C!==0)&&(h.push(b,R,k),E+=3),(t>0||C!==r-1)&&(h.push(R,L,k),E+=3)}l.addGroup(m,E,0),m+=E}function M(v){let w=p,E=new Me,_=new U,S=0,C=v===!0?e:t,b=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let P=L/s*c+a,G=Math.cos(P),H=Math.sin(P);_.x=C*H,_.y=g*b,_.z=C*G,u.push(_.x,_.y,_.z),f.push(0,b,0),E.x=G*.5+.5,E.y=H*.5*b+.5,d.push(E.x,E.y),p++}for(let L=0;L<s;L++){let k=w+L,P=R+L;v===!0?h.push(P,P+1,k):h.push(P+1,P,k),S+=3}l.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zi=class n extends Mt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class n extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new U,v=new U,w=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],v),d(t[E+2],w),c(M,v,w,x)}function c(x,M,v,w){let E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let C=x.clone().lerp(v,S/E),b=M.clone().lerp(v,S/E),R=E-S;for(let L=0;L<=R;L++)L===0&&S===E?_[S][L]=C:_[S][L]=C.clone().lerp(b,L/R)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){let b=Math.floor(C/2);C%2===0?(f(_[S][b+1]),f(_[S+1][b]),f(_[S][b])):(f(_[S][b+1]),f(_[S+1][b+1]),f(_[S+1][b]))}}function l(x){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(v,1-w)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],v=o[x+2],w=o[x+4],E=Math.max(M,v,w),_=Math.min(M,v,w);E>.9&&_<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){let v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let x=new U,M=new U,v=new U,w=new U,E=new Me,_=new Me,S=new Me;for(let C=0,b=0;C<r.length;C+=9,b+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(x).add(M).add(v).divideScalar(3);let R=g(w);y(E,b+0,x,R),y(_,b+2,M,R),y(S,b+4,v,R)}}function y(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ha=class n extends za{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new vt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vo=class extends Si{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nc=class extends Vo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Cp=new U,Pp=new U,Yu=new Of,Zu=new Of,Ju=new Of,gs=class extends Si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Pp.subVectors(s[0],s[1]).add(s[0]),l=Pp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Yu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,g),Zu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,g),Ju.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ju.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Yu.calc(c),Zu.calc(c),Ju.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ip(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function w1(n,e){let t=1-n;return t*t*e}function E1(n,e){return 2*(1-n)*n*e}function T1(n,e){return n*n*e}function Sa(n,e,t,i){return w1(n,e)+E1(n,t)+T1(n,i)}function A1(n,e){let t=1-n;return t*t*t*e}function R1(n,e){let t=1-n;return 3*t*t*n*e}function C1(n,e){return 3*(1-n)*n*n*e}function P1(n,e){return n*n*n*e}function wa(n,e,t,i,s){return A1(n,e)+R1(n,t)+C1(n,i)+P1(n,s)}var Ga=class extends Si{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(e,s.x,r.x,o.x,a.x),wa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends Si{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(e,s.x,r.x,o.x,a.x),wa(e,s.y,r.y,o.y,a.y),wa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Si{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Si{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Si{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(e,s.x,r.x,o.x),Sa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Si{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(e,s.x,r.x,o.x),Sa(e,s.y,r.y,o.y),Sa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Ip(a,c.x,l.x,h.x,u.x),Ip(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:gs,CubicBezierCurve:Ga,CubicBezierCurve3:Uc,EllipseCurve:Vo,LineCurve:Va,LineCurve3:Fc,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Xr,SplineCurve:qr}),Oc=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xa=class extends Oc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Va(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Wa(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ga(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Vo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wo=class extends Xa{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Xa().fromJSON(s))}return this}};function I1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Cm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=F1(n,e,r,t)),n.length>80*t){a=n[0],c=n[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return qa(r,o,t,a,c,l,0),o}function Cm(n,e,t,i,s){let r;if(s===$1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Lp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Lp(o/i|0,n[o],n[o+1],r);return r&&Xo(r,r.next)&&(Ya(r),r=r.next),r}function $r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xo(t,t.next)||dn(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&H1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?D1(n,i,s,r):L1(n)){e.push(c.i,n.i,l.i),Ya(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=N1($r(n),e),qa(n,e,t,i,s,r,2)):o===2&&U1(n,e,t,i,s,r):qa($r(n),e,t,i,s,r,1);break}}}function L1(n){let e=n.prev,t=n,i=n.next;if(dn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ya(s,a,r,c,o,l,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(dn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),y=Math.max(a,c,l),g=Math.max(h,u,f),m=rf(d,p,e,t,i),x=rf(y,g,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ya(a,h,c,u,l,f,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ya(a,h,c,u,l,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ya(a,h,c,u,l,f,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ya(a,h,c,u,l,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Xo(i,s)&&Im(i,t,t.next,s)&&$a(i,s)&&$a(s,i)&&(e.push(i.i,t.i,s.i),Ya(t),Ya(t.next),t=n=s),t=t.next}while(t!==n);return $r(t)}function U1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W1(o,a)){let c=Lm(o,a);o=$r(o,o.next),c=$r(c,c.next),qa(o,e,t,i,s,r,0),qa(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function F1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Cm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(V1(l))}s.sort(k1);for(let r=0;r<s.length;r++)t=O1(s[r],t);return t}function k1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function O1(n,e){let t=B1(n,e);if(!t)return e;let i=Lm(t,n);return $r(i,i.next),$r(t,t.next)}function B1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Xo(n,t))return t;do{if(Xo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Pm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);$a(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&z1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function z1(n,e){return dn(n.prev,n,e.prev)<0&&dn(e.next,n,n.next)<0}function H1(n,e,t,i){let s=n;do s.z===0&&(s.z=rf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G1(s)}function G1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function rf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function V1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ya(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Pm(n,e,t,i,s,r,o,a)}function W1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X1(n,e)&&($a(n,e)&&$a(e,n)&&q1(n,e)&&(dn(n.prev,n,e.prev)||dn(n,e.prev,e))||Xo(n,e)&&dn(n.prev,n,n.next)>0&&dn(e.prev,e,e.next)>0)}function dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xo(n,e){return n.x===e.x&&n.y===e.y}function Im(n,e,t,i){let s=pc(dn(n,e,t)),r=pc(dn(n,e,i)),o=pc(dn(t,i,n)),a=pc(dn(t,i,e));return!!(s!==r&&o!==a||s===0&&dc(n,t,e)||r===0&&dc(n,i,e)||o===0&&dc(t,n,i)||a===0&&dc(t,e,i))}function dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pc(n){return n>0?1:n<0?-1:0}function X1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Im(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $a(n,e){return dn(n.prev,n,n.next)<0?dn(n,e,n.next)>=0&&dn(n,n.prev,e)>=0:dn(n,e,n.prev)<0||dn(n,n.next,e)<0}function q1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Lm(n,e){let t=of(n.i,n.x,n.y),i=of(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lp(n,e,t,i){let s=of(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var af=class{static triangulate(e,t,i=2){return I1(e,t,i)}},Gr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Dp(e),Np(i,e);let o=e.length;t.forEach(Dp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Np(i,t[c]);let a=af.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Dp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Np(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Za=class n extends Wt{constructor(e=new Wo([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Y1,M,v=!1,w,E,_,S;if(m){M=m.getSpacedPoints(h),v=!0,f=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Q),E=new U,_=new U,S=new U}f||(g=0,d=0,p=0,y=0);let C=a.extractPoints(l),b=C.shape,R=C.holes;if(!Gr.isClockWise(b)){b=b.reverse();for(let Q=0,ne=R.length;Q<ne;Q++){let he=R[Q];Gr.isClockWise(he)&&(R[Q]=he.reverse())}}function k(Q){let he=10000000000000001e-36,be=Q[0];for(let we=1;we<=Q.length;we++){let ve=we%Q.length,re=Q[ve],Be=re.x-be.x,se=re.y-be.y,ye=Be*Be+se*se,D=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(be.x),Math.abs(be.y)),tt=he*D*D;if(ye<=tt){Q.splice(ve,1),we--;continue}be=re}}k(b),R.forEach(k);let P=R.length,G=b;for(let Q=0;Q<P;Q++){let ne=R[Q];b=b.concat(ne)}function H(Q,ne,he){return ne||ut("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ne,he)}let V=b.length;function z(Q,ne,he){let be,we,ve,re=Q.x-ne.x,Be=Q.y-ne.y,se=he.x-Q.x,ye=he.y-Q.y,D=re*re+Be*Be,tt=re*ye-Be*se;if(Math.abs(tt)>Number.EPSILON){let Fe=Math.sqrt(D),it=Math.sqrt(se*se+ye*ye),_e=ne.x-Be/Fe,ht=ne.y+re/Fe,qe=he.x-ye/it,ct=he.y+se/it,I=((qe-_e)*ye-(ct-ht)*se)/(re*ye-Be*se);be=_e+re*I-Q.x,we=ht+Be*I-Q.y;let T=be*be+we*we;if(T<=2)return new Me(be,we);ve=Math.sqrt(T/2)}else{let Fe=!1;re>Number.EPSILON?se>Number.EPSILON&&(Fe=!0):re<-Number.EPSILON?se<-Number.EPSILON&&(Fe=!0):Math.sign(Be)===Math.sign(ye)&&(Fe=!0),Fe?(be=-Be,we=re,ve=Math.sqrt(D)):(be=re,we=Be,ve=Math.sqrt(D/2))}return new Me(be/ve,we/ve)}let F=[];for(let Q=0,ne=G.length,he=ne-1,be=Q+1;Q<ne;Q++,he++,be++)he===ne&&(he=0),be===ne&&(be=0),F[Q]=z(G[Q],G[he],G[be]);let X=[],$,ge=F.concat();for(let Q=0,ne=P;Q<ne;Q++){let he=R[Q];$=[];for(let be=0,we=he.length,ve=we-1,re=be+1;be<we;be++,ve++,re++)ve===we&&(ve=0),re===we&&(re=0),$[be]=z(he[be],he[ve],he[re]);X.push($),ge=ge.concat($)}let Ae;if(g===0)Ae=Gr.triangulateShape(G,R);else{let Q=[],ne=[];for(let he=0;he<g;he++){let be=he/g,we=d*Math.cos(be*Math.PI/2),ve=p*Math.sin(be*Math.PI/2)+y;for(let re=0,Be=G.length;re<Be;re++){let se=H(G[re],F[re],ve);O(se.x,se.y,-we),be===0&&Q.push(se)}for(let re=0,Be=P;re<Be;re++){let se=R[re];$=X[re];let ye=[];for(let D=0,tt=se.length;D<tt;D++){let Fe=H(se[D],$[D],ve);O(Fe.x,Fe.y,-we),be===0&&ye.push(Fe)}be===0&&ne.push(ye)}}Ae=Gr.triangulateShape(Q,ne)}let Y=Ae.length,xe=p+y;for(let Q=0;Q<V;Q++){let ne=f?H(b[Q],ge[Q],xe):b[Q];v?(_.copy(w.normals[0]).multiplyScalar(ne.x),E.copy(w.binormals[0]).multiplyScalar(ne.y),S.copy(M[0]).add(_).add(E),O(S.x,S.y,S.z)):O(ne.x,ne.y,0)}for(let Q=1;Q<=h;Q++)for(let ne=0;ne<V;ne++){let he=f?H(b[ne],ge[ne],xe):b[ne];v?(_.copy(w.normals[Q]).multiplyScalar(he.x),E.copy(w.binormals[Q]).multiplyScalar(he.y),S.copy(M[Q]).add(_).add(E),O(S.x,S.y,S.z)):O(he.x,he.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let ne=Q/g,he=d*Math.cos(ne*Math.PI/2),be=p*Math.sin(ne*Math.PI/2)+y;for(let we=0,ve=G.length;we<ve;we++){let re=H(G[we],F[we],be);O(re.x,re.y,u+he)}for(let we=0,ve=R.length;we<ve;we++){let re=R[we];$=X[we];for(let Be=0,se=re.length;Be<se;Be++){let ye=H(re[Be],$[Be],be);v?O(ye.x,ye.y+M[h-1].y,M[h-1].x+he):O(ye.x,ye.y,u+he)}}}Re(),Pe();function Re(){let Q=s.length/3;if(f){let ne=0,he=V*ne;for(let be=0;be<Y;be++){let we=Ae[be];pe(we[2]+he,we[1]+he,we[0]+he)}ne=h+g*2,he=V*ne;for(let be=0;be<Y;be++){let we=Ae[be];pe(we[0]+he,we[1]+he,we[2]+he)}}else{for(let ne=0;ne<Y;ne++){let he=Ae[ne];pe(he[2],he[1],he[0])}for(let ne=0;ne<Y;ne++){let he=Ae[ne];pe(he[0]+V*h,he[1]+V*h,he[2]+V*h)}}i.addGroup(Q,s.length/3-Q,0)}function Pe(){let Q=s.length/3,ne=0;N(G,ne),ne+=G.length;for(let he=0,be=R.length;he<be;he++){let we=R[he];N(we,ne),ne+=we.length}i.addGroup(Q,s.length/3-Q,1)}function N(Q,ne){let he=Q.length;for(;--he>=0;){let be=he,we=he-1;we<0&&(we=Q.length-1);for(let ve=0,re=h+g*2;ve<re;ve++){let Be=V*ve,se=V*(ve+1),ye=ne+be+Be,D=ne+we+Be,tt=ne+we+se,Fe=ne+be+se;ae(ye,D,tt,Fe)}}}function O(Q,ne,he){c.push(Q),c.push(ne),c.push(he)}function pe(Q,ne,he){de(Q),de(ne),de(he);let be=s.length/3,we=x.generateTopUV(i,s,be-3,be-2,be-1);j(we[0]),j(we[1]),j(we[2])}function ae(Q,ne,he,be){de(Q),de(ne),de(be),de(ne),de(he),de(be);let we=s.length/3,ve=x.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);j(ve[0]),j(ve[1]),j(ve[3]),j(ve[1]),j(ve[2]),j(ve[3])}function de(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function j(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Z1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kc[s.type]().fromJSON(s)),new n(i,e.options)}},Y1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(f,1-p),new Me(y,1-m)]:[new Me(a,1-c),new Me(h,1-u),new Me(d,1-p),new Me(g,1-m)]}};function Z1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ja=class n extends za{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ka=class n extends Wt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new Me,d=new U,p=new U,y=new U,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=t;x++){let M=i+x*h*s,v=Math.sin(M),w=Math.cos(M);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=c[3*E+0]*v,S=c[3*E+1],C=c[3*E+0]*w;l.push(_,S,C)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let v=M+x*e.length,w=v,E=v+e.length,_=v+e.length+1,S=v+1;r.push(w,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let x=m*f-o;for(let M=0;M<l;M++){let v=M*u-r;p.push(v,-x,0),y.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let M=x+l*m,v=x+l*(m+1),w=x+1+l*(m+1),E=x+1+l*m;d.push(M,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class n extends Wt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new U,p=new Me;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let x=m+g,M=x,v=x+i+1,w=x+i+2,E=x+1;a.push(M,v,E),a.push(v,w,E)}}this.setIndex(a),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zt=class n extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let x=[],M=m/i,v=o+M*a,w=e*Math.cos(v),E=Math.sqrt(e*e-w*w),_=0;m===0&&o===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,b=s+C*r;u.x=-E*Math.cos(b),u.y=w,u.z=E*Math.sin(b),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(C+_,1-M),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let M=h[m][x+1],v=h[m][x],w=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&d.push(M,v,E),(m!==i-1||c<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gn=class n extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new U,d=new U,p=new U;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,M=(s+1)*(y-1)+g,v=(s+1)*y+g;c.push(m,x,v),c.push(x,M,v)}this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xs=class n extends Wt{constructor(e=new Xr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Me,h=new U,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function y(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),x(),m()}function g(M){h=e.getPointAt(M/t,h);let v=o.normals[M],w=o.binormals[M];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);c.x=C*v.x+S*w.x,c.y=C*v.y+S*w.y,c.z=C*v.z+S*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),E=(s+1)*M+(v-1),_=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(w,E,S),p.push(E,_,S)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function no(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Up(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Up(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=no(n[t]);for(let s in i)e[s]=i[s]}return e}function Up(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function J1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var Dm={clone:no,merge:ti},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=J1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bc=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qa=class extends ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zc=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hc=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Po(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends vr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:r=e,a=2*t-i;break;case nf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,x=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+x*o[l+w]+M*o[c+w]+v*o[u+w];return r}},Vc=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Wc=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xc=class extends vr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],g=o[c+p],m=d*f+p*2,x=u[m],M=u[m+1],v=e*f+p*2,w=h[v],E=h[v+1],_=ex(i,t,x,w,s);r[p]=Nm(_,y,M,E,g)}return r}};function Nm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Q1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ex(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Nm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Q1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var wi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),mc(e.settings)&&(i.settings={inTangents:Po(e.settings.inTangents,Array),outTangents:Po(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case vc:t=this.InterpolantFactoryMethodSmooth;break;case Qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ot("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return Qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;mc(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;mc(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ut("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ut("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Hg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ut("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Rc;var _r=class extends wi{constructor(e,t,i){super(e,t,i)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Ea;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="color";var $c=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};$c.prototype.ValueTypeName="number";var Yc=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)oi.slerpFlat(r,0,o,l-a,o,l,c);return r}},el=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends wi{constructor(e,t,i){super(e,t,i)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Ea;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};Zc.prototype.ValueTypeName="vector";var Jc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Um=new Jc,Kc=class{constructor(e){this.manager=e!==void 0?e:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ku=new vt,Op=new U,Bp=new U,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ku,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Uo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gc=new U,xc=new oi,fs=new U,il=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gc,xc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(gc,xc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dr=new U,zp=new Me,Hp=new Me,Wn=class extends il{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Hp),t.subVectors(Hp,zp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var lf=class extends nl{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},sl=class extends tl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yr=class extends il{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends nl{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rl=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Io=-90,Lo=1,qo=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Io,Lo,e,t);s.layers=this.layers,this.add(s);let r=new Wn(Io,Lo,e,t);r.layers=this.layers,this.add(r);let o=new Wn(Io,Lo,e,t);o.layers=this.layers,this.add(o);let a=new Wn(Io,Lo,e,t);a.layers=this.layers,this.add(a);let c=new Wn(Io,Lo,e,t);c.layers=this.layers,this.add(c);let l=new Wn(Io,Lo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zf="\\[\\]\\.:\\/",tx=new RegExp("["+zf+"]","g"),Hf="[^"+zf+"]",nx="[^"+zf.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Hf),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],hf=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=hf;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);var uf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Gf(n,e,t,i){let s=cx(i);switch(t){case Rf:return n*e;case oh:return n*e/s.components*s.byteLength;case ah:return n*e/s.components*s.byteLength;case br:return n*e*2/s.components*s.byteLength;case lh:return n*e*2/s.components*s.byteLength;case Cf:return n*e*3/s.components*s.byteLength;case Hi:return n*e*4/s.components*s.byteLength;case ch:return n*e*4/s.components*s.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:case dh:return Math.max(n,16)*Math.max(e,8)/4;case hh:case fh:return Math.max(n,8)*Math.max(e,8)/2;case ph:case mh:case xh:case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gh:case fl:case _h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nh:case Uh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dl:case Bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(n){switch(n){case mi:case wf:return{byteLength:1,components:1};case Zo:case Ef:case Ai:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Ei:case ih:case Ti:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function i0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,pv=`uniform sampler2D dfgLUT;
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:Mx,alphatest_pars_fragment:bx,aomap_fragment:Sx,aomap_pars_fragment:wx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:kx,color_pars_vertex:Ox,color_vertex:Bx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:$x,envmap_fragment:Yx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:lv,envmap_vertex:jx,fog_vertex:Qx,fog_pars_vertex:ev,fog_fragment:tv,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:ov,lights_pars_begin:av,lights_toon_fragment:cv,lights_toon_pars_fragment:hv,lights_phong_fragment:uv,lights_phong_pars_fragment:fv,lights_physical_fragment:dv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:xv,lightprobes_pars_fragment:vv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:Sv,map_pars_fragment:wv,map_particle_fragment:Ev,map_particle_pars_fragment:Tv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Pv,morphnormal_vertex:Iv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Nv,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:kv,normal_vertex:Ov,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:$v,dithering_fragment:Yv,dithering_pars_fragment:Zv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:v_,backgroundCube_frag:__,cube_vert:y_,cube_frag:M_,depth_vert:b_,depth_frag:S_,distance_vert:w_,distance_frag:E_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:k_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:z_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:$_,sprite_vert:Y_,sprite_frag:Z_},He={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ms={basic:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:ti([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:ti([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new We(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:ti([He.points,He.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:ti([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:ti([He.common,He.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:ti([He.sprite,He.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:ti([He.common,He.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:ti([He.lights,He.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ms.physical={uniforms:ti([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Hh={r:0,b:0,g:0},J_=new vt,s0=new dt;s0.set(-1,0,0,0,1,0,0,0,1);function K_(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(x){let M=!1,v=d(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,M){let v=d(M);v&&v.isCubeTexture?(l===void 0&&(l=new _t(new st(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:no(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=It.getTransfer(v.colorSpace)!==Vt,(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new _t(new Ot(2,2),new zn({name:"BackgroundMaterial",uniforms:no(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=It.getTransfer(v.colorSpace)!==Vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,M){x.getRGB(Hh,Bf(n)),t.buffers.color.setClear(Hh.r,Hh.g,Hh.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:y,dispose:m}}function j_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,L,k,P,G){let H=!1,V=u(R,P,k,L);r!==V&&(r=V,l(r.object)),H=d(R,P,k,G),H&&p(R,P,k,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(R,L,k,P),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,L,k,P){let G=P.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let V=R.isInstancedMesh===!0?R.id:0,z=H[V];z===void 0&&(z={},H[V]=z);let F=z[k.id];F===void 0&&(F={},z[k.id]=F);let X=F[G];return X===void 0&&(X=f(c()),F[G]=X),X}function f(R){let L=[],k=[],P=[];for(let G=0;G<t;G++)L[G]=0,k[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:P,object:R,attributes:{},index:null}}function d(R,L,k,P){let G=r.attributes,H=L.attributes,V=0,z=k.getAttributes();for(let F in z)if(z[F].location>=0){let $=G[F],ge=H[F];if(ge===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(ge=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(ge=R.instanceColor)),$===void 0||$.attribute!==ge||ge&&$.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function p(R,L,k,P){let G={},H=L.attributes,V=0,z=k.getAttributes();for(let F in z)if(z[F].location>=0){let $=H[F];$===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ge={};ge.attribute=$,$&&$.data&&(ge.data=$.data),G[F]=ge,V++}r.attributes=G,r.attributesNum=V,r.index=P}function y(){let R=r.newAttributes;for(let L=0,k=R.length;L<k;L++)R[L]=0}function g(R){m(R,0)}function m(R,L){let k=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;k[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),G[R]!==L&&(n.vertexAttribDivisor(R,L),G[R]=L)}function x(){let R=r.newAttributes,L=r.enabledAttributes;for(let k=0,P=L.length;k<P;k++)L[k]!==R[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function M(R,L,k,P,G,H,V){V===!0?n.vertexAttribIPointer(R,L,k,G,H):n.vertexAttribPointer(R,L,k,P,G,H)}function v(R,L,k,P){y();let G=P.attributes,H=k.getAttributes(),V=L.defaultAttributeValues;for(let z in H){let F=H[z];if(F.location>=0){let X=G[z];if(X===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let $=X.normalized,ge=X.itemSize,Ae=e.get(X);if(Ae===void 0)continue;let Y=Ae.buffer,xe=Ae.type,Re=Ae.bytesPerElement,Pe=xe===n.INT||xe===n.UNSIGNED_INT||X.gpuType===ih;if(X.isInterleavedBufferAttribute){let N=X.data,O=N.isInterleavedBuffer===!0?N.stride:N.itemSize,pe=X.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)m(F.location+ae,N.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ae=0;ae<F.locationSize;ae++)g(F.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ae=0;ae<F.locationSize;ae++)M(F.location+ae,ge/F.locationSize,xe,$,O*Re,(pe+ge/F.locationSize*ae)*Re,Pe)}else{if(X.isInstancedBufferAttribute){for(let N=0;N<F.locationSize;N++)m(F.location+N,X.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let N=0;N<F.locationSize;N++)g(F.location+N);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let N=0;N<F.locationSize;N++)M(F.location+N,ge/F.locationSize,xe,$,ge*Re,ge/F.locationSize*N*Re,Pe)}}else if(V!==void 0){let $=V[z];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(F.location,$);break;case 3:n.vertexAttrib3fv(F.location,$);break;case 4:n.vertexAttrib4fv(F.location,$);break;default:n.vertexAttrib1fv(F.location,$)}}}}x()}function w(){C();for(let R in i){let L=i[R];for(let k in L){let P=L[k];for(let G in P){let H=P[G];for(let V in H)h(H[V].object),delete H[V];delete P[G]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let k in L){let P=L[k];for(let G in P){let H=P[G];for(let V in H)h(H[V].object),delete H[V];delete P[G]}}delete i[R.id]}function _(R){for(let L in i){let k=i[L];for(let P in k){let G=k[P];if(G[R.id]===void 0)continue;let H=G[R.id];for(let V in H)h(H[V].object),delete H[V];delete G[R.id]}}}function S(R){for(let L in i){let k=i[L],P=R.isInstancedMesh===!0?R.id:0,G=k[P];if(G!==void 0){for(let H in G){let V=G[H];for(let z in V)h(V[z].object),delete V[z];delete G[H]}delete k[P],Object.keys(k).length===0&&delete i[L]}}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Q_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Hi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==mi&&_!==Ti&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:E}}function ty(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ss,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let x=r?0:i,M=x*4,v=m.clippingState||null;c.value=v,v=h(p,f,M,d);for(let w=0;w!==M;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var xl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new st(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Kr});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===Xs&&(t.minFilter=Xn),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Fm=256,ny=3,iy=20,r0=256,o0=16,sy=3,ry=new U,oy=new We,wr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qo(1,10,null),this._boxMesh=new _t(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ry}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(oy));let g=new qo(i,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fm,Ff(e))}_fromTexture(e,t){e.mapping===eo||e.mapping===Yo?this._setSize(e.image.length===0?Fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=km(e,!1,!1),i=Math.log2(e)-ny;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=km(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===eo||e.mapping===Yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=ly());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/o0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-sy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(r0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function km(n,e,t){return new xl(n,{minFilter:Xs,generateMipmaps:e,type:Ai,colorSpace:Ta,depthBuffer:t})}function vl(n,e,t){return new zn({name:n,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Pn,blending:Kr,depthTest:!1,depthWrite:!1})}function ay(){return vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function ly(){return vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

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
	`)}function cy(){return vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function Om(){return vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(){return vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===eh||d===th)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new xl(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===eh||d===th,y=d===eo||d===Yo;if(p||y){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new wr(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&c(x)?(i===null&&(i=new wr(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===eh?f.mapping=eo:d===th&&(f.mapping=Yo),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function uy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vr("WebGLRenderer: "+i+" extension not supported."),s}}}function fy(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,M=g.count>=65535?Da:La,v=new M(Math.ceil(x/3)*6,1),w=v.array;if(y!==null){let _=y.array;m=y.version;for(let S=0,C=0;S<x;S+=3){let b=_[S+0],R=_[S+1],L=_[S+2];w[C++]=b,w[C++]=R,w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=b}}else{m=g.version;for(let _=0,S=0;_<x;_+=3){let C=_+0,b=_+1,R=_+2;w[S++]=C,w[S++]=b,w[S++]=b,w[S++]=R,w[S++]=R,w[S++]=C}}v.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,v)}function f(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function dy(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function my(n,e,t){let i=new WeakMap,s=new $t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*w*4*u),_=new Ca(E,v,w,u);_.type=Ti,_.needsUpdate=!0;let S=M*4;for(let b=0;b<u;b++){let R=g[b],L=m[b],k=x[b],P=v*w*4*b;for(let G=0;G<R.count;G++){let H=G*S;d===!0&&(s.fromBufferAttribute(R,G),E[P+H+0]=s.x,E[P+H+1]=s.y,E[P+H+2]=s.z,E[P+H+3]=0),p===!0&&(s.fromBufferAttribute(L,G),E[P+H+4]=s.x,E[P+H+5]=s.y,E[P+H+6]=s.z,E[P+H+7]=0),y===!0&&(s.fromBufferAttribute(k,G),E[P+H+8]=s.x,E[P+H+9]=s.y,E[P+H+10]=s.z,E[P+H+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Me(v,w)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gy(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var xy={[xf]:"LINEAR_TONE_MAPPING",[vf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[Qr]:"ACES_FILMIC_TONE_MAPPING",[Mf]:"AGX_TONE_MAPPING",[bf]:"NEUTRAL_TONE_MAPPING",[yf]:"CUSTOM_TONE_MAPPING"};function vy(n,e,t,i,s,r){let o=new li(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Wt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new Bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(h,u),d=new Yr(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,x=null,M=[],v=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let E=o.width,_=o.height;M.length>0&&a===null&&(a=new li(E,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),c=new li(E,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new as(E,_),r===!0&&(l.format=qs,l.type=to)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){let b=M[C];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(w,E){if(g||w.toneMapping===_s&&M.length===0)return!1;if(x=E,E!==null){let _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return v===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=_s,!0},this.hasRenderPass=function(){return v},this.end=function(w,E){w.toneMapping=m,g=!0;let _=o,S=a;for(let C=0;C<M.length;C++){let b=M[C];b.enabled!==!1&&(b.render(w,S,_,E),b.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},It.getTransfer(p)===Vt&&(u.defines.SRGB_TRANSFER="");let C=xy[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var a0=new ai,l0=new as(1,1),c0=new Oa(1),h0=new Ca,u0=new Ic,f0=new Fa,zm=[],Hm=[],Gm=new Float32Array(16),Vm=new Float32Array(9),Wm=new Float32Array(4);function jo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zm[s];if(r===void 0&&(r=new Float32Array(s),zm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vh(n,e){let t=Hm[e];t===void 0&&(t=new Int32Array(e),Hm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function Sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Wm.set(i),n.uniformMatrix2fv(this.addr,!1,Wm),Ln(t,i)}}function wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Vm.set(i),n.uniformMatrix3fv(this.addr,!1,Vm),Ln(t,i)}}function Ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Gm.set(i),n.uniformMatrix4fv(this.addr,!1,Gm),Ln(t,i)}}function Ty(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function Wh(n){return n.version===0&&(n.compareFunction=Lf,n.needsUpdate=!0),n}function Ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wh(l0):r=a0,t.setTexture2D(e||r,s)}function Uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||u0,s)}function Fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wh(c0):r=f0,t.setTextureCube(e||r,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||h0,s)}function Oy(n){switch(n){case 5126:return _y;case 35664:return yy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return ky}}function By(n,e){n.uniform1fv(this.addr,e)}function zy(n,e){let t=jo(e,this.size,2);n.uniform2fv(this.addr,t)}function Hy(n,e){let t=jo(e,this.size,3);n.uniform3fv(this.addr,t)}function Gy(n,e){let t=jo(e,this.size,4);n.uniform4fv(this.addr,t)}function Vy(n,e){let t=jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wy(n,e){let t=jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xy(n,e){let t=jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qy(n,e){n.uniform1iv(this.addr,e)}function $y(n,e){n.uniform2iv(this.addr,e)}function Yy(n,e){n.uniform3iv(this.addr,e)}function Zy(n,e){n.uniform4iv(this.addr,e)}function Jy(n,e){n.uniform1uiv(this.addr,e)}function Ky(n,e){n.uniform2uiv(this.addr,e)}function jy(n,e){n.uniform3uiv(this.addr,e)}function Qy(n,e){n.uniform4uiv(this.addr,e)}function e2(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wh(l0):o=a0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function t2(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||u0,r[o])}function n2(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wh(c0):o=f0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function i2(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||h0,r[o])}function s2(n){switch(n){case 5126:return By;case 35664:return zy;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return $y;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var Xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}},$f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function Xm(n,e){n.seq.push(e),n.map[e.id]=e}function r2(n,e,t){let i=n.name,s=i.length;for(Vf.lastIndex=0;;){let r=Vf.exec(i),o=Vf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xm(t,l===void 0?new Xf(a,n,e):new qf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new $f(a),Xm(t,u)),t=u}}}var Jo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);r2(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function qm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var o2=37297,a2=0;function l2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $m=new dt;function c2(n){It._getMatrix($m,It.workingColorSpace,n);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ym(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+l2(n.getShaderSource(e),a)}else return r}function h2(n,e){let t=c2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u2={[xf]:"Linear",[vf]:"Reinhard",[_f]:"Cineon",[Qr]:"ACESFilmic",[Mf]:"AgX",[bf]:"Neutral",[yf]:"Custom"};function f2(n,e){let t=u2[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gh=new U;function d2(){It.getLuminanceCoefficients(Gh);let n=Gh.x.toFixed(4),e=Gh.y.toFixed(4),t=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function m2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function gl(n){return n!==""}function Zm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(n){return n.replace(x2,v2)}function v2(n,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yf(t)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(n){return n.replace(_2,y2)}function y2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var M2={[Jr]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};function b2(n){return M2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S2={[Yo]:"ENVMAP_MODE_REFRACTION"};function w2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E2={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function T2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E2[n.combine]||"ENVMAP_BLENDING_NONE"}function A2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=b2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w2(t),u=T2(t),f=p2(t),d=m2(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(gl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(gl).join(`
`),g.length>0&&(g+=`
`)):(y=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),g=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?bt.tonemapping_pars_fragment:"",t.toneMapping!==_s?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,h2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),o=Yf(o),o=Zm(o,t),o=Jm(o,t),a=Yf(a),a=Zm(a,t),a=Jm(a,t),o=Km(o),a=Km(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+y+o,M=m+g+a,v=qm(s,s.VERTEX_SHADER,x),w=qm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(b){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(w)||"",P=R.trim(),G=L.trim(),H=k.trim(),V=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,w);else{let F=Ym(s,v,"vertex"),X=Ym(s,w,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+F+`
`+X)}else P!==""?ot("WebGLProgram: Program Info Log:",P):(G===""||H==="")&&(z=!1);z&&(b.diagnostics={runnable:V,programLog:P,vertexShader:{log:G,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(v),s.deleteShader(w),_=new Jo(s,p),S=g2(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,o2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var R2=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jf(e),t.set(e,i)),i}},Jf=class{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}};function C2(n){return n===br||n===fl||n===dl}function P2(n,e,t,i,s,r){let o=new Pa,a=new Zf,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,b,R,L){let k=b.fog,P=R.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||G,H),z=f[_.type],F=i.precision;_.precision!==null&&(F=i.getMaxPrecision(_.precision),F!==_.precision&&ot("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=X!==void 0?X.length:0,ge=0;P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3);let Ae,Y,xe,Re;if(z){let ze=Ms[z];Ae=ze.vertexShader,Y=ze.fragmentShader}else{Ae=_.vertexShader,Y=_.fragmentShader;let ze=a.getVertexShaderStage(_),qt=a.getFragmentShaderStage(_);a.update(_,ze,qt),xe=ze.id,Re=qt.id}let Pe=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),O=R.isInstancedMesh===!0,pe=R.isBatchedMesh===!0,ae=!!_.map,de=!!_.matcap,j=!!V,Q=j&&V.isPMREMTexture===!0,ne=!!_.aoMap,he=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,ve=!!_.displacementMap,re=!!_.emissiveMap,Be=!!_.metalnessMap,se=!!_.roughnessMap,ye=_.anisotropy>0,D=_.clearcoat>0,tt=_.diffuseRoughness>0,Fe=_.dispersion>0,it=_.retroreflectivity>0,_e=_.iridescence>0,ht=_.sheen>0,qe=_.transmission>0,ct=ye&&!!_.anisotropyMap,I=D&&!!_.clearcoatMap,T=D&&!!_.clearcoatNormalMap,Z=D&&!!_.clearcoatRoughnessMap,Se=tt&&!!_.diffuseRoughnessMap,me=_e&&!!_.iridescenceMap,Ie=_e&&!!_.iridescenceThicknessMap,ke=ht&&!!_.sheenColorMap,ce=ht&&!!_.sheenRoughnessMap,ue=!!_.specularMap,De=!!_.specularColorMap,B=!!_.specularIntensityMap,fe=qe&&!!_.transmissionMap,oe=qe&&!!_.thicknessMap,Ne=!!_.gradientMap,Ce=!!_.alphaMap,Le=_.alphaTest>0,nt=!!_.alphaHash,Et=!!_.extensions,Ee=_s;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Ee=n.toneMapping);let rt=Q?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,wt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Ae,fragmentShader:Y,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:pe,batchingColor:pe&&R._colorsTexture!==null,instancing:O,instancingColor:O&&R.instanceColor!==null,instancingMorph:O&&R.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ae,matcap:de,envMap:j,envMapMode:j&&V.mapping,envMapPMREM:Q,envMapMaxLod:Q?rt.length-1:null,envMapSize:Q?rt[0].width:null,aoMap:ne,lightMap:he,bumpMap:be,normalMap:we,displacementMap:ve,emissiveMap:re,normalMapObjectSpace:we&&_.normalMapType===pm,normalMapTangentSpace:we&&_.normalMapType===pl,packedNormalMap:we&&_.normalMapType===pl&&C2(_.normalMap.format),metalnessMap:Be,roughnessMap:se,anisotropy:ye,anisotropyMap:ct,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:tt,diffuseRoughnessMap:Se,dispersion:Fe,retroreflection:it,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:ht,sheenColorMap:ke,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:De,specularIntensityMap:B,transmission:qe,transmissionMap:fe,thicknessMap:oe,gradientMap:Ne,opaque:_.transparent===!1&&_.blending===Mr&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:nt,combine:_.combine,mapUv:ae&&d(_.map.channel),aoMapUv:ne&&d(_.aoMap.channel),lightMapUv:he&&d(_.lightMap.channel),bumpMapUv:be&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:ve&&d(_.displacementMap.channel),emissiveMapUv:re&&d(_.emissiveMap.channel),metalnessMapUv:Be&&d(_.metalnessMap.channel),roughnessMapUv:se&&d(_.roughnessMap.channel),anisotropyMapUv:ct&&d(_.anisotropyMap.channel),clearcoatMapUv:I&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(_.sheenRoughnessMap.channel),specularMapUv:ue&&d(_.specularMap.channel),specularColorMapUv:De&&d(_.specularColorMap.channel),specularIntensityMapUv:B&&d(_.specularIntensityMap.channel),transmissionMapUv:fe&&d(_.transmissionMap.channel),thicknessMapUv:oe&&d(_.thicknessMap.channel),alphaMapUv:Ce&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(we||ye),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(ae||Ce),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:N,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ae&&_.map.isVideoTexture===!0&&It.getTransfer(_.map.colorSpace)===Vt,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&It.getTransfer(_.emissiveMap.colorSpace)===Vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&_.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let S=f[_.type],C;if(S){let b=Ms[S];C=Dm.clone(b.uniforms)}else C=_.uniforms;return C}function M(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new A2(n,S,_,s),l.push(C),h.set(S,C)),C}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:E}}function I2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function L2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function e0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,g,m){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=g,x.group=m),e++,x}function c(f,d,p,y,g,m,x){x.reversedDepth===!0&&(g=-g);let M=a(f,d,p,y,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(f,d,p,y,g,m){let x=a(f,d,p,y,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||L2),i.length>1&&i.sort(d||Qm),s.length>1&&s.sort(d||Qm)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function D2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new e0,n.set(i,[o])):s>=r.length?(o=new e0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function N2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function U2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var F2=0;function k2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O2(n){let e=new N2,t=U2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new vt,o=new vt;function a(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,x=0,M=0,v=0,w=0,E=0,_=0,S=0,C=0,b=0;l.sort(k2);for(let L=0,k=l.length;L<k;L++){let P=l[L],G=P.color,H=P.intensity,V=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===br?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*H,u+=G.g*H,f+=G.b*H;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],H);b++}else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=z;let ge=X.getViewportCount();for(let Ae=0;Ae<ge;Ae++)i.sunShadowMatrix[y+Ae]=X.getMatrix(Ae),i.sunShadowCascade[y+Ae]=X._cascadeData[Ae];y+=ge,p++}i.sun[d]=F,d++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=F,g++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(G).multiplyScalar(H),F.distance=V,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[x]=F;let X=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=X.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=z,_++}x++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(G).multiplyScalar(H),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=F,M++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=F,m++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(H),F.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[v]=F,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=g,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=b,i.version=F2++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let v=l[x];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function t0(n){let e=new O2(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function B2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new t0(n),e.set(s,[a])):r>=o.length?(a=new t0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`,G2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],V2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],n0=new vt,ml=new U,Wf=new U;function W2(n,e,t){let i=new gr,s=new Me,r=new Me,o=new $t,a=new zc,c=new Hc,l={},h=t.maxTextureSize,u={[vs]:Pn,[Pn]:vs,[an]:an},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:z2,fragmentShader:H2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let m=this.type;this.render=function(E,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Wp&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let C=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Kr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let H=E[P],V=H.shadow;if(V===void 0){ot("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let z=V.getFrameExtents();s.multiply(z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,V.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=F,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$o){if(H.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new li(s.x,s.y,{format:br,type:Ai,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new as(s.x,s.y,Ti),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Ws,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=On,V.map.depthTexture.magFilter=On}else H.isPointLight?(V.map=new xl(s.x),V.map.depthTexture=new Oa(s.x,Ei)):(V.map=new li(s.x,s.y),V.map.depthTexture=new as(s.x,s.y,Ei)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Ws,this.type===Jr?(V.map.depthTexture.compareFunction=F?If:Pf,V.map.depthTexture.minFilter=Xn,V.map.depthTexture.magFilter=Xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=On,V.map.depthTexture.magFilter=On);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,S);let $=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ge=0;ge<X;ge++){let Ae=V.getCamera(ge);if(H.isPointLight){let Y=V.camera,xe=V.matrix,Re=H.distance||Y.far;Re!==Y.far&&(Y.far=Re,Y.updateProjectionMatrix()),ml.setFromMatrixPosition(H.matrixWorld),Y.position.copy(ml),Wf.copy(Y.position),Wf.add(G2[ge]),Y.up.copy(V2[ge]),Y.lookAt(Wf),Y.updateMatrixWorld(),xe.makeTranslation(-ml.x,-ml.y,-ml.z),n0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(n0,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(ge);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o)}i=V.getFrustum(ge),v(_,S,Ae,H,$,this.type)}V.isPointLightShadow!==!0&&this.type===$o&&x(V,S),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,b,R)};function x(E,_){let S=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new li(s.x,s.y,{format:br,type:Ai}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,d,y,null)}function M(E,_,S,C){let b=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=b.uuid,k=_.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let G=P[k];G===void 0&&(G=b.clone(),P[k]=G,_.addEventListener("dispose",w)),b=G}if(b.visible=_.visible,b.wireframe=_.wireframe,C===$o?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=n.properties.get(b);L.light=S}return b}function v(E,_,S,C,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===$o)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=e.update(E),G=E.material;if(Array.isArray(G)){let H=P.groups;for(let V=0,z=H.length;V<z;V++){let F=H[V],X=G[F.materialIndex];if(X&&X.visible){let $=M(E,X,C,R);E.onBeforeShadow(n,E,_,S,P,$,F),n.renderBufferDirect(S,null,P,$,E,F),E.onAfterShadow(n,E,_,S,P,$,F)}}}else if(G.visible){let H=M(E,G,C,R);E.onBeforeShadow(n,E,_,S,P,H,null),n.renderBufferDirect(S,null,P,H,E,null),E.onAfterShadow(n,E,_,S,P,H,null)}}let k=E.children;for(let P=0,G=k.length;P<G;P++)v(k[P],_,S,C,b,R)}function w(E){E.target.removeEventListener("dispose",w);for(let S in l){let C=l[S],b=E.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function X2(n,e){function t(){let B=!1,fe=new $t,oe=null,Ne=new $t(0,0,0,0);return{setMask:function(Ce){oe!==Ce&&!B&&(n.colorMask(Ce,Ce,Ce,Ce),oe=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,Le,nt,Et,Ee){Ee===!0&&(Ce*=Et,Le*=Et,nt*=Et),fe.set(Ce,Le,nt,Et),Ne.equals(fe)===!1&&(n.clearColor(Ce,Le,nt,Et),Ne.copy(fe))},reset:function(){B=!1,oe=null,Ne.set(-1,0,0,0)}}}function i(){let B=!1,fe=!1,oe=null,Ne=null,Ce=null;return{setReversed:function(Le){if(fe!==Le){let nt=e.get("EXT_clip_control");Le?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),fe=Le;let Et=Ce;Ce=null,this.setClear(Et)}},getReversed:function(){return fe},setTest:function(Le){Le?N(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(Le){oe!==Le&&!B&&(n.depthMask(Le),oe=Le)},setFunc:function(Le){if(fe&&(Le=Em[Le]),Ne!==Le){switch(Le){case yc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Le}},setLocked:function(Le){B=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,fe&&(Le=1-Le),n.clearDepth(Le))},reset:function(){B=!1,oe=null,Ne=null,Ce=null,fe=!1}}}function s(){let B=!1,fe=null,oe=null,Ne=null,Ce=null,Le=null,nt=null,Et=null,Ee=null;return{setTest:function(rt){B||(rt?N(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(rt){fe!==rt&&!B&&(n.stencilMask(rt),fe=rt)},setFunc:function(rt,wt,ze){(oe!==rt||Ne!==wt||Ce!==ze)&&(n.stencilFunc(rt,wt,ze),oe=rt,Ne=wt,Ce=ze)},setOp:function(rt,wt,ze){(Le!==rt||nt!==wt||Et!==ze)&&(n.stencilOp(rt,wt,ze),Le=rt,nt=wt,Et=ze)},setLocked:function(rt){B=rt},setClear:function(rt){Ee!==rt&&(n.clearStencil(rt),Ee=rt)},reset:function(){B=!1,fe=null,oe=null,Ne=null,Ce=null,Le=null,nt=null,Et=null,Ee=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,x=null,M=null,v=null,w=null,E=null,_=null,S=new We(0,0,0),C=0,b=!1,R=null,L=null,k=null,P=null,G=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=z>=2);let X=null,$={},ge=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),Y=new $t().fromArray(ge),xe=new $t().fromArray(Ae);function Re(B,fe,oe,Ne){let Ce=new Uint8Array(4),Le=n.createTexture();n.bindTexture(B,Le),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<oe;nt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(fe+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Le}let Pe={};Pe[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(No),be(!1),we(ff),N(n.CULL_FACE),ne(Kr);function N(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function O(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function pe(B,fe){return f[B]!==fe?(n.bindFramebuffer(B,fe),f[B]=fe,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ae(B,fe){let oe=p,Ne=!1;if(B){oe=d.get(fe),oe===void 0&&(oe=[],d.set(fe,oe));let Ce=B.textures;if(oe.length!==Ce.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,nt=Ce.length;Le<nt;Le++)oe[Le]=n.COLOR_ATTACHMENT0+Le;oe.length=Ce.length,Ne=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(oe)}function de(B){return y!==B?(n.useProgram(B),y=B,!0):!1}let j={[jr]:n.FUNC_ADD,[qp]:n.FUNC_SUBTRACT,[$p]:n.FUNC_REVERSE_SUBTRACT};j[Yp]=n.MIN,j[Zp]=n.MAX;let Q={[Jp]:n.ZERO,[Kp]:n.ONE,[jp]:n.SRC_COLOR,[mf]:n.SRC_ALPHA,[sm]:n.SRC_ALPHA_SATURATE,[nm]:n.DST_COLOR,[em]:n.DST_ALPHA,[Qp]:n.ONE_MINUS_SRC_COLOR,[gf]:n.ONE_MINUS_SRC_ALPHA,[im]:n.ONE_MINUS_DST_COLOR,[tm]:n.ONE_MINUS_DST_ALPHA,[rm]:n.CONSTANT_COLOR,[om]:n.ONE_MINUS_CONSTANT_COLOR,[am]:n.CONSTANT_ALPHA,[lm]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(B,fe,oe,Ne,Ce,Le,nt,Et,Ee,rt){if(B===Kr){g===!0&&(O(n.BLEND),g=!1);return}if(g===!1&&(N(n.BLEND),g=!0),B!==Xp){if(B!==m||rt!==b){if((x!==jr||w!==jr)&&(n.blendEquation(n.FUNC_ADD),x=jr,w=jr),rt)switch(B){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ol:n.blendFunc(n.ONE,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",B);break}else switch(B){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ol:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case df:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",B);break}M=null,v=null,E=null,_=null,S.set(0,0,0),C=0,m=B,b=rt}return}Ce=Ce||fe,Le=Le||oe,nt=nt||Ne,(fe!==x||Ce!==w)&&(n.blendEquationSeparate(j[fe],j[Ce]),x=fe,w=Ce),(oe!==M||Ne!==v||Le!==E||nt!==_)&&(n.blendFuncSeparate(Q[oe],Q[Ne],Q[Le],Q[nt]),M=oe,v=Ne,E=Le,_=nt),(Et.equals(S)===!1||Ee!==C)&&(n.blendColor(Et.r,Et.g,Et.b,Ee),S.copy(Et),C=Ee),m=B,b=!1}function he(B,fe){B.side===an?O(n.CULL_FACE):N(n.CULL_FACE);let oe=B.side===Pn;fe&&(oe=!oe),be(oe),B.blending===Mr&&B.transparent===!1?ne(Kr):ne(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ne=B.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(B){R!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),R=B)}function we(B){B!==Gp?(N(n.CULL_FACE),B!==L&&(B===ff?n.cullFace(n.BACK):B===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),L=B}function ve(B){B!==k&&(V&&n.lineWidth(B),k=B)}function re(B,fe,oe){B?(N(n.POLYGON_OFFSET_FILL),(P!==fe||G!==oe)&&(P=fe,G=oe,o.getReversed()&&(fe=-fe,oe=-oe),n.polygonOffset(fe,oe))):O(n.POLYGON_OFFSET_FILL)}function Be(B){B?N(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function se(B){B===void 0&&(B=n.TEXTURE0+H-1),X!==B&&(n.activeTexture(B),X=B)}function ye(B,fe,oe){oe===void 0&&(X===null?oe=n.TEXTURE0+H-1:oe=X);let Ne=$[oe];Ne===void 0&&(Ne={type:void 0,texture:void 0},$[oe]=Ne),(Ne.type!==B||Ne.texture!==fe)&&(X!==oe&&(n.activeTexture(oe),X=oe),n.bindTexture(B,fe||Pe[B]),Ne.type=B,Ne.texture=fe)}function D(){let B=$[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(B){ut("WebGLState:",B)}}function Fe(){try{n.compressedTexImage3D(...arguments)}catch(B){ut("WebGLState:",B)}}function it(){try{n.texSubImage2D(...arguments)}catch(B){ut("WebGLState:",B)}}function _e(){try{n.texSubImage3D(...arguments)}catch(B){ut("WebGLState:",B)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(B){ut("WebGLState:",B)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){ut("WebGLState:",B)}}function ct(){try{n.texStorage2D(...arguments)}catch(B){ut("WebGLState:",B)}}function I(){try{n.texStorage3D(...arguments)}catch(B){ut("WebGLState:",B)}}function T(){try{n.texImage2D(...arguments)}catch(B){ut("WebGLState:",B)}}function Z(){try{n.texImage3D(...arguments)}catch(B){ut("WebGLState:",B)}}function Se(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function me(B,fe){u[B]!==fe&&(n.pixelStorei(B,fe),u[B]=fe)}function Ie(B){Y.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function ke(B){xe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function ce(B,fe){let oe=l.get(fe);oe===void 0&&(oe=new WeakMap,l.set(fe,oe));let Ne=oe.get(B);Ne===void 0&&(Ne=n.getUniformBlockIndex(fe,B.name),n.uniformBlockBinding(fe,Ne,Ne),oe.set(B,Ne))}function ue(B,fe,oe){let Ce=l.get(fe).get(B);c[Ce]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,oe),c[Ce]=oe)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,$={},f={},c={},d=new WeakMap,p=[],y=null,g=!1,m=null,x=null,M=null,v=null,w=null,E=null,_=null,S=new We(0,0,0),C=0,b=!1,R=null,L=null,k=null,P=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:O,bindFramebuffer:pe,drawBuffers:ae,useProgram:de,setBlending:ne,setMaterial:he,setFlipSided:be,setCullFace:we,setLineWidth:ve,setPolygonOffset:re,setScissorTest:Be,activeTexture:se,bindTexture:ye,unbindTexture:D,compressedTexImage2D:tt,compressedTexImage3D:Fe,texImage2D:T,texImage3D:Z,pixelStorei:me,getParameter:Se,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:ct,texStorage3D:I,texSubImage2D:it,texSubImage3D:_e,compressedTexSubImage2D:ht,compressedTexSubImage3D:qe,scissor:Ie,viewport:ke,reset:De}}function q2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return g?new OffscreenCanvas(I,T):Ra("canvas")}function x(I,T,Z){let Se=1,me=ct(I);if((me.width>Z||me.height>Z)&&(Se=Z/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ie=Math.floor(Se*me.width),ke=Math.floor(Se*me.height);f===void 0&&(f=m(Ie,ke));let ce=T?m(Ie,ke):f;return ce.width=Ie,ce.height=ke,ce.getContext("2d").drawImage(I,0,0,Ie,ke),ot("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+ke+")."),ce}else return"data"in I&&ot("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,Z,Se,me,Ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ke;Se&&(ke=e.get("EXT_texture_norm16"),ke||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===n.RED&&(Z===n.FLOAT&&(ce=n.R32F),Z===n.HALF_FLOAT&&(ce=n.R16F),Z===n.UNSIGNED_BYTE&&(ce=n.R8),Z===n.UNSIGNED_SHORT&&ke&&(ce=ke.R16_EXT),Z===n.SHORT&&ke&&(ce=ke.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.R8UI),Z===n.UNSIGNED_SHORT&&(ce=n.R16UI),Z===n.UNSIGNED_INT&&(ce=n.R32UI),Z===n.BYTE&&(ce=n.R8I),Z===n.SHORT&&(ce=n.R16I),Z===n.INT&&(ce=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ce=n.RG32F),Z===n.HALF_FLOAT&&(ce=n.RG16F),Z===n.UNSIGNED_BYTE&&(ce=n.RG8),Z===n.UNSIGNED_SHORT&&ke&&(ce=ke.RG16_EXT),Z===n.SHORT&&ke&&(ce=ke.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RG16UI),Z===n.UNSIGNED_INT&&(ce=n.RG32UI),Z===n.BYTE&&(ce=n.RG8I),Z===n.SHORT&&(ce=n.RG16I),Z===n.INT&&(ce=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),Z===n.UNSIGNED_INT&&(ce=n.RGB32UI),Z===n.BYTE&&(ce=n.RGB8I),Z===n.SHORT&&(ce=n.RGB16I),Z===n.INT&&(ce=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ce=n.RGBA32UI),Z===n.BYTE&&(ce=n.RGBA8I),Z===n.SHORT&&(ce=n.RGBA16I),Z===n.INT&&(ce=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&ke&&(ce=ke.RGB16_EXT),Z===n.SHORT&&ke&&(ce=ke.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),T===n.RGBA){let ue=Ie?Aa:It.getTransfer(me);Z===n.FLOAT&&(ce=n.RGBA32F),Z===n.HALF_FLOAT&&(ce=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ce=ue===Vt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&ke&&(ce=ke.RGBA16_EXT),Z===n.SHORT&&ke&&(ce=ke.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(I,T){let Z;return I?T===null||T===Ei||T===to?Z=n.DEPTH24_STENCIL8:T===Ti?Z=n.DEPTH32F_STENCIL8:T===Zo&&(Z=n.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===to?Z=n.DEPTH_COMPONENT24:T===Ti?Z=n.DEPTH_COMPONENT32F:T===Zo&&(Z=n.DEPTH_COMPONENT16),Z}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==On&&I.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);i.get(I).__ref=T,p.add(T),y.register(I,T,T)}function b(I){let T=i.get(I).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function R(I){k(I.target)}function L(I){P(I.target)}function k(I){I.removeEventListener("dispose",R),b(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",L),b(I),z(I)}function G(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):k(T))}p.clear(),u.clear()}function H(I){let T=i.get(I);if(T.__webglInit===void 0)return;let Z=I.source,Se=d.get(Z);if(Se){let me=Se[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&V(I),Object.keys(Se).length===0&&d.delete(Z)}i.remove(I)}function V(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let Z=I.source,Se=d.get(Z);delete Se[T.__cacheKey],o.memory.textures--}function z(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&k(Z),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let Ie=0;Ie<T.__webglFramebuffer[me].length;Ie++)n.deleteFramebuffer(T.__webglFramebuffer[me][Ie]);else n.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)n.deleteFramebuffer(T.__webglFramebuffer[me]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Se=I.textures;for(let me=0,Ie=Se.length;me<Ie;me++){let ke=i.get(Se[me]);ke.__webglTexture&&(n.deleteTexture(ke.__webglTexture),o.memory.textures--),i.remove(Se[me])}i.remove(I)}let F=0;function X(){F=0}function $(){return F}function ge(I){F=I}function Ae(){let I=F;return I>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xe(I,T){let Z=i.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let Se=I.image;if(Se===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{he(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function Re(I,T){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){he(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function Pe(I,T){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){he(Z,I,T);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function N(I,T){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){be(Z,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let O={[rs]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},pe={[On]:n.NEAREST,[fm]:n.NEAREST_MIPMAP_NEAREST,[al]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[nh]:n.LINEAR_MIPMAP_NEAREST,[Xs]:n.LINEAR_MIPMAP_LINEAR},ae={[gm]:n.NEVER,[Lf]:n.ALWAYS,[xm]:n.LESS,[Pf]:n.LEQUAL,[vm]:n.EQUAL,[If]:n.GEQUAL,[_m]:n.GREATER,[ym]:n.NOTEQUAL};function de(I,T){if(T.type===Ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===nh||T.magFilter===al||T.magFilter===Xs||T.minFilter===Xn||T.minFilter===nh||T.minFilter===al||T.minFilter===Xs)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,O[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,O[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,O[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,pe[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===On||T.minFilter!==al&&T.minFilter!==Xs||T.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function j(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R),C(T));let Se=T.source,me=d.get(Se);me===void 0&&(me={},d.set(Se,me));let Ie=Y(T);if(Ie!==I.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),me[Ie].usedTimes++;let ke=me[I.__cacheKey];ke!==void 0&&(me[I.__cacheKey].usedTimes--,ke.usedTimes===0&&V(T)),I.__cacheKey=Ie,I.__webglTexture=me[Ie].texture}return Z}function Q(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function ne(I,T,Z,Se){let Ie=I.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,Se,T.data);else{Ie.sort((B,fe)=>B.start-fe.start);let ke=0;for(let B=1;B<Ie.length;B++){let fe=Ie[ke],oe=Ie[B],Ne=fe.start+fe.count,Ce=Q(oe.start,T.width,4),Le=Q(fe.start,T.width,4);oe.start<=Ne+1&&Ce===Le&&Q(oe.start+oe.count-1,T.width,4)===Ce?fe.count=Math.max(fe.count,oe.start+oe.count-fe.start):(++ke,Ie[ke]=oe)}Ie.length=ke+1;let ce=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let B=0,fe=Ie.length;B<fe;B++){let oe=Ie[B],Ne=Math.floor(oe.start/4),Ce=Math.ceil(oe.count/4),Le=Ne%T.width,nt=Math.floor(Ne/T.width),Et=Ce,Ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,nt),t.texSubImage2D(n.TEXTURE_2D,0,Le,nt,Et,Ee,Z,Se,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function he(I,T,Z){let Se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Se=n.TEXTURE_3D);let me=j(I,T),Ie=T.source;t.bindTexture(Se,I.__webglTexture,n.TEXTURE0+Z);let ke=i.get(Ie);if(Ie.version!==ke.__version||me===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ee=It.getPrimaries(It.workingColorSpace),rt=T.colorSpace===$s?null:It.getPrimaries(T.colorSpace),wt=T.colorSpace===$s||Ee===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=x(T.image,!1,s.maxTextureSize);ue=qe(T,ue);let De=r.convert(T.format,T.colorSpace),B=r.convert(T.type),fe=E(T.internalFormat,De,B,T.normalized,T.colorSpace,T.isVideoTexture);de(Se,T);let oe,Ne=T.mipmaps,Ce=T.isVideoTexture!==!0,Le=ke.__version===void 0||me===!0,nt=Ie.dataReady,Et=S(T,ue);if(T.isDepthTexture)fe=_(T.format===qs,T.type),Le&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,fe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,fe,ue.width,ue.height,0,De,B,null));else if(T.isDataTexture)if(Ne.length>0){Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,Et,fe,Ne[0].width,Ne[0].height);for(let Ee=0,rt=Ne.length;Ee<rt;Ee++)oe=Ne[Ee],Ce?nt&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,oe.width,oe.height,De,B,oe.data):t.texImage2D(n.TEXTURE_2D,Ee,fe,oe.width,oe.height,0,De,B,oe.data);T.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(n.TEXTURE_2D,Et,fe,ue.width,ue.height),nt&&ne(T,ue,De,B)):t.texImage2D(n.TEXTURE_2D,0,fe,ue.width,ue.height,0,De,B,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,fe,Ne[0].width,Ne[0].height,ue.depth);for(let Ee=0,rt=Ne.length;Ee<rt;Ee++)if(oe=Ne[Ee],T.format!==Hi)if(De!==null)if(Ce){if(nt)if(T.layerUpdates.size>0){let wt=Gf(oe.width,oe.height,T.format,T.type);for(let ze of T.layerUpdates){let qt=oe.data.subarray(ze*wt/oe.data.BYTES_PER_ELEMENT,(ze+1)*wt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,ze,oe.width,oe.height,1,De,qt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,oe.width,oe.height,ue.depth,De,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,fe,oe.width,oe.height,ue.depth,0,oe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?nt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,oe.width,oe.height,ue.depth,De,B,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,fe,oe.width,oe.height,ue.depth,0,De,B,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,Et,fe,Ne[0].width,Ne[0].height);for(let Ee=0,rt=Ne.length;Ee<rt;Ee++)oe=Ne[Ee],T.format!==Hi?De!==null?Ce?nt&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,oe.width,oe.height,De,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,fe,oe.width,oe.height,0,oe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?nt&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,oe.width,oe.height,De,B,oe.data):t.texImage2D(n.TEXTURE_2D,Ee,fe,oe.width,oe.height,0,De,B,oe.data)}else if(T.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,fe,ue.width,ue.height,ue.depth),nt)if(T.layerUpdates.size>0){let Ee=Gf(ue.width,ue.height,T.format,T.type);for(let rt of T.layerUpdates){let wt=ue.data.subarray(rt*Ee/ue.data.BYTES_PER_ELEMENT,(rt+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ue.width,ue.height,1,De,B,wt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,De,B,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,ue.width,ue.height,ue.depth,0,De,B,ue.data);else if(T.isData3DTexture)Ce?(Le&&t.texStorage3D(n.TEXTURE_3D,Et,fe,ue.width,ue.height,ue.depth),nt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,De,B,ue.data)):t.texImage3D(n.TEXTURE_3D,0,fe,ue.width,ue.height,ue.depth,0,De,B,ue.data);else if(T.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(n.TEXTURE_2D,Et,fe,ue.width,ue.height);else{let Ee=ue.width,rt=ue.height;for(let wt=0;wt<Et;wt++)t.texImage2D(n.TEXTURE_2D,wt,fe,Ee,rt,0,De,B,null),Ee>>=1,rt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let Ee=n.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ue.parentNode!==Ee){Ee.appendChild(ue),u.add(T),Ee.onpaint=rt=>{let wt=rt.changedElements;for(let ze of u)wt.includes(ze.image)&&(ze.needsUpdate=!0)},Ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let wt=n.RGBA,ze=n.RGBA,qt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,wt,ze,qt,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ce&&Le){let Ee=ct(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Et,fe,Ee.width,Ee.height)}for(let Ee=0,rt=Ne.length;Ee<rt;Ee++)oe=Ne[Ee],Ce?nt&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,De,B,oe):t.texImage2D(n.TEXTURE_2D,Ee,fe,De,B,oe);T.generateMipmaps=!1}else if(Ce){if(Le){let Ee=ct(ue);t.texStorage2D(n.TEXTURE_2D,Et,fe,Ee.width,Ee.height)}nt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,B,ue)}else t.texImage2D(n.TEXTURE_2D,0,fe,De,B,ue);M(T)&&T.mipmapsAutoUpdate===!0&&v(Se),ke.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function be(I,T,Z){if(T.image.length!==6)return;let Se=j(I,T),me=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);let Ie=i.get(me);if(me.version!==Ie.__version||Se===!0){t.activeTexture(n.TEXTURE0+Z);let ke=It.getPrimaries(It.workingColorSpace),ce=T.colorSpace===$s?null:It.getPrimaries(T.colorSpace),ue=T.colorSpace===$s||ke===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let ze=0;ze<6;ze++)!De&&!B?fe[ze]=x(T.image[ze],!0,s.maxCubemapSize):fe[ze]=B?T.image[ze].image:T.image[ze],fe[ze]=qe(T,fe[ze]);let oe=fe[0],Ne=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Le=E(T.internalFormat,Ne,Ce,T.normalized,T.colorSpace),nt=T.isVideoTexture!==!0,Et=Ie.__version===void 0||Se===!0,Ee=me.dataReady,rt=S(T,oe);de(n.TEXTURE_CUBE_MAP,T);let wt;if(T.isDepthTexture){if(Le=_(T.format===qs,T.type),Et)if(nt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,oe.width,oe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,oe.width,oe.height,0,Ne,Ce,null)}else if(De){nt&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Le,oe.width,oe.height);for(let ze=0;ze<6;ze++){wt=fe[ze].mipmaps;for(let qt=0;qt<wt.length;qt++){let Un=wt[qt];T.format!==Hi?Ne!==null?nt?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt,0,0,Un.width,Un.height,Ne,Un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt,Le,Un.width,Un.height,0,Un.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt,0,0,Un.width,Un.height,Ne,Ce,Un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt,Le,Un.width,Un.height,0,Ne,Ce,Un.data)}}}else{if(wt=T.mipmaps,nt&&Et){wt.length>0&&rt++;let ze=ct(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Le,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(B){nt?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,fe[ze].width,fe[ze].height,Ne,Ce,fe[ze].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,fe[ze].width,fe[ze].height,0,Ne,Ce,fe[ze].data);for(let qt=0;qt<wt.length;qt++){let ar=wt[qt].image[ze].image;nt?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt+1,0,0,ar.width,ar.height,Ne,Ce,ar.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt+1,Le,ar.width,ar.height,0,Ne,Ce,ar.data)}}else{nt?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ne,Ce,fe[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,Ne,Ce,fe[ze]);for(let qt=0;qt<wt.length;qt++){let Un=wt[qt];nt?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt+1,0,0,Ne,Ce,Un.image[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qt+1,Le,Ne,Ce,Un.image[ze])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ie.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function we(I,T,Z,Se,me,Ie){let ke=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),ue=E(Z.internalFormat,ke,ce,Z.normalized,Z.colorSpace),De=i.get(T),B=i.get(Z);if(B.__renderTarget=T,!De.__hasExternalTextures){let fe=Math.max(1,T.width>>Ie),oe=Math.max(1,T.height>>Ie);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ie,ue,fe,oe,T.depth,0,ke,ce,null):t.texImage2D(me,Ie,ue,fe,oe,0,ke,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,me,B.__webglTexture,0,it(T)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,me,B.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let Se=T.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ie=_(T.stencilBuffer,me),ke=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(T),Ie,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(T),Ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,I)}else{let Se=T.textures;for(let me=0;me<Se.length;me++){let Ie=Se[me],ke=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),ue=E(Ie.internalFormat,ke,ce,Ie.normalized,Ie.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(T),ue,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(T),ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(I,T,Z){let Se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(T.depthTexture);me.__renderTarget=T;let Ie=Se?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),Se?N(T.depthTexture,0):xe(T.depthTexture,0);let ke=me.__webglTexture,ce=it(T),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,De=T.depthTexture.format===qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ws)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,ke,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,ke,0);else if(T.depthTexture.format===qs)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ue,ke,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,De,ue,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(I){let T=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Se){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=Se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let Se=0;Se<6;Se++)re(T.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?re(T.__webglFramebuffer[0],I,0):re(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Se]),T.__webglDepthbuffer[Se]===void 0)T.__webglDepthbuffer[Se]=n.createRenderbuffer(),ve(T.__webglDepthbuffer[Se],I,!1);else{let me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ie)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ve(T.__webglDepthbuffer,I,!1);else{let me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(I,T,Z){let Se=i.get(I);T!==void 0&&we(Se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Be(I)}function ye(I){let T=I.texture,Z=i.get(I),Se=i.get(T);I.addEventListener("dispose",L),C(I);let me=I.textures,Ie=I.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=T.version,o.memory.textures++),Ie){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let ue=0;ue<T.mipmaps.length;ue++)Z.__webglFramebuffer[ce][ue]=n.createFramebuffer()}else Z.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(ke)for(let ce=0,ue=me.length;ce<ue;ce++){let De=i.get(me[ce]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let ue=me[ce];Z.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);let De=r.convert(ue.format,ue.colorSpace),B=r.convert(ue.type),fe=E(ue.internalFormat,De,B,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),oe=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,fe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),de(n.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)we(Z.__webglFramebuffer[ce][ue],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else we(Z.__webglFramebuffer[ce],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let ce=0,ue=me.length;ce<ue;ce++){let De=me[ce],B=i.get(De),fe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,B.__webglTexture),de(fe,De),we(Z.__webglFramebuffer,I,De,n.COLOR_ATTACHMENT0+ce,fe,0),M(De)&&v(fe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),de(ce,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)we(Z.__webglFramebuffer[ue],I,T,n.COLOR_ATTACHMENT0,ce,ue);else we(Z.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ce,0);M(T)?v(ce):T.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Be(I)}function D(I){let T=I.textures;for(let Z=0,Se=T.length;Z<Se;Z++){let me=T[Z];if(M(me)&&me.mipmapsAutoUpdate===!0){let Ie=w(I),ke=i.get(me).__webglTexture;t.bindTexture(Ie,ke),v(Ie),t.unbindTexture()}}}let tt=[];function Fe(I){if(I.samples>0){if(_e(I)===!1){let T=I.textures,Z=I.width,Se=I.height,me=n.COLOR_BUFFER_BIT,Ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(I),ce=T.length>1;if(ce)for(let De=0;De<T.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let De=0;De<T.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);let B=i.get(T[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Z,Se,0,0,Z,Se,me,n.NEAREST),c===!0&&(tt.length=0,tt.push(n.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tt.push(Ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let De=0;De<T.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);let B=i.get(T[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function it(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function qe(I,T){let Z=I.colorSpace,Se=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Ta&&Z!==$s&&(It.getTransfer(Z)===Vt?(Se!==Hi||me!==mi)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",Z)),T}function ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=ge,this.setTexture2D=xe,this.setTexture2DArray=Re,this.setTexture3D=Pe,this.setTextureCube=N,this.rebindTextures=se,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=we,this.useMultisampledRTT=_e,this.dispose=G}function $2(n,e){function t(i,s=$s){let r,o=It.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===sh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Zo)return n.UNSIGNED_SHORT;if(i===ih)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Ai)return n.HALF_FLOAT;if(i===Rf)return n.ALPHA;if(i===Cf)return n.RGB;if(i===Hi)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===oh)return n.RED;if(i===ah)return n.RED_INTEGER;if(i===br)return n.RG;if(i===lh)return n.RG_INTEGER;if(i===ch)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hh||i===uh||i===fh||i===dh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ph||i===mh||i===gh||i===xh||i===vh||i===fl||i===_h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ph||i===mh)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xh)return r.COMPRESSED_R11_EAC;if(i===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return r.COMPRESSED_RG11_EAC;if(i===_h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yh||i===Mh||i===bh||i===Sh||i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh||i===Dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Th)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ah)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ph)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nh||i===Uh||i===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nh)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===Oh||i===dl||i===Bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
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

}`,Kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:Y2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends ps{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new Kf,m={},x=t.getContextAttributes(),M=null,v=null,w=[],E=[],_=new Me,S=null,C=null,b=new Wn;b.viewport=new $t;let R=new Wn;R.viewport=new $t;let L=[b,R],k=new jc,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Bo,w[Y]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Bo,w[Y]=xe),xe.getGripSpace()},this.getHand=function(Y){let xe=w[Y];return xe===void 0&&(xe=new Bo,w[Y]=xe),xe.getHandSpace()};function H(Y){let xe=E.indexOf(Y.inputSource);if(xe===-1)return;let Re=w[xe];Re!==void 0&&(Re.update(Y.inputSource,Y.frame,l||o),Re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<w.length;Y++){let xe=E[Y];xe!==null&&(E[Y]=null,w[Y].disconnect(xe))}P=null,G=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Pe=null,N=null;x.depth&&(N=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?qs:Ws,Pe=x.stencil?to:Ei);let O={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(O),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new li(f.textureWidth,f.textureHeight,{format:Hi,type:mi,depthTexture:new as(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new li(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let xe=0;xe<Y.removed.length;xe++){let Re=Y.removed[xe],Pe=E.indexOf(Re);Pe>=0&&(E[Pe]=null,w[Pe].disconnect(Re))}for(let xe=0;xe<Y.added.length;xe++){let Re=Y.added[xe],Pe=E.indexOf(Re);if(Pe===-1){for(let O=0;O<w.length;O++)if(O>=E.length){E.push(Re),Pe=O;break}else if(E[O]===null){E[O]=Re,Pe=O;break}if(Pe===-1)break}let N=w[Pe];N&&N.connect(Re)}}function F(Y,xe){xe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xe=Y.near,Re=Y.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),k.near=R.near=b.near=xe,k.far=R.far=b.far=Re,(P!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,G=k.far),k.layers.mask=Y.layers.mask|6,b.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let Pe=Y.parent,N=k.cameras;F(k,Pe);for(let O=0;O<N.length;O++)F(N[O],Pe);k.projectionMatrix.copy(b.projectionMatrix),k.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,k,Pe)};function X(Y,xe,Re){Re===null?Y.matrix.copy(xe.matrixWorld):(Y.matrix.copy(Re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xe.projectionMatrix),Y.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ko*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Y){return m[Y]};let $=null;function ge(Y,xe){if(h=xe.getViewerPose(l||o),p=xe,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Pe=!1;Re.length!==k.cameras.length&&(k.cameras.length=0,Pe=!0);for(let ae=0;ae<Re.length;ae++){let de=Re[ae],j=null;if(d!==null)j=d.getViewport(de);else{let ne=u.getViewSubImage(f,de);j=ne.viewport,ae===0&&(e.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(v))}let Q=L[ae];Q===void 0&&(Q=new Wn,Q.layers.enable(ae),Q.viewport=new $t,L[ae]=Q),Q.matrix.fromArray(de.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(de.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(j.x,j.y,j.width,j.height),ae===0&&(k.matrix.copy(Q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pe===!0&&k.cameras.push(Q)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let ae=u.getDepthInformation(Re[0]);ae&&ae.isValid&&ae.texture&&g.init(ae,s.renderState)}if(N&&N.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let ae=0;ae<Re.length;ae++){let de=Re[ae].camera;if(de){let j=m[de];j||(j=new Ba,m[de]=j);let Q=u.getCameraImage(de);j.sourceTexture=Q}}}}for(let Re=0;Re<w.length;Re++){let Pe=E[Re],N=w[Re];Pe!==null&&N!==void 0&&N.update(Pe,xe,l||o)}$&&$(Y,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Ae=new i0;Ae.setAnimationLoop(ge),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},J2=new vt,d0=new dt;d0.set(-1,0,0,0,1,0,0,0,1);function K2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(d0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j2(n,e,t,i){let s={},r={};function o(x,M){let v=M.program;i.uniformBlockBinding(x,v,s[x.id])}function a(x,M){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",g));let w=M.program;i.updateUBOMapping(x,w);let E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let M=n.createBuffer(),v=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(x){let M=s[x.id],v=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,_=v.length;E<_;E++){let S=v[E];if(Array.isArray(S))for(let C=0,b=S.length;C<b;C++)h(S[C],E,C,w);else h(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,v,w){if(f(x,M,v,w)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let b=_[C],R=y(b,!0);u(b,x.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function u(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function f(x,M,v,w){let E=x.value,_=M+"_"+v;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let S=w[_],C=!1;for(let b=0;b<E.length;b++)d(E[b],S,b)===!0&&(C=!0);return C}return d(E,w,_)}function d(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let w=M[v];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let M=x.uniforms,v=0,w=16;for(let _=0,S=M.length;_<S;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let b=0,R=C.length;b<R;b++){let L=C[b],k=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(M[_])||Array.isArray(L.value),G=v;for(let V=0,z=k.length;V<z;V++){let F=k[V],X=y(F,P),$=v%w,ge=$%X.boundary,Ae=$+ge;v+=ge,Ae!==0&&w-Ae<X.storage&&(v+=w-Ae),V===0&&(G=v),v+=X.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((v-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let E=v%w;return E>0&&(v+=w-E),x.__size=v,x.__cache={},this}function y(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let M=x.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function eM(){return ys===null&&(ys=new Go(Q2,16,16,br,Ai),ys.name="DFG_LUT",ys.minFilter=Xn,ys.magFilter=Xn,ys.wrapS=ds,ys.wrapT=ds,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Ko=class{constructor(e={}){let{canvas:t=bm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=d,g=new Set([ch,lh,ah]),m=new Set([mi,Ei,Zo,to,sh,rh]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,E=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,L=null,k=null,P=null,G=null;this._outputColorSpace=ri;let H=0,V=0,z=null,F=-1,X=null,$=new $t,ge=new $t,Ae=null,Y=new We(0),xe=0,Re=t.width,Pe=t.height,N=1,O=null,pe=null,ae=new $t(0,0,Re,Pe),de=new $t(0,0,Re,Pe),j=!1,Q=new gr,ne=new Lc,he=!1,be=!1,we=new vt,ve=new U,re=new $t,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ye(){return z===null?N:1}let D=i;function tt(A,W){return t.getContext(A,W)}let Fe,it,_e,ht,qe,ct,I,T,Z,Se,me,Ie,ke,ce,ue,De,B,fe,oe,Ne,Ce,Le,nt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),D===null){let W="webgl2";if(D=tt(W,A),D===null)throw tt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(A){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ut("WebGLRenderer: "+A.message),A}function Et(){Fe=new uy(D),Fe.init(),Ce=new $2(D,Fe),it=new ey(D,Fe,e,Ce),_e=new X2(D,Fe),it.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),k=D.createFramebuffer(),P=D.createFramebuffer(),G=D.createFramebuffer(),ht=new py(D),qe=new I2,ct=new q2(D,Fe,_e,qe,it,Ce,ht),I=new hy(b),T=new gx(D),Le=new j_(D,T),Z=new fy(D,T,ht,Le),Se=new gy(D,Z,T,Le,ht),fe=new my(D,it,ct),ue=new ty(qe),me=new P2(b,I,Fe,it,Le,ue),Ie=new K2(b,qe),ke=new D2,ce=new B2(Fe),B=new K_(b,I,_e,Se,p,c),De=new W2(b,Se,it),nt=new j2(D,ht,it,_e),oe=new Q_(D,Fe,ht),Ne=new dy(D,Fe,ht),ht.programs=me.programs,b.capabilities=it,b.extensions=Fe,b.properties=qe,b.renderLists=ke,b.shadowMap=De,b.state=_e,b.info=ht}y!==mi&&(C=new vy(y,t.width,t.height,a,s,r));let Ee=new jf(b,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(Re,Pe,!1))},this.getSize=function(A){return A.set(Re,Pe)},this.setSize=function(A,W,te=!0){if(Ee.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Pe=W,t.width=Math.floor(A*N),t.height=Math.floor(W*N),te===!0&&(t.style.width=A+"px",t.style.height=W+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Re*N,Pe*N).floor()},this.setDrawingBufferSize=function(A,W,te){Re=A,Pe=W,N=te,t.width=Math.floor(A*te),t.height=Math.floor(W*te),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(y===mi){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,W,te,J){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,W,te,J),_e.viewport($.copy(ae).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,W,te,J){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,W,te,J),_e.scissor(ge.copy(de).multiplyScalar(ye()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(A){_e.setScissorTest(j=A)},this.setOpaqueSort=function(A){O=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,te=!0){let J=0;if(A){let K=!1;if(z!==null){let Oe=z.texture.format;K=g.has(Oe)}if(K){let Oe=z.texture.type,$e=m.has(Oe),Ue=B.getClearColor(),Ve=B.getClearAlpha(),je=Ue.r,xt=Ue.g,Ct=Ue.b;$e?(x[0]=je,x[1]=xt,x[2]=Ct,x[3]=Ve,D.clearBufferuiv(D.COLOR,0,x)):(M[0]=je,M[1]=xt,M[2]=Ct,M[3]=Ve,D.clearBufferiv(D.COLOR,0,M))}else J|=D.COLOR_BUFFER_BIT}W&&(J|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),B.dispose(),ke.dispose(),ce.dispose(),ct.dispose(),qe.dispose(),I.dispose(),Se.dispose(),Z.dispose(),Le.dispose(),nt.dispose(),me.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",$d),Ee.removeEventListener("sessionend",Yd),Ur.stop()};function rt(A){A.preventDefault(),Nf("WebGLRenderer: Context Lost."),R=!0}function wt(){Nf("WebGLRenderer: Context Restored."),R=!1;let A=ht.autoReset,W=De.enabled,te=De.autoUpdate,J=De.needsUpdate,K=De.type;Et(),ht.autoReset=A,De.enabled=W,De.autoUpdate=te,De.needsUpdate=J,De.type=K}function ze(A){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){let W=A.target;W.removeEventListener("dispose",qt),Un(W)}function Un(A){ar(A),qe.remove(A)}function ar(A){let W=qe.get(A).programs;W!==void 0&&(W.forEach(function(te){me.releaseProgram(te)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,te,J,K,Oe){W===null&&(W=Be);let $e=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ue=kg(A,W,te,J,K);_e.setMaterial(J,$e);let Ve=te.index,je=1;if(J.wireframe===!0){if(Ve=Z.getWireframeAttribute(te),Ve===void 0)return;je=2}let xt=te.drawRange,Ct=te.attributes.position,Ye=xt.start*je,Pt=(xt.start+xt.count)*je;Oe!==null&&(Ye=Math.max(Ye,Oe.start*je),Pt=Math.min(Pt,(Oe.start+Oe.count)*je)),Ve!==null?(Ye=Math.max(Ye,0),Pt=Math.min(Pt,Ve.count)):Ct!=null&&(Ye=Math.max(Ye,0),Pt=Math.min(Pt,Ct.count));let En=Pt-Ye;if(En<0||En===1/0)return;Le.setup(K,J,Ue,te,Ve);let tn,jt=oe;if(Ve!==null&&(tn=T.get(Ve),jt=Ne,jt.setIndex(tn)),K.isMesh)J.wireframe===!0?(_e.setLineWidth(J.wireframeLinewidth*ye()),jt.setMode(D.LINES)):jt.setMode(D.TRIANGLES);else if(K.isLine){let Kn=J.linewidth;Kn===void 0&&(Kn=1),_e.setLineWidth(Kn*ye()),K.isLineSegments?jt.setMode(D.LINES):K.isLineLoop?jt.setMode(D.LINE_LOOP):jt.setMode(D.LINE_STRIP)}else K.isPoints?jt.setMode(D.POINTS):K.isSprite&&jt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))jt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Kn=K._multiDrawStarts,Ze=K._multiDrawCounts,si=K._multiDrawCount,Bt=Ve?T.get(Ve).bytesPerElement:1,Fr=qe.get(J).currentProgram.getUniforms();for(let jn=0;jn<si;jn++)Fr.setValue(D,"_gl_DrawID",jn),jt.render(Kn[jn]/Bt,Ze[jn])}else if(K.isInstancedMesh)jt.renderInstances(Ye,En,K.count);else if(te.isInstancedBufferGeometry){let Kn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ze=Math.min(te.instanceCount,Kn);jt.renderInstances(Ye,En,Ze)}else jt.render(Ye,En)};function qd(A,W,te,J){L!==null&&A.isNodeMaterial&&L.setObject(J,A),he===!0&&ue.setState(A,te,!1),A.transparent===!0&&A.side===an&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,fa(A,W,J),A.side=vs,A.needsUpdate=!0,fa(A,W,J),A.side=an):fa(A,W,J)}this.compile=function(A,W,te=null){te===null&&(te=A),L!==null&&L.renderStart(A,W,te),E=ce.get(te),E.init(W),S.push(E),te.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),A!==te&&A.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),be=this.localClippingEnabled,he=ue.init(this.clippingPlanes,be),he===!0&&ue.setGlobalState(this.clippingPlanes,W),L!==null&&De.render(E.state.shadowsArray,te,W);let J=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Oe=K.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let Ue=Oe[$e];qd(Ue,te,W,K),J.add(Ue)}else qd(Oe,te,W,K),J.add(Oe)}),E=S.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(A,W,te=null){let J=this.compile(A,W,te);return new Promise(K=>{function Oe(){if(J.forEach(function($e){let Ve=qe.get($e).currentProgram;(Ve===void 0||Ve.isReady())&&J.delete($e)}),J.size===0){K(A);return}setTimeout(Oe,10)}Fe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Eu=null;function Ug(A){Eu&&Eu(A)}function $d(){Ur.stop()}function Yd(){Ur.start()}let Ur=new i0;Ur.setAnimationLoop(Ug),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(A){Eu=A,Ee.setAnimationLoop(A),A===null?Ur.stop():Ur.start()},Ee.addEventListener("sessionstart",$d),Ee.addEventListener("sessionend",Yd),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,W);let te=Ee.enabled===!0&&Ee.isPresenting===!0,J=C!==null&&(z===null||te)&&C.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(W),W=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,W,z),E=ce.get(A,S.length),E.init(W),E.state.textureUnits=ct.getTextureUnits(),S.push(E),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ne.setFromArrayCamera(W):Q.setFromProjectionMatrix(we,Fi,W.reversedDepth),be=this.localClippingEnabled,he=ue.init(this.clippingPlanes,be),w=ke.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let $e=b.xr.getDepthSensingMesh();$e!==null&&Tu($e,W,-1/0,b.sortObjects)}Tu(A,W,0,b.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(O,pe),se=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,se&&B.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&ue.beginShadows();let K=E.state.shadowsArray;if(De.render(K,A,W),he===!0&&ue.endShadows(),(J&&C.hasRenderPass())===!1){let $e=w.opaque,Ue=w.transmissive;if(E.setupLights(),W.isArrayCamera){let Ve=W.cameras;if(Ue.length>0)for(let je=0,xt=Ve.length;je<xt;je++){let Ct=Ve[je];Jd($e,Ue,A,Ct)}se&&B.render(A);for(let je=0,xt=Ve.length;je<xt;je++){let Ct=Ve[je];Zd(w,A,Ct,Ct.viewport)}}else Ue.length>0&&Jd($e,Ue,A,W),se&&B.render(A),Zd(w,A,W)}z!==null&&V===0&&(ct.updateMultisampleRenderTarget(z),ct.updateRenderTargetMipmap(z)),J&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,W),Le.resetDefaultState(),F=-1,X=null,S.pop(),S.length>0?(E=S[S.length-1],ct.setTextureUnits(E.state.textureUnits),he===!0&&ue.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,L!==null&&L.renderEnd()};function Tu(A,W,te,J){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let $e=W.isArrayCamera?ne:Q;if(!A.frustumCulled||A.intersectsFrustum($e)){J&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);let Ue=Se.update(A),Ve=A.material;Ve.visible&&w.push(A,Ue,Ve,te,re.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let $e=W.isArrayCamera?ne:Q;if(!A.frustumCulled||A.intersectsFrustum($e)){let Ue=Se.update(A),Ve=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),re.copy(Ue.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Ve)){let je=Ue.groups;for(let xt=0,Ct=je.length;xt<Ct;xt++){let Ye=je[xt],Pt=Ve[Ye.materialIndex];Pt&&Pt.visible&&w.push(A,Ue,Pt,te,re.z,Ye,W)}}else Ve.visible&&w.push(A,Ue,Ve,te,re.z,null,W)}}}let Oe=A.children;for(let $e=0,Ue=Oe.length;$e<Ue;$e++)Tu(Oe[$e],W,te,J)}function Zd(A,W,te,J){let{opaque:K,transmissive:Oe,transparent:$e}=A;E.setupLightsView(te),he===!0&&ue.setGlobalState(b.clippingPlanes,te),J&&_e.viewport($.copy(J)),K.length>0&&Wl(K,W,te),Oe.length>0&&Wl(Oe,W,te),$e.length>0&&Wl($e,W,te),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Jd(A,W,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let Ye=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new li(1,1,{generateMipmaps:!0,type:Ye?Ai:mi,minFilter:Xs,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Oe=E.state.transmissionRenderTarget[J.id],$e=J.viewport||$;Oe.setSize($e.z*b.transmissionResolutionScale,$e.w*b.transmissionResolutionScale);let Ue=b.getRenderTarget(),Ve=b.getActiveCubeFace(),je=b.getActiveMipmapLevel();b.setRenderTarget(Oe),b.getClearColor(Y),xe=b.getClearAlpha(),xe<1&&b.setClearColor(16777215,.5),b.clear(),se&&B.render(te);let xt=b.toneMapping;b.toneMapping=_s;let Ct=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),he===!0&&ue.setGlobalState(b.clippingPlanes,J),Wl(A,te,J),ct.updateMultisampleRenderTarget(Oe),ct.updateRenderTargetMipmap(Oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Pt=0,En=W.length;Pt<En;Pt++){let tn=W[Pt],{object:jt,geometry:Kn,material:Ze,group:si}=tn;if(Ze.side===an&&jt.layers.test(J.layers)){let Bt=Ze.side;Ze.side=Pn,Ze.needsUpdate=!0,Kd(jt,te,J,Kn,Ze,si),Ze.side=Bt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(ct.updateMultisampleRenderTarget(Oe),ct.updateRenderTargetMipmap(Oe))}b.setRenderTarget(Ue,Ve,je),b.setClearColor(Y,xe),Ct!==void 0&&(J.viewport=Ct),b.toneMapping=xt}function Wl(A,W,te){let J=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Oe=A.length;K<Oe;K++){let $e=A[K],{object:Ue,geometry:Ve,group:je}=$e,xt=$e.material;xt.allowOverride===!0&&J!==null&&(xt=J),Ue.layers.test(te.layers)&&Kd(Ue,W,te,Ve,xt,je)}}function Kd(A,W,te,J,K,Oe){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(b,W,te,J,K,Oe),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(b,W,te,J,A,Oe),K.transparent===!0&&K.side===an&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,b.renderBufferDirect(te,W,J,K,A,Oe),K.side=vs,K.needsUpdate=!0,b.renderBufferDirect(te,W,J,K,A,Oe),K.side=an):b.renderBufferDirect(te,W,J,K,A,Oe),A.onAfterRender(b,W,te,J,K,Oe)}function jd(A){let W=0;for(let te of A)te.texture!==null&&W++;return W}function fa(A,W,te){W.isScene!==!0&&(W=Be);let J=qe.get(A),K=E.state.lights,Oe=E.state.shadowsArray,$e=K.state.version,Ue=me.getParameters(A,K.state,Oe,W,te,E.state.lightProbeGridArray),Ve=me.getProgramCacheKey(Ue),je=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=I.get(A.envMap||J.environment,xt),J.envMapRotation=J.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",qt),je=new Map,J.programs=je,J.programVariants=new Map);let Ct=je.get(Ve);if(Ct!==void 0){if(J.currentProgram===Ct&&J.lightsStateVersion===$e)return ep(A,Ue),Ct}else Ue.uniforms=me.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,te,Ue),A.onBeforeCompile(Ue,b),Ct=me.acquireProgram(Ue,Ve),je.set(Ve,Ct),J.uniforms=Ue.uniforms;let Ye=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=ue.uniform),ep(A,Ue),J.needsLights=Bg(A),J.lightsStateVersion=$e,J.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.sunLights.value=K.state.sun,Ye.sunLightShadows.value=K.state.sunShadow,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.sunShadowMatrix.value=K.state.sunShadowMatrix,Ye.sunShadowCascade.value=K.state.sunShadowCascade,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=jd(E.state.lightProbeGridArray),J.currentProgram=Ct,J.uniformsList=null,Ct}function Fg(A,W,te,J,K){let Oe=qe.get(A),$e=Oe.currentProgram.id+","+J+","+K,Ue=Oe.programVariants.get($e);return Ue===void 0?(Ue=fa(A,W,te),Oe.programVariants.set($e,Ue)):(Oe.currentProgram=Ue,Oe.uniformsList=null,Oe.outputColorSpace=J,Oe.toneMapping=K),Ue}function Qd(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Jo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ep(A,W){let te=qe.get(A);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function kg(A,W,te,J,K){W.isScene!==!0&&(W=Be),ct.resetTextureUnits();let Oe=W.fog,$e=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Ue=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:It.workingColorSpace,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,je=I.get(J.envMap||$e,Ve),xt=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ct=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ye=!!te.morphAttributes.position,Pt=!!te.morphAttributes.normal,En=!!te.morphAttributes.color,tn=_s;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tn=b.toneMapping);let jt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kn=jt!==void 0?jt.length:0,Ze=qe.get(J),si=E.state.lights;if(he===!0&&(be===!0||A!==X)){let fn=A===X&&J.id===F;ue.setState(J,A,fn)}let Bt=!1,Fr=!1;J.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==si.state.version||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==je||J.fog===!0&&Ze.fog!==Oe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ue.numPlanes||Ze.numIntersection!==ue.numIntersection)||Ze.vertexAlphas!==xt||Ze.vertexTangents!==Ct||Ze.morphTargets!==Ye||Ze.morphNormals!==Pt||Ze.morphColors!==En||Ze.morphTargetsCount!==Kn||Ze.numLightProbeGrids!==jd(E.state.lightProbeGridArray)?Bt=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==tn)&&(Fr=!0):(Bt=!0,Ze.__version=J.version);let jn=Ze.currentProgram;(Bt===!0||Fr===!0)&&(jn=Fr===!0?Fg(J,W,K,Ue,tn):fa(J,W,K),L&&J.isNodeMaterial&&L.onUpdateProgram(J,jn,Ze));let Xl=!1,lr=!1,kr=!1,kt=jn.getUniforms(),Vn=Ze.uniforms;if(_e.useProgram(jn.program)&&(Xl=!0,lr=!0,kr=!0),J.id!==F&&(F=J.id,lr=!0),Xl||X!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(D,"projectionMatrix",A.projectionMatrix),kt.setValue(D,"viewMatrix",A.matrixWorldInverse);let Fn=kt.map.cameraPosition;Fn!==void 0&&Fn.setValue(D,ve.setFromMatrixPosition(A.matrixWorld)),it.logarithmicDepthBuffer&&kt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&kt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,lr=!0,kr=!0)}if(Ze.needsLights&&(si.state.sunShadowMap.length>0&&kt.setValue(D,"sunShadowMap",si.state.sunShadowMap,ct),si.state.directionalShadowMap.length>0&&kt.setValue(D,"directionalShadowMap",si.state.directionalShadowMap,ct),si.state.spotShadowMap.length>0&&kt.setValue(D,"spotShadowMap",si.state.spotShadowMap,ct),si.state.pointShadowMap.length>0&&kt.setValue(D,"pointShadowMap",si.state.pointShadowMap,ct)),K.isSkinnedMesh){kt.setOptional(D,K,"bindMatrix"),kt.setOptional(D,K,"bindMatrixInverse");let fn=K.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),kt.setValue(D,"boneTexture",fn.boneTexture,ct))}K.isBatchedMesh&&(kt.setOptional(D,K,"batchingTexture"),kt.setValue(D,"batchingTexture",K._matricesTexture,ct),kt.setOptional(D,K,"batchingIdTexture"),kt.setValue(D,"batchingIdTexture",K._indirectTexture,ct),kt.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&kt.setValue(D,"batchingColorTexture",K._colorsTexture,ct));let es=te.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&fe.update(K,te,jn),(lr||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,kt.setValue(D,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Vn.envMapIntensity.value=W.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=eM()),lr){if(kt.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ze.needsLights&&Og(Vn,kr),Oe&&J.fog===!0&&Ie.refreshFogUniforms(Vn,Oe),Ie.refreshMaterialUniforms(Vn,J,N,Pe,E.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let fn=v,Fn=0;for(let ks of E.state.lightProbeGridArray)ks.texture!==null&&(fn.textures[Fn]=ks.texture,fn.min[Fn]=ks.boundingBox.min,fn.max[Fn]=ks.boundingBox.max,fn.resolution[Fn]=ks.resolution,Fn++);for(let ks in fn)fn[ks].length=Fn;Vn.probesSH.value=fn.textures,Vn.probesMin.value=fn.min,Vn.probesMax.value=fn.max,Vn.probesResolution.value=fn.resolution}Jo.upload(D,Qd(Ze),Vn,ct)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Jo.upload(D,Qd(Ze),Vn,ct),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&kt.setValue(D,"center",K.center),kt.setValue(D,"modelViewMatrix",K.modelViewMatrix),kt.setValue(D,"normalMatrix",K.normalMatrix),kt.setValue(D,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let fn=J.uniformsGroups;for(let Fn=0,ks=fn.length;Fn<ks;Fn++){let np=fn[Fn];nt.update(np,jn),nt.bind(np,jn)}}return jn}function Og(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Bg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,W,te){let J=qe.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=W,qe.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let te=qe.get(A);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,te=0){z=A,H=W,V=te;let J=null,K=!1,Oe=!1;if(A){let Ue=qe.get(A);if(Ue.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,Ue.__webglFramebuffer),$.copy(A.viewport),ge.copy(A.scissor),Ae=A.scissorTest,_e.viewport($),_e.scissor(ge),_e.setScissorTest(Ae),F=-1;return}else if(Ue.__webglFramebuffer===void 0)ct.setupRenderTarget(A);else if(Ue.__hasExternalTextures)ct.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let xt=A.depthTexture;if(Ue.__boundDepthTexture!==xt){if(xt!==null&&qe.has(xt)&&(A.width!==xt.image.width||A.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);let je=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[W])?J=je[W][te]:J=je[W],K=!0):A.samples>0&&ct.useMultisampledRTT(A)===!1?J=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[te]:J=je,$.copy(A.viewport),ge.copy(A.scissor),Ae=A.scissorTest}else $.copy(ae).multiplyScalar(N).floor(),ge.copy(de).multiplyScalar(N).floor(),Ae=j;if(te!==0&&(J=k),_e.bindFramebuffer(D.FRAMEBUFFER,J)&&_e.drawBuffers(A,J),_e.viewport($),_e.scissor(ge),_e.setScissorTest(Ae),K){let Ue=qe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,te)}else if(Oe){let Ue=W;for(let Ve=0;Ve<A.textures.length;Ve++){let je=qe.get(A.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,je.__webglTexture,te,Ue)}}else if(A!==null&&te!==0){let Ue=qe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,te)}F=-1};function tp(A){let W=qe.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=it.textureFormatReadable(A.format),W.__typeReadable=it.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,te,J,K,Oe,$e,Ue=0){if(!(A&&A.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Ve=Ve[$e],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){_e.bindFramebuffer(D.FRAMEBUFFER,Ve);try{let je=A.textures[Ue],xt=je.format,Ct=je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue);let Ye=tp(je);if(Ye.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-J&&te>=0&&te<=A.height-K&&D.readPixels(W,te,J,K,Ce.convert(xt),Ce.convert(Ct),Oe)}finally{let je=z!==null?qe.get(z).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,W,te,J,K,Oe,$e,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Ve=Ve[$e],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(W>=0&&W<=A.width-J&&te>=0&&te<=A.height-K){_e.bindFramebuffer(D.FRAMEBUFFER,Ve);let je=A.textures[Ue],xt=je.format,Ct=je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue);let Ye=tp(je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,Oe.byteLength,D.STREAM_READ),D.readPixels(W,te,J,K,Ce.convert(xt),Ce.convert(Ct),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let En=z!==null?qe.get(z).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,En);let tn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wm(D,tn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Pt),D.deleteSync(tn),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,te=0){let J=Math.pow(2,-te),K=Math.floor(A.image.width*J),Oe=Math.floor(A.image.height*J),$e=W!==null?W.x:0,Ue=W!==null?W.y:0;ct.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,$e,Ue,K,Oe),_e.unbindTexture()},this.copyTextureToTexture=function(A,W,te=null,J=null,K=0,Oe=0){let $e,Ue,Ve,je,xt,Ct,Ye,Pt,En,tn=A.isCompressedTexture?A.mipmaps[Oe]:A.image;if(te!==null)$e=te.max.x-te.min.x,Ue=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,je=te.min.x,xt=te.min.y,Ct=te.isBox3?te.min.z:0;else{let kt=Math.pow(2,-K);$e=Math.floor(tn.width*kt),Ue=Math.floor(tn.height*kt),A.isDataArrayTexture?Ve=tn.depth:A.isData3DTexture?Ve=Math.floor(tn.depth*kt):Ve=1,je=0,xt=0,Ct=0}J!==null?(Ye=J.x,Pt=J.y,En=J.z):(Ye=0,Pt=0,En=0);let jt=Ce.convert(W.format),Kn=Ce.convert(W.type),Ze;W.isData3DTexture?(ct.setTexture3D(W,0),Ze=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ct.setTexture2DArray(W,0),Ze=D.TEXTURE_2D_ARRAY):(ct.setTexture2D(W,0),Ze=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let si=_e.getParameter(D.UNPACK_ROW_LENGTH),Bt=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),Fr=_e.getParameter(D.UNPACK_SKIP_PIXELS),jn=_e.getParameter(D.UNPACK_SKIP_ROWS),Xl=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,tn.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tn.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,je),_e.pixelStorei(D.UNPACK_SKIP_ROWS,xt),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Ct);let lr=A.isDataArrayTexture||A.isData3DTexture,kr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let kt=qe.get(A),Vn=qe.get(W),es=qe.get(kt.__renderTarget),fn=qe.get(Vn.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,es.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Fn=0;Fn<Ve;Fn++)lr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,K,Ct+Fn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Oe,En+Fn)),D.blitFramebuffer(je,xt,je+$e,xt+Ue,Ye,Pt,Ye+$e,Pt+Ue,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||qe.has(A)){let kt=qe.get(A),Vn=qe.get(W);_e.bindFramebuffer(D.READ_FRAMEBUFFER,P),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let es=0;es<Ve;es++)lr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,K,Ct+es):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,K),kr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vn.__webglTexture,Oe,En+es):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vn.__webglTexture,Oe),K!==0?D.blitFramebuffer(je,xt,je+$e,xt+Ue,Ye,Pt,Ye+$e,Pt+Ue,D.COLOR_BUFFER_BIT,D.NEAREST):kr?D.copyTexSubImage3D(Ze,Oe,Ye,Pt,En+es,je,xt,$e,Ue):D.copyTexSubImage2D(Ze,Oe,Ye,Pt,je,xt,$e,Ue);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else kr?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ze,Oe,Ye,Pt,En,$e,Ue,Ve,jt,Kn,tn.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Ze,Oe,Ye,Pt,En,$e,Ue,Ve,jt,tn.data):D.texSubImage3D(Ze,Oe,Ye,Pt,En,$e,Ue,Ve,jt,Kn,tn):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Oe,Ye,Pt,$e,Ue,jt,Kn,tn.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Oe,Ye,Pt,tn.width,tn.height,jt,tn.data):D.texSubImage2D(D.TEXTURE_2D,Oe,Ye,Pt,$e,Ue,jt,Kn,tn);_e.pixelStorei(D.UNPACK_ROW_LENGTH,si),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Fr),_e.pixelStorei(D.UNPACK_SKIP_ROWS,jn),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Xl),Oe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&D.generateMipmap(Ze),_e.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ct.setTextureCube(A,0):A.isData3DTexture?ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ct.setTexture2DArray(A,0):ct.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){H=0,V=0,z=null,_e.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Xh=class extends Oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new st;e.deleteAttribute("uv");let t=new xn({side:Pn}),i=new xn,s=new sl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new _t(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new An(e,i,6),a=new Yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new _t(e,Qo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new _t(e,Qo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new _t(e,Qo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new _t(e,Qo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new _t(e,Qo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new _t(e,Qo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qo(n){return new Qa({color:0,emissive:16777215,emissiveIntensity:n})}var bs=[{id:"nugget",name:"Nugget",kind:"Chick",rar:"common",st:[7,8,5,3],cd:9,pow:"Big flap",txt:"Beats the costume wings for a huge hang-time leap. Tap jump again in the air for 4 seconds."},{id:"slick",name:"Slick",kind:"Penguin",rar:"common",st:[8,5,6,4],cd:8,pow:"Belly slide",txt:"Dives across the court, takes out anyone in the way and comes up with the ball."},{id:"bonk",name:"Bonk",kind:"Ram",rar:"common",st:[6,5,4,9],cd:8,pow:"Headbutt",txt:"Charges horns first, flattening opponents and knocking the ball loose."},{id:"ribbit",name:"Ribbit",kind:"Frog",rar:"common",st:[5,9,6,3],cd:9,pow:"Tongue snatch",txt:"Whips out the costume tongue and pulls the ball in from up to half a court away."},{id:"boulder",name:"Boulder",kind:"Golem",rar:"rare",st:[3,4,5,10],cd:12,pow:"Quake slam",txt:"Leaps up and stomps the court. Every grounded opponent nearby falls over."},{id:"inky",name:"Inky",kind:"Octopus",rar:"rare",st:[6,6,7,5],cd:11,pow:"Ink smoke",txt:"Sets off a thick black smoke cloud for 5 seconds. Opponents inside crawl and can barely aim."},{id:"prickle",name:"Prickle",kind:"Cactus",rar:"rare",st:[4,5,9,6],cd:11,pow:"Spike armour",txt:"Pops long spines for 4 seconds. Anyone who touches Prickle drops the ball."},{id:"gizmo",name:"Gizmo",kind:"Robot",rar:"rare",st:[6,4,8,6],cd:12,pow:"Ball magnet",txt:"Rips the ball from anyone close, then pulls loose balls in for 3 seconds."},{id:"brrutus",name:"Brrutus",kind:"Yeti",rar:"epic",st:[5,6,7,9],cd:12,pow:"Deep freeze",txt:"Locks the closest opponent in a block of ice for over 2 seconds."},{id:"boo",name:"Boo",kind:"Ghost",rar:"epic",st:[8,7,7,3],cd:10,pow:"Vanish",txt:"With the ball, vanishes and reappears nearer the hoop. Without it, appears beside the ball and takes it."},{id:"tank",name:"Tank",kind:"Turtle",rar:"epic",st:[4,4,8,9],cd:13,pow:"Shell wall",txt:"Plants a giant shell for 5 seconds. Opponents and their shots bounce off it."},{id:"ember",name:"Ember",kind:"Dragon",rar:"legend",st:[7,8,9,7],cd:12,pow:"Fireball",txt:"Sets the ball alight. The next shot cannot miss or be blocked, and scores 1 extra."},{id:"orbit",name:"Orbit",kind:"Alien",rar:"legend",st:[6,8,10,5],cd:14,pow:"Black hole",txt:"Opens a black hole that drags opponents in and flings the ball back to Orbit."},{id:"regal",name:"King Regal",kind:"Lion",rar:"legend",st:[7,9,7,9],cd:13,pow:"Royal slam",txt:"Takes off from anywhere for a 3-point dunk. Without the ball, a roar flattens everyone near."},{id:"patch",name:"Patch",kind:"Scarecrow",rar:"legend",st:[8,7,8,6],cd:13,pow:"Leaf dash",txt:"Bursts forward in a swirl of leaves, then keeps a huge speed boost for one whole possession."},{id:"flurry",name:"Flurry",kind:"Snowman",rar:"legend",st:[5,6,9,8],cd:12,pow:"Snow hook",txt:"Needs the ball. A hook shot nobody can block. Undefended it goes in 100% from inside the arc and 80% from outside. Defended, 70% inside and 60% outside."},{id:"stretch",name:"Stretch",kind:"Giraffe",rar:"mythic",st:[5,9,5,12],cd:14,pow:"Snatch block",big:1,up:.85,txt:"Press it on any opponent\u2019s shot. From anywhere on the court he leaps up, snatches the ball out of the air and lands at full sprint.",pas:"Long reach. He blocks, rebounds and contests shots from further away than anyone."},{id:"cinder",name:"Cinder",kind:"Phoenix",rar:"mythic",st:[8,8,12,6],cd:15,pow:"Heat check",txt:"Catches fire for 8 seconds. The green window is far bigger from any spot, and every basket adds 4 more seconds.",pas:"Cold-blooded. Moving and tight defence shrink the green window only half as much."}],Dn=Object.fromEntries(bs.map(n=>[n.id,n])),Ri={common:["Common","#5d6b78"],rare:["Rare","#1f6fb2"],epic:["Epic","#8b3a9c"],legend:["Legendary","#b5730a"],mythic:["Mythic","#c2143f"]},Ss=["common","rare","epic","legend","mythic"];var Gi=Math.PI,so=[{id:"base",name:"Standard",rar:"common",dur:.54,win:1,hop:1,txt:"Clean two-foot form. No surprises.",k:[[0,.38,1.2,-.12],[.35,.34,1.65,-.1],[.7,.14,2.55,-.08],[1,.2,2.98,-.06]]},{id:"push",name:"Push shot",rar:"common",dur:.48,win:.92,hop:.75,txt:"Shoved straight from the chest. Quick but less forgiving.",both:1,k:[[0,.4,1.3,0],[.5,.36,1.8,0],[1,.5,2.72,0]]},{id:"high",name:"High release",rar:"common",dur:.58,win:1.06,hop:1.05,txt:"Let go at full stretch, so it is harder to contest.",hard:.15,k:[[0,.36,1.3,-.1],[.4,.26,2.2,-.1],[.7,.02,2.82,-.1],[1,.08,3.12,-.1]]},{id:"quick",name:"Quick flick",rar:"rare",dur:.42,win:1,hop:.85,txt:"Barely dips before it is gone.",k:[[0,.34,1.6,-.1],[.4,.24,2.3,-.1],[1,.2,2.96,-.06]]},{id:"side",name:"Sidewinder",rar:"rare",dur:.5,win:1.1,hop:1,txt:"Loads up beside the ear and slings across.",k:[[0,.36,1.2,-.3],[.4,.2,1.9,-.42],[.75,.02,2.55,-.46],[1,.18,2.96,-.18]]},{id:"hang",name:"Hang time",rar:"rare",dur:.6,win:1.22,hop:1.45,tuck:1,txt:"Huge lift with a pause at the top. The widest rare window.",k:[[0,.38,1.1,-.1],[.4,.3,1.9,-.1],[.65,.1,2.7,-.08],[.85,.05,2.75,-.08],[1,.2,3,-.06]]},{id:"fade",name:"Fadeaway",rar:"epic",dur:.5,win:1.14,hop:1.1,lean:-.4,kick:1,hard:.35,drift:-2.6,txt:"Drifts back from the hoop, so contests hurt it less.",k:[[0,.36,1.3,-.1],[.4,.28,2,-.12],[.7,.02,2.72,-.12],[1,.12,3.05,-.1]]},{id:"onehand",name:"One hander",rar:"epic",dur:.45,win:1.16,hop:1,solo:1,txt:"The off hand never touches it.",k:[[0,.34,1.2,-.32],[.35,.36,1.9,-.34],[.7,.12,2.7,-.3],[1,.24,3.02,-.2]]},{id:"turn",name:"Turnaround",rar:"epic",dur:.5,win:1.18,hop:1.1,turn:Gi,hard:.25,txt:"Starts with the back to the hoop and spins into the shot.",k:[[0,.4,1.2,0],[.45,.3,2,-.08],[.75,.1,2.7,-.1],[1,.18,3.02,-.08]]},{id:"catapult",name:"Catapult",rar:"legend",dur:.48,win:1.36,hop:1.05,both:1,hard:.2,txt:"Loads behind the head and whips over the top.",k:[[0,.36,1.5,0],[.4,.12,2.65,0],[.72,-.36,2.55,0],[1,.22,3.08,0]]},{id:"lightning",name:"Lightning",rar:"legend",dur:.35,win:1.22,hop:.85,txt:"The fastest release in the game.",k:[[0,.3,2,-.1],[.45,.16,2.6,-.08],[1,.2,3,-.06]]},{id:"cyclone",name:"Cyclone",rar:"legend",dur:.52,win:1.45,hop:1.4,turn:Gi*2,hard:.3,txt:"A full spin in the air before the flick. The biggest window of all.",k:[[0,.36,1.2,-.1],[.4,.24,1.8,0],[.75,.08,2.75,-.08],[1,.2,3.04,-.06]]}],io=[1,.62,2.87,-.04],qh=[-.2,.9,-1.15,1.45],Zs=[{id:"one",name:"One-hand slam",rar:"common",d:.5,h:.45,range:3,pow:.1,fl:0,txt:"Simple and fast.",legs:qh,k:[[0,.35,1.1,-.3],[.45,.2,2.5,-.35],[.72,.05,3.15,-.25],io]},{id:"two",name:"Two-hand power",rar:"common",d:.52,h:.4,range:2.8,pow:.35,fl:0,both:1,hang:.35,txt:"Strong through contact, then hangs on the rim.",legs:[-.5,1.1,-.9,1.3],k:[[0,.4,1.2,0],[.5,.25,2.6,0],[.75,-.08,3.05,0],[1,.62,2.87,0]]},{id:"toma",name:"Tomahawk",rar:"common",d:.58,h:.6,range:3.4,pow:.15,fl:2,txt:"Cocked way back behind the head.",legs:qh,k:[[0,.35,1.1,-.3],[.4,.2,2.4,-.35],[.68,-.5,2.72,-.28],[.85,-.1,3.2,-.2],io]},{id:"reverse",name:"Reverse",rar:"rare",d:.62,h:.6,range:3.2,pow:.25,fl:4,both:1,spin:Gi,txt:"Turns around in the air and throws it in backwards.",legs:[-.7,1.4,-.7,1.4],k:[[0,.4,1.2,0],[.45,.35,2.2,0],[.78,.12,3.12,0],[1,-.58,2.88,0]]},{id:"clutch",name:"Double clutch",rar:"rare",d:.66,h:.75,range:3.4,pow:.3,fl:4,both:1,txt:"Shows it, hides it, then brings it back up.",legs:[-1.2,1.7,-1.2,1.7],k:[[0,.4,1.2,0],[.28,.3,2.8,0],[.55,.42,1.25,0],[.8,-.05,3.05,0],[1,.62,2.87,0]]},{id:"hammer",name:"Side hammer",rar:"rare",d:.6,h:.6,range:3.6,pow:.3,fl:4,roll:.5,txt:"Leans sideways and swings it round the outside.",legs:[.2,1.3,-1.3,1.2],k:[[0,.35,1.1,-.35],[.45,.05,1.9,-.82],[.75,.1,2.8,-.72],[1,.6,2.87,-.06]]},{id:"statue",name:"Statue of Liberty",rar:"rare",d:.68,h:.8,range:4,pow:.1,fl:5,txt:"Arm straight up the whole way.",legs:[.2,.5,-1.2,1.5],k:[[0,.35,1.1,-.3],[.25,.05,3.15,-.28],[.8,0,3.25,-.25],io]},{id:"wind",name:"Windmill",rar:"epic",d:.78,h:.95,range:4,pow:.25,fl:8,txt:"A full circle down, back and over.",legs:[-.3,1.3,-1.1,1.6],k:[[0,.4,1.2,-.3],[.18,.62,2.1,-.3],[.34,.58,1,-.36],[.5,-.12,.82,-.5],[.66,-.62,1.7,-.5],[.82,-.25,2.95,-.38],io]},{id:"t360",name:"360",rar:"epic",d:.74,h:.9,range:3.8,pow:.25,fl:8,spin:Gi*2,txt:"One full spin before the slam.",legs:[-.6,1.5,-.8,1.5],k:[[0,.4,1.2,-.2],[.4,.28,1.9,-.16],[.76,.08,3.05,-.24],io]},{id:"cradle",name:"Rock the cradle",rar:"epic",d:.74,h:.9,range:4,pow:.3,fl:8,txt:"Cuffs the ball on the wrist and rocks it round.",legs:qh,k:[[0,.35,1.1,-.35],[.28,.45,1.5,-.45],[.5,-.45,1.35,-.6],[.7,-.45,2.4,-.52],[.86,-.05,3.15,-.3],io]},{id:"behind",name:"Behind the back",rar:"epic",d:.78,h:.95,range:3.8,pow:.2,fl:9,swap:.52,txt:"Swaps hands behind the back in mid-air.",legs:[-.8,1.6,-.8,1.6],k:[[0,.35,1.1,-.35],[.3,.1,1.5,-.5],[.45,-.36,1.2,-.28],[.58,-.36,1.2,.26],[.7,.15,1.7,.5],[.85,.02,3.05,.3],[1,.62,2.87,.04]]},{id:"east",name:"Eastbay",rar:"legend",d:.84,h:1.1,range:4.4,pow:.3,fl:14,swap:.55,txt:"Between the legs, switches hands and hammers it home.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"scorp",name:"Scorpion",rar:"legend",d:.84,h:1.1,range:4,pow:.35,fl:15,spin:Gi,early:1,lean:-.75,txt:"Back to the hoop, ball up behind like a tail, finished without looking.",legs:[.55,2,.4,2.1],k:[[0,.4,1.2,-.3],[.3,.25,1.3,-.42],[.55,-.45,1.35,-.36],[.75,-.72,2.2,-.24],[.9,-.6,2.95,-.1],[1,-.6,2.86,0]]},{id:"wind360",name:"360 windmill",rar:"legend",d:.9,h:1.2,range:4.2,pow:.3,fl:16,spin:Gi*2,txt:"Full spin and full circle at once.",legs:[-.5,1.5,-1.1,1.6],k:[[0,.4,1.2,-.3],[.2,.6,2,-.3],[.36,.55,1,-.36],[.52,-.12,.85,-.5],[.67,-.6,1.7,-.5],[.83,-.25,2.95,-.38],io]},{id:"east360",name:"360 Eastbay",rar:"legend",d:.94,h:1.3,range:4.2,pow:.3,fl:18,spin:Gi*2,swap:.55,txt:"Spins a full turn while the ball goes between the legs.",legs:[-2.1,1.15,.35,1],k:[[0,.4,1.2,-.3],[.2,.55,1.75,-.32],[.4,.32,.95,-.26],[.55,.12,.78,.08],[.68,.2,1.3,.5],[.84,.04,3.02,.34],[1,.62,2.87,.04]]},{id:"honey",name:"Honey dip",rar:"legend",d:.76,h:1.2,range:4,pow:.5,fl:14,up:.42,hang:.8,txt:"Arm through the rim to the elbow, then hangs there.",legs:qh,k:[[0,.35,1.1,-.3],[.5,.1,2.6,-.3],[.78,0,3.3,-.2],[1,.64,2.55,-.03]]},{id:"flip",name:"Front flip",rar:"legend",d:.96,h:1.35,range:4.4,pow:.3,fl:18,both:1,flip:Gi*2,txt:"A full somersault, then two hands. Only a mascot would try it.",legs:[-1.9,2.1,-1.9,2.1],k:[[0,.4,1.3,0],[.3,.34,1.5,0],[.65,.34,1.6,0],[.86,-.05,3.05,0],[1,.62,2.87,0]]}],ro=[{id:"pump",name:"Fist pump",rar:"common",txt:"Short, sharp and straight back on defence."},{id:"flex",name:"Flex",rar:"common",txt:"Both arms, for everyone at the fence."},{id:"arms",name:"Arms up",rar:"common",txt:"Arms to the sky, holding it."},{id:"shimmy",name:"Shimmy",rar:"rare",txt:"All shoulders."},{id:"salute",name:"Salute",rar:"rare",txt:"Feet together, hand to the brow."},{id:"cold",name:"Cold blood",rar:"rare",txt:"Taps the veins in the forearm."},{id:"nap",name:"Nap time",rar:"epic",txt:"Puts the defence to bed."},{id:"bow",name:"Take a bow",rar:"epic",txt:"Thank you, thank you."},{id:"archer",name:"Archer",rar:"epic",txt:"Draws it back and lets one fly."},{id:"crown",name:"Crown me",rar:"legend",txt:"Sets the crown on, then opens up to the crowd."},{id:"moon",name:"Moon slide",rar:"legend",txt:"Walks forward, goes backward."},{id:"robot",name:"The robot",rar:"legend",txt:"Stiff joints, perfect timing."},{id:"bflip",name:"Backflip",rar:"legend",txt:"In the full costume. Do not try this in yours."}];function $h(n,e){let t=Math.sin,i=Math.abs,s={L:[.4,1.25,.1],R:[-.4,1.25,.1],lean:0,roll:0,cr:.08,yaw:0,hop:0,back:0,flip:0,look:0,tilt:0,fwd:0},r=qn(0,.25,e);if(n==="pump"){let o=i(t(e*7));s.R=[-.26,1.5+.55*o,.42],s.lean=.12,s.cr=.16+.14*(1-o),s.L=[.42,1.35,.2]}else if(n==="flex"){let o=.05*t(e*9);s.L=[.5,2.3+o,.06],s.R=[-.5,2.3+o,.06],s.lean=-.08,s.cr=.2,s.yaw=.3*t(e*3),s.look=-.1}else if(n==="arms")s.L=[.34,1.4+1.4*r,.06],s.R=[-.34,1.4+1.4*r,.06],s.lean=-.12*r,s.look=-.3,s.hop=.12*i(t(e*6))*(e<.9?1:0);else if(n==="shimmy"){let o=t(e*15);s.roll=.17*o,s.yaw=.22*o,s.L=[.58,1.55+.14*o,.22],s.R=[-.58,1.55-.14*o,.22],s.cr=.26,s.lean=.06+.1*t(e*3)}else if(n==="salute"){if(s.R=[-.13,1.3+1.02*r,.3*r+.05],s.L=[.36,1.2,.02],s.cr=0,s.lean=-.04,e>1.25){let o=qn(1.25,1.45,e);s.R=[-.13-.35*o,2.32-.3*o,.3+.2*o]}}else if(n==="cold"){let o=i(t(e*11));s.L=[-.02,1.86,.46],s.R=[.16,1.93+.13*o,.5],s.lean=.06,s.look=.2,s.cr=.12}else if(n==="nap")s.L=[.28,1.5+.78*r,.18],s.R=[.13,1.5+.7*r,.26],s.tilt=-.42*r,s.roll=-.1*r,s.look=.08,s.cr=.1+.04*t(e*4);else if(n==="bow"){let o=qn(.1,.6,e)*(1-qn(1.25,1.7,e));s.lean=1.05*o,s.L=[.72,1.75-.1*o,-.12],s.R=[.1,1.5-.05*o,.36],s.cr=.06}else if(n==="archer"){let o=qn(.2,.85,e),a=e>1?qn(1,1.1,e):0;s.yaw=-.85*r,s.L=[.5*r+.1,1.98,.5],s.R=[.1-.42*o-.3*a,2.02+.2*a,.5-.36*o-.15*a],s.cr=.18,s.look=-.06}else if(n==="crown"){let o=qn(.1,.55,e),a=qn(.95,1.25,e);s.L=[.22+.62*a,1.5+1.22*o-.75*a,.1],s.R=[-.22-.62*a,1.5+1.22*o-.75*a,.1],s.look=.12*o-.35*a,s.lean=-.1*a,s.cr=.1}else if(n==="moon")s.fwd=2.3,s.back=-1.35*qn(0,1.7,e)*1.2,s.lean=.1,s.look=.05,s.L=[.4,1.3+.1*t(e*8),.2*t(e*8)],s.R=[-.14,2.46,.26];else if(n==="robot"){let o=Math.floor(e*4.2)%4,a=[[[.42,1.62,.46],[-.42,1.2,.1]],[[.42,2.2,.2],[-.42,1.62,.46]],[[.62,1.62,.1],[-.42,2.2,.2]],[[.42,1.2,.1],[-.62,1.62,.1]]][o];s.L=a[0],s.R=a[1],s.yaw=[-.4,0,.4,0][o],s.tilt=[.12,-.12,.12,-.12][o],s.cr=o%2?.2:.02}else if(n==="bflip"){let o=(e-.3)/.75;if(o<0)s.cr=.5*qn(0,.3,e),s.L=[.4,1.25,-.25],s.R=[-.4,1.25,-.25];else if(o<1){s.hop=t(o*Gi)*1.45,s.flip=-Gi*2*qn(.05,.95,o);let a=t(o*Gi);s.L=[.3,2.3-a*.9,.15+a*.25],s.R=[-.3,2.3-a*.9,.15+a*.25],s.tuck=a}else s.cr=.45*(1-qn(1.05,1.35,e)),s.L=[.5,2.5,.05],s.R=[-.5,2.5,.05],s.look=-.15}return s}var Ci=Object.fromEntries(ro.map(n=>[n.id,n])),Nn=Object.fromEntries(so.map(n=>[n.id,n])),Hn=Object.fromEntries(Zs.map(n=>[n.id,n]));var _l=n=>{let e=n&&typeof n=="object"?n:{},t=(i,s,r)=>typeof s=="string"&&Object.hasOwn(i,s)?s:r;return{js:t(Nn,e.js,"base"),open:t(Hn,e.open,"one"),traf:t(Hn,e.traf,"two"),cel:t(Ci,e.cel,"pump")}};function p0(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=n[t-1]||i,o=n[t+2]||s,a=Math.max(0,Math.min(1,(e-i[0])/(s[0]-i[0]))),c=a*a,l=c*a,h=[1,2,3].map(u=>{let f=(s[u]-r[u])*.5*(r===i?.6:1),d=(o[u]-i[u])*.5*(o===s?.6:1);return(2*l-3*c+1)*i[u]+(l-2*c+a)*f+(-2*l+3*c)*s[u]+(l-c)*d});return h[1]=Math.min(h[1],2.95-.25*Math.abs(h[2])),h}var qn=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t));function Yh(n,e){let t=Hn[n],i=Math.sin(Math.min(1,e*1.05)*Gi)**.7,s=t.legs;return{ball:p0(t.k,e),both:!!t.both,hand:t.swap&&e>t.swap?0:1,spin:(t.spin||0)*(t.early?qn(.05,.5,e):qn(.1,.82,e)),flip:(t.flip||0)*qn(.12,.84,e),lean:(t.lean||.12)*i,roll:(t.roll||0)*i,legs:[s[0]*i,.25+s[1]*i,s[2]*i,.25+s[3]*i]}}function Zh(n,e){let t=Nn[n];e=Math.min(1,e);let i=qn(.3,1,e);return{ball:p0(t.k,e),both:!!t.both,solo:!!t.solo,hand:1,spin:t.turn?t.turn*(qn(.1,.8,e)-1):0,lean:(t.lean||0)*i,kick:t.kick?i:0,tuck:t.tuck?i:0}}var Wi=17.5,Ts=9.4,pn=15.5,Ht=3.85,ls=.44,ni=.2,yl=pn+.72,tM=1.2,m0=18.8,g0=10.6,Pi=17.6,hi=9.5,Vi=20,Tr=8.4,bl=1/60,co={rookie:{n:"Rookie",green:.1,slop:.25,fool:.45,spd:.8,react:.3,steal:.3,pw:.25,dr:.35,lag:2.6,lvl:1,win:100},pro:{n:"Pro",green:.22,slop:.17,fool:.65,spd:.92,react:.6,steal:.6,pw:.6,dr:.8,lag:5,lvl:2,win:160},star:{n:"All-star",green:.38,slop:.115,fool:.85,spd:1,react:.85,steal:.95,pw:1.2,dr:1.3,lag:9,lvl:4,win:240}},nM=["flutter","slide","ram","tongue","quake","spikes","magnet","ice","fire","leaf","hook","arm","snat","push","heat","cel"],ed={cross:{n:"Crossover",d:.32},behind:{n:"Behind the back",d:.38},tween:{n:"Between the legs",d:.36},spin:{n:"Spin move",d:.46},step:{n:"Step back",d:.4},hesi:{n:"Hesitation",d:.36}},iM=Object.keys(ed),sM=Zs.map(n=>n.id),Qt=Math.random,oo=Math.PI,Jt=(n,e,t)=>Math.max(e,Math.min(t,n)),Js=(n,e,t)=>n+(e-n)*t,Er=n=>n<0?-1:1,_0=n=>n[Qt()*n.length|0],ao=()=>(Qt()+Qt()+Qt()-1.5)/1.5,Rn=Math.hypot,ie=null,Ii=n=>n?-pn:pn,js=n=>n?-1:1,$n=(n,e)=>n.m.st[e]+(n.lvl-1)*.5,at=(...n)=>ie.ev.push(n),Lt=(n,e)=>Rn(n.x-e.x,(n.z||0)-(e.z||0)),Es=n=>({x:Ii(n.team),z:0}),ws=n=>Rn(Ii(n.team)-n.x,n.z),Yn=n=>ie.teams[1-n.team],lo=(n,e)=>e.reduce((t,i)=>!t||Lt(i,n)<Lt(t,n)?i:t,null),td=(n,e)=>Yn(n).filter(t=>Lt(t,n)<e),ln=(n,e)=>{let t=e.x-n.x,i=(e.z||0)-n.z,s=Rn(t,i)||1;return[t/s,i/s]},Sl=(n,e)=>{let[t,i]=ln(n,e);n.dx=t,n.dz=i};function rM(n,e,t,i=1){return{m:Dn[n],team:e,i:t,lvl:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,dx:js(e),dz:0,hand:1,gnd:!0,stun:0,stun0:0,cd:Dn[n].cd*.4,fx:{},ch:0,chT:0,dunk:null,hold:0,mv:null,mvc:0,spam:0,burst:0,beat:0,step:0,got:9,stl:0,safe:0,sw:0,ai:{},pts:0,blk:0,ste:0,ank:0,flair:0,tx:0,ty:0,tz:0,dr:0,hum:null,name:"",load:_l()}}function nd(n){let e=(i,s)=>i.map((r,o)=>Object.assign(rM(r.id,s,o,r.lvl),{hum:r.hum||null,name:r.name||"",load:_l(r.load)})),t=[...e(n.teams[0],0),...e(n.teams[1],1)];return ie={pl:t,teams:[t.filter(i=>!i.team),t.filter(i=>i.team)],score:[0,0],time:n.len*60,ph:"ready",pt:1.4,ot:!1,D:co[n.foe]||co.pro,o:n,inp:n.ctl||[null,null],ctl:[n.ctl&&n.ctl[0]?0:-1,n.ctl&&n.ctl[1]?0:-1],ent:[],eid:1,ev:[],b:{x:0,y:3,z:0,vx:0,vy:0,vz:0,own:null,last:null,shot:null,no:null,noT:0,to:null,fire:!1,snow:!1,idle:0}},id(),at("call","Tip-off"),ie}function y0(n){let e=[["common"],["common","rare"],["rare","epic"],["epic","legend"]][Jt(n-1,0,3)],t=i=>_0(i.filter(s=>e.includes(s.rar))).id;return{js:t(so),open:t(Zs),traf:t(Zs),cel:t(ro)}}function M0(n){ie.teams.forEach((e,t)=>e.forEach((i,s)=>{let r=js(t),o=[0,-4.6,4.6][s];i.x=n<0?-r*(1.4+s*1.2):t===n?-r*(s?1.5:5):-r*(s?-2.5+6:-1.5+1.2),n>=0&&t!==n&&(i.x=-r*(s?5:1.2)*1),i.z=n<0?o:o*1.1,i.y=i.vx=i.vy=i.vz=0,i.gnd=!0,i.dx=r,i.dz=0,i.stun=i.ch=i.beat=i.hold=i.burst=0,i.dunk=i.mv=i.leap=null,i.ai={},i.fx={}}))}function id(){M0(-1),Object.assign(ie.b,{x:0,y:1.6,z:0,vx:0,vy:0,vz:0,own:null,shot:null,to:null,fire:!1,snow:!1,no:null,idle:0}),ie.ph="ready",ie.pt=1.2,ie.tipping=!0}function Ar(n){let e=ie.b;e.own=n,e.shot=e.to=null,e.fire=e.snow=!1,e.last=n.team,n.safe=.5,n.ch=0,n.mv=null,n.got=0,n.ai.plan=null,e.idle=0,ie.ctl[n.team]>=0&&(ie.ctl[n.team]=n.i)}function oM(n){M0(n),Ar(ie.teams[n][0]),ie.ph="ready",ie.pt=.6,ie.tipping=!1}function Jh(n,e,t,i){let s=ie.b;s.own&&(s.own.ch=0,s.own.dunk=s.own.mv=null),s.no=i||s.own,s.noT=.45,s.own=s.shot=s.to=null,s.vx=n,s.vy=e,s.vz=t,s.idle=0}function Ks(n,e,t=0,i=0,s=0){n.dunk&&n.dunk.mega||(ie.b.own===n&&Jh(-n.dx*2+t*.3,5,-n.dz*2+i*.3),n.stun=Math.max(n.stun,e),n.ch=0,n.dunk=n.mv=n.leap=null,n.hold=0,n.vx+=t,n.vz+=i,s&&(n.vy=s,n.gnd=!1),n.stun0=n.stun)}var eu={paint:{n:"Paint",w:.18,c:.6},mid:{n:"Mid-range",w:.126,c:.7},corner:{n:"Corner 3",w:.108,c:.74},three:{n:"Three",w:.09,c:.78},deep:{n:"Deep three",w:.058,c:.85},half:{n:"Way out",w:.027,c:.9}};function Kh(n){let e=ws(n);return e<4?"paint":e<=Tr?"mid":e>Tr+6?"half":e>Tr+2.1?"deep":Math.abs(n.z)>6.4&&Math.abs(Ii(n.team)-n.x)<4.6?"corner":"three"}function aM(n){let e=0,[t,i]=ln(n,Es(n));for(let s of Yn(n)){if(s.stun||s.beat>.15)continue;let r=Lt(n,s)*(s.m.big?.68:1);if(r>2.5)continue;let[o,a]=ln(n,s),c=o*t+a*i;e=Math.max(e,Jt(1-(r-.75)/1.75,0,1)*(c>-.2?1:.5)*(s.y>.25||s.m.big?1.15:.85))}return Math.min(1,e)*(n.m.id==="cinder"?.5:1)}function sd(n){let e=eu[Kh(n)],t=Nn[n.load.js],i=aM(n)*(1-(t.hard||0)),s=e.w*(.62+$n(n,2)*.065)*t.win*(1-.62*i);return n.mvg>2.5&&(s*=n.m.id==="cinder"?.89:.78),n.fx.heat>0&&(s*=2.4),n.step>0?s*=1.3:n.got<.9&&(s*=1.18),n.ink&&(s*=.35),n.fx.fire>0&&(s=1),{z:Kh(n),c:e.c,w:Jt(s,.012,1),con:i}}function b0(n,e){return ie=n,sd(e)}var ho=n=>n.chT/Nn[n.load.js].dur;function S0(n,e,t,i,s){let r=Math.max(t,n.y)+s,o=Math.sqrt(2*Vi*(r-n.y)),a=o/Vi+Math.sqrt(2*(r-t)/Vi);n.vy=o,n.vx=(e-n.x)/a,n.vz=(i-n.z)/a}function lM(n){let e=ie.b,t=Ii(n.team),i=ws(n),s=ho(n),r=sd(n),o=Math.max(0,Math.abs(s-r.c)-r.w),a=n.fx.fire>0,c=o===0,[l,h]=ln(n,Es(n)),u=0,f=0;!a&&!c&&(u=(o*2.1+.1)*(s<r.c?-1:1)+ao()*r.con*.3,f=ao()*(.16+r.con*.35+o*.7)),i>20&&(u+=ao()*(i-19)*.2),n.ch=0,e.own=null,e.x=n.x+l*.2,e.z=n.z+h*.2,e.y=n.y+2.95,S0(e,t+l*u-h*f,Ht,h*u+l*f,.9+i*.17),e.no=n,e.noT=.5,e.last=n.team,e.fire=a,e.snow=!1,e.idle=0,e.shot={by:n,team:n.team,pts:(i>Tr?3:2)+(a?1:0),live:!0,fire:a,perfect:c,t:0},n.fx.fire=0,n.sw=.5,n.step=0,n.dx=l,n.dz=h,at("shot",c?1:0),at("fb",ie.pl.indexOf(n),c?"Perfect":(s<r.c?r.c-s>.2?"Very early":"Early":s-r.c>.2?"Very late":"Late")+(r.con>.45?", contested":""),c?1:0)}function w0(n){let e=Yn(n).some(t=>!t.stun&&Lt(n,t)<2.4);return Hn[e?n.load.traf:n.load.open]}function E0(n){if(n.y>.9)return!1;let e=ws(n),t=w0(n);if(e<2.3)return!0;let[i,s]=ln(n,Es(n));return e<t.range+$n(n,1)*.06&&n.vx*i+n.vz*s>2.6}function T0(n,e){let t=e?Hn[n.load.open]:w0(n),i=Ii(n.team),s=js(n.team),r=n.x-i,o=n.z,a=Rn(r,o)||1;r/=a,o/=a,r*s>-.3&&(r=-.3*s,o=Er(n.z||1)*.954),n.ch=0,n.mv=null,n.dunk={id:t.id,t:0,d:e?Math.max(1,t.d*1.2):t.d,x0:n.x,y0:n.y,z0:n.z,tx:i+r*.62,tz:o*.62,ty:Ht-2.73+(t.up||0),pts:e?3:2,mega:e,tried:new Set},n.dx=-r,n.dz=-o,n.gnd=!1,at("jump")}function cM(n,e,t){if(ie.b.own!==n||n.ch||n.dunk||n.stun||n.mvc>0||!n.gnd)return;let[s,r]=ln(n,Es(n)),o=Rn(e,t),a,c=-r,l=s,h=0,u=0,f=0,d=0;o>.2&&(f=(e*s+t*r)/o,d=(e*c+t*l)/o);let p=lo(n,Yn(n)),y=6.2+$n(n,0)*.28;if(o<=.2?a="hesi":f<-.5?a="step":f>.72?a="spin":a=n.lastMv==="cross"&&n.spam>.2?"behind":n.lastMv==="behind"&&n.spam>.2?"tween":"cross",a==="hesi")h=n.vx*.15,u=n.vz*.15;else if(a==="step")h=-s*(y+1.2)+c*d*2,u=-r*(y+1.2)+l*d*2,n.step=.85;else if(a==="spin"){let[x,M]=ln(n,p),v=Er(-(x*c+M*l)||Qt()-.5);h=s*y*.95+c*v*3.6,u=r*y*.95+l*v*3.6}else{let x=Er(d);h=c*x*y*1.02+s*2.4,u=l*x*y*1.02+r*2.4,n.hand=0}let g=n.handS??-1,m=g;a!=="hesi"&&(m=-g),n.mv={k:a,t:0,d:ed[a].d,vx:h,vz:u,h0:g},n.handS=m,n.mvc=ed[a].d+.14,n.lastMv=a,n.burst=a==="hesi"?.9:.4,at("move",a);for(let x of Yn(n)){if(Lt(n,x)>2.5||x.stun||x.fx.spikes>0)continue;let v=.42+($n(n,0)-$n(x,0))*.03+(x.sw>0||x.stl>.3?.25:0)+(x.y>.2?.2:0)-n.spam*.16+(a==="hesi"?.05:0),w=Qh(x)&&!Qh(n)?n.team&&ie.o.foe!=="friend"?ie.D.fool:.65:1;Qt()<Jt(v,.1,.9)*w&&(a!=="hesi"&&Qt()<.2+$n(n,0)*.012?(Ks(x,1.25,h*.12,u*.12),n.ank++,at("call","Ankle breaker"),at("hit",x.x,x.y,x.z)):x.beat=.62)}n.spam=Math.min(3,n.spam+1)}function hM(n){let e=ie.b;if(n.stun||n.dunk||n.hold)return;if(e.own===n){E0(n)?T0(n):n.ch||(n.ch=1,n.chT=0,n.mv=null,n.mvg=Rn(n.vx,n.vz)*(n.step>0?.2:1),n.hop=!n.gnd);return}if(n.stl>0)return;n.stl=.7,n.sw=.3;let t=e.own;if(t&&t.team!==n.team&&Lt(n,t)<1.65&&Math.abs(t.y-n.y)<1.2&&!t.dunk){if(Sl(n,t),t.fx.spikes>0)return Ks(n,.9,-n.dx*5,-n.dz*5,3);if(t.safe>0)return;let[i,s]=ln(t,n),r=i*t.dx+s*t.dz<-.2;Qt()<Jt(.34+($n(n,3)-$n(t,3))*.03+(r?.15:0),.1,.7)*(t.mv?.35:1)*(t.ch?.6:1)?(Ar(n),n.ste++,at("call","Steal"),at("steal")):n.beat=Math.max(n.beat,.28)}}function uM(n,e,t){let i=ie.b,s=ie.teams[n.team];if(!n.stun){if(i.own===n){let r=s.filter(d=>d!==n);if(!r.length||n.dunk)return;let o=Rn(e,t),a=o>.2?e/o:n.dx,c=o>.2?t/o:n.dz,l=d=>{let[p,y]=ln(n,d);return p*a+y*c-Lt(n,d)*.02-(d.stun?1:0)},h=r.sort((d,p)=>l(p)-l(d))[0],u=Lt(n,h),f=.18+u/22;Sl(n,h),i.x=n.x+n.dx*.4,i.z=n.z+n.dz*.4,i.y=n.y+1.8,i.own=null,i.vx=(h.x+h.vx*f*.7-i.x)/f,i.vz=(h.z+h.vz*f*.7-i.z)/f,i.vy=(h.y+1.7-i.y)/f+Vi*f/2,i.no=n,i.noT=.4,i.to=h,i.last=n.team,i.shot=null,i.idle=0,n.ch=0,n.mv=null,n.sw=.2,at("pass")}else if(ie.ctl[n.team]>=0&&s.length>1){let r=s.filter(o=>o!==n).sort((o,a)=>Lt(o,i)-Lt(a,i));ie.ctl[n.team]=r[0].i}}}function fM(n){n.stun||n.dunk||n.hold||(n.gnd||n.fx.flutter>0)&&(n.vy=n.gnd?6.5+$n(n,1)*.18:5.4,n.gnd=!1,at("jump"))}function Qf(n,e,t,i,s){ie.ent.push({id:ie.eid++,k:e,p:n,team:n.team,x:t,z:i,nx:n.dx,nz:n.dz,l:s,t:0})}var ci=(n,e,t=3)=>{let i=ie.b.own;return i&&i.team!==n.team&&Lt(n,i)<e&&Math.abs(i.y-n.y)<t},ea=n=>(Sl(n,ie.b),!0),x0=n=>ie.b.own===n&&Lt(lo(n,Yn(n)),n)<2,dM={inside:[1,.7],outside:[.8,.6]},A0=(n,e)=>e.some(t=>!t.stun&&Lt(t,n)<1.9&&t.y+2>n.y);function pM(n){let e=ie.b,t=Ii(n.team),i=ws(n),s=i>Tr,r=Qt()<dM[s?"outside":"inside"][A0(n,Yn(n))?1:0],[o,a]=ln(n,Es(n));n.ch=0,n.mv=null,n.dx=o,n.dz=a,n.fx.hook=.6,n.gnd&&(n.vy=5,n.gnd=!1),e.own=null,e.x=n.x,e.z=n.z,e.y=n.y+3.15;let c=r?0:(Qt()<.5?-1:1)*(ls+.05);S0(e,t+o*c,Ht+(r?0:.15),a*c,1.2+i*.15),e.no=n,e.noT=.5,e.last=n.team,e.fire=!1,e.snow=!0,e.idle=0,e.to=null,e.shot={by:n,team:n.team,pts:s?3:2,live:!0,fire:!1,hook:r?"in":"out",perfect:r,t:0},at("shot",0)}var ta=n=>n.shot&&(n.shot.fire||n.shot.hook&&n.shot.live),Ml=n=>ie.b.shot&&ie.b.shot.live&&ie.b.shot.team!==n.team&&!ta(ie.b);function R0(n){let e=ie.b,t=Math.max(0,e.vy),i=e.vy*e.vy+2*Vi*Math.max(0,e.y-Ht-.1),s=(e.vy+Math.sqrt(i))/Vi,r=Jt(Math.min(.3,s-.05),.06,.3);n.fx.arm=0,n.fx.snat=r,n.leap={t:0,d:r,x0:n.x,y0:n.y,z0:n.z,tx:Jt(e.x+e.vx*r,-Pi,Pi),tz:Jt(e.z+e.vz*r,-hi,hi),ty:Math.max(.6,e.y+e.vy*r-Vi*r*r/2-2.95*1.1),bx:e.x+e.vx*r,bz:e.z+e.vz*r},n.gnd=!1,n.ch=0,Sl(n,{x:n.leap.tx,z:n.leap.tz}),at("leap",n.x,n.y,n.z)}var jh={stretch:{quick:1,u(n){Ml(n)?R0(n):n.fx.arm=1.4},ai:n=>Ml(n)||ie.b.own&&ie.b.own.team!==n.team&&ie.b.own.ch>0},cinder:{u(n){n.fx.heat=8},ai:n=>ie.b.own===n&&ws(n)<15},patch:{u(n){n.fx.leaf=25,n.had=ie.b.own?.team===n.team,n.vx=n.dx*13,n.vz=n.dz*13},ai:n=>ie.b.own===n||ie.b.own?.team===n.team},flurry:{needsBall:!0,u:pM,ai:n=>ie.b.own===n&&ws(n)<(A0(n,Yn(n))?Tr:11)},nugget:{u(n){n.fx.flutter=4,n.vy=8,n.gnd=!1},ai:n=>!ie.b.own&&ie.b.y>2.8&&Lt(ie.b,n)<3},slick:{u(n){ci(n,6)&&ea(n),n.fx.slide=.6,n.hit=new Set},ai:n=>ci(n,4.5,1)&&ea(n)},bonk:{u(n){ci(n,6)&&ea(n),n.fx.ram=.5,n.hit=new Set},ai:n=>ci(n,4,1)&&ea(n)},ribbit:{u(n){let e=ie.b,t=e.own;Sl(n,e);let i=t!==n&&Lt(e,n)<15&&!(t&&t.team===n.team)&&!(t&&t.dunk&&t.dunk.mega)&&!ta(e);n.fx.tongue=.36,n.tx=i?e.x:n.x+n.dx*5,n.tz=i?e.z:n.z+n.dz*5,n.ty=i?e.y:n.y+2.2,i&&(t&&(t.ch=0,t.dunk=t.mv=null),Ar(n),at("call","Snatched"))},ai:n=>ci(n,13,5)||!ie.b.own&&!ie.b.shot&&Lt(ie.b,n)<13},boulder:{u(n){n.vy=8.5,n.gnd=!1,n.fx.quake=3},ai:n=>ci(n,5,.5)},inky:{u(n){let e=ie.b.own===n?0:1.5;Qf(n,"ink",n.x+n.dx*e,n.z+n.dz*e,5)},ai:n=>ci(n,4,3)},prickle:{u(n){n.fx.spikes=4},ai:n=>x0(n)||ci(n,2,1)},gizmo:{u(n){n.fx.magnet=3;let e=ie.b.own;e&&e.team!==n.team&&Lt(e,n)<4.5&&!(e.dunk&&e.dunk.mega)&&(Jh((n.x-e.x)*2,5,(n.z-e.z)*2,e),at("call","Yoink"))},ai:n=>ci(n,4,3)||!ie.b.own&&!ie.b.shot},brrutus:{u(n){let e=ie.b.own&&ie.b.own.team!==n.team?ie.b.own:lo(n,Yn(n));Lt(e,n)>18||(Ks(e,2.3),e.fx.ice=e.stun,at("frost",e.x,e.y,e.z),at("call","Frozen"))},ai:n=>ci(n,10,9)||x0(n)},boo:{u(n){let e=ie.b,t=e.own;if(at("puff",n.x,n.y,n.z),t===n){let[i,s]=ln(n,Es(n)),r=Math.min(10,Math.max(0,ws(n)-2));n.x+=i*r,n.z+=s*r,n.dx=i,n.dz=s}else if(t&&t.team===n.team)n.x=Ii(n.team)-js(n.team)*3,n.z=0;else{let i=t?t.dx*.9:0,s=t?t.dz*.9:0;n.x=Jt(e.x+i,-Pi,Pi),n.z=Jt(e.z+s,-hi,hi),n.y=t?t.y:Jt(e.y-1.6,0,2),n.gnd=!1,n.vy=0,!(t&&t.dunk&&t.dunk.mega)&&!ta(e)&&(t&&(t.ch=0,t.dunk=t.mv=null),Ar(n),at("call","Boo"))}at("puff",n.x,n.y,n.z)},ai:n=>ci(n,30,2)||ie.b.own===n&&ws(n)>6},tank:{u(n){ci(n,8)&&ea(n),Qf(n,"wall",Jt(n.x+n.dx*1.5,-Pi,Pi),Jt(n.z+n.dz*1.5,-hi,hi),5)},ai:n=>ci(n,4,2)&&ea(n)},ember:{u(n){n.fx.fire=7},ai:n=>ie.b.own===n&&ws(n)<14},orbit:{u(n){let e=ie.b.own&&ie.b.own.team!==n.team?ie.b.own:lo(n,Yn(n)),[t,i]=ln(e,n);Qf(n,"hole",Jt(e.x+t*1.6,-pn,pn),Jt(e.z+i*1.6,-hi,hi),2.8)},ai:n=>ci(n,30,9)},regal:{u(n){ie.b.own===n?T0(n,!0):(td(n,5.5).forEach(e=>{let[t,i]=ln(n,e);Ks(e,1.4,t*9,i*9,4)}),at("ring",n.x,n.z),at("call","Roar"))},ai:n=>ie.b.own===n||ci(n,4,2)}};function mM(n){n.cd>0||n.stun||n.dunk||n.leap||n.hold||ie.ph!=="play"||n.fx.leaf>0||jh[n.m.id].needsBall&&ie.b.own!==n||(n.cd=n.m.cd,jh[n.m.id].u(n),at("power",n.x,n.z))}function C0(n,e,t,i,s,r){if(ie.ph!=="play")return;ie.score[n]+=e,t&&t.team===n&&(t.pts+=e),ie.ph="dead",ie.pt=1.9,ie.win=n;for(let a of ie.pl)a.fx.leaf=a.fx.push=0;t&&t.fx.heat>0&&(t.fx.heat=Math.min(12,t.fx.heat+4)),at("score",n,i||"",s?1:0),s&&t&&t.team===n&&!t.stun&&(t.fx.cel=1.85,at("green",ie.pl.indexOf(t)));let o=r&&Hn[r].name;at("call",i==="mega"?"Royal "+o.toLowerCase():i==="poster"?"Poster, "+o.toLowerCase():i==="dunk"?o:i==="fire"?"Fireball, +"+e:i==="hook"?"Snow hook, "+e+" points":s?e>2?"Swish, 3 points":"Swish":e>2?"3 points":"Bucket"),ie.ot&&(ie.over=!0)}var gM={paint:1.25,mid:1.1,corner:1,three:.9,deep:.5,half:.2};function xM(n,e){let t=sd(n),i=Jt(e.green*(.55+$n(n,2)*.065)*gM[t.z]*(1-.85*t.con)*(n.fx.heat>0?2:1)*(n.mvg>2.5?.8:1),.02,.85);if(n.fx.fire>0||Qt()<i)return t.c+ao()*t.w*.5;let s=t.w+.012+Math.abs(ao())*e.slop*(1+t.con*.9)+Qt()*e.slop*.3;return Jt(t.c+s*(Qt()<.55?-1:1),.12,1.17)}function vM(n,e){let t=ie.b,i={mx:0,mz:0},s=js(n.team),r=Es(n),o=t.own,a=ie.teams[n.team],c=n.team&&ie.o.foe!=="friend"||ie.o.auto?ie.D:co.pro,l=lo(n,Yn(n)),h=Lt(l,n),u=n.ai;if(n.stun||n.dunk||n.hold)return i;let f=C=>Qt()<C*e,d=(C,b,R=.3)=>{let L=C-n.x,k=b-n.z,P=Rn(L,k);if(P>R){let G=Math.min(1,P/.9);i.mx=L/P*G,i.mz=k/P*G}},p=(C,b)=>[r.x-s*C*Math.cos(b),Jt(C*Math.sin(b),-8.9,8.9)];if(n.cd<=0&&f(c.pw*(jh[n.m.id].quick?6:1.6))&&jh[n.m.id].ai(n)&&(i.power=1),o===n){let C=ws(n);if(u.held=(u.held||0)+e,n.ch)return ho(n)>=u.rel&&(i.release=1),i;if(!u.plan){let F=$n(n,2),X=Qt()<(F>7?.42:.62);u.plan=X?"rim":p(_0([5.6,9.2,9.4,9.3]),ao()*1.5),u.held=0,u.wig=ao()}let b=u.plan==="rim",R=b?[r.x-s*1.2,u.wig*1.4]:u.plan,[L,k]=ln(n,{x:R[0],z:R[1]}),[P,G]=ln(n,l),H=h<2.1&&P*L+G*k>.35&&!l.stun&&l.beat<=0;if(b&&E0(n)&&(C<2.6||Qt()<.2))return i.act=1,i.mx=L,i.mz=k,i;let V=!b&&Rn(R[0]-n.x,R[1]-n.z)<.5,z=h>2.4||l.stun||l.beat>0;if(V||u.held>5.5&&C<11||z&&C<9.6&&C>4&&f(.55+(n.step>0?3:0))||n.fx.fire>0&&C<12)return i.act=1,u.rel=xM(n,c),i;if(d(R[0],R[1]),H){let F=-k,X=L,$=Math.sin(ie.time*1.7+n.i)>0?1:-1;if(i.mx=i.mx*.55+F*$*.75,i.mz=i.mz*.55+X*$*.75,f(c.dr*2.6)){let ge=Qt();i.dr=1,ge<.5?(i.mx=F*$,i.mz=X*$):ge<.75?(i.mx=L,i.mz=k):ge<.9?(i.mx=-L,i.mz=-k):i.mx=i.mz=0}a.length>1&&f(1.1)&&(i.pass=1)}return i}if(!o){let C=(t.vy+Math.sqrt(Math.max(0,t.vy*t.vy+2*Vi*Math.max(0,t.y-.8))))/Vi,b={x:Jt(t.x+t.vx*Math.min(C,1.2),-Pi,Pi),z:Jt(t.z+t.vz*Math.min(C,1.2),-hi,hi)};if(t.shot&&t.shot.live){let L=js(t.shot.team);b={x:Ii(t.shot.team)-L*(1.5+n.i*.7),z:[.4,-1.8,1.8][n.i]*(n.team?-1:1)}}return lo(b,a.filter(L=>!L.stun))===n||t.to===n||t.shot&&t.shot.live?(d(b.x,b.z,.2),n.gnd&&t.y>2.7&&t.y<4.5&&Lt(t,n)<1.1&&t.vy<2&&f(7*c.react+2)&&(i.jump=1)):d(b.x-s*(3+n.i*1.5),b.z+(n.i%2?3.5:-3.5),.8),i}if(o.team===n.team){let C=a.filter(P=>P!==o).indexOf(n),b=Math.atan2(o.z,(r.x-o.x)*s);u.cut=(u.cut||0)-e,u.cut<-3-n.i&&f(.35)&&(u.cut=1.3);let R=Jt(b+(C?-1:1)*(b>.4?-1.15:(b<-.4,1.15))*(C&&Math.abs(b)>.4?1.6:1),-1.45,1.45),[L,k]=u.cut>0?[r.x-s*2.2,Math.sin(R)*1.6]:p(9.1,R);return d(L,k,.6),i.look=o,i}let y=Yn(n),g={x:-r.x,z:0},m=a.filter(C=>!C.stun),x=y[n.i]||o;if(x!==o){let C=a[o.i];(!C||C.stun||C.beat>0)&&lo(o,m)===n&&(x=o)}let M=1-Math.exp(-c.lag*e);u.gx=u.gx==null?x.x:Js(u.gx,x.x+x.vx*.12,M),u.gz=u.gz==null?x.z:Js(u.gz,x.z+x.vz*.12,M);let v={x:u.gx,z:u.gz},w=ln(v,g),E=Lt(v,g),_=x===o?E>13?2.4:E>9.5?1.5:1.1:Math.min(3,E*.3);d(v.x+w[0]*Math.min(_,E*.7),v.z+w[1]*Math.min(_,E*.7),.2),i.look=x===o?o:t;let S=Lt(n,o);if(x===o){let C=n.m.big?1.5:1;(o.ch||o.dunk)&&S<(n.m.big?3.2:2.3)&&n.gnd&&f((o.dunk?8:5.5)*c.react*C)&&(i.jump=1),S<1.5&&!o.ch&&f(c.steal*1.3)&&(i.act=1)}else(o.dunk||n.m.big&&o.ch)&&S<(n.m.big?3.4:2.6)&&n.gnd&&f(5*c.react*(n.m.big?1.8:1))&&(i.jump=1);return i}var P0=(n,e,t)=>{t&&!n[e]&&(n["e"+e]=1),n[e]=t};function _M(n,e){let t={mx:n.mx||0,mz:n.mz||0};for(let s of["jump","act","pass","power","dr"])n["e"+s]&&(t[s]=1,n["e"+s]=0);e.ch&&!n.act&&(t.release=1,n.hold!=null&&(Math.abs(n.hold-e.chT)<.3&&(e.chT=n.hold),n.hold=null));let i=ie.b.own;return i&&i.team!==e.team&&Lt(e,i)<3.6&&(t.look=i),t}var Qh=n=>n.hum||(ie.ctl[n.team]===n.i?ie.inp[n.team]:null);function I0(n,e=bl){ie=n;let t=ie.b;if(ie.ph==="over")return;if(ie.ph==="ready"){if(ie.pt-=e,ie.pt<=0){ie.ph="play",ie.tipping&&(t.vy=10,t.vx=(Qt()-.5)*1.2,t.vz=Qt()-.5,at("whistle"));for(let s of ie.pl){let r=Qh(s);r&&(r.ejump=r.eact=r.epass=r.epower=r.edr=0)}}}else if(ie.ph==="play"){if(ie.time-=e,ie.time<=0&&(ie.time=0,!ie.ot&&!(t.shot&&t.shot.live)&&!(t.own&&t.own.dunk)))if(at("buzz"),ie.score[0]===ie.score[1])ie.ot=!0,at("call","Overtime, next basket wins"),id();else{ie.ph="over";return}}else if(ie.ph==="dead"&&(ie.pt-=e,ie.pt<=0)){if(ie.over||ie.time<=0&&ie.score[0]!==ie.score[1]&&!ie.ot){at("buzz"),ie.ph="over";return}ie.time<=0&&!ie.ot&&(ie.ot=!0,at("call","Overtime, next basket wins")),oM(1-ie.win)}let i=ie.ph==="play";for(let s of ie.pl){for(let l in s.fx)s.fx[l]=Math.max(0,s.fx[l]-e);for(let l of["stun","stl","safe","sw","mvc","beat","burst","step","hold"])s[l]=Math.max(0,s[l]-e);if(s.spam=Math.max(0,s.spam-e*.75),s.got+=e,i&&!(s.fx.leaf>0)&&(s.cd=Math.max(0,s.cd-e)),s.fx.push>0&&t.own!==s&&(s.fx.push=0),s.armed&&!(s.fx.arm>0)&&!s.leap&&(s.cd=Math.min(s.cd,2.5)),s.armed=s.fx.arm>0,s.armed&&!s.stun&&!s.dunk&&i&&Ml(s)&&(R0(s),s.armed=!1),s.fx.leaf>0){let l=t.own;l&&l.team===s.team?s.had=!0:l&&s.had&&(s.fx.leaf=0)}let r=Qh(s),o=i?r?_M(r,s):vM(s,e):{mx:0,mz:0},a=Rn(o.mx,o.mz);a>1&&(o.mx/=a,o.mz/=a,a=1),s.ink=!1;let c=(4.7+$n(s,0)*.33)*(r?1:s.team&&ie.o.foe!=="friend"?ie.D.spd:.95);t.own===s&&(c*=.93),s.ch&&(c*=.12),s.fx.flutter>0&&(c*=1.2),s.fx.leaf>0&&(c*=1.65),s.fx.push>0&&(c*=1.6),s.burst>0&&!s.mv&&(c*=1.28),s.beat>0&&(c*=.22);for(let l of ie.ent)l.k==="ink"&&l.team!==s.team&&Lt(s,l)<2.7&&s.y<2&&(s.ink=!0,c*=.3);if(s.stun){let l=Math.exp(-3.5*e);s.vx*=l,s.vz*=l}else if(!s.dunk&&!s.leap){if(o.power&&mM(s),o.jump&&fM(s),o.dr&&cM(s,o.mx,o.mz),o.act&&hM(s),o.pass&&uM(s,o.mx,o.mz),s.ch&&t.own===s&&(o.release||ho(s)>1.18)&&lM(s),s.ch){let u=Nn[s.load.js];if(s.chT+=e,!s.hop&&s.gnd&&s.chT>u.dur*.22&&(s.hop=!0,s.vy=4.6*Math.sqrt(u.hop),s.gnd=!1,u.drift)){let[f,d]=ln(s,Es(s));s.vx+=f*u.drift,s.vz+=d*u.drift}}if(s.mv){let u=s.mv;u.t+=e;let f=u.t/u.d,d=u.k==="hesi"?1:1-.35*f;s.vx=u.vx*d,s.vz=u.vz*d,f>=1&&(s.mv=null)}else if(!s.dunk){let u=(s.gnd?44:s.fx.push>0?24:9)*(s.fx.leaf>0||s.fx.push>0?1.5:1)*e,f=o.mx*c-s.vx,d=o.mz*c-s.vz,p=Rn(f,d);if(s.gnd||a>.1){let y=Math.min(1,u/(p||1));s.vx+=f*y,s.vz+=d*y}}let l=0,h=0;if(s.ch?[l,h]=ln(s,Es(s)):o.look&&t.own!==s?[l,h]=ln(s,o.look):a>.15&&!(s.mv&&s.mv.k==="step")?(l=o.mx/a,h=o.mz/a):t.own===s&&a<=.15&&([l,h]=ln(s,Es(s))),l||h){let u=Math.atan2(s.dz,s.dx),d=Math.atan2(h,l)-u;d=Math.atan2(Math.sin(d),Math.cos(d));let p=u+Jt(d,-14*e,14*e);s.dx=Math.cos(p),s.dz=Math.sin(p)}}if(s.fx.slide>0&&(s.vx=s.dx*13,s.vz=s.dz*13),s.fx.ram>0&&(s.vx=s.dx*12,s.vz=s.dz*12),s.fx.slide>0||s.fx.ram>0){for(let l of Yn(s))if(!s.hit.has(l)&&Lt(l,s)<1.2&&Math.abs(l.y-s.y)<1.3){s.hit.add(l);let h=t.own===l,u=s.fx.ram>0,f=u?10:3;Ks(l,u?1.5:1.2,s.dx*f,s.dz*f,u?4:2.5),at("hit",l.x,l.y,l.z),at("call",u?"Bonk":"Wipeout"),h&&!u&&Ar(s)}}if(s.fx.slide>0&&!t.own&&!t.shot&&Lt(t,s)<1.2&&t.y<1.6&&Ar(s),s.fx.spikes>0){for(let l of Yn(s))if(!l.stun&&Lt(l,s)<1.2&&Math.abs(l.y-s.y)<1.5){let[h,u]=ln(s,l);Ks(l,1,h*7,u*7,3),at("hit",l.x,l.y,l.z)}}if(s.leap){let l=s.leap;l.t+=e;let h=Jt(l.t/l.d,0,1),u=1-(1-h)**2;if(s.x=Js(l.x0,l.tx,u),s.z=Js(l.z0,l.tz,u),s.y=Js(l.y0,l.ty,u),s.vx=s.vy=s.vz=0,s.gnd=!1,h>=1||!Ml(s)){let f=Ml(s);s.leap=null,s.fx.snat=0,f&&(Ar(s),s.blk++,s.safe=1.1,s.fx.push=3.8,s.vx=js(s.team)*8,s.dx=js(s.team),s.dz=0,s.vy=-1,at("call","Snatch block"),at("block"),at("snatch",s.x,s.y+2.9,s.z))}}else if(s.dunk){let l=s.dunk,h=Hn[l.id];l.t+=e;let u=Jt(l.t/l.d,0,1),f=u<.9?u/.9:1;if(s.x=Js(l.x0,l.tx,f),s.z=Js(l.z0,l.tz,f),s.y=Js(l.y0,l.ty,f)+Math.sin(u*oo)*(h.h+(l.mega?.6:0)),s.vx=s.vy=s.vz=0,!l.mega)for(let d of Yn(s))s.dunk&&!d.gnd&&!d.stun&&!l.tried.has(d)&&u>.15&&u<.92&&Lt(d,s)<(d.m.big?1.9:1.25)&&Math.abs(d.y-s.y)<1.7&&(l.tried.add(d),Qt()<Jt(.52+(d.m.big?.12:0)+($n(d,3)-$n(s,3))*.035,.15,.8)*(1-h.pow)&&(Jh(-s.dx*6,4,-s.dz*6),d.blk++,d.sw=.4,at("call","Rejected"),at("block"),s.stun=.4,s.stun0=.4));if(s.dunk&&u>=1){let d=!l.mega&&Yn(s).filter(p=>!p.stun&&Lt(p,s)<1.7);t.own=null,t.x=Ii(s.team),t.z=0,t.y=Ht-.25,t.vx=t.vz=0,t.vy=-8,t.no=s,t.noT=.8,t.shot=null,s.dunk=null,s.hold=h.hang||.08,s.sw=.4,s.flair+=h.fl,ie.ph==="play"&&C0(s.team,l.pts,s,l.mega?"mega":d.length&&l.tried.size?"poster":"dunk",!1,l.id),d.length&&d.forEach(p=>{let[y,g]=ln(s,p);Ks(p,1.3,y*4,g*4,2)}),l.mega&&td(s,5).forEach(p=>{let[y,g]=ln(s,p);Ks(p,1.2,y*6,g*6,3)})}}else if(s.hold>0)s.vx=s.vy=s.vz=0,s.gnd=!1;else{let l=Vi;s.fx.flutter>0&&s.vy<0&&(l*=.3),s.ch&&s.vy<1.5&&(l*=.55),s.vy-=l*e,s.y+=s.vy*e,s.x+=s.vx*e,s.z+=s.vz*e,s.y<=0?(!s.gnd&&s.fx.quake>0&&(s.fx.quake=0,td(s,6.5).filter(h=>h.y<.5).forEach(h=>Ks(h,1.6,0,0,2.5)),at("quake",s.x,s.z),at("call","Quake")),s.y=0,s.vy=0,s.gnd=!0):s.y>0&&(s.gnd=!1)}s.x=Jt(s.x,-Pi,Pi),s.z=Jt(s.z,-hi,hi);for(let l of ie.ent)if(l.k==="wall"&&l.team!==s.team&&!s.dunk&&s.y<3){let h=(s.x-l.x)*l.nx+(s.z-l.z)*l.nz,u=-(s.x-l.x)*l.nz+(s.z-l.z)*l.nx;if(Math.abs(h)<.85&&Math.abs(u)<2.4){let f=Er(h)*.85-h;s.x+=l.nx*f,s.z+=l.nz*f}}}for(let s of ie.teams[0])for(let r of ie.teams[1]){let o=r.x-s.x,a=r.z-s.z,c=Rn(o,a);if(c<.82&&Math.abs(r.y-s.y)<1.5&&!s.dunk&&!r.dunk&&!s.stun&&!r.stun&&!s.hold&&!r.hold){c<.01?(o=1,a=0):(o/=c,a/=c);let l=s.mv||r.mv?.3:1,h=(.82-c)*.5*l,u=$n(r,3)/($n(s,3)+$n(r,3));s.x-=o*h*u*2,s.z-=a*h*u*2,r.x+=o*h*(1-u)*2,r.z+=a*h*(1-u)*2}}for(let s of ie.teams)for(let r=0;r<s.length;r++)for(let o=r+1;o<s.length;o++){let a=s[o].x-s[r].x,c=s[o].z-s[r].z,l=Rn(a,c)||.01;if(l<.95){let h=(.95-l)*.1/l;s[r].x-=a*h,s[r].z-=c*h,s[o].x+=a*h,s[o].z+=c*h}}for(let s of ie.ent)if(s.l-=e,s.t+=e,s.k==="hole"){let r=!1;for(let o of Yn(s.p))if(!(o.dunk&&o.dunk.mega)&&Lt(o,s)<8){let[a,c]=ln(o,s),l=Math.min(6*e,Lt(o,s));o.x+=a*l,o.z+=c*l,t.own===o&&Lt(o,s)<1&&(Jh(0,0,0,o),o.stun=.8,r=!0)}if(!t.own&&!t.shot&&!t.to&&Lt(t,s)<5&&(r=!0),r&&!t.own){let o=s.p,a=Lt(o,t),c=.25+a/19;t.vx=(o.x-t.x)/c,t.vz=(o.z-t.z)/c,t.vy=(o.y+1.6-t.y)/c+Vi*c/2,t.to=o,t.last=o.team}}ie.ent=ie.ent.filter(s=>s.l>0),v0(e/2,i),v0(e/2,ie.ph==="play")}function rd(n){let e=n.handS??-1;if(n.mv){let t=n.mv,i=Jt(t.t/t.d,0,1),s=Js(t.h0,e,i*i*(3-2*i)),r=.26+Math.abs(Math.cos(oo*i))*.72;return t.k==="cross"?[.52,r,s*.4]:t.k==="behind"?[.3-.68*Math.sin(oo*i),r,s*.4]:t.k==="tween"?[.28-.3*Math.sin(oo*i),r*.85,s*.36]:t.k==="spin"?[.4,1.2,s*.22]:t.k==="step"?[.42,r,s*.38]:[.45,.95+.35*Math.sin(oo*i),e*.42]}if(!n.gnd&&n.fx.push>0)return[.2,2.85,0];if(n.gnd&&!n.stun){let t=Rn(n.vx,n.vz)>.6,i=Math.abs(Math.cos(n.dr*(t?1:.9)));return[t?.5:.32,ni+.02+i*(t?1.02:.95),e*(t?.36:.44)]}return[.4,1.7,e*.1]}function v0(n,e){let t=ie.b;if(t.noT-=n,t.noT<=0&&(t.no=null),t.own){let r=t.own;t.vx=r.vx,t.vz=r.vz,t.vy=0,t.idle=0;let o=r.dr;r.dr=o+n*(Rn(r.vx,r.vz)>.6?6.6:5.4);let a=rd(r);r.ch&&(a=[.2,1.4+Math.min(1,ho(r))*1.55,0]),r.dunk&&(a=[.3,2.8,0]),r.gnd&&!r.ch&&Math.floor(o/oo+.5)!==Math.floor(r.dr/oo+.5)&&at("bounce",3),t.x=r.x+r.dx*a[0]+r.dz*a[2],t.z=r.z+r.dz*a[0]-r.dx*a[2],t.y=r.y+a[1];return}if(ie.ph==="ready")return;if(t.idle+=n,t.idle>7&&e)return id();let i=t.y;t.vy-=Vi*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.shot&&(t.shot.t+=n);let s=ie.pl.find(r=>r.fx.magnet>0&&!r.stun);if(s&&!ta(t)&&!(t.shot&&t.shot.team===s.team)&&t.to?.team!==s.team){let r=s.x-t.x,o=s.y+1.5-t.y,a=s.z-t.z,c=Rn(r,o,a)||1;t.vx+=r/c*70*n,t.vz+=a/c*70*n,t.vy+=(o/c*42+10)*n,t.vx*=.992,t.vz*=.992,t.shot&&(t.shot.t=9)}t.y<ni&&(t.y=ni,t.vy<-1.5&&at("bounce",+(-t.vy).toFixed(1)),t.vy=Math.abs(t.vy)*.72,t.vy<.8&&(t.vy=0),t.vx*=.9,t.vz*=.9,t.shot=t.to=null,t.fire=t.snow=!1),Math.abs(t.x)>m0-ni&&(t.x=Er(t.x)*(m0-ni),t.vx*=-.6),Math.abs(t.z)>g0-ni&&(t.z=Er(t.z)*(g0-ni),t.vz*=-.6);for(let r of ie.ent)if(r.k==="wall"&&t.last!==r.team&&!ta(t)&&t.y<4.3){let o=(t.x-r.x)*r.nx+(t.z-r.z)*r.nz,a=-(t.x-r.x)*r.nz+(t.z-r.z)*r.nx;if(Math.abs(o)<.65&&Math.abs(a)<2.3){let c=t.vx*r.nx+t.vz*r.nz,l=Er(o)*.67-o;t.x+=r.nx*l,t.z+=r.nz*l,t.vx-=1.6*c*r.nx,t.vz-=1.6*c*r.nz,t.shot&&(t.shot=null,at("call","Denied"),at("block"))}}for(let r of[-1,1]){let o=r*pn,a=t.shot&&(t.shot.fire||t.shot.hook==="in");if(Math.abs(t.x-o)>2.5||Math.abs(t.z)>2.5)continue;let c=t.x-o;if(!a&&t.y>Ht-.15&&t.y<Ht+1.3&&Math.abs(t.z)<tM&&Math.abs(t.x-r*yl)<ni+.05){let h=Er(t.x-t.vx*n-r*yl||-r);t.x=r*yl+h*(ni+.06),t.vx*h<0&&(t.vx*=-.58),t.shot&&(t.shot.live=!1),at("rim",0)}let l=Rn(c,t.z);if(!a&&l>.01){let h=c/l*ls,u=t.z/l*ls,f=c-h,d=t.y-Ht,p=t.z-u,y=Rn(f,d,p),g=ni+.025;if(y<g&&y>0){let m=f/y,x=d/y,M=p/y,v=t.vx*m+t.vy*x+t.vz*M;t.x=o+h+m*(g+.004),t.y=Ht+x*(g+.004),t.z=u+M*(g+.004),v<0&&(t.vx-=1.5*v*m,t.vy-=1.5*v*x,t.vz-=1.5*v*M,t.vx+=(Qt()-.5)*.4,t.vz+=(Qt()-.5)*.4,v<-1.5&&at("rim",1)),t.shot&&(t.shot.live=!1)}}if(e&&i>=Ht&&t.y<Ht&&t.vy<0&&Rn(t.x-o,t.z)<ls-.02){if(t.shot?.hook==="out"){t.y=Ht+.03,t.vy=2.6,t.vx=-r*(1.6+Qt()*1.5),t.vz=(Qt()-.5)*3,t.shot.live=!1,at("rim",1);continue}let h=r>0?0:1,u=t.shot;t.vx*=.12,t.vz*=.12,t.vy=-4,t.shot=null,t.no=null,C0(h,u&&u.team===h?u.pts:2,u&&u.by,u&&u.fire?"fire":u&&u.hook?"hook":"",u&&u.perfect&&u.live);return}}if(t.shot&&t.shot.live&&t.shot.t>2.8&&(t.shot.live=!1),!!e)for(let r of ie.pl){if(r===t.no||r.stun||r.dunk||r.hold||r.leap)continue;let o=Lt(t,r),a=t.y-(r.y+1.5);if(t.shot&&t.shot.live){if(r.team===t.shot.team||r.gnd||ta(t)||r.leap)continue;let l=r.m.big;if((t.vy>0||t.y<(l?3.7:3.1))&&o<(l?1.5:.85)&&Math.abs(a)<(l?2.3:1.75)){let h=js(t.shot.team);t.vx=-h*(5+Qt()*3),t.vz=(Qt()-.5)*6,t.vy=2+Qt()*2,t.shot=null,t.no=r,t.noT=.15,t.last=r.team,r.blk++,r.sw=.4,at("call","Blocked"),at("block");return}continue}let c=t.to?t.to===r?1.15:r.team===t.to.team?0:.62:r.m.big?1.2:.95;if(Rn(o,a*.62)<c){t.to&&r.team!==t.to.team&&(at("call","Intercepted"),r.ste++),Ar(r),at("catch");return}}}function L0(n){return[...n.pl].sort((e,t)=>t.pts*2+t.blk+t.ste+t.ank-e.pts*2-e.blk-e.ste-e.ank)[0]}function D0(n,e){n.time=e.t,n.ph=e.ph,n.ot=!!e.ot,n.score=e.sc,n.win=e.w,n.ev.push(...e.ev),e.p.forEach((i,s)=>{let r=n.pl[s],o,a;[r.x,r.y,r.z,r.vx,r.vy,r.vz,r.dx,r.dz,r.gnd,r.stun,r.stun0,r.ch,r.chT,r.cd,o,a,r.handS,r.sw,r.hold,r.dr,,r.tx,r.ty,r.tz,r.ink,r.step,r.got,r.mvg,r.beat,r.pts,r.blk,r.ste]=i,r.dunk=o?{id:sM[o[0]],t:o[1],d:1,mega:o[2]}:null,r.mv=a?{k:iM[a[0]],t:a[1],d:1,h0:a[2]}:null,nM.forEach((c,l)=>r.fx[c]=i[20][l])});let t=n.b;[t.x,t.y,t.z,t.vx,t.vy,t.vz]=e.b,t.own=n.pl[e.b[6]]||null,t.fire=e.b[7]===1,t.snow=e.b[7]===2,n.ent=e.e.map(i=>({id:i[0],k:i[1],x:i[2],z:i[3],l:i[4],t:i[5],team:i[6],nx:i[7],nz:i[8]}))}var yM=(n,e,t)=>new dt().setFromMatrix4(new vt().makeRotationFromEuler(new ki(n,e,t)).transpose()).elements,MM=n=>{let e=new We(n);return[e.r,e.g,e.b]},ee=(n,e,t,i,s,r,o,a={})=>({t:0,x:n,y:e,z:t,rx:i,ry:s,rz:r,c:o,...a}),lt=(n,e,t,i,s,r={})=>({t:1,a:n,b:e,ra:t,rb:i,c:s,...r}),Zn=(n,e,t,i,s,r,o,a,c={})=>({t:2,x:n,y:e,z:t,rx:i,ry:s,rz:r,r:o,c:a,...c});function bM(n){if(n.rot&&(n.m=yM(...n.rot)),n.c&&(n.col=MM(n.c)),n.t===1){let e=n.d=[n.b[0]-n.a[0],n.b[1]-n.a[1],n.b[2]-n.a[2]];n.dd=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}return n}function wl(n,e,t,i){if(n.t===1){e-=n.a[0],t-=n.a[1],i-=n.a[2];let c=n.d,l=(e*c[0]+t*c[1]+i*c[2])/n.dd;return l=l<0?0:l>1?1:l,e-=c[0]*l,t-=c[1]*l,i-=c[2]*l,Math.sqrt(e*e+t*t+i*i)-n.ra-(n.rb-n.ra)*l}if(e-=n.x,t-=n.y,i-=n.z,n.m){let c=n.m,l=c[0]*e+c[3]*t+c[6]*i,h=c[1]*e+c[4]*t+c[7]*i;i=c[2]*e+c[5]*t+c[8]*i,e=l,t=h}if(n.t===0){let c=e/n.rx,l=t/n.ry,h=i/n.rz,u=Math.sqrt(c*c+l*l+h*h),f=c/n.rx,d=l/n.ry,p=h/n.rz,y=Math.sqrt(f*f+d*d+p*p);return y<1e-6?-Math.min(n.rx,n.ry,n.rz):u*(u-1)/y}let s=n.r,r=Math.abs(e)-n.rx+s,o=Math.abs(t)-n.ry+s,a=Math.abs(i)-n.rz+s;return Math.hypot(Math.max(r,0),Math.max(o,0),Math.max(a,0))+Math.min(Math.max(r,o,a),0)-s}function mn(n,e){let t=n.map(bM),i=t.filter(z=>!z.cut&&!z.paint),s=t.filter(z=>z.cut),r=t.filter(z=>z.paint),o=e.sym,a=e.warp,c=(z,F,X)=>{let $=o?Math.abs(z):z,ge=9;for(let Ae of i){let Y=wl(Ae,$,F,X),xe=Ae.k??.05;if(ge>8)ge=Y;else{let Re=Math.max(xe-Math.abs(ge-Y),0)/xe;ge=Math.min(ge,Y)-Re*Re*xe*.25}}for(let Ae of s){let Y=-wl(Ae,$,F,X),xe=Ae.k??.02,Re=Math.max(xe-Math.abs(ge-Y),0)/xe;ge=Math.max(ge,Y)+Re*Re*xe*.25}return e.clip&&(ge=Math.max(ge,e.clip($,F,X))),a?ge+a(z,F,X):ge},l=e.step,[h,u,f]=e.min,d=Math.ceil((e.max[0]-h)/l)+1,p=Math.ceil((e.max[1]-u)/l)+1,y=Math.ceil((e.max[2]-f)/l)+1,g=new Float32Array(d*p*y).fill(1),m=4,x=l*m*1.35;for(let z=0;z<y;z+=m)for(let F=0;F<p;F+=m)for(let X=0;X<d;X+=m){let $=c(h+(X+1.5)*l,u+(F+1.5)*l,f+(z+1.5)*l),ge=Math.abs($)>x;for(let Ae=z;Ae<Math.min(y,z+m);Ae++)for(let Y=F;Y<Math.min(p,F+m);Y++)for(let xe=X;xe<Math.min(d,X+m);xe++)g[xe+d*(Y+p*Ae)]=ge?$:c(h+xe*l,u+Y*l,f+Ae*l)}let M=new Int32Array(d*p*y).fill(-1),v=[],w=[],E=(z,F,X)=>z+d*(F+p*X),_=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let z=0;z<y-1;z++)for(let F=0;F<p-1;F++)for(let X=0;X<d-1;X++){let $=[],ge=0;for(let Pe=0;Pe<8;Pe++){let N=g[E(X+(Pe&1),F+(Pe>>1&1),z+(Pe>>2))];$.push(N),N<0&&(ge|=1<<Pe)}if(!ge||ge===255)continue;let Ae=0,Y=0,xe=0,Re=0;for(let[Pe,N]of _)if((ge>>Pe&1)!==(ge>>N&1)){let O=$[Pe]/($[Pe]-$[N]);Ae+=(Pe&1)+((N&1)-(Pe&1))*O,Y+=(Pe>>1&1)+((N>>1&1)-(Pe>>1&1))*O,xe+=(Pe>>2)+((N>>2)-(Pe>>2))*O,Re++}M[E(X,F,z)]=v.length/3,v.push(h+(X+Ae/Re)*l,u+(F+Y/Re)*l,f+(z+xe/Re)*l)}let S=(z,F,X,$,ge)=>{z<0||F<0||X<0||$<0||(ge?w.push(z,X,F,z,$,X):w.push(z,F,X,z,X,$))};for(let z=1;z<y-1;z++)for(let F=1;F<p-1;F++)for(let X=1;X<d-1;X++){let $=g[E(X,F,z)]<0;$!==g[E(X+1,F,z)]<0&&S(M[E(X,F-1,z-1)],M[E(X,F,z-1)],M[E(X,F,z)],M[E(X,F-1,z)],!$),$!==g[E(X,F+1,z)]<0&&S(M[E(X-1,F,z-1)],M[E(X-1,F,z)],M[E(X,F,z)],M[E(X,F,z-1)],!$),$!==g[E(X,F,z+1)]<0&&S(M[E(X-1,F-1,z)],M[E(X,F-1,z)],M[E(X,F,z)],M[E(X-1,F,z)],!$)}let C=v.length/3,b=new Float32Array(C*3),R=new Float32Array(C*3),L=new Float32Array(C),k=l*.35,P=e.uv?new Float32Array(C*2):null,G=e.bones?new Uint16Array(C*4):null,H=e.bones?new Float32Array(C*4):null;for(let z=0;z<C;z++){let F=v[z*3],X=v[z*3+1],$=v[z*3+2],ge,Ae,Y,xe;for(let j=0;j<2;j++)if(ge=c(F+k,X,$)-c(F-k,X,$),Ae=c(F,X+k,$)-c(F,X-k,$),Y=c(F,X,$+k)-c(F,X,$-k),xe=Math.hypot(ge,Ae,Y)||1,ge/=xe,Ae/=xe,Y/=xe,!j){let Q=Math.max(-l*.5,Math.min(l*.5,c(F,X,$)));F-=ge*Q,X-=Ae*Q,$-=Y*Q}if(v[z*3]=F,v[z*3+1]=X,v[z*3+2]=$,b[z*3]=ge,b[z*3+1]=Ae,b[z*3+2]=Y,P){let j=e.uv(F,X,$,ge,Ae,Y);P[z*2]=j[0],P[z*2+1]=j[1]}let Re=o?Math.abs(F):F,Pe=0,N=0,O=0,pe=0,ae=0,de=G?new Float32Array(e.bones):null;for(let j of i){let Q=Math.max(0,wl(j,Re,X,$)),ne=Math.exp(-Q*(j.sharp||90))+1e-9;Pe+=ne,j.col&&(N+=j.col[0]*ne,O+=j.col[1]*ne,pe+=j.col[2]*ne),ae+=(j.fur??1)*ne,de&&j.bone!=null&&(de[j.bone]+=Math.exp(-Q*26))}N/=Pe,O/=Pe,pe/=Pe,ae/=Pe;for(let j of r){let Q=wl(j,Re,X,$),ne=j.col?Math.max(0,Math.min(1,.5-Q/(j.soft||.02))):0;N+=(j.col[0]-N)*ne,O+=(j.col[1]-O)*ne,pe+=(j.col[2]-pe)*ne,j.fur!=null&&(ae+=(j.fur-ae)*ne)}for(let j of s)if(j.col){let Q=Math.max(0,Math.min(1,.5-(wl(j,Re,X,$)-.004)/.012));N+=(j.col[0]-N)*Q,O+=(j.col[1]-O)*Q,pe+=(j.col[2]-pe)*Q,ae*=1-Q}if(e.tint){let j=e.tint(F,X,$,N,O,pe);N=j[0],O=j[1],pe=j[2]}if(R[z*3]=N,R[z*3+1]=O,R[z*3+2]=pe,L[z]=ae,de){let j=[...de].map((ne,he)=>[ne,he]).sort((ne,he)=>he[0]-ne[0]).slice(0,4),Q=j.reduce((ne,he)=>ne+he[0],0)||1;j.forEach(([ne,he],be)=>{G[z*4+be]=he,H[z*4+be]=ne/Q})}}let V=new Wt;return V.setAttribute("position",new Zt(new Float32Array(v),3)),V.setAttribute("normal",new Zt(b,3)),V.setAttribute("color",new Zt(R,3)),V.setAttribute("aFur",new Zt(L,1)),P&&V.setAttribute("uv",new Zt(P,2)),G&&(V.setAttribute("skinIndex",new Zt(G,4)),V.setAttribute("skinWeight",new Zt(H,4))),V.setIndex(w),V}function Qs(n,e){let t=n.userData.sh||(n.userData.sh={});if(t[e])return t[e];let i=t[e]=new rl;i.index=n.index;for(let r in n.attributes)i.setAttribute(r,n.attributes[r]);let s=new Float32Array(e);for(let r=0;r<e;r++)s[r]=(r+1)/e;return i.setAttribute("aShell",new mr(s,1)),i.instanceCount=e,i.boundingSphere=new bi(new U(0,1.4,0),3),i}var Li={uDen:{value:70}},U0=`vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}
`,N0=`varying vec3 vRest;varying vec3 vRN;varying float vSh;varying float vFu;
`,od={};function gi(n="#ffffff",e=.05,t=!0){let i=n+e+t;if(od[i])return od[i];let s=od[i]=new xn({color:n,vertexColors:!0,roughness:.92,envMapIntensity:.75});return s.onBeforeCompile=r=>{r.uniforms.uDen=Li.uDen,r.uniforms.uLen={value:e},r.vertexShader=N0+(t?"attribute float aShell;":"")+`attribute float aFur;uniform float uLen;
`+r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;vRest=position;vRN=normal;vFu=aFur;vSh=${t?"aShell":"0."};float L=aFur*uLen;transformed+=normal*L*vSh+vec3(0.,-.75,-.12)*L*vSh*vSh;`),r.fragmentShader=N0+`uniform float uDen;
`+U0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 q=vRest*uDen/(.55+.45*clamp(vFu,0.,2.));vec3 c=floor(q);vec3 rr=h3(c);vec3 f=q-c-.5-(rr-.5)*.4;vec3 n=normalize(vRN);f-=n*dot(f,n);float clump=vn(vRest*uDen*.22);
      float h=.35+.5*rr.x+.3*clump;${t?"if(vFu<.04||length(f)>.62*(1.-vSh/h))discard;":""}
      diffuseColor.rgb*=mix(1.,${t?"mix(.42,1.12,pow(vSh,.75))":".5"},clamp(vFu*3.,0.,1.))*(.82+.22*rr.y+.22*clump);}`).replace("#include <opaque_fragment>",`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vSh*.35;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fur"+t+"|"+e,s}function Rt(n,{scale:e=60,bump:t=.3,tone:i=.12,weave:s=0,fold:r=0,plaid:o="",key:a=""}){return n.onBeforeCompile=c=>{c.vertexShader=`varying vec3 vRest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),c.fragmentShader=`varying vec3 vRest;
`+U0+`float gr(vec3 p){${s?`return (sin(p.x*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)})+sin(p.z*${s.toFixed(1)})*sin(p.y*${s.toFixed(1)}))*.35+vn(p*${e.toFixed(1)})*.4;`:`return vn(p*${e.toFixed(1)})*.6+vn(p*${(e*2.7).toFixed(1)})*.4;`}}
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float g0=gr(vRest);diffuseColor.rgb*=1.+(g0-.5)*${i.toFixed(3)}+(vn(vRest*4.)-.5)*${(i*.8).toFixed(3)};${o}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(g0),hy=dFdy(g0);${r?`float hf=vn(vRest*vec3(15.,5.,15.)+vn(vRest*6.)*2.)*.7+vn(vRest*vec3(9.,22.,9.)+3.)*.3;vec3 gf=sign(dot(dx,cross(dy,normal)))*(dFdx(hf)*cross(dy,normal)+dFdy(hf)*cross(normal,dx));normal=normalize(abs(dot(dx,cross(dy,normal)))*normal+gf*${r.toFixed(4)});`:""}vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gd=sign(det)*(hx*r1+hy*r2);float px=length(fwidth(vRest))*${(s?s*.5:e).toFixed(1)};normal=normalize(abs(det)*normal+gd*${(t*.004).toFixed(5)}*clamp(1.3-px,0.,1.));}`)},n.customProgramCacheKey=()=>"gr"+e+"|"+t+"|"+i+"|"+s+"|"+r+a,n}var Te=(n,e=.6,t={})=>new xn({color:n,roughness:e,...t}),Sn=(n,e=.3,t={})=>new vn({color:n,roughness:e,...t});function Kt(n,e,t,i={}){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new ka(s);return i.data||(r.colorSpace=ri),r.anisotropy=8,i.rep&&(r.wrapS=r.wrapT=rs,r.repeat.set(...i.rep)),r}function Rr(n,e,t,i=2,s){return Kt(n,e,r=>{let o=r.createImageData(n,e),a=o.data;for(let c=0;c<e;c++)for(let l=0;l<n;l++){let h=t((l+1)%n,c)-t((l+n-1)%n,c),u=t(l,(c+1)%e)-t(l,(c+e-1)%e),f=1/Math.hypot(h*i,u*i,1),d=(c*n+l)*4;a[d]=(-h*i*f*.5+.5)*255,a[d+1]=(u*i*f*.5+.5)*255,a[d+2]=(f*.5+.5)*255,a[d+3]=255}r.putImageData(o,0,0)},{data:1,rep:s})}function na(n,e=1){let t=new Float32Array(n*n),i=e*9301+49297;for(let s=0;s<n*n;s++)i=i*1103515245+12345&2147483647,t[s]=i/2147483647;return(s,r)=>{s=(s%n+n)%n,r=(r%n+n)%n;let o=s|0,a=r|0,c=s-o,l=r-a,h=c*c*(3-2*c),u=l*l*(3-2*l),f=(o+1)%n,d=(a+1)%n;return(t[o+a*n]*(1-h)+t[f+a*n]*h)*(1-u)+(t[o+d*n]*(1-h)+t[f+d*n]*h)*u}}var Cr=Math.PI,SM=(n,e,t)=>n+(e-n)*t,Rs=(n,e,t)=>Math.max(e,Math.min(t,n)),V0=.38,fo=Math.sin(V0),po=Math.cos(V0),uo=.37,Al=.34,Tl=.575,fd=.545,er=1.265,Rl=.325,Cl=1.985,tr=[Rl+uo*fo,Cl-uo*po,0],Pr=[tr[0]+Al*fo,tr[1]-Al*po,0],F0=n=>[Pr[0]+n*fo,Pr[1]-n*po];var k0=[[0,1.34,0],[0,1.62,0],[0,2.2,.02],[Rl,Cl,0],tr,[Pr[0],Pr[1],0],[-Rl,Cl,0],[-tr[0],tr[1],0],[-Pr[0],Pr[1],0],[.135,er,0],[.15,er-Tl,.01],[.155,er-Tl-fd,-.02],[-.135,er,0],[-.15,er-Tl,.01],[-.155,er-Tl-fd,-.02]],ad=[-1,0,1,1,3,4,1,6,7,0,9,10,0,12,13],tu=n=>[...n(1,0),...n(-1,3)],ia=15,ui=null,ld=(n,e)=>(t,i,s)=>(Math.sin(t*e+i*e*.6)*Math.sin(i*e*.8-s*e*.7)+Math.sin(i*e*1.7+t*e*1.1)*.5)*n;function wM(){if(ui)return ui;ui={};let n=.06,e="#ffffff";ui.skin=mn([...tu((u,f)=>[lt([u*.135,er,0],[u*.15,.72,.015],.125,.083,e,{bone:9+f,k:n}),ee(u*.145,1,.035,.1,.2,.085,e,{bone:9+f,k:.08}),ee(u*.15,.7,.036,.05,.07,.045,e,{bone:10+f,k:.05}),lt([u*.15,.69,.005],[u*.155,.16,-.02],.074,.044,e,{bone:10+f,k:n}),ee(u*.162,.5,-.042,.062,.145,.058,e,{bone:10+f,k:.06}),ee(u*.13,.47,-.035,.05,.12,.05,e,{bone:10+f,k:.05})]),lt([0,2,-.01],[0,2.35,.03],.092,.084,e,{bone:2})],{step:.021,min:[-.36,.08,-.26],max:[.36,2.46,.24],bones:ia});let t=u=>{let f=(x,M,v=0)=>{let[w,E]=F0(x);return[u*(w+v*po),E+v*fo,M]},d=u>0?5:8,p=[lt(f(-.06,0),f(.03,0),.04,.043,e,{bone:u>0?4:7,k:.04}),lt(f(.05,-.026),f(.115,-.035),.034,.029,e,{bone:d,k:.03}),lt(f(.05,.026),f(.12,.033),.034,.029,e,{bone:d,k:.03})];[[-.058,.085,.0158],[-.021,.108,.0172],[.017,.115,.018],[.055,.1,.0172]].forEach(([x,M,v])=>{let w=f(.135,x),E=f(.135+M*.55,x*1.12,-.012),_=f(.135+M,x*1.14,-.045);p.push(lt(w,E,v*1.08,v,e,{bone:d,k:.014}),lt(E,_,v,v*.84,e,{bone:d,k:.008}))});let y=f(.03,.04,-.01),g=f(.085,.092,-.025),m=f(.135,.112,-.042);return p.push(lt(y,g,.027,.021,e,{bone:d,k:.03}),lt(g,m,.02,.016,e,{bone:d,k:.01})),p},[i,s]=F0(.1);ui.hands=[1,-1].map(u=>mn(t(u),{step:.0098,min:[u>0?i-.17:-i-.2,s-.22,-.12],max:[u>0?i+.2:-i+.17,s+.26,.15],bones:ia}));let r="#ffffff";ui.suit=mn([ee(0,1.82,0,.275,.27,.18,r,{bone:1,k:.1,fur:0,sharp:40}),ee(0,1.6,0,.235,.25,.17,r,{bone:1,k:.1,fur:0}),lt([0,2.1,-.01],[.26,2,-.01],.1,.1,r,{bone:1,k:.08}),lt([0,2.1,-.01],[-.26,2,-.01],.1,.1,r,{bone:1,k:.08}),...tu((u,f)=>[lt([u*Rl,Cl,0],[u*tr[0],tr[1],0],.125,.1,r,{bone:3+f,k:.07}),lt([u*tr[0],tr[1],0],[u*(Pr[0]-.02*fo),Pr[1]+.02*po,0],.1,.082,r,{bone:4+f,k:.07})])],{step:.026,min:[-.82,1.16,-.32],max:[.82,2.32,.32],bones:ia,warp:ld(.007,17)});let o=(u,f,d,p,y,g)=>[g>=0?Rs(.25+u*.62,.002,.498):Rs(.75-u*.62,.502,.998),(f-1.2)/.96],a="#ffffff";ui.jersey=mn([ee(0,1.86,.005,.325,.29,.232,a,{bone:1,k:.1}),ee(0,1.6,.01,.3,.3,.225,a,{bone:1,k:.1}),ee(0,1.36,0,.305,.2,.235,a,{bone:0,k:.12}),lt([.12,2.08,-.01],[.235,2.03,-.01],.098,.09,a,{bone:1,k:.07}),lt([-.12,2.08,-.01],[-.235,2.03,-.01],.098,.09,a,{bone:1,k:.07}),ee(.43,1.93,0,.155,.23,.3,null,{cut:1,k:.03}),ee(0,2.24,.07,.17,.235,.2,null,{cut:1,k:.02})],{sym:0,step:.021,min:[-.4,1.2,-.32],max:[.4,2.24,.34],bones:ia,uv:o,clip:(u,f)=>Math.max(1.285-f,-(Math.hypot((Math.abs(u)-.45)/.16,(f-1.93)/.235)-1)*.14),warp:ld(.0075,13)}),ui.shorts=mn([ee(0,1.3,0,.262,.17,.2,a,{bone:0,k:.1}),...tu((u,f)=>[lt([u*.125,1.2,0],[u*.162,.84,.01],.162,.172,a,{bone:9+f,k:.04})])],{step:.023,min:[-.44,.72,-.32],max:[.44,1.56,.32],bones:ia,uv:(u,f,d)=>[u*1.1+.5,(f-.76)/.75],clip:(u,f)=>.845-f,warp:ld(.011,11)});let c="#eeece6",l="#2b2f35",h="#d8d5cd";return ui.shoes=mn(tu((u,f)=>[lt([u*.153,.39,-.018],[u*.155,.14,-.02],.085,.064,c,{bone:10+f,k:.02,sharp:200}),lt([u*.155,.2,-.03],[u*.157,.1,-.045],.076,.08,l,{bone:11+f,k:.02,sharp:200}),ee(u*.16,.105,.055,.078,.1,.15,l,{bone:11+f,k:.06,sharp:200}),ee(u*.163,.085,.175,.082,.07,.115,l,{bone:11+f,k:.06,sharp:200}),ee(u*.16,.16,.06,.034,.06,.1,h,{bone:11+f,k:.03,sharp:200}),ee(u*.155,.15,-.11,.05,.09,.05,h,{bone:11+f,k:.03,sharp:200}),ee(u*.225,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),ee(u*.095,.1,.05,.03,.022,.11,h,{bone:11+f,k:.012,sharp:220,rot:[.35,0,0]}),{t:2,x:u*.162,y:.034,z:.055,rx:.076,ry:.03,rz:.2,r:.034,c:"#e9e6de",bone:11+f,k:.01,sharp:260}]),{step:.0165,min:[-.28,-.01,-.2],max:[.28,.5,.34],bones:ia}),ui.furSuit=u=>ui["fs"+u]=ui["fs"+u]||Qs(ui.suit,u),ui.mShoes=Rt(Te("#ffffff",.62,{vertexColors:!0}),{scale:90,bump:.35,tone:.1,key:"sh"}),ui}var cd={},EM=[{base:"#1c4aa8",trim:"#f4f2ec",num:"#ffffff",short:"#173f92"},{base:"#b3222c",trim:"#f4f2ec",num:"#ffffff",short:"#971a24"}];function TM(n,e,t){let i=n+e+t;if(cd[i])return cd[i];let s=EM[n],r=Kt(1024,1024,(c,l,h)=>{c.fillStyle=s.base,c.fillRect(0,0,l,h);let u=f=>h-(f-1.2)/.96*h;c.fillStyle=s.trim,c.fillRect(0,u(1.315),l,12),c.fillRect(0,u(1.35),l,7),[[.25,1],[.75,0]].forEach(([f,d])=>{let p=f*l;c.strokeStyle=s.trim,c.lineWidth=17,c.beginPath(),d?c.ellipse(p,u(2.24),.172*.62*l,.245/.96*h,0,0,Cr):c.ellipse(p,u(2.24),.172*.62*l,.16/.96*h,0,0,Cr),c.stroke(),c.textAlign="center",c.fillStyle=s.num,c.font=(d?"800 170":"800 250")+'px "Barlow Condensed","Arial Narrow",Arial,sans-serif',c.textBaseline="middle",c.save(),c.translate(p,u(d?1.62:1.63)),c.scale(1,1.08),c.fillText(e,0,0),c.restore(),c.font='700 64px "Barlow Condensed","Arial Narrow",Arial,sans-serif',c.fillText((d?"MASCOTBALL":t).toUpperCase(),p,u(d?1.82:1.9),250)})}),o=Rt(new vn({map:r,roughness:.82,side:an}),{scale:40,bump:.5,tone:.07,weave:520,fold:.035,key:"j"}),a=Rt(new vn({color:s.short,roughness:.7}),{scale:40,bump:.45,tone:.08,weave:520,fold:.045,key:"s"});return cd[i]={m:o,sh:a,t:r}}var O0={},hd=n=>O0[n]=O0[n]||Rt(Te(n,.85,{side:2}),{scale:40,bump:.5,tone:.1,weave:420,fold:.045,key:"pl"}),B0={},z0=n=>B0[n]=B0[n]||Rt(new vn({color:n,roughness:.52,sheen:.25,sheenRoughness:.5,sheenColor:new We("#ff9a78")}),{scale:150,bump:.22,tone:.1,key:"k"}),fi=new U,As=new U,El=new U,nu=new U,ud=new oi,AM=new oi,H0=[new U(fo,-po,0),new U(-fo,-po,0)],G0=new vt,sa=class{constructor(e){let t=wM();this.o=e,e.seed=e.seed||0;let i=this.root=new ft;this.in=new ft,i.add(this.in);let s=this.b=k0.map((l,h)=>{let u=new Ho,f=ad[h]<0?[0,0,0]:k0[ad[h]];return u.position.set(l[0]-f[0],l[1]-f[1],l[2]-f[2]),u});ad.forEach((l,h)=>l>=0&&s[l].add(s[h])),this.in.add(s[0]),this.in.updateMatrixWorld(!0);let r=this.sk=new Ua(s),o=(l,h,u=!0)=>{let f=new Na(l,h);return f.castShadow=u,f.receiveShadow=!0,f.frustumCulled=!1,f.bind(r,new vt),this.in.add(f),f},a=e.plain?{m:hd(e.plain),sh:hd(e.short)}:TM(e.team||0,e.num||"7",e.name||"");this.parts=[o(t.skin,z0(e.skin)),...t.hands.map(l=>o(l,z0(e.skin))),o(t.jersey,a.m),o(t.shorts,a.sh),o(t.shoes,t.mShoes)],o(t.suit,e.sleeve||(e.plain?hd(e.plain):gi(e.fur,e.furLen||.045,!1))),!e.sleeve&&(e.furLen??.045)>0&&(this.fur=o(t.furSuit(e.shells||14),gi(e.fur,e.furLen||.045,!0),!1));let c=e.wide||1;this.in.scale.set(c*(e.tall||1),e.tall||1,c*(e.tall||1)),this.ph=Math.random()*6,this.hand=[new U(.5,1.25,.1),new U(-.5,1.25,.1)],this.v={lean:0,hip:er,fall:0,tw:0,hx:0,hy:0,thL:0,thR:0,knL:.1,knR:.1,ftL:0,ftR:0,sp:0,hb:0,crouch:0}}arm(e,t,i){let s=e?6:3,r=this.b,o=e?-1:1;this.hand[e].lerp(t,i),fi.copy(this.hand[e]).sub(As.set(o*Rl,Cl-1.62,0));let a=Rs(fi.length(),.16,uo+Al-.004);fi.normalize();let c=Math.acos(Rs((uo*uo+a*a-Al*Al)/(2*uo*a),-1,1));El.set(o*.75,-.75,-.75),El.addScaledVector(fi,-El.dot(fi)).normalize(),nu.copy(fi).multiplyScalar(Math.cos(c)).addScaledVector(El,Math.sin(c)),ud.setFromUnitVectors(H0[e],nu),r[s].quaternion.copy(ud),As.copy(fi).multiplyScalar(a).addScaledVector(nu,-uo).normalize().applyQuaternion(AM.copy(ud).invert()),r[s+1].quaternion.setFromUnitVectors(H0[e],As)}pose(e,t,i){let s=this.v,r=this.b;if(e.ice)return;let o=e.fwd||0,a=e.lat||0,c=Math.hypot(o,a),l=Rs(c/5.6,0,1.2),h=Math.sin,u=Math.cos,f=c>.3?Math.atan2(a,o):0,d=1;Math.abs(f)>2&&(f-=Math.sign(f)*Cr,d=-1),f=Rs(f,-1.15,1.15)*Math.min(1,l*2),this.ph+=c*t*1.62*d;let p=this.ph,y=this.o.seed,g=1-Math.exp(-14*t),m=1-Math.exp(-26*t),x=D=>1-Math.exp(-D*t),M=(D,tt,Fe=g)=>s[D]=SM(s[D]??0,tt,Fe),v=e.dunk,w=e.shot,E=e.mv,_=.05+Rs(o/5.6,-.6,1.1)*.2,S=-a*.018,C=.12+(e.guard?.36:0)+(e.ball&&!w&&!v&&!e.air?.12:0),b,R,L,k,P=0,G=0,H=0,V=D=>[(h(D)*.82-.12)*l,(.22+1.35*Math.max(0,u(D-.25))**1.4)*l];if(v)[b,L,R,k]=v.legs,P=G=.5,_=v.lean,S=v.roll,C=0;else if(e.hang){let D=h(i*7)*.25;b=-.25+D,R=-.1+D,L=.5,k=.8,P=G=.5,_=-.05+D*.3,C=0}else if(e.air){let D=(e.vy||0)>0;b=-.15,L=D?.5:.35,R=D?-.95:-.35,k=D?1.35:.6,P=G=.5,_=.08,C=0,(w||e.follow)&&(b=-.04,R=-.1,L=.16,k=.22,_=w?w.lean:s.lean,w&&w.tuck&&(L=k=1.3*w.tuck,b=R=-.3*w.tuck),w&&w.kick&&(R=-.95*w.kick,k=.35))}else{let[D,tt]=V(p),[Fe,it]=V(p+Cr);b=-D,L=tt,R=-Fe,k=it,P=-h(p)*.25*l,G=h(p)*.25*l}let z=e.cel;z&&(_=z.lean,S=z.roll,C=z.cr,z.tuck&&(b=R=-1.7*z.tuck,L=k=2*z.tuck)),w&&!e.air&&(C=.36*(1-Math.min(1,e.su*2.2)),_=w.lean*.6),E&&(C=.5,S=-(E.s*h(E.u*Cr))*.34,H=.16,_=E.k==="step"?-.16:E.k==="hesi"?-.02:.26),e.slide&&(_=1.2,b=R=.15,L=.25,k=.4,S=0),e.ram&&(_=.95);let F=e.stun>0,X=F&&e.stun0>.85?Rs(Math.min((e.stun0-e.stun)*4.5,e.stun*2.6),0,1):0;M("fall",X,x(20)),M("lean",F?.1+h(i*7)*.08:_+h(i*1.9+y)*.012,v||w?m:g),M("roll",F?0:S,x(18)),M("crouch",C,x(18)),M("yaw",v||w||e.air?0:f,x(12));let $=s.crouch*.75,ge=s.crouch*1.5;M("thL",b-$,m),M("thR",R-$,m),M("knL",L+ge,m),M("knR",k+ge,m),M("ftL",P,g),M("ftR",G,g);let Ae=.07+s.crouch*.28*(1-Math.min(1,l)*.7)+H;r[9].rotation.set(s.thL,0,Ae*.9),r[12].rotation.set(s.thR,0,-Ae*.9),r[10].rotation.x=s.knL,r[13].rotation.x=s.knR;let Y=Math.min(1,l),xe=-(s.thL+s.knL)*(e.air?.45:1-Y*.35)+s.ftL,Re=-(s.thR+s.knR)*(e.air?.45:1-Y*.35)+s.ftR;r[11].rotation.set(xe,0,-Ae*.8),r[14].rotation.set(Re,0,Ae*.8);let Pe=(D,tt)=>Tl*u(D)*u(Ae*.9)+fd*u(D+tt),N=Math.max(Pe(s.thL,s.knL),Pe(s.thR,s.knR))+.145+(e.air?0:Math.abs(h(p))*.05*Y);M("hip",e.air||v||e.hang?er:N,x(30));let O=h(p)*Y;r[0].position.y=s.hip+.075,r[0].rotation.set(s.lean*.25,s.yaw+O*.12,s.roll*.4),r[1].rotation.set(s.lean*.75+s.crouch*.45,-s.yaw*.9-O*.22+(e.ball&&!v&&!w?e.hand?-.18:.18:0),s.roll*.6);let pe=v?-.25:w||e.follow?-.3:-(s.lean+s.crouch*.45)*.82+(e.look||0);M("hb",pe+h(i*1.3+y)*.02,x(9)),M("tilt",z?z.tilt:0,x(12)),r[2].rotation.set(s.hb+(z?z.look:0),h(i*.7+y)*.05*(1-Y),-s.roll*.6+h(p)*.035*Y+(s.tilt||0));let ae=e.back?1:-1,de=s.fall*1.42*ae+(e.slide?.32:0)+(v?v.flip:z?z.flip:0),j=1.45*(this.o.tall||1),Q=v?v.flip:z?z.flip:0;this.in.rotation.x=de,this.in.position.set(0,s.fall*.2+(e.slide?-.42:0)+h(s.fall*Cr)*.15+j*(1-u(Q)),s.fall*.5*-ae-j*h(Q));let ne=El.clone(),he=nu.clone(),be=e.hand?1:0,we=e.ball||e.sw||e.hang||e.cel,ve=1-Math.exp(-(v||w?60:we?30:13)*t),re=-1.62,Be=be?he:ne,se=be?ne:he,ye=be?-1:1;if(ne.set(.34+.1*(1-Y),1.36+.2*Y+re+Math.max(0,-O)*.18,.1+.04*Y-O*.42),he.set(-.34-.1*(1-Y),1.36+.2*Y+re+Math.max(0,O)*.18,.1+.04*Y+O*.42),e.guard&&(ne.set(.72,1.78+re+h(i*5)*.06,.3),he.set(-.72,1.82+re+u(i*4.6)*.06,.3)),e.guardUp&&(ne.set(.42,2.6+re,.25),he.set(-.42,2.6+re,.25)),e.air&&(ne.set(.3,2.62+re,.2),he.set(-.3,2.62+re,.2)),e.cheer&&(ne.set(.42,2.5+re+h(i*9+y)*.12,.1),he.set(-.42,2.5+re+u(i*9+y)*.12,.1)),z&&(ne.set(z.L[0],z.L[1]+re,z.L[2]),he.set(z.R[0],z.R[1]+re,z.R[2])),e.flap){let D=h(i*22)*.45;ne.set(.68,1.98+re+D,.05),he.set(-.68,1.98+re+D,.05)}if(F&&(ne.set(.62,1.7+re+h(i*8)*.1,.18),he.set(-.62,1.7+re-h(i*8)*.1,.18)),e.slide&&(ne.set(.2,2.65+re,.16),he.set(-.2,2.65+re,.16)),e.ram&&(ne.set(.32,1.35+re,-.2),he.set(-.32,1.35+re,-.2)),e.wide&&(ne.set(.8,2.05+re,.1),he.set(-.8,2.05+re,.1)),e.sw>0&&!e.ball)if(e.follow)Be.set(ye*.1,2.9+re,.36),se.set(-ye*.2,2.5+re,.26);else{let D=Rs(e.sw*3,0,1);Be.set(ye*.1,(e.air?2.75:1.75)+re,.62*D+.1)}if(e.hook){let D=Rs(1-e.hook/.6,0,1)*Cr;Be.set(ye*(.5-.35*D/Cr),2.1+h(D*.62)*.82+re,-.25+D*.26),se.set(-ye*.42,1.95+re,.38)}if(e.hang&&(Be.set(ye*.06,2.86+re,.5),e.hang>1?se.set(-ye*.1,2.86+re,.5):se.set(-ye*.45,1.6+re,.15)),e.hold&&(ne.set(.17,1.62+re,.4),he.set(-.17,1.62+re,.4)),e.ball){r[0].updateMatrix(),r[1].updateMatrix(),G0.multiplyMatrices(r[0].matrix,r[1].matrix).invert();let D=this.in.scale;fi.set(e.ball[2]/D.x,e.ball[1]/D.y,e.ball[0]/D.z).applyMatrix4(G0),v||w?(v||w).both?(ne.copy(fi).add(As.set(.17,-.02,-.03)),he.copy(fi).add(As.set(-.17,-.02,-.03))):(Be.copy(fi).add(As.set(ye*.04,-.08,-.15)),v?se.set(-ye*.55,1.95+re,.25):w.solo?se.set(-ye*.5,1.7+re,.2):se.copy(fi).add(As.set(-ye*.19,-.03,0))):e.air||e.two?(ne.copy(fi).add(As.set(.17,-.02,-.02)),he.copy(fi).add(As.set(-.17,-.02,-.02))):(Be.copy(fi).add(As.set(ye*.02,.2,-.04)),Be.y=Math.max(Be.y,1.14+re),se.set(-ye*.5,1.72+re,.34))}this.arm(0,ne,ve),this.arm(1,he,ve),r[5].rotation.set(e.ball&&!be?-.5:-.12,0,-.1),r[8].rotation.set(e.ball&&be?-.5:-.12,0,.1),e.follow&&e.sw>0&&((be?r[8]:r[5]).rotation.x=1.05)}};var Gt=Math.PI,Qe=Math.sin,Cn=Math.cos,gd=(n={})=>Rt(Te("#ffffff",.6,{vertexColors:!0,...n}),{scale:70,bump:.35,tone:.1,key:"fo"+(n.metalness||0)+(n.roughness||0)}),Pl=(n,e=.12)=>Sn(n,e,{clearcoat:1,clearcoatRoughness:.06}),Ir=n=>Rt(new vn({color:n,roughness:.85,sheen:.5,sheenRoughness:.6,side:an}),{scale:50,bump:.5,tone:.1,weave:420,key:"cl"}),Ge=(n,e,t,i=[0,0,0],s=[0,0,0],r=1)=>{let o=new _t(e,t);return o.position.set(...i),o.rotation.set(...s),Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r),o.castShadow=o.receiveShadow=!0,n.add(o),o},W0={};function $0(n,e=.5,t="#f3f0e8"){let i=n+e+t;return W0[i]=W0[i]||new vn({roughness:.16,clearcoat:1,clearcoatRoughness:.04,map:Kt(1024,512,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);let a=r/4,c=o/2,l=92,h=s.createRadialGradient(a,c,l*e*.8,a,c,l);h.addColorStop(0,n),h.addColorStop(.75,n),h.addColorStop(1,"#0c0a0a"),s.fillStyle=h,s.beginPath(),s.arc(a,c,l,0,7),s.fill(),s.strokeStyle="rgba(255,255,255,.13)",s.lineWidth=2;for(let u=0;u<70;u++){let f=u*Gt/35;s.beginPath(),s.moveTo(a+Cn(f)*l*e,c+Qe(f)*l*e),s.lineTo(a+Cn(f)*l*.9,c+Qe(f)*l*.9),s.stroke()}s.fillStyle="#070707",s.beginPath(),s.arc(a,c,l*e,0,7),s.fill()})})}var cs=new zt(1,40,28);function Xi(n,e,t,i,s,r,o,a={}){for(let c of[-1,1]){let l=new ft;if(l.position.set(c*e,t,i),l.rotation.set(a.up||0,c*(a.out??.16),0),n.add(l),Ge(l,cs,$0(r,a.pup,a.white),[0,0,0],[0,0,0],[s*(a.w||1),s*(a.h||1),s*.8]),o){let h=new zt(1.07,36,16,0,Gt*2,0,Gt*(a.open??.36));Ge(l,h,Ir(o),[0,0,0],[(a.droop??.5)-.42,0,-c*(a.tilt||0)],[s*(a.w||1),s*(a.h||1),s*.86])}}}var X0=(n,e,t={})=>mn(n,{step:e,sym:1,min:[-.62,-.6,-.66],max:[.62,.86,.72],...t}),dd=(n,e)=>new zi(n,e,14,3),Il=(n,e,t,i,s,r,o)=>{let a=[];for(let h=0;h<e.length-1;h++){let u=h/(e.length-1),f=(h+1)/(e.length-1);a.push(lt(e[h],e[h+1],t+(i-t)*u,t+(i-t)*f,h>=e.length-2&&o?o:s,{k:.06}))}let c=mn(a,{step:.026,min:[-.7,-.6,-1.1],max:[.7,.9,.1]});Ge(n,c,gi("#ffffff",r,!1));let l=Ge(n,Qs(c,12),gi("#ffffff",r,!0));l.castShadow=!1},xi="#0b0808",iu=(n,e,t)=>{let i=Qe(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)},_d=n=>{let e=new We(n);return[e.r,e.g,e.b]},RM=_d("#e2c48c"),CM=_d("#7c431a"),PM=_d("#8f5423"),IM=(n,e,t)=>{let s=n*6.4,r=e*6.4*.85,o=t*6.4,a=Math.floor(s),c=Math.floor(r),l=Math.floor(o),h=9,u=9,f=0;for(let p=-1;p<2;p++)for(let y=-1;y<2;y++)for(let g=-1;g<2;g++){let m=a+p,x=c+y,M=l+g,v=Math.hypot(m+.15+.7*iu(m,x,M)-s,x+.15+.7*iu(x,M,m+9)-r,M+.15+.7*iu(M,m,x+5)-o);v<h?(u=h,h=v,f=iu(m,x,M)):v<u&&(u=v)}let d=Math.max(0,Math.min(1,(u-h-.12)/.07));return RM.map((p,y)=>p+((f>.5?CM:PM)[y]-p)*d)},xd=()=>xd.m=xd.m||Rt(new vn({color:"#ffffff",roughness:.92,sheen:.4,sheenRoughness:.6}),{scale:130,bump:.8,tone:.16,key:"coat",plaid:"{vec3 X=vRest*vec3(6.4,5.4,6.4),c0=floor(X);float f1=9.,f2=9.,id=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int l=-1;l<2;l++){vec3 q=c0+vec3(i,j,l),r=h3(q+31.);float d=length(q+.15+.7*r-X);if(d<f1){f2=f1;f1=d;id=r.x;}else if(d<f2)f2=d;}vec3 c=mix(vec3(.75,.55,.26),id>.5?vec3(.2,.057,.011):vec3(.27,.089,.017),smoothstep(.12,.19,f2-f1));diffuseColor.rgb=c*(.86+g0*.28);}"}),LM=(()=>{let n=new Ot(1,1,6,14),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t)*2,s=e.getY(t)+.5,r=Math.pow(Math.sin(Math.min(1,s*1.02+.04)*Gt),.55)*(1-s*.25)*.5;e.setXYZ(t,i*r*.34,s,-s*s*.22+Math.abs(i)*r*.07)}return n.computeVertexNormals(),n})(),q0={},su=(n,e,t,i,s,r=1)=>{let o=q0[e]=q0[e]||Rt(new vn({color:e,roughness:.5,sheen:.8,sheenRoughness:.35,sheenColor:new We("#ffb45a"),side:an}),{scale:24,bump:1,tone:.3,key:"fe"});return Ge(n,LM,o,t,i,[s*r,s,s])},Cs=(n,e,t,i,s,r,o=.5)=>{let a=Cs.m=Cs.m||Te("#d3a94e",.75),c=new An(Cs.g=Cs.g||new Mt(.0035,.0055,1,5).translate(0,-.5,0),a,i),l=new Yt,h=new We;for(let u=0;u<i;u++){let f=u*2.4,d=r*(.75+.3*Qe(u*7.3)),p=o*(.5+.7*Math.abs(Qe(u*3.7)));l.position.set(Cn(f)*d,Qe(u*5.1)*.02,Qe(f)*d),l.rotation.set(-Qe(f)*-p*-1,0,Cn(f)*p),l.scale.set(1,s*(.6+.6*Math.abs(Qe(u*1.9))),1),l.updateMatrix(),c.setMatrixAt(u,l.matrix),c.setColorAt(u,h.setRGB(.8+.35*Math.abs(Qe(u*2.3)),.8+.3*Math.abs(Qe(u*2.3)),.75))}return c.position.set(...e),c.rotation.set(...t),c.castShadow=!0,c.frustumCulled=!1,n.add(c),c},vd=()=>vd.m=vd.m||Rt(new vn({color:"#ffffff",roughness:.9}),{scale:60,bump:.5,tone:.14,weave:430,fold:.05,key:"plaid",plaid:"{vec3 q=vRest;float s=q.x+q.z*.6;float a=smoothstep(.0,.04,abs(fract(s*7.)-.5)-.18),b=smoothstep(.0,.04,abs(fract(q.y*7.)-.5)-.18);vec3 c=mix(vec3(.36,.045,.03),vec3(.05,.035,.03),a*.75);c=mix(c,c*.35,b*.8);c=mix(c,vec3(.55,.42,.2),.55*(step(.965,fract(s*7.+.5))+step(.965,fract(q.y*7.+.5))));diffuseColor.rgb=c*(.85+g0*.3);}"}),Y0={nugget:{skin:"#c98e6b",fur:"#f0bd2c",len:.05,tall:.96,wide:.98,num:"12",head(n){return Xi(n,.135,.085,.275,.086,"#3a2412","#e8b021",{droop:.2,open:.33}),{len:.06,fur:[ee(0,.02,0,.335,.35,.325,"#f2c233"),ee(.17,-.12,.16,.16,.14,.15,"#f5cb48",{k:.1}),ee(0,.36,-.02,.06,.1,.12,"#f0bd2c",{k:.08,fur:1.8}),ee(0,.2,.26,.18,.08,.09,"#eebb2c",{k:.08})],foam:[ee(0,-.045,.4,.1,.052,.15,"#e0761a",{k:.03}),ee(0,-.02,.36,.12,.05,.1,"#e0761a",{k:.04}),ee(0,-.115,.37,.075,.028,.11,"#c9620f",{k:.008}),ee(0,-.083,.4,.085,.012,.13,xi,{k:.004}),ee(.03,-.24,.345,.036,.08,.026,"#b3201c",{k:.04}),ee(0,.43,.13,.04,.085,.075,"#bb231e",{k:.05}),ee(0,.47,.01,.04,.1,.08,"#bb231e",{k:.05}),ee(0,.43,-.11,.04,.085,.075,"#bb231e",{k:.05})]}},body(n){Il(n[0],[[0,.02,-.15],[0,.14,-.3],[0,.3,-.36]],.11,.05,"#f0bd2c",.07)}},slick:{skin:"#8a5a3c",fur:"#232a38",len:.03,num:"20",head(n){Xi(n,.13,.07,.285,.076,"#2a1a10","#1c2230",{droop:.35,open:.34});let e=Ge(n,new gn(.375,.022,12,40,Gt),Sn("#c9ccd2",.25,{metalness:.9}),[0,.02,0]);for(let t of[-1,1]){let i=mn([ee(0,0,0,.06,.115,.115,"#c8304a")],{step:.02,min:[-.1,-.16,-.16],max:[.1,.16,.16]});Ge(n,i,gi("#ffffff",.04,!1),[t*.365,0,0]),Ge(n,Qs(i,10),gi("#ffffff",.04,!0),[t*.365,0,0]).castShadow=!1}return{len:.026,fur:[ee(0,.03,0,.335,.355,.325,"#222938"),ee(.12,-.14,.14,.2,.16,.19,"#222938",{k:.1}),ee(.125,.02,.31,.14,.19,.2,"#efece4",{paint:1,soft:.03}),ee(0,-.17,.26,.2,.15,.22,"#efece4",{paint:1,soft:.03})],foam:[ee(0,-.055,.4,.07,.045,.16,"#e88a1c",{k:.03}),ee(0,-.1,.37,.055,.02,.12,"#c96f10",{k:.008})]}},body(n){let e=mn([lt([.17,.5,-.02],[.1,.5,.15],.06,.06,"#1f8f9c"),lt([.1,.5,.15],[0,.49,.18],.06,.06,"#1f8f9c"),lt([.17,.5,-.02],[.09,.53,-.15],.06,.06,"#1f8f9c"),lt([.09,.53,-.15],[0,.54,-.16],.06,.06,"#1f8f9c")],{step:.022,sym:1,min:[-.32,.34,-.3],max:[.32,.66,.32],warp:(t,i,s)=>Qe(Math.atan2(s,t)*26+i*30)*.005});Ge(n[1],e,Ir("#1d8793"))}},bonk:{skin:"#e0aa88",fur:"#e9e0cf",len:.085,tall:1,wide:1.06,num:"55",head(n){Xi(n,.125,.085,.265,.062,"#a8701c","#3a2c22",{droop:.55,open:.36,tilt:.35,pup:.45});let e=[];for(let t=0;t<26;t++){let i=.5+t*.235,s=.215*(1-t*.02),r=.5+(t+1)*.235,o=.215*(1-(t+1)*.02),a=.088*(1-t*.03);e.push(lt([.27+t*.0085,.1+Qe(i)*s,-.06-Cn(i)*s],[.27+(t+1)*.0085,.1+Qe(r)*o,-.06-Cn(r)*o],a*(t%2?1:.9),a*(t%2?.9:1),t%2?"#b99a6c":"#8f7148",{k:.012}))}return{len:.1,fur:[ee(0,.02,.03,.235,.29,.26,"#4a372a",{fur:.18}),ee(0,-.15,.25,.135,.125,.155,"#5d4636",{k:.08,fur:.15}),ee(0,.27,-.02,.24,.13,.24,"#ece3d2",{k:.05,fur:1.2}),ee(.12,.22,.13,.11,.08,.09,"#ece3d2",{k:.05,fur:1.2}),ee(0,.02,-.16,.28,.31,.2,"#ece3d2",{k:.05}),ee(0,-.27,-.05,.22,.13,.22,"#ece3d2",{k:.06}),ee(.36,-.06,.08,.11,.045,.065,"#4a372a",{k:.04,rot:[0,-.3,-.4],fur:.2}),ee(.045,-.135,.41,.022,.014,.03,xi,{cut:1}),ee(0,-.215,.37,.085,.012,.07,xi,{cut:1})],foam:e,fs:.016}},body(n){Il(n[0],[[0,.04,-.16],[0,0,-.3]],.09,.07,"#e9e0cf",.08)}},ribbit:{skin:"#f0c6a8",fur:"#4d8f35",len:.012,tall:.98,wide:.96,num:"9",head(n){return Xi(n,.185,.275,.12,.112,"#c8961a","#427d2c",{droop:.15,open:.32,pup:.42,out:.25}),{len:.01,step:.017,fur:[ee(0,-.02,0,.375,.275,.33,"#4d8f35"),ee(.19,.24,.07,.125,.12,.125,"#4d8f35",{k:.07}),ee(0,-.16,.08,.33,.13,.28,"#c9cf8e",{k:.05}),ee(.05,.06,.315,.03,.018,.03,"#3b7228",{k:.03}),ee(0,-.105,.27,.3,.03,.16,xi,{cut:1,k:.02}),ee(.22,.1,-.2,.06,.045,.06,"#35691f",{k:.05}),ee(.1,.2,-.22,.05,.04,.05,"#35691f",{k:.05}),ee(.29,-.03,-.12,.05,.05,.06,"#35691f",{k:.05})],foam:[ee(0,-.12,.25,.13,.016,.14,"#b8434a")]}}},boulder:{skin:"#6d4630",fur:"#7d7c78",len:.02,tall:1.07,wide:1.16,num:"99",head(n){for(let t of[-1,1])Ge(n,cs,Te("#1a0d02",.4,{emissive:"#ff8a1e",emissiveIntensity:2.2}),[t*.125,.035,.275],[0,0,t*.15],[.055,.032,.03]);return{len:.05,foamOpt:{warp:(t,i,s)=>{let r=Qe(t*9.1+i*4)+Qe(i*11+s*7)+Qe(s*8.3-t*6);return Math.round(r*1.6)/1.6*.012+Qe(t*31)*Qe(i*37)*Qe(s*29)*.004}},foam:[Zn(0,.04,-.01,.31,.27,.27,.06,"#8b8a84",{k:.04}),Zn(0,.15,.2,.27,.06,.12,.03,"#75746e",{k:.02}),Zn(0,-.2,.11,.24,.1,.2,.05,"#7f7e78",{k:.02}),Zn(.27,-.02,0,.09,.13,.14,.04,"#6f6e69",{k:.02,rot:[0,.2,.1]}),Zn(0,-.01,.28,.05,.07,.06,.02,"#918f88",{k:.02}),Zn(0,-.12,.31,.16,.012,.06,.005,"#1b1917",{cut:1,k:.008}),Zn(.13,.04,.3,.075,.045,.06,.02,"#15120f",{cut:1,k:.01}),Zn(.12,.3,-.08,.13,.07,.13,.04,"#85847d",{k:.02,rot:[.1,.3,-.2]})],fur:[ee(.13,.36,-.08,.15,.035,.14,"#55762f"),ee(-0,.32,-.1,.22,.03,.17,"#4b6b2a",{k:.05}),ee(.35,.1,-.02,.06,.03,.1,"#5d7f35",{k:.02})]}},body(n){let e=gd();for(let t of[1,-1]){let i=mn([Zn(0,0,0,.17,.12,.17,.04,"#82817b"),Zn(.05,.07,.03,.1,.08,.1,.03,"#6f6e69",{k:.02})],{step:.024,min:[-.26,-.2,-.24],max:[.26,.24,.24],warp:(s,r,o)=>Qe(s*21+r*13)*Qe(o*19+r*9)*.014});Ge(n[t>0?3:6],i,e,[t*.05,.03,0],[0,0,-t*.3],[t,1,1])}}},inky:{skin:"#d9a07c",fur:"#a83245",len:.012,num:"8",head(n){Xi(n,.15,0,.275,.092,"#d08a1c","#93293a",{droop:.3,open:.36,pup:.4});let e=[ee(0,.13,-.05,.335,.375,.33,"#ab3347"),ee(0,-.1,.02,.28,.2,.26,"#ab3347",{k:.1}),ee(.09,.36,.16,.05,.04,.05,"#8a2436",{k:.05}),ee(.2,.3,-.12,.05,.05,.05,"#8a2436",{k:.05}),ee(.24,.2,.15,.035,.04,.04,"#8a2436",{k:.05}),ee(0,.28,.24,.03,.03,.03,"#8a2436",{k:.04}),lt([0,-.2,.27],[0,-.2,.37],.05,.035,"#93293a",{k:.04}),ee(0,-.2,.41,.022,.022,.05,xi,{cut:1})];return[[.1,.2],[.26,.05],[.24,-.16],[.08,-.25]].forEach(([t,i],s)=>{let r=[t*.75,-.2,i*.75+.02],o=.075;for(let a=0;a<6;a++){let c=(a+1)/6,l=[t*(1+c*.75)+Qe(c*5+s)*.03,-.22-c*.36+Math.max(0,c-.65)*.5,i*(1+c*.8)+Cn(c*5+s)*.03];e.push(lt(r,l,o,o-.0095,"#a83245",{k:.03})),r=l,o-=.0095}}),{len:.01,step:.0185,fur:e,o:{min:[-.66,-.66,-.62]}}}},prickle:{skin:"#a8704a",fur:"#3f7a4c",len:.014,wide:1.02,num:"33",head(n){Xi(n,.12,.05,.3,.07,"#4a2a14","#356a41",{droop:.4,open:.36});let e=Te("#efe6c8",.5),t=new zi(.006,.09,6),i=new An(t,e,150),s=new Yt,r=0;for(let c=0;c<10;c++)for(let l=0;l<15;l++){let h=c*Gt/5+Gt/10*0,u=-.2+l*.045,f=.315*Math.sqrt(Math.max(.05,1-Math.max(0,(u-.16)/.34)**2)),d=Math.abs(Qe(h/1))<.45&&Cn(h)>0&&u<.2;s.position.set(Qe(h)*f*1.05,u+.02,Cn(h)*f*1.05),s.lookAt(Qe(h+(l%3-1)*.5)*3,u+.6,Cn(h+(l%3-1)*.5)*3),s.rotateX(Gt/2),s.scale.setScalar(d?.001:1),s.updateMatrix(),i.setMatrixAt(r++,s.matrix)}i.castShadow=!0,n.add(i);let o=Te("#d2487a",.6,{side:2}),a=new zt(1,14,10);for(let c=0;c<2;c++)for(let l=0;l<9;l++){let h=l*Gt*2/9+c*.3;Ge(n,a,o,[Qe(h)*(.07-c*.025),.5+c*.025,Cn(h)*(.07-c*.025)],[Cn(h)*(1-c*.35),0,-Qe(h)*(1-c*.35)],[.032,.085,.012])}return Ge(n,cs,Te("#e0b030",.8),[0,.53,0],[0,0,0],.032),{len:.01,fur:[lt([0,-.2,0],[0,.16,0],.3,.315,"#437f50"),ee(.07,-.14,.3,.075,.025,.04,"#2b5636",{k:.03})],o:{warp:(c,l,h)=>-Cn(Math.atan2(c,h)*10)*.016*Math.min(1,Math.hypot(c,h)*5)}}}},gizmo:{skin:"#8d5b3e",fur:"#9aa0a6",len:0,tall:1.02,wide:1.04,num:"01",head(n){let e=Te("#b9bec4",.32,{metalness:.85});Ge(n,new Ot(.46,.24),new vn({color:"#05080c",roughness:.08,clearcoat:1}),[0,.05,.307]);for(let t of[-1,1])Ge(n,new xr(.052,28),new Bn({color:new We("#7fe9ff").multiplyScalar(1.6)}),[t*.11,.06,.312]),Ge(n,new xr(.02,20),new Bn({color:"#05080c"}),[t*.11,.06,.318]),Ge(n,new Mt(.1,.1,.07,28),e,[t*.34,.03,0],[0,0,Gt/2]),Ge(n,new Mt(.06,.06,.1,28),Te("#c44a1e",.5),[t*.35,.03,0],[0,0,Gt/2]),Ge(n,new Mt(.009,.013,.3,12),e,[t*.2,.44,-.05],[0,0,-t*.2]),Ge(n,cs,Pl("#c81e1e"),[t*.231,.595,-.05],[0,0,0],.028);for(let t=0;t<7;t++)Ge(n,new st(.028,.07,.012),Te("#15181b",.5),[(t-3)*.045,-.18,.287]);for(let t of[-.27,.27])for(let i of[-.22,.29])Ge(n,new Mt(.013,.013,.014,10),e,[t,i,.287],[Gt/2,0,0]);return{foam:[Zn(0,.04,0,.32,.3,.28,.05,"#c3c8cd"),Zn(0,.05,.27,.26,.15,.035,.03,"#4a5058",{k:.01}),Zn(0,-.18,.25,.19,.06,.035,.02,"#8a9097",{k:.01}),Zn(0,.33,0,.2,.03,.18,.02,"#8a9097",{k:.01}),Zn(0,-.3,0,.18,.07,.18,.03,"#4a5058",{k:.01})],fm:{metalness:.55,roughness:.38}}},body(n){let e=Te("#aab0b6",.35,{metalness:.8});for(let t of[1,-1])Ge(n[t>0?3:6],new zt(.15,28,18,0,Gt*2,0,Gt*.6),e,[t*.02,.02,0],[0,0,-t*.5]),Ge(n[t>0?4:7],new Mt(.112,.092,.22,28,1),e,[t*.07,-.17,0],[0,0,t*.38]),Ge(n[t>0?4:7],new gn(.1,.016,10,28),Te("#c44a1e",.5),[t*.105,-.27,0],[Gt/2,t*.38,0])}},brrutus:{skin:"#f1cdb4",fur:"#dfe7ec",len:.12,tall:1.07,wide:1.12,num:"0",head(n){Xi(n,.11,.075,.285,.056,"#4a90b8","#5f8ba3",{droop:.55,open:.36,tilt:.3,pup:.4});let e=Pl("#f2ecdc",.3);for(let t of[-1,1])Ge(n,dd(.022,.085),e,[t*.085,-.135,.335],[.1,0,0]);return{len:.15,fur:[ee(0,.04,-.02,.33,.35,.31,"#e2eaee"),ee(0,-.02,.2,.21,.21,.14,"#7fa6ba",{k:.06,fur:.06}),ee(0,-.11,.27,.15,.09,.09,"#86adc0",{k:.06,fur:.06}),ee(0,.15,.27,.18,.045,.07,"#e2eaee",{k:.04,fur:.5}),ee(0,-.3,.12,.2,.12,.17,"#e2eaee",{k:.05,fur:1.3}),ee(0,.3,0,.2,.14,.2,"#e2eaee",{k:.1,fur:1.3}),ee(0,0,.35,.05,.035,.035,"#4d7386",{k:.04,fur:0}),ee(0,-.14,.35,.115,.032,.08,xi,{cut:1})],foam:[lt([.24,.28,0],[.36,.42,-.02],.06,.045,"#4b4f55"),lt([.36,.42,-.02],[.38,.58,.03],.045,.012,"#33373c",{k:.02})]}}},boo:{skin:"#b87f5c",fur:"#e8e6e0",len:0,tall:1,num:"13",head(n){let e=new xn({color:"#060607",roughness:.95});for(let i of[-1,1])Ge(n,cs,e,[i*.12,.06,.29],[-.1,i*.35,i*.08],[.062,.1,.03]);Ge(n,cs,e,[0,-.14,.325],[.1,0,0],[.055,.07,.03]);let t=Rt(Te("#1a1a1f",.55),{scale:60,bump:.4,tone:.15,key:"hat"});return Ge(n,new Mt(.33,.33,.018,48),t,[.02,.35,-.02],[-.06,0,-.1]),Ge(n,new Mt(.215,.195,.3,48),t,[.037,.505,-.03],[-.06,0,-.1]),Ge(n,new Mt(.2,.199,.06,48),Ir("#6c1f86"),[.026,.39,-.022],[-.06,0,-.1]),{cloth:"#ebe9e3",foam:[ee(0,.05,0,.31,.34,.31,"#fff"),lt([0,-.05,0],[0,-.45,0],.31,.44,"#fff",{k:.12})],o:{min:[-.68,-.66,-.66],clip:(i,s,r)=>-.46-Qe(Math.atan2(r,i)*6)*.035-s,warp:(i,s,r)=>{let o=Math.atan2(r,i),a=Math.max(0,.08-s);return Qe(o*9+Qe(o*2)*1.5)*.045*Math.min(1,a*2.1)+Qe(o*17+1)*.012*Math.min(1,a*2)}}}}},tank:{skin:"#e3b08d",fur:"#5f8a4a",len:0,tall:1,wide:1.12,num:"50",head(n){Xi(n,.135,.085,.235,.075,"#5a3a16","#547c41",{droop:.5,open:.36,tilt:.25}),Ge(n,new gn(.287,.034,14,64),Ir("#a8271f"),[0,.205,-.005],[Gt/2-.06,0,0],[1,1,1.25]);for(let e of[-1,1])Ge(n,new Bi(.026,.17,6,12),Ir("#a8271f"),[e*.05,.12,-.35],[.5,0,e*.4],[1,1,.35]);return{foam:[ee(0,.04,0,.295,.31,.29,"#5f8a4a"),ee(0,-.09,.15,.215,.135,.2,"#6b9653",{k:.1}),ee(0,-.02,.31,.085,.05,.06,"#6b9653",{k:.08}),ee(0,-.175,.13,.18,.07,.17,"#a3b274",{k:.06}),ee(0,-.31,0,.17,.14,.15,"#8aa565",{k:.06}),ee(0,-.125,.3,.17,.011,.13,xi,{cut:1}),ee(.03,-.005,.37,.012,.009,.02,xi,{cut:1,k:.005}),...[[.17,.18,-.2],[.24,.02,-.12],[.1,.28,-.16],[.2,-.1,-.16]].map(e=>ee(...e,.05,.05,.05,"#476d36",{k:.04}))],o:{warp:(e,t,i)=>Qe(e*40)*Qe(t*38)*Qe(i*42)*.0035}}},body(n){Ge(n[1],yd(),gd({roughness:.4}),[0,.06,-.2],[0,0,0],1)}},ember:{skin:"#7a4c32",fur:"#8f231b",len:.014,tall:1.03,num:"77",head(n){Xi(n,.135,.12,.19,.07,"#e0a011","#7d1d16",{droop:.6,open:.38,tilt:.42,pup:.35});let e=Pl("#efe6d2",.3);for(let t of[-1,1])for(let i=0;i<5;i++)Ge(n,dd(.013,.05),e,[t*(.06+i*.018),-.115-i*.004,.43-i*.06],[Gt,0,0]);return{len:.01,step:.0175,fur:[ee(0,.06,-.02,.27,.28,.28,"#96261d"),ee(0,-.04,.24,.165,.105,.22,"#96261d",{k:.08}),ee(0,-.17,.18,.14,.055,.22,"#7f1f17",{k:.03}),ee(.065,.03,.42,.035,.028,.04,"#a93226",{k:.04}),ee(.13,.2,.19,.09,.04,.08,"#7d1d16",{k:.05,rot:[0,0,.35]}),ee(.25,-.02,.02,.06,.12,.09,"#7d1d16",{k:.06}),ee(.067,.036,.455,.014,.011,.02,xi,{cut:1,k:.01}),ee(0,-.12,.3,.12,.018,.2,"#2a0806",{cut:1}),ee(0,-.26,0,.17,.16,.16,"#c08a3e",{k:.08})],o:{warp:(t,i,s)=>-Math.max(0,Qe(t*62+Math.floor(i*18)%2*3.1)*Qe(i*58))*.006},foam:[lt([.13,.26,-.06],[.22,.42,-.2],.052,.036,"#4a3424"),lt([.22,.42,-.2],[.24,.55,-.4],.036,.008,"#231811",{k:.02}),...[0,1,2,3].map(t=>lt([0,.3-t*.075,-.16-t*.045],[0,.42-t*.1,-.27-t*.045],.042,.006,"#c08a3e",{k:.02}))]}},body(n){let e=Rt(Te("#7d1d16",.6,{side:2}),{scale:40,bump:.6,tone:.2,key:"w"}),t=new Wo;t.moveTo(0,0),t.quadraticCurveTo(.2,.42,.62,.52),t.quadraticCurveTo(.5,.36,.52,.2),t.quadraticCurveTo(.4,.22,.34,.04),t.quadraticCurveTo(.24,.1,.16,-.08),t.lineTo(0,-.12);let i=new Za(t,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});for(let s of[1,-1]){let r=new ft;r.position.set(s*.1,.26,-.21),r.rotation.y=s*.5,r.scale.x=s,n[1].add(r),Ge(r,i,e),Ge(r,new xs(new Xr(new U(0,0,0),new U(.2,.42,0),new U(.62,.52,0)),20,.018,8),Te("#5c150f",.6)),(n.wings=n.wings||[]).push(r)}Il(n[0],[[0,0,-.14],[0,-.12,-.34],[0,-.2,-.56],[0,-.14,-.78],[0,.02,-.9]],.1,.025,"#8f231b",.012,"#c08a3e")}},orbit:{skin:"#c58a66",fur:"#e6e7e8",len:0,tall:1.01,num:"42",head(n){for(let[s,r,o,a]of[[-.15,.07,.225,.07],[.15,.07,.225,.07],[0,.15,.262,.074]]){let c=new ft;c.position.set(s,r,o),c.rotation.y=s*1.2,n.add(c),Ge(c,cs,$0("#1c120a",.75),[0,0,0],[0,0,0],[a,a*1.05,a*.8])}let e=new vn({color:"#ffffff",roughness:.03,transparent:!0,opacity:.16,envMapIntensity:2.2,depthWrite:!1,clearcoat:1,side:vs}),t=Ge(n,new zt(.43,48,32,0,Gt*2,0,Gt*.76),e,[0,.07,0]);t.castShadow=!1,t.renderOrder=5;let i=Te("#c9ccd0",.3,{metalness:.85});return Ge(n,new gn(.295,.035,14,48),i,[0,-.245,0],[Gt/2,0,0]),Ge(n,new gn(.305,.018,12,48),Te("#d06a1a",.5),[0,-.295,0],[Gt/2,0,0]),{foam:[ee(0,.07,0,.27,.265,.25,"#8fae4a"),ee(0,-.1,.04,.19,.14,.19,"#9ab955",{k:.1}),ee(0,-.1,.235,.08,.01,.04,xi,{cut:1}),lt([.11,.28,-.02],[.15,.38,-.03],.017,.014,"#8fae4a",{k:.04}),ee(.155,.395,-.03,.032,.032,.032,"#c4568a",{k:.01}),ee(.1,.2,-.14,.04,.04,.04,"#728f36",{k:.04}),ee(.2,.1,-.1,.04,.05,.05,"#728f36",{k:.04})],fs:.0165}},body(n){for(let t of[1,-1])for(let[i,s,r]of[[t>0?3:6,-.16,.135],[t>0?4:7,-.06,.118],[t>0?4:7,-.27,.104]])Ge(n[i],new gn(r,.014,10,32),Te(s===-.06?"#8b9097":"#d06a1a",.5),[-s*t*.4,s,0],[Gt/2,t*.38,0]);let e=Te("#d9dbdd",.45);Ge(n[1],new st(.4,.46,.16,4,4,4),e,[0,.2,-.31]);for(let t of[-1,1])Ge(n[1],new Mt(.075,.075,.46,24),Te("#b9bdc2",.35,{metalness:.5}),[t*.12,.2,-.42])}},regal:{skin:"#5f3c28",fur:"#c58a3a",len:.04,tall:1.05,wide:1.05,num:"1",head(n){Xi(n,.12,.095,.275,.062,"#b8731a","#a8712c",{droop:.5,open:.36,tilt:.28,pup:.38}),Ge(n,cs,Rt(Sn("#2a1612",.35,{clearcoat:.5}),{scale:120,bump:.5,key:"n"}),[0,-.005,.415],[.2,0,0],[.06,.04,.035]);let e=Sn("#d9a52c",.22,{metalness:1}),t=[],i=new Mt(.205,.195,.11,60,1,!0);Ge(n,i,Object.assign(e.clone(),{side:2}),[0,.43,0],[-.08,0,0]),Ge(n,new gn(.198,.016,12,60),e,[0,.378,0],[Gt/2-.08,0,0]);for(let s=0;s<8;s++){let r=s*Gt/4;Ge(n,dd(.05,.12),e,[Qe(r)*.2,.535,Cn(r)*.2-.01],[-.08,r,0],[1,1,.28]),Ge(n,cs,e,[Qe(r)*.2,.605,Cn(r)*.2-.014],[0,0,0],.017),Ge(n,cs,Pl(s%2?"#b01530":"#175fae",.05),[Qe(r+.39)*.207,.43,Cn(r+.39)*.207],[0,0,0],.022)}for(let s of[-1,1])for(let r=0;r<4;r++)Ge(n,new Mt(.0012,.002,.24,5),Te("#f5f0e4",.4),[s*.17,-.06-r*.018,.39],[0,s*.35,Gt/2-s*(.12-r*.1)]);return{len:.14,fur:[ee(0,.04,.04,.265,.28,.27,"#c98d3c",{fur:.28}),ee(.06,-.08,.3,.085,.07,.1,"#e8d3a8",{k:.05,fur:.16}),ee(0,0,.32,.06,.07,.11,"#c98d3c",{k:.05,fur:.14}),ee(0,-.17,.26,.09,.05,.08,"#e8d3a8",{k:.04,fur:.35}),ee(0,.03,-.12,.37,.39,.2,"#6e3716",{k:.04,fur:1.35}),ee(0,-.26,.02,.28,.19,.22,"#7a3f19",{k:.05,fur:1.35}),ee(0,.27,.03,.2,.1,.17,"#8a4a1e",{k:.06,fur:1}),ee(.245,.28,.06,.075,.08,.045,"#b97e33",{k:.03,fur:.35}),ee(0,-.125,.36,.075,.014,.06,xi,{cut:1,k:.01})]}},body(n){Il(n[0],[[0,.02,-.15],[.05,-.12,-.32],[.1,-.26,-.46],[.12,-.2,-.64],[.1,-.02,-.72]],.045,.035,"#c58a3a",.02);let e=mn([ee(.1,0,-.72,.06,.12,.06,"#6e3716")],{step:.022,min:[-.05,-.16,-.82],max:[.22,.16,-.6]}),t=Ge(n[0],Qs(e,12),gi("#ffffff",.08,!0));t.castShadow=!1;let i=new Ot(1,1,36,40),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=.5-s.getY(r),c=.3+a*.2;s.setXYZ(r,o*2*c,.42-a*1.25,-.17-Math.sqrt(a)*.16+Math.abs(o)**2*.4*(1-a)+Qe(o*19)*.03*a)}i.computeVertexNormals(),n.cape=Ge(n[1],i,Ir("#7d0f22"))}},patch:{skin:"#d9a47f",fur:"#7a2f20",len:0,tall:1.04,num:"31",sleeve:vd,head(n){let e=Pl("#17120f",.25),t=Te("#2a1c12",.9),i=Rt(Te("#b98d45",.85,{side:2}),{scale:30,bump:1,tone:.35,weave:210,key:"sh"});for(let l of[-1,1]){Ge(n,new Mt(.062,.062,.018,32),e,[l*.125,.06,.292],[Gt/2-.05,0,-l*.38]),Ge(n,new gn(.055,.009,10,32),e,[l*.129,.06,.304],[0,l*.38,0]);for(let h of[-1,1])Ge(n,new Mt(.004,.004,.05,6),Te("#c9b27a",.9),[l*.13,.06,.31],[0,0,h*Gt/4])}for(let l=-5;l<=5;l++){let h=l*.033,u=-.135+h*h*1.5,f=.302-h*h*1.25;Ge(n,new Mt(.005,.005,.052,6),t,[h,u,f],[0,0,l*.06])}let s=new gs(Array.from({length:13},(l,h)=>{let u=(h-6)*.031;return new U(u,-.135+u*u*1.5,.303-u*u*1.25)}));Ge(n,new xs(s,40,.0055,6),t);let r=[[.001,.3],[.06,.305],[.12,.285],[.165,.22],[.19,.12],[.21,.02],[.23,0],[.34,-.012],[.46,-.035],[.53,-.015]].map(l=>new Me(...l)),o=new Ka(new qr(r).getPoints(44),72),a=o.attributes.position;for(let l=0;l<a.count;l++){let h=a.getX(l),u=a.getZ(l),f=Math.hypot(h,u),d=Math.atan2(u,h);a.setY(l,a.getY(l)+(f>.22?(f-.22)*(Qe(d*2+.6)*.2+Qe(d*5)*.05):-Math.max(0,.1-Math.abs(h))*.5*(1-f*4)))}o.computeVertexNormals();let c=new ft;c.position.set(0,.235,-.02),c.rotation.set(-.1,0,.07),n.add(c),Ge(c,o,i),Ge(c,new Mt(.203,.218,.055,60,1,!0),Ir("#6b2417"),[0,.045,0]);for(let l of[-1,1])Cs(n,[l*.22,.2,.02],[0,0,l*.75],34,.2,.05,.6);return Cs(n,[0,.21,-.2],[.6,0,0],40,.22,.09,.5),Cs(n,[0,-.27,0],[0,0,0],120,.2,.17,.95),{foam:[ee(0,.03,0,.305,.325,.295,"#b08a58"),ee(0,-.2,.02,.2,.12,.19,"#b08a58",{k:.12}),ee(0,-.005,.295,.045,.04,.035,"#8d3a22",{k:.03}),lt([0,-.27,0],[0,-.3,0],.175,.185,"#8a6a40",{k:.03}),Zn(.17,-.1,.2,.06,.05,.1,.01,"#7a4a2a",{paint:1,soft:.006,rot:[0,.5,.2]})],fm:{},sack:1,foamOpt:{warp:(l,h,u)=>{let f=Math.atan2(u,l);return Qe(f*13+h*9)*.008*Math.max(0,-h*3+.1)+Qe(l*23+h*17)*Qe(u*21)*.0035}}}},body(n){for(let e of[1,-1])Cs(n[e>0?4:7],[e*.115,-.285,0],[0,0,e*.38],60,.15,.07,.75),Ge(n[e>0?4:7],new gn(.082,.011,8,28),Te("#8a6a40",.95),[e*.115,-.285,0],[Gt/2,e*.38,0]);Cs(n[1],[0,.5,-.02],[0,0,0],70,.14,.16,1.2),Cs(n[0],[0,-.02,-.19],[-.7,0,0],50,.3,.06,.5)}},flurry:{skin:"#e6b797",fur:"#e9eef2",len:.018,tall:1,wide:1.1,num:"25",head(n){let e=Te("#14161a",.5),t=new Ha(1,1);{let l=t.attributes.position;for(let h=0;h<l.count;h++){let u=1+.16*Qe(l.getX(h)*7+l.getY(h)*5)*Qe(l.getZ(h)*6);l.setXYZ(h,l.getX(h)*u,l.getY(h)*u,l.getZ(h)*u)}t.computeVertexNormals()}for(let l of[-1,1])Ge(n,t,e,[l*.125,.085,.302],[l,l*2,1],[.047,.05,.035]);for(let l=-3;l<=3;l++){let h=l*.054;Ge(n,t,e,[h,-.165+h*h*2.1,.336-h*h*1.1],[l,l*2,0],[.023,.022,.02])}let i=Rt(new vn({color:"#ffffff",roughness:.95,vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn"}),s=mn([ee(0,.13,-.03,.335,.31,.33,"#a3202b",{sharp:200})],{step:.0175,sym:1,min:[-.42,.02,-.46],max:[.42,.5,.42],clip:(l,h)=>.1-h,warp:(l,h,u)=>Qe(Math.atan2(u,l)*34)*.0045}),r=s.attributes.position,o=s.attributes.color,a=new We("#e9e3d8");for(let l=0;l<r.count;l++){let h=r.getY(l);(h>.25&&h<.285||h>.32&&h<.345)&&o.setXYZ(l,a.r,a.g,a.b)}Ge(n,s,i),Ge(n,new gn(.338,.042,16,72),Rt(Te("#e9e3d8",.95),{scale:50,bump:.9,tone:.2,weave:190,key:"kn3"}),[0,.125,-.02],[Gt/2-.04,0,0],[1,.985,1.15]);let c=mn([ee(0,.49,-.03,.07,.065,.07,"#eee9df")],{step:.02,min:[-.12,.38,-.15],max:[.12,.6,.1]});return Ge(n,c,gi("#ffffff",.06,!1)),Ge(n,Qs(c,12),gi("#ffffff",.06,!0)).castShadow=!1,{foam:[ee(0,0,0,.35,.345,.335,"#eef2f5"),ee(.15,-.1,.2,.13,.11,.12,"#eef2f5",{k:.1}),lt([0,-.02,.3],[0,-.05,.64],.055,.009,"#d8701c",{k:.004,sharp:260})],snow:1,foamOpt:{max:[.62,.86,.8],warp:(l,h,u)=>Qe(l*37+Qe(h*29)*1.3)*Qe(h*41)*Qe(u*35)*.0055+(u>.36?Qe(u*95)*.0022:0)}}},body(n){let e="#a3202b",t="#e9e3d8",i=[];for(let r=0;r<16;r++){let o=r*Gt/8,a=(r+1)*Gt/8;i.push(lt([Qe(o)*.165,.52+Cn(o)*-.02,Cn(o)*.155],[Qe(a)*.165,.52+Cn(a)*-.02,Cn(a)*.155],.066,.066,r%4<2?e:t,{k:.01,sharp:240}))}for(let r=0;r<5;r++)i.push({t:2,x:.1+r*.006,y:.43-r*.085,z:.2+r*.012,rx:.062,ry:.045,rz:.024,r:.02,c:r%2?e:t,k:.008,sharp:240});let s=mn(i,{step:.0185,min:[-.28,-.04,-.28],max:[.28,.64,.36],warp:(r,o,a)=>Qe(Math.atan2(a,r)*30)*.004});Ge(n[1],s,Rt(Te("#ffffff",.95,{vertexColors:!0}),{scale:50,bump:.9,tone:.2,weave:190,key:"kn2"}))}},stretch:{skin:"#70462f",fur:"#b98a4c",len:0,tall:1.15,wide:1.12,num:"00",sleeve:xd,head(n){Xi(n,.118,.8,.135,.056,"#2a170c","#8f6230",{droop:.5,open:.36,out:.5,pup:.62});for(let e of[-1,1])for(let t=0;t<5;t++)Ge(n,new Mt(.0012,.003,.06,5),Te("#120c08",.8),[e*(.15+t*.006),.842-t*.004,.185-t*.02],[.5,0,-e*(.7+t*.12)]);return Ge(n,cs,Rt(Te("#15100c",.9),{scale:260,bump:1.5,tone:1.4,key:"mesh"}),[0,.03,.135],[-.04,0,0],[.1,.062,.075]),{len:.03,step:.0215,o:{min:[-.42,-.56,-.4],max:[.42,1.2,.52],tint:(e,t,i,s,r,o)=>{if(o<.36)return[s,r,o];let a=(o-.36)/.64,c=IM(e,t,i),l=[.79,.62,.35];return c.map((h,u)=>h*a+l[u]*(1-a))}},fur:[lt([0,-.26,-.01],[0,.66,0],.205,.128,"#ffffff",{k:.06,fur:.25}),ee(0,-.3,0,.26,.17,.215,"#ffffff",{k:.1,fur:.25}),ee(0,.76,.05,.14,.135,.17,"#ffffff",{k:.06,fur:.2}),ee(0,.685,.235,.09,.078,.14,"#e6cfa0",{k:.07,fur:.12}),ee(0,.662,.34,.078,.06,.06,"#d9bd88",{k:.04,fur:.1}),ee(.2,.82,-.02,.115,.042,.055,"#e2c48c",{k:.03,rot:[0,.25,.28],fur:.3}),ee(0,.28,-.17,.028,.5,.045,"#5a2f14",{k:.03,fur:2.4}),ee(0,.86,-.09,.03,.08,.05,"#5a2f14",{k:.04,fur:2}),ee(.036,.69,.385,.012,.009,.02,xi,{cut:1}),ee(0,.635,.33,.07,.008,.07,xi,{cut:1})],foam:[lt([.058,.86,.015],[.075,1,-.005],.028,.021,"#c9a566",{k:.02}),ee(.077,1.02,-.008,.038,.034,.038,"#3a2112",{k:.02})],foamOpt:{min:[-.2,.8,-.12],max:[.2,1.12,.12]},fs:.0135}},body(n){Il(n[0],[[0,.02,-.15],[.03,-.16,-.27],[.05,-.36,-.3]],.032,.022,"#b98a4c",.012);let e=mn([ee(.05,-.44,-.3,.045,.11,.045,"#4a2611")],{step:.02,min:[-.06,-.6,-.4],max:[.16,-.28,-.2]});Ge(n[0],Qs(e,12),gi("#ffffff",.1,!0)).castShadow=!1}},cinder:{skin:"#9c6242",fur:"#b5331a",len:.045,tall:1.05,num:"88",head(n){Xi(n,.135,.075,.318,.066,"#f0b31c","#8e1d12",{droop:.5,open:.36,tilt:.42,pup:.4,out:.3});let e=["#ffd25a","#f59a1f","#e2571a","#c22a17","#8e1420"];for(let t=0;t<5;t++)for(let i=-2-t%2;i<=2+t%2;i++)su(n,e[t],[i*.04,.27-t*.02,.12-t*.085],[-.35-t*.28-Math.abs(i)*.05,i*.12,-i*(.2+t*.045)],.42+t*.06-Math.abs(i)*.05,.62);for(let t of[-1,1])for(let i=0;i<5;i++)su(n,e[1+i%3],[t*(.28-i*.008),.1-i*.07,-.03-i*.012],[-.5,t*.5,-t*(1.15+i*.17)],.26-i*.02,.6);return{len:.055,fur:[ee(0,.02,0,.305,.325,.3,"#c23a1a"),ee(.12,-.02,.2,.13,.15,.1,"#e8861f",{k:.08,fur:.45}),ee(0,-.2,.12,.2,.13,.18,"#f0ab34",{k:.1}),ee(0,-.3,-.02,.22,.12,.2,"#b5331a",{k:.08,fur:1.3}),ee(.14,.175,.27,.095,.032,.07,"#8e1d12",{k:.04,rot:[0,.3,.38],fur:.5})],foam:[ee(0,-.01,.36,.085,.06,.14,"#e0a526",{k:.03}),lt([0,-.02,.42],[0,-.09,.52],.05,.012,"#d08c14",{k:.04}),ee(0,-.1,.35,.06,.026,.1,"#b97a12",{k:.008}),ee(.03,.02,.43,.01,.007,.014,xi,{cut:1,k:.004})]}},body(n){let e=["#8e1420","#b5261a","#e2571a","#f59a1f","#ffd25a"];n.wings=[];for(let t of[1,-1]){let i=new ft;i.position.set(t*.1,.3,-.2),i.rotation.y=t*.5,n[1].add(i);for(let s=0;s<3;s++)for(let r=0;r<9-s*2;r++){let o=r/(8-s*2);su(i,e[Math.min(4,s+(r>5?1:0))],[t*(.06+o*.34),.02+o*.2-s*.02,.012*s+.02],[-.1,0,-t*(2.35-o*1.75)],(.92-s*.24)*(.62+.5*Math.sin(o*2.4)),.72)}n.wings.push(i)}for(let t=-3;t<=3;t++)su(n[0],e[Math.abs(t)+1],[t*.025,0,-.16],[-2.35+Math.abs(t)*.08,0,t*.24],1-Math.abs(t)*.08,.5)}}},pd;function yd(){if(pd)return pd;let n=[[0,.12,.1],[0,.36,.07],[0,-.12,.08],[.2,.25,.06],[.2,-0,.06]];return pd=mn([ee(0,.12,0,.34,.4,.19,"#5e4020"),...n.map(([e,t,i])=>ee(e,t,-.13-.03*(1-e*3),.105,.115,.085,"#87602c",{k:.015})),lt([0,.49,0],[.24,.4,0],.045,.045,"#a88a48",{k:.02}),lt([.24,.4,0],[.33,.12,0],.045,.045,"#a88a48",{k:.02}),lt([.33,.12,0],[.24,-.17,0],.045,.045,"#a88a48",{k:.02}),lt([.24,-.17,0],[0,-.26,0],.045,.045,"#a88a48",{k:.02})],{step:.021,sym:1,min:[-.46,-.4,-.32],max:[.46,.62,.26],warp:(e,t,i)=>Qe(e*55)*Qe(t*50)*.003})}var md={};function DM(n){if(md[n])return md[n];let e=Y0[n],t=new ft,i=e.head(t),s={solid:t},r=i.o||{};return i.fur&&(s.fur=X0(i.fur,i.step||.0195,r),s.len=i.len),i.foam&&(s.foam=X0(i.foam,i.fs||.0175,i.fur?i.foamOpt||{}:{...r,...i.foamOpt})),s.fm=i.cloth?Ir(i.cloth):i.sack?Rt(Te("#ffffff",.95,{vertexColors:!0}),{scale:40,bump:1,tone:.3,weave:300,fold:.03,key:"sack"}):i.snow?Rt(new vn({color:"#ffffff",roughness:.8,vertexColors:!0,sheen:.6,sheenRoughness:.4,sheenColor:new We("#cfe4ff")}),{scale:110,bump:1.1,tone:.1,key:"snow"}):gd(i.fm||{}),md[n]=s}function Ll(n,e={}){let t=Y0[n],i=DM(n),s=e.shells||16,r=new sa({skin:t.skin,fur:t.fur,furLen:t.len,tall:t.tall,wide:t.wide,num:t.num,name:Dn[n].name.replace("King ",""),team:e.team||0,shells:s,sleeve:t.sleeve&&t.sleeve(),seed:n.length*3+n.charCodeAt(1)}),o=r.head=new ft;if(o.position.set(0,.29,.015),o.scale.setScalar(1.03),r.b[2].add(o),o.add(i.solid.clone()),i.fur){Ge(o,i.fur,gi("#ffffff",i.len,!1));let a=Ge(o,Qs(i.fur,s+4),gi("#ffffff",i.len,!0));a.castShadow=!1}return i.foam&&Ge(o,i.foam,i.fm),t.body&&t.body(r.b),r.wings=r.b.wings,r.cape=r.b.cape,r.id=n,r}function Lr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Wt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Z0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=Z0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Z0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Zt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var on=Math.PI,Is=Math.sin,ru=Math.cos,nn=new Yt,J0=new We,Md=(n,e,t)=>n+(e-n)*t,mo=(n,e)=>new Bn({color:new We(n).multiplyScalar(e)}),Dr=(n,e,t,i,s,r,o,a,c=1,l=1)=>{let h=n.mesh(e,new Ot(t,i),s,[r,o,a],[-on/2,0,0],1,!1),u=h.geometry.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,u.getX(f)*c,u.getY(f)*l);return h},Ps=n=>(n.wrapS=n.wrapT=rs,n);function K0(n){let{mesh:e,tube:t,R:i,rr:s,pick:r,n1:o,n2:a,n3:c}=n,l=new ft,h=Ps(n.canvasNoise(512,512,(b,R)=>{let L=.8+c(b/2,R/2)*.2+a(b/16,R/16)*.16;return[222*L,188*L,140*L]})),u=Ps(Rr(512,512,(b,R)=>a(b/10,R/10)*1.4+a(b/21,R/21)*1.6+c(b/2,R/2)*.35,1.6));Dr(n,l,360,120,Rt(Te("#ffffff",.97,{map:h,normalMap:u}),{scale:.35,bump:0,tone:.35,key:"sand"}),0,-.04,24,46,15);let f=Ps(Rr(256,256,(b,R)=>a(b/16,R/8)*1.3+a(b/7,R/4)*.6,2.6)),d=Sn("#1c6f7d",.12,{normalMap:f,normalScale:new Me(.55,.55),envMapIntensity:1.3});Dr(n,l,420,190,d,0,-.09,-130,60,34);let p=Kt(1024,128,(b,R,L)=>{for(let k=0;k<900;k++){let P=i()*R,G=L*(.45+.16*Is(P/R*on*8)+.08*Is(P/R*on*22)),H=G+i()**2*L*.4*(i()<.5?-1:1);b.fillStyle=`rgba(255,250,240,${s(.1,.55)})`,b.beginPath(),b.ellipse(P,H,s(3,16),s(1,3.4),0,0,7),b.fill()}});Ps(p);let y=[0,1].map(b=>Dr(n,l,360,5,Te("#ffffff",.8,{map:p,transparent:!0,depthWrite:!1}),b*7,-.02+b*.004,-35.4+b*1.3,9,1)),g=Dr(n,l,360,7,Sn("#a98a62",.28,{transparent:!0,opacity:.75,depthWrite:!1}),0,-.03,-33,1,1);g.renderOrder=-1;let m=Ps(Kt(512,256,(b,R,L)=>{for(let k=0;k<8;k++){let P=s(.8,1.15);b.fillStyle=`rgb(${150*P|0},${116*P|0},${82*P|0})`,b.fillRect(k*64,0,61,L),b.strokeStyle="rgba(50,34,20,.25)";for(let G=0;G<6;G++)b.beginPath(),b.moveTo(k*64+s(4,56),0),b.lineTo(k*64+s(4,56),L),b.stroke()}}));Dr(n,l,140,3.4,Te("#ffffff",.85,{map:m}),0,.02,-17.5,36,1);let x=Te("#e8e2d2",.7);for(let b=-60;b<=60;b+=3)e(l,new st(.11,1.15,.11),x,[b,.57,-19.3]);for(let b of[.55,1.12])e(l,new st(122,.07,.09),x,[0,b,-19.3]);["#2b8488","#d9663f","#f0c25a","#2b8488","#d9663f","#f0c25a","#2b8488"].forEach((b,R)=>e(l,new st(6.02,.62,.4),Rt(Te(b,.85),{scale:14,bump:.6,tone:.35,key:"wall"}),[-18+R*6,.31,-11.6])),e(l,new st(42.3,.08,.52),Te("#e9e0cb",.8),[0,.66,-11.6]);let M=Kt(512,192,(b,R,L)=>{b.strokeStyle="#8c8a3e",b.lineWidth=7,b.beginPath(),b.moveTo(0,L/2),b.lineTo(R*.97,L/2),b.stroke();for(let k=0;k<64;k++){let P=18+k*7.5,G=(1-(k/64)**2.2)*L*.47+6;for(let H of[-1,1]){let V=s(.65,1.15);b.strokeStyle=`rgb(${92*V|0},${118*V|0},${44*V|0})`,b.lineWidth=s(3.4,5.4),b.beginPath(),b.moveTo(P,L/2),b.quadraticCurveTo(P+14,L/2+H*G*.55,P+30,L/2+H*G),b.stroke()}}}),v=Te("#ffffff",.6,{map:M,alphaTest:.35,side:2,alphaToCoverage:!0}),w=Rt(Te("#8d745a",.95),{scale:9,bump:1.6,tone:.5,key:"palm"}),E=b=>{let R=new Ot(1,1,10,2),L=R.attributes.position;for(let k=0;k<L.count;k++){let P=L.getX(k)+.5,G=L.getY(k);L.setXYZ(k,P*3.6,-P*P*b+P*.75,G*1.15+0),L.setY(k,L.getY(k)-Math.abs(G)*.42)}return R.computeVertexNormals(),R},_=[E(1.7),E(2.6),E(.9)],S=(b,R,L,k,P=!0)=>{let G=new ft;G.position.set(b,-.1,R),G.rotation.y=i()*7,l.add(G);let H=new gs([new U(0,0,0),new U(k*.25,L*.4,0),new U(k,L,0)]),V=new xs(H,26,.2,10),z=V.attributes.position;e(G,V,w);for(let F=0;F<19;F++)e(G,_[F%3],v,[k,L-.05,0],[0,F*2.4,(F%3-1)*.16]).scale.setScalar(s(.85,1.15));for(let F=0;F<4;F++)e(G,new zt(.15,14,10),Te("#6d4a26",.8),[k+ru(F*1.7)*.2,L-.2,Is(F*1.7)*.2]);P||G.traverse(F=>{if(F.isMesh){let X=F.material===v;F.material=new Bn({colorWrite:!1,depthWrite:!1,side:2,...X?{map:M,alphaTest:.35}:{}})}})};[[-25,-14],[-17.5,-21.5],[-9,-22.5],[2.5,-21.8],[12,-22.6],[20,-21.3],[26,-13.5],[-34,-22],[33,-23],[46,-20],[-47,-21]].forEach(([b,R])=>S(b,R,s(6.4,9.2),s(.6,2.2))),S(-21,13,9,1.5,!1),S(-24.5,9,8,1,!1);{let b=new ft;b.position.set(17,0,-27),b.rotation.y=-.3,l.add(b);let R=Rt(Te("#f0ead9",.8),{scale:12,bump:.8,tone:.2,key:"lt"}),L=Te("#c8452f",.7);for(let P of[-1.2,1.2])for(let G of[-1,1])t(b,[P*1.25,0,G*1.25],[P,2.3,G],.09,R);e(b,new st(3.6,.14,3.2),R,[0,2.35,0]),e(b,new st(2.2,1.9,1.9),R,[0,3.35,-.3]),e(b,new Ot(1.4,.8),Sn("#2a3a44",.1),[0,3.6,.67]);let k=e(b,new Mt(.15,2.25,.8,4),L,[0,4.7,-.2],[0,on/4,0]);for(let P of[1.55])for(let G of[2.9,3.3])e(b,new st(3.6,.06,.06),L,[0,G,P]);for(let P=0;P<6;P++)e(b,new st(.8,.05,.16),R,[-1.1,.3+P*.36,2.9-P*.27])}let C=[["#d9663f","#f4ecd8"],["#2b8488","#f4ecd8"],["#f0c25a","#ffffff"]];[[-13,-26.5],[-6.5,-29],[4,-27.2],[25,-28],[-22,-29],[10,-30]].forEach(([b,R],L)=>{let k=C[L%3],P=new ft;P.position.set(b,0,R),P.rotation.z=.12,l.add(P),t(P,[0,0,0],[0,2.3,0],.035,n.steel);for(let G=0;G<8;G++)e(P,new zi(1.45,.62,4,1,!0,G*on/4,on/4),Te(k[G%2],.85,{side:2}),[0,2.2,0]);e(l,new st(1,.03,2),Te(k[0],.95),[b+1.3,0,R+.4],[0,.3,0])}),[[-20.6,-12.6,"#e9e3d3","#2b8488"],[-19.9,-12.7,"#f0c25a","#d9663f"],[20.2,-12.6,"#ffffff","#c8452f"]].forEach(([b,R,L,k])=>{let P=e(l,new zt(1,24,18),Sn(L,.2,{clearcoat:1}),[b,1.25,R],[-.1,0,.05],[.3,1.45,.05]);e(l,new zt(1,20,12),Sn(k,.2,{clearcoat:1}),[b,1.25,R+.012],[-.1,0,.05],[.07,1.38,.05])});for(let b of[-6.4,7])n.bench(l,b,-10.5,0);return{g:l,tick(b){f.offset.set(b*.006,b*.012),y.forEach((R,L)=>R.position.z=-35.4+L*1.3+Is(b*.55+L*2)*.55)}}}function j0(n){let{mesh:e,tube:t,R:i,rr:s,pick:r,n2:o,n3:a}=n,c=new ft,l=Te("#2b2e33",.7,{metalness:.3}),h=Rt(Te("#8d9296",.55,{metalness:.5}),{scale:20,bump:.4,tone:.25,key:"ac"}),u=Ps(n.canvasNoise(512,512,(m,x)=>{let M=.75+a(m/1.2,x/1.2)*.3+o(m/20,x/20)*.22;return[84*M,86*M,92*M]}));Dr(n,c,62,36,Te("#ffffff",.95,{map:u,normalMap:n.detN}),0,-.04,1.5,12,7);let f=Ps(Kt(512,256,(m,x,M)=>{m.fillStyle="#5a4a42",m.fillRect(0,0,x,M);for(let v=0;v<8;v++)for(let w=-1;w<8;w++){let E=s(.7,1.1);m.fillStyle=`rgb(${126*E|0},${72*E|0},${56*E|0})`,m.fillRect(w*64+v%2*32+2,v*32+2,60,28)}})),d=(m,x,M,v)=>{let w=e(c,new st(m,1.35,.4),Te("#ffffff",.92,{map:f}),[x,.63,M],[0,v,0]),E=w.geometry.attributes.uv;for(let _=0;_<E.count;_++)E.setX(_,E.getX(_)*m/3.2);e(c,new st(m+.1,.12,.56),Te("#85888c",.8),[x,1.36,M],[0,v,0])};d(62,0,-16.4,0),d(36,-31,1.5,on/2),d(36,31,1.5,on/2),n.fence(c,-21.2,-11.4,21.2,-11.4,5.2),n.fence(c,-21.2,-11.4,-21.2,9,5.2),n.fence(c,21.2,-11.4,21.2,9,5.2);let p=[0,1,2,3].map(m=>{let v=[],w=_=>Kt(320,832,(S,C,b)=>{S.fillStyle=_?"#000":["#22242b","#2a2523","#1d2229","#2b2a2e"][m],S.fillRect(0,0,C,b);for(let R=0;R<26;R++)for(let L=0;L<10;L++){let k=R*10+L;_||(v[k]=i()<.4?r(["#ffd9a0","#ffc67a","#fff0d2","#cfe0ff"]):0),S.fillStyle=_?v[k]||"#000":v[k]||"#11141a",S.fillRect(L*32+7,R*32+6,18,20)}}),E=w(0);return Te("#ffffff",.6,{map:E,emissiveMap:w(1),emissive:"#ffffff",emissiveIntensity:1.15})});for(let m=0;m<58;m++){let x=s(9,17),M=s(38,96),v=-on*.98+m/58*on*.96,w=s(44,120),E=ru(v)*w*1.25,_=Is(v)*w-6,S=p[m%4],C=new st(x,M,x*.8),b=C.attributes.uv;for(let R=0;R<b.count;R++)b.setXY(R,b.getX(R)*Math.round(x/10*1.4)/1.4,b.getY(R)*M/70);e(c,C,S,[E,M/2-46,_],[0,s(-.4,.4),0],1,!1),M>78&&e(c,new zt(.4,10,8),mo("#ff2a1a",3),[E,M-45.4,_],[0,0,0],1,!1)}Dr(n,c,500,400,mo("#1a130d",1),0,-46,-90);{let m=new ft;m.position.set(-24.5,0,-13.2),c.add(m);let x=Rt(Te("#6d4c33",.9),{scale:10,bump:1,tone:.5,key:"wt"});for(let M of[-1,1])for(let v of[-1,1])t(m,[M,0,v],[M*.85,3.2,v*.85],.09,l);e(m,new Mt(1.55,1.6,2.9,28),x,[0,4.65,0]);for(let M of[3.5,4.6,5.7])e(m,new gn(1.6,.03,8,40),l,[0,M,0],[on/2,0,0]);e(m,new zi(1.75,1.1,28),l,[0,6.6,0])}[[24.5,-13.6,2.6,1.6,2],[27.5,-8,2,1.3,2.6],[-27,-4,2.2,1.4,3],[25.5,3,2.4,1.2,1.8]].forEach(([m,x,M,v,w])=>{e(c,new st(M,v,w),h,[m,v/2,x]),e(c,new Mt(M*.34,M*.34,.12,28),l,[m,v+.05,x]);for(let E=0;E<5;E++)e(c,new st(M*.8,.04,.02),l,[m,v*.25+E*v*.13,x+w/2+.01])});for(let[m,x]of[[-12,-14],[4,-14.4],[17,-13.8]])e(c,new Mt(.16,.16,1.1,16),h,[m,.55,x]),e(c,new zi(.3,.25,16),h,[m,1.2,x]);for(let[m,x]of[[-20.4,-12.2],[20.4,-12.2],[-22,10.5],[22,10.5]]){t(c,[m,0,x],[m,8.4,x],.1,l);for(let v=0;v<4;v++){let w=new ft;w.position.set(m+(v%2-.5)*1.1,8.4+(v>1?.5:0),x),w.lookAt(0,0,0),c.add(w),e(w,new st(.95,.42,.2),l),e(w,new Ot(.84,.32),mo("#eef3ff",x<0?3.2:1),[0,0,.11],[0,0,0],1,!1)}}{let m=Kt(1400,230,(x,M,v)=>{x.clearRect(0,0,M,v),x.font='800 210px "Barlow Condensed","Arial Narrow",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillStyle="#fff",x.fillText("MASCOTBALL",M/2,v/2+10,M-30)});e(c,new Ot(13,2.14),new Bn({map:m,color:new We("#ff5a3c").multiplyScalar(2.6),transparent:!0,depthWrite:!1}),[0,7.4,-15.7],[0,0,0],1,!1);for(let x=-6;x<=6;x+=3)t(c,[x,1.3,-16.1],[x,8.4,-16.1],.06,l);for(let x of[6.2,8.6])t(c,[-6.8,x,-16],[6.8,x,-16],.045,l)}let y=[];for(let m of[-11.2])for(let x=0;x<6;x++)for(let M=0;M<9;M++){let v=M/9;y.push([-21+x*7+v*7,5.1-Is(v*on)*.7,m])}let g=new An(new zt(.07,10,8),mo("#ffcf8a",3),y.length);y.forEach((m,x)=>{nn.position.set(...m),nn.rotation.set(0,0,0),nn.scale.setScalar(1),nn.updateMatrix(),g.setMatrixAt(x,nn.matrix)}),c.add(g);for(let m of[-7,7])n.bench(c,m,-10.5,0);return{g:c}}function Q0(n){let{mesh:e,R:t,rr:i,pick:s}=n,r=new ft,o=Te("#14161b",.8),a=["#1a3f86","#7d1a24"];Dr(n,r,180,120,Te("#15181e",.55),0,-.05,-10),e(r,new st(190,60,1),Te("#0b0d12",1),[0,25,-46],[0,0,0],1,!1);let c=[],l=[],h=15,u=(S,C,b,R,L)=>{let k=new ft;k.position.set(S,0,C),k.rotation.y=b,r.add(k),k.updateMatrix();for(let P=0;P<L;P++){let G=.5+P*.62;e(k,new st(R,G,1.06),o,[0,G/2,-P*1.06],[0,0,0],1,!1);let H=Math.floor(R/.78);for(let V=0;V<H;V++){let z=-R/2+.5+V*.78;if(Math.abs(V%22-21)<.5)continue;let F=new U(z,G,-P*1.06).applyMatrix4(k.matrix);l.push([F.x,F.y,F.z,b,P]),t()<.86&&c.push({x:F.x,y:F.y,z:F.z,ry:b+i(-.25,.25),p:t()*7,s:i(.9,1.08),e:t()})}}};u(0,-14.2,0,52,h),u(-27.5,-1,on/2,24,9),u(27.5,-1,-on/2,24,9);let f=Lr([new st(.6,.08,.5).translate(0,.4,.05),new st(.6,.62,.08).translate(0,.72,-.22)]),d=new An(f,Te("#ffffff",.6),l.length);l.forEach((S,C)=>{nn.position.set(S[0],S[1],S[2]),nn.rotation.set(0,S[3],0),nn.scale.setScalar(1),nn.updateMatrix(),d.setMatrixAt(C,nn.matrix),d.setColorAt(C,J0.set(a[S[4]>8?1:0]))}),d.receiveShadow=!0,d.frustumCulled=!1,r.add(d);let p=Lr([new Bi(.2,.42,5,12).scale(1.12,1,.8).translate(0,.86,0),new Bi(.07,.36,4,8).rotateX(-.75).translate(.27,.86,.14),new Bi(.07,.36,4,8).rotateX(-.75).translate(-.27,.86,.14)]),y=Lr([new Bi(.1,.34,4,8).rotateX(on/2).translate(.12,.54,.24),new Bi(.1,.34,4,8).rotateX(on/2).translate(-.12,.54,.24)]),g=Lr([new zt(.15,14,12).scale(.88,1.12,.95).translate(0,1.48,.02),new zt(.06,8,6).translate(.27,.78,.36),new zt(.06,8,6).translate(-.27,.78,.36)]),m=new zt(.162,14,10,0,on*2,0,on*.55).scale(.92,1.1,1).translate(0,1.5,-.015),x=[[p,()=>s(["#1c4aa8","#b3222c","#e8e6e0","#2a2d33","#50606e","#c9a24a","#3d5a45","#7a4b6a","#d9d4c8","#1c4aa8","#b3222c"])],[y,()=>s(["#2b3240","#3a3f47","#5b5648","#22252b"])],[g,()=>s(["#d9a27e","#8a5a3c","#f0c6a6","#5f3d28","#c08a64","#a8704c"])],[m,()=>s(["#1c130e","#3a2416","#0d0b0a","#6b4a28","#8c6a3e"])]].map(([S,C])=>{let b=new An(S,Te("#ffffff",.8),c.length);for(let R=0;R<c.length;R++)b.setColorAt(R,J0.set(C()));return b.frustumCulled=!1,b.receiveShadow=!0,r.add(b),b}),M=(S,C)=>{c.forEach((b,R)=>{let L=C>b.e*.55?Math.abs(Is(S*6.5+b.p))*.34*Math.min(1,C*1.6)+.2:Is(S*1.2+b.p)*.008;nn.position.set(b.x,b.y+L,b.z),nn.rotation.set(0,b.ry,Is(S*1.1+b.p)*.03),nn.scale.setScalar(b.s),nn.updateMatrix(),x.forEach(k=>k.setMatrixAt(R,nn.matrix))}),x.forEach(b=>b.instanceMatrix.needsUpdate=!0)};M(0,0);let v=Ps(Kt(1024,64,(S,C,b)=>{S.fillStyle="#0a1a3c",S.fillRect(0,0,C,b),S.fillStyle="#fff",S.font='800 50px "Barlow Condensed","Arial Narrow",Arial,sans-serif',S.textBaseline="middle",S.fillText("MASCOTBALL",40,b/2+3),S.fillStyle="#ff7a3c",S.fillText("GET LOUD",420,b/2+3),S.fillStyle="#fff",S.fillText("GREEN LIGHT",720,b/2+3)})),w=S=>new Bn({map:S,color:new We(1.5,1.5,1.5)}),E=(S,C,b,R,L,k)=>{let P=e(r,new Ot(S,C),w(v),[b,R,L],[0,k,0],1,!1),G=P.geometry.attributes.uv;for(let H=0;H<G.count;H++)G.setX(H,G.getX(H)*S/(C*16))};e(r,new st(52,1,.16),o,[0,.5,-13.5]),E(52,.8,0,.52,-13.4,0),e(r,new st(.16,1,24),o,[-26.8,.5,-1]),E(24,.8,-26.7,.52,-1,on/2),e(r,new st(.16,1,24),o,[26.8,.5,-1]),E(24,.8,26.7,.52,-1,-on/2),E(70,1.5,0,11.6,-31,0),e(r,new st(9,.95,.9),Te("#101c3a",.5),[0,.48,-11.9]),E(8.8,.7,0,.5,-11.44,0);for(let S=0;S<4;S++)e(r,new st(.5,.34,.04),o,[-3+S*2,1.14,-11.9],[-.2,0,0]);for(let S of[-1,1])e(r,new st(.75,2.2,.8),Sn("#1c4aa8",.4,{clearcoat:.4}),[S*(n.HX+3.15),1.1,0]);{let S=new ft;S.position.set(0,15.5,-20),r.add(S),e(S,new st(9,4.6,.5),o);let C=Kt(900,460,(b,R,L)=>{let k=b.createLinearGradient(0,0,R,L);k.addColorStop(0,"#14336f"),k.addColorStop(1,"#7d1a24"),b.fillStyle=k,b.fillRect(0,0,R,L),b.fillStyle="#fff",b.textAlign="center",b.font='800 150px "Barlow Condensed","Arial Narrow",Arial,sans-serif',b.fillText("MASCOTBALL",R/2,L/2+20,R-80),b.font='700 60px "Barlow Condensed","Arial Narrow",Arial,sans-serif',b.fillText("LIVE TONIGHT",R/2,L/2+110)});e(S,new Ot(8.6,4.2),w(C),[0,0,.27],[0,0,0],1,!1)}let _=[];for(let S=-4;S<=4;S++)for(let C of[-24,-12])_.push([S*7,C]),e(r,new Mt(.34,.26,.5,16),o,[S*7,20,C]),e(r,new xr(.28,20),mo("#fff3dc",6),[S*7,19.74,C],[on/2,0,0],1,!1);for(let S of[-24,-12])e(r,new st(64,.16,.16),o,[0,20.4,S],[0,0,0],1,!1);return{g:r,env(S){S.background=new We(.05,.055,.07);let C=(R,L,k,P,G,H,V="#fff3df")=>{let z=new _t(new Ot(R,L),mo(V,H));z.material.side=2,z.position.set(k,P,G),z.lookAt(0,0,0),S.add(z)};for(let R=-3;R<=3;R++)for(let L=-2;L<=2;L++)C(4.2,2.2,R*11,20,L*11,9);C(80,16,0,4,-40,.28,"#6a7fae"),C(80,16,0,4,40,.3,"#8a7a6a");let b=new _t(new Ot(90,60),mo("#9a744a",.45));b.rotation.x=-on/2,b.position.y=-2,S.add(b)},tick(S,C,b){v.offset.x=S*.045,(b>.05||!this.q)&&(this.q=b<=.05,M(S,b))},detail(S){let C=Math.round(c.length*[.45,.75,1][S]);x.forEach(b=>b.count=C)}}}function eg(n,e,t){let{mesh:i,R:s,rr:r,n2:o,n3:a}=n,c=new ft,l=Ps(n.canvasNoise(512,512,(H,V)=>{let z=.9+o(H/22,V/22)*.08+a(H/2,V/2)*.05;return[236*z,241*z,248*z]})),h=Ps(Rr(512,512,(H,V)=>o(H/18,V/18)*2.6+o(H/6,V/6)*.5+a(H/2,V/2)*.12,1.5)),u=Te("#ffffff",.82,{map:l,normalMap:h});l.repeat.set(1,1);let f=new xn({roughness:.82,map:l.clone(),normalMap:h.clone(),color:"#f4f8ff"});f.map.repeat.set(52,52),f.normalMap.repeat.set(52,52);let d=new zt(1,22,12),p=170,y=new An(d,u,p);for(let H=0;H<p;H++){let V=H%5,z=V<3?r(-20.8,20.8):(V===3?-1:1)*r(19.6,20.9),F=V<3?r(-11.2,-10.95)+.15:r(-11,9);nn.position.set(z,-.06,F),nn.rotation.set(0,s()*7,0),nn.scale.set(r(.6,1.5),r(.14,.4),r(.35,.6)),nn.updateMatrix(),y.setMatrixAt(H,nn.matrix)}y.castShadow=y.receiveShadow=!0,c.add(y);let g=(H,V,z,F,X,$=0)=>i(c,new Bi(.5,1,6,12),u,[z,F,X],[0,$,on/2],[.13,H/2,V]);for(let H of[-7.2,6.8,14.5])g(2.1,.5,H,.63,-10.6);for(let H of[-14,12])g(2.1,.5,H,.63,-15.8);for(let H=0;H<14;H++)g(3,.08,-19.6+H*3.02,4.45,-11.4);for(let[H,V]of[[-18.5,-15.9],[-3.5,-15.9],[11.8,-15.9],[27,-15.9]])i(c,d,u,[H,6.04,V],[0,0,0],[.3,.12,.3]);let m=n.tex2||Kt(256,256,(H,V,z)=>{for(let F=0;F<150;F++){let X=r(-1.25,1.25)-on/2*-1,$=r(60,124),ge=V/2,Ae=10,Y=r(.5,1),xe=s()<.42;H.strokeStyle=xe?`rgba(${232+s()*20|0},240,250,1)`:`rgb(${40*Y|0},${66*Y|0},${50*Y|0})`,H.lineWidth=xe?5:4;let Re=ge+ru(X)*$*1.05,Pe=Ae+Is(X)*$*1.8;H.beginPath(),H.moveTo(ge+ru(X)*12,Ae),H.quadraticCurveTo((ge+Re)/2,(Ae+Pe)/2-10,Re,Pe),H.stroke()}}),x=Te("#ffffff",.85,{map:m,alphaTest:.4,side:2,alphaToCoverage:!0}),M=[];for(let H=0;H<13;H++){let V=H/12,z=Math.round(Md(13,5,V)),F=Md(1.75,.35,V);for(let X=0;X<z;X++){let $=new Ot(F*1.05,F*1.25,2,3);$.translate(0,-F*.6,0),$.rotateX(-1.08+V*.35),$.translate(0,0,.04),$.rotateY(X/z*on*2+H*.7),$.translate(0,Md(1.5,6.2,V),0),M.push($)}}let v=Lr(M),w=v.attributes.position,E=v.attributes.normal;for(let H=0;H<w.count;H++){let V=w.getX(H),z=w.getZ(H),F=Math.hypot(V,z)||1;E.setXYZ(H,V/F*.75,.65,z/F*.75)}let _=[];for(let H=0;H<30;H++)_.push([-56+H*3.9+r(-1.2,1.2),-21-s()*17,r(.95,1.6)]);_.push([-25.5,-9,1.05],[26.5,-8,1.1],[29,2,1.2],[-29.5,1,1.15]);let S=new An(v,x,_.length),C=new An(new Mt(.1,.2,2.4,10).translate(0,1,0),Te("#4a3a2e",.95),_.length);_.forEach(([H,V,z],F)=>{nn.position.set(H,0,V),nn.rotation.set(0,F*2.1,0),nn.scale.setScalar(z),nn.updateMatrix(),S.setMatrixAt(F,nn.matrix),C.setMatrixAt(F,nn.matrix)}),S.receiveShadow=!0,c.add(S,C);let b=1500,R=new Wt,L=new Float32Array(b*3),k=new Float32Array(b);for(let H=0;H<b;H++)L[H*3]=r(-26,26),L[H*3+1]=r(0,17),L[H*3+2]=r(-22,17),k[H]=s();R.setAttribute("position",new Zt(L,3)),R.setAttribute("sd",new Zt(k,1));let P={t:{value:0},h:{value:900}},G=new Wr(R,new zn({transparent:!0,depthWrite:!1,uniforms:P,vertexShader:"attribute float sd;uniform float t,h;void main(){vec3 p=position;p.y=mod(p.y-t*(1.1+sd*.9),17.);p.x+=sin(t*.7+sd*40.)*.5;p.z+=cos(t*.6+sd*30.)*.4;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(1.4,(.05+sd*.045)*h*projectionMatrix[1][1]*.5/-m.z);}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.96,1.)*.8,smoothstep(.5,.15,d)*.85);}"}));return G.frustumCulled=!1,G.renderOrder=3,c.add(G),{g:c,ground:f,tick(H){P.t.value=H,P.h.value=innerHeight*Math.min(2,devicePixelRatio||1)},detail(H){R.setDrawRange(0,[500,1e3,1500][H])}}}var cn=Math.PI,di=Math.sin,Dl=Math.cos,bd=7,Nt=()=>(bd=bd*16807%2147483647,bd/2147483647),mt=(n,e)=>n+(e-n)*Nt(),tg=n=>n[Nt()*n.length|0],Sd=new U(-.56,.62,.55).normalize(),Ls=new Yt,yt=(n,e,t,i=[0,0,0],s=[0,0,0],r=1,o=!0)=>{let a=new _t(e,t);return a.position.set(...i),a.rotation.set(...s),Array.isArray(r)?a.scale.set(...r):a.scale.setScalar(r),a.castShadow=o,a.receiveShadow=!0,n.add(a),a},qi=(n,e,t,i,s,r=!0)=>{let o=new U(...e),a=new U(...t),c=a.clone().sub(o),l=new _t(new Mt(i,i,c.length(),12),s);return l.position.copy(o).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),l.castShadow=r,l.receiveShadow=!0,n.add(l),l},ra=(n,e,t)=>({value:new U(n,e,t)});function NM(){return new zn({side:Pn,depthWrite:!1,fog:!1,uniforms:{fla:ra(-1,0,0),lo:ra(.78,.8,.78),hi:ra(.16,.34,.66),glow:ra(1,.82,.58),gnd:ra(.17,.2,.11),vs:ra(0,1,0),cl:{value:1},st:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 fla,lo,hi,glow,gnd,vs;uniform float cl,st;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
 void main(){if(fla.x>=0.){gl_FragColor=vec4(fla,1.);return;}vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(lo,hi,pow(y,.48));c=mix(c,glow,exp(-y*7.)*.35);float s=max(dot(v,vs),0.),day=1.-st;c+=glow*pow(s,8.)*.3*day+vec3(1.,.9,.7)*pow(s,900.)*40.*day;
 if(st>0.){vec2 g=v.xz/(y+.25)*60.;vec2 i=floor(g);float r=h(i);float b=smoothstep(.12,0.,length(fract(g)-.5))*step(.965,r);c+=b*st*(.5+r)*smoothstep(.1,.4,y);}
 vec2 q=v.xz/(y+.12)*1.15;float k=fb(q+vec2(3.,1.)),l=fb(q*1.02+vs.xz*.12+vec2(3.,1.));float a=smoothstep(.78-.28*min(cl,1.4),.8,k)*smoothstep(.02,.2,v.y)*min(cl,1.);vec3 w=mix(mix(hi,lo,.55)*.95,mix(lo,vec3(1.12,1.06,.98),.6),clamp(.55+(k-l)*4.,0.,1.));c=mix(c,w,a*.85*day);if(v.y<0.)c=mix(lo*.78,gnd,clamp(-v.y*6.,0.,1.));gl_FragColor=vec4(c,1.);}`})}function UM(){return Kt(512,512,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<95;i++){let s=e/2+(Nt()+Nt()-1)*e*.42,r=t/2+(Nt()+Nt()-1)*t*.42,o=Nt()*7,a=mt(24,40),c=a*mt(.34,.46),l=mt(.55,1.1);n.save(),n.translate(s,r),n.rotate(o),n.fillStyle=`rgb(${92*l+mt(0,26)|0},${122*l+12|0},${44*l|0})`,n.beginPath(),n.moveTo(-a,0),n.bezierCurveTo(-a*.4,-c*1.3,a*.5,-c,a,0),n.bezierCurveTo(a*.5,c,-a*.4,c*1.3,-a,0),n.fill(),n.strokeStyle=`rgba(200,210,130,${.25*l})`,n.lineWidth=1.6,n.beginPath(),n.moveTo(-a,0),n.lineTo(a*.9,0),n.stroke(),n.restore()}})}function wd(n,e,t){let i=[],s=[],r=[],o=[],a=[],c=[],l=[],h=(p,y,g,m,x)=>{let M=p.clone().addScaledVector(y,g),v=new Mt(m*.72,m,g*1.04,x>2?10:5,1);if(v.applyQuaternion(new oi().setFromUnitVectors(new U(0,1,0),y)),v.translate((p.x+M.x)/2,(p.y+M.y)/2,(p.z+M.z)/2),i.push(v),x<=2&&l.push([M,x]),!x)return;let w=x>3?3:x>1?4:3;for(let E=0;E<w;E++){let _=new U(mt(-1,1),mt(-.15,.75),mt(-1,1)).normalize(),S=y.clone().multiplyScalar(x>3?.75:.55).addScaledVector(_,e).normalize();h(M,S,g*mt(.62,.82),m*.58,x-1)}};h(new U(0,-.1,0),new U(mt(-.05,.05),1,mt(-.05,.05)).normalize(),n*.3,n*.034,4);let u=new U;l.forEach(p=>u.add(p[0])),u.divideScalar(l.length);let f=0;l.forEach(p=>f=Math.max(f,p[0].distanceTo(u)));for(let p=0;p<t;p++){let y=tg(l)[0],g=y.clone().add(new U(mt(-.5,.5),mt(-.4,.5),mt(-.5,.5)).multiplyScalar(n*.1)),m=n*mt(.055,.1);Ls.position.copy(g),Ls.rotation.set(mt(-1.3,1.3),Nt()*7,Nt()*7),Ls.updateMatrix();let x=g.clone().sub(u),M=Math.min(1,x.length()/f);x.normalize(),x.y+=.35,x.normalize();let v=(.42+.62*M*M)*(.8+.35*Nt()),w=s.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([E,_],S)=>{let C=new U(E*m,_*m,0).applyMatrix4(Ls.matrix);s.push(C.x,C.y,C.z),r.push(x.x,x.y,x.z),o.push(S==1||S==2?1:0,S>1?1:0),a.push(v*1.02,v,v*.85)}),c.push(w,w+1,w+2,w,w+2,w+3)}let d=new Wt;return d.setAttribute("position",new pt(s,3)),d.setAttribute("normal",new pt(r,3)),d.setAttribute("uv",new pt(o,2)),d.setAttribute("color",new pt(a,3)),d.setIndex(c),{bark:Lr(i),leaf:d}}function au(n,e,t){return Kt(n,e,i=>{let s=i.createImageData(n,e);for(let r=0;r<e;r++)for(let o=0;o<n;o++){let a=t(o,r),c=(r*n+o)*4;s.data[c]=a[0],s.data[c+1]=a[1],s.data[c+2]=a[2],s.data[c+3]=255}i.putImageData(s,0,0)})}function FM(n){let e=["#2a1a12","#0f0c0b","#6b4422","#3a2416","#8a6a3c","#191310"][n%6],t=n%2,i=mn([ee(0,.165,-.012,.114,.148,.138,"#ffffff"),ee(0,.062,.03,.08,.085,.09,"#ffffff",{k:.06}),ee(0,.2,.1,.08,.018,.03,"#f4e6de",{k:.03}),lt([0,.16,.122],[0,.112,.148],.012,.021,"#f6ded4",{k:.025}),ee(0,.05,.112,.034,.014,.016,"#c97a70",{k:.015,sharp:160}),ee(.117,.135,-.01,.014,.036,.024,"#f3d5c8",{k:.012}),ee(.043,.155,.128,.024,.013,.016,"#e8d2c6",{cut:1,k:.02}),ee(.043,.182,.125,.028,.007,.012,e,{paint:1})],{step:.0125,sym:1,min:[-.16,-.06,-.18],max:[.16,.34,.2]}),s=mn([ee(0,.195,-.03,.132,.15,.145,e),ee(0,.1,-.09,.1+t*.02,.12+t*.06,.07,e,{k:.06}),...t?[ee(.1,.06,-.05,.035,.16,.06,e,{k:.05})]:[]],{step:.014,sym:1,min:[-.2,-.2,-.22],max:[.2,.38,.16],clip:(r,o,a)=>Math.max(a-.02-(o-.16)*.75,0)*.8-(a>.12,0)-.001,warp:(r,o,a)=>di(r*130+di(o*20)*2)*.0035});return{f:i,h:s}}var Td=[["park","City park"],["beach","Beach sunset"],["roof","Rooftop night"],["arena","Arena"],["snow","Winter park"]];function ng(n,e,t,i="park"){let s=NM(),r=new _t(new zt(180,40,24),s);r.frustumCulled=!1,e.add(r);let o=new Zr("#ffd9a6",3.9);o.castShadow=!0,Object.assign(o.shadow.camera,{left:-25,right:25,top:19,bottom:-16,near:5,far:90}),o.shadow.bias=-4e-4,o.shadow.normalBias=.025,e.add(o,o.target);let a=new ft,c={},l={hide:[]},h={},u={};e.add(a);let f=null,d=t,p=na(16,3),y=na(64,5),g=na(256,9),m=Rr(512,512,(N,O)=>g(N/2,O/2)*.9+g(N/1.01,O/1.01)*.5+y(N/8,O/8)*.4,1.5,[1,1]),x=au(512,512,(N,O)=>{let pe=g(N/1.5,O/1.5),ae=150+pe*80+(g(N/2+90,O/2)>.86?38:0)-(g(N/2,O/2+50)>.88?50:0);return[ae,ae*.99,ae*.965]});[m,x].forEach(N=>{N.wrapS=N.wrapT=rs});let M=41,v=22.6,w=58,E=N=>Kt(M*w,v*w|0,(O,pe,ae)=>{O.fillStyle=N.outer,O.fillRect(0,0,pe,ae);let de=pe/2,j=ae/2;if(N.wood){for(let ve=0,re=0;ve<ae;ve+=13,re++)for(let Be=-(re*271%330);Be<pe;Be+=330){let se=mt(.9,1.08);O.fillStyle=`rgb(${214*se|0},${164*se|0},${104*se|0})`,O.fillRect(Be,ve,329,12.4)}O.fillStyle=N.outer,O.fillRect(0,0,pe,j-Ts*w-1),O.fillRect(0,j+Ts*w+1,pe,ae),O.fillRect(0,0,de-Wi*w-1,ae),O.fillRect(de+Wi*w+1,0,pe,ae)}N.wood||(O.fillStyle=N.area,O.fillRect(de-Wi*w,j-Ts*w,Wi*2*w,Ts*2*w)),O.fillStyle=N.key,N.wood&&(O.globalAlpha=.9);let Q=7.25,ne=3.05,he=2.25;for(let ve of[-1,1]){let re=de+ve*Wi*w,Be=de+ve*(Wi-Q)*w;O.fillRect(Math.min(re,Be),j-ne*w,Q*w,ne*2*w)}O.beginPath(),O.arc(de,j,he*w,0,7),O.fill(),O.globalAlpha=1,N.logo&&(O.save(),O.fillStyle=N.line,O.textAlign="center",O.textBaseline="middle",O.font='800 78px "Barlow Condensed","Arial Narrow",Arial,sans-serif',O.fillText(N.logo,de,j,he*1.75*w),O.restore()),N.art&&N.art(O,pe,ae,de,j,w),O.strokeStyle=N.line,O.lineWidth=4.2,O.strokeRect(de-Wi*w,j-Ts*w,Wi*2*w,Ts*2*w),O.beginPath(),O.moveTo(de,j-Ts*w),O.lineTo(de,j+Ts*w),O.stroke(),O.beginPath(),O.arc(de,j,he*w,0,7),O.stroke();for(let ve of[-1,1]){let re=de+ve*Wi*w,Be=de+ve*(Wi-Q)*w;O.strokeRect(Math.min(re,Be),j-ne*w,Q*w,ne*2*w),O.beginPath(),O.arc(Be,j,he*w,0,7),O.stroke();let se=de+ve*pn*w,ye=Tr*w;O.beginPath(),O.arc(se,j,ye,ve>0?cn/2:-cn/2,ve>0?cn*1.5:cn/2),O.stroke();for(let D of[-1,1])O.beginPath(),O.moveTo(se,j+D*ye),O.lineTo(re,j+D*ye),O.stroke();O.beginPath(),O.arc(se,j,1.55*w,ve>0?cn/2:-cn/2,ve>0?cn*1.5:cn/2),O.stroke();for(let D=0;D<4;D++)for(let tt of[-1,1]){let Fe=re-ve*(2.2+D*1.1)*w;O.beginPath(),O.moveTo(Fe,j+tt*ne*w),O.lineTo(Fe,j+tt*(ne+.22)*w),O.stroke()}}let be=O.getImageData(0,0,pe,ae),we=be.data;for(let ve=0;ve<ae;ve++)for(let re=0;re<pe;re++){let Be=(ve*pe+re)*4,se=p(re/140,ve/140)*.6+y(re/34,ve/34)*.4,ye=g(re/5,ve/5),D=y(re/11,ve/11)*.5+g(re/3,ve/3)*.5,tt=Math.max(0,D*.75+se*.5-.72)*2.4*N.wear,Fe=N.wood?.95+se*.07+(ye-.5)*.03:.84+se*.26+(ye-.5)*.09;for(let it=0;it<3;it++){let _e=N.base[it];we[Be+it]=(we[Be+it]*(1-Math.min(.75,tt))+_e*Math.min(.75,tt))*Fe}}O.putImageData(be,0,0),O.lineCap="round";for(let ve=0;ve<N.cracks;ve++){let re=Nt()*pe,Be=Nt()*ae,se=Nt()*7;O.strokeStyle="rgba(28,26,24,.62)";for(let ye=0;ye<70;ye++)O.lineWidth=mt(1,2.6),O.beginPath(),O.moveTo(re,Be),se+=mt(-.55,.55),re+=Dl(se)*13,Be+=di(se)*13,O.lineTo(re,Be),O.stroke()}if(N.snow)for(let ve=0;ve<2600;ve++){let re=Nt()<.5,Be=re?Nt()*pe:Nt()<.5?Nt()**2.2*pe*.13:pe-Nt()**2.2*pe*.13,se=re?Nt()<.5?Nt()**2.2*ae*.16:ae-Nt()**2.2*ae*.16:Nt()*ae,ye=mt(8,46),D=O.createRadialGradient(Be,se,0,Be,se,ye);D.addColorStop(0,"rgba(236,241,247,.34)"),D.addColorStop(1,"rgba(236,241,247,0)"),O.fillStyle=D,O.fillRect(Be-ye,se-ye,ye*2,ye*2)}for(let ve=0;ve<N.oil;ve++){let re=Nt()*pe,Be=Nt()*ae,se=mt(50,130),ye=O.createRadialGradient(re,Be,0,re,Be,se);ye.addColorStop(0,"rgba(25,24,24,.26)"),ye.addColorStop(1,"rgba(25,24,24,0)"),O.fillStyle=ye,O.fillRect(re-se,Be-se,se*2,se*2)}}),_={value:1},S=new xn({normalMap:m,roughness:.88,normalScale:new Me(.75,.75)});S.onBeforeCompile=N=>{N.uniforms.det={value:x},N.uniforms.dk=_,N.fragmentShader=`uniform sampler2D det;uniform float dk;
`+N.fragmentShader.replace("#include <normal_fragment_maps>",bt.normal_fragment_maps.replace(/vNormalMapUv/g,"(vNormalMapUv*vec2(30.,16.5))")).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 q=texture2D(det,vMapUv*vec2(26.,14.3)).rgb;diffuseColor.rgb*=mix(vec3(1.),.42+q*.98,dk);}`)};let C=yt(a,new Ot(M,v),S,[0,0,0],[-cn/2,0,0],1,!1),b=Te("#9da3a6",.42,{metalness:.85}),R=Kt(128,128,(N,O,pe)=>{N.lineWidth=7;for(let[ae,de]of[["#6f7578",2],["#c9ced0",-1]]){N.strokeStyle=ae,N.lineWidth=ae==="#6f7578"?8:4,N.beginPath();for(let j of[-1,0,1])N.moveTo(j*O,de),N.lineTo((j+1)*O,pe+de),N.moveTo((j+1)*O,de),N.lineTo(j*O,pe+de);N.stroke()}},{rep:[1,1]}),L=(N,O,pe,ae,de,j=4.4)=>{let Q=Math.hypot(ae-O,de-pe),ne=Math.atan2(-(de-pe),ae-O),he=R.clone();he.repeat.set(Q/.19,j/.19),he.needsUpdate=!0;let be=yt(N,new Ot(Q,j),Te("#ffffff",.45,{metalness:.5,map:he,transparent:!0,side:an,depthWrite:!1}),[(O+ae)/2,j/2,(pe+de)/2],[0,ne,0],1,!1);be.renderOrder=1;let we=Math.round(Q/3.1);for(let ve=0;ve<=we;ve++){let re=O+(ae-O)*ve/we,Be=pe+(de-pe)*ve/we;qi(N,[re,0,Be],[re,j+.06,Be],.045,b),yt(N,new zt(.055,12,8),b,[re,j+.08,Be])}qi(N,[O,j,pe],[ae,j,de],.032,b),qi(N,[O,.09,pe],[ae,.09,de],.02,b)},k=Rt(Te("#8a6238",.72),{scale:18,bump:.8,tone:.5,key:"wd"}),P=Te("#1f2422",.5,{metalness:.6}),G=(N,O,pe,ae)=>{let de=new ft;de.position.set(O,0,pe),de.rotation.y=ae,N.add(de);for(let j=0;j<4;j++)yt(de,new st(2.2,.045,.11),k,[0,.58,-.2+j*.135]);for(let j=0;j<3;j++)yt(de,new st(2.2,.11,.04),k,[0,.76+j*.15,-.3-j*.035],[-.2,0,0]);for(let j of[-.9,.9])qi(de,[j,0,.18],[j,.56,.18],.03,P),qi(de,[j,0,-.28],[j,1.14,-.37],.03,P),qi(de,[j,.55,.2],[j,.55,-.28],.03,P)},H=()=>{let N=new ft,O=Kt(1024,1024,(se,ye,D)=>{se.fillStyle="#3c4a1f",se.fillRect(0,0,ye,D);for(let tt=0;tt<26e3;tt++){let Fe=Nt()*ye,it=Nt()*D,_e=mt(8,20),ht=mt(.55,1.25);se.strokeStyle=`rgb(${84*ht|0},${102*ht|0},${40*ht|0})`,se.lineWidth=mt(1,2.2);for(let qe of[0,Fe<24?ye:Fe>ye-24?-ye:0])se.beginPath(),se.moveTo(Fe+qe,it),se.quadraticCurveTo(Fe+qe+mt(-4,4),it-_e*.6,Fe+qe+mt(-8,8),it-_e),se.stroke()}},{rep:[70,70]}),pe=l.grass=Rt(Te("#ffffff",.95,{map:O}),{scale:.25,bump:0,tone:.9,key:"gr"});l.ground=yt(N,new Ot(340,340),pe,[0,-.035,0],[-cn/2,0,0],1,!1);let ae=Te("#b5aa96",.95,{normalMap:m,map:x});for(let[se,ye]of[[-18,2.8]]){let tt=yt(N,new Ot(120,ye),ae,[0,-.02,se],[-cn/2,0,0],1,!1).geometry.attributes.uv;for(let Fe=0;Fe<tt.count;Fe++)tt.setXY(Fe,tt.getX(Fe)*60,tt.getY(Fe)*1.4)}let de=Kt(256,256,(se,ye,D)=>{for(let tt=0;tt<46;tt++){let Fe=mt(.12,.88)*ye,it=mt(.4,.95)*D,_e=mt(.6,1.25);se.fillStyle=`rgb(${96*_e|0},${116*_e|0},${46*_e|0})`;let ht=mt(-45,45);se.beginPath(),se.moveTo(Fe-3.5,D),se.quadraticCurveTo(Fe+ht*.3,D-it*.6,Fe+ht,D-it),se.quadraticCurveTo(Fe+ht*.3+5,D-it*.55,Fe+4,D),se.fill()}}),j=Te("#ffffff",.9,{map:de,alphaTest:.4,side:an,alphaToCoverage:!0});{let se=new Ot(.75,.34);se.translate(0,.15,0);let ye=se.attributes.normal;for(let it=0;it<ye.count;it++)ye.setXYZ(it,0,1,0);let D=5200,tt=c.grass=new An(se,j,D);l.hide.push(tt);let Fe=0;for(;Fe<D;){let it=Nt()<.35,_e=mt(-31,31),ht=it?mt(11.4,15):-11.3-Nt()**1.6*18;!it&&Math.abs(ht+18)<1.45||(Math.abs(_e)>20.8&&Nt()<.5?Ls.position.set(_e,-.03,mt(-11,11)):Ls.position.set(_e,-.03,ht),Ls.rotation.set(0,Nt()*7,0),Ls.scale.setScalar(mt(.5,1.25)),Ls.updateMatrix(),tt.setMatrixAt(Fe++,Ls.matrix))}tt.receiveShadow=!0,N.add(tt)}let Q=UM(),ne=new xn({map:Q,vertexColors:!0,alphaTest:.38,alphaToCoverage:!0,side:an,roughness:.8,envMapIntensity:.85});ne.onBeforeCompile=se=>{se.uniforms.sn={value:Sd},se.fragmentShader=`uniform vec3 sn;
`+se.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.1,1.,.35)*(.35+.5*pow(max(0.,dot(-normalize(vViewPosition),(viewMatrix*vec4(sn,0.)).xyz)),2.));
#include <opaque_fragment>`)};let he=Rr(128,256,(se,ye)=>Math.abs(di(se/128*cn*9+y(se/6,ye/20)*5))*1.2+g(se,ye/3)*.5,2.2,[2,3]);he.wrapS=he.wrapT=rs;let be=Te("#5d5046",.95,{normalMap:he}),we=c.kinds=[wd(11,.82,2300),wd(13.5,.7,2600),wd(9,.95,1900)],ve=[[],[],[]];for(let se=0;se<34;se++){let ye=-58+se*3.6+mt(-1.4,1.4),D=-23-Nt()*22;ve[se%3].push([ye,D,mt(.85,1.25)])}for(let se=0;se<30;se++)ve[se%3].push([-95+se*6.5+mt(-2,2),mt(-60,-46),mt(1.2,1.7)]);ve[0].push([-26,-14,1],[25.5,-15,.95]),ve[2].push([29,-1,1.05]),ve[1].push([-30,-3,1]),we.forEach((se,ye)=>{[[se.bark,be],[se.leaf,ne]].forEach(([D,tt])=>{let Fe=new An(D,tt,ve[ye].length),it=new We;ve[ye].forEach((_e,ht)=>{let qe=new Yt;qe.position.set(_e[0],0,_e[1]),qe.rotation.y=_e[0]*3.1+_e[1],qe.scale.setScalar(_e[2]),qe.updateMatrix(),Fe.setMatrixAt(ht,qe.matrix),tt===ne&&Fe.setColorAt(ht,it.setRGB(.92+.3*(ht*37%10/10),.95+.12*(ht*53%10/10),.75+.3*(ht*17%10/10)))}),Fe.receiveShadow=!0,Fe.frustumCulled=!1,N.add(Fe),tt===ne&&l.hide.push(Fe)})});{let se=we[2],ye=new ft;ye.position.set(-24,0,15),l.hide.push(ye),ye.scale.setScalar(1.15);for(let[D,tt]of[[se.bark,be],[se.leaf,ne]]){let Fe=new _t(D,new Bn({colorWrite:!1,depthWrite:!1,side:2,...tt===ne?{map:Q,alphaTest:.38}:{}}));Fe.castShadow=!0,ye.add(Fe)}N.add(ye)}for(let se=0;se<13;se++){let ye=mt(11,19),D=mt(17,44),tt=["#8a5a45","#a08a72","#77665a","#9a9389","#6f4b3d"][se%5],Fe=Math.round(ye/2.6),it=Math.round(D/3),_e=Kt(Fe*48,it*48,(ht,qe,ct)=>{ht.fillStyle=tt,ht.fillRect(0,0,qe,ct);for(let I=0;I<it;I++)for(let T=0;T<Fe;T++){ht.fillStyle="#c9beac",ht.fillRect(T*48+11,I*48+9,26,32);let Z=mt(40,95);ht.fillStyle=Nt()<.16?"#d8c498":`rgb(${Z*.8|0},${Z*.95|0},${Z*1.1|0})`,ht.fillRect(T*48+14,I*48+11,20,27),ht.fillStyle="rgba(20,20,20,.5)",ht.fillRect(T*48+14,I*48+24,20,2)}});yt(N,new st(ye,D,12),Te("#fff",.85,{map:_e}),[-100+se*17+mt(-3,3),D/2,-82-Nt()*22],[0,mt(-.15,.15),0],1,!1)}L(N,-21.2,-11.4,21.2,-11.4),L(N,-21.2,-11.4,-21.2,8),L(N,21.2,-11.4,21.2,8),G(N,-7.2,-10.6,0),G(N,6.8,-10.6,0),G(N,14.5,-10.6,0),G(N,-14,-15.8,0),G(N,12,-15.8,0);for(let se of[-18.5,-3.5,11.8,27])qi(N,[se,0,-15.9],[se,5.4,-15.9],.065,P),yt(N,new Mt(.13,.17,.7,14),P,[se,.35,-15.9]),yt(N,new zt(.27,24,16),Sn("#f4efe0",.25,{transmission:0}),[se,5.7,-15.9]),yt(N,new Mt(.05,.3,.14,20),P,[se,5.96,-15.9]);{let se=new ft;se.position.set(9.6,0,-10.6),N.add(se),yt(se,new Mt(.32,.28,.95,28,1,!0),Te("#2d4638",.55,{metalness:.4,side:2}),[0,.5,0]),yt(se,new gn(.32,.03,10,30),P,[0,.98,0],[cn/2,0,0])}let re=mn([ee(0,.19,0,.42,.19,.2,"#26343f"),lt([-.25,.33,0],[.25,.33,0],.03,.03,"#12181c",{k:.04})],{step:.03,min:[-.5,-.02,-.3],max:[.5,.44,.3]}),Be=Rt(Te("#fff",.8,{vertexColors:!0}),{scale:50,bump:.5,weave:300,key:"bag"});yt(N,re,Be,[-5.2,0,-10.5],[0,.3,0]),yt(N,re,Be,[4.7,0,-10.4],[0,-.4,0],.9);for(let[se,ye]of[[-5.9,"#2f7fb5"],[5.4,"#c9502a"],[5.6,"#dfe4e6"]])yt(N,new Mt(.045,.045,.26,16),Sn(ye,.2,{clearcoat:.5}),[se,.13,-10.3]),yt(N,new Mt(.022,.026,.06,12),Te("#eee",.5),[se,.29,-10.3]);return{g:N}},V=[],z=Te("#c8441a",.42,{metalness:.35}),F=Kt(256,256,(N,O,pe)=>{N.strokeStyle="#f4f1e8",N.lineWidth=20,N.beginPath();for(let ae of[-1,0,1])N.moveTo(ae*O,0),N.lineTo((ae+1)*O,pe),N.moveTo((ae+1)*O,0),N.lineTo(ae*O,pe);N.stroke(),N.fillStyle="#f4f1e8";for(let[ae,de]of[[0,0],[O,0],[0,pe],[O,pe],[O/2,pe/2]])N.beginPath(),N.arc(ae,de,13,0,7),N.fill()},{rep:[10,3.5]});F.generateMipmaps=!1,F.minFilter=Xn;let X=Kt(1024,604,(N,O,pe)=>{N.fillStyle="#e9e8e3",N.fillRect(0,0,O,pe),N.strokeStyle="#c23a22",N.lineWidth=20,N.strokeRect(12,12,O-24,pe-24),N.lineWidth=15,N.strokeRect(O/2-172,pe-342,344,250),N.globalAlpha=.1;for(let ae=0;ae<60;ae++)N.fillStyle=Nt()<.5?"#5a4a3a":"#fff",N.beginPath(),N.arc(mt(.15,.85)*O,mt(.2,.95)*pe,mt(6,32),0,7),N.fill()});for(let N of[-1,1]){let O=new ft;O.position.x=N*pn,a.add(O);let pe=N*(yl-pn+.07),ae=Te("#3d4346",.5,{metalness:.6}),de=Ht+.57,j=yt(O,new st(2.3,1.36,.07),[ae,ae,ae,ae,Sn("#ffffff",.22,{map:X,clearcoat:.6}),Te("#b9bab6",.5)],[pe,de,0],[0,-N*cn/2,0]);yt(O,new gn(ls,.026,12,48),z,[0,Ht,0],[cn/2,0,0]),yt(O,new st(.3,.035,.22),z,[N*(ls+.1),Ht-.01,0]),qi(O,[N*(ls-.02),Ht,.1],[pe-N*.03,Ht-.12,.2],.018,z),qi(O,[N*(ls-.02),Ht,-.1],[pe-N*.03,Ht-.12,-.2],.018,z);let Q=new Mt(ls*.97,ls*.6,.82,30,8,!0),ne=Q.attributes.position;for(let ve=0;ve<ne.count;ve++){let re=ne.getY(ve),Be=1-.14*di((re+.41)/.82*cn);ne.setX(ve,ne.getX(ve)*Be),ne.setZ(ve,ne.getZ(ve)*Be)}Q.translate(0,-.41,0);let he=yt(O,Q,Te("#ffffff",.9,{map:F,alphaTest:.3,side:an}),[0,Ht,0]);V[N>0?1:0]=he;let be=N*3.15,we=new gs([new U(be,0,0),new U(be,2.6,0),new U(be-N*.12,3.7,0),new U(be-N*.75,4.35,0),new U(pe+N*.1,4.42,0)]);yt(O,new xs(we,50,.105,18),ae),qi(O,[be-N*.75,4.35,0],[pe+N*.06,Ht+.15,.45],.032,ae),qi(O,[be-N*.75,4.35,0],[pe+N*.06,Ht+.15,-.45],.032,ae),yt(O,new Mt(.24,.26,.06,24),ae,[be,.03,0]);for(let ve=0;ve<6;ve++)yt(O,new Mt(.02,.02,.04,6),b,[be+di(ve*cn/3)*.2,.075,Dl(ve*cn/3)*.2])}let $=[];[-13.5,-12.4,-10.8,-3.4,-2.2,-.6,8.6,11.9,13].forEach((N,O)=>{let pe=new sa({skin:["#c98e6b","#6d4630","#e8bd9c","#8d5b3e","#dba583","#5a3a28"][O%6],fur:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][O%7],furLen:0,plain:["#39465a","#7a2f2c","#d8d3c6","#4b5a3c","#22252b","#b08a3a","#56657a"][O%7],short:["#2b2f36","#5f5a4a","#343d4c","#6a6258"][O%4],seed:O*1.7,tall:.93+O*37%10/70}),ae=FM(O),de=new ft;de.position.set(0,0,0),pe.b[2].add(de),yt(de,ae.f,pe.parts[0].material.userData.vc||(pe.parts[0].material.userData.vc=Object.assign(pe.parts[0].material.clone(),{vertexColors:!0,onBeforeCompile:()=>{},customProgramCacheKey:()=>"fh"}))),yt(de,ae.h,Te("#ffffff",.75,{vertexColors:!0}));for(let j of[-1,1])yt(de,new zt(.0185,14,10),Sn("#f1ede6",.15),[j*.043,.157,.103],[0,0,0],1,!1),yt(de,new zt(.0095,12,8),Sn(O%3?"#2a1a10":"#3f5a6a",.1),[j*.043,.157,.1135],[0,0,0],1,!1);pe.root.position.set(N,0,-10.15-O*29%10/16),pe.root.rotation.y=-N*.02+(O*13%7-3)*.08,pe.kind=O%4,a.add(pe.root),$.push(pe)});let Ae={scene:e,mesh:yt,tube:qi,fence:L,bench:G,wood:k,iron:P,steel:b,detN:m,det:x,n1:p,n2:y,n3:g,R:Nt,rr:mt,pick:tg,HX:pn,HL:Wi,HW:Ts,canvasNoise:au},Y={park:{make:H,sun:[-.56,.62,.55],col:"#ffd9a6",int:3.9,env:.8,ex:1,fog:["#c2c8bf",38,190],sky:{lo:[.78,.8,.78],hi:[.16,.34,.66],glow:[1,.82,.58],gnd:[.17,.2,.11],cl:1,st:0},court:{outer:"#77746e",area:"#59666c",key:"#8d4636",line:"#e2dfd4",base:[104,100,94],wear:1,cracks:9,oil:5}},beach:{make:()=>K0(Ae),sun:[-.66,.42,.52],col:"#ffb877",int:4.2,env:.85,ex:1,fog:["#f0b98e",50,230],sky:{lo:[1.02,.6,.36],hi:[.2,.3,.6],glow:[1.3,.62,.3],gnd:[.55,.4,.26],cl:.75,st:0,vs:[.42,.07,-.9]},court:{outer:"#c9b48d",area:"#2b8488",key:"#d9663f",line:"#f4ecd8",base:[196,178,140],wear:.75,cracks:3,oil:1}},roof:{make:()=>j0(Ae),sun:[-.34,.84,.42],col:"#e4ecff",int:4.2,env:.85,ex:1.25,fog:["#1c1a26",60,260],sky:{lo:[.2,.12,.13],hi:[.012,.016,.04],glow:[.3,.16,.12],gnd:[.02,.02,.03],cl:.12,st:1},court:{outer:"#4a4c50",area:"#2c3036",key:"#8e1f2c",line:"#e9e6dd",base:[84,86,90],wear:.7,cracks:4,oil:4}},arena:{make:()=>Q0(Ae),sun:[-.26,.9,.36],col:"#fff3df",int:3.6,env:.75,ex:1,fog:["#0c0e13",45,130],sky:{flat:[.012,.014,.02]},court:{outer:"#16305f",area:"#d6a468",key:"#1a4591",line:"#fbf8f0",base:[214,164,104],wear:0,cracks:0,oil:0,wood:1,logo:"MASCOTBALL"},rough:.3},snow:{make:()=>eg(Ae,h.park||(h.park=H()),l),sun:[-.5,.6,.6],col:"#eaf1ff",int:2.1,env:1.15,ex:.92,fog:["#ccd5de",26,120],sky:{lo:[.84,.87,.9],hi:[.56,.63,.72],glow:[.9,.92,.95],gnd:[.8,.84,.9],cl:1.5,st:0},court:{outer:"#8b8f93",area:"#5d6f80",key:"#7c4038",line:"#f0f2f2",base:[116,118,120],wear:.9,cracks:7,oil:2,snow:1}}};function xe(N){let O=Y[N]||Y.park;if(Y[N]||(N="park"),f===N)return;let pe=s.uniforms,ae=O.sky;Sd.set(...O.sun).normalize(),pe.fla.value.set(...ae.flat||[-1,0,0]),ae.flat||(pe.lo.value.set(...ae.lo),pe.hi.value.set(...ae.hi),pe.glow.value.set(...ae.glow),pe.gnd.value.set(...ae.gnd),pe.cl.value=ae.cl,pe.st.value=ae.st,pe.vs.value.set(...ae.vs||O.sun).normalize()),o.position.copy(Sd).multiplyScalar(40),o.color.set(O.col),o.intensity=O.int,e.fog=new Ia(...O.fog),h[N]||(h[N]=O.make());for(let de in h){let j=h[de].g;j.parent!==e&&e.add(j),j.visible=de===N||N==="snow"&&de==="park"}if(l.hide.forEach(de=>de.visible=N!=="snow"),l.ground&&(l.ground.material=N==="snow"?h.snow.ground:l.grass),!u[N]){let de=new Oi;h[N].env?h[N].env(de):de.add(r.clone()),u[N]=new wr(n).fromScene(de,0,.1,400).texture}e.environment=u[N],e.environmentIntensity=O.env,h[N].court=h[N].court||E(O.court),S.map=h[N].court,S.roughness=O.rough||.88,S.normalScale.setScalar(O.court.wood?.06:.75),_.value=O.court.wood?0:1,S.needsUpdate=!0,f=N,Pe.ex=O.ex,Re(d)}let Re=N=>{d=N,c.grass&&(c.grass.count=[1200,2800,5200][N],c.kinds.forEach(pe=>pe.leaf.setDrawRange(0,Math.round(pe.leaf.index.count/6*[.58,.8,1][N])*6)));for(let pe in h)h[pe].detail?.(N);$.forEach((pe,ae)=>pe.root.visible=N>0||ae%2===0);let O=[1024,2048,4096][N];o.shadow.mapSize.x!==O&&(o.shadow.mapSize.set(O,O),o.shadow.map?.dispose(),o.shadow.map=null)},Pe={nets:V,fans:$,sun:o,sky:r,detail:Re,setPlace:xe,ex:1,get place(){return f},tick(N,O,pe,ae){h[f]?.tick?.(N,O,pe),V.forEach(de=>{de.k=Math.max(0,(de.k||0)-O*1.9);let j=de.k;de.scale.set(1-j*.2*di(j*11),1+j*.4*Math.abs(Dl(j*9)),1-j*.2*di(j*11)),de.rotation.z=j*.1*di(j*17)}),$.forEach((de,j)=>{if(!de.root.visible)return;let Q=pe>.25+j*7%5*.1;de.pose({cheer:Q&&j%3!==2,hold:!Q&&de.kind===1,look:0,sw:0},O,N+j*2.1),de.b[2].rotation.y=zh.clamp(Math.atan2(ae-de.root.position.x,6),-.9,.9)*.8,Q&&j%3===0?de.root.position.y=Math.abs(di(N*7+j))*.12:de.root.position.y=0})}};return xe(i),Pe}function ig(n){let e=na(256,21),t=1024,i=512,s=(l,h)=>{let u=l/t*cn*2,f=h/i*cn,d=Dl(u)*di(f),p=Dl(f),y=di(u)*di(f);return Math.min(Math.abs(d),Math.abs(p),Math.abs(Math.abs(d)-.66)*1.3)},r=(l,h)=>{let u=Math.max(.15,di(h/i*cn)),f=l*u/5.2,d=h/5.2,p=Math.floor(d)%2*.5,y=(f+p)%1-.5,g=d%1-.5;return Math.max(0,1-(y*y+g*g)*5)},o=au(t,i,(l,h)=>{if(s(l,h)<.018)return[24,18,16];let f=.8+e(l/18,h/18)*.22+r(l,h)*.12;return[178*f,84*f,38*f]}),a=Rr(t,i,(l,h)=>{let u=s(l,h);return u<.026?-.9*(1-u/.026):r(l,h)*.42},1.4),c=new _t(new zt(n,40,28),new xn({map:o,normalMap:a,roughness:.62}));return c.castShadow=!0,c}var ou,Ed={};function sg(n){if(Ed[n]){let d=Ed[n];return d.open(0),d.rotation.set(0,0,0),d.position.set(0,0,0),d.scale.set(1,1,1),d}let e=Ed[n]=new ft,t=na(64,31);ou=ou||au(512,512,(d,p)=>{let y=di(p*.16+t(d/60,p/14)*7)*.5+.5,g=t(d/2.5,p*1.3),m=.66+y*.18+g*.2;return[196*m,152*m,102*m]});let i=1.75,s=3.55,r=1.4,o=n==="street",a=o?Te("#ffffff",.82,{map:ou}):Rt(Te(n==="arena"?"#1b1d20":"#4a0f1a",.55),{scale:110,bump:.8,tone:.15,key:"pl"}),c=o?Te("#d3b48a",.85,{map:ou}):n==="arena"?Te("#c3c7ca",.3,{metalness:.9}):Sn("#c8962e",.25,{metalness:1}),l=Te(o?"#6b4c2f":"#232323",.95),h=Te("#8c9194",.4,{metalness:.9}),u=(d,p,y,g,m=[0,0,0])=>{let x=new ft;if(x.position.set(...g),x.rotation.set(...m),d.add(x),o){let M=Math.round(y/.29);for(let v=0;v<M;v++)yt(x,new st(p-.012,y/M-.016,.05),a,[0,-y/2+(v+.5)*y/M,0],[0,0,0],[1,1,1+v*7%3*.12]);for(let v of[-1,1])yt(x,new st(.15,y,.045),c,[v*(p/2-.085),0,.045]);yt(x,new st(.14,Math.hypot(p-.3,y-.5),.04),c,[0,0,.043],[0,0,Math.atan2(p-.3,y-.5)]);for(let v of[-1,1])for(let w=0;w<5;w++)yt(x,new zt(.013,8,6),h,[v*(p/2-.085),-y/2+.2+w*(y-.4)/4,.07],[0,0,0],1,!1)}else{yt(x,new st(p,y,.05),a);for(let M of[-1,1]){yt(x,new st(.05,y,.07),c,[M*(p/2-.02),0,0]),yt(x,new st(p,.05,.07),c,[0,M*(y/2-.02),0]);for(let v of[-1,1])yt(x,new zt(.06,18,12),c,[M*(p/2-.02),v*(y/2-.02),.015])}yt(x,new st(Math.min(.24,p*.3),.17,.03),c,[0,-.15,.035]),yt(x,new gn(.045,.01,8,20),h,[0,-.15,.06])}return x};u(e,i,s,[0,s/2,-r/2],[0,cn,0]),u(e,r,s,[-i/2,s/2,0],[0,-cn/2,0]),u(e,r,s,[i/2,s/2,0],[0,cn/2,0]),yt(e,new st(i+.08,.1,r+.08),o?a:c,[0,s+.03,0]),yt(e,new st(i+.08,.12,r+.08),o?a:c,[0,.06,0]),yt(e,new st(i-.1,s-.1,.02),l,[0,s/2,-r/2+.06]),e.doors=[-1,1].map(d=>{let p=new ft;return p.position.set(d*i/2,s/2,r/2),e.add(p),u(p,i/2,s-.06,[-d*i/4,0,0]),p});let f=Kt(512,256,(d,p,y)=>{d.clearRect(0,0,p,y),d.fillStyle=o?"rgba(30,24,20,.85)":"rgba(240,238,230,.92)",d.textAlign="center",d.font='800 92px "Barlow Condensed","Arial Narrow",Arial',d.fillText("MASCOT",p/2,100),d.font='700 46px "Barlow Condensed","Arial Narrow",Arial',d.fillText("THIS WAY UP",p/2,160),d.fillRect(p/2-90,186,60,8),d.fillRect(p/2+30,186,60,8)});return yt(e.doors[0],new Ot(.62,.31),Te("#fff",.9,{map:f,transparent:!0,depthWrite:!1}),[i/4,.62,o?.075:.03],[0,0,0],1,!1),e.open=d=>{e.doors[0].rotation.y=-d*2.05,e.doors[1].rotation.y=d*2.05},e}var kM=`precision highp float;varying vec2 uv0;uniform sampler2D tc;uniform highp sampler2D td;uniform vec2 px;uniform float nr,fr,foc,amt,ex,asp,tf,tm;
float lz(vec2 u){float z=texture2D(td,u).r*2.-1.;return 2.*nr*fr/(fr+nr-z*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float coc(float z){return clamp((z-foc-3.2)/(z*.55),0.,1.)*amt;}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){float z=lz(uv0),c=coc(z),r0=ign(gl_FragCoord.xy)*6.2832;vec3 col=min(texture2D(tc,uv0).rgb,vec3(12.));float W=1.;
 if(c>.4)for(int i=0;i<26;i++){float f=sqrt((float(i)+.5)/26.),a=float(i)*2.39996+r0*.15;vec2 o=vec2(cos(a),sin(a))*f*c;vec2 u=uv0+o*px;float zz=lz(u),w=step(f*c*.8,coc(zz)+.01)*step(z*.75,zz+.6);vec3 s=min(texture2D(tc,u).rgb,vec3(9.));w*=1.+dot(s,vec3(.33))*.25;col+=s*w;W+=w;}
 col/=W;
 if(c<2.&&z<60.){float o=0.,rad=.42/(z*tf);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=float(i)*2.39996+r0;vec2 u=uv0+vec2(cos(a)/asp,sin(a))*f*rad;float d=z-lz(u);o+=smoothstep(.015,.12,d)*(1.-smoothstep(.45,1.1,d));}col*=1.-o/12.*.72;}
 col*=ex;col=aces(col);col=pow(col,vec3(.4545));col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.06);vec2 q=uv0-.5;col*=1.-dot(q,q)*.42;col+=(ign(gl_FragCoord.xy+tm)-.5)*.022;gl_FragColor=vec4(col,1.);}`,lu=class{constructor(e,t,i=1,s=!0){this.scale=i,this.auto=s,this.fps=0,this.gl=new Ko({canvas:e,antialias:!0,powerPreference:"high-performance"});let r=this.gl;r.shadowMap.enabled=!0,r.shadowMap.type=Jr,r.toneMapping=Qr,r.toneMappingExposure=1.05,this.q=t,this.u={tc:{value:null},td:{value:null},px:{value:new Me},nr:{value:.5},fr:{value:400},foc:{value:10},amt:{value:8},ex:{value:1.65},asp:{value:1},tf:{value:1},tm:{value:0}},this.qs=new Oi,this.qs.add(new _t(new Ot(2,2),new zn({uniforms:this.u,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:kM,depthTest:!1,depthWrite:!1,toneMapped:!1}))),this.qc=new Yr(-1,1,1,-1,0,1),this.slow=0,this.n=0}ratio(e=this.scale){let t=Math.min(devicePixelRatio||1,2)*e,i=this.gl.getContext(),s=Math.min(8192,i.getParameter(i.MAX_RENDERBUFFER_SIZE));return Math.min(t,Math.sqrt(332e5/(this.w*this.h)),s/this.w,s/this.h)}pixels(e){let t=this.ratio(e);return[Math.round(this.w*t),Math.round(this.h*t),t<Math.min(devicePixelRatio||1,2)*e-.001]}size(e,t){this.w=e,this.h=t;let i=this.ratio();this.gl.setPixelRatio(i),this.gl.setSize(e,t,!1);let s=e*i|0,r=t*i|0,o=s*r;this.rt?.depthTexture?.dispose(),this.rt?.dispose(),this.rt=null,this.q>0&&(this.rt=new li(s,r,{type:Ai,samples:o>9e6?0:o>5e6||this.q===1?2:4,depthTexture:new as(s,r,Ei)}),this.u.tc.value=this.rt.texture,this.u.td.value=this.rt.depthTexture,this.u.px.value.set(1/s,1/r),this.blur=r/900)}render(e,t,i,s=8){if(!this.skip)if(this.rt){let r=this.u;r.foc.value=i,r.amt.value=s*this.blur,r.nr.value=t.near,r.fr.value=t.far,r.asp.value=this.w/this.h,r.tf.value=Math.tan(t.fov*Math.PI/360)*2,r.tm.value=(r.tm.value+5.3)%61,this.gl.setRenderTarget(this.rt),this.gl.render(e,t),this.gl.setRenderTarget(null),this.gl.render(this.qs,this.qc)}else this.gl.render(e,t)}pace(e){if(e>.2||(this.n++,this.slow+=e,this.n<50))return!1;let t=this.slow/this.n;return this.n=this.slow=0,this.fps=1/t,this.auto&&t>.03&&(this.q>0||this.scale>.7)?(this.q>0?this.q--:this.scale=Math.max(.5,this.scale-.2),this.q===0&&(this.scale=Math.min(this.scale,.8)),this.size(this.w,this.h),!0):!1}};var Nl=420,Dt=Math.random,cu=class{constructor(e,t){let i=this.g=new Wt;this.p=new Float32Array(Nl*3),this.a=new Float32Array(Nl*4),this.s=new Float32Array(Nl*2),i.setAttribute("position",new Zt(this.p,3)),i.setAttribute("tint",new Zt(this.a,4)),i.setAttribute("sz",new Zt(this.s,2)),this.m=new zn({transparent:!0,depthWrite:!1,blending:t?ol:Mr,uniforms:{h:{value:800}},vertexShader:"attribute vec4 tint;attribute vec2 sz;uniform float h;varying vec4 c;varying float r;void main(){c=tint;r=sz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz.x*h*projectionMatrix[1][1]*.5/-m.z,900.);}",fragmentShader:`varying vec4 c;varying float r;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 q=gl_PointCoord*2.-1.;float a=cos(r),b=sin(r);vec2 u=mat2(a,b,-b,a)*q;float k=n(u*2.+r*9.)*.55+n(u*4.6+r*3.)*.3+n(u*10.)*.15;float d=length(q);float o=smoothstep(1.,.1,d+(k-.5)*.9)*c.a;if(o<.004)discard;vec3 col=c.rgb*(${t?"1.":".62+.55*k-.28*q.y"});gl_FragColor=vec4(col,o);${t?"":`
#include <tonemapping_fragment>
#include <colorspace_fragment>`}}`});let s=this.o=new Wr(i,this.m);s.frustumCulled=!1,s.renderOrder=4,e.add(s),this.l=Array.from({length:Nl},()=>({t:0,d:1})),this.i=0}emit(e,t,i,s){let r=this.l[this.i];this.i=(this.i+1)%Nl;let o=s.v||0,a=Dt()*6.28,c=Dt()*2-1,l=Math.sqrt(1-c*c);Object.assign(r,{x:e,y:t,z:i,vx:Math.cos(a)*l*o*Dt()+(s.vx||0),vy:c*o*Dt()+(s.vy||0),vz:Math.sin(a)*l*o*Dt()+(s.vz||0),t:s.life*(.7+Dt()*.6),g:s.g||0,drag:s.drag??1.5,s0:s.s0*(.7+Dt()*.6),s1:s.s1*(.7+Dt()*.6),c:s.c,al:s.al??.5,r:Dt()*6,rv:(Dt()-.5)*1.2}),r.d=r.t}tick(e,t){this.m.uniforms.h.value=t,this.l.forEach((i,s)=>{let r=0;if(i.t>0){i.t-=e;let o=Math.exp(-i.drag*e);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*e,i.x+=i.vx*e,i.y=Math.max(.03,i.y+i.vy*e),i.z+=i.vz*e,i.r+=i.rv*e;let a=1-Math.max(0,i.t)/i.d;r=i.al*Math.min(1,a*9)*(1-a)**1.2,this.p[s*3]=i.x,this.p[s*3+1]=i.y,this.p[s*3+2]=i.z,this.s[s*2]=(i.s0+(i.s1-i.s0)*Math.sqrt(a))*2,this.s[s*2+1]=i.r;let c=i.c;this.a[s*4]=c[0],this.a[s*4+1]=c[1],this.a[s*4+2]=c[2]}else this.s[s*2]=0;this.a[s*4+3]=r});for(let i in this.g.attributes)this.g.attributes[i].needsUpdate=!0}},Ad=110,oa=new Yt,Rd=class{constructor(e){let t=new Ot(.15,.1,4,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r)/.075;i.setY(r,i.getY(r)*(1-o*o*.92)),i.setZ(r,Math.abs(i.getY(r))*.5+o*o*.02)}t.computeVertexNormals(),this.m=new An(t,new xn({roughness:.75,side:an}),Ad),this.m.frustumCulled=!1,this.m.castShadow=!0,e.add(this.m);let s=new We;this.l=Array.from({length:Ad},(r,o)=>(this.m.setColorAt(o,s.set(["#b5501c","#c98a24","#8f2f16","#a8741f","#6d4a1a"][o%5])),{t:0})),this.i=0}emit(e,t,i,s,r=0){let o=this.l[this.i];this.i=(this.i+1)%Ad;let a=Dt()*6.28;Object.assign(o,{x:e+Math.cos(a)*.5,y:t+Dt()*2,z:i+Math.sin(a)*.5,vx:s*.35-Math.sin(a)*2.4,vy:1+Dt()*1.6,vz:r*.35+Math.cos(a)*2.4,t:1.3+Dt()*.8,a,w:4+Dt()*8})}tick(e){this.l.forEach((t,i)=>{t.t>0?(t.t-=e,t.vx*=1-1.6*e,t.vz*=1-1.6*e,t.vy-=3.2*e,t.vy=Math.max(t.vy,-1.5),t.x+=t.vx*e,t.y=Math.max(.02,t.y+t.vy*e),t.z+=t.vz*e,t.y>.03&&(t.a+=t.w*e),oa.position.set(t.x,t.y,t.z),oa.rotation.set(t.y>.03?t.a:-1.57,t.a*.7,t.a*.4),oa.scale.setScalar(Math.min(1,t.t*3))):oa.scale.setScalar(0),oa.updateMatrix(),this.m.setMatrixAt(i,oa.matrix)}),this.m.instanceMatrix.needsUpdate=!0}},hu=class{constructor(e){this.n=new cu(e,!1),this.f=new cu(e,!0),this.lv=new Rd(e)}tick(e,t){this.n.tick(e,t),this.f.tick(e,t),this.lv.tick(e)}leaves(e,t,i,s,r,o){for(let a=0;a<s;a++)Dt()<.6&&this.lv.emit(e,t,i,r,o)}dust(e,t,i,s=10,r=1.6){for(let o=0;o<s;o++)this.n.emit(e+(Dt()-.5)*.4,t+.08,i+(Dt()-.5)*.4,{c:[.62,.57,.5],al:.3,v:r,vy:.35,life:.9,s0:.12,s1:.55})}ring(e,t,i=[.62,.57,.5]){for(let s=0;s<46;s++){let r=s/46*6.28;this.n.emit(e+Math.cos(r)*.6,.12,t+Math.sin(r)*.5,{c:i,al:.42,vx:Math.cos(r)*8.5,vz:Math.sin(r)*4.5,vy:.9,life:1,drag:2.6,s0:.25,s1:1.1})}}puff(e,t,i,s=[.8,.79,.84],r=20){for(let o=0;o<r;o++)this.n.emit(e+(Dt()-.5)*.5,t+Dt()*2.3,i+(Dt()-.5)*.4,{c:s,al:.62,v:1.6,vy:.4,life:1,s0:.35,s1:1.1})}ink(e,t){this.n.emit(e+(Dt()-.5)*3.4,.2+Dt()*1.2,t+(Dt()-.5)*2.6,{c:[.045,.04,.06],al:.8,v:.5,vy:.45,life:1.5,s0:.5,s1:1.5,drag:.6})}fire(e,t,i){for(let s=0;s<2;s++)this.f.emit(e+(Dt()-.5)*.14,t+(Dt()-.5)*.14,i+(Dt()-.5)*.14,{c:Dt()<.5?[3.6,1.1,.16]:[3,.45,.05],al:.55,v:.5,vy:1.5,life:.4,s0:.22,s1:.04});Dt()<.3&&this.n.emit(e,t+.2,i,{c:[.1,.09,.09],al:.22,v:.3,vy:1.2,life:.8,s0:.15,s1:.5})}spark(e,t,i,s,r=12,o=4){for(let a=0;a<r;a++)this.f.emit(e,t,i,{c:s,al:.8,v:o,vy:1,g:5,life:.5,s0:.05,s1:.015,drag:.8})}frost(e,t,i,s=26){for(let r=0;r<s;r++)this.n.emit(e+(Dt()-.5)*.8,t+Dt()*2.6,i+(Dt()-.5)*.6,{c:[.82,.92,1],al:.5,v:1.4,life:1.1,s0:.2,s1:.8,g:.3})}swirl(e,t,i,s){for(let r=0;r<3;r++){let o=Dt()*6.28,a=1+Dt()*1.7;this.f.emit(e+Math.cos(o)*a,t+Math.sin(o)*a*.32+(Dt()-.5)*.2,i+Math.sin(o)*a*.8,{c:Dt()<.5?[1.9,.85,.3]:[.7,.8,1.9],al:.55,vx:-Math.sin(o)*4-Math.cos(o)*2.4,vz:Math.cos(o)*3.4-Math.sin(o)*2,vy:Math.cos(o)*1.3,life:.5,s0:.15,s1:.04,drag:.2})}}};var le=n=>document.getElementById(n),Ut=Math.random,vi=Math.PI,un=Math.sin,wn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ft=(n,e,t)=>n+(e-n)*t,Bl=n=>n[Ut()*n.length|0],ha=matchMedia("(prefers-reduced-motion:reduce)").matches,Ul=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),_u=matchMedia("(pointer:coarse)").matches,Fl={q:_u?1:2,scale:_u?.7:1,auto:!0,vol:1,shake:!0,fps:!1,cam:0,dcam:!0,place:"park"},et={...Fl},Gn,uu,rr,ua=!1,wu=()=>{try{Gn||(Gn=new(window.AudioContext||window.webkitAudioContext),rr=Gn.createGain(),rr.connect(Gn.destination),rr.gain.value=et.vol),Gn.state==="suspended"&&Gn.resume()}catch{}};addEventListener("pointerdown",wu);addEventListener("keydown",wu);function Yi(n,e,t,i,s=n,r=0){if(!Gn||ua)return;let o=Gn.currentTime+r,a=Gn.createOscillator(),c=Gn.createGain();a.type=t,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+e),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c).connect(rr),a.start(o),a.stop(o+e)}function Jn(n,e,t,i=1,s=0){if(!Gn||ua)return;if(!uu){uu=Gn.createBuffer(1,Gn.sampleRate*2,Gn.sampleRate);let l=uu.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Ut()*2-1}let r=Gn.currentTime,o=Gn.createBufferSource(),a=Gn.createBiquadFilter(),c=Gn.createGain();o.buffer=uu,a.type="bandpass",a.frequency.value=e,a.Q.value=i,c.gain.setValueAtTime(s?1e-4:t,r),s&&c.gain.exponentialRampToValueAtTime(t,r+s),c.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a).connect(c).connect(rr),o.start(r,Ut()),o.stop(r+n)}var St={bounce:n=>{let e=wn(n*.03,.03,.22);Yi(118,.11,"sine",e*1.5,62),Jn(.05,900,e*.5)},rim:()=>{Yi(412,.34,"triangle",.07,402),Yi(1130,.2,"sine",.03,1110),Jn(.06,2400,.08)},swish:()=>Jn(.34,3600,.2,.8),cheer:()=>{Jn(1.9,1100,.16,.6,.18),Jn(1.6,2300,.06,.8,.25)},shoe:()=>Jn(.09,2900,.035,5),thud:()=>{Yi(74,.22,"sine",.28,42),Jn(.12,320,.2)},steal:()=>Jn(.09,1400,.16),block:()=>{Yi(95,.14,"sine",.25,55),Jn(.07,1500,.2)},power:()=>{Jn(.5,700,.14,1,.06),Yi(90,.4,"sine",.14,210)},buzz:()=>Yi(212,1,"sawtooth",.07,210),whistle:()=>{Yi(2350,.28,"sine",.05,2300),Jn(.28,2350,.05,12)},tick:()=>Jn(.025,2600,.12,4),click:()=>Jn(.03,1800,.07,3),crate:()=>{Yi(88,.2,"sine",.3,50),Jn(.22,620,.25)},win:n=>{Jn(2.4,1200,.12+n*.03,.6,.2)}},Nd={street:{n:"Wood",price:100,o:[62,28,8.8,1,.2]},arena:{n:"Road case",price:250,o:[22,46,24,7,1]},royal:{n:"Gold case",price:600,o:[0,0,61,34,5]}},q={coins:100,free:3,own:{},team:[],size:1,foe:"rookie",len:2,muted:!1,w:0,l:0,crate:"street",name:"",osize:1,opt:null,an:["base","one","two","pump"],load:null,fp:2,pack:"basic"},Ud=n=>{n&&n.own&&(q={...q,...n},q.own=Object.fromEntries(Object.entries(q.own).filter(([t])=>Dn[t])),q.team=q.team.filter(t=>q.own[t])),q.an=["base","one","two","pump",...q.an||[]].filter((t,i,s)=>(Nn[t]||Hn[t]||Ci[t])&&s.indexOf(t)===i);let e=_l(q.load);q.load={js:q.an.includes(e.js)?e.js:"base",open:q.an.includes(e.open)?e.open:"one",traf:q.an.includes(e.traf)?e.traf:"two",cel:q.an.includes(e.cel)?e.cel:"pump"}};Ud({});var Qi=()=>{try{localStorage.setItem("mascotball-v2",JSON.stringify(q))}catch{}},Xt,ca,yn,ji,At,sn,ir,Ds,Mn=1,ii=1,gt="boot",Zi="regal",Ke=null,Gd=[],Ki=!1,Us=0,sr=0,go=0,du=0,pu=0,mu=0,nr=0,_g=18,_n=null,Xe=null,pi=null,Ns=[],Je=null;var _i=pn-5.2,rg=new U,OM=new U(0,1,0),yu={},en=new U,og=new U(_i,1.6,0),aa=[0,0],or=[{},{}],BM="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",yg=()=>[6,11,17][Xt.q];function Mu(n){for(;n.children.length;)n.remove(n.children[0])}var Gl=(n,e="")=>`<img data-f="${n}" ${yu[n]?`src="${yu[n]}"`:""} alt="" ${e}>`;function Cd(n,e){yu[n]=e,document.querySelectorAll(`img[data-f="${n}"]`).forEach(t=>t.src=e)}async function zM(){let n=document.createElement("canvas"),e=new Ko({canvas:n,antialias:!0,preserveDrawingBuffer:!0});e.setSize(224,224,!1),e.toneMapping=Qr,e.toneMappingExposure=.95;let t=new Oi,i=new wr(e);t.environment=i.fromScene(new Xh,.04).texture,t.environmentIntensity=.6,t.background=new We("#8b9886");let s=new Zr("#ffe0b4",3);s.position.set(-4,5,6),t.add(s);let r=new Wn(17,1,.1,30);r.position.set(.9,2.75,5.6),r.lookAt(0,2.46,0);let o=[...q.team,...Object.keys(q.own),...bs.map(l=>l.id)].filter((l,h,u)=>u.indexOf(l)===h);for(;o.length;){await new Promise(p=>setTimeout(p,Ke?500:30));let l=Ke&&o.find(p=>Ke.pl.some(y=>y.m.id===p));if(Ke&&!l)continue;let h=l||o[0];o.splice(o.indexOf(h),1);let u=Ll(h,{shells:14}),f=(Dn[h].up||0)*.92;r.position.y=2.75+f,r.lookAt(0,2.46+f,0),u.root.rotation.y=.12;for(let p=0;p<40;p++)u.pose({},.05,p*.05);t.add(u.root);let d=Li.uDen.value;Li.uDen.value=88,e.render(t,r),Li.uDen.value=d,Cd(h,n.toDataURL("image/jpeg",.88)),t.remove(u.root)}let a=Ll(q.team[0]||"slick",{shells:8}),c=sn.clone();t.add(a.root,c),r.fov=24,r.position.set(0,2.1,8.4),r.lookAt(0,1.68,0),r.updateProjectionMatrix();for(let l of[...so,...Zs]){for(await new Promise(d=>setTimeout(d,Ke?600:25));Ke&&!Ki;)await new Promise(d=>setTimeout(d,500));let h=!!Nn[l.id],u=h?Zh(l.id,l.turn?.6:.78):Yh(l.id,GM[l.id]||.6);a.root.rotation.y=1.05+u.spin,a.v={lean:0,hip:1.265,fall:0,yaw:0,roll:0,crouch:0};for(let d=0;d<50;d++)a.pose({air:1,ball:u.ball,hand:u.hand,[h?"shot":"dunk"]:u},.05,1);a.root.updateMatrixWorld(!0),Vd(a,u.ball,c.position);let f=Li.uDen.value;Li.uDen.value=60,e.render(t,r),Li.uDen.value=f,Cd("a:"+l.id,n.toDataURL("image/jpeg",.88))}c.visible=!1;for(let l of ro){for(await new Promise(f=>setTimeout(f,Ke?600:25));Ke&&!Ki;)await new Promise(f=>setTimeout(f,500));let h=$h(l.id,HM[l.id]||.8);a.root.rotation.y=.35+h.yaw,a.root.position.y=h.hop*.45,a.v={lean:0,hip:1.265,fall:0,yaw:0,roll:0,crouch:0};for(let f=0;f<50;f++)a.pose({cel:h,fwd:h.fwd,air:h.hop>.3},.05,1);let u=Li.uDen.value;Li.uDen.value=60,e.render(t,r),Li.uDen.value=u,Cd("a:"+l.id,n.toDataURL("image/jpeg",.88))}e.dispose(),e.forceContextLoss()}var HM={pump:.68,arms:.7,shimmy:.1,salute:.7,cold:.14,nap:.9,bow:.95,archer:.85,crown:.6,robot:.3,bflip:.6},GM={one:.72,toma:.66,two:.74,reverse:.9,clutch:.55,hammer:.62,statue:.6,wind:.56,t360:.5,cradle:.55,behind:.5,east:.5,scorp:.78,wind360:.6,east360:.5,honey:.8,flip:.42};function Vd(n,e,t){let i=n.in.scale;return n.in.localToWorld(t.set(e[2]/i.x,e[1]/i.y,e[0]/i.z))}var VM=["#2f6ae0","#d8323e"],WM=new vn({color:"#bfe3f2",transparent:!0,opacity:.46,roughness:.08,envMapIntensity:1.8,clearcoat:1}),gu,Mg;function XM(n){let e=new ft;e.position.set(0,.25,0),n.b[1].add(e);let t=Te("#e9dfbd",.5),i=new zi(.018,.52,8);for(let s=0;s<46;s++){let r=1-2*(s+.5)/46,o=s*2.4,a=Math.sqrt(1-r*r),c=new U(Math.cos(o)*a,r,un(o)*a),l=new _t(i,t);l.position.set(c.x*.5,c.y*.62,c.z*.42),l.quaternion.setFromUnitVectors(new U(0,1,0),c),l.castShadow=!0,e.add(l)}return e}function Wd(n,e){Mu(ir),Mu(Ds),Ns=[],pi=null,Ds.add(sn),sn.visible=!0,Gd=n.pl.map(t=>{let i=Ll(t.m.id,{team:t.team,shells:Math.round(yg()*(n.pl.length>3?.65:.85))});Ds.add(i.root);let s=new _t(new ja(.5,.56,40),new Bn({color:VM[t.team],transparent:!0,opacity:.85,depthWrite:!1}));return s.rotation.x=-vi/2,Ds.add(s),{r:i,ring:s,a:Math.atan2(t.dx,t.dz),fol:0,ch:0}}),le("names").innerHTML=e?n.pl.map((t,i)=>`<span class="nm" id="n${i}">${Ul(t.name||t.m.name)}</span>`).join(""):"",n.vent={},n.bl=1,pu=mu=0,nr=0,Us=0}function qM(n){let e=le("call");e.textContent=n,e.classList.remove("on1"),e.offsetWidth,e.classList.add("on1")}function $M(n){for(let[e,t,i,s]of n.ev)if(e==="call")qM(t);else if(e==="bounce")St.bounce(t);else if(e==="shot")Jn(.06,1900,.06);else if(e==="jump")St.shoe();else if(e==="score"){let r=Ii(t);ji.nets[t?0:1].k=1,Us=1,St.swish(),St.cheer(),(i==="dunk"||i==="mega"||i==="poster")&&(St.rim(),St.thud(),sr=i==="dunk"?.35:.6),i==="fire"&&At.spark(r,Ht,0,[4,1.4,.2],40,7)}else if(e==="fb"){if(YM(n,t,i,s),s){n.gr=1;let r=n.pl[t];At.spark(r.x,r.y+3,r.z,[.4,3.2,.9],18,4),Yi(880,.16,"sine",.05,1320)}}else if(e==="green"){let r=n.pl[t];At.ring(r.x,r.z,[.35,.95,.5]),At.spark(Ii(r.team),Ht-.3,0,[.4,3.4,1],46,6),Yi(660,.3,"triangle",.06,660),Yi(990,.45,"triangle",.06,990,.09)}else e==="move"?St.shoe():e==="power"?(St.power(),At.dust(t,0,i,12,2)):e==="quake"?(St.thud(),sr=.6,At.ring(t,i),At.dust(t,0,i,24,4)):e==="ring"?(St.power(),sr=.3,At.ring(t,i)):e==="leap"?(St.power(),At.dust(t,i,s,16,3)):e==="snatch"?(St.thud(),sr=.35,Us=.8,At.spark(t,i,s,[3,2.2,.9],26,6)):e==="puff"?At.puff(t,i,s):e==="frost"?At.frost(t,i,s):e==="hit"?(St.thud(),sr=.2,At.dust(t,i+.8,s,10,2)):St[e]&&St[e]();n.ev=[]}function bg(n,e){return Je?e===Je.you:n.ctl[n.pl[e].team]===n.pl[e].i}function YM(n,e,t,i){if(!bg(n,e))return;let s=n.pl[e],r=le("fb");en.set(s.x,s.y+3.6,s.z).project(yn),r.textContent=t,r.className="",r.offsetWidth,r.className=i?"on2 good":"on2",r.style.left=wn((en.x+1)/2*Mn,70,Mn-70)+"px",r.style.top=(1-en.y)/2*ii+"px"}function ZM(n,e){if(e.dunk){let i=Yh(e.dunk.id,wn(e.dunk.t/e.dunk.d,0,1));return{ball:i.ball,dunk:i,spin:i.spin,hand:i.hand}}if(e.ch){let i=ho(e)/eu[Kh(e)].c,s=Zh(e.load.js,i);return{ball:s.ball,shot:s,spin:s.spin,hand:1,su:i}}let t={ball:rd(e),spin:0,hand:(e.handS??-1)<0?1:0};if(e.mv){let i=wn(e.mv.t/e.mv.d,0,1);t.mv={k:e.mv.k,u:i,s:e.handS??-1},e.mv.k==="spin"&&(t.spin=-(e.handS??-1)*vi*2*i*i*(3-2*i))}return t}function JM(n,e,t){let i=n.b,s=i.own;if(n.pl.forEach((h,u)=>{let f=Gd[u],d=f.r,p=s===h,y=h.fx.ice>0,g=p?ZM(n,h):null;h.dunk&&(f.dk=h.dunk.id);let m=Math.atan2(h.dx,h.dz),x=m-f.a;x=Math.atan2(un(x),Math.cos(x)),f.a+=x*(h.dunk?1:1-Math.exp(-16*e));let M=f.dk&&Hn[f.dk],v=h.hold>.02&&M?M.both?2:1:0;d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=f.a+(g?g.spin:v?(M.spin||0)%(vi*2):0),f.ch&&!h.ch&&!p&&!h.stun&&(f.fol=.55),f.ch=h.ch,f.fol=Math.max(0,f.fol-e),h.fx.cel>0&&!f.cel&&(f.cs=go),f.cel=h.fx.cel>0&&!h.stun&&!p;let w=f.cel?$h(h.load.cel,Math.min(1.85,go-f.cs)):null;if(w){f.ca=Ft(f.ca??0,1,1-Math.exp(-10*e));let b=Math.atan2(un(-f.a),Math.cos(f.a));d.root.rotation.y=f.a+b*f.ca+w.yaw,d.root.position.y=h.y+w.hop,d.root.position.z=h.z,d.root.translateZ(w.back),Ut()<.5&&At.f.emit(h.x+(Ut()-.5)*1.1,.1+Ut()*.4,h.z+(Ut()-.5)*1.1,{c:[.35,2.4,.8],al:.45,vy:2.4,v:.3,life:.6,s0:.09,s1:.02})}else f.ca=0;let E=Math.hypot(h.vx,h.vz),_=s&&s.team!==h.team&&Math.hypot(s.x-h.x,s.z-h.z)<3.4&&h.gnd;d.pose({fwd:w&&w.fwd?w.fwd:h.vx*h.dx+h.vz*h.dz,lat:h.vx*h.dz-h.vz*h.dx,vy:h.vy,air:(!h.gnd||w&&w.hop>.25)&&!v,ball:g&&g.ball,hand:g?g.hand:1,shot:g&&g.shot,su:g&&g.su,dunk:g&&g.dunk,mv:g&&g.mv,hang:v,stun:y?0:h.stun,stun0:h.stun0,back:h.vx*h.dx+h.vz*h.dz<=0,sw:f.fol||h.sw,follow:f.fol>0,guard:_,cel:w,cheer:!w&&n.ph==="dead"&&n.win===h.team&&h.gnd,slide:h.fx.slide>0,ram:h.fx.ram>0,flap:h.fx.flutter>0&&!h.gnd&&!p,guardUp:h.fx.arm>0,ice:y,hook:h.fx.hook>0?h.fx.hook:0,wide:h.fx.magnet>0||h.fx.spikes>0&&!p,look:i.y>3&&!p?-.25:0},e,t),h.gnd&&E>3.5&&Math.floor(d.ph/vi)!==f.st&&(f.st=Math.floor(d.ph/vi),Ut()<.3&&St.shoe()),f.air&&h.gnd&&At.dust(h.x,0,h.z,4,.9),f.air=!h.gnd;let S=bg(n,u);if(f.ring.position.set(h.x,.018,h.z),f.ring.scale.setScalar(S?1.35:.95),f.ring.material.opacity=(S?1:.45)*wn(1-h.y*.4,.25,1),y&&!f.ice&&(f.ice=new _t(gu,WM),f.ice.position.y=1.45,d.root.add(f.ice)),!y&&f.ice&&(d.root.remove(f.ice),f.ice=null,At.frost(h.x,h.y,h.z,18),Jn(.2,4200,.2)),h.fx.spikes>0&&!f.sp&&(f.sp=XM(d)),f.sp&&(h.fx.spikes>0?f.sp.scale.setScalar(Math.min(1,(4-h.fx.spikes)*7+.05)):(f.sp.removeFromParent(),f.sp=null)),h.fx.magnet>0&&Ut()<.6){let b=Ut();At.f.emit(Ft(i.x,h.x,b),Ft(i.y,h.y+1.6,b),Ft(i.z,h.z,b),{c:[.5,1.3,2.4],al:.5,v:.6,life:.3,s0:.06,s1:.02})}if((h.fx.slide>0||h.fx.ram>0||h.mv)&&At.dust(h.x,h.y,h.z,h.mv?Ut()<.3?1:0:1,.8),h.fx.snat>0||h.fx.push>0&&E>4)for(let b=0;b<(h.fx.snat>0?4:1);b++)At.n.emit(h.x+(Ut()-.5)*.7,h.y+Ut()*2.6,h.z+(Ut()-.5)*.7,{c:[.93,.86,.7],al:.34,v:.4,life:.45,s0:.2,s1:.5});if(h.fx.heat>0&&At.f.emit(h.x+(Ut()-.5)*.9,h.y+.3+Ut()*2.3,h.z+(Ut()-.5)*.9,{c:Ut()<.5?[3.2,1,.15]:[2.8,.4,.06],al:.45,v:.4,vy:2.2,life:.5,s0:.2,s1:.04}),h.fx.leaf>0&&At.leaves(h.x,h.y+.2,h.z,E>2?2:1,h.vx,h.vz),d.wings&&d.wings.forEach((b,R)=>b.rotation.y=(R?-1:1)*(.5+un(t*(h.gnd?2:16))*(h.gnd?.06:.45))),h.m.id==="ribbit")if(h.fx.tongue>0){f.tg||(f.tg=new _t(new Mt(.045,.03,1,12),Mg),f.tg.castShadow=!0,Ds.add(f.tg));let b=new U(h.x+h.dx*.35,h.y+2.4,h.z+h.dz*.35),R=new U(h.tx,h.ty,h.tz).sub(b).multiplyScalar(un(h.fx.tongue/.36*vi)),L=R.length()||.01;f.tg.position.copy(b).addScaledVector(R,.5),f.tg.scale.set(1,L,1),f.tg.quaternion.setFromUnitVectors(OM,R.normalize()),f.tg.visible=!0}else f.tg&&(f.tg.visible=!1);if(p){n.lo!==h&&(n.bl=n.lo===void 0?1:.12,n.lo=h),n.bl=Math.min(1,n.bl+e*8),d.root.updateMatrixWorld(!0),Vd(d,g.ball,rg),sn.position.lerp(rg,n.bl);let b=E>.6?9:5;h.gnd&&!h.ch&&sn.rotateOnWorldAxis(en.set(h.dz,0,-h.dx),b*e)}let C=le("n"+u);C&&(en.set(h.x,h.y+3.3+(h.m.up||0),h.z).project(yn),C.style.transform=`translate(${(en.x+1)/2*Mn}px,${(1-en.y)/2*ii}px) translate(-50%,-100%)`)}),!s){n.lo=null,sn.position.lerp(en.set(i.x,i.y,i.z),1-Math.exp(-60*e));let h=Math.hypot(i.vx,i.vz);h>.1&&sn.rotateOnWorldAxis(en.set(i.vz/h,0,-i.vx/h),(i.y>.5?-9:h/ni)*e)}let r=sn.position;if((i.fire||s&&s.fx.fire>0)&&At.fire(r.x,r.y,r.z),(s||n.ph==="ready")&&(n.gr=0),n.gr&&i.y>.4)for(let h=0;h<2;h++)At.f.emit(r.x+(Ut()-.5)*.1,r.y+(Ut()-.5)*.1,r.z+(Ut()-.5)*.1,{c:[.3,2.8,.85],al:.5,v:.25,life:.42,s0:.17,s1:.03,drag:.4});i.snow&&(At.frost(r.x,r.y-1.1,r.z,1),At.n.emit(r.x,r.y,r.z,{c:[.95,.98,1],al:.85,v:.5,life:.8,s0:.12,s1:.2,g:1.5}));let o={};n.ent.forEach(h=>{o[h.id]=1;let u=n.vent[h.id];if(!u){if(u=n.vent[h.id]=new ft,u.position.set(h.x,0,h.z),Ds.add(u),h.k==="wall"){let f=new _t(yd(),n.shM||(n.shM=Rt(Te("#fff",.4,{vertexColors:!0}),{scale:50,bump:.5,key:"sw"})));f.scale.set(6,3.9,2.4),f.position.y=1.2,f.rotation.y=Math.atan2(-h.nx,-h.nz),f.castShadow=f.receiveShadow=!0,u.add(f),St.thud(),At.dust(h.x,0,h.z,20,3)}if(h.k==="hole"){let f=new _t(new zt(.55,36,24),new Bn({color:"#000"}));f.position.y=1.7,u.add(f);let d=new _t(new gn(.6,.025,10,60),new Bn({color:new We(4,2,.8)}));d.position.y=1.7,d.rotation.x=-.9,u.add(d)}}h.k==="wall"&&(u.position.y=-4.6*(1-Math.min(1,h.t*5,h.l*3))),h.k==="hole"&&(u.children.forEach(f=>f.scale.setScalar(Math.min(1,h.t*4,h.l*4)+.01)),At.swirl(h.x,1.7,h.z,t)),h.k==="ink"&&h.l>.8&&Ut()<.8&&At.ink(h.x,h.z)});for(let h in n.vent)o[h]||(Ds.remove(n.vent[h]),delete n.vent[h]);let a=h=>Je?n.pl[Je.you].team===h?n.pl[Je.you]:null:n.ctl[h]>=0?n.teams[h][n.ctl[h]]:null;[0,1].forEach(h=>{let u=a(h),f=le("m"+h);if(u&&u.ch&&s===u){en.set(u.x,u.y+3.5+(u.m.up||0)*.6,u.z).project(yn),f.hidden=!1,f.style.transform=`translate(${wn((en.x+1)/2*Mn,72,Mn-72)}px,${Math.max(96,(1-en.y)/2*ii)}px)`;let g=b0(n,u),m=1.15;f.querySelector("i").style.cssText=`left:${wn((g.c-g.w)/m*100,0,100)}%;width:${wn(g.w*2/m*100,2,100)}%`,f.querySelector("b").style.left=wn(ho(u)/m*100,0,100)+"%",f.querySelector("span").textContent=eu[g.z].n+(g.con>.45?", contested":g.con>.12?", guarded":", open")}else f.hidden=!0;let d=u||n.teams[h][0],p=le("w"+h);p.style.transform=`scaleX(${1-d.cd/d.m.cd})`;let y=le(h?"pa":"ph");y.dataset.f!==d.m.id&&(y.dataset.f=d.m.id,y.src=yu[d.m.id]||BM),le("s"+h).textContent=n.score[h]});let c=Math.ceil(n.time);le("clock").textContent=n.ot?"OT":(c/60|0)+":"+String(c%60).padStart(2,"0");let l=a(0)||Je&&a(1);if(l){le("bPower").firstElementChild.style.height=(1-l.cd/l.m.cd)*100+"%";let h=s===l;le("shootT").textContent=h?Math.hypot(Ii(l.team)-l.x,l.z)<2.3?"Dunk":"Shoot":"Steal",le("passT").textContent=h||Je?"Pass":"Switch",le("bDr").classList.toggle("off",!h)}}function vo(){Mu(ir),Ns=[],pi=us=null;let n=(t,i,s,r={})=>{let o=Ll(t,{team:r.team||0,shells:yg()});return o.root.position.set(_i+i,0,s),o.o2=r,o.root.rotation.y=r.f||0,ir.add(o.root),Ns.push(o),o},e=()=>{pi=sg(q.crate),pi.position.set(_i,0,.6),pi.rotation.y=-.32,ir.add(pi)};if(gt==="crates")e();else if(gt==="packs")us=tb(q.pack),us.position.set(_i,1.75,1.2),ir.add(us);else if(gt==="anim"||gt==="areveal"){let t=n(q.team[0]||"slick",0,0);t.show=gt==="areveal"?Xe.id:hs,t.st=-.2,t.root.position.x=pn-5,t.root.rotation.y=vi/2,sn.visible=!0,ir.add(sn)}else if(gt==="reveal"){e(),pi.rotation.y=0,pi.position.z=-.6,pi.open(1),pi.scale.y=Dn[Xe.id].up?1.22:1;let t=n(Xe.id,0,-.5,{walk:1});t.t=0}else gt==="locker"?n(Zi,0,1,{dim:!q.own[Zi]}):gt==="result"&&_n?_n.ids.forEach((t,i)=>n(t,[0,-1.45,1.45][i],i?.1:1.1,{cheer:1,f:[0,.2,-.2][i],team:_n.win})):((q.team.length?q.team.slice(0,gt==="online"?1:q.size):["regal","brrutus","ember"]).forEach((i,s)=>n(i,[0,-1.4,1.4][s],s?.1:1.2,{f:[0,.28,-.28][s],hold:!s})),Ns[0]&&(sn.visible=!0,ir.add(sn)));gt==="locker"&&!q.own[Zi]&&Ns[0].root.traverse(t=>{t.isMesh&&(t.material=KM)})}var KM=new xn({color:"#171b19",roughness:.9}),us=null,hs="base",Ji="js";function jM(n,e,t){n.st+=e;let i=Nn[n.show],s=Hn[n.show],r=pn-(i?5.6:4.7),o=n.st,a={hand:1},c=null,l=0,h=r,u=0;if(Ci[n.show]){o>2.5&&(n.st=o=-.35);let f=o<0?null:$h(n.show,Math.min(o,1.85));f&&o<1.95&&(a.cel=f,a.fwd=f.fwd,a.air=f.hop>.25,u=f.hop),n.root.position.set(pn-2.7,u,.4),n.root.rotation.y=-.12+(a.cel?f.yaw:0),a.cel&&n.root.translateZ(f.back),n.pose(a,e,t),sn.position.set(pn-1.7,ni,.6);return}if(i)if(o<0)c=[.36,1.2+0,-.14],a.hold=0,a.two=1;else if(o<.75){let d=o/.75,p=Zh(i.id,d);l=p.spin,c=p.ball,a.shot=p,a.su=d;let y=Math.max(0,(d-.28)/.72);u=un(y*vi*.5)*.55*i.hop,a.air=y>0,a.vy=2,i.drift&&(h=r+i.drift*.14*y),n.rel=null}else{let d=o-.75;n.rel||(n.rel=sn.position.clone(),n.y0=.55*i.hop,St.swishAt=0);let p=.95,y=12,g=d/p;if(h=r+(i.drift||0)*.14,u=Math.max(0,n.y0-9*d*d*.6),a.air=u>0,a.vy=-1,d<.6&&(a.follow=1,a.sw=.5),g<1){let m=(Ht-n.rel.y)/p+y*p/2;sn.position.set(Ft(n.rel.x,pn,g),n.rel.y+m*d-y*d*d/2,Ft(n.rel.z,0,g)),sn.rotation.z+=e*9}else n.net||(n.net=1,ji.nets[1].k=1),sn.position.y=Math.max(ni,Ht-(d-p)*(d-p)*9-(d-p)*3);o>.75+2&&(n.st=-.35,n.net=0)}else{let d=s.d*1.55,p=Math.max(.12,s.hang||0),y=pn-.62,g=Ht-2.73+(s.up||0);if(o<0)c=[.36,1.2,-.3];else if(o<.42){let m=o/.42;h=r+1.7*m,a.fwd=5,c=[.4,.9,-.34]}else if(o<.42+d){let m=(o-.42)/d,x=m<.9?m/.9:1,M=Yh(s.id,m);h=Ft(r+1.7,y,x),u=g*x+un(m*vi)*s.h,l=M.spin,c=M.ball,a.dunk=M,a.air=1,a.hand=M.hand,n.net=0}else{let m=o-.42-d;if(l=(s.spin||0)%(vi*2),h=y,n.net||(n.net=1,ji.nets[1].k=1,St.rim(),sn.position.set(pn,Ht-.3,0)),sn.position.x=Ft(sn.position.x,pn,.2),sn.position.z*=.8,sn.position.y=Math.max(ni,Ht-.3-m*m*10-m*4),m<p)u=g,a.hang=s.both?2:1;else{let x=m-p;u=Math.max(0,g-10*x*x),a.air=u>0,a.vy=-1,u||(a.cheer=1)}m>p+1.5&&(n.st=-.4)}}n.root.position.set(h,u,0),n.root.rotation.y=vi/2+l,a.ball=c,n.pose(a,e,t),c&&(n.root.updateMatrixWorld(!0),Vd(n,c,sn.position))}function QM(n,e){if(Ns.forEach((t,i)=>{let s=t.o2;if(t.show)return jM(t,n,e);let r=0,o=s.cheer;if(s.walk){t.t+=n;let c=t.root.position.z;t.root.position.z=Math.min(2,-.5+Math.max(0,t.t-.45)*1.9),r=(t.root.position.z-c)/Math.max(n,.001),o=t.t>1.9&&t.t<4}t.pose({fwd:r,cheer:o&&!(s.cheer&&i===2&&un(e)>0),hold:s.hold,look:0},n,e+i*1.7);let a=(s.f||0)+(gt==="locker"?un(e*.5)*.9:un(e*.6+i)*.05);t.root.rotation.y=Ft(t.root.rotation.y,a,1-Math.exp(-5*n)),s.hold&&(t.root.updateMatrixWorld(!0),en.set(0,1.62,.47).multiplyScalar(t.o.tall||1),t.root.localToWorld(en),sn.position.lerp(en,1),sn.rotation.set(.3,.5,.2))}),us&&gt==="packs"&&nb(n,e),pi&&gt==="crates")if(Xe&&Xe.st==="spin"){Xe.t+=n;let t=wn(Xe.t/Xe.d,0,1),i=(1-(1-t)**3.4)*Xe.end;le("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==Xe.c&&(Xe.c=s,St.tick());let r=ha?0:t*t;pi.rotation.z=un(e*31)*.018*r,pi.position.y=Math.abs(un(e*15))*.05*r,pi.open(r*.06*(1+un(e*23))),Ut()<r*.6&&At.n.emit(_i+(Ut()-.5)*1.2,.2+Ut()*3,1.4,{c:[.85,.85,.83],al:.35,vz:1.2,v:.4,life:.8,s0:.1,s1:.6}),t>=1&&(Xe.st="hold",Xe.t=0)}else Xe&&Xe.st==="hold"?(Xe.t+=n,Xe.t>.35&&rb()):pi.rotation.y=-.32+un(e*.4)*.12}function ag(){Mn=innerWidth,ii=innerHeight,yn.aspect=Mn/ii,yn.updateProjectionMatrix(),Xt.size(Mn,ii)}function Sg(){Xt.u.ex.value=1.65*ji.ex,Xt.gl.toneMappingExposure=1.05*ji.ex}var Fd=[["Top-down",58],["Angled",40],["Low",24]];function wg(n,e){let t,i,s,r,o,a=0,c=0,l=0,h=Mn/ii,u;if(Ke){yn.fov=26;let g=Math.tan(yn.fov*vi/360),m=Ke.b,x=m.own,M=et.dcam&&Ke.pl.find(k=>k.dunk||k.hold>.1);nr=Ft(nr,M?1:0,1-Math.exp(-(M?7:4)*n));let v=Ft(wn(6.5+h*8.4,11.5,22),wn(5+h*3.4,7,11),nr),w=Ft(Fd[et.cam][1],Math.min(20,Fd[et.cam][1]),nr)*vi/180,E=Math.max(v/(2*g*h),Ft(13,6.6,nr)/(2*g)),_=Math.max(0,20-v/2),S=Je?Ke.pl[Je.you]:Ke.ctl[0]>=0&&Ke.ctl[1]<0?Ke.teams[0][Ke.ctl[0]]:null,C=h<1?.5:.3,b=x||m,R=M||(S?{x:b.x+(S.x-b.x)*C,z:b.z+(S.z-b.z)*C}:b),L=x&&!M?x.team?-1.6:1.6:0;pu=Ft(pu,wn(R.x+L,-_,_),1-Math.exp(-(M?9:3.8)*n)),mu=Ft(mu,wn(R.z*.75,-6,6),1-Math.exp(-(M?9:3.4)*n)),t=r=pu,a=mu+(h<1?1.2:-.9)*(1-nr),o=Ft(1.1,2.5,nr),i=o+un(w)*E,s=a+Math.cos(w)*E,u=E}else{yn.fov=27;let g=Math.tan(yn.fov*vi/360),m=Mn>=900,x=!m&&ii<=480,M=gt==="anim"||gt==="areveal",v=M?7.4:gt==="play"&&(q.team.length?q.size:3)>1||gt==="result"&&_n&&_n.ids.length>1?5:3.2,w=m?Mn-Math.min(430,Mn*.42)-30:x?Mn*.48:Mn,E=m?ii-70:x?ii-40:ii*.48-56,_=M?5.7:gt==="reveal"&&Dn[Xe.id].up?5:gt==="crates"||gt==="reveal"?4.35:(gt==="locker"?Dn[Zi].up:Ns.some(b=>Dn[b.id]?.up))?4.7:3.75,S=Math.max(_/(2*g)*ii/E,v/(2*g*h)*Mn/w);m?c=-(Mn-w)/2:x?c=Mn*.26:l=ii*.5-(60+E/2),Xe&&!le("reel").hidden&&!m&&(l-=40);let C=M?pn-2.3:_i;t=C-(M?.8:S*.1)+un(go*.12)*.25,r=C,o=M?2.55:1.62+(_>4.6?.48:_>4?.2:0),i=M?2.3:1.75,s=S+1,u=S}_g=u;let f=e?1:1-Math.exp(-(Ke?9:4)*n);yn.position.lerp(en.set(t,i,s),f),og.lerp(en.set(r,o,a),f),aa[0]=Ft(aa[0],c,f),aa[1]=Ft(aa[1],l,f);let d=ha||!et.shake?0:sr*.16,p=yn.position.x,y=yn.position.y;yn.position.x+=(Ut()-.5)*d,yn.position.y+=(Ut()-.5)*d,yn.lookAt(og),yn.setViewOffset(Mn,ii,aa[0],aa[1],Mn,ii),Li.uDen.value=Ft(Li.uDen.value,Ke?58:84,f),Xt.render(ca,yn,u,Ke?Ft(2.2,6,nr):9),yn.position.x=p,yn.position.y=y}var lg=0,cg=0,Fs=!1;function Eg(n){requestAnimationFrame(Eg);let e=(n-lg)/1e3||0,t=Math.min(.05,e);if(lg=n,!document.hidden){if(Xt.pace(e)&&(ji.detail(Xt.q),Ke||vo(),Fs&&xo()),et.fps&&(cg+=e)>.5&&(cg=0,le("fps").textContent=Math.round(Xt.fps)+" FPS"),Ki&&!Je){Xt.render(ca,yn,_g,Ke?2.2:6);return}if(go+=t,Us=Math.max(0,Us-t*.42),sr=Math.max(0,sr-t),Ke){if(Je)hb(t);else{let i=et.dcam&&Ke.pl.find(s=>s.dunk&&(s.dunk.mega||Hn[s.dunk.id].fl>3)&&s.dunk.t/s.dunk.d>.2);for(du+=t*(i?.55:1);du>=bl&&Ke.ph!=="over";)I0(Ke,bl),du-=bl}$M(Ke),JM(Ke,t,go),!Je&&Ke.ph==="over"&&ab()}else QM(t,go);ji.tick(go,t,Us,Ke?Ke.b.x:_i),At.tick(t,Xt.gl.domElement.height),wg(t)}}var xu=(n,e,t,i)=>`<div class="row"><span>${e}</span><div class="seg" data-k="${n}">${t.map(s=>`<button id="${n}-${s[0]}" data-v="${s[0]}" aria-pressed="${s[0]==i}" ${s[2]?"disabled":""}>${s[1]}</button>`).join("")}</div></div>`,Tg=(n,e)=>n.querySelectorAll(".seg").forEach(t=>t.onclick=i=>{let s=i.target.closest("button");if(!s||s.disabled)return;let r=t.dataset.k;q[r]=r==="foe"?s.dataset.v:+s.dataset.v,Qi(),St.click(),Di(),le(s.id)?.focus(),e&&e(r)}),hg=(n,e)=>`<div class="stats">${["Speed","Jump","Shooting","Strength"].map((t,i)=>`<div class="stat"><span>${t}</span><div><i style="width:${Math.min(100,(Dn[n].st[i]+(e-1)*.5)*8.4)}%"></i></div></div>`).join("")}</div>`,vu=n=>`<span class="tag" style="--c:${Ri[n.rar][1]}">${Ri[n.rar][0]}</span>`;function Di(){let n=Object.keys(q.own).length,e=le("body");le("coins").textContent=q.coins;let t=gt==="reveal"?"crates":gt==="packs"||gt==="areveal"?"anim":gt==="result"?_n&&_n.online?"online":"play":gt;if(document.querySelectorAll("#tabs button").forEach(i=>i.setAttribute("aria-selected",i.dataset.t===t)),le("mute").innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="${ua?"M16 9l6 6m0-6l-6 6":"M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,gt==="play"){if(!n){e.innerHTML=`<h2>Open your first crate</h2><p>You have ${q.free} free crates. Each one holds a player in a mascot costume, and every costume has its own power.</p><button class="go" id="first">Go to the crates</button><p class="note">Win matches to earn coins for more crates. Progress is saved in this browser.</p>`,le("first").onclick=()=>bn("crates");return}for(q.size=Math.min(q.size,n,3);q.team.length<Math.min(3,n);)q.team.push(Object.keys(q.own).find(i=>!q.team.includes(i)));e.innerHTML=xu("size","Team size",[[1,"1 v 1"],[2,"2 v 2",n<2],[3,"3 v 3",n<3]],q.size)+xu("foe","Opponent",[["rookie","Rookie"],["pro","Pro"],["star","All-star"],["friend","Friend"]],q.foe)+xu("len","Match length",[[1,"1 min"],[2,"2 min"],[3,"3 min"]],q.len)+`<button class="go" id="start">Play ball</button><p class="note">${q.foe==="friend"?"Two players share this keyboard. Your friend gets random mascots.":`${{rookie:"Misses a lot. Greens about 1 shot in 8.",pro:"Solid. Greens about 1 shot in 4.",star:"Dangerous when open. Greens more than 1 shot in 3."}[q.foe]} A win pays ${co[q.foe].win} coins plus 4 per point.`} Record: ${q.w} won, ${q.l} lost.</p>`,Tg(e,i=>i==="size"&&vo()),le("start").onclick=xg}if(gt==="crates"){let i=Nd[q.crate],s=q.crate==="street"&&q.free>0,r=s||q.coins>=i.price,o=!!Xe;e.innerHTML=`<div class="crates">${Object.entries(Nd).map(([a,c])=>`<button id="c-${a}" data-c="${a}" aria-pressed="${a===q.crate}" ${o?"disabled":""}>${c.n}<small>${a==="street"&&q.free?q.free+" free":c.price+" coins"}</small></button>`).join("")}</div><div class="odds">${i.o.map((a,c)=>a?`<div style="width:${a}%;background:${Ri[Ss[c]][1]}"></div>`:"").join("")}</div><div class="okey">${i.o.map((a,c)=>a?`<span style="color:${Ri[Ss[c]][1]}">${Ri[Ss[c]][0]} ${a}%</span>`:"").join("")}</div><button class="go" id="open" ${r&&!o?"":"disabled"}>${o?"Rolling":s?"Roll for free":r?`Roll for ${i.price}`:`Need ${i.price-q.coins} more coins`}</button><p class="note">${r?"Rolling a mascot you already have levels it up, to a maximum of level 5.":"Play a match to earn coins. You get paid even when you lose."}</p>`,e.querySelectorAll("[data-c]").forEach(a=>a.onclick=()=>{q.crate=a.dataset.c,St.click(),vo(),Di(),le(a.id).focus()}),le("open").onclick=mg}if(gt==="reveal"){let i=Dn[Xe.id];e.innerHTML=`<h2>${i.name}</h2><p>${vu(i)} ${i.kind}. <b>${Xe.msg}</b></p><p><b>${i.pow}.</b> ${i.txt}</p>${i.pas?`<p><b>Always on.</b> ${i.pas}</p>`:""}${hg(i.id,q.own[i.id])}<button class="go" id="again">${q.free?`Roll again, ${q.free} free left`:"Back to the crates"}</button><div class="two"><button class="alt" id="use">Make starter</button><button class="alt" id="toplay">Play</button></div>`,le("again").onclick=()=>{let s=q.free>0;s&&(q.crate="street"),Xe=null,bn("crates"),s&&mg()},le("use").onclick=()=>{fg(i.id),le("use").textContent="Starting"},le("toplay").onclick=()=>{Xe=null,bn("play")}}if(gt==="locker"){let i=Dn[Zi],s=q.own[Zi],r=q.team.indexOf(Zi);e.innerHTML=`<h2>${i.name}</h2><p>${vu(i)} ${i.kind}${s?`, level ${s}`:", not rolled yet"}</p><p><b>${i.pow}.</b> ${i.txt} Recharges in ${i.cd} seconds.</p>${i.pas?`<p><b>Always on.</b> ${i.pas}</p>`:""}${hg(Zi,s||1)}${s?`<button class="go" id="use" ${r===0?"disabled":""}>${r===0?"Your starter":"Make starter"}</button>`:`<button class="go" id="toc">Roll for ${i.name}</button>`}<div class="grid">${bs.map(o=>`<button class="card ${q.own[o.id]?"":"no"} ${o.id===Zi?"on":""}" id="k-${o.id}" data-m="${o.id}" style="--c:${Ri[o.rar][1]}">${Gl(o.id)}${o.name}${q.own[o.id]?`<b>Lv ${q.own[o.id]}</b>`:""}${q.team.includes(o.id)?`<i>${q.team.indexOf(o.id)+1}</i>`:""}</button>`).join("")}</div><p class="note">${n} of ${bs.length} collected. Blue numbers are your lineup order.</p>`,le("use")&&(le("use").onclick=()=>{fg(Zi),Di()}),le("toc")&&(le("toc").onclick=()=>bn("crates")),e.querySelectorAll("[data-m]").forEach(o=>o.onclick=()=>{Zi=o.dataset.m,St.click(),vo();let a=e.scrollTop;Di(),e.scrollTop=Mn<900?0:a,le(o.id).focus({preventScroll:!0})})}if((gt==="anim"||gt==="packs")&&eb(e),gt==="areveal"){let i=Nn[Xe.id]||Hn[Xe.id]||Ci[Xe.id],s=!!Nn[Xe.id];e.innerHTML=`<h2>${i.name}</h2><p>${vu(i)} ${s?"Jump shot":Ci[i.id]?"Green celebration":"Dunk"}. <b>${Xe.msg}</b></p><p>${i.txt}</p>${Ag(i)}${Rg(i)}<button class="alt" id="pagain" style="margin-top:10px">${q.fp?`Open another, ${q.fp} free left`:"Back to packs"}</button>`,Cg(i),le("pagain").onclick=()=>{let r=q.fp>0;r&&(q.pack="basic"),Xe=null,bn("packs"),r&&Pg()}}if(gt==="online"&&ub(e),gt==="result"){let i=_n.mvp;e.innerHTML=`<h2>${_n.draw||(_n.fr?_n.win?"Red wins":"Blue wins":_n.won?"You win":"You lost")}, ${Math.max(..._n.sc)} to ${Math.min(..._n.sc)}</h2><p>Player of the match: <b>${Ul(i.name||Dn[i.id].name)}</b> with ${i.pts} points, ${i.blk} blocks, ${i.ste} steals and ${i.ank||0} ankle breakers.</p><p class="cn" style="font-size:30px;display:flex;gap:10px;align-items:center"><span class="coin"></span>+${_n.earn} coins</p>${_n.style?`<p>That includes ${_n.style} for dunk style.</p>`:""}<button class="go" id="re">${_n.online?"Back to the room":"Play again"}</button><div class="two"><button class="alt" id="rc">Roll a crate</button><button class="alt" id="rl">Change setup</button></div>`,le("re").onclick=_n.online?()=>bn("online"):xg,le("rc").onclick=()=>bn("crates"),le("rl").onclick=()=>bn(_n.online?"online":"play")}}var zl={basic:{n:"Street pack",price:80,o:[60,30,9,1],c:["#2f5d8a","#dfe6ea"]},pro:{n:"Pro pack",price:200,o:[20,48,25,7],c:["#8c1f2a","#f0d9a8"]},elite:{n:"Elite pack",price:500,o:[0,0,62,38],c:["#17191c","#d9a52c"]}},ug={common:30,rare:60,epic:120,legend:240},la=(n,e)=>`<div class="stat"><span>${n}</span><div><i style="width:${wn(e,6,100)}%"></i></div></div>`,Ag=n=>Ci[n.id]?"":`<div class="stats">${Nn[n.id]?la("Speed",(.68-n.dur)/.34*100)+la("Window",(n.win-.8)/.68*100)+la("Contest",20+(n.hard||0)*220):la("Takeoff",(n.range-2.2)/2.3*100)+la("Power",n.pow*200)+la("Style",8+n.fl*5)}</div>`,Pd=n=>[q.load.js===n&&"Equipped",q.load.open===n&&"Open lane",q.load.traf===n&&"In traffic",q.load.cel===n&&"Equipped"].filter(Boolean);function Rg(n){return q.an.includes(n.id)?Ci[n.id]?`<button class="go" id="eqc" ${q.load.cel===n.id?"disabled":""}>${q.load.cel===n.id?"Equipped":"Use this celebration"}</button>`:Nn[n.id]?`<button class="go" id="eqj" ${q.load.js===n.id?"disabled":""}>${q.load.js===n.id?"Equipped":"Use this jump shot"}</button>`:`<div class="two" style="margin-top:0"><button class="go sm" id="eqo" ${q.load.open===n.id?"disabled":""}>${q.load.open===n.id?"On open lane":"Use on open lane"}</button><button class="go sm" id="eqt" ${q.load.traf===n.id?"disabled":""}>${q.load.traf===n.id?"In traffic":"Use in traffic"}</button></div>`:'<button class="go" id="topk">Find it in a pack</button>'}function Cg(n){let e=(t,i)=>{le(t)&&(le(t).onclick=()=>{q.load[i]=n.id,Qi(),St.click(),Ni&&hn.emit("load",q.load),Di(),le(t)?.focus()})};e("eqj","js"),e("eqc","cel"),e("eqo","open"),e("eqt","traf"),le("topk")&&(le("topk").onclick=()=>bn("packs"))}function eb(n){let e=`<div class="seg" id="aseg" style="margin-bottom:14px">${[["js","Jump shots"],["dk","Dunks"],["cl","Celebrate"],["pk","Packs"]].map(([t,i])=>`<button id="as-${t}" data-a="${t}" aria-pressed="${t===(gt==="packs"?"pk":Ji)}" ${Xe?"disabled":""}>${i}</button>`).join("")}</div>`;if(gt==="packs"){let t=zl[q.pack],i=q.pack==="basic"&&q.fp>0,s=i||q.coins>=t.price,r=!!Xe;n.innerHTML=e+`<div class="crates">${Object.entries(zl).map(([o,a])=>`<button id="p-${o}" data-p="${o}" aria-pressed="${o===q.pack}" ${r?"disabled":""}>${a.n}<small>${o==="basic"&&q.fp?q.fp+" free":a.price+" coins"}</small></button>`).join("")}</div><div class="odds">${t.o.map((o,a)=>o?`<div style="width:${o}%;background:${Ri[Ss[a]][1]}"></div>`:"").join("")}</div><div class="okey">${t.o.map((o,a)=>o?`<span style="color:${Ri[Ss[a]][1]}">${Ri[Ss[a]][0]} ${o}%</span>`:"").join("")}</div><button class="go" id="popen" ${s&&!r?"":"disabled"}>${r?"Opening":i?"Open for free":s?`Open for ${t.price}`:`Need ${t.price-q.coins} more coins`}</button><p class="note">Every pack holds one jump shot, dunk or green celebration. If you already have it, you get coins back. ${q.an.length} of ${kd.length} collected.</p>`,n.querySelectorAll("[data-p]").forEach(o=>o.onclick=()=>{q.pack=o.dataset.p,Qi(),St.click(),vo(),Di(),le(o.id).focus()}),le("popen").onclick=Pg}else{let t=Ji==="js"?so:Ji==="cl"?ro:Zs,i=Nn[hs]||Hn[hs]||Ci[hs],s=q.an.includes(i.id);n.innerHTML=e+`<h2>${i.name}</h2><p>${vu(i)} ${s?Pd(i.id).join(", ")||"Owned":"Not found yet"}</p><p>${i.txt}</p>${Ag(i)}${Rg(i)}<div class="grid">${t.map(r=>`<button class="card ${q.an.includes(r.id)?"":"no"} ${r.id===hs?"on":""}" id="a-${r.id}" data-n="${r.id}" style="--c:${Ri[r.rar][1]}">${Gl("a:"+r.id)}${r.name}${Pd(r.id).length?`<i>${Ji!=="dk"?"On":Pd(r.id).map(o=>o==="Open lane"?"Open":"Traffic").join(" + ")}</i>`:""}</button>`).join("")}</div><p class="note">${Ji==="js"?"Faster shots and wider windows are easier to hit. Contest is how little a defender bothers it.":Ji==="cl"?"Plays when you green a jump shot and it goes in.":"Open lane plays when nobody is close, in traffic when a defender is. Style earns bonus coins for every dunk."}</p>`,Cg(i),n.querySelectorAll("[data-n]").forEach(r=>r.onclick=()=>{hs=r.dataset.n,St.click(),Ns[0].show=hs,Ns[0].st=-.2,Ns[0].net=0;let o=n.scrollTop;Di(),n.scrollTop=Mn<900?0:o,le(r.id).focus({preventScroll:!0})})}le("aseg").onclick=t=>{let i=t.target.closest("button");if(!i||i.disabled)return;St.click();let s=i.dataset.a;if(s==="pk")return bn("packs");Ji=s,hs=s==="js"?q.load.js:s==="cl"?q.load.cel:q.load.open,bn("anim")}}var kd=[...so,...Zs,...ro];function Pg(){let n=zl[q.pack],e=!1;if(q.pack==="basic"&&q.fp>0)q.fp--,e=!0;else if(q.coins>=n.price)q.coins-=n.price;else return;let t=Hl(n.o),i=["base","one","two","pump"],s=kd.filter(l=>l.rar===t&&!i.includes(l.id));if(e){let l=s.filter(h=>!q.an.includes(h.id));l.length&&(s=l)}let r=Bl(s),o;q.an.includes(r.id)?(q.coins+=ug[r.rar],o=`You have this one, so you get ${ug[r.rar]} coins back`):(q.an.push(r.id),o="New animation"),Qi();let a=ha?10:30,c=Array.from({length:a+8},()=>{let l=Hl(n.o);return Bl(kd.filter(h=>h.rar===l)).id});c[a]=r.id,le("strip").innerHTML=c.map(l=>Gl("a:"+l,`style="--c:${Ri[(Nn[l]||Hn[l]||Ci[l]).rar][1]}"`)).join(""),le("strip").style.transform="translateX(0)",le("reel").hidden=!1,Xe={id:r.id,msg:o,st:"spin",t:0,d:ha?1:3.2,end:a*100+46+(Ut()-.5)*60,c:0},wu(),Di()}var Id={};function tb(n){if(Id[n]){let a=Id[n];return a.rotation.set(0,0,0),a.scale.setScalar(1),a.top.position.set(0,0,0),a.top.rotation.set(0,0,0),a}let e=Id[n]=new ft,[t,i]=zl[n].c,s=Kt(640,960,(a,c,l)=>{a.fillStyle=t,a.fillRect(0,0,c,l),a.fillStyle=i,a.beginPath(),a.moveTo(0,l*.6),a.lineTo(c,l*.44),a.lineTo(c,l*.6),a.lineTo(0,l*.76),a.fill(),a.textAlign="center",a.font='800 128px "Barlow Condensed","Arial Narrow",Arial',a.fillText("MASCOTBALL",c/2,l*.3,c-90),a.fillStyle=t,a.save(),a.translate(c/2,l*.615),a.rotate(-.235),a.font='800 92px "Barlow Condensed","Arial Narrow",Arial',a.fillText(zl[n].n.toUpperCase(),0,20,c-120),a.restore(),a.fillStyle=i,a.font='600 46px "Barlow Condensed","Arial Narrow",Arial',a.fillText("One animation inside",c/2,l*.88)}),r=Rt(new vn({map:s,metalness:.55,roughness:.28,clearcoat:.6,side:an}),{scale:9,bump:9,tone:.1,fold:.05,key:"foil"}),o=(a,c,l,h)=>{let u=new Ot(1,1,40,50),f=u.attributes.position,d=u.attributes.uv;for(let y=0;y<f.count;y++){let g=f.getX(y),m=Ft(a,c,f.getY(y)+.5),x=Math.max(0,(1-(g*2)**2)*(1-((m-.5)*2.12)**2));f.setXYZ(y,g*1.5,(m-.5)*2.25,l*(Math.sqrt(x)*.2+(x<.02?un(g*150)*.008:0)+un(g*13+m*9)*.008*x)),d.setY(y,m),l<0&&d.setX(y,1-d.getX(y))}u.computeVertexNormals();let p=new _t(u,r);p.castShadow=!0,h.add(p)};return e.top=new ft,e.add(e.top),o(0,.9,1,e),o(0,.9,-1,e),o(.9,1,1,e.top),o(.9,1,-1,e.top),e}function nb(n,e){if(us.position.y=1.75+un(e*1.6)*.05,Xe&&Xe.st==="spin"){Xe.t+=n;let t=wn(Xe.t/Xe.d,0,1),i=(1-(1-t)**3.4)*Xe.end;le("strip").style.transform=`translateX(${-i}px)`;let s=Math.floor(i/100);s!==Xe.c&&(Xe.c=s,St.tick()),us.rotation.set(0,un(e*9)*.12*t,un(e*34)*.05*t*t),t>=1&&(Xe.st="hold",Xe.t=0,St.crate(),At.spark(_i,2.8,1.3,[4,3,1.4],26,4))}else if(Xe&&Xe.st==="hold"){Xe.t+=n;let t=Xe.t/.6;if(us.top.position.set(t*1.4,t*1.1-t*t*.8,t*.5),us.top.rotation.z=-t*2.2,us.scale.setScalar(1+t*.12),Ut()<.8&&At.f.emit(_i+(Ut()-.5)*1.2,2.75,1.2,{c:[2.6,2,1],al:.5,vy:2.5,v:.8,life:.5,s0:.12,s1:.02}),t>=1){let i=Nn[Xe.id]||Hn[Xe.id]||Ci[Xe.id],s=Ss.indexOf(i.rar);Xe.st="done",hs=Xe.id,Ji=Nn[Xe.id]?"js":Ci[Xe.id]?"cl":"dk",bn("areveal"),Us=.2+s*.28,St.win(s),s>1&&At.spark(pn-3,2.5,.5,[4,2.4,.6],40,6)}}else us.rotation.y=un(e*.7)*.45}function fg(n){q.team=[n,...q.team.filter(e=>e!==n)].slice(0,3),Qi(),St.click(),Ni&&hn.emit("pick",n)}function bn(n){gt=n,["reveal","crates","packs","areveal"].includes(n)||(Xe=null),n==="anim"&&!(Ji==="js"?Nn:Ji==="cl"?Ci:Hn)[hs]&&(hs=Ji==="js"?q.load.js:Ji==="cl"?q.load.cel:q.load.open);for(let e of["panel","head","credit","shade"])le(e).hidden=!1;le("reel").hidden=!0,le("hud").hidden=!0,le("body").scrollTop=0,Di(),vo()}document.querySelectorAll("#tabs button").forEach(n=>n.onclick=()=>{gt==="boot"||Xe&&Xe.st!=="done"||(St.click(),Xe=null,n.dataset.t==="locker"&&q.team[0]&&(Zi=q.team[0]),bn(n.dataset.t))});var ib=["Low","Medium","High"],sb=["Simple lighting, no background blur, thinner fur. The fastest.","Background blur and soft shading, with lighter fur and shadows.","Full fur, the sharpest shadows and the thickest trees."];function $i(){q.opt={...et},Qi()}function kl(n){try{n?localStorage.setItem("mascotball-gfx",1):localStorage.removeItem("mascotball-gfx")}catch{}}var dg;function Ld(n,e){let t=n!==Xt.q;Xt.q=n,Xt.scale=e,Xt.auto=et.auto,Xt.n=Xt.slow=0;let[i,s]=Xt.pixels(e);clearTimeout(dg),i*s>9e6?(kl(1),dg=setTimeout(()=>kl(0),6e3)):kl(0),Xt.size(Mn,ii),t&&(ji.detail(n),Ke?Wd(Ke,!!Je):vo())}var fu=(n,e,t)=>`<label class="sw" for="o-${n}"><span>${e}<small>${t}</small></span><input type="checkbox" role="switch" id="o-${n}" ${et[n]?"checked":""}></label>`;function Dd(n){let[e,t,i]=Xt.pixels(n);return`<b>${n.toFixed(1)}x</b> ${e} \xD7 ${t} pixels${i?", the most allowed here":""}`}function xo(){let n=Fs?document.activeElement?.id:"";Fs=!0;let e=Xt.q,t=Math.round(Xt.scale*10)/10,i=le("overB"),s=i.scrollTop;le("over").classList.add("clear"),le("over").hidden=!1,i.innerHTML=`<h2>Settings</h2><h3>Graphics</h3><div class="row"><span>Quality</span><div class="seg" id="o-q">${[2,1,0].map(o=>`<button id="q-${o}" data-q="${o}" aria-pressed="${o===e}">${ib[o]}</button>`).join("")}</div><p class="note" style="margin-top:6px">${sb[e]}</p></div>
  <div class="row"><label for="o-scale">Resolution scale</label><input type="range" id="o-scale" min="0.5" max="2" step="0.1" value="${t}"><div class="ends"><span>0.5x</span><span id="o-st">${Dd(t)}</span><span>2.0x</span></div></div>
  ${fu("auto","Lower graphics if the game lags","Turns off when you pick your own graphics")}${fu("fps","Show frame rate","")}<h3>Court</h3><div class="places" id="o-place">${Td.map(([o,a])=>`<button id="pl-${o}" data-pl="${o}" aria-pressed="${o===ji.place}"><i class="pi ${o}"></i>${a}</button>`).join("")}</div><h3>Game</h3><div class="row"><span>Camera</span><div class="seg" id="o-cam">${Fd.map((o,a)=>`<button id="c-${a}" data-c="${a}" aria-pressed="${a===et.cam}">${o[0]}</button>`).join("")}</div></div>${fu("dcam","Dunk camera","Swoops in and slows down for big dunks")}<div class="row"><label for="o-vol">Volume <span id="o-vt">${Math.round(et.vol*100)}%</span></label><input type="range" id="o-vol" min="0" max="1" step="0.05" value="${et.vol}"></div>${fu("shake","Camera shake","On dunks and big hits")}<button class="go" id="o-done">Done</button><button class="alt" id="o-def" style="margin-top:10px">Reset to defaults</button>`,i.scrollTop=s,le("o-q").onclick=o=>{let a=o.target.closest("button");a&&(et.q=+a.dataset.q,et.scale=Xt.scale,et.auto=!1,$i(),St.click(),Ld(et.q,et.scale),xo())};let r=le("o-scale");r.oninput=()=>le("o-st").innerHTML=Dd(+r.value),r.onchange=()=>{le("o-st").innerHTML=Dd(+r.value),et.scale=+r.value,et.q=Xt.q,et.auto=!1,$i(),Ld(et.q,et.scale),le("o-auto").checked=!1},le("o-place").onclick=o=>{let a=o.target.closest("button");a&&(St.click(),pg(a.dataset.pl),$i(),xo())},le("o-cam").onclick=o=>{let a=o.target.closest("button");a&&(et.cam=+a.dataset.c,$i(),St.click(),xo())},le("o-dcam").onchange=o=>{et.dcam=o.target.checked,$i()},le("o-auto").onchange=o=>{et.auto=Xt.auto=o.target.checked,Xt.n=Xt.slow=0,$i()},le("o-fps").onchange=o=>{et.fps=o.target.checked,$i(),Od()},le("o-shake").onchange=o=>{et.shake=o.target.checked,$i()},le("o-vol").oninput=o=>{et.vol=+o.target.value,rr&&(rr.gain.value=et.vol),le("o-vt").textContent=Math.round(et.vol*100)+"%",$i()},le("o-vol").onchange=()=>St.bounce(4),le("o-done").onclick=Ig,le("o-def").onclick=()=>{et={...Fl},pg(et.place),$i(),rr&&(rr.gain.value=et.vol),Od(),Ld(et.q,et.scale),xo()},(n&&le(n)||le("q-"+e)).focus({preventScroll:!0})}function pg(n){ji.setPlace(n),et.place=ji.place,Sg()}function Ig(){Fs=!1,le("over").classList.remove("clear"),Ke&&Ki?Vl(Bd[0],Bd[1]):(le("over").hidden=!0,le("gear").focus())}function Od(){le("fps").hidden=!et.fps}le("gear").onclick=()=>{gt!=="boot"&&(St.click(),xo())};addEventListener("keydown",n=>{Fs&&n.code==="Escape"&&(n.preventDefault(),n.stopImmediatePropagation(),Ig())});le("gl").addEventListener("webglcontextlost",()=>{et={...et,q:1,scale:_u?.6:1,auto:!0},$i(),kl(0),Fs=!1,le("over").classList.remove("clear"),le("over").hidden=!1,le("overB").innerHTML='<h2>Graphics stopped</h2><p>Those settings were too much for this device, so they are back to Medium at a safe resolution. Reload the page to carry on. Your mascots and coins are saved.</p><button class="go" id="rl2">Reload</button>',le("rl2").onclick=()=>location.reload()});le("mute").onclick=()=>{ua=q.muted=!ua,Qi(),gt!=="boot"&&Di()};var Hl=n=>{let e=Ut()*100,t=0;for(;t<n.length-1&&e>=n[t];)e-=n[t++];return Ss[t]};function mg(){let n=Nd[q.crate],e=!1;if(q.crate==="street"&&q.free>0)q.free--,e=!0;else if(q.coins>=n.price)q.coins-=n.price;else return;let t=Hl(n.o),i=bs.filter(c=>c.rar===t);e&&(i=i.filter(c=>!q.own[c.id])),i.length||(i=bs.filter(c=>!q.own[c.id]&&c.rar!=="legend"&&c.rar!=="mythic"));let s=Bl(i).id,r;if(!q.own[s])q.own[s]=1,r="New mascot",q.team.length<3&&q.team.push(s);else if(q.own[s]<5)q.own[s]++,r=`Up to level ${q.own[s]}`;else{let c=n.price/2;q.coins+=c,r=`Already level 5, so you get ${c} coins back`}Qi();let o=ha?10:34,a=Array.from({length:o+8},()=>Bl(bs.filter(c=>c.rar===Hl(n.o))||bs)?.id||"nugget");a[o]=s,le("strip").innerHTML=a.map(c=>Gl(c,`style="--c:${Ri[Dn[c].rar][1]}"`)).join(""),le("strip").style.transform="translateX(0)",le("reel").hidden=!1,Xe={id:s,msg:r,st:"spin",t:0,d:ha?1:3.6,end:o*100+46+(Ut()-.5)*60,c:0},wu(),Di()}function rb(){let n=Ss.indexOf(Dn[Xe.id].rar);Xe.st="done",bn("reveal");for(let e=0;e<34;e++)At.n.emit(_i+(Ut()-.5)*1.4,.2+Ut()*3,.2,{c:[.86,.86,.84],al:.55,vz:2.4+Ut()*2,v:1,life:1.5,s0:.3,s1:1.5,drag:1.6});n>1&&At.spark(_i,2,.5,n>3?[4,.5,.9]:n>2?[4,2.4,.6]:[2.4,.9,3],50+n*20,6),n>3&&(At.ring(_i,.8,[.9,.5,.55]),setTimeout(()=>{gt==="reveal"&&At.spark(_i,3,1.5,[4,2.4,.6],80,8)},500)),Us=.2+n*.28,sr=n>3?.6:.25,St.crate(),St.win(n),le("again").focus({preventScroll:!0})}le("gl").onclick=()=>{Xe&&Xe.st==="spin"&&(Xe.t=Math.max(Xe.t,Xe.d-.35))};var gg={solo:[["W A S D or arrows","Move anywhere on the court"],["J or Z","Hold to shoot, release in the green. Close to the hoop it dunks. Steals on defence"],["I, V or Shift","Dribble move. Hold a direction: sideways crosses over, at the hoop spins, away steps back, none hesitates"],["Space","Jump: block and rebound"],["K or X","Pass towards where you point, or switch player"],["L or C","Use your power"]],duo:[["Blue: W A S D","Move. Space jumps"],["F, G, H, E","Shoot or steal, pass, power, dribble move"],["Red: arrows","Move. Right Shift jumps"],[", . / M","Shoot or steal, pass, power, dribble move"]]},ob=[["Stick","Move anywhere"],["Shoot","Hold, release in the green. Close to the hoop it dunks"],["Dribble","Beat your defender. The stick picks the move"],["Steal","Same button as Shoot when you are defending"],["Power","Tap when the button is full"]],Lg=()=>document.body.classList.contains("touch");function Dg(){for(let n of["panel","head","credit","shade","reel"])le(n).hidden=!0;le("hud").hidden=!1,or[0]={},or[1]={},document.activeElement?.blur()}function xg(){let n=q.team.slice(0,q.size),e=bs.filter(r=>!n.includes(r.id)),t=[],i={star:[8,28,34,24,6],pro:[30,40,20,9,1]}[q.foe]||[60,30,8,2];for(;t.length<q.size;){let r=Hl(i),o=e.filter(a=>a.rar===r&&!t.includes(a.id));o.length&&t.push(Bl(o).id)}gt="match",Dg();let s=q.foe==="friend";Ke=nd({teams:[n.map(r=>({id:r,lvl:q.own[r]||1,load:q.load})),t.map(r=>({id:r,lvl:s?2:co[q.foe].lvl,load:y0(s?3:co[q.foe].lvl)}))],foe:q.foe,len:q.len,ctl:[or[0],s?or[1]:null]}),Wd(Ke),du=0,le("bPass").hidden=q.size<2,le("padR").hidden=s,(q.seen!==2||s)&&(q.seen=2,Qi(),Vl("How to play","Tip off"))}var Bd=["Paused","Keep playing"];function Vl(n="Paused",e="Keep playing"){if(!Ke)return;Ki=!0,Bd=[n,e];let t=Ke.teams.map(i=>i.map(s=>`<b>${s.m.name}</b>: ${s.m.pow.toLowerCase()}`).join("<br>"));le("overB").innerHTML=`<h2>${Je?"Menu":n}</h2><div class="keysl">${(!Je&&q.foe==="friend"?gg.duo:Lg()?ob:gg.solo).map(i=>`<b>${i[0]}</b><span>${i[1]}</span>`).join("")}</div><p>Blue, scoring to the right<br>${t[0]}</p><p>Red, scoring to the left<br>${t[1]}</p><button class="go" id="res">${e}</button><div class="two"><button class="alt" id="pset">Settings</button><button class="alt" id="quit">Leave match</button></div>`,le("over").hidden=!1,le("res").onclick=zd,le("pset").onclick=()=>{St.click(),xo()},le("quit").onclick=()=>{zd();let i=Je;Ol(),i?(hn.emit("leave"),Ni=null,bn("online")):bn("play")},le("res").focus()}function zd(){Fs=!1,le("over").classList.remove("clear"),le("over").hidden=!0,Ki=!1;for(let n of or)for(let e in n)delete n[e];document.activeElement?.blur()}function Ol(){Fs=!1,le("over").classList.remove("clear"),Ke=null,Je=null,Mu(Ds),Gd=[]}function ab(){let[n,e]=Ke.score,t=n>e,i=q.foe==="friend",s=L0(Ke),r=i?0:Ke.teams[0].reduce((a,c)=>a+c.flair,0),o=i?40:Math.round(Ke.D.win*(t?1:.4)+n*4)+r;q.coins+=o,i||(t?q.w++:q.l++),Qi(),_n={sc:[n,e],style:r,won:t,fr:i,earn:o,win:t?0:1,mvp:{id:s.m.id,pts:s.pts,blk:s.blk,ste:s.ste,ank:s.ank},ids:Ke.teams[t?0:1].map(a=>a.m.id)},Ol(),t&&St.win(3),Us=t?1:0,bn("result")}le("pause").onclick=()=>Vl();addEventListener("blur",()=>{or.forEach((n,e)=>{for(let t in n)(t.startsWith("d_")||t==="jump")&&(n[t]=!1);Ke&&Su(e,0,0)})});document.addEventListener("visibilitychange",()=>{document.hidden&&Ke&&!Ki&&!Je&&Vl()});var hn=null,Ni=null,Nr="",bu=0,lb=(n,e,t)=>hn.volatile?hn.emit("k",n,e?1:0,t):0;function cb(){if(hn)return;hn=window.io({transports:["websocket","polling"]});let n=()=>{if(gt==="online"){let e=document.activeElement?.id;Di(),e&&le(e)?.focus()}};hn.on("connect",()=>{Nr="",n()}),hn.on("disconnect",()=>{Ni=null,Nr="Lost the connection to the server. Trying again.",Je?(Ol(),le("over").hidden=!0,Ki=!1,bn("online")):n()}),hn.on("connect_error",()=>{Nr="The game server is not answering. Trying again.",n()}),hn.on("err",e=>{Nr=e,n()}),hn.on("room",e=>{Ni=e,Nr="",n()}),hn.on("begin",e=>{gt="match",Xe=null,Dg(),Fs=!1,le("over").classList.remove("clear"),le("over").hidden=!0,Ki=!1,Ke=nd({teams:e.teams,foe:"pro",len:e.len}),Ke.ev=[],Je={you:e.you,buf:[],px:null},Wd(Ke,!0),le("bPass").hidden=e.teams[0].length<2,le("padR").hidden=!1}),hn.on("s",e=>{if(!Je||!Ke)return;e.at=performance.now(),Je.buf.push(e),Je.buf.length>30&&Je.buf.shift();let t=e.ev;e.ev=[],Ke.ev.push(...t)}),hn.on("end",e=>{if(!Je)return;let t=Ke.pl[Je.you],i=e.sc[t.team]>e.sc[1-t.team],s=Math.round((i?180:70)+e.sc[t.team]*3),r=e.sc[0]>e.sc[1]?0:1;q.coins+=s,i?q.w++:q.l++,Qi(),_n={online:1,sc:e.sc,won:i,win:r,earn:s,mvp:e.mvp,ids:Ke.teams[r].map(o=>o.m.id)},Ol(),le("over").hidden=!0,Ki=!1,Us=i?1:0,i&&St.win(3),bn("result")}),hn.on("closed",e=>{Ni=null,Nr=e,Je?(Ol(),bn("online")):n()})}function hb(n){let e=Je.buf;if(!e.length)return;let t=performance.now()-80,i=e.length-1;for(;i>0&&e[i].at>t;)i--;let s=e[i],r=e[i+1]||s,o=r===s?0:wn((t-s.at)/Math.max(1,r.at-s.at),0,1),a=e[e.length-1];D0(Ke,o>.5?r:s),Ke.pl.forEach((M,v)=>{let w=s.p[v],E=r.p[v];Math.hypot(E[0]-w[0],E[2]-w[2])>7||(M.x=Ft(w[0],E[0],o),M.y=Ft(w[1],E[1],o),M.z=Ft(w[2],E[2],o));let S=Ft(w[6],E[6],o),C=Ft(w[7],E[7],o),b=Math.hypot(S,C)||1;M.dx=S/b,M.dz=C/b,w[14]&&E[14]&&w[14][0]===E[14][0]&&(M.dunk.t=Ft(w[14][1],E[14][1],o)),w[15]&&E[15]&&w[15][1]<=E[15][1]&&M.mv&&(M.mv.t=Ft(w[15][1],E[15][1],o)),w[11]&&E[11]&&(M.chT=Ft(w[12],E[12],o)),w[19]<=E[19]&&(M.dr=Ft(w[19],E[19],o))}),Math.hypot(r.b[0]-s.b[0],r.b[2]-s.b[2])<3&&(Ke.b.x=Ft(s.b[0],r.b[0],o),Ke.b.y=Ft(s.b[1],r.b[1],o),Ke.b.z=Ft(s.b[2],r.b[2],o));let c=Ke.pl[Je.you],l=or[0],h=a.p[Je.you],u=Ke.ph==="play"&&!c.stun&&!c.dunk&&!c.mv&&!c.hold&&!(c.beat>0)&&!c.fx.slide&&!c.fx.ram&&!(c.fx.leaf>0)&&!(c.fx.snat>0)&&!(c.fx.push>0);if(c.ch&&l.act&&bu&&(c.chT=(performance.now()-bu)/1e3),Je.px==null||!u||Math.hypot(Je.px-h[0],Je.pz-h[2])>2.4){Je.px=c.x,Je.pz=c.z,Je.vx=c.vx,Je.vz=c.vz;return}let f=(4.7+c.m.st[0]*.33+.33)*(Ke.b.own===c?.93:1)*(c.ch?.12:1)*(c.ink?.3:1),d=(c.gnd?44:9)*n,p=(l.mx||0)*f-Je.vx,y=(l.mz||0)*f-Je.vz,g=Math.hypot(p,y)||1,m=Math.min(1,d/g);Je.vx+=p*m,Je.vz+=y*m,Je.px=wn(Je.px+Je.vx*n,-Pi,Pi),Je.pz=wn(Je.pz+Je.vz*n,-hi,hi);let x=1-Math.exp(-5*n);Je.px+=(h[0]+h[3]*.05-Je.px)*x,Je.pz+=(h[2]+h[5]*.05-Je.pz)*x,c.x=Je.px,c.z=Je.pz,c.vx=Je.vx,c.vz=Je.vz}function ub(n){cb();let e=Nr?`<p class="err">${Ul(Nr)}</p>`:"";if(!Object.keys(q.own).length){n.innerHTML=`<h2>Play real people</h2><p>You need a mascot first. You have ${q.free} free crates waiting.</p><button class="go" id="first">Go to the crates</button>`,le("first").onclick=()=>bn("crates");return}if(Ni){let r=Ni,o=a=>Array.from({length:r.size},(c,l)=>{let h=r.players.filter(u=>u.team===a)[l];return`<div style="--c:${a?"#b3222c":"#1c4aa8"}">${h?Gl(h.id):""}<span>${h?Ul(h.name)+(h.you?" (you)":""):"Open spot"}<small>${h?Dn[h.id].name:"computer fills in"}</small></span></div>`}).join("");n.innerHTML=`${e}<h2>${r.pub?"Finding players":"Private room"}</h2>${r.pub?"":`<p>Send friends this code:</p><p class="cn code">${r.code}</p>`}<div class="slots"><div style="all:unset;display:grid;gap:8px;align-content:start">${o(0)}</div><div style="all:unset;display:grid;gap:8px;align-content:start">${o(1)}</div></div>${r.starts!=null?`<p><b>Tip-off in <span id="cd">${r.starts}</span> seconds.</b></p>`:""}${r.host?`<button class="go" id="ns">${r.players.length<r.size*2?"Start with computer players":"Start the game"}</button>`:"<p>Waiting for the host to start.</p>"}<div class="two"><button class="alt" id="sw">Switch side</button><button class="alt" id="lv">Leave</button></div><p class="note">You play as your starter. Change it in the Locker.</p>`,r.host&&(le("ns").onclick=()=>hn.emit("start")),le("sw").onclick=()=>hn.emit("side"),le("lv").onclick=()=>{hn.emit("leave"),Ni=null,Di()};return}let t=hn.connected;n.innerHTML=`${e}<h2>Play real people</h2><label for="nick">Your name</label><input id="nick" maxlength="14" autocomplete="nickname" value="${Ul(q.name)}" placeholder="Player">${xu("osize","Game size",[[1,"1 v 1"],[2,"2 v 2"],[3,"3 v 3"]],q.osize)}<button class="go" id="quick" ${t?"":"disabled"}>${t?"Find a game":"Connecting"}</button><button class="alt" id="mk" style="margin:10px 0 14px" ${t?"":"disabled"}>Make a private room</button><label for="jc">Have a room code?</label><div class="join"><input id="jc" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="Code"><button class="alt" id="jn" ${t?"":"disabled"}>Join</button></div>`;let i=()=>(q.name=le("nick").value.trim().slice(0,14),Qi(),{name:q.name,id:q.team[0],size:q.osize,load:q.load});le("nick").onchange=i,Tg(n),le("quick").onclick=()=>hn.emit("quick",i()),le("mk").onclick=()=>hn.emit("create",i());let s=()=>hn.emit("join",{...i(),code:le("jc").value});le("jn").onclick=s,le("jc").onkeydown=r=>r.key==="Enter"&&s()}setInterval(()=>{let n=le("cd");n&&Ni&&Ni.starts>0&&(n.textContent=--Ni.starts)},1e3);var fb={KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",Space:"jump",KeyJ:"act",KeyZ:"act",KeyK:"pass",KeyX:"pass",KeyL:"power",KeyC:"power",KeyI:"dr",KeyV:"dr",ShiftLeft:"dr",ShiftRight:"dr"},db=[{KeyA:"l",KeyD:"r",KeyW:"u",KeyS:"d",Space:"jump",KeyF:"act",KeyG:"pass",KeyH:"power",KeyE:"dr"},{ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d",ShiftRight:"jump",Comma:"act",Period:"pass",Slash:"power",KeyM:"dr"}];function Su(n,e,t){let i=Math.hypot(e,t),s=or[n];if(i>1&&(e/=i,t/=i),i<.18&&(e=t=0),s.mx=e,s.mz=t,Je){let r=Math.round(e*20)/20,o=Math.round(t*20)/20;(r!==Je.sx||o!==Je.sz)&&(Je.sx=r,Je.sz=o,hn.emit("m",r,o))}}function Hd(n,e,t){let i=or[n];if("lrud".includes(e)){i["d_"+e]=t,Su(n,(i.d_r?1:0)-(i.d_l?1:0),(i.d_d?1:0)-(i.d_u?1:0));return}let s=i[e];if(!Je)return P0(i,e,t);i[e]=t,!!s!=!!t&&(e==="act"&&t&&(bu=performance.now()),lb(e,t,e==="act"&&!t?Math.round(performance.now()-bu)/1e3:void 0))}function Ng(n,e){if(!(!Ke||n.ctrlKey||n.metaKey||Fs)){if(e&&(n.code==="Escape"||n.code==="KeyP")){n.preventDefault(),Ki?zd():Vl();return}Ki||((!Je&&q.foe==="friend"?db:[fb]).forEach((t,i)=>{let s=t[n.code];s&&(n.preventDefault(),n.repeat||Hd(i,s,e))}),e&&Lg()&&Xd(!1))}}addEventListener("keydown",n=>Ng(n,!0));addEventListener("keyup",n=>Ng(n,!1));var Xd=n=>{document.body.classList.toggle("touch",n),document.body.classList.toggle("keys",!n)};Xd(matchMedia("(pointer:coarse)").matches);addEventListener("touchstart",()=>Xd(!0),{passive:!0});Object.entries({bJump:"jump",bShoot:"act",bPass:"pass",bPower:"power",bDr:"dr"}).forEach(([n,e])=>{let t=le(n),i=()=>{t.classList.remove("dn"),Hd(0,e,!1)};t.tabIndex=-1,t.addEventListener("pointerdown",s=>{s.preventDefault(),t.classList.add("dn");try{t.setPointerCapture(s.pointerId)}catch{}Hd(0,e,!0)}),["pointerup","pointercancel","lostpointercapture"].forEach(s=>t.addEventListener(s,i)),t.addEventListener("contextmenu",s=>s.preventDefault())});{let n=le("padL"),e=le("knob"),t=!1,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,c=(r.clientX-o.left-a)/a*1.35,l=(r.clientY-o.top-a)/a*1.35,h=Math.hypot(c,l);h>1&&(c/=h,l/=h),e.style.transform=`translate(${c*a*.62}px,${l*a*.62}px)`,Su(0,c,l)},s=()=>{t=!1,e.style.transform="",Su(0,0,0)};n.addEventListener("pointerdown",r=>{r.preventDefault(),t=!0;try{n.setPointerCapture(r.pointerId)}catch{}i(r)}),n.addEventListener("pointermove",r=>t&&i(r)),["pointerup","pointercancel","lostpointercapture"].forEach(r=>n.addEventListener(r,s)),n.addEventListener("contextmenu",r=>r.preventDefault())}async function vg(n){try{Ud(JSON.parse(localStorage.getItem("mascotball-v2")))}catch{}Ud(n&&n.sv),ua=q.muted,et={...Fl,...q.opt||{}},et.q=[0,1,2].includes(et.q)?et.q:Fl.q,et.scale=wn(+et.scale||Fl.scale,.5,2),et.vol=wn(+et.vol,0,1),et.cam=[0,1,2].includes(et.cam)?et.cam:0,Td.some(t=>t[0]===et.place)||(et.place="park");try{localStorage.getItem("mascotball-gfx")&&(et={...et,q:1,scale:_u?.6:1,auto:!0},$i(),kl(0))}catch{}Od(),await new Promise(t=>setTimeout(t,40)),await Promise.race([document.fonts?.load('800 40px "Barlow Condensed"').catch(()=>{}),new Promise(t=>setTimeout(t,1500))]);let e=new URLSearchParams(location.search).get("q");try{Xt=new lu(le("gl"),e?+e:et.q,et.scale,et.auto)}catch{le("body").innerHTML="<h2>3D is switched off</h2><p>Mascotball needs WebGL. Turn on hardware acceleration in your browser settings, or open this page in another browser.</p>";return}ca=new Oi,yn=new Wn(27,1,.5,400),yn.position.set(_i,1.8,12),gu=new Ja(1,3);{let t=gu.attributes.position;for(let i=0;i<t.count;i++){en.fromBufferAttribute(t,i);let s=Math.max(Math.abs(en.x),Math.abs(en.y),Math.abs(en.z)),r=1/Ft(1,s,.8)*(.95+.07*un(en.x*9+en.y*7)*un(en.z*8));t.setXYZ(i,en.x*r*.72,en.y*r*1.5,en.z*r*.62)}gu.computeVertexNormals()}Mg=Sn("#b8384a",.35,{clearcoat:.6}),ji=ng(Xt.gl,ca,Xt.q,et.place),Sg(),At=new hu(ca),sn=ig(ni),ir=new ft,Ds=new ft,ca.add(ir,Ds),ag(),addEventListener("resize",ag),window.io&&(le("t-online").hidden=!1),bn("play"),wg(1,!0),requestAnimationFrame(Eg),setTimeout(zM,600)}window.claude?.hot?.snapshot?.(()=>({sv:q}));window.mascotball={get M(){return Ke},get view(){return Xt},get room(){return Ni},get net(){return Je}};window.claude?.hot?.ready?window.claude.hot.ready(vg):vg(window.claude?.hot?.data??{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
