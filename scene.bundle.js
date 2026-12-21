(()=>{var H_=Object.defineProperty;var W_=(r,e,t)=>e in r?H_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Be=(r,e,t)=>W_(r,typeof e!="symbol"?e+"":e,t);var am=0,pf=1,lm=2;var La=1,cm=2,So=3,bn=0,li=1,wn=2,xs=0,Mo=1,ci=2,mf=3,gf=4,hm=5;var ys=100,um=101,fm=102,dm=103,pm=104,mm=200,gm=201,_m=202,vm=203,_f=204,vf=205,xm=206,ym=207,Sm=208,Mm=209,bm=210,wm=211,Tm=212,Am=213,Em=214,ac=0,lc=1,cc=2,lo=3,hc=4,uc=5,fc=6,dc=7,xf=0,Cm=1,Rm=2,Qn=0,yf=1,Sf=2,Mf=3,bf=4,wf=5,Tf=6,Af=7;var Ef=300,Ss=301,bo=302,Zc=303,Jc=304,pc=1e3,Xn=1001,mc=1002,gi=1003,Pm=1004;var Da=1005;var zi=1006,$c=1007;var yr=1008;var hn=1009,Cf=1010,Rf=1011,wo=1012,Kc=1013,Bn=1014,zn=1015,kn=1016,Qc=1017,jc=1018,Ms=1020,Pf=35902,If=35899,Lf=1021,Df=1022,Vn=1023,pr=1026,Sr=1027,Nf=1028,eh=1029,qr=1030,th=1031;var ih=1033,Na=33776,Fa=33777,Oa=33778,Ua=33779,nh=35840,rh=35841,sh=35842,oh=35843,ah=36196,lh=37492,ch=37496,hh=37488,uh=37489,Ba=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,_h=37812,vh=37813,xh=37814,yh=37815,Sh=37816,Mh=37817,bh=37818,wh=37819,Th=37820,Ah=37821,Eh=36492,Ch=36494,Rh=36495,Ph=36283,Ih=36284,za=36285,Lh=36286;var sa=2300,gc=2301,rc=2302,rf=2303,sf=2400,of=2401,af=2402;var Im=3200;var Dh=0,Lm=1,Mr="",Ui="srgb",oa="srgb-linear",aa="linear",St="srgb";var sc=7680;var Dm=519,Nm=512,Fm=513,Om=514,Ff=515,Um=516,Bm=517,Of=518,Uf=519,zm=35044;var Bf="300 es",Sn=2e3,la=2001;function X_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Y_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function co(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function km(){let r=co("canvas");return r.style.display="block",r}var Ap={},ho=null;function zf(...r){let e="THREE."+r.shift();ho?ho("log",e,...r):console.log(e,...r)}function Vm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ze(...r){r=Vm(r);let e="THREE."+r.shift();if(ho)ho("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function je(...r){r=Vm(r);let e="THREE."+r.shift();if(ho)ho("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ta(...r){let e=r.join(" ");e in Ap||(Ap[e]=!0,Ze(...r))}function Gm(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Hm={[ac]:ac,[cc]:fc,[hc]:hc,[lo]:uc,[lc]:lc,[fc]:cc,[dc]:dc,[uc]:lo},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ep=1234567,oo=Math.PI/180,uo=180/Math.PI;function bs(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ai[r&255]+Ai[r>>8&255]+Ai[r>>16&255]+Ai[r>>24&255]+"-"+Ai[e&255]+Ai[e>>8&255]+"-"+Ai[e>>16&15|64]+Ai[e>>24&255]+"-"+Ai[t&63|128]+Ai[t>>8&255]+"-"+Ai[t>>16&255]+Ai[t>>24&255]+Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function kf(r,e){return(r%e+e)%e}function q_(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Z_(r,e,t){return r!==e?(t-r)/(e-r):0}function ia(r,e,t){return(1-t)*r+t*e}function J_(r,e,t,i){return ia(r,e,1-Math.exp(-t*i))}function $_(r,e=1){return e-Math.abs(kf(r,e*2)-e)}function K_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Q_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function j_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ev(r,e){return r+Math.random()*(e-r)}function tv(r){return r*(.5-Math.random())}function iv(r){r!==void 0&&(Ep=r);let e=Ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nv(r){return r*oo}function rv(r){return r*uo}function sv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function ov(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Vf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function av(r,e,t,i,n){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),u=s((i-e)/2),p=o((i-e)/2);switch(n){case"XYX":r.set(a*h,l*d,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*u,a*c);break;case"YXY":r.set(l*u,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*u,a*h,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Gf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(r,e){if(e.constructor===Float32Array)return r;let t=Gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Xm(r,e){if(e.constructor===Float32Array)return r;let t=Gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var un={DEG2RAD:oo,RAD2DEG:uo,generateUUID:bs,clamp:ft,euclideanModulo:kf,mapLinear:q_,inverseLerp:Z_,lerp:ia,damp:J_,pingpong:$_,smoothstep:K_,smootherstep:Q_,randInt:j_,randFloat:ev,randFloatSpread:tv,seededRandom:iv,degToRad:nv,radToDeg:rv,isPowerOfTwo:sv,ceilPowerOfTwo:ov,floorPowerOfTwo:Vf,setQuaternionFromProperEuler:av,normalize:Xm,denormalize:Wm},Zf=class Zf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zf.prototype.isVector2=!0;var be=Zf,qn=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=s[o+0],u=s[o+1],p=s[o+2],g=s[o+3];if(d!==g||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*g;m<0&&(f=-f,u=-u,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);_=Math.sin(_*y)/S,a=Math.sin(a*y)/S,l=l*_+f*a,c=c*_+u*a,h=h*_+p*a,d=d*_+g*a}else{l=l*_+f*a,c=c*_+u*a,h=h*_+p*a,d=d*_+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],f=s[o+1],u=s[o+2],p=s[o+3];return e[t]=a*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-a*u,e[t+2]=c*p+h*u+a*f-l*d,e[t+3]=h*p-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),f=l(i/2),u=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-n)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+o)/u,this._z=(s+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(s-c)/u,this._x=(n+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-n)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jf=class Jf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-s*n),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jf.prototype.isVector3=!0;var z=Jf,Du=new z,Cp=new qn,$f=class $f{constructor(e,t,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],g=n[0],m=n[3],_=n[6],y=n[1],S=n[4],x=n[7],b=n[2],w=n[5],v=n[8];return s[0]=o*g+a*y+l*b,s[3]=o*m+a*S+l*w,s[6]=o*_+a*x+l*v,s[1]=c*g+h*y+d*b,s[4]=c*m+h*S+d*w,s[7]=c*_+h*x+d*v,s[2]=f*g+u*y+p*b,s[5]=f*m+u*S+p*w,s[8]=f*_+u*x+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*s,u=c*s-o*l,p=t*d+i*f+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(n*c-h*i)*g,e[2]=(a*i-n*o)*g,e[3]=f*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-a*t)*g,e[6]=u*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nu.makeScale(e,t)),this}rotate(e){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nu.makeRotation(-e)),this}translate(e,t){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$f.prototype.isMatrix3=!0;var tt=$f,Nu=new tt,Rp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lv(){let r={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(n.r=ao(n.r),n.g=ao(n.g),n.b=ao(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mr?aa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[oa]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),r}var gt=lv();function dr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ao(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ys,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ys===void 0&&(Ys=co("canvas")),Ys.width=e.width,Ys.height=e.height;let n=Ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cv=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Fu(n[o].image)):s.push(Fu(n[o]))}else s=Fu(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Fu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_c.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var hv=0,Ou=new z,ki=class r extends Yn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Xn,n=Xn,s=zi,o=yr,a=Vn,l=hn,c=r.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=bs(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pc:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pc:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=Ef;ki.DEFAULT_ANISOTROPY=1;var Kf=class Kf{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(u+1)/2,b=(_+1)/2,w=(h+f)/4,v=(d+g)/4,M=(p+m)/4;return S>x&&S>b?S<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(S),n=w/i,s=v/i):x>b?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=w/n,s=M/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=v/s,n=M/s),this.set(i,n,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kf.prototype.isVector4=!0;var kt=Kf,vc=class extends Yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ki({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ca=class extends ki{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends ki{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,n,s,o,a,l,c,h,d,f,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,h,d,f,u,p,g,m)}set(e,t,i,n,s,o,a,l,c,h,d,f,u,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=f,_[3]=u,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/qs.setFromMatrixColumn(e,0).length(),s=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*h,u=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,p=c*h,g=c*d;t[0]=f+g*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,p=c*h,g=c*d;t[0]=f-g*a,t[4]=-o*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-f*d,t[8]=p*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-g*d}else if(e.order==="XZY"){let f=o*l,u=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+g,t[5]=o*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uv,e,fv)}lookAt(e,t,i){let n=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Fr.crossVectors(i,sn),Fr.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Fr.crossVectors(i,sn)),Fr.normalize(),Rl.crossVectors(sn,Fr),n[0]=Fr.x,n[4]=Rl.x,n[8]=sn.x,n[1]=Fr.y,n[5]=Rl.y,n[9]=sn.y,n[2]=Fr.z,n[6]=Rl.z,n[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],S=i[7],x=i[11],b=i[15],w=n[0],v=n[4],M=n[8],P=n[12],E=n[1],L=n[5],N=n[9],G=n[13],I=n[2],V=n[6],H=n[10],U=n[14],j=n[3],k=n[7],C=n[11],q=n[15];return s[0]=o*w+a*E+l*I+c*j,s[4]=o*v+a*L+l*V+c*k,s[8]=o*M+a*N+l*H+c*C,s[12]=o*P+a*G+l*U+c*q,s[1]=h*w+d*E+f*I+u*j,s[5]=h*v+d*L+f*V+u*k,s[9]=h*M+d*N+f*H+u*C,s[13]=h*P+d*G+f*U+u*q,s[2]=p*w+g*E+m*I+_*j,s[6]=p*v+g*L+m*V+_*k,s[10]=p*M+g*N+m*H+_*C,s[14]=p*P+g*G+m*U+_*q,s[3]=y*w+S*E+x*I+b*j,s[7]=y*v+S*L+x*V+b*k,s[11]=y*M+S*N+x*H+b*C,s[15]=y*P+S*G+x*U+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],g=e[7],m=e[11],_=e[15],y=l*u-c*f,S=a*u-c*d,x=a*f-l*d,b=o*u-c*h,w=o*f-l*h,v=o*d-a*h;return t*(g*y-m*S+_*x)-i*(p*y-m*b+_*w)+n*(p*S-g*b+_*v)-s*(p*x-g*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],g=e[13],m=e[14],_=e[15],y=t*a-i*o,S=t*l-n*o,x=t*c-s*o,b=i*l-n*a,w=i*c-s*a,v=n*c-s*l,M=h*g-d*p,P=h*m-f*p,E=h*_-u*p,L=d*m-f*g,N=d*_-u*g,G=f*_-u*m,I=y*G-S*N+x*L+b*E-w*P+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(a*G-l*N+c*L)*V,e[1]=(n*N-i*G-s*L)*V,e[2]=(g*v-m*w+_*b)*V,e[3]=(f*w-d*v-u*b)*V,e[4]=(l*E-o*G-c*P)*V,e[5]=(t*G-n*E+s*P)*V,e[6]=(m*x-p*v-_*S)*V,e[7]=(h*v-f*x+u*S)*V,e[8]=(o*N-a*E+c*M)*V,e[9]=(i*E-t*N-s*M)*V,e[10]=(p*w-g*x+_*y)*V,e[11]=(d*x-h*w-u*y)*V,e[12]=(a*P-o*L-l*M)*V,e[13]=(t*L-i*P+n*M)*V,e[14]=(g*S-p*b-m*y)*V,e[15]=(h*b-d*S+f*y)*V,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,f=s*c,u=s*h,p=s*d,g=o*h,m=o*d,_=a*d,y=l*c,S=l*h,x=l*d,b=i.x,w=i.y,v=i.z;return n[0]=(1-(g+_))*b,n[1]=(u+x)*b,n[2]=(p-S)*b,n[3]=0,n[4]=(u-x)*w,n[5]=(1-(f+_))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(p+S)*v,n[9]=(m-y)*v,n[10]=(1-(f+g))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=qs.set(n[0],n[1],n[2]).length(),a=qs.set(n[4],n[5],n[6]).length(),l=qs.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Dn.copy(this);let c=1/o,h=1/a,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,o,a=Sn,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-n),f=(t+e)/(t-e),u=(i+n)/(i-n),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Sn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===la)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=Sn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-n),f=-(t+e)/(t-e),u=-(i+n)/(i-n),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Sn)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===la)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var Lt=qc,qs=new z,Dn=new Lt,uv=new z(0,0,0),fv=new z(1,1,1),Fr=new z,Rl=new z,sn=new z,Ip=new Lt,Lp=new qn,kr=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ip,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,Dp=new z,Zs=new qn,lr=new Lt,Pl=new z,Jo=new z,pv=new z,mv=new qn,Np=new z(1,0,0),Fp=new z(0,1,0),Op=new z(0,0,1),Up={type:"added"},gv={type:"removed"},Js={type:"childadded",child:null},Uu={type:"childremoved",child:null},Ji=class r extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new z,t=new kr,i=new qn,n=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Lt},normalMatrix:{value:new tt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Jo,Pl,this.up):lr.lookAt(Pl,Jo,this.up),this.quaternion.setFromRotationMatrix(lr),n&&(lr.extractRotation(n.matrixWorld),Zs.setFromRotationMatrix(lr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),Js.child=e,this.dispatchEvent(Js),Js.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ji.DEFAULT_UP=new z(0,1,0);Ji.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ji.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends Ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Bu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=gt.workingColorSpace){if(e=kf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bu(o,s,e+1/3),this.g=Bu(o,s,e),this.b=Bu(o,s,e-1/3)}return gt.colorSpaceToWorking(this,n),this}setStyle(e,t=Ui){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ui){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return gt.workingToColorSpace(Ei.copy(this),e),Math.round(ft(Ei.r*255,0,255))*65536+Math.round(ft(Ei.g*255,0,255))*256+Math.round(ft(Ei.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Ei.copy(this),t);let i=Ei.r,n=Ei.g,s=Ei.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=Ui){gt.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,i=Ei.g,n=Ei.b;return e!==Ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Il);let i=ia(Or.h,Il.h,t),n=ia(Or.s,Il.s,t),s=ia(Or.l,Il.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new it;it.NAMES=Ym;var ua=class extends Ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new z,cr=new z,zu=new z,hr=new z,$s=new z,Ks=new z,Bp=new z,ku=new z,Vu=new z,Gu=new z,Hu=new kt,Wu=new kt,Xu=new kt,Un=class r{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Nn.subVectors(e,t),n.cross(Nn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Nn.subVectors(n,t),cr.subVectors(i,t),zu.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(cr),l=Nn.dot(zu),c=cr.dot(cr),h=cr.dot(zu),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-u-p,p,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(o,hr.y),l.addScaledVector(a,hr.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Hu.setScalar(0),Wu.setScalar(0),Xu.setScalar(0),Hu.fromBufferAttribute(e,t),Wu.fromBufferAttribute(e,i),Xu.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Hu,s.x),o.addScaledVector(Wu,s.y),o.addScaledVector(Xu,s.z),o}static isFrontFacing(e,t,i,n){return Nn.subVectors(i,t),cr.subVectors(e,t),Nn.cross(cr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Nn.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;$s.subVectors(n,i),Ks.subVectors(s,i),ku.subVectors(e,i);let l=$s.dot(ku),c=Ks.dot(ku);if(l<=0&&c<=0)return t.copy(i);Vu.subVectors(e,n);let h=$s.dot(Vu),d=Ks.dot(Vu);if(h>=0&&d<=h)return t.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector($s,o);Gu.subVectors(e,s);let u=$s.dot(Gu),p=Ks.dot(Gu);if(p>=0&&u<=p)return t.copy(s);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ks,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Bp.subVectors(s,n),a=(d-h)/(d-h+(u-p)),t.copy(n).addScaledVector(Bp,a);let _=1/(m+g+f);return o=g*_,a=f*_,t.copy(i).addScaledVector($s,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Dl.subVectors(this.max,$o),Qs.subVectors(e.a,$o),js.subVectors(e.b,$o),eo.subVectors(e.c,$o),Ur.subVectors(js,Qs),Br.subVectors(eo,js),hs.subVectors(Qs,eo);let t=[0,-Ur.z,Ur.y,0,-Br.z,Br.y,0,-hs.z,hs.y,Ur.z,0,-Ur.x,Br.z,0,-Br.x,hs.z,0,-hs.x,-Ur.y,Ur.x,0,-Br.y,Br.x,0,-hs.y,hs.x,0];return!Yu(t,Qs,js,eo,Dl)||(t=[1,0,0,0,1,0,0,0,1],!Yu(t,Qs,js,eo,Dl))?!1:(Nl.crossVectors(Ur,Br),t=[Nl.x,Nl.y,Nl.z],Yu(t,Qs,js,eo,Dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,Ll=new Vr,Qs=new z,js=new z,eo=new z,Ur=new z,Br=new z,hs=new z,$o=new z,Dl=new z,Nl=new z,us=new z;function Yu(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){us.fromArray(r,s);let a=n.x*Math.abs(us.x)+n.y*Math.abs(us.y)+n.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ti=new z,Fl=new be,vv=0,bt=class extends Yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zm,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Gf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix3(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xm(e,this.array)}};var fa=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xv=new Vr,Ko=new z,qu=new z,Gr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xv.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ko,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(qu)),this.expandByPoint(Ko.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yv=0,yn=new Lt,Zu=new Ji,to=new z,on=new Vr,Qo=new Vr,mi=new z,$t=class r extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X_(e)?da:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,i){return yn.makeTranslation(e,t,i),this.applyMatrix4(yn),this}scale(e,t,i){return yn.makeScale(e,t,i),this.applyMatrix4(yn),this}lookAt(e){return Zu.lookAt(e),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(mi.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(mi),mi.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(mi)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(mi.addVectors(on.min,Qo.min),on.expandByPoint(mi),mi.addVectors(on.max,Qo.max),on.expandByPoint(mi)):(on.expandByPoint(Qo.min),on.expandByPoint(Qo.max))}on.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)mi.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(mi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mi.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(e,c),mi.add(to)),n=Math.max(n,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new z,l[P]=new z;let h=new z,d=new z,f=new z,u=new be,p=new be,g=new be,m=new z,_=new z;function y(P,E,L){c[P]=c[E]=c[L]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,L),u.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,L),d.sub(h),f.sub(h),p.sub(u),g.sub(u);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(N),_.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(N),a[P].add(m),a[E].add(m),a[L].add(m),l[P].add(_),l[E].add(_),l[L].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,E=S.length;P<E;++P){let L=S[P],N=L.start,G=L.count;for(let I=N,V=N+G;I<V;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new z,b=new z,w=new z,v=new z;function M(P){w.fromBufferAttribute(n,P),v.copy(w);let E=a[P];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),b.crossVectors(v,E);let N=b.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,N)}for(let P=0,E=i.count;P<E;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let _=0;_<h;_++)f[p++]=c[u++]}return new bt(f,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ju=new z,Sv=new z,Mv=new tt,On=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ju.subVectors(i,t).cross(Sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Ju),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mv.getNormalMatrix(e),n=this.coplanarPoint(Ju).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bv=0,Zn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Mo,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=vf,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new On().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fr=new z,$u=new z,Ol=new z,Ul=new z,mo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){$u.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Ul.copy(this.origin).sub($u);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ol),a=Ul.dot(this.direction),l=-Ul.dot(Ol),c=Ul.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy($u).addScaledVector(Ol,f),u}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),n=fr.dot(fr)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=i.x-o.x,y=i.y-o.y,S=i.z-o.z,x=Math.abs(l),b=Math.abs(c),w=Math.abs(h),v,M,P,E,L,N,G,I,V,H,U,j;if(x>=b&&x>=w?(P=l,N=d,V=p,j=_,l>=0?(v=c,M=h,E=f,L=u,G=g,I=m,H=y,U=S):(v=h,M=c,E=u,L=f,G=m,I=g,H=S,U=y)):b>=w?(P=c,N=f,V=g,j=y,c>=0?(v=h,M=l,E=u,L=d,G=m,I=p,H=S,U=_):(v=l,M=h,E=d,L=u,G=p,I=m,H=_,U=S)):(P=h,N=u,V=m,j=S,h>=0?(v=l,M=c,E=d,L=f,G=p,I=g,H=_,U=y):(v=c,M=l,E=f,L=d,G=g,I=p,H=y,U=_)),P===0)return null;let k=v/P,C=M/P,q=1/P,we=E-k*N,ze=L-C*N,J=G-k*V,fe=I-C*V,Te=H-k*j,Pe=U-C*j,me=Te*fe-Pe*J,De=we*Pe-ze*Te,ve=J*ze-fe*we;if(n){if(me<0||De<0||ve<0)return null}else if((me<0||De<0||ve<0)&&(me>0||De>0||ve>0))return null;let oe=me+De+ve;if(oe===0)return null;let Ue=q*(me*N+De*V+ve*j);return(oe>0?Ue<0:Ue>0)?null:this.at(Ue/oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zp=new Lt,fs=new mo,Bl=new Gr,kp=new z,zl=new z,kl=new z,Vl=new z,Ku=new z,Gl=new z,Vp=new z,Hl=new z,Dt=class extends Ji{constructor(e=new $t,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(s&&a){Gl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Ku.fromBufferAttribute(d,e),o?Gl.addScaledVector(Ku,h):Gl.addScaledVector(Ku.sub(t),h))}t.add(Gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(Bl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Bl,kp)===null||fs.origin.distanceToSquared(kp)>(e.far-e.near)**2))&&(zp.copy(s).invert(),fs.copy(e.ray).applyMatrix4(zp),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,b=S;x<b;x+=3){let w=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);n=Wl(this,_,e,i,c,h,d,w,v,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let y=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);n=Wl(this,o,e,i,c,h,d,y,S,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,b=S;x<b;x+=3){let w=x,v=x+1,M=x+2;n=Wl(this,_,e,i,c,h,d,w,v,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let y=m,S=m+1,x=m+2;n=Wl(this,o,e,i,c,h,d,y,S,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function wv(r,e,t,i,n,s,o,a){let l;if(e.side===li?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,e.side===bn,a),l===null)return null;Hl.copy(a),Hl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:r}}function Wl(r,e,t,i,n,s,o,a,l,c){r.getVertexPosition(a,zl),r.getVertexPosition(l,kl),r.getVertexPosition(c,Vl);let h=wv(r,e,t,i,zl,kl,Vl,Vp);if(h){let d=new z;Un.getBarycoord(Vp,zl,kl,Vl,d),n&&(h.uv=Un.getInterpolatedAttribute(n,a,l,c,d,new be)),s&&(h.uv1=Un.getInterpolatedAttribute(s,a,l,c,d,new be)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Un.getNormal(zl,kl,Vl,f.normal),h.face=f,h.barycoord=d}return h}var yc=class extends ki{constructor(e=null,t=1,i=1,n,s,o,a,l,c=gi,h=gi,d,f){super(null,o,a,l,c,h,n,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new Gr,Tv=new be(.5,.5),Xl=new z,gs=class{constructor(e=new On,t=new On,i=new On,n=new On,s=new On,o=new On){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sn,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],g=s[9],m=s[10],_=s[11],y=s[12],S=s[13],x=s[14],b=s[15];if(n[0].setComponents(c-o,u-h,_-p,b-y).normalize(),n[1].setComponents(c+o,u+h,_+p,b+y).normalize(),n[2].setComponents(c+a,u+d,_+g,b+S).normalize(),n[3].setComponents(c-a,u-d,_-g,b-S).normalize(),i)n[4].setComponents(l,f,m,x).normalize(),n[5].setComponents(c-l,u-f,_-m,b-x).normalize();else if(n[4].setComponents(c-l,u-f,_-m,b-x).normalize(),t===Sn)n[5].setComponents(c+l,u+f,_+m,b+x).normalize();else if(t===la)n[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Tv.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Xl.x=n.normal.x>0?e.max.x:e.min.x,Xl.y=n.normal.y>0?e.max.y:e.min.y,Xl.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new Lt,Sc=class r{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Gp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new gs),i[n].setFromProjectionMatrix(Gp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new gs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var mr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new z,bc=new z,Hp=new Lt,jo=new mo,Yl=new Gr,Qu=new z,Wp=new z,wc=class extends Ji{constructor(e=new $t,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Mc.fromBufferAttribute(t,n-1),bc.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Mc.distanceTo(bc);e.setAttribute("lineDistance",new zt(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(n),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;Hp.copy(n).invert(),jo.copy(e.ray).applyMatrix4(Hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,m=p-1;g<m;g+=c){let _=h.getX(g),y=h.getX(g+1),S=ql(this,e,jo,l,_,y,g);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),_=ql(this,e,jo,l,g,m,p-1);_&&t.push(_)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,m=p-1;g<m;g+=c){let _=ql(this,e,jo,l,g,g+1,g);_&&t.push(_)}if(this.isLineLoop){let g=ql(this,e,jo,l,p-1,u,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ql(r,e,t,i,n,s,o){let a=r.geometry.attributes.position;if(Mc.fromBufferAttribute(a,n),bc.fromBufferAttribute(a,s),t.distanceSqToSegment(Mc,bc,Qu,Wp)>i)return;Qu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Qu);if(!(c<e.near||c>e.far))return{distance:c,point:Wp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Xp=new z,Yp=new z,Jn=class extends wc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Xp.fromBufferAttribute(t,n),Yp.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Xp.distanceTo(Yp);e.setAttribute("lineDistance",new zt(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tc=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qp=new Lt,lf=new mo,Zl=new Gr,Jl=new z,gr=class extends Ji{constructor(e=new $t,t=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(n),Zl.radius+=s,e.ray.intersectsSphere(Zl)===!1)return;qp.copy(n).invert(),lf.copy(e.ray).applyMatrix4(qp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,g=u;p<g;p++){let m=c.getX(p);Jl.fromBufferAttribute(d,m),Zp(Jl,m,l,n,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,g=u;p<g;p++)Jl.fromBufferAttribute(d,p),Zp(Jl,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zp(r,e,t,i,n,s,o){let a=lf.distanceSqToPoint(r);if(a<t){let l=new z;lf.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends ki{constructor(e=[],t=Ss,i,n,s,o,a,l,c,h){super(e,t,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var _r=class extends ki{constructor(e,t,i=Bn,n,s,o,a=gi,l=gi,c,h=pr,d=1){if(h!==pr&&h!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends _r{constructor(e,t=Bn,i=Ss,n,s,o=gi,a=gi,l,c=pr){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends ki{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},go=class r extends $t{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,n,o,2),p("x","z","y",1,-1,e,i,-t,n,o,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function p(g,m,_,y,S,x,b,w,v,M,P){let E=x/v,L=b/M,N=x/2,G=b/2,I=w/2,V=v+1,H=M+1,U=0,j=0,k=new z;for(let C=0;C<H;C++){let q=C*L-G;for(let we=0;we<V;we++){let ze=we*E-N;k[g]=ze*y,k[m]=q*S,k[_]=I,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[_]=w>0?1:-1,h.push(k.x,k.y,k.z),d.push(we/v),d.push(1-C/M),U+=1}}for(let C=0;C<M;C++)for(let q=0;q<v;q++){let we=f+q+V*C,ze=f+q+V*(C+1),J=f+(q+1)+V*(C+1),fe=f+(q+1)+V*C;l.push(we,ze,fe),l.push(ze,J,fe),j+=6}a.addGroup(u,j,P),u+=j,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ac=class r extends $t{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new z,x=new z,b=new z;for(let w=0;w<t.length;w+=3)u(t[w+0],S),u(t[w+1],x),u(t[w+2],b),l(S,x,b,y)}function l(y,S,x,b){let w=b+1,v=[];for(let M=0;M<=w;M++){v[M]=[];let P=y.clone().lerp(x,M/w),E=S.clone().lerp(x,M/w),L=w-M;for(let N=0;N<=L;N++)N===0&&M===w?v[M][N]=P:v[M][N]=P.clone().lerp(E,N/L)}for(let M=0;M<w;M++)for(let P=0;P<2*(w-M)-1;P++){let E=Math.floor(P/2);P%2===0?(f(v[M][E+1]),f(v[M+1][E]),f(v[M][E])):(f(v[M][E+1]),f(v[M+1][E+1]),f(v[M+1][E]))}}function c(y){let S=new z;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(y),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function h(){let y=new z;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let x=m(y)/2/Math.PI+.5,b=_(y)/Math.PI+.5;o.push(x,1-b)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],x=o[y+2],b=o[y+4],w=Math.max(S,x,b),v=Math.min(S,x,b);w>.9&&v<.1&&(S<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function u(y,S){let x=y*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function p(){let y=new z,S=new z,x=new z,b=new z,w=new be,v=new be,M=new be;for(let P=0,E=0;P<s.length;P+=9,E+=6){y.set(s[P+0],s[P+1],s[P+2]),S.set(s[P+3],s[P+4],s[P+5]),x.set(s[P+6],s[P+7],s[P+8]),w.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),b.copy(y).add(S).add(x).divideScalar(3);let L=m(b);g(w,E+0,y,L),g(v,E+2,S,L),g(M,E+4,x,L)}}function g(y,S,x,b){b<0&&y.x===1&&(o[S]=y.x-1),x.x===0&&x.z===0&&(o[S]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var $l=new z,Kl=new z,ju=new z,Ql=new Un,$n=class extends $t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(oo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f=new Map,u=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:_}=Ql;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),_.fromBufferAttribute(a,c[2]),Ql.getNormal(ju),d[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let S=(y+1)%3,x=d[y],b=d[S],w=Ql[h[y]],v=Ql[h[S]],M=`${x}_${b}`,P=`${b}_${x}`,E=f.get(P);E?(ju.dot(E.normal)<=s&&(u.push(w.x,w.y,w.z),u.push(v.x,v.y,v.z)),f.set(P,null)):f.has(M)||f.set(M,{index0:c[y],index1:c[S],normal:ju.clone()})}}for(let p of f.values())if(p){let{index0:g,index1:m}=p;$l.fromBufferAttribute(a,g),Kl.fromBufferAttribute(a,m),u.push($l.x,$l.y,$l.z),u.push(Kl.x,Kl.y,Kl.z)}this.setAttribute("position",new zt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],f=i[n+1]-h,u=(o-h)/f;return(n+u)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=t||(o.isVector2?new be:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,n=[],s=[],o=[],a=new z,l=new Lt;for(let u=0;u<=e;u++){let p=u/e;n[u]=this.getTangentAt(p,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(n[u-1].dot(n[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(n[u],s[u])}if(t===!0){let u=Math.acos(ft(s[0].dot(s[e]),-1,1));u/=e,n[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],u*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends ln{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ec=class extends _o{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hf(){let r=0,e=0,t=0,i=0;function n(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,n(o,a,f,u)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+i*a}}}var Jp=new z,$p=new z,ef=new Hf,tf=new Hf,nf=new Hf,_s=class extends ln{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new z){let i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:($p.subVectors(n[0],n[1]).add(n[0]),c=$p);let d=n[a%s],f=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Jp.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Jp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ef.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,g,m),tf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,g,m),nf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(ef.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),tf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),nf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(ef.calc(l),tf.calc(l),nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kp(r,e,t,i,n){let s=(i-e)*.5,o=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*r+t}function Av(r,e){let t=1-r;return t*t*e}function Ev(r,e){return 2*(1-r)*r*e}function Cv(r,e){return r*r*e}function na(r,e,t,i){return Av(r,e)+Ev(r,t)+Cv(r,i)}function Rv(r,e){let t=1-r;return t*t*t*e}function Pv(r,e){let t=1-r;return 3*t*t*r*e}function Iv(r,e){return 3*(1-r)*r*r*e}function Lv(r,e){return r*r*r*e}function ra(r,e,t,i,n){return Rv(r,e)+Pv(r,t)+Iv(r,i)+Lv(r,n)}var _a=class extends ln{constructor(e=new be,t=new be,i=new be,n=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new be){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ra(e,n.x,s.x,o.x,a.x),ra(e,n.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends ln{constructor(e=new z,t=new z,i=new z,n=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new z){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ra(e,n.x,s.x,o.x,a.x),ra(e,n.y,s.y,o.y,a.y),ra(e,n.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends ln{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends ln{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends ln{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(na(e,n.x,s.x,o.x),na(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends ln{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(na(e,n.x,s.x,o.x),na(e,n.y,s.y,o.y),na(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Kp(a,l.x,c.x,h.x,d.x),Kp(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new be().fromArray(n))}return this}},Pc=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:_s,CubicBezierCurve:_a,CubicBezierCurve3:Cc,EllipseCurve:_o,LineCurve:va,LineCurve3:Rc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:Sa}),Ic=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Pc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ma=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new va(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new xa(this.currentPoint.clone(),new be(e,t),new be(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){let a=new _a(this.currentPoint.clone(),new be(e,t),new be(i,n),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,o,a,l),this}absellipse(e,t,i,n,s,o,a,l){let c=new _o(e,t,i,n,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kn=class extends Ma{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ma().fromJSON(n))}return this}};function Dv(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=qm(r,0,n,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Bv(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let h=a,d=l;for(let f=t;f<n;f+=t){let u=r[f],p=r[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ba(s,o,t,a,l,c,0),o}function qm(r,e,t,i,n){let s;if(n===Jv(r,e,t,i)>0)for(let o=e;o<t;o+=i)s=Qp(o/i|0,r[o],r[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Qp(o/i|0,r[o],r[o+1],s);return s&&vo(s,s.next)&&(Ta(s),s=s.next),s}function vs(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(vo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ba(r,e,t,i,n,s,o){if(!r)return;!o&&s&&Hv(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Fv(r,i,n,s):Nv(r)){e.push(l.i,r.i,c.i),Ta(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Ov(vs(r),e),ba(r,e,t,i,n,s,2)):o===2&&Uv(r,e,t,i,n,s):ba(vs(r),e,t,i,n,s,1);break}}}function Nv(r){let e=r.prev,t=r,i=r.next;if(Bt(e,t,i)>=0)return!1;let n=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(n,s,o),d=Math.min(a,l,c),f=Math.max(n,s,o),u=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&ea(n,a,s,l,o,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fv(r,e,t,i){let n=r.prev,s=r,o=r.next;if(Bt(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,d=s.y,f=o.y,u=Math.min(a,l,c),p=Math.min(h,d,f),g=Math.max(a,l,c),m=Math.max(h,d,f),_=cf(u,p,e,t,i),y=cf(g,m,e,t,i),S=r.prevZ,x=r.nextZ;for(;S&&S.z>=_&&x&&x.z<=y;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=m&&S!==n&&S!==o&&ea(a,h,l,d,c,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=g&&x.y>=p&&x.y<=m&&x!==n&&x!==o&&ea(a,h,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=_;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=m&&S!==n&&S!==o&&ea(a,h,l,d,c,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=g&&x.y>=p&&x.y<=m&&x!==n&&x!==o&&ea(a,h,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ov(r,e){let t=r;do{let i=t.prev,n=t.next.next;!vo(i,n)&&Jm(i,t,t.next,n)&&wa(i,n)&&wa(n,i)&&(e.push(i.i,t.i,n.i),Ta(t),Ta(t.next),t=r=n),t=t.next}while(t!==r);return vs(t)}function Uv(r,e,t,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yv(o,a)){let l=$m(o,a);o=vs(o,o.next),l=vs(l,l.next),ba(o,e,t,i,n,s,0),ba(l,e,t,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function Bv(r,e,t,i){let n=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:r.length,c=qm(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Xv(c))}n.sort(zv);for(let s=0;s<n.length;s++)t=kv(n[s],t);return t}function zv(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function kv(r,e){let t=Vv(r,e);if(!t)return e;let i=$m(t,r);return vs(i,i.next),vs(t,t.next)}function Vv(r,e){let t=e,i=r.x,n=r.y,s=-1/0,o;if(vo(r,t))return t;do{if(vo(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let d=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Zm(n<c?i:s,n,l,c,n<c?s:i,n,t.x,t.y)){let d=Math.abs(n-t.y)/(i-t.x);wa(t,r)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Gv(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Gv(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function Hv(r,e,t,i){let n=r;do n.z===0&&(n.z=cf(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Wv(n)}function Wv(r){let e,t=1;do{let i=r,n;r=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,t*=2}while(e>1);return r}function cf(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Xv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Zm(r,e,t,i,n,s,o,a){return(n-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(n-o)*(i-a)}function ea(r,e,t,i,n,s,o,a){return!(r===o&&e===a)&&Zm(r,e,t,i,n,s,o,a)}function Yv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!qv(r,e)&&(wa(r,e)&&wa(e,r)&&Zv(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||vo(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function vo(r,e){return r.x===e.x&&r.y===e.y}function Jm(r,e,t,i){let n=ec(Bt(r,e,t)),s=ec(Bt(r,e,i)),o=ec(Bt(t,i,r)),a=ec(Bt(t,i,e));return!!(n!==s&&o!==a||n===0&&jl(r,t,e)||s===0&&jl(r,i,e)||o===0&&jl(t,r,i)||a===0&&jl(t,e,i))}function jl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ec(r){return r>0?1:r<0?-1:0}function qv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Jm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function wa(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function Zv(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function $m(r,e){let t=hf(r.i,r.x,r.y),i=hf(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Qp(r,e,t,i){let n=hf(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ta(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hf(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jv(r,e,t,i){let n=0;for(let s=e,o=t-i;s<t;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var uf=class{static triangulate(e,t,i=2){return Dv(e,t,i)}},ps=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];jp(e),em(i,e);let o=e.length;t.forEach(jp);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,em(i,t[l]);let a=uf.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function jp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function em(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var vr=class r extends $t{constructor(e=new Kn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new zt(n,3)),this.setAttribute("uv",new zt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$v,S,x=!1,b,w,v,M;if(_){S=_.getSpacedPoints(h),x=!0,f=!1;let K=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(h,K),w=new z,v=new z,M=new z}f||(m=0,u=0,p=0,g=0);let P=a.extractPoints(c),E=P.shape,L=P.holes;if(!ps.isClockWise(E)){E=E.reverse();for(let K=0,ce=L.length;K<ce;K++){let ae=L[K];ps.isClockWise(ae)&&(L[K]=ae.reverse())}}function G(K){let ae=10000000000000001e-36,B=K[0];for(let he=1;he<=K.length;he++){let qe=he%K.length,Oe=K[qe],ke=Oe.x-B.x,Ke=Oe.y-B.y,et=ke*ke+Ke*Ke,F=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(B.x),Math.abs(B.y)),ot=ae*F*F;if(et<=ot){K.splice(qe,1),he--;continue}B=Oe}}G(E),L.forEach(G);let I=L.length,V=E;for(let K=0;K<I;K++){let ce=L[K];E=E.concat(ce)}function H(K,ce,ae){return ce||je("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ce,ae)}let U=E.length;function j(K,ce,ae){let B,he,qe,Oe=K.x-ce.x,ke=K.y-ce.y,Ke=ae.x-K.x,et=ae.y-K.y,F=Oe*Oe+ke*ke,ot=Oe*et-ke*Ke;if(Math.abs(ot)>Number.EPSILON){let Je=Math.sqrt(F),$e=Math.sqrt(Ke*Ke+et*et),pe=ce.x-ke/Je,ut=ce.y+Oe/Je,Ie=ae.x-et/$e,Ye=ae.y+Ke/$e,R=((Ie-pe)*et-(Ye-ut)*Ke)/(Oe*et-ke*Ke);B=pe+Oe*R-K.x,he=ut+ke*R-K.y;let T=B*B+he*he;if(T<=2)return new be(B,he);qe=Math.sqrt(T/2)}else{let Je=!1;Oe>Number.EPSILON?Ke>Number.EPSILON&&(Je=!0):Oe<-Number.EPSILON?Ke<-Number.EPSILON&&(Je=!0):Math.sign(ke)===Math.sign(et)&&(Je=!0),Je?(B=-ke,he=Oe,qe=Math.sqrt(F)):(B=Oe,he=ke,qe=Math.sqrt(F/2))}return new be(B/qe,he/qe)}let k=[];for(let K=0,ce=V.length,ae=ce-1,B=K+1;K<ce;K++,ae++,B++)ae===ce&&(ae=0),B===ce&&(B=0),k[K]=j(V[K],V[ae],V[B]);let C=[],q,we=k.concat();for(let K=0,ce=I;K<ce;K++){let ae=L[K];q=[];for(let B=0,he=ae.length,qe=he-1,Oe=B+1;B<he;B++,qe++,Oe++)qe===he&&(qe=0),Oe===he&&(Oe=0),q[B]=j(ae[B],ae[qe],ae[Oe]);C.push(q),we=we.concat(q)}let ze;if(m===0)ze=ps.triangulateShape(V,L);else{let K=[],ce=[];for(let ae=0;ae<m;ae++){let B=ae/m,he=u*Math.cos(B*Math.PI/2),qe=p*Math.sin(B*Math.PI/2)+g;for(let Oe=0,ke=V.length;Oe<ke;Oe++){let Ke=H(V[Oe],k[Oe],qe);De(Ke.x,Ke.y,-he),B===0&&K.push(Ke)}for(let Oe=0,ke=I;Oe<ke;Oe++){let Ke=L[Oe];q=C[Oe];let et=[];for(let F=0,ot=Ke.length;F<ot;F++){let Je=H(Ke[F],q[F],qe);De(Je.x,Je.y,-he),B===0&&et.push(Je)}B===0&&ce.push(et)}}ze=ps.triangulateShape(K,ce)}let J=ze.length,fe=p+g;for(let K=0;K<U;K++){let ce=f?H(E[K],we[K],fe):E[K];x?(v.copy(b.normals[0]).multiplyScalar(ce.x),w.copy(b.binormals[0]).multiplyScalar(ce.y),M.copy(S[0]).add(v).add(w),De(M.x,M.y,M.z)):De(ce.x,ce.y,0)}for(let K=1;K<=h;K++)for(let ce=0;ce<U;ce++){let ae=f?H(E[ce],we[ce],fe):E[ce];x?(v.copy(b.normals[K]).multiplyScalar(ae.x),w.copy(b.binormals[K]).multiplyScalar(ae.y),M.copy(S[K]).add(v).add(w),De(M.x,M.y,M.z)):De(ae.x,ae.y,d/h*K)}for(let K=m-1;K>=0;K--){let ce=K/m,ae=u*Math.cos(ce*Math.PI/2),B=p*Math.sin(ce*Math.PI/2)+g;for(let he=0,qe=V.length;he<qe;he++){let Oe=H(V[he],k[he],B);De(Oe.x,Oe.y,d+ae)}for(let he=0,qe=L.length;he<qe;he++){let Oe=L[he];q=C[he];for(let ke=0,Ke=Oe.length;ke<Ke;ke++){let et=H(Oe[ke],q[ke],B);x?De(et.x,et.y+S[h-1].y,S[h-1].x+ae):De(et.x,et.y,d+ae)}}}Te(),Pe();function Te(){let K=n.length/3;if(f){let ce=0,ae=U*ce;for(let B=0;B<J;B++){let he=ze[B];ve(he[2]+ae,he[1]+ae,he[0]+ae)}ce=h+m*2,ae=U*ce;for(let B=0;B<J;B++){let he=ze[B];ve(he[0]+ae,he[1]+ae,he[2]+ae)}}else{for(let ce=0;ce<J;ce++){let ae=ze[ce];ve(ae[2],ae[1],ae[0])}for(let ce=0;ce<J;ce++){let ae=ze[ce];ve(ae[0]+U*h,ae[1]+U*h,ae[2]+U*h)}}i.addGroup(K,n.length/3-K,0)}function Pe(){let K=n.length/3,ce=0;me(V,ce),ce+=V.length;for(let ae=0,B=L.length;ae<B;ae++){let he=L[ae];me(he,ce),ce+=he.length}i.addGroup(K,n.length/3-K,1)}function me(K,ce){let ae=K.length;for(;--ae>=0;){let B=ae,he=ae-1;he<0&&(he=K.length-1);for(let qe=0,Oe=h+m*2;qe<Oe;qe++){let ke=U*qe,Ke=U*(qe+1),et=ce+B+ke,F=ce+he+ke,ot=ce+he+Ke,Je=ce+B+Ke;oe(et,F,ot,Je)}}}function De(K,ce,ae){l.push(K),l.push(ce),l.push(ae)}function ve(K,ce,ae){Ue(K),Ue(ce),Ue(ae);let B=n.length/3,he=y.generateTopUV(i,n,B-3,B-2,B-1);Ee(he[0]),Ee(he[1]),Ee(he[2])}function oe(K,ce,ae,B){Ue(K),Ue(ce),Ue(B),Ue(ce),Ue(ae),Ue(B);let he=n.length/3,qe=y.generateSideWallUV(i,n,he-6,he-3,he-2,he-1);Ee(qe[0]),Ee(qe[1]),Ee(qe[3]),Ee(qe[1]),Ee(qe[2]),Ee(qe[3])}function Ue(K){n.push(l[K*3+0]),n.push(l[K*3+1]),n.push(l[K*3+2])}function Ee(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Kv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Pc[n.type]().fromJSON(n)),new r(i,e.options)}},$v={generateTopUV:function(r,e,t,i,n){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new be(s,o),new be(a,l),new be(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[n*3],u=e[n*3+1],p=e[n*3+2],g=e[s*3],m=e[s*3+1],_=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(f,1-p),new be(g,1-_)]:[new be(a,1-l),new be(h,1-d),new be(u,1-p),new be(m,1-_)]}};function Kv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Aa=class r extends Ac{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Hr=class r extends $t{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,f=t/l,u=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*f-o;for(let S=0;S<c;S++){let x=S*d-s;p.push(x,-y,0),g.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let S=y+c*_,x=y+c*(_+1),b=y+1+c*(_+1),w=y+1+c*_;u.push(S,x,w),u.push(x,b,w)}this.setIndex(u),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ea=class r extends $t{constructor(e=new ya(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new be,h=new z,d=[],f=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2));function g(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),y(),_()}function m(S){h=e.getPointAt(S/t,h);let x=o.normals[S],b=o.binormals[S];for(let w=0;w<=n;w++){let v=w/n*Math.PI*2,M=Math.sin(v),P=-Math.cos(v);l.x=P*x.x+M*b.x,l.y=P*x.y+M*b.y,l.z=P*x.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function _(){for(let S=1;S<=t;S++)for(let x=1;x<=n;x++){let b=(n+1)*(S-1)+(x-1),w=(n+1)*S+(x-1),v=(n+1)*S+x,M=(n+1)*(S-1)+x;p.push(b,w,M),p.push(w,v,M)}}function y(){for(let S=0;S<=t;S++)for(let x=0;x<=n;x++)c.x=S/t,c.y=x/n,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ws(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(tm(n))n.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(tm(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ci(r){let e={};for(let t=0;t<r.length;t++){let i=ws(r[t]);for(let n in i)e[n]=i[n]}return e}function tm(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Qv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Km={clone:ws,merge:Ci},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(n.value);break;case"v2":this.uniforms[i].value=new be().fromArray(n.value);break;case"v3":this.uniforms[i].value=new z().fromArray(n.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dc=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xr=class extends Zn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new it(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function io(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function tc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Wr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Wr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case of:s=e,a=2*t-i;break;case af:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case of:o=e,l=2*i-t;break;case af:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-t)/(n-t),g=p*p,m=g*p,_=-f*m+2*f*g-f*p,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,S=(-1-u)*m+(1.5+u)*g+.5*p,x=u*m-u*g;for(let b=0;b!==a;++b)s[b]=_*o[h+b]+y*o[c+b]+S*o[l+b]+x*o[d+b];return s}},Oc=class extends Wr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*h;return s}},Uc=class extends Wr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends Wr{interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(n-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let f=a*2,u=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=u*f+p*2,y=d[_],S=d[_+1],x=e*f+p*2,b=h[x],w=h[x+1],v=ix(i,t,y,b,n);s[p]=Qm(v,g,S,w,m)}return s}};function Qm(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function tx(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function ix(r,e,t,i,n){let s=(r-e)/(n-e);for(let o=0;o<8;o++){let a=Qm(s,e,t,i,n)-r;if(Math.abs(a)<1e-10)break;let l=tx(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var cn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),tc(e.settings)&&(i.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case rf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;tc(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;tc(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&Y_(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let g=t[d+p];if(g!==t[f+p]||g!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,tc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function im(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function nm(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=gc;var Xr=class extends cn{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=sa;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends cn{constructor(e,t,i,n){super(e,t,i,n)}};zc.prototype.ValueTypeName="color";var kc=class extends cn{constructor(e,t,i,n){super(e,t,i,n)}};kc.prototype.ValueTypeName="number";var Vc=class extends Wr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ca=class extends cn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends cn{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=sa;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends cn{constructor(e,t,i,n){super(e,t,i,n)}};Gc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(rm(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!rm(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function rm(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hc=class{constructor(e,t,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new Hc,xo=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=new WeakMap,Wc=class extends xo{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=oc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=no.get(o);d===void 0&&(d=[],no.set(o,d)),d.push({onLoad:t,onError:n})}return o}let a=co("img");function l(){h(),t&&t(this);let d=no.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}no.delete(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),oc.remove(`image:${e}`);let f=no.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onError&&p.onError(d)}no.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ra=class extends xo{constructor(e){super(e)}load(e,t,i,n){let s=new ki,o=new Wc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}};var ic=new z,nc=new qn,Wn=new z,Pa=class extends Ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,nc,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,nc,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ic,nc,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,nc,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new z,sm=new be,om=new be,Bi=class extends Pa{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,sm,om),t.subVectors(om,sm)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xc=class extends Pa{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ro=-90,so=1,yo=class extends Ji{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Bi(ro,so,e,t);n.layers=this.layers,this.add(n);let s=new Bi(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new Bi(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new Bi(ro,so,e,t);a.layers=this.layers,this.add(a);let l=new Bi(ro,so,e,t);l.layers=this.layers,this.add(l);let c=new Bi(ro,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yc=class extends Bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xf="\\[\\]\\.:\\/",nx=new RegExp("["+Xf+"]","g"),Yf="[^"+Xf+"]",rx="[^"+Xf.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Yf),ox=/(WCOD+)?/.source.replace("WCOD",rx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yf),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yf),cx=new RegExp("^"+sx+ox+ax+lx+"$"),hx=["material","materials","bones","map"],ff=class{constructor(e,t,i){let n=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);hx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=ff;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zT=new Float32Array(1);var Ia=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Qf=class Qf{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};Qf.prototype.isMatrix2=!0;var df=Qf;function qf(r,e,t,i){let n=ux(i);switch(t){case Lf:return r*e;case Nf:return r*e/n.components*n.byteLength;case eh:return r*e/n.components*n.byteLength;case qr:return r*e*2/n.components*n.byteLength;case th:return r*e*2/n.components*n.byteLength;case Df:return r*e*3/n.components*n.byteLength;case Vn:return r*e*4/n.components*n.byteLength;case ih:return r*e*4/n.components*n.byteLength;case Na:case Fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ua:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(r,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(r,8)*Math.max(e,8)/2;case ah:case lh:case hh:case uh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ch:case Ba:case fh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Eh:case Ch:case Rh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ph:case Ih:return Math.ceil(r/4)*Math.ceil(e/4)*8;case za:case Lh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(r){switch(r){case hn:case Cf:return{byteLength:1,components:1};case wo:case Rf:case kn:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case Bn:case Kc:case zn:return{byteLength:4,components:1};case Pf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function S0(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function dx(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sy=`#ifdef USE_ENVMAP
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
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,uy=`uniform sampler2D dfgLUT;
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
}`,fy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,Uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eS=`#ifdef USE_SKINNING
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
#endif`,tS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iS=`#ifdef USE_SKINNING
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
#endif`,nS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aS=`#ifdef USE_TRANSMISSION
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
#endif`,lS=`#ifdef USE_TRANSMISSION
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pS=`uniform sampler2D t2D;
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
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`uniform float backgroundBlurriness;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`#include <common>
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
}`,yS=`#if DEPTH_PACKING == 3200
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
}`,SS=`#define DISTANCE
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
}`,MS=`#define DISTANCE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TS=`uniform float scale;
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
}`,AS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,CS=`uniform vec3 diffuse;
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
}`,RS=`#define LAMBERT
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
}`,PS=`#define LAMBERT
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
}`,IS=`#define MATCAP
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
}`,LS=`#define MATCAP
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
}`,DS=`#define NORMAL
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
}`,NS=`#define NORMAL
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
}`,FS=`#define PHONG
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
}`,OS=`#define PHONG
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
}`,US=`#define STANDARD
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
}`,BS=`#define STANDARD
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
}`,zS=`#define TOON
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
}`,kS=`#define TOON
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
}`,VS=`uniform float size;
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
}`,GS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,WS=`uniform vec3 color;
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
}`,XS=`uniform float rotation;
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
}`,YS=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:_x,alphatest_fragment:vx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:Sx,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:wx,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Ex,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:Ox,common:Ux,defaultnormal_vertex:Bx,displacementmap_pars_vertex:zx,displacementmap_vertex:kx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Hx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:qx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:sy,envmap_vertex:Jx,fog_vertex:$x,fog_pars_vertex:Kx,fog_fragment:Qx,fog_pars_fragment:jx,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:iy,lights_lambert_pars_fragment:ny,lights_pars_begin:ry,lights_toon_fragment:oy,lights_toon_pars_fragment:ay,lights_phong_fragment:ly,lights_phong_pars_fragment:cy,lights_physical_fragment:hy,lights_physical_pars_fragment:uy,lights_fragment_begin:fy,lights_fragment_maps:dy,lights_fragment_end:py,lightprobes_pars_fragment:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:xy,map_fragment:yy,map_pars_fragment:Sy,map_particle_fragment:My,map_particle_pars_fragment:by,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Ey,morphnormal_vertex:Cy,morphtarget_pars_vertex:Ry,morphtarget_vertex:Py,normal_fragment_begin:Iy,normal_fragment_maps:Ly,normal_pars_fragment:Dy,normal_pars_vertex:Ny,normal_vertex:Fy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:Uy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:zy,iridescence_pars_fragment:ky,opaque_fragment:Vy,packing:Gy,premultiplied_alpha_fragment:Hy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:Yy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:$y,shadowmap_vertex:Ky,shadowmask_pars_fragment:Qy,skinbase_vertex:jy,skinning_pars_vertex:eS,skinning_vertex:tS,skinnormal_vertex:iS,specularmap_fragment:nS,specularmap_pars_fragment:rS,tonemapping_fragment:sS,tonemapping_pars_fragment:oS,transmission_fragment:aS,transmission_pars_fragment:lS,uv_pars_fragment:cS,uv_pars_vertex:hS,uv_vertex:uS,worldpos_vertex:fS,background_vert:dS,background_frag:pS,backgroundCube_vert:mS,backgroundCube_frag:gS,cube_vert:_S,cube_frag:vS,depth_vert:xS,depth_frag:yS,distance_vert:SS,distance_frag:MS,equirect_vert:bS,equirect_frag:wS,linedashed_vert:TS,linedashed_frag:AS,meshbasic_vert:ES,meshbasic_frag:CS,meshlambert_vert:RS,meshlambert_frag:PS,meshmatcap_vert:IS,meshmatcap_frag:LS,meshnormal_vert:DS,meshnormal_frag:NS,meshphong_vert:FS,meshphong_frag:OS,meshphysical_vert:US,meshphysical_frag:BS,meshtoon_vert:zS,meshtoon_frag:kS,points_vert:VS,points_frag:GS,shadow_vert:HS,shadow_frag:WS,sprite_vert:XS,sprite_frag:YS},Le={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},er={basic:{uniforms:Ci([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Ci([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Ci([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Ci([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Ci([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Ci([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Ci([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Ci([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Ci([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Ci([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Ci([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Ci([Le.common,Le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Ci([Le.lights,Le.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};er.physical={uniforms:Ci([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Nh={r:0,b:0,g:0},qS=new Lt,M0=new tt;M0.set(-1,0,0,0,1,0,0,0,1);function ZS(r,e,t,i,n,s){let o=new it(0),a=n===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let x=y.backgroundBlurriness>0;S=e.get(S,x)}return S}function p(y){let S=!1,x=u(y);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,S){let x=u(S);x&&x.isCubeTexture?(c===void 0&&(c=new Dt(new go(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:ws(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(M0),c.material.toneMapped=gt.getTransfer(x.colorSpace)!==St,(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new Hr(2,2),new ii({name:"BackgroundMaterial",uniforms:ws(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(Nh,Wf(r)),t.buffers.color.setClear(Nh.r,Nh.g,Nh.b,S,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:g,dispose:_}}function JS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function a(L,N,G,I,V){let H=!1,U=d(L,I,G,N);s!==U&&(s=U,c(s.object)),H=u(L,I,G,V),H&&p(L,I,G,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(L,N,G,I),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function d(L,N,G,I){let V=I.wireframe===!0,H=i[N.id];H===void 0&&(H={},i[N.id]=H);let U=L.isInstancedMesh===!0?L.id:0,j=H[U];j===void 0&&(j={},H[U]=j);let k=j[G.id];k===void 0&&(k={},j[G.id]=k);let C=k[V];return C===void 0&&(C=f(l()),k[V]=C),C}function f(L){let N=[],G=[],I=[];for(let V=0;V<t;V++)N[V]=0,G[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:I,object:L,attributes:{},index:null}}function u(L,N,G,I){let V=s.attributes,H=N.attributes,U=0,j=G.getAttributes();for(let k in j)if(j[k].location>=0){let q=V[k],we=H[k];if(we===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(we=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(we=L.instanceColor)),q===void 0||q.attribute!==we||we&&q.data!==we.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function p(L,N,G,I){let V={},H=N.attributes,U=0,j=G.getAttributes();for(let k in j)if(j[k].location>=0){let q=H[k];q===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let we={};we.attribute=q,q&&q.data&&(we.data=q.data),V[k]=we,U++}s.attributes=V,s.attributesNum=U,s.index=I}function g(){let L=s.newAttributes;for(let N=0,G=L.length;N<G;N++)L[N]=0}function m(L){_(L,0)}function _(L,N){let G=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;G[L]=1,I[L]===0&&(r.enableVertexAttribArray(L),I[L]=1),V[L]!==N&&(r.vertexAttribDivisor(L,N),V[L]=N)}function y(){let L=s.newAttributes,N=s.enabledAttributes;for(let G=0,I=N.length;G<I;G++)N[G]!==L[G]&&(r.disableVertexAttribArray(G),N[G]=0)}function S(L,N,G,I,V,H,U){U===!0?r.vertexAttribIPointer(L,N,G,V,H):r.vertexAttribPointer(L,N,G,I,V,H)}function x(L,N,G,I){g();let V=I.attributes,H=G.getAttributes(),U=N.defaultAttributeValues;for(let j in H){let k=H[j];if(k.location>=0){let C=V[j];if(C===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(C=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(C=L.instanceColor)),C!==void 0){let q=C.normalized,we=C.itemSize,ze=e.get(C);if(ze===void 0)continue;let J=ze.buffer,fe=ze.type,Te=ze.bytesPerElement,Pe=fe===r.INT||fe===r.UNSIGNED_INT||C.gpuType===Kc;if(C.isInterleavedBufferAttribute){let me=C.data,De=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ve=C.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)_(k.location+oe,me.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);r.bindBuffer(r.ARRAY_BUFFER,J);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,we/k.locationSize,fe,q,De*Te,(ve+we/k.locationSize*oe)*Te,Pe)}else{if(C.isInstancedBufferAttribute){for(let me=0;me<k.locationSize;me++)_(k.location+me,C.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let me=0;me<k.locationSize;me++)m(k.location+me);r.bindBuffer(r.ARRAY_BUFFER,J);for(let me=0;me<k.locationSize;me++)S(k.location+me,we/k.locationSize,fe,q,we*Te,we/k.locationSize*me*Te,Pe)}}else if(U!==void 0){let q=U[j];if(q!==void 0)switch(q.length){case 2:r.vertexAttrib2fv(k.location,q);break;case 3:r.vertexAttrib3fv(k.location,q);break;case 4:r.vertexAttrib4fv(k.location,q);break;default:r.vertexAttrib1fv(k.location,q)}}}}y()}function b(){P();for(let L in i){let N=i[L];for(let G in N){let I=N[G];for(let V in I){let H=I[V];for(let U in H)h(H[U].object),delete H[U];delete I[V]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let G in N){let I=N[G];for(let V in I){let H=I[V];for(let U in H)h(H[U].object),delete H[U];delete I[V]}}delete i[L.id]}function v(L){for(let N in i){let G=i[N];for(let I in G){let V=G[I];if(V[L.id]===void 0)continue;let H=V[L.id];for(let U in H)h(H[U].object),delete H[U];delete V[L.id]}}}function M(L){for(let N in i){let G=i[N],I=L.isInstancedMesh===!0?L.id:0,V=G[I];if(V!==void 0){for(let H in V){let U=V[H];for(let j in U)h(U[j].object),delete U[j];delete V[H]}delete G[I],Object.keys(G).length===0&&delete i[N]}}}function P(){E(),o=!0,s!==n&&(s=n,c(s.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function $S(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function KS(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==Vn&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hn&&v!==zn&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:w}}function QS(r){let e=this,t=null,i=0,n=!1,s=!1,o=new On,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,S=y*4,x=_.clippingState||null;l.value=x,x=h(p,f,S,u);for(let b=0;b!==S;++b)x[b]=t[b];_.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=u+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,x=u;S!==g;++S,x+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Ga=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new pa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new go(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:xs});s.uniforms.tEquirect.value=t;let o=new Dt(n,s),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=zi),new yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},e0=256,jS=3,eM=20,b0=256,w0=16,tM=3,iM=new z,nM=new it,Oh=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yo(1,10,null),this._boxMesh=new Dt(new go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=iM}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(nM));let m=new yo(i,n,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e0,Vf(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===bo?this._setSize(e.image.length===0?e0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=t0(e,!1,!1),i=Math.log2(e)-jS;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=t0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===bo?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rM(),this._integrationMaterial=sM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/w0);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-tM)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(b0*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oM());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function t0(r,e,t){return new Ga(r,{minFilter:yr,generateMipmaps:e,type:kn,colorSpace:oa,depthBuffer:t})}function Ha(r,e,t){return new ii({name:r,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:li,blending:xs,depthTest:!1,depthWrite:!1})}function rM(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function sM(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w0}},`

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
	`)}function oM(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eM}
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
	`)}function i0(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n0(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aM(r){let e=new WeakMap,t=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?o(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===Zc||u===Jc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Ga(p.height);return g.fromEquirectangularTexture(r,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Zc||u===Jc,g=u===Ss||u===bo;if(p||g){let m=t.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new Oh(r)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new Oh(r)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Zc?f.mapping=Ss:u===Jc&&(f.mapping=bo),f}function l(f){let u=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function lM(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&ta("WebGLRenderer: "+i+" extension not supported."),n}}}function cM(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",a),n[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,S=m.count>=65535?da:fa,x=new S(Math.ceil(y/3)*6,1),b=x.array;if(g!==null){let v=g.array;_=g.version;for(let M=0,P=0;M<y;M+=3){let E=v[M+0],L=v[M+1],N=v[M+2];b[P++]=E,b[P++]=L,b[P++]=L,b[P++]=N,b[P++]=N,b[P++]=E}}else{_=m.version;for(let v=0,M=0;v<y;v+=3){let P=v+0,E=v+1,L=v+2;b[M++]=P,b[M++]=E,b[M++]=E,b[M++]=L,b[M++]=L,b[M++]=P}}x.version=_;let w=s.get(p);w&&e.remove(w),s.set(p,x)}function f(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function hM(r,e,t){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,u){u!==0&&(r.drawElementsInstanced(i,f,s,d*o,u),t.update(f,i,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let g=0;for(let m=0;m<u;m++)g+=f[m];t.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function fM(r,e,t){let i=new WeakMap,n=new kt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let x=a.attributes.position.count*S,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*b*4*d),v=new ca(w,x,b,d);v.type=zn,v.needsUpdate=!0;let M=S*4;for(let E=0;E<d;E++){let L=m[E],N=_[E],G=y[E],I=x*b*4*E;for(let V=0;V<L.count;V++){let H=V*M;u===!0&&(n.fromBufferAttribute(L,V),w[I+H+0]=n.x,w[I+H+1]=n.y,w[I+H+2]=n.z,w[I+H+3]=0),p===!0&&(n.fromBufferAttribute(N,V),w[I+H+4]=n.x,w[I+H+5]=n.y,w[I+H+6]=n.z,w[I+H+7]=0),g===!0&&(n.fromBufferAttribute(G,V),w[I+H+8]=n.x,w[I+H+9]=n.y,w[I+H+10]=n.z,w[I+H+11]=G.itemSize===4?n.w:1)}}f={count:d,texture:v,size:new be(x,b)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function dM(r,e,t,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var pM={[yf]:"LINEAR_TONE_MAPPING",[Sf]:"REINHARD_TONE_MAPPING",[Mf]:"CINEON_TONE_MAPPING",[bf]:"ACES_FILMIC_TONE_MAPPING",[Tf]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[wf]:"CUSTOM_TONE_MAPPING"};function mM(r,e,t,i,n,s){let o=new an(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $t;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let d=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Dt(h,d),u=new Xc(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,S=[],x=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(b,w)}},this.setEffects=function(b){S=b,x=S.length>0&&S[0].isRenderPass===!0;let w=o.width,v=o.height;S.length>0&&a===null&&(a=new an(w,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new an(w,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new _r(w,v),s===!0&&(c.format=Sr,c.type=Ms)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let E=S[P];E.setSize&&E.setSize(w,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Qn&&S.length===0)return!1;if(y=w,w!==null){let v=w.width,M=w.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return x},this.end=function(b,w){b.toneMapping=_,m=!0;let v=o,M=a;for(let P=0;P<S.length;P++){let E=S[P];E.enabled!==!1&&(E.render(b,M,v,w),E.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,d.defines={},gt.getTransfer(p)===St&&(d.defines.SRGB_TRANSFER="");let P=pM[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(y),b.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var T0=new ki,A0=new _r(1,1),E0=new ma(1),C0=new ca,R0=new xc,P0=new pa,r0=[],s0=[],o0=new Float32Array(16),a0=new Float32Array(9),l0=new Float32Array(4);function Ao(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=r0[n];if(s===void 0&&(s=new Float32Array(n),r0[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function hi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ui(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Bh(r,e){let t=s0[e];t===void 0&&(t=new Int32Array(e),s0[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function gM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _M(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2fv(this.addr,e),ui(t,e)}}function vM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hi(t,e))return;r.uniform3fv(this.addr,e),ui(t,e)}}function xM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4fv(this.addr,e),ui(t,e)}}function yM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;l0.set(i),r.uniformMatrix2fv(this.addr,!1,l0),ui(t,i)}}function SM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;a0.set(i),r.uniformMatrix3fv(this.addr,!1,a0),ui(t,i)}}function MM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;o0.set(i),r.uniformMatrix4fv(this.addr,!1,o0),ui(t,i)}}function bM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function wM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2iv(this.addr,e),ui(t,e)}}function TM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;r.uniform3iv(this.addr,e),ui(t,e)}}function AM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4iv(this.addr,e),ui(t,e)}}function EM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function CM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2uiv(this.addr,e),ui(t,e)}}function RM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;r.uniform3uiv(this.addr,e),ui(t,e)}}function PM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4uiv(this.addr,e),ui(t,e)}}function zh(r){return r.version===0&&(r.compareFunction=Uf,r.needsUpdate=!0),r}function IM(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=zh(A0):s=T0,t.setTexture2D(e||s,n)}function LM(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||R0,n)}function DM(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=zh(E0):s=P0,t.setTextureCube(e||s,n)}function NM(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||C0,n)}function FM(r){switch(r){case 5126:return gM;case 35664:return _M;case 35665:return vM;case 35666:return xM;case 35674:return yM;case 35675:return SM;case 35676:return MM;case 5124:case 35670:return bM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return EM;case 36294:return CM;case 36295:return RM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return NM}}function OM(r,e){r.uniform1fv(this.addr,e)}function UM(r,e){let t=Ao(e,this.size,2);r.uniform2fv(this.addr,t)}function BM(r,e){let t=Ao(e,this.size,3);r.uniform3fv(this.addr,t)}function zM(r,e){let t=Ao(e,this.size,4);r.uniform4fv(this.addr,t)}function kM(r,e){let t=Ao(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function VM(r,e){let t=Ao(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function GM(r,e){let t=Ao(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function HM(r,e){r.uniform1iv(this.addr,e)}function WM(r,e){r.uniform2iv(this.addr,e)}function XM(r,e){r.uniform3iv(this.addr,e)}function YM(r,e){r.uniform4iv(this.addr,e)}function qM(r,e){r.uniform1uiv(this.addr,e)}function ZM(r,e){r.uniform2uiv(this.addr,e)}function JM(r,e){r.uniform3uiv(this.addr,e)}function $M(r,e){r.uniform4uiv(this.addr,e)}function KM(r,e,t){let i=this.cache,n=e.length,s=Bh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=zh(A0):o=T0;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function QM(r,e,t){let i=this.cache,n=e.length,s=Bh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||R0,s[o])}function jM(r,e,t){let i=this.cache,n=e.length,s=Bh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=zh(E0):o=P0;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function eb(r,e,t){let i=this.cache,n=e.length,s=Bh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||C0,s[o])}function tb(r){switch(r){case 5126:return OM;case 35664:return UM;case 35665:return BM;case 35666:return zM;case 35674:return kM;case 35675:return VM;case 35676:return GM;case 5124:case 35670:return HM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return YM;case 5125:return qM;case 36294:return ZM;case 36295:return JM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return eb}}var td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=FM(t.type)}},id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},jf=/(\w+)(\])?(\[|\.)?/g;function c0(r,e){r.seq.push(e),r.map[e.id]=e}function ib(r,e,t){let i=r.name,n=i.length;for(jf.lastIndex=0;;){let s=jf.exec(i),o=jf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){c0(t,c===void 0?new td(a,r,e):new id(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new nd(a),c0(t,d)),t=d}}}var To=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ib(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function h0(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var nb=37297,rb=0;function sb(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var u0=new tt;function ob(r){gt._getMatrix(u0,gt.workingColorSpace,r);let e=`mat3( ${u0.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(r)){case aa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function f0(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+sb(r.getShaderSource(e),a)}else return s}function ab(r,e){let t=ob(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lb={[yf]:"Linear",[Sf]:"Reinhard",[Mf]:"Cineon",[bf]:"ACESFilmic",[Tf]:"AgX",[Af]:"Neutral",[wf]:"Custom"};function cb(r,e){let t=lb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fh=new z;function hb(){gt.getLuminanceCoefficients(Fh);let r=Fh.x.toFixed(4),e=Fh.y.toFixed(4),t=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function fb(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Va(r){return r!==""}function d0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function p0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(r){return r.replace(pb,mb)}function mb(r,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rd(t)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(r){return r.replace(gb,_b)}function _b(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function g0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var vb={[La]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function xb(r){return vb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yb={[bo]:"ENVMAP_MODE_REFRACTION"};function Sb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mb={[xf]:"ENVMAP_BLENDING_MULTIPLY",[Cm]:"ENVMAP_BLENDING_MIX",[Rm]:"ENVMAP_BLENDING_ADD"};function bb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Mb[r.combine]||"ENVMAP_BLENDING_NONE"}function wb(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sb(t),d=bb(t),f=ub(t),u=fb(s),p=n.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Va).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(g=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?at.tonemapping_pars_fragment:"",t.toneMapping!==Qn?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=rd(o),o=d0(o,t),o=p0(o,t),a=rd(a),a=d0(a,t),a=p0(a,t),o=m0(o),a=m0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,S=_+m+a,x=h0(n,n.VERTEX_SHADER,y),b=h0(n,n.FRAGMENT_SHADER,S);n.attachShader(p,x),n.attachShader(p,b),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(E){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(x)||"",G=n.getShaderInfoLog(b)||"",I=L.trim(),V=N.trim(),H=G.trim(),U=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,x,b);else{let k=f0(n,x,"vertex"),C=f0(n,b,"fragment");je("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+k+`
`+C)}else I!==""?Ze("WebGLProgram: Program Info Log:",I):(V===""||H==="")&&(j=!1);j&&(E.diagnostics={runnable:U,programLog:I,vertexShader:{log:V,prefix:g},fragmentShader:{log:H,prefix:m}})}n.deleteShader(x),n.deleteShader(b),v=new To(n,p),M=db(n,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,nb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=b,this}var Tb=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new od(e),t.set(e,i)),i}},od=class{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}};function Ab(r){return r===qr||r===Ba||r===za}function Eb(r,e,t,i,n,s){let o=new ha,a=new sd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,P,E,L,N){let G=E.fog,I=L.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||V,H),j=f[v.type],k=i.precision;v.precision!==null&&(k=i.getMaxPrecision(v.precision),k!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let C=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=C!==void 0?C.length:0,we=0;I.morphAttributes.position!==void 0&&(we=1),I.morphAttributes.normal!==void 0&&(we=2),I.morphAttributes.color!==void 0&&(we=3);let ze,J,fe,Te;if(j){let ne=er[j];ze=ne.vertexShader,J=ne.fragmentShader}else{ze=v.vertexShader,J=v.fragmentShader;let ne=a.getVertexShaderStage(v),Ne=a.getFragmentShaderStage(v);a.update(v,ne,Ne),fe=ne.id,Te=Ne.id}let Pe=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,oe=!!v.map,Ue=!!v.matcap,Ee=!!U,K=Ee&&U.isPMREMTexture===!0,ce=!!v.aoMap,ae=!!v.lightMap,B=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,qe=!!v.displacementMap,Oe=!!v.emissiveMap,ke=!!v.metalnessMap,Ke=!!v.roughnessMap,et=v.anisotropy>0,F=v.clearcoat>0,ot=v.diffuseRoughness>0,Je=v.dispersion>0,$e=v.retroreflectivity>0,pe=v.iridescence>0,ut=v.sheen>0,Ie=v.transmission>0,Ye=et&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,W=F&&!!v.clearcoatRoughnessMap,le=ot&&!!v.diffuseRoughnessMap,re=pe&&!!v.iridescenceMap,_e=pe&&!!v.iridescenceThicknessMap,Me=ut&&!!v.sheenColorMap,Y=ut&&!!v.sheenRoughnessMap,te=!!v.specularMap,ge=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=Ie&&!!v.transmissionMap,Q=Ie&&!!v.thicknessMap,xe=!!v.gradientMap,de=!!v.alphaMap,ye=v.alphaTest>0,ue=!!v.alphaHash,Se=!!v.extensions,se=Qn;v.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(se=r.toneMapping);let ie=K?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ae={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:J,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Pe===null?r.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Ue,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:K,envMapMaxLod:K?ie.length-1:null,envMapSize:K?ie[0].width:null,aoMap:ce,lightMap:ae,bumpMap:B,normalMap:he,displacementMap:qe,emissiveMap:Oe,normalMapObjectSpace:he&&v.normalMapType===Lm,normalMapTangentSpace:he&&v.normalMapType===Dh,packedNormalMap:he&&v.normalMapType===Dh&&Ab(v.normalMap.format),metalnessMap:ke,roughnessMap:Ke,anisotropy:et,anisotropyMap:Ye,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:ot,diffuseRoughnessMap:le,dispersion:Je,retroreflection:$e,iridescence:pe,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:ut,sheenColorMap:Me,sheenRoughnessMap:Y,specularMap:te,specularColorMap:ge,specularIntensityMap:D,transmission:Ie,transmissionMap:ee,thicknessMap:Q,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Mo&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ye,alphaHash:ue,combine:v.combine,mapUv:oe&&u(v.map.channel),aoMapUv:ce&&u(v.aoMap.channel),lightMapUv:ae&&u(v.lightMap.channel),bumpMapUv:B&&u(v.bumpMap.channel),normalMapUv:he&&u(v.normalMap.channel),displacementMapUv:qe&&u(v.displacementMap.channel),emissiveMapUv:Oe&&u(v.emissiveMap.channel),metalnessMapUv:ke&&u(v.metalnessMap.channel),roughnessMapUv:Ke&&u(v.roughnessMap.channel),anisotropyMapUv:Ye&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(v.sheenRoughnessMap.channel),specularMapUv:te&&u(v.specularMap.channel),specularColorMapUv:ge&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:ee&&u(v.transmissionMap.channel),thicknessMapUv:Q&&u(v.thicknessMap.channel),alphaMapUv:de&&u(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(he||et),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(oe||de),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:we,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(ne=>ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(M,v),_(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=f[v.type],P;if(M){let E=er[M];P=Km.clone(E.uniforms)}else P=v.uniforms;return P}function S(v,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new wb(r,M,v,n),c.push(P),h.set(M,P)),P}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:w}}function Cb(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Rb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function _0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function v0(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,g,m,_){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:_},r[e]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=m,y.group=_),e++,y}function l(f,u,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let S=a(f,u,p,g,m,_);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):t.push(S)}function c(f,u,p,g,m,_){let y=a(f,u,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):t.unshift(y)}function h(f,u){t.length>1&&t.sort(f||Rb),i.length>1&&i.sort(u||_0),n.length>1&&n.sort(u||_0)}function d(){for(let f=e,u=r.length;f<u;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function Pb(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new v0,r.set(i,[o])):n>=s.length?(o=new v0,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ib(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new it};break;case"SpotLight":t={position:new z,direction:new z,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new z,halfWidth:new z,halfHeight:new z};break}return r[e.id]=t,t}}}function Lb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Db=0;function Nb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Fb(r){let e=new Ib,t=Lb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let n=new z,s=new Lt,o=new Lt;function a(c){let h=0,d=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,p=0,g=0,m=0,_=0,y=0,S=0,x=0,b=0,w=0,v=0,M=0,P=0,E=0;c.sort(Nb);for(let N=0,G=c.length;N<G;N++){let I=c[N],V=I.color,H=I.intensity,U=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qr?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*H,d+=V.g*H,f+=V.b*H;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],H);E++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,q=t.get(I);q.shadowIntensity=C.intensity,q.shadowBias=C.bias,q.shadowNormalBias=C.normalBias,q.shadowRadius=C.radius,q.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=j;let we=C.getViewportCount();for(let ze=0;ze<we;ze++)i.sunShadowMatrix[g+ze]=C.getMatrix(ze),i.sunShadowCascade[g+ze]=C._cascadeData[ze];g+=we,p++}i.sun[u]=k,u++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,q=t.get(I);q.shadowIntensity=C.intensity,q.shadowBias=C.bias,q.shadowNormalBias=C.normalBias,q.shadowRadius=C.radius,q.shadowMapSize=C.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=I.shadow.matrix,b++}i.directional[m]=k,m++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(V).multiplyScalar(H),k.distance=U,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[y]=k;let C=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,C.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=C.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=C.intensity,q.shadowBias=C.bias,q.shadowNormalBias=C.normalBias,q.shadowRadius=C.radius,q.shadowMapSize=C.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=j,v++}y++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(V).multiplyScalar(H),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=k,S++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let C=I.shadow,q=t.get(I);q.shadowIntensity=C.intensity,q.shadowBias=C.bias,q.shadowNormalBias=C.normalBias,q.shadowRadius=C.radius,q.shadowMapSize=C.mapSize,q.shadowCameraNear=C.camera.near,q.shadowCameraFar=C.camera.far,i.pointShadow[_]=q,i.pointShadowMap[_]=j,i.pointShadowMatrix[_]=I.shadow.matrix,w++}i.point[_]=k,_++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(H),k.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[x]=k,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let L=i.hash;(L.sunLength!==u||L.directionalLength!==m||L.pointLength!==_||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==x||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=_,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=E,L.sunLength=u,L.directionalLength=m,L.pointLength=_,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=x,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=E,i.version=Db++)}function l(c,h){let d=0,f=0,u=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let x=c[y];if(x.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),d++}else if(x.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),f++}else if(x.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),p++}else if(x.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),o.identity(),s.copy(x.matrixWorld),s.premultiply(_),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),u++}else if(x.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function x0(r){let e=new Fb(r),t=[],i=[],n=[];function s(d){h.camera=d,t.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ob(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new x0(r),e.set(n,[a])):s>=o.length?(a=new x0(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,zb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],kb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],y0=new Lt,ka=new z,ed=new z;function Vb(r,e,t){let i=new gs,n=new be,s=new be,o=new kt,a=new Dc,l=new Nc,c={},h=t.maxTextureSize,d={[bn]:li,[li]:bn,[wn]:wn},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Ub,fragmentShader:Bb}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Dt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let _=this.type;this.render=function(w,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===cm&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let P=r.getRenderTarget(),E=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(xs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=_!==this.type;G&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=w.length;I<V;I++){let H=w[I],U=H.shadow;if(U===void 0){Ze("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let j=U.getFrameExtents();n.multiply(j),s.copy(U.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/j.x),n.x=s.x*j.x,U.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/j.y),n.y=s.y*j.y,U.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===So){if(H.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new an(n.x,n.y,{format:qr,type:kn,minFilter:zi,magFilter:zi,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new _r(n.x,n.y,zn),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=pr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gi,U.map.depthTexture.magFilter=gi}else H.isPointLight?(U.map=new Ga(n.x),U.map.depthTexture=new ma(n.x,Bn)):(U.map=new an(n.x,n.y),U.map.depthTexture=new _r(n.x,n.y,Bn)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=pr,this.type===La?(U.map.depthTexture.compareFunction=k?Of:Ff,U.map.depthTexture.minFilter=zi,U.map.depthTexture.magFilter=zi):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gi,U.map.depthTexture.magFilter=gi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,M);let q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let we=0;we<C;we++){let ze=U.getCamera(we);if(H.isPointLight){let J=U.camera,fe=U.matrix,Te=H.distance||J.far;Te!==J.far&&(J.far=Te,J.updateProjectionMatrix()),ka.setFromMatrixPosition(H.matrixWorld),J.position.copy(ka),ed.copy(J.position),ed.add(zb[we]),J.up.copy(kb[we]),J.lookAt(ed),J.updateMatrixWorld(),fe.makeTranslation(-ka.x,-ka.y,-ka.z),y0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(y0,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,we),r.clear();else{we===0&&(r.setRenderTarget(U.map),r.clear());let J=U.getViewport(we);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),N.viewport(o)}i=U.getFrustum(we),x(v,M,ze,H,q,this.type)}U.isPointLightShadow!==!0&&this.type===So&&y(U,M),U.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(P,E,L)};function y(w,v){let M=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(n.x,n.y,{format:qr,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(v,null,M,f,g,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(v,null,M,u,g,null)}function S(w,v,M,P){let E=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)E=L;else if(E=M.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=E.uuid,G=v.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let V=I[G];V===void 0&&(V=E.clone(),I[G]=V,v.addEventListener("dispose",b)),E=V}if(E.visible=v.visible,E.wireframe=v.wireframe,P===So?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=r.properties.get(E);N.light=M}return E}function x(w,v,M,P,E,L){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===So)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=e.update(w),V=w.material;if(Array.isArray(V)){let H=I.groups;for(let U=0,j=H.length;U<j;U++){let k=H[U],C=V[k.materialIndex];if(C&&C.visible){let q=S(w,C,P,L);w.onBeforeShadow(r,w,v,M,I,q,k),r.renderBufferDirect(M,null,I,q,w,k),w.onAfterShadow(r,w,v,M,I,q,k)}}}else if(V.visible){let H=S(w,V,P,L);w.onBeforeShadow(r,w,v,M,I,H,null),r.renderBufferDirect(M,null,I,H,w,null),w.onAfterShadow(r,w,v,M,I,H,null)}}let G=w.children;for(let I=0,V=G.length;I<V;I++)x(G[I],v,M,P,E,L)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let P=c[M],E=w.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function Gb(r,e){function t(){let D=!1,ee=new kt,Q=null,xe=new kt(0,0,0,0);return{setMask:function(de){Q!==de&&!D&&(r.colorMask(de,de,de,de),Q=de)},setLocked:function(de){D=de},setClear:function(de,ye,ue,Se,se){se===!0&&(de*=Se,ye*=Se,ue*=Se),ee.set(de,ye,ue,Se),xe.equals(ee)===!1&&(r.clearColor(de,ye,ue,Se),xe.copy(ee))},reset:function(){D=!1,Q=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Q=null,xe=null,de=null;return{setReversed:function(ye){if(ee!==ye){let ue=e.get("EXT_clip_control");ye?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ye;let Se=de;de=null,this.setClear(Se)}},getReversed:function(){return ee},setTest:function(ye){ye?me(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(ye){Q!==ye&&!D&&(r.depthMask(ye),Q=ye)},setFunc:function(ye){if(ee&&(ye=Hm[ye]),xe!==ye){switch(ye){case ac:r.depthFunc(r.NEVER);break;case lc:r.depthFunc(r.ALWAYS);break;case cc:r.depthFunc(r.LESS);break;case lo:r.depthFunc(r.LEQUAL);break;case hc:r.depthFunc(r.EQUAL);break;case uc:r.depthFunc(r.GEQUAL);break;case fc:r.depthFunc(r.GREATER);break;case dc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xe=ye}},setLocked:function(ye){D=ye},setClear:function(ye){de!==ye&&(de=ye,ee&&(ye=1-ye),r.clearDepth(ye))},reset:function(){D=!1,Q=null,xe=null,de=null,ee=!1}}}function n(){let D=!1,ee=null,Q=null,xe=null,de=null,ye=null,ue=null,Se=null,se=null;return{setTest:function(ie){D||(ie?me(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(ie){ee!==ie&&!D&&(r.stencilMask(ie),ee=ie)},setFunc:function(ie,Ae,ne){(Q!==ie||xe!==Ae||de!==ne)&&(r.stencilFunc(ie,Ae,ne),Q=ie,xe=Ae,de=ne)},setOp:function(ie,Ae,ne){(ye!==ie||ue!==Ae||Se!==ne)&&(r.stencilOp(ie,Ae,ne),ye=ie,ue=Ae,Se=ne)},setLocked:function(ie){D=ie},setClear:function(ie){se!==ie&&(r.clearStencil(ie),se=ie)},reset:function(){D=!1,ee=null,Q=null,xe=null,de=null,ye=null,ue=null,Se=null,se=null}}}let s=new t,o=new i,a=new n,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,x=null,b=null,w=null,v=null,M=new it(0,0,0),P=0,E=!1,L=null,N=null,G=null,I=null,V=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=j>=2);let C=null,q={},we=r.getParameter(r.SCISSOR_BOX),ze=r.getParameter(r.VIEWPORT),J=new kt().fromArray(we),fe=new kt().fromArray(ze);function Te(D,ee,Q,xe){let de=new Uint8Array(4),ye=r.createTexture();r.bindTexture(D,ye),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<Q;ue++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,xe,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(ee+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return ye}let Pe={};Pe[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),Pe[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pe[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(r.DEPTH_TEST),o.setFunc(lo),B(!1),he(pf),me(r.CULL_FACE),ce(xs);function me(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function ve(D,ee){return f[D]!==ee?(r.bindFramebuffer(D,ee),f[D]=ee,D===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),D===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function oe(D,ee){let Q=p,xe=!1;if(D){Q=u.get(ee),Q===void 0&&(Q=[],u.set(ee,Q));let de=D.textures;if(Q.length!==de.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,ue=de.length;ye<ue;ye++)Q[ye]=r.COLOR_ATTACHMENT0+ye;Q.length=de.length,xe=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,xe=!0);xe&&r.drawBuffers(Q)}function Ue(D){return g!==D?(r.useProgram(D),g=D,!0):!1}let Ee={[ys]:r.FUNC_ADD,[um]:r.FUNC_SUBTRACT,[fm]:r.FUNC_REVERSE_SUBTRACT};Ee[dm]=r.MIN,Ee[pm]=r.MAX;let K={[mm]:r.ZERO,[gm]:r.ONE,[_m]:r.SRC_COLOR,[_f]:r.SRC_ALPHA,[bm]:r.SRC_ALPHA_SATURATE,[Sm]:r.DST_COLOR,[xm]:r.DST_ALPHA,[vm]:r.ONE_MINUS_SRC_COLOR,[vf]:r.ONE_MINUS_SRC_ALPHA,[Mm]:r.ONE_MINUS_DST_COLOR,[ym]:r.ONE_MINUS_DST_ALPHA,[wm]:r.CONSTANT_COLOR,[Tm]:r.ONE_MINUS_CONSTANT_COLOR,[Am]:r.CONSTANT_ALPHA,[Em]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(D,ee,Q,xe,de,ye,ue,Se,se,ie){if(D===xs){m===!0&&(De(r.BLEND),m=!1);return}if(m===!1&&(me(r.BLEND),m=!0),D!==hm){if(D!==_||ie!==E){if((y!==ys||b!==ys)&&(r.blendEquation(r.FUNC_ADD),y=ys,b=ys),ie)switch(D){case Mo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ci:r.blendFunc(r.ONE,r.ONE);break;case mf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:je("WebGLState: Invalid blending: ",D);break}else switch(D){case Mo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ci:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mf:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",D);break}S=null,x=null,w=null,v=null,M.set(0,0,0),P=0,_=D,E=ie}return}de=de||ee,ye=ye||Q,ue=ue||xe,(ee!==y||de!==b)&&(r.blendEquationSeparate(Ee[ee],Ee[de]),y=ee,b=de),(Q!==S||xe!==x||ye!==w||ue!==v)&&(r.blendFuncSeparate(K[Q],K[xe],K[ye],K[ue]),S=Q,x=xe,w=ye,v=ue),(Se.equals(M)===!1||se!==P)&&(r.blendColor(Se.r,Se.g,Se.b,se),M.copy(Se),P=se),_=D,E=!1}function ae(D,ee){D.side===wn?De(r.CULL_FACE):me(r.CULL_FACE);let Q=D.side===li;ee&&(Q=!Q),B(Q),D.blending===Mo&&D.transparent===!1?ce(xs):ce(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function B(D){L!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),L=D)}function he(D){D!==am?(me(r.CULL_FACE),D!==N&&(D===pf?r.cullFace(r.BACK):D===lm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),N=D}function qe(D){D!==G&&(U&&r.lineWidth(D),G=D)}function Oe(D,ee,Q){D?(me(r.POLYGON_OFFSET_FILL),(I!==ee||V!==Q)&&(I=ee,V=Q,o.getReversed()&&(ee=-ee,Q=-Q),r.polygonOffset(ee,Q))):De(r.POLYGON_OFFSET_FILL)}function ke(D){D?me(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=r.TEXTURE0+H-1),C!==D&&(r.activeTexture(D),C=D)}function et(D,ee,Q){Q===void 0&&(C===null?Q=r.TEXTURE0+H-1:Q=C);let xe=q[Q];xe===void 0&&(xe={type:void 0,texture:void 0},q[Q]=xe),(xe.type!==D||xe.texture!==ee)&&(C!==Q&&(r.activeTexture(Q),C=Q),r.bindTexture(D,ee||Pe[D]),xe.type=D,xe.texture=ee)}function F(){let D=q[C];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ot(){try{r.compressedTexImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function Je(){try{r.compressedTexImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function $e(){try{r.texSubImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function pe(){try{r.texSubImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function ut(){try{r.compressedTexSubImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function Ie(){try{r.compressedTexSubImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function Ye(){try{r.texStorage2D(...arguments)}catch(D){je("WebGLState:",D)}}function R(){try{r.texStorage3D(...arguments)}catch(D){je("WebGLState:",D)}}function T(){try{r.texImage2D(...arguments)}catch(D){je("WebGLState:",D)}}function W(){try{r.texImage3D(...arguments)}catch(D){je("WebGLState:",D)}}function le(D){return d[D]!==void 0?d[D]:r.getParameter(D)}function re(D,ee){d[D]!==ee&&(r.pixelStorei(D,ee),d[D]=ee)}function _e(D){J.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Me(D){fe.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Y(D,ee){let Q=c.get(ee);Q===void 0&&(Q=new WeakMap,c.set(ee,Q));let xe=Q.get(D);xe===void 0&&(xe=r.getUniformBlockIndex(ee,D.name),r.uniformBlockBinding(ee,xe,xe),Q.set(D,xe))}function te(D,ee,Q){let de=c.get(ee).get(D);l[de]!==Q&&(r.bindBufferBase(r.UNIFORM_BUFFER,de,Q),l[de]=Q)}function ge(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},C=null,q={},f={},l={},u=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,x=null,b=null,w=null,v=null,M=new it(0,0,0),P=0,E=!1,L=null,N=null,G=null,I=null,V=null,J.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:De,bindFramebuffer:ve,drawBuffers:oe,useProgram:Ue,setBlending:ce,setMaterial:ae,setFlipSided:B,setCullFace:he,setLineWidth:qe,setPolygonOffset:Oe,setScissorTest:ke,activeTexture:Ke,bindTexture:et,unbindTexture:F,compressedTexImage2D:ot,compressedTexImage3D:Je,texImage2D:T,texImage3D:W,pixelStorei:re,getParameter:le,updateUBOMapping:Y,uniformBlockBinding:te,texStorage2D:Ye,texStorage3D:R,texSubImage2D:$e,texSubImage3D:pe,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ie,scissor:_e,viewport:Me,reset:ge}}function Hb(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):co("canvas")}function y(R,T,W){let le=1,re=Ye(R);if((re.width>W||re.height>W)&&(le=W/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(le*re.width),Me=Math.floor(le*re.height);f===void 0&&(f=_(_e,Me));let Y=T?_(_e,Me):f;return Y.width=_e,Y.height=Me,Y.getContext("2d").drawImage(R,0,0,_e,Me),Ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+Me+")."),Y}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function S(R){return R.generateMipmaps}function x(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(R,T,W,le,re,_e=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===r.RED&&(W===r.FLOAT&&(Y=r.R32F),W===r.HALF_FLOAT&&(Y=r.R16F),W===r.UNSIGNED_BYTE&&(Y=r.R8),W===r.UNSIGNED_SHORT&&Me&&(Y=Me.R16_EXT),W===r.SHORT&&Me&&(Y=Me.R16_SNORM_EXT)),T===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Y=r.R8UI),W===r.UNSIGNED_SHORT&&(Y=r.R16UI),W===r.UNSIGNED_INT&&(Y=r.R32UI),W===r.BYTE&&(Y=r.R8I),W===r.SHORT&&(Y=r.R16I),W===r.INT&&(Y=r.R32I)),T===r.RG&&(W===r.FLOAT&&(Y=r.RG32F),W===r.HALF_FLOAT&&(Y=r.RG16F),W===r.UNSIGNED_BYTE&&(Y=r.RG8),W===r.UNSIGNED_SHORT&&Me&&(Y=Me.RG16_EXT),W===r.SHORT&&Me&&(Y=Me.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Y=r.RG8UI),W===r.UNSIGNED_SHORT&&(Y=r.RG16UI),W===r.UNSIGNED_INT&&(Y=r.RG32UI),W===r.BYTE&&(Y=r.RG8I),W===r.SHORT&&(Y=r.RG16I),W===r.INT&&(Y=r.RG32I)),T===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),W===r.UNSIGNED_INT&&(Y=r.RGB32UI),W===r.BYTE&&(Y=r.RGB8I),W===r.SHORT&&(Y=r.RGB16I),W===r.INT&&(Y=r.RGB32I)),T===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),W===r.UNSIGNED_INT&&(Y=r.RGBA32UI),W===r.BYTE&&(Y=r.RGBA8I),W===r.SHORT&&(Y=r.RGBA16I),W===r.INT&&(Y=r.RGBA32I)),T===r.RGB&&(W===r.UNSIGNED_SHORT&&Me&&(Y=Me.RGB16_EXT),W===r.SHORT&&Me&&(Y=Me.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),T===r.RGBA){let te=_e?aa:gt.getTransfer(re);W===r.FLOAT&&(Y=r.RGBA32F),W===r.HALF_FLOAT&&(Y=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Y=te===St?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&Me&&(Y=Me.RGBA16_EXT),W===r.SHORT&&Me&&(Y=Me.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,T){let W;return R?T===null||T===Bn||T===Ms?W=r.DEPTH24_STENCIL8:T===zn?W=r.DEPTH32F_STENCIL8:T===wo&&(W=r.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bn||T===Ms?W=r.DEPTH_COMPONENT24:T===zn?W=r.DEPTH_COMPONENT32F:T===wo&&(W=r.DEPTH_COMPONENT16),W}function M(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==gi&&R.minFilter!==zi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){let T=new WeakRef(R);i.get(R).__ref=T,p.add(T),g.register(R,T,T)}function E(R){let T=i.get(R).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function L(R){G(R.target)}function N(R){I(R.target)}function G(R){R.removeEventListener("dispose",L),E(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",N),E(R),j(R)}function V(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):G(T))}p.clear(),d.clear()}function H(R){let T=i.get(R);if(T.__webglInit===void 0)return;let W=R.source,le=u.get(W);if(le){let re=le[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(R),Object.keys(le).length===0&&u.delete(W)}i.remove(R)}function U(R){let T=i.get(R);r.deleteTexture(T.__webglTexture);let W=R.source,le=u.get(W);delete le[T.__cacheKey],o.memory.textures--}function j(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&G(W),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let _e=0;_e<T.__webglFramebuffer[re].length;_e++)r.deleteFramebuffer(T.__webglFramebuffer[re][_e]);else r.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)r.deleteFramebuffer(T.__webglFramebuffer[re]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=R.textures;for(let re=0,_e=le.length;re<_e;re++){let Me=i.get(le[re]);Me.__webglTexture&&(r.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(le[re])}i.remove(R)}let k=0;function C(){k=0}function q(){return k}function we(R){k=R}function ze(){let R=k;return R>=n.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,R}function J(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function fe(R,T){let W=i.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let le=R.image;if(le===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+T)}function Te(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ae(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+T)}function Pe(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ae(W,R,T);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+T)}function me(R,T){let W=i.get(R);if(R.version>0&&W.__version!==R.version){B(W,R,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+T)}let De={[pc]:r.REPEAT,[Xn]:r.CLAMP_TO_EDGE,[mc]:r.MIRRORED_REPEAT},ve={[gi]:r.NEAREST,[Pm]:r.NEAREST_MIPMAP_NEAREST,[Da]:r.NEAREST_MIPMAP_LINEAR,[zi]:r.LINEAR,[$c]:r.LINEAR_MIPMAP_NEAREST,[yr]:r.LINEAR_MIPMAP_LINEAR},oe={[Nm]:r.NEVER,[Uf]:r.ALWAYS,[Fm]:r.LESS,[Ff]:r.LEQUAL,[Om]:r.EQUAL,[Of]:r.GEQUAL,[Um]:r.GREATER,[Bm]:r.NOTEQUAL};function Ue(R,T){if(T.type===zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zi||T.magFilter===$c||T.magFilter===Da||T.magFilter===yr||T.minFilter===zi||T.minFilter===$c||T.minFilter===Da||T.minFilter===yr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,De[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,De[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,De[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ve[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==Da&&T.minFilter!==yr||T.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),P(T));let le=T.source,re=u.get(le);re===void 0&&(re={},u.set(le,re));let _e=J(T);if(_e!==R.__cacheKey){re[_e]===void 0&&(re[_e]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),re[_e].usedTimes++;let Me=re[R.__cacheKey];Me!==void 0&&(re[R.__cacheKey].usedTimes--,Me.usedTimes===0&&U(T)),R.__cacheKey=_e,R.__webglTexture=re[_e].texture}return W}function K(R,T,W){return Math.floor(Math.floor(R/W)/T)}function ce(R,T,W,le){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,W,le,T.data);else{_e.sort((D,ee)=>D.start-ee.start);let Me=0;for(let D=1;D<_e.length;D++){let ee=_e[Me],Q=_e[D],xe=ee.start+ee.count,de=K(Q.start,T.width,4),ye=K(ee.start,T.width,4);Q.start<=xe+1&&de===ye&&K(Q.start+Q.count-1,T.width,4)===de?ee.count=Math.max(ee.count,Q.start+Q.count-ee.start):(++Me,_e[Me]=Q)}_e.length=Me+1;let Y=t.getParameter(r.UNPACK_ROW_LENGTH),te=t.getParameter(r.UNPACK_SKIP_PIXELS),ge=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let D=0,ee=_e.length;D<ee;D++){let Q=_e[D],xe=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),ye=xe%T.width,ue=Math.floor(xe/T.width),Se=de,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(r.TEXTURE_2D,0,ye,ue,Se,se,W,le,T.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,te),t.pixelStorei(r.UNPACK_SKIP_ROWS,ge)}}function ae(R,T,W){let le=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=r.TEXTURE_3D);let re=Ee(R,T),_e=T.source;t.bindTexture(le,R.__webglTexture,r.TEXTURE0+W);let Me=i.get(_e);if(_e.version!==Me.__version||re===!0){if(t.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=gt.getPrimaries(gt.workingColorSpace),ie=T.colorSpace===Mr?null:gt.getPrimaries(T.colorSpace),Ae=T.colorSpace===Mr||se===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let te=y(T.image,!1,n.maxTextureSize);te=Ie(T,te);let ge=s.convert(T.format,T.colorSpace),D=s.convert(T.type),ee=w(T.internalFormat,ge,D,T.normalized,T.colorSpace,T.isVideoTexture);Ue(le,T);let Q,xe=T.mipmaps,de=T.isVideoTexture!==!0,ye=Me.__version===void 0||re===!0,ue=_e.dataReady,Se=M(T,te);if(T.isDepthTexture)ee=v(T.format===Sr,T.type),ye&&(de?t.texStorage2D(r.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,ge,D,null));else if(T.isDataTexture)if(xe.length>0){de&&ye&&t.texStorage2D(r.TEXTURE_2D,Se,ee,xe[0].width,xe[0].height);for(let se=0,ie=xe.length;se<ie;se++)Q=xe[se],de?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,ge,D,Q.data):t.texImage2D(r.TEXTURE_2D,se,ee,Q.width,Q.height,0,ge,D,Q.data);T.generateMipmaps=!1}else de?(ye&&t.texStorage2D(r.TEXTURE_2D,Se,ee,te.width,te.height),ue&&ce(T,te,ge,D)):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,ge,D,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,ee,xe[0].width,xe[0].height,te.depth);for(let se=0,ie=xe.length;se<ie;se++)if(Q=xe[se],T.format!==Vn)if(ge!==null)if(de){if(ue)if(T.layerUpdates.size>0){let Ae=qf(Q.width,Q.height,T.format,T.type);for(let ne of T.layerUpdates){let Ne=Q.data.subarray(ne*Ae/Q.data.BYTES_PER_ELEMENT,(ne+1)*Ae/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ne,Q.width,Q.height,1,ge,Ne)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,te.depth,ge,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,ee,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ue&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,te.depth,ge,D,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,ee,Q.width,Q.height,te.depth,0,ge,D,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&ye&&t.texStorage2D(r.TEXTURE_2D,Se,ee,xe[0].width,xe[0].height);for(let se=0,ie=xe.length;se<ie;se++)Q=xe[se],T.format!==Vn?ge!==null?de?ue&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,se,ee,Q.width,Q.height,0,Q.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,ge,D,Q.data):t.texImage2D(r.TEXTURE_2D,se,ee,Q.width,Q.height,0,ge,D,Q.data)}else if(T.isDataArrayTexture)if(de){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,ee,te.width,te.height,te.depth),ue)if(T.layerUpdates.size>0){let se=qf(te.width,te.height,T.format,T.type);for(let ie of T.layerUpdates){let Ae=te.data.subarray(ie*se/te.data.BYTES_PER_ELEMENT,(ie+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,te.width,te.height,1,ge,D,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,ge,D,te.data);else if(T.isData3DTexture)de?(ye&&t.texStorage3D(r.TEXTURE_3D,Se,ee,te.width,te.height,te.depth),ue&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)):t.texImage3D(r.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,ge,D,te.data);else if(T.isFramebufferTexture){if(ye)if(de)t.texStorage2D(r.TEXTURE_2D,Se,ee,te.width,te.height);else{let se=te.width,ie=te.height;for(let Ae=0;Ae<Se;Ae++)t.texImage2D(r.TEXTURE_2D,Ae,ee,se,ie,0,ge,D,null),se>>=1,ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(T),se.onpaint=ie=>{let Ae=ie.changedElements;for(let ne of d)Ae.includes(ne.image)&&(ne.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,te);else{let Ae=r.RGBA,ne=r.RGBA,Ne=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ae,ne,Ne,te)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(xe.length>0){if(de&&ye){let se=Ye(xe[0]);t.texStorage2D(r.TEXTURE_2D,Se,ee,se.width,se.height)}for(let se=0,ie=xe.length;se<ie;se++)Q=xe[se],de?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,ge,D,Q):t.texImage2D(r.TEXTURE_2D,se,ee,ge,D,Q);T.generateMipmaps=!1}else if(de){if(ye){let se=Ye(te);t.texStorage2D(r.TEXTURE_2D,Se,ee,se.width,se.height)}ue&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,D,te)}else t.texImage2D(r.TEXTURE_2D,0,ee,ge,D,te);S(T)&&T.mipmapsAutoUpdate===!0&&x(le),Me.__version=_e.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function B(R,T,W){if(T.image.length!==6)return;let le=Ee(R,T),re=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+W);let _e=i.get(re);if(re.version!==_e.__version||le===!0){t.activeTexture(r.TEXTURE0+W);let Me=gt.getPrimaries(gt.workingColorSpace),Y=T.colorSpace===Mr?null:gt.getPrimaries(T.colorSpace),te=T.colorSpace===Mr||Me===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let ne=0;ne<6;ne++)!ge&&!D?ee[ne]=y(T.image[ne],!0,n.maxCubemapSize):ee[ne]=D?T.image[ne].image:T.image[ne],ee[ne]=Ie(T,ee[ne]);let Q=ee[0],xe=s.convert(T.format,T.colorSpace),de=s.convert(T.type),ye=w(T.internalFormat,xe,de,T.normalized,T.colorSpace),ue=T.isVideoTexture!==!0,Se=_e.__version===void 0||le===!0,se=re.dataReady,ie=M(T,Q);Ue(r.TEXTURE_CUBE_MAP,T);let Ae;if(T.isDepthTexture){if(ye=v(T.format===Sr,T.type),Se)if(ue)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ye,Q.width,Q.height);else for(let ne=0;ne<6;ne++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ye,Q.width,Q.height,0,xe,de,null)}else if(ge){ue&&Se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,ye,Q.width,Q.height);for(let ne=0;ne<6;ne++){Ae=ee[ne].mipmaps;for(let Ne=0;Ne<Ae.length;Ne++){let dt=Ae[Ne];T.format!==Vn?xe!==null?ue?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,dt.width,dt.height,xe,dt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,ye,dt.width,dt.height,0,dt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,dt.width,dt.height,xe,de,dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,ye,dt.width,dt.height,0,xe,de,dt.data)}}}else{if(Ae=T.mipmaps,ue&&Se){Ae.length>0&&ie++;let ne=Ye(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,ye,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(D){ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ee[ne].width,ee[ne].height,xe,de,ee[ne].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ye,ee[ne].width,ee[ne].height,0,xe,de,ee[ne].data);for(let Ne=0;Ne<Ae.length;Ne++){let nt=Ae[Ne].image[ne].image;ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,nt.width,nt.height,xe,de,nt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,ye,nt.width,nt.height,0,xe,de,nt.data)}}else{ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe,de,ee[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ye,xe,de,ee[ne]);for(let Ne=0;Ne<Ae.length;Ne++){let dt=Ae[Ne];ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,xe,de,dt.image[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,ye,xe,de,dt.image[ne])}}}S(T)&&T.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),_e.__version=re.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,W,le,re,_e){let Me=s.convert(W.format,W.colorSpace),Y=s.convert(W.type),te=w(W.internalFormat,Me,Y,W.normalized,W.colorSpace),ge=i.get(T),D=i.get(W);if(D.__renderTarget=T,!ge.__hasExternalTextures){let ee=Math.max(1,T.width>>_e),Q=Math.max(1,T.height>>_e);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,te,ee,Q,T.depth,0,Me,Y,null):t.texImage2D(re,_e,te,ee,Q,0,Me,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,re,D.__webglTexture,0,$e(T)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,re,D.__webglTexture,_e),t.bindFramebuffer(r.FRAMEBUFFER,null)}function qe(R,T,W){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let le=T.depthTexture,re=le&&le.isDepthTexture?le.type:null,_e=v(T.stencilBuffer,re),Me=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(T),_e,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(T),_e,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,_e,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,R)}else{let le=T.textures;for(let re=0;re<le.length;re++){let _e=le[re],Me=s.convert(_e.format,_e.colorSpace),Y=s.convert(_e.type),te=w(_e.internalFormat,Me,Y,_e.normalized,_e.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(T),te,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(T),te,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,te,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Oe(R,T,W){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(T.depthTexture);re.__renderTarget=T;let _e=le?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),le?me(T.depthTexture,0):fe(T.depthTexture,0);let Me=re.__webglTexture,Y=$e(T),te=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,ge=T.depthTexture.format===Sr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===pr)pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,te,Me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ge,te,Me,0);else if(T.depthTexture.format===Sr)pe(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,te,Me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ge,te,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(R){let T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=le}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)Oe(T.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],R,0):Oe(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=r.createRenderbuffer(),qe(T.__webglDepthbuffer[le],R,!1);else{let re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),qe(T.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ke(R,T,W){let le=i.get(R);T!==void 0&&he(le.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&ke(R)}function et(R){let T=R.texture,W=i.get(R),le=i.get(T);R.addEventListener("dispose",N),P(R);let re=R.textures,_e=R.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=T.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){W.__webglFramebuffer[Y]=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[Y][te]=r.createFramebuffer()}else W.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)W.__webglFramebuffer[Y]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Me)for(let Y=0,te=re.length;Y<te;Y++){let ge=i.get(re[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&pe(R)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Y=0;Y<re.length;Y++){let te=re[Y];W.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Y]);let ge=s.convert(te.format,te.colorSpace),D=s.convert(te.type),ee=w(te.internalFormat,ge,D,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Q=$e(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,W.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),qe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_e){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),Ue(r.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)he(W.__webglFramebuffer[Y][te],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,te);else he(W.__webglFramebuffer[Y],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(T)?x(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Y=0,te=re.length;Y<te;Y++){let ge=re[Y],D=i.get(ge),ee=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Ue(ee,ge),he(W.__webglFramebuffer,R,ge,r.COLOR_ATTACHMENT0+Y,ee,0),S(ge)&&x(ee)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Y,le.__webglTexture),Ue(Y,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)he(W.__webglFramebuffer[te],R,T,r.COLOR_ATTACHMENT0,Y,te);else he(W.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,Y,0);S(T)?x(Y):T.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ke(R)}function F(R){let T=R.textures;for(let W=0,le=T.length;W<le;W++){let re=T[W];if(S(re)&&re.mipmapsAutoUpdate===!0){let _e=b(R),Me=i.get(re).__webglTexture;t.bindTexture(_e,Me),x(_e),t.unbindTexture()}}}let ot=[];function Je(R){if(R.samples>0){if(pe(R)===!1){let T=R.textures,W=R.width,le=R.height,re=r.COLOR_BUFFER_BIT,_e=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=i.get(R),Y=T.length>1;if(Y)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let D=i.get(T[ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,W,le,0,0,W,le,re,r.NEAREST),l===!0&&(ot.length=0,ot.push(r.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ot.push(_e),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let D=i.get(T[ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,D,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function $e(R){return Math.min(n.maxSamples,R.samples)}function pe(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ie(R,T){let W=R.colorSpace,le=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==oa&&W!==Mr&&(gt.getTransfer(W)===St?(le!==Vn||re!==hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),T}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=C,this.getTextureUnits=q,this.setTextureUnits=we,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=Pe,this.setTextureCube=me,this.rebindTextures=Ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=he,this.useMultisampledRTT=pe,this.dispose=V}function Wb(r,e){function t(i,n=Mr){let s,o=gt.getTransfer(n);if(i===hn)return r.UNSIGNED_BYTE;if(i===Qc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Pf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cf)return r.BYTE;if(i===Rf)return r.SHORT;if(i===wo)return r.UNSIGNED_SHORT;if(i===Kc)return r.INT;if(i===Bn)return r.UNSIGNED_INT;if(i===zn)return r.FLOAT;if(i===kn)return r.HALF_FLOAT;if(i===Lf)return r.ALPHA;if(i===Df)return r.RGB;if(i===Vn)return r.RGBA;if(i===pr)return r.DEPTH_COMPONENT;if(i===Sr)return r.DEPTH_STENCIL;if(i===Nf)return r.RED;if(i===eh)return r.RED_INTEGER;if(i===qr)return r.RG;if(i===th)return r.RG_INTEGER;if(i===ih)return r.RGBA_INTEGER;if(i===Na||i===Fa||i===Oa||i===Ua)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===rh||i===sh||i===oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===lh||i===ch||i===hh||i===uh||i===Ba||i===fh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ah||i===lh)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ch)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return s.COMPRESSED_R11_EAC;if(i===uh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return s.COMPRESSED_RG11_EAC;if(i===fh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===yh||i===Sh||i===Mh||i===bh||i===wh||i===Th||i===Ah)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===Ch||i===Rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Eh)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ch)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ih||i===za||i===Lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ph)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Hr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Yn{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new ad,_={},y=t.getContextAttributes(),S=null,x=null,b=[],w=[],v=new be,M=null,P=null,E=new Bi;E.viewport=new kt;let L=new Bi;L.viewport=new kt;let N=[E,L],G=new Yc,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=b[J];return fe===void 0&&(fe=new po,b[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=b[J];return fe===void 0&&(fe=new po,b[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=b[J];return fe===void 0&&(fe=new po,b[J]=fe),fe.getHandSpace()};function H(J){let fe=w.indexOf(J.inputSource);if(fe===-1)return;let Te=b[fe];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||o),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let fe=w[J];fe!==null&&(w[J]=null,b[J].disconnect(fe))}I=null,V=null,m.reset();for(let J in _)delete _[J];if(e.setRenderTarget(S),u=null,f=null,d=null,n=null,x=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",U),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Pe=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Sr:pr,Pe=y.stencil?Ms:Bn);let De={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new an(f.textureWidth,f.textureHeight,{format:Vn,type:hn,depthTexture:new _r(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,t,Te),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new an(u.framebufferWidth,u.framebufferHeight,{format:Vn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ze.setContext(n),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let fe=0;fe<J.removed.length;fe++){let Te=J.removed[fe],Pe=w.indexOf(Te);Pe>=0&&(w[Pe]=null,b[Pe].disconnect(Te))}for(let fe=0;fe<J.added.length;fe++){let Te=J.added[fe],Pe=w.indexOf(Te);if(Pe===-1){for(let De=0;De<b.length;De++)if(De>=w.length){w.push(Te),Pe=De;break}else if(w[De]===null){w[De]=Te,Pe=De;break}if(Pe===-1)break}let me=b[Pe];me&&me.connect(Te)}}function k(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let fe=J.near,Te=J.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),G.near=L.near=E.near=fe,G.far=L.far=E.far=Te,(I!==G.near||V!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,V=G.far),G.layers.mask=J.layers.mask|6,E.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let Pe=J.parent,me=G.cameras;k(G,Pe);for(let De=0;De<me.length;De++)k(me[De],Pe);G.projectionMatrix.copy(E.projectionMatrix),G.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),C(J,G,Pe)};function C(J,fe,Te){Te===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=uo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(J){return _[J]};let q=null;function we(J,fe){if(h=fe.getViewerPose(c||o),p=fe,h!==null){let Te=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Pe=!1;Te.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let oe=0;oe<Te.length;oe++){let Ue=Te[oe],Ee=null;if(u!==null)Ee=u.getViewport(Ue);else{let ce=d.getViewSubImage(f,Ue);Ee=ce.viewport,oe===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let K=N[oe];K===void 0&&(K=new Bi,K.layers.enable(oe),K.viewport=new kt,N[oe]=K),K.matrix.fromArray(Ue.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ue.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),oe===0&&(G.matrix.copy(K.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(K)}let me=n.enabledFeatures;if(me&&me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let oe=d.getDepthInformation(Te[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,n.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let oe=0;oe<Te.length;oe++){let Ue=Te[oe].camera;if(Ue){let Ee=_[Ue];Ee||(Ee=new ga,_[Ue]=Ee);let K=d.getCameraImage(Ue);Ee.sourceTexture=K}}}}for(let Te=0;Te<b.length;Te++){let Pe=w[Te],me=b[Te];Pe!==null&&me!==void 0&&me.update(Pe,fe,c||o)}q&&q(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),p=null}let ze=new S0;ze.setAnimationLoop(we),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},qb=new Lt,I0=new tt;I0.set(-1,0,0,0,1,0,0,0,1);function Zb(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Wf(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function n(m,_,y,S,x){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),f(m,_),_.isMeshPhysicalMaterial&&u(m,_,x)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,y,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===li&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===li&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),S=y.envMap,x=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(I0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=S*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function u(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===li&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Jb(r,e,t,i){let n={},s={};function o(y,S){let x=S.program;i.uniformBlockBinding(y,x,n[y.id])}function a(y,S){let x=n[y.id];x===void 0&&(p(y),x=l(y),n[y.id]=x,y.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(y,b);let w=e.render.frame;s[y.id]!==w&&(c(y),s[y.id]=w)}function l(y){let S=r.createBuffer(),x=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,x,b),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){let S=n[y.id],x=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let w=0,v=x.length;w<v;w++){let M=x[w];if(Array.isArray(M))for(let P=0,E=M.length;P<E;P++)h(M[P],w,P,b);else h(M,w,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,S,x,b){if(f(y,S,x,b)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let E=v[P],L=g(E,!0);d(E,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,y.__data)}}function d(y,S,x){typeof y=="number"||typeof y=="boolean"?S[x]=y:y.isMatrix3?(S[x]=y.elements[0],S[x+1]=y.elements[1],S[x+2]=y.elements[2],S[x+3]=0,S[x+4]=y.elements[3],S[x+5]=y.elements[4],S[x+6]=y.elements[5],S[x+7]=0,S[x+8]=y.elements[6],S[x+9]=y.elements[7],S[x+10]=y.elements[8],S[x+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-x),x):y.toArray(S,x)}function f(y,S,x,b){let w=y.value,v=S+"_"+x;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);let M=b[v],P=!1;for(let E=0;E<w.length;E++)u(w[E],M,E)===!0&&(P=!0);return P}return u(w,b,v)}function u(y,S,x){if(S[x]===void 0)return typeof y=="number"||typeof y=="boolean"?S[x]=y:ArrayBuffer.isView(y)?S[x]=y.slice():S[x]=y.clone(),!0;{let b=S[x];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let S=y.uniforms,x=0,b=16;for(let v=0,M=S.length;v<M;v++){let P=Array.isArray(S[v])?S[v]:[S[v]];for(let E=0,L=P.length;E<L;E++){let N=P[E],G=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(S[v])||Array.isArray(N.value),V=x;for(let U=0,j=G.length;U<j;U++){let k=G[U],C=g(k,I),q=x%b,we=q%C.boundary,ze=q+we;x+=we,ze!==0&&b-ze<C.storage&&(x+=b-ze),U===0&&(V=x),x+=C.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((x-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let w=x%b;return w>0&&(x+=b-w),y.__size=x,y.__cache={},this}function g(y,S){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let S=y.target;S.removeEventListener("dispose",m),r.deleteBuffer(n[S.id]),delete n[S.id],delete s[S.id]}function _(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:o,update:a,dispose:_}}var $b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Kb(){return jn===null&&(jn=new yc($b,16,16,qr,kn),jn.name="DFG_LUT",jn.minFilter=zi,jn.magFilter=zi,jn.wrapS=Xn,jn.wrapT=Xn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Uh=class{constructor(e={}){let{canvas:t=km(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=hn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=u,m=new Set([ih,th,eh]),_=new Set([hn,Bn,wo,Ms,Qc,jc]),y=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,w=null,v=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,N=null,G=null,I=null,V=null;this._outputColorSpace=Ui;let H=0,U=0,j=null,k=-1,C=null,q=new kt,we=new kt,ze=null,J=new it(0),fe=0,Te=t.width,Pe=t.height,me=1,De=null,ve=null,oe=new kt(0,0,Te,Pe),Ue=new kt(0,0,Te,Pe),Ee=!1,K=new gs,ce=new Sc,ae=!1,B=!1,he=new Lt,qe=new z,Oe=new kt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function et(){return j===null?me:1}let F=i;function ot(A,O){return t.getContext(A,O)}let Je,$e,pe,ut,Ie,Ye,R,T,W,le,re,_e,Me,Y,te,ge,D,ee,Q,xe,de,ye,ue;try{let A={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ne,!1),F===null){let O="webgl2";if(F=ot(O,A),F===null)throw ot(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(A){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),je("WebGLRenderer: "+A.message),A}function Se(){Je=new lM(F),Je.init(),de=new Wb(F,Je),$e=new KS(F,Je,e,de),pe=new Gb(F,Je),$e.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),G=F.createFramebuffer(),I=F.createFramebuffer(),V=F.createFramebuffer(),ut=new uM(F),Ie=new Cb,Ye=new Hb(F,Je,pe,Ie,$e,de,ut),R=new aM(E),T=new dx(F),ye=new JS(F,T),W=new cM(F,T,ut,ye),le=new dM(F,W,T,ye,ut),ee=new fM(F,$e,Ye),te=new QS(Ie),re=new Eb(E,R,Je,$e,ye,te),_e=new Zb(E,Ie),Me=new Pb,Y=new Ob(Je),D=new ZS(E,R,pe,le,p,l),ge=new Vb(E,le,$e),ue=new Jb(F,ut,$e,pe),Q=new $S(F,Je,ut),xe=new hM(F,Je,ut),ut.programs=re.programs,E.capabilities=$e,E.extensions=Je,E.properties=Ie,E.renderLists=Me,E.shadowMap=ge,E.state=pe,E.info=ut}g!==hn&&(P=new mM(g,t.width,t.height,a,n,s));let se=new ld(E,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(Te,Pe,!1))},this.getSize=function(A){return A.set(Te,Pe)},this.setSize=function(A,O,$=!0){if(se.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Pe=O,t.width=Math.floor(A*me),t.height=Math.floor(O*me),$===!0&&(t.style.width=A+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Te*me,Pe*me).floor()},this.setDrawingBufferSize=function(A,O,$){Te=A,Pe=O,me=$,t.width=Math.floor(A*$),t.height=Math.floor(O*$),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(g===hn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,O,$,X){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,O,$,X),pe.viewport(q.copy(oe).multiplyScalar(et()).round())},this.getScissor=function(A){return A.copy(Ue)},this.setScissor=function(A,O,$,X){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,O,$,X),pe.scissor(we.copy(Ue).multiplyScalar(et()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){pe.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,$=!0){let X=0;if(A){let Z=!1;if(j!==null){let Re=j.texture.format;Z=m.has(Re)}if(Z){let Re=j.texture.type,Ge=_.has(Re),Ce=D.getClearColor(),Fe=D.getClearAlpha(),Xe=Ce.r,rt=Ce.g,pt=Ce.b;Ge?(y[0]=Xe,y[1]=rt,y[2]=pt,y[3]=Fe,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=Xe,S[1]=rt,S[2]=pt,S[3]=Fe,F.clearBufferiv(F.COLOR,0,S))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),D.dispose(),Me.dispose(),Y.dispose(),Ye.dispose(),Ie.dispose(),R.dispose(),le.dispose(),W.dispose(),ye.dispose(),ue.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",At),se.removeEventListener("sessionend",yt),si.stop()};function ie(A){A.preventDefault(),zf("WebGLRenderer: Context Lost."),L=!0}function Ae(){zf("WebGLRenderer: Context Restored."),L=!1;let A=ut.autoReset,O=ge.enabled,$=ge.autoUpdate,X=ge.needsUpdate,Z=ge.type;Se(),ut.autoReset=A,ge.enabled=O,ge.autoUpdate=$,ge.needsUpdate=X,ge.type=Z}function ne(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){let O=A.target;O.removeEventListener("dispose",Ne),dt(O)}function dt(A){nt(A),Ie.remove(A)}function nt(A){let O=Ie.get(A).programs;O!==void 0&&(O.forEach(function($){re.releaseProgram($)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,X,Z,Re){O===null&&(O=ke);let Ge=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=xn(A,O,$,X,Z);pe.setMaterial(X,Ge);let Fe=$.index,Xe=1;if(X.wireframe===!0){if(Fe=W.getWireframeAttribute($),Fe===void 0)return;Xe=2}let rt=$.drawRange,pt=$.attributes.position,He=rt.start*Xe,mt=(rt.start+rt.count)*Xe;Re!==null&&(He=Math.max(He,Re.start*Xe),mt=Math.min(mt,(Re.start+Re.count)*Xe)),Fe!==null?(He=Math.max(He,0),mt=Math.min(mt,Fe.count)):pt!=null&&(He=Math.max(He,0),mt=Math.min(mt,pt.count));let ei=mt-He;if(ei<0||ei===1/0)return;ye.setup(Z,X,Ce,$,Fe);let Pt,Ct=Q;if(Fe!==null&&(Pt=T.get(Fe),Ct=xe,Ct.setIndex(Pt)),Z.isMesh)X.wireframe===!0?(pe.setLineWidth(X.wireframeLinewidth*et()),Ct.setMode(F.LINES)):Ct.setMode(F.TRIANGLES);else if(Z.isLine){let wi=X.linewidth;wi===void 0&&(wi=1),pe.setLineWidth(wi*et()),Z.isLineSegments?Ct.setMode(F.LINES):Z.isLineLoop?Ct.setMode(F.LINE_LOOP):Ct.setMode(F.LINE_STRIP)}else Z.isPoints?Ct.setMode(F.POINTS):Z.isSprite&&Ct.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let wi=Z._multiDrawStarts,We=Z._multiDrawCounts,Oi=Z._multiDrawCount,xt=Fe?T.get(Fe).bytesPerElement:1,ls=Ie.get(X).currentProgram.getUniforms();for(let Ti=0;Ti<Oi;Ti++)ls.setValue(F,"_gl_DrawID",Ti),Ct.render(wi[Ti]/xt,We[Ti])}else if(Z.isInstancedMesh)Ct.renderInstances(He,ei,Z.count);else if($.isInstancedBufferGeometry){let wi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,We=Math.min($.instanceCount,wi);Ct.renderInstances(He,ei,We)}else Ct.render(He,ei)};function Nt(A,O,$,X){N!==null&&A.isNodeMaterial&&N.setObject(X,A),ae===!0&&te.setState(A,$,!1),A.transparent===!0&&A.side===wn&&A.forceSinglePass===!1?(A.side=li,A.needsUpdate=!0,rn(A,O,X),A.side=bn,A.needsUpdate=!0,rn(A,O,X),A.side=wn):rn(A,O,X)}this.compile=function(A,O,$=null){$===null&&($=A),N!==null&&N.renderStart(A,O,$),w=Y.get($),w.init(O),M.push(w),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),B=this.localClippingEnabled,ae=te.init(this.clippingPlanes,B),ae===!0&&te.setGlobalState(this.clippingPlanes,O),N!==null&&ge.render(w.state.shadowsArray,$,O);let X=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Re=Z.material;if(Re)if(Array.isArray(Re))for(let Ge=0;Ge<Re.length;Ge++){let Ce=Re[Ge];Nt(Ce,$,O,Z),X.add(Ce)}else Nt(Re,$,O,Z),X.add(Re)}),w=M.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(A,O,$=null){let X=this.compile(A,O,$);return new Promise(Z=>{function Re(){if(X.forEach(function(Ge){let Fe=Ie.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&X.delete(Ge)}),X.size===0){Z(A);return}setTimeout(Re,10)}Je.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Qt=null;function Ft(A){Qt&&Qt(A)}function At(){si.stop()}function yt(){si.start()}let si=new S0;si.setAnimationLoop(Ft),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(A){Qt=A,se.setAnimationLoop(A),A===null?si.stop():si.start()},se.addEventListener("sessionstart",At),se.addEventListener("sessionend",yt),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(A,O);let $=se.enabled===!0&&se.isPresenting===!0,X=P!==null&&(j===null||$)&&P.begin(E,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,j),w=Y.get(A,M.length),w.init(O),w.state.textureUnits=Ye.getTextureUnits(),M.push(w),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ce.setFromArrayCamera(O):K.setFromProjectionMatrix(he,Sn,O.reversedDepth),B=this.localClippingEnabled,ae=te.init(this.clippingPlanes,B),b=Me.get(A,v.length),b.init(),v.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ge=E.xr.getDepthSensingMesh();Ge!==null&&Et(Ge,O,-1/0,E.sortObjects)}Et(A,O,0,E.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),E.sortObjects===!0&&b.sort(De,ve),Ke=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ke&&D.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&te.beginShadows();let Z=w.state.shadowsArray;if(ge.render(Z,A,O),ae===!0&&te.endShadows(),(X&&P.hasRenderPass())===!1){let Ge=b.opaque,Ce=b.transmissive;if(w.setupLights(),O.isArrayCamera){let Fe=O.cameras;if(Ce.length>0)for(let Xe=0,rt=Fe.length;Xe<rt;Xe++){let pt=Fe[Xe];nn(Ge,Ce,A,pt)}Ke&&D.render(A);for(let Xe=0,rt=Fe.length;Xe<rt;Xe++){let pt=Fe[Xe];bi(b,A,pt,pt.viewport)}}else Ce.length>0&&nn(Ge,Ce,A,O),Ke&&D.render(A),bi(b,A,O)}j!==null&&U===0&&(Ye.updateMultisampleRenderTarget(j),Ye.updateRenderTargetMipmap(j)),X&&P.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),ye.resetDefaultState(),k=-1,C=null,M.pop(),M.length>0?(w=M[M.length-1],Ye.setTextureUnits(w.state.textureUnits),ae===!0&&te.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,N!==null&&N.renderEnd()};function Et(A,O,$,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Ge=O.isArrayCamera?ce:K;if(!A.frustumCulled||A.intersectsFrustum(Ge)){X&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let Ce=le.update(A),Fe=A.material;Fe.visible&&b.push(A,Ce,Fe,$,Oe.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ge=O.isArrayCamera?ce:K;if(!A.frustumCulled||A.intersectsFrustum(Ge)){let Ce=le.update(A),Fe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Fe)){let Xe=Ce.groups;for(let rt=0,pt=Xe.length;rt<pt;rt++){let He=Xe[rt],mt=Fe[He.materialIndex];mt&&mt.visible&&b.push(A,Ce,mt,$,Oe.z,He,O)}}else Fe.visible&&b.push(A,Ce,Fe,$,Oe.z,null,O)}}}let Re=A.children;for(let Ge=0,Ce=Re.length;Ge<Ce;Ge++)Et(Re[Ge],O,$,X)}function bi(A,O,$,X){let{opaque:Z,transmissive:Re,transparent:Ge}=A;w.setupLightsView($),ae===!0&&te.setGlobalState(E.clippingPlanes,$),X&&pe.viewport(q.copy(X)),Z.length>0&&Xt(Z,O,$),Re.length>0&&Xt(Re,O,$),Ge.length>0&&Xt(Ge,O,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function nn(A,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let He=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:He?kn:hn,minFilter:yr,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Re=w.state.transmissionRenderTarget[X.id],Ge=X.viewport||q;Re.setSize(Ge.z*E.transmissionResolutionScale,Ge.w*E.transmissionResolutionScale);let Ce=E.getRenderTarget(),Fe=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Re),E.getClearColor(J),fe=E.getClearAlpha(),fe<1&&E.setClearColor(16777215,.5),E.clear(),Ke&&D.render($);let rt=E.toneMapping;E.toneMapping=Qn;let pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),ae===!0&&te.setGlobalState(E.clippingPlanes,X),Xt(A,$,X),Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re),Je.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let mt=0,ei=O.length;mt<ei;mt++){let Pt=O[mt],{object:Ct,geometry:wi,material:We,group:Oi}=Pt;if(We.side===wn&&Ct.layers.test(X.layers)){let xt=We.side;We.side=li,We.needsUpdate=!0,jt(Ct,$,X,wi,We,Oi),We.side=xt,We.needsUpdate=!0,He=!0}}He===!0&&(Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re))}E.setRenderTarget(Ce,Fe,Xe),E.setClearColor(J,fe),pt!==void 0&&(X.viewport=pt),E.toneMapping=rt}function Xt(A,O,$){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Re=A.length;Z<Re;Z++){let Ge=A[Z],{object:Ce,geometry:Fe,group:Xe}=Ge,rt=Ge.material;rt.allowOverride===!0&&X!==null&&(rt=X),Ce.layers.test($.layers)&&jt(Ce,O,$,Fe,rt,Xe)}}function jt(A,O,$,X,Z,Re){N!==null&&Z.isNodeMaterial&&N.setObject(A,Z),A.onBeforeRender(E,O,$,X,Z,Re),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,O,$,X,A,Re),Z.transparent===!0&&Z.side===wn&&Z.forceSinglePass===!1?(Z.side=li,Z.needsUpdate=!0,E.renderBufferDirect($,O,X,Z,A,Re),Z.side=bn,Z.needsUpdate=!0,E.renderBufferDirect($,O,X,Z,A,Re),Z.side=wn):E.renderBufferDirect($,O,X,Z,A,Re),A.onAfterRender(E,O,$,X,Z,Re)}function oi(A){let O=0;for(let $ of A)$.texture!==null&&O++;return O}function rn(A,O,$){O.isScene!==!0&&(O=ke);let X=Ie.get(A),Z=w.state.lights,Re=w.state.shadowsArray,Ge=Z.state.version,Ce=re.getParameters(A,Z.state,Re,O,$,w.state.lightProbeGridArray),Fe=re.getProgramCacheKey(Ce),Xe=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=R.get(A.envMap||X.environment,rt),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",Ne),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let pt=Xe.get(Fe);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===Ge)return Yt(A,Ce),pt}else Ce.uniforms=re.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,$,Ce),A.onBeforeCompile(Ce,E),pt=re.acquireProgram(Ce,Fe),Xe.set(Fe,pt),X.uniforms=Ce.uniforms;let He=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=te.uniform),Yt(A,Ce),X.needsLights=El(A),X.lightsStateVersion=Ge,X.needsLights&&(He.ambientLightColor.value=Z.state.ambient,He.lightProbe.value=Z.state.probe,He.sunLights.value=Z.state.sun,He.sunLightShadows.value=Z.state.sunShadow,He.directionalLights.value=Z.state.directional,He.directionalLightShadows.value=Z.state.directionalShadow,He.spotLights.value=Z.state.spot,He.spotLightShadows.value=Z.state.spotShadow,He.rectAreaLights.value=Z.state.rectArea,He.ltc_1.value=Z.state.rectAreaLTC1,He.ltc_2.value=Z.state.rectAreaLTC2,He.pointLights.value=Z.state.point,He.pointLightShadows.value=Z.state.pointShadow,He.hemisphereLights.value=Z.state.hemi,He.sunShadowMatrix.value=Z.state.sunShadowMatrix,He.sunShadowCascade.value=Z.state.sunShadowCascade,He.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,He.spotLightMatrix.value=Z.state.spotLightMatrix,He.spotLightMap.value=Z.state.spotLightMap,He.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=oi(w.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function Xs(A,O,$,X,Z){let Re=Ie.get(A),Ge=Re.currentProgram.id+","+X+","+Z,Ce=Re.programVariants.get(Ge);return Ce===void 0?(Ce=rn(A,O,$),Re.programVariants.set(Ge,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=X,Re.toneMapping=Z),Ce}function ai(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=To.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Yt(A,O){let $=Ie.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function xn(A,O,$,X,Z){O.isScene!==!0&&(O=ke),Ye.resetTextureUnits();let Re=O.fog,Ge=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Ce=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gt.workingColorSpace,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=R.get(X.envMap||Ge,Fe),rt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,ei=!!$.morphAttributes.color,Pt=Qn;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wi=Ct!==void 0?Ct.length:0,We=Ie.get(X),Oi=w.state.lights;if(ae===!0&&(B===!0||A!==C)){let Ut=A===C&&X.id===k;te.setState(X,A,Ut)}let xt=!1,ls=!1;X.version===We.__version?We.needsLights&&We.lightsStateVersion!==Oi.state.version||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==Xe||X.fog===!0&&We.fog!==Re||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==pt||We.morphTargets!==He||We.morphNormals!==mt||We.morphColors!==ei||We.morphTargetsCount!==wi||We.numLightProbeGrids!==oi(w.state.lightProbeGridArray)?xt=!0:(We.outputColorSpace!==Ce||We.toneMapping!==Pt)&&(ls=!0):(xt=!0,We.__version=X.version);let Ti=We.currentProgram;(xt===!0||ls===!0)&&(Ti=ls===!0?Xs(X,O,Z,Ce,Pt):rn(X,O,Z),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Ti,We));let Cl=!1,Nr=!1,cs=!1,vt=Ti.getUniforms(),xi=We.uniforms;if(pe.useProgram(Ti.program)&&(Cl=!0,Nr=!0,cs=!0),X.id!==k&&(k=X.id,Nr=!0),Cl||C!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",A.projectionMatrix),vt.setValue(F,"viewMatrix",A.matrixWorldInverse);let pi=vt.map.cameraPosition;pi!==void 0&&pi.setValue(F,qe.setFromMatrixPosition(A.matrixWorld)),$e.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Nr=!0,cs=!0)}if(We.needsLights&&(Oi.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",Oi.state.sunShadowMap,Ye),Oi.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",Oi.state.directionalShadowMap,Ye),Oi.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",Oi.state.spotShadowMap,Ye),Oi.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",Oi.state.pointShadowMap,Ye)),Z.isSkinnedMesh){vt.setOptional(F,Z,"bindMatrix"),vt.setOptional(F,Z,"bindMatrixInverse");let Ut=Z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(F,"boneTexture",Ut.boneTexture,Ye))}Z.isBatchedMesh&&(vt.setOptional(F,Z,"batchingTexture"),vt.setValue(F,"batchingTexture",Z._matricesTexture,Ye),vt.setOptional(F,Z,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",Z._indirectTexture,Ye),vt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",Z._colorsTexture,Ye));let Ln=$.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ee.update(Z,$,Ti),(Nr||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,vt.setValue(F,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(xi.envMapIntensity.value=O.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=Kb()),Nr){if(vt.setValue(F,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&Zo(xi,cs),Re&&X.fog===!0&&_e.refreshFogUniforms(xi,Re),_e.refreshMaterialUniforms(xi,X,me,Pe,w.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){let Ut=x,pi=0;for(let ar of w.state.lightProbeGridArray)ar.texture!==null&&(Ut.textures[pi]=ar.texture,Ut.min[pi]=ar.boundingBox.min,Ut.max[pi]=ar.boundingBox.max,Ut.resolution[pi]=ar.resolution,pi++);for(let ar in Ut)Ut[ar].length=pi;xi.probesSH.value=Ut.textures,xi.probesMin.value=Ut.min,xi.probesMax.value=Ut.max,xi.probesResolution.value=Ut.resolution}To.upload(F,ai(We),xi,Ye)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(To.upload(F,ai(We),xi,Ye),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(F,"center",Z.center),vt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),vt.setValue(F,"normalMatrix",Z.normalMatrix),vt.setValue(F,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Ut=X.uniformsGroups;for(let pi=0,ar=Ut.length;pi<ar;pi++){let Tp=Ut[pi];ue.update(Tp,Ti),ue.bind(Tp,Ti)}}return Ti}function Zo(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function El(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,O,$){let X=Ie.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ie.get(A.texture).__webglTexture=O,Ie.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let $=Ie.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){j=A,H=O,U=$;let X=null,Z=!1,Re=!1;if(A){let Ce=Ie.get(A);if(Ce.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),q.copy(A.viewport),we.copy(A.scissor),ze=A.scissorTest,pe.viewport(q),pe.scissor(we),pe.setScissorTest(ze),k=-1;return}else if(Ce.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(Ce.__hasExternalTextures)Ye.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Ce.__boundDepthTexture!==rt){if(rt!==null&&Ie.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Re=!0);let Xe=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?X=Xe[O][$]:X=Xe[O],Z=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?X=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[$]:X=Xe,q.copy(A.viewport),we.copy(A.scissor),ze=A.scissorTest}else q.copy(oe).multiplyScalar(me).floor(),we.copy(Ue).multiplyScalar(me).floor(),ze=Ee;if($!==0&&(X=G),pe.bindFramebuffer(F.FRAMEBUFFER,X)&&pe.drawBuffers(A,X),pe.viewport(q),pe.scissor(we),pe.setScissorTest(ze),Z){let Ce=Ie.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,$)}else if(Re){let Ce=O;for(let Fe=0;Fe<A.textures.length;Fe++){let Xe=Ie.get(A.textures[Fe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,$,Ce)}}else if(A!==null&&$!==0){let Ce=Ie.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,$)}k=-1};function Dr(A){let O=Ie.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=$e.textureFormatReadable(A.format),O.__typeReadable=$e.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,$,X,Z,Re,Ge,Ce=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){pe.bindFramebuffer(F.FRAMEBUFFER,Fe);try{let Xe=A.textures[Ce],rt=Xe.format,pt=Xe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let He=Dr(Xe);if(He.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&$>=0&&$<=A.height-Z&&F.readPixels(O,$,X,Z,de.convert(rt),de.convert(pt),Re)}finally{let Xe=j!==null?Ie.get(j).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,X,Z,Re,Ge,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(O>=0&&O<=A.width-X&&$>=0&&$<=A.height-Z){pe.bindFramebuffer(F.FRAMEBUFFER,Fe);let Xe=A.textures[Ce],rt=Xe.format,pt=Xe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let He=Dr(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,mt),F.bufferData(F.PIXEL_PACK_BUFFER,Re.byteLength,F.STREAM_READ),F.readPixels(O,$,X,Z,de.convert(rt),de.convert(pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ei=j!==null?Ie.get(j).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,ei);let Pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gm(F,Pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Re),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(mt),F.deleteSync(Pt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,$=0){let X=Math.pow(2,-$),Z=Math.floor(A.image.width*X),Re=Math.floor(A.image.height*X),Ge=O!==null?O.x:0,Ce=O!==null?O.y:0;Ye.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ge,Ce,Z,Re),pe.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,X=null,Z=0,Re=0){let Ge,Ce,Fe,Xe,rt,pt,He,mt,ei,Pt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if($!==null)Ge=$.max.x-$.min.x,Ce=$.max.y-$.min.y,Fe=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,rt=$.min.y,pt=$.isBox3?$.min.z:0;else{let vt=Math.pow(2,-Z);Ge=Math.floor(Pt.width*vt),Ce=Math.floor(Pt.height*vt),A.isDataArrayTexture?Fe=Pt.depth:A.isData3DTexture?Fe=Math.floor(Pt.depth*vt):Fe=1,Xe=0,rt=0,pt=0}X!==null?(He=X.x,mt=X.y,ei=X.z):(He=0,mt=0,ei=0);let Ct=de.convert(O.format),wi=de.convert(O.type),We;O.isData3DTexture?(Ye.setTexture3D(O,0),We=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),We=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),We=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Oi=pe.getParameter(F.UNPACK_ROW_LENGTH),xt=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),ls=pe.getParameter(F.UNPACK_SKIP_PIXELS),Ti=pe.getParameter(F.UNPACK_SKIP_ROWS),Cl=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),pe.pixelStorei(F.UNPACK_SKIP_ROWS,rt),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,pt);let Nr=A.isDataArrayTexture||A.isData3DTexture,cs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let vt=Ie.get(A),xi=Ie.get(O),Ln=Ie.get(vt.__renderTarget),Ut=Ie.get(xi.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let pi=0;pi<Fe;pi++)Nr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,Z,pt+pi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(O).__webglTexture,Re,ei+pi)),F.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ce,He,mt,He+Ge,mt+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ie.has(A)){let vt=Ie.get(A),xi=Ie.get(O);pe.bindFramebuffer(F.READ_FRAMEBUFFER,I),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Ln=0;Ln<Fe;Ln++)Nr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,Z,pt+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,Z),cs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xi.__webglTexture,Re,ei+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xi.__webglTexture,Re),Z!==0?F.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ce,He,mt,He+Ge,mt+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):cs?F.copyTexSubImage3D(We,Re,He,mt,ei+Ln,Xe,rt,Ge,Ce):F.copyTexSubImage2D(We,Re,He,mt,Xe,rt,Ge,Ce);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(We,Re,He,mt,ei,Ge,Ce,Fe,Ct,wi,Pt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(We,Re,He,mt,ei,Ge,Ce,Fe,Ct,Pt.data):F.texSubImage3D(We,Re,He,mt,ei,Ge,Ce,Fe,Ct,wi,Pt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Re,He,mt,Ge,Ce,Ct,wi,Pt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Re,He,mt,Pt.width,Pt.height,Ct,Pt.data):F.texSubImage2D(F.TEXTURE_2D,Re,He,mt,Ge,Ce,Ct,wi,Pt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Oi),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,ls),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Ti),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,Cl),Re===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(We),pe.unbindTexture()},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){H=0,U=0,j=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Vt=new Un,kh=new z,L0=new be,D0=new be,N0=new be,Wa=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,i=this.weightAttribute,n=e?e.count/3:t.count/3,s=new Float32Array(n);for(let l=0;l<n;l++){let c=1,h=3*l,d=3*l+1,f=3*l+2;e&&(h=e.getX(h),d=e.getX(d),f=e.getX(f)),i&&(c=i.getX(h)+i.getX(d)+i.getX(f)),Vt.a.fromBufferAttribute(t,h),Vt.b.fromBufferAttribute(t,d),Vt.c.fromBufferAttribute(t,f),c*=Vt.getArea(),s[l]=c}let o=new Float32Array(n),a=0;for(let l=0;l<n;l++)a+=s[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,i,n){let s=this._sampleFaceIndex();return this._sampleFace(s,e,t,i,n)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,i=0,n=t.length-1,s=-1;for(;i<=n;){let o=Math.ceil((i+n)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?n=o-1:i=o+1}return s}_sampleFace(e,t,i,n,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,d=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),d=l.getX(d)),Vt.a.fromBufferAttribute(this.positionAttribute,c),Vt.b.fromBufferAttribute(this.positionAttribute,h),Vt.c.fromBufferAttribute(this.positionAttribute,d),t.set(0,0,0).addScaledVector(Vt.a,o).addScaledVector(Vt.b,a).addScaledVector(Vt.c,1-(o+a)),i!==void 0&&(this.normalAttribute!==void 0?(Vt.a.fromBufferAttribute(this.normalAttribute,c),Vt.b.fromBufferAttribute(this.normalAttribute,h),Vt.c.fromBufferAttribute(this.normalAttribute,d),i.set(0,0,0).addScaledVector(Vt.a,o).addScaledVector(Vt.b,a).addScaledVector(Vt.c,1-(o+a)).normalize()):Vt.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(Vt.a.fromBufferAttribute(this.colorAttribute,c),Vt.b.fromBufferAttribute(this.colorAttribute,h),Vt.c.fromBufferAttribute(this.colorAttribute,d),kh.set(0,0,0).addScaledVector(Vt.a,o).addScaledVector(Vt.b,a).addScaledVector(Vt.c,1-(o+a)),n.r=kh.x,n.g=kh.y,n.b=kh.z),s!==void 0&&this.uvAttribute!==void 0&&(L0.fromBufferAttribute(this.uvAttribute,c),D0.fromBufferAttribute(this.uvAttribute,h),N0.fromBufferAttribute(this.uvAttribute,d),s.set(0,0).addScaledVector(L0,o).addScaledVector(D0,a).addScaledVector(N0,1-(o+a))),this}};function br(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function H0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var ji={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},$a={duration:.5,overwrite:!1,delay:0},wd,yi,Ot,An=1e8,Tt=1/An,gd=Math.PI*2,Qb=gd/4,jb=0,W0=Math.sqrt,e1=Math.cos,t1=Math.sin,fi=function(e){return typeof e=="string"},qt=function(e){return typeof e=="function"},Tr=function(e){return typeof e=="number"},Qh=function(e){return typeof e>"u"},nr=function(e){return typeof e=="object"},Qi=function(e){return e!==!1},Td=function(){return typeof window<"u"},Vh=function(e){return qt(e)||fi(e)},X0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pi=Array.isArray,i1=/random\([^)]+\)/g,n1=/,\s*/g,F0=/(?:-?\.?\d|\.)+/gi,Ad=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Cs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,cd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ed=/[+-]=-?[.\d]+/,r1=/[^,'"\[\]\s]+/gi,s1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ht,tr,_d,Cd,dn={},Xh={},Y0,q0=function(e){return(Xh=Co(e,dn))&&Ii},jh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ka=function(e,t){return!t&&console.warn(e)},Z0=function(e,t){return e&&(dn[e]=t)&&Xh&&(Xh[e]=t)||dn},Qa=function(){return 0},o1={suppressEvents:!0,isStart:!0,kill:!1},Gh={suppressEvents:!0,kill:!1},a1={suppressEvents:!0},Rd={},Jr=[],vd={},J0,$i={},hd={},O0=30,Hh=[],Pd="",Id=function(e){var t=e[0],i,n;if(nr(t)||qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Hh.length;n--&&!Hh[n].targetTest(t););i=Hh[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new Fd(e[n],i)))||e.splice(n,1);return e},$r=function(e){return e._gsap||Id(En(e))[0]._gsap},Ld=function(e,t,i){return(i=e[t])&&qt(i)?e[t]():Qh(i)&&e.getAttribute&&e.getAttribute(t)||i},Vi=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},Rs=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},l1=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Yh=function(){var e=Jr.length,t=Jr.slice(0),i,n;for(vd={},Jr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Dd=function(e){return!!(e._initted||e._startAt||e.add)},$0=function(e,t,i,n){Jr.length&&!yi&&Yh(),e.render(t,i,n||!!(yi&&t<0&&Dd(e))),Jr.length&&!yi&&Yh()},K0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(r1).length<2?t:fi(e)?e.trim():e},Q0=function(e){return e},pn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},c1=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Co=function(e,t){for(var i in t)e[i]=t[i];return e},U0=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=nr(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},qh=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},qa=function(e){var t=e.parent||Ht,i=e.keyframes?c1(Pi(e.keyframes)):pn;if(Qi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},h1=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},j0=function(e,t,i,n,s){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},eu=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},Kr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ts=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},u1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},xd=function(e,t,i,n){return e._startAt&&(yi?e._startAt.revert(Gh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},f1=function r(e){return!e||e._ts&&r(e.parent)},B0=function(e){return e._repeat?Ro(e._tTime,e=e.duration()+e._rDelay)*e:0},Ro=function(e,t){var i=Math.floor(e=Gt(e/t));return e&&i===e?i-1:i},Zh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},tu=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},iu=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Gt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),tu(e),i._dirty||Ts(i,e)),e},eg=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Zh(e.rawTime(),t),(!t._dur||il(0,t.totalDuration(),i)-t._tTime>Tt)&&t.render(i,!0)),Ts(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Tt}},ir=function(e,t,i,n){return t.parent&&Kr(t),t._start=Gt((Tr(i)?i:!i&&Jh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Ht?Tn(e,i,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),j0(e,t,"_first","_last",e._sort?"_start":0),Jh(t)||(e._recent=t),n||eg(e,t),e._ts<0&&iu(e,e._tTime),e},tg=function(e,t){return(dn.ScrollTrigger||jh("scrollTrigger",t))&&dn.ScrollTrigger.create(t,e)},ig=function(e,t,i,n,s){if(Bd(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!yi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&J0!==Ki.frame)return Jr.push(e),e._lazy=[s,n],1},d1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Jh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},p1=function(e,t,i,n){var s=e.ratio,o=t<0||!t&&(!e._start&&d1(e)&&!(!e._initted&&Jh(e))||(e._ts<0||e._dp._ts<0)&&!Jh(e))?0:1,a=e._rDelay,l=0,c,h,d;if(a&&e._repeat&&(l=il(0,e._tDur,t),h=Ro(l,a),e._yoyo&&h&1&&(o=1-o),h!==Ro(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||yi||n||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&ig(e,t,n,i,l))return;for(d=e._zTime,e._zTime=t||(i?Tt:0),i||(i=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&xd(e,t,i,!0),e._onUpdate&&!i&&fn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&fn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Kr(e,1),!i&&!yi&&(fn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},m1=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},Po=function(e,t,i,n){var s=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Gt(o*(s+1)+e._rDelay*s):o,a>0&&!n&&iu(e,e._tTime=e._tDur*a),e.parent&&tu(e),i||Ts(e.parent,e),e},z0=function(e){return e instanceof Ri?Ts(e):Po(e,e._dur)},g1={_start:0,endTime:Qa,totalDuration:Qa},Tn=function r(e,t,i){var n=e.labels,s=e._recent||g1,o=e.duration()>=An?s.endTime(!1):e._dur,a,l,c;return fi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Pi(i)?i[0]:i).totalDuration()),a>1?r(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Za=function(e,t,i){var n=Tr(t[1]),s=(n?2:1)+(e<2?0:1),o=t[s],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Qi(l.vars.inherit)&&l.parent;o.immediateRender=Qi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Kt(t[0],o,t[s+1])},Qr=function(e,t){return e||e===0?t(e):t},il=function(e,t,i){return i<e?e:i>t?t:i},Si=function(e,t){return!fi(e)||!(t=s1.exec(e))?"":t[1]},_1=function(e,t,i){return Qr(i,function(n){return il(e,t,n)})},yd=[].slice,ng=function(e,t){return e&&nr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&nr(e[0]))&&!e.nodeType&&e!==tr},v1=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return fi(n)&&!t||ng(n,1)?(s=i).push.apply(s,En(n)):i.push(n)})||i},En=function(e,t,i){return Ot&&!t&&Ot.selector?Ot.selector(e):fi(e)&&!i&&(_d||!Io())?yd.call((t||Cd).querySelectorAll(e),0):Pi(e)?v1(e,i):ng(e)?yd.call(e,0):e?[e]:[]},Sd=function(e){return e=En(e)[0]||Ka("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return En(t,i.querySelectorAll?i:i===e?Ka("Invalid scope")||Cd.createElement("div"):e)}},rg=function(e){return e.sort(function(){return .5-Math.random()})},sg=function(e){if(qt(e))return e;var t=nr(e)?e:{each:e},i=As(t.ease),n=t.from||0,s=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,d=n;return fi(n)?h=d={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],d=n[1]),function(f,u,p){var g=(p||t).length,m=o[g],_,y,S,x,b,w,v,M,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,An])[1],!P){for(v=-An;v<(v=p[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=o[g]=[],_=l?Math.min(P,g)*h-.5:n%P,y=P===An?0:l?g*d/P-.5:n/P|0,v=0,M=An,w=0;w<g;w++)S=w%P-_,x=y-(w/P|0),m[w]=b=c?Math.abs(c==="y"?x:S):W0(S*S+x*x),b>v&&(v=b),b<M&&(M=b);n==="random"&&rg(m),m.max=v-M,m.min=M,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(n==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Si(t.amount||t.each)||0,i=i&&g<0?I1(i):i}return g=(m[f]-m.min)/m.max||0,Gt(m.b+(i?i(g):g)*m.v)+m.u}},Md=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Gt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Tr(i)?0:Si(i))}},og=function(e,t){var i=Pi(e),n,s;return!i&&nr(e)&&(n=i=e.radius||An,e.values?(e=En(e.values),(s=!Tr(e[0]))&&(n*=n)):e=Md(e.increment)),Qr(t,i?qt(e)?function(o){return s=e(o),Math.abs(s-o)<=n?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=An,h=0,d=e.length,f,u;d--;)s?(f=e[d].x-a,u=e[d].y-l,f=f*f+u*u):f=Math.abs(e[d]-a),f<c&&(c=f,h=d);return h=!n||c<=n?e[h]:o,s||h===o||Tr(o)?h:h+Si(o)}:Md(e))},ag=function(e,t,i,n){return Qr(Pi(e)?!t:i===!0?!!(i=0):!n,function(){return Pi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},x1=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,o){return o(s)},n)}},y1=function(e,t){return function(i){return e(parseFloat(i))+(t||Si(i))}},S1=function(e,t,i){return cg(e,t,0,1,i)},lg=function(e,t,i){return Qr(i,function(n){return e[~~t(n)]})},M1=function r(e,t,i){var n=t-e;return Pi(e)?lg(e,r(0,e.length),t):Qr(i,function(s){return(n+(s-e)%n)%n+e})},b1=function r(e,t,i){var n=t-e,s=n*2;return Pi(e)?lg(e,r(0,e.length-1),t):Qr(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>n?s-o:o)})},Lo=function(e){return e.replace(i1,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(n1);return ag(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},cg=function(e,t,i,n,s){var o=t-e,a=n-i;return Qr(s,function(l){return i+((l-e)/o*a||0)})},w1=function r(e,t,i,n){var s=isNaN(e+t)?0:function(u){return(1-u)*e+u*t};if(!s){var o=fi(e),a={},l,c,h,d,f;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(Pi(e)&&!Pi(t)){for(h=[],d=e.length,f=d-2,c=1;c<d;c++)h.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var g=Math.min(f,~~p);return h[g](p-g)},i=t}else n||(e=Co(Pi(e)?[]:{},e));if(!h){for(l in t)Od.call(a,e,l,"get",t[l]);s=function(p){return Vd(p,a)||(o?e.p:e)}}}return Qr(i,s)},k0=function(e,t,i){var n=e.labels,s=An,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fn=function(e,t,i){var n=e.vars,s=n[t],o=Ot,a=e._ctx,l,c,h;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&Jr.length&&Yh(),a&&(Ot=a),h=l?s.apply(c,l):s.call(c),Ot=o,h},Xa=function(e){return Kr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yi),e.progress()<1&&fn(e,"onInterrupt"),e},Eo,hg=[],ug=function(e){if(e)if(e=!e.name&&e.default||e,Td()||e.headless){var t=e.name,i=qt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Qa,render:Vd,add:Od,kill:V1,modifier:k1,rawVars:0},o={targetTest:0,get:0,getSetter:nu,aliases:{},register:0};if(Io(),e!==n){if($i[t])return;pn(n,pn(qh(e,s),o)),Co(n.prototype,Co(s,qh(e,o))),$i[n.prop=t]=n,e.targetTest&&(Hh.push(n),Rd[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Z0(t,n),e.register&&e.register(Ii,n,Gi)}else hg.push(e)},Rt=255,Ya={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},ud=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Rt+.5|0},fg=function(e,t,i){var n=e?Tr(e)?[e>>16,e>>8&Rt,e&Rt]:0:Ya.black,s,o,a,l,c,h,d,f,u,p;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ya[e])n=Ya[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Rt,n&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(n=p=e.match(F0),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,n.length>3&&(n[3]*=1),n[0]=ud(l+1/3,s,o),n[1]=ud(l,s,o),n[2]=ud(l-1/3,s,o);else if(~e.indexOf("="))return n=e.match(Ad),i&&n.length<4&&(n[3]=1),n}else n=e.match(F0)||Ya.transparent;n=n.map(Number)}return t&&!p&&(s=n[0]/Rt,o=n[1]/Rt,a=n[2]/Rt,d=Math.max(s,o,a),f=Math.min(s,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===s?(o-a)/u+(o<a?6:0):d===o?(a-s)/u+2:(s-o)/u+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},dg=function(e){var t=[],i=[],n=-1;return e.split(wr).forEach(function(s){var o=s.match(Cs)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},V0=function(e,t,i){var n="",s=(e+n).match(wr),o=t?"hsla(":"rgba(",a=0,l,c,h,d;if(!s)return e;if(s=s.map(function(f){return(f=fg(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=dg(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(wr,"1").split(Cs),d=c.length-1;a<d;a++)n+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:i).shift());if(!c)for(c=e.split(wr),d=c.length-1;a<d;a++)n+=c[a]+s[a];return n+c[d]},wr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ya)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),T1=/hsl[a]?\(/,Nd=function(e){var t=e.join(" "),i;if(wr.lastIndex=0,wr.test(t))return i=T1.test(t),e[1]=V0(e[1],i),e[0]=V0(e[0],i,dg(e[1])),!0},ja,Ki=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,o=s,a=[],l,c,h,d,f,u,p=function g(m){var _=r()-n,y=m===!0,S,x,b,w;if((_>e||_<0)&&(i+=_-t),n+=_,b=n-i,S=b-o,(S>0||y)&&(w=++d.frame,f=b-d.time*1e3,d.time=b=b/1e3,o+=S+(S>=s?0:s-S),x=1),y||(l=c(g)),x)for(u=0;u<a.length;u++)a[u](b,f,w,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Y0&&(!_d&&Td()&&(tr=_d=window,Cd=tr.document||{},dn.gsap=Ii,(tr.gsapVersions||(tr.gsapVersions=[])).push(Ii.version),q0(Xh||tr.GreenSockGlobals||!tr.gsap&&tr||{}),hg.forEach(ug)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ja=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ja=0,c=Qa},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,_,y){var S=_?function(x,b,w,v){m(x,b,w,v),d.remove(S)}:m;return d.remove(m),a[y?"unshift":"push"](S),Io(),S},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&u>=_&&u--},_listeners:a},d})(),Io=function(){return!ja&&Ki.wake()},_t={},A1=/^[\d.\-M][\d.\-,\s]/,E1=/["']/g,C1=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(E1,"").trim():+c,n=l.substr(a+1).trim();return t},R1=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},P1=function(e){var t=(e+"").split("("),i=_t[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[C1(t[1])]:R1(e).split(",").map(K0)):_t._CE&&A1.test(e)?_t._CE("",e):i},I1=function(e){return function(t){return 1-e(1-t)}},As=function(e,t){return e&&(qt(e)?e:_t[e]||P1(e))||t},Ps=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},o;return Vi(e,function(a){_t[a]=dn[a]=s,_t[o=a.toLowerCase()]=i;for(var l in s)_t[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_t[a+"."+l]=s[l]}),s},pg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},fd=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/gd*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*t1((h-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:pg(a);return s=gd/s,l.config=function(c,h){return r(e,c,h)},l},dd=function r(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:pg(i);return n.config=function(s){return r(e,s)},n};Vi("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ps(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});_t.Linear.easeNone=_t.none=_t.Linear.easeIn;Ps("Elastic",fd("in"),fd("out"),fd());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(a){return a<t?r*a*a:a<i?r*Math.pow(a-1.5/e,2)+.75:a<n?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ps("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ps("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ps("Circ",function(r){return-(W0(1-r*r)-1)});Ps("Sine",function(r){return r===1?1:-e1(r*Qb)+1});Ps("Back",dd("in"),dd("out"),dd());_t.SteppedEase=_t.steps=dn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,o=1-Tt;return function(a){return((n*il(0,o,a)|0)+s)*i}}};$a.ease=_t["quad.out"];Vi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Pd+=r+","+r+"Params,"});var Fd=function(e,t){this.id=jb++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ld,this.set=t?t.getSetter:nu},el=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Po(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),ja||Ki.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Po(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(Io(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(iu(this,i),!s._dp||s.parent||eg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ir(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),$0(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+B0(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+B0(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?Ro(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Zh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Tt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(il(-Math.abs(this._delay),a,s),n!==!1),tu(this),u1(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Io(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,o;if(s)for(this._tTime-=Tt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Tt){s=!1;break}o=o._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Gt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&ir(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Qi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zh(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=a1);var n=yi;return yi=i,Dd(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),yi=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,z0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,z0(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(Tn(this,i),Qi(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Qi(n)),this._dur||(this._zTime=-Tt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-Tt)},e.eventCallback=function(i,n,s){var o=this.vars;return arguments.length>1?(n?(o[i]=n,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(o){var a=qt(i)?i:Q0,l=function(){var h=n.then;n.then=null,s&&s(),qt(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Xa(this)},r})();pn(el.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Ri=(function(r){H0(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Qi(i.sortChildren),Ht&&ir(i.parent||Ht,br(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&tg(br(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,o){return Za(0,arguments,this),this},t.from=function(n,s,o){return Za(1,arguments,this),this},t.fromTo=function(n,s,o,a){return Za(2,arguments,this),this},t.set=function(n,s,o){return s.duration=0,s.parent=this,qa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(n,s,Tn(this,o),1),this},t.call=function(n,s,o){return ir(this,Kt.delayedCall(0,n,s),o)},t.staggerTo=function(n,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Kt(n,o,Tn(this,l)),this},t.staggerFrom=function(n,s,o,a,l,c,h){return o.runBackwards=1,qa(o).immediateRender=Qi(o.immediateRender),this.staggerTo(n,s,o,a,l,c,h)},t.staggerFromTo=function(n,s,o,a,l,c,h,d){return a.startAt=o,qa(a).immediateRender=Qi(a.immediateRender),this.staggerTo(n,s,a,l,c,h,d)},t.render=function(n,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Gt(n),d=this._zTime<0!=n<0&&(this._initted||!c),f,u,p,g,m,_,y,S,x,b,w,v;if(this!==Ht&&h>l&&n>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,x=this._start,S=this._ts,_=!S,d&&(c||(a=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,s,o);if(f=Gt(h%m),h===l?(g=this._repeat,f=c):(b=Gt(h/m),g=~~b,g&&g===b&&(f=c,g--),f>c&&(f=c)),b=Ro(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),w&&g&1&&(f=c-f,v=1),g!==b&&!this._lock){var M=w&&b&1,P=M===(w&&g&1);if(g<b&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(v?0:Gt(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&fn(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=m1(this,Gt(a),Gt(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!s&&!b&&(fn(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(n,s,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,s,o),f!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=-Tt);break}}u=p}else{u=this._last;for(var E=n<0?n:f;u;){if(p=u._prev,(u._act||E<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(n,s,o);if(u.render(u._ts>0?(E-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(E-u._start)*u._ts,s,o||yi&&Dd(u)),f!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=E?-Tt:Tt);break}}u=p}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Tt)._zTime=f>=a?1:-1,this._ts))return this._start=x,tu(this),this.render(n,s,o);this._onUpdate&&!s&&fn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Kr(this,1),!s&&!(n<0&&!a)&&(h||a||!l)&&(fn(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var o=this;if(Tr(s)||(s=Tn(this,s,n)),!(n instanceof el)){if(Pi(n))return n.forEach(function(a){return o.add(a,s)}),this;if(fi(n))return this.addLabel(n,s);if(qt(n))n=Kt.delayedCall(0,n);else return this}return this!==n?ir(this,n,s):this},t.getChildren=function(n,s,o,a){n===void 0&&(n=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-An);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Kt?s&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===n)return s[o]},t.remove=function(n){return fi(n)?this.removeLabel(n):qt(n)?this.killTweensOf(n):(n.parent===this&&eu(this,n),n===this._recent&&(this._recent=this._last),Ts(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(Ki.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=Tn(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,o){var a=Kt.delayedCall(0,s||Qa,o);return a.data="isPause",this._hasPause=1,ir(this,a,Tn(this,n))},t.removePause=function(n){var s=this._first;for(n=Tn(this,n);s;)s._start===n&&s.data==="isPause"&&Kr(s),s=s._next},t.killTweensOf=function(n,s,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Zr!==a[l]&&a[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var o=[],a=En(n),l=this._first,c=Tr(s),h;l;)l instanceof Kt?l1(l._targets,a)&&(c?(!Zr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(n,s){s=s||{};var o=this,a=Tn(o,n),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,p=Kt.to(o,pn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!u){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Po(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},s));return f?p.render(0):p},t.tweenFromTo=function(n,s,o){return this.tweenTo(s,pn({startAt:{time:Tn(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),k0(this,Tn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),k0(this,Tn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(n,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Gt(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=n);return Ts(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),Ts(this)},t.totalDuration=function(n){var s=0,o=this,a=o._last,l=An,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ir(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Gt(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Po(o,o===Ht&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if(Ht._ts&&($0(Ht,Zh(n,Ht)),J0=Ki.frame),Ki.frame>=O0){O0+=ji.autoSleep||120;var s=Ht._first;if((!s||!s._ts)&&ji.autoSleep&&Ki._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ki.sleep()}}},e})(el);pn(Ri.prototype,{_lock:0,_hasPause:0,_forcing:0});var L1=function(e,t,i,n,s,o,a){var l=new Gi(this._pt,e,t,0,1,kd,null,s),c=0,h=0,d,f,u,p,g,m,_,y;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=Lo(n)),o&&(y=[i,n],o(y,e,t),i=y[0],n=y[1]),f=i.match(cd)||[];d=cd.exec(n);)p=d[0],g=n.substring(c,d.index),u?u=(u+1)%5:g.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Rs(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=cd.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Ed.test(n)||_)&&(l.e=0),this._pt=l,l},Od=function(e,t,i,n,s,o,a,l,c,h){qt(n)&&(n=n(s||0,e,o));var d=e[t],f=i!=="get"?i:qt(d)?c?e[t.indexOf("set")||!qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,u=qt(d)?c?U1:gg:zd,p;if(fi(n)&&(~n.indexOf("random(")&&(n=Lo(n)),n.charAt(1)==="="&&(p=Rs(f,n)+(Si(f)||0),(p||p===0)&&(n=p))),!h||f!==n||bd)return!isNaN(f*n)&&n!==""?(p=new Gi(this._pt,e,t,+f||0,n-(f||0),typeof d=="boolean"?z1:_g,0,u),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&jh(t,n),L1.call(this,e,t,f,n,u,l||ji.stringFilter,c))},D1=function(e,t,i,n,s){if(qt(e)&&(e=Ja(e,s,t,i,n)),!nr(e)||e.style&&e.nodeType||Pi(e)||X0(e))return fi(e)?Ja(e,s,t,i,n):e;var o={},a;for(a in e)o[a]=Ja(e[a],s,t,i,n);return o},Ud=function(e,t,i,n,s,o){var a,l,c,h;if($i[e]&&(a=new $i[e]).init(s,a.rawVars?t[e]:D1(t[e],n,s,o,i),i,n,o)!==!1&&(i._pt=l=new Gi(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Eo))for(c=i._ptLookup[i._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Zr,bd,Bd=function r(e,t,i){var n=e.vars,s=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,d=n.yoyoEase,f=n.keyframes,u=n.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,y=_&&_.data==="nested"?_.vars.targets:m,S=e._overwrite==="auto"&&!wd,x=e.timeline,b=n.easeReverse||d,w,v,M,P,E,L,N,G,I,V,H,U,j;if(x&&(!f||!s)&&(s="none"),e._ease=As(s,$a.ease),e._rEase=b&&(As(b)||e._ease),e._from=!x&&!!n.runBackwards,e._from&&(e.ratio=1),!x||f&&!n.stagger){if(G=m[0]?$r(m[0]).harness:0,U=G&&n[G.prop],w=qh(n,Rd),g&&(g._zTime<0&&g.progress(1),t<0&&h&&a&&!u?g.render(-1,!0):g.revert(h&&p?Gh:o1),g._lazy=0),o){if(Kr(e._startAt=Kt.set(m,pn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&Qi(l),startAt:null,delay:0,onUpdate:c&&function(){return fn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi||!a&&!u)&&e._startAt.revert(Gh),a&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&p&&!g){if(t&&(a=!1),M=pn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Qi(l),immediateRender:a,stagger:0,parent:_},w),U&&(M[G.prop]=U),Kr(e._startAt=Kt.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi?e._startAt.revert(Gh):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Qi(l)||l&&!p,v=0;v<m.length;v++){if(E=m[v],N=E._gsap||Id(m)[v]._gsap,e._ptLookup[v]=V={},vd[N.id]&&Jr.length&&Yh(),H=y===m?v:y.indexOf(E),G&&(I=new G).init(E,U||w,e,H,y)!==!1&&(e._pt=P=new Gi(e._pt,E,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(k){V[k]=P}),I.priority&&(L=1)),!G||U)for(M in w)$i[M]&&(I=Ud(M,w,e,H,E,y))?I.priority&&(L=1):V[M]=P=Od.call(e,E,M,"get",w[M],H,y,0,n.stringFilter);e._op&&e._op[v]&&e.kill(E,e._op[v]),S&&e._pt&&(Zr=e,Ht.killTweensOf(E,V,e.globalTime(t)),j=!e.parent,Zr=0),e._pt&&l&&(vd[N.id]=1)}L&&Gd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,f&&t<=0&&x.render(An,!0,!0)},N1=function(e,t,i,n,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,f,u;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,u=e._targets.length;u--;){if(h=f[u][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return bd=1,e.vars[t]="+=0",Bd(e,a),bd=0,l?Ka(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(n||n===0)&&!s?n:h.s+(n||0)+o*h.c,h.c=i-h.s,d.e&&(d.e=Zt(i)+Si(d.e)),d.b&&(d.b=h.s+Si(d.b))},F1=function(e,t){var i=e[0]?$r(e[0]).harness:0,n=i&&i.aliases,s,o,a,l;if(!n)return t;s=Co({},t);for(o in n)if(o in s)for(l=n[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},O1=function(e,t,i,n){var s=t.ease||n||"power1.inOut",o,a;if(Pi(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ja=function(e,t,i,n,s){return qt(e)?e.call(t,i,n,s):fi(e)&&~e.indexOf("random(")?Lo(e):e},$h=Pd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",mg={};Vi($h+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return mg[r]=1});$h=$h.split(",");var Kt=(function(r){H0(e,r);function e(i,n,s,o){var a;typeof n=="number"&&(s.duration=n,n=s,s=null),a=r.call(this,o?n:qa(n))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=n.parent||Ht,y=(Pi(i)||X0(i)?Tr(i[0]):"length"in n)?[i]:En(i),S,x,b,w,v,M,P,E;if(a._targets=y.length?Id(y):Ka("GSAP target "+i+" not found. https://gsap.com",!ji.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||f||Vh(c)||Vh(h)){n=a.vars;var L=n.easeReverse||n.yoyoEase;if(S=a.timeline=new Ri({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),S.kill(),S.parent=S._dp=br(a),S._start=0,f||Vh(c)||Vh(h)){if(w=y.length,P=f&&sg(f),nr(f))for(v in f)~$h.indexOf(v)&&(E||(E={}),E[v]=f[v]);for(x=0;x<w;x++)b=qh(n,mg),b.stagger=0,L&&(b.easeReverse=L),E&&Co(b,E),M=y[x],b.duration=+Ja(c,br(a),x,M,y),b.delay=(+Ja(h,br(a),x,M,y)||0)-a._delay,!f&&w===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),S.to(M,b,P?P(x,M,y):0),S._ease=_t.none;S.duration()?c=h=0:a.timeline=0}else if(p){qa(pn(S.vars.defaults,{ease:"none"})),S._ease=As(p.ease||n.ease||"none");var N=0,G,I,V;if(Pi(p))p.forEach(function(H){return S.to(y,H,">")}),S.duration();else{b={};for(v in p)v==="ease"||v==="easeEach"||O1(v,p[v],b,p.easeEach);for(v in b)for(G=b[v].sort(function(H,U){return H.t-U.t}),N=0,x=0;x<G.length;x++)I=G[x],V={ease:I.e,duration:(I.t-(x?G[x-1].t:0))/100*c},V[v]=I.v,S.to(y,V,N),N+=V.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return u===!0&&!wd&&(Zr=br(a),Ht.killTweensOf(y),Zr=0),ir(_,br(a),s),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(d||!c&&!p&&a._start===Gt(_._time)&&Qi(d)&&f1(br(a))&&_.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-h)||0)),m&&tg(br(a),m),a}var t=e.prototype;return t.render=function(n,s,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,d=n>l-Tt&&!h?l:n<Tt?0:n,f,u,p,g,m,_,y,S;if(!c)p1(this,n,s,o);else if(d!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,s,o);if(f=Gt(d%g),d===l?(p=this._repeat,f=c):(m=Gt(d/g),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),m=Ro(this._tTime,g),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(Gt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(ig(this,h?n:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,s,o)}if(this._rEase){var x=f<a;if(x!==this._inv){var b=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(x?-1:1)/b:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(fn(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;S&&S.render(n<0?n:S._dur*S._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(h&&xd(this,n,s,o),fn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&fn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&xd(this,n,!0,!0),(n||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Kr(this,1),!s&&!(h&&!a)&&(d||a||_)&&(fn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,o,a,l){ja||Ki.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Bd(this,c),h=this._ease(c/this._dur),N1(this,n,s,o,a,h,c,l)?this.resetTo(n,s,o,a,1):(iu(this,0),this.parent||j0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Xa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,Zr&&Zr.vars.overwrite!==!0)._first||Xa(this),this.parent&&o!==this.timeline.totalDuration()&&Po(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?En(n):a,c=this._ptLookup,h=this._pt,d,f,u,p,g,m,_;if((!s||s==="all")&&h1(a,l))return s==="all"&&(this._pt=0),Xa(this);for(d=this._op=this._op||[],s!=="all"&&(fi(s)&&(g={},Vi(s,function(y){return g[y]=1}),s=g),s=F1(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){f=c[_],s==="all"?(d[_]=s,p=f,u={}):(u=d[_]=d[_]||{},p=s);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&eu(this,m,"_pt"),delete f[g]),u!=="all"&&(u[g]=1)}return this._initted&&!this._pt&&h&&Xa(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return Za(1,arguments)},e.delayedCall=function(n,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,s,o){return Za(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,o){return Ht.killTweensOf(n,s,o)},e})(el);pn(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vi("staggerTo,staggerFrom,staggerFromTo",function(r){Kt[r]=function(){var e=new Ri,t=yd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var zd=function(e,t,i){return e[t]=i},gg=function(e,t,i){return e[t](i)},U1=function(e,t,i,n){return e[t](n.fp,i)},B1=function(e,t,i){return e.setAttribute(t,i)},nu=function(e,t){return qt(e[t])?gg:Qh(e[t])&&e.setAttribute?B1:zd},_g=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},z1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},kd=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},Vd=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},k1=function(e,t,i,n){for(var s=this._pt,o;s;)o=s._next,s.p===n&&s.modifier(e,t,i),s=o},V1=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?eu(this,t,"_pt"):t.dep||(i=1),t=n;return!i},G1=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Gd=function(e){for(var t=e._pt,i,n,s,o;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=s},Gi=(function(){function r(t,i,n,s,o,a,l,c,h){this.t=i,this.s=s,this.c=o,this.p=n,this.r=a||_g,this.d=l||this,this.set=c||zd,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=G1,this.m=i,this.mt=s,this.tween=n},r})();Vi(Pd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Rd[r]=1});dn.TweenMax=dn.TweenLite=Kt;dn.TimelineLite=dn.TimelineMax=Ri;Ht=new Ri({sortChildren:!1,defaults:$a,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ji.stringFilter=Nd;var Es=[],Wh={},H1=[],G0=0,W1=0,pd=function(e){return(Wh[e]||H1).map(function(t){return t()})},tl=function(){var e=Date.now(),t=[];e-G0>2&&(pd("matchMediaInit"),Es.forEach(function(i){var n=i.queries,s=i.conditions,o,a,l,c;for(a in n)o=tr.matchMedia(n[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),pd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),G0=e,pd("matchMedia"))},vg=(function(){function r(t,i){this.selector=i&&Sd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=W1++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){qt(i)&&(s=n,n=i,i=qt);var o=this,a=function(){var c=Ot,h=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Sd(s)),Ot=o,d=n.apply(o,arguments),qt(d)&&o._r.push(d),Ot=c,o.selector=h,o.isReverted=!1,d};return o.last=a,i===qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Ot;Ot=null,i(this),Ot=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof Kt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ri?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(i);s._r.forEach(function(h){return h(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Es.length;o--;)Es[o].id===this.id&&Es.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(tl):a.removeEventListener("change",tl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),X1=(function(){function r(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){nr(i)||(i={matches:i});var o=new vg(0,s||this.scope),a=o.conditions={},l,c,h;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=tr.matchMedia(i[c]),l&&(Es.indexOf(o)<0&&Es.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(tl):l.addEventListener("change",tl),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(d){return o.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),Kh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return ug(n)})},timeline:function(e){return new Ri(e)},getTweensOf:function(e,t){return Ht.getTweensOf(e,t)},getProperty:function(e,t,i,n){fi(e)&&(e=En(e)[0]);var s=$r(e||{}).get,o=i?Q0:K0;return i==="native"&&(i=""),e&&(t?o(($i[t]&&$i[t].get||s)(e,t,i,n)):function(a,l,c){return o(($i[a]&&$i[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=En(e),e.length>1){var n=e.map(function(h){return Ii.quickSetter(h,t,i)}),s=n.length;return function(h){for(var d=s;d--;)n[d](h)}}e=e[0]||{};var o=$i[t],a=$r(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var d=new o;Eo._pt=0,d.init(e,i?h+i:h,Eo,0,[e]),d.render(1,d),Eo._pt&&Vd(1,Eo)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,s=Ii.to(e,pn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return s.resetTo(t,l,c,h)};return o.tween=s,o},isTweening:function(e){return Ht.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=As(e.ease,$a.ease)),U0($a,e||{})},config:function(e){return U0(ji,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!$i[a]&&!dn[a]&&Ka(t+" effect requires "+a+" plugin.")}),hd[t]=function(a,l,c){return i(En(a),pn(l||{},s),c)},o&&(Ri.prototype[t]=function(a,l,c){return this.add(hd[t](a,nr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){_t[e]=As(t)},parseEase:function(e,t){return arguments.length?As(e,t):_t},getById:function(e){return Ht.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Ri(e),n,s;for(i.smoothChildTiming=Qi(e.smoothChildTiming),Ht.remove(i),i._dp=0,i._time=i._tTime=Ht._time,n=Ht._first;n;)s=n._next,(t||!(!n._dur&&n instanceof Kt&&n.vars.onComplete===n._targets[0]))&&ir(i,n,n._start-n._delay),n=s;return ir(Ht,i,0),i},context:function(e,t){return e?new vg(e,t):Ot},matchMedia:function(e){return new X1(e)},matchMediaRefresh:function(){return Es.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||tl()},addEventListener:function(e,t){var i=Wh[e]||(Wh[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Wh[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:M1,wrapYoyo:b1,distribute:sg,random:ag,snap:og,normalize:S1,getUnit:Si,clamp:_1,splitColor:fg,toArray:En,selector:Sd,mapRange:cg,pipe:x1,unitize:y1,interpolate:w1,shuffle:rg},install:q0,effects:hd,ticker:Ki,updateRoot:Ri.updateRoot,plugins:$i,globalTimeline:Ht,core:{PropTween:Gi,globals:Z0,Tween:Kt,Timeline:Ri,Animation:el,getCache:$r,_removeLinkedListItem:eu,reverting:function(){return yi},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return wd=e}}};Vi("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Kh[r]=Kt[r]});Ki.add(Ri.updateRoot);Eo=Kh.to({},{duration:0});var Y1=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},q1=function(e,t){var i=e._targets,n,s,o;for(n in t)for(s=i.length;s--;)o=e._ptLookup[s][n],o&&(o=o.d)&&(o._pt&&(o=Y1(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[s],n))},md=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,o){o._onInit=function(a){var l,c;if(fi(s)&&(l={},Vi(s,function(h){return l[h]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}q1(a,s)}}}},Ii=Kh.registerPlugin({name:"attr",init:function(e,t,i,n,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)yi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},md("roundProps",Md),md("modifiers"),md("snap",og))||Kh;Kt.version=Ri.version=Ii.version="3.15.1";Y0=1;Td()&&Io();var Z1=_t.Power0,J1=_t.Power1,$1=_t.Power2,K1=_t.Power3,Q1=_t.Power4,j1=_t.Linear,ew=_t.Quad,tw=_t.Cubic,iw=_t.Quart,nw=_t.Quint,rw=_t.Strong,sw=_t.Elastic,ow=_t.Back,aw=_t.SteppedEase,lw=_t.Bounce,cw=_t.Sine,hw=_t.Expo,uw=_t.Circ;var xg,jr,No,Zd,Ns,fw,yg,Jd,dw=function(){return typeof window<"u"},Er={},Ds=180/Math.PI,Fo=Math.PI/180,Do=Math.atan2,Sg=1e8,$d=/([A-Z])/g,pw=/(left|right|width|margin|padding|x)/i,mw=/[\s,\(]\S/,rr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Wd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_w=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Rg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Pg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},yw=function(e,t,i){return e.style[t]=i},Sw=function(e,t,i){return e.style.setProperty(t,i)},Mw=function(e,t,i){return e._gsap[t]=i},bw=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ww=function(e,t,i,n,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Tw=function(e,t,i,n,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Wt="transform",en=Wt+"Origin",Aw=function r(e,t){var i=this,n=this.target,s=n.style,o=n._gsap;if(e in Er&&s){if(this.tfm=this.tfm||{},e!=="transform")e=rr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Ar(n,a)}):this.tfm[e]=o.x?o[e]:Ar(n,e),e===en&&(this.tfm.zOrigin=o.zOrigin);else return rr.transform.split(",").forEach(function(a){return r.call(i,a,t)});if(this.props.indexOf(Wt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(en,t,"")),e=Wt}(s||t)&&this.props.push(e,t,s[e])},Ig=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Ew=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace($d,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Jd(),(!s||!s.isStart)&&!i[Wt]&&(Ig(i),n.zOrigin&&i[en]&&(i[en]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Lg=function(e,t){var i={target:e,props:[],revert:Ew,save:Aw};return e._gsap||Ii.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},Dg,Xd=function(e,t){var i=jr.createElementNS?jr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):jr.createElement(e);return i&&i.style?i:jr.createElement(e)},mn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace($d,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,Oo(t)||t,1)||""},Mg="O,Moz,ms,Ms,Webkit".split(","),Oo=function(e,t,i){var n=t||Ns,s=n.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Mg[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Mg[o]:"")+e},Yd=function(){dw()&&window.document&&(xg=window,jr=xg.document,No=jr.documentElement,Ns=Xd("div")||{style:{}},fw=Xd("div"),Wt=Oo(Wt),en=Wt+"Origin",Ns.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Dg=!!Oo("perspective"),Jd=Ii.core.reverting,Zd=1)},bg=function(e){var t=e.ownerSVGElement,i=Xd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),No.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),No.removeChild(i),s},wg=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Ng=function(e){var t,i;try{t=e.getBBox()}catch{t=bg(e),i=1}return t&&(t.width||t.height)||i||(t=bg(e)),t&&!t.width&&!t.x&&!t.y?{x:+wg(e,["x","cx","x1"])||0,y:+wg(e,["y","cy","y1"])||0,width:0,height:0}:t},Fg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ng(e))},ts=function(e,t){if(t){var i=e.style,n;t in Er&&t!==en&&(t=Wt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace($d,"-$1").toLowerCase())):i.removeAttribute(t)}},es=function(e,t,i,n,s,o){var a=new Gi(e._pt,t,i,0,1,o?Pg:Rg);return e._pt=a,a.b=n,a.e=s,e._props.push(i),a},Tg={deg:1,rad:1,turn:1},Cw={grid:1,flex:1},is=function r(e,t,i,n){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Ns.style,l=pw.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=n==="px",u=n==="%",p,g,m,_;if(n===o||!s||Tg[n]||Tg[o])return s;if(o!=="px"&&!f&&(s=r(e,t,i,"px")),_=e.getCTM&&Fg(e),(u||o==="%")&&(Er[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[h],Zt(u?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(f?o:n),g=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===jr||!g.appendChild)&&(g=jr.body),m=g._gsap,m&&u&&m.width&&l&&m.time===Ki.time&&!m.uncache)return Zt(s/m.width*d);if(u&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+n,p=e[h],y?e.style[t]=y:ts(e,t)}else(u||o==="%")&&!Cw[mn(g,"display")]&&(a.position=mn(e,"position")),g===e&&(a.position="static"),g.appendChild(Ns),p=Ns[h],g.removeChild(Ns),a.position="absolute";return l&&u&&(m=$r(g),m.time=Ki.time,m.width=g[h]),Zt(f?p*s/d:p&&s?d/p*s:0)},Ar=function(e,t,i,n){var s;return Zd||Yd(),t in rr&&t!=="transform"&&(t=rr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(s=sl(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:su(mn(e,en))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=ru[t]&&ru[t](e,t,i)||mn(e,t)||Ld(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?is(e,t,s,i)+i:s},Rw=function(e,t,i,n){if(!i||i==="none"){var s=Oo(t,e,1),o=s&&mn(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=mn(e,"borderTopColor"))}var a=new Gi(this._pt,e.style,t,0,1,kd),l=0,c=0,h,d,f,u,p,g,m,_,y,S,x,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=mn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=e.style[t],e.style[t]=n,n=mn(e,t)||n,g?e.style[t]=g:ts(e,t)),h=[i,n],Nd(h),i=h[0],n=h[1],f=i.match(Cs)||[],b=n.match(Cs)||[],b.length){for(;d=Cs.exec(n);)m=d[0],y=n.substring(l,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=f[c++]||"")&&(u=parseFloat(g)||0,x=g.substr((u+"").length),m.charAt(1)==="="&&(m=Rs(u,m)+x),_=parseFloat(m),S=m.substr((_+"").length),l=Cs.lastIndex-S.length,S||(S=S||ji.units[t]||x,l===n.length&&(n+=S,a.e+=S)),x!==S&&(u=is(e,t,g,S)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:_-u,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?Pg:Rg;return Ed.test(n)&&(a.e=0),this._pt=a,a},Ag={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Pw=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=Ag[i]||i,t[1]=Ag[n]||n,t.join(" ")},Iw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Er[a]&&(l=1,a=a==="transformOrigin"?en:Wt),ts(i,a);l&&(ts(i,Wt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",sl(i,1),o.uncache=1,Ig(n)))}},ru={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var o=e._pt=new Gi(e._pt,t,i,0,0,Iw);return o.u=n,o.pr=-10,o.tween=s,e._props.push(i),1}}},rl=[1,0,0,1,0,0],Og={},Ug=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Eg=function(e){var t=mn(e,Wt);return Ug(t)?rl:t.substr(7).match(Ad).map(Zt)},Kd=function(e,t){var i=e._gsap||$r(e),n=e.style,s=Eg(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?rl:s):(s===rl&&!e.offsetParent&&e!==No&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,No.appendChild(e)),s=Eg(e),l?n.display=l:ts(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):No.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},qd=function(e,t,i,n,s,o){var a=e._gsap,l=s||Kd(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],S=t.split(" "),x=parseFloat(S[0])||0,b=parseFloat(S[1])||0,w,v,M,P;i?l!==rl&&(v=u*m-p*g)&&(M=x*(m/v)+b*(-g/v)+(g*y-m*_)/v,P=x*(-p/v)+b*(u/v)-(u*y-p*_)/v,x=M,b=P):(w=Ng(e),x=w.x+(~S[0].indexOf("%")?x/100*w.width:x),b=w.y+(~(S[1]||S[0]).indexOf("%")?b/100*w.height:b)),n||n!==!1&&a.smooth?(_=x-c,y=b-h,a.xOffset=d+(_*u+y*g)-_,a.yOffset=f+(_*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=b,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[en]="0px 0px",o&&(es(o,a,"xOrigin",c,x),es(o,a,"yOrigin",h,b),es(o,a,"xOffset",d,a.xOffset),es(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+b)},sl=function(e,t){var i=e._gsap||new Fd(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=mn(e,en)||"0",h,d,f,u,p,g,m,_,y,S,x,b,w,v,M,P,E,L,N,G,I,V,H,U,j,k,C,q,we,ze,J,fe;return h=d=f=g=m=_=y=S=x=0,u=p=1,i.svg=!!(e.getCTM&&Fg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Wt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Wt]!=="none"?l[Wt]:"")),n.scale=n.rotate=n.translate="none"),v=Kd(e,i.svg),i.svg&&(i.uncache?(j=e.getBBox(),c=i.xOrigin-j.x+"px "+(i.yOrigin-j.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),qd(e,U||c,!!U||i.originIsAbsolute,i.smooth!==!1,v)),b=i.xOrigin||0,w=i.yOrigin||0,v!==rl&&(L=v[0],N=v[1],G=v[2],I=v[3],h=V=v[4],d=H=v[5],v.length===6?(u=Math.sqrt(L*L+N*N),p=Math.sqrt(I*I+G*G),g=L||N?Do(N,L)*Ds:0,y=G||I?Do(G,I)*Ds+g:0,y&&(p*=Math.abs(Math.cos(y*Fo))),i.svg&&(h-=b-(b*L+w*G),d-=w-(b*N+w*I))):(fe=v[6],ze=v[7],C=v[8],q=v[9],we=v[10],J=v[11],h=v[12],d=v[13],f=v[14],M=Do(fe,we),m=M*Ds,M&&(P=Math.cos(-M),E=Math.sin(-M),U=V*P+C*E,j=H*P+q*E,k=fe*P+we*E,C=V*-E+C*P,q=H*-E+q*P,we=fe*-E+we*P,J=ze*-E+J*P,V=U,H=j,fe=k),M=Do(-G,we),_=M*Ds,M&&(P=Math.cos(-M),E=Math.sin(-M),U=L*P-C*E,j=N*P-q*E,k=G*P-we*E,J=I*E+J*P,L=U,N=j,G=k),M=Do(N,L),g=M*Ds,M&&(P=Math.cos(M),E=Math.sin(M),U=L*P+N*E,j=V*P+H*E,N=N*P-L*E,H=H*P-V*E,L=U,V=j),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),u=Zt(Math.sqrt(L*L+N*N+G*G)),p=Zt(Math.sqrt(H*H+fe*fe)),M=Do(V,H),y=Math.abs(M)>2e-4?M*Ds:0,x=J?1/(J<0?-J:J):0),i.svg&&(U=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Ug(mn(e,Wt)),U&&e.setAttribute("transform",U))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(u*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Zt(u),i.scaleY=Zt(p),i.rotation=Zt(g)+a,i.rotationX=Zt(m)+a,i.rotationY=Zt(_)+a,i.skewX=y+a,i.skewY=S+a,i.transformPerspective=x+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[en]=su(c)),i.xOffset=i.yOffset=0,i.force3D=ji.force3D,i.renderTransform=i.svg?Dw:Dg?Bg:Lw,i.uncache=0,i},su=function(e){return(e=e.split(" "))[0]+" "+e[1]},Hd=function(e,t,i){var n=Si(t);return Zt(parseFloat(t)+parseFloat(is(e,"x",i+"px",n)))+n},Lw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Bg(e,t)},Is="0deg",nl="0px",Ls=") ",Bg=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,d=i.rotationX,f=i.skewX,u=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,_=i.force3D,y=i.target,S=i.zOrigin,x="",b=_==="auto"&&e&&e!==1||_===!0;if(S&&(d!==Is||h!==Is)){var w=parseFloat(h)*Fo,v=Math.sin(w),M=Math.cos(w),P;w=parseFloat(d)*Fo,P=Math.cos(w),o=Hd(y,o,v*P*-S),a=Hd(y,a,-Math.sin(w)*-S),l=Hd(y,l,M*P*-S+S)}m!==nl&&(x+="perspective("+m+Ls),(n||s)&&(x+="translate("+n+"%, "+s+"%) "),(b||o!==nl||a!==nl||l!==nl)&&(x+=l!==nl||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ls),c!==Is&&(x+="rotate("+c+Ls),h!==Is&&(x+="rotateY("+h+Ls),d!==Is&&(x+="rotateX("+d+Ls),(f!==Is||u!==Is)&&(x+="skew("+f+", "+u+Ls),(p!==1||g!==1)&&(x+="scale("+p+", "+g+Ls),y.style[Wt]=x||"translate(0, 0)"},Dw=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,d=i.scaleX,f=i.scaleY,u=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,_=i.yOffset,y=i.forceCSS,S=parseFloat(o),x=parseFloat(a),b,w,v,M,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Fo,c*=Fo,b=Math.cos(l)*d,w=Math.sin(l)*d,v=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=Fo,P=Math.tan(c-h),P=Math.sqrt(1+P*P),v*=P,M*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),b*=P,w*=P)),b=Zt(b),w=Zt(w),v=Zt(v),M=Zt(M)):(b=d,M=f,w=v=0),(S&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(S=is(u,"x",o,"px"),x=is(u,"y",a,"px")),(p||g||m||_)&&(S=Zt(S+p-(p*b+g*v)+m),x=Zt(x+g-(p*w+g*M)+_)),(n||s)&&(P=u.getBBox(),S=Zt(S+n/100*P.width),x=Zt(x+s/100*P.height)),P="matrix("+b+","+w+","+v+","+M+","+S+","+x+")",u.setAttribute("transform",P),y&&(u.style[Wt]=P)},Nw=function(e,t,i,n,s){var o=360,a=fi(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ds:1),c=l-n,h=n+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Sg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Sg)%o-~~(c/o)*o)),e._pt=f=new Gi(e._pt,t,i,n,c,gw),f.e=h,f.u="deg",e._props.push(i),f},Cg=function(e,t){for(var i in t)e[i]=t[i];return e},Fw=function(e,t,i){var n=Cg({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,d,f,u,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Wt]=t,a=sl(i,1),ts(i,Wt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Wt],o[Wt]=t,a=sl(i,1),o[Wt]=c);for(l in Er)c=n[l],h=a[l],c!==h&&s.indexOf(l)<0&&(u=Si(c),p=Si(h),d=u!==p?is(i,l,c,p):parseFloat(c),f=parseFloat(h),e._pt=new Gi(e._pt,a,l,d,f-d,Wd),e._pt.u=p||0,e._props.push(l));Cg(a,n)};Vi("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",o=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(a){return e<2?r+a:"border"+a+r});ru[e>1?"border"+r:r]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(p){return Ar(a,p,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(p,g){return u[p]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(l,u,d)}});var Qd={name:"css",register:Yd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var o=this._props,a=e.style,l=i.vars.startAt,c,h,d,f,u,p,g,m,_,y,S,x,b,w,v,M,P;Zd||Yd(),this.styles=this.styles||Lg(e),M=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(h=t[g],!($i[g]&&Ud(g,t,i,n,e,s)))){if(u=typeof h,p=ru[g],u==="function"&&(h=h.call(i,n,e,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Lo(h)),p)p(this,e,g,h,i)&&(v=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),h+="",wr.lastIndex=0,wr.test(c)||(m=Si(c),_=Si(h),_?m!==_&&(c=is(e,g,c,_)+_):m&&(h+=m)),this.add(a,"setProperty",c,h,n,s,0,0,g),o.push(g),M.push(g,0,a[g]);else if(u!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,e,s):l[g],fi(c)&&~c.indexOf("random(")&&(c=Lo(c)),Si(c+"")||c==="auto"||(c+=ji.units[g]||Si(Ar(e,g))||""),(c+"").charAt(1)==="="&&(c=Ar(e,g))):c=Ar(e,g),f=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),g in rr&&(g==="autoAlpha"&&(f===1&&Ar(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),es(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=rr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Er,S){if(this.styles.save(g),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=mn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=h,h=mn(e,"perspective"),E?e.style.perspective=E:ts(e,"perspective")}d=parseFloat(h)}if(x||(b=e._gsap,b.renderTransform&&!t.parseTransform||sl(e,t.parseTransform),w=t.smoothOrigin!==!1&&b.smooth,x=this._pt=new Gi(this._pt,a,Wt,0,1,b.renderTransform,b,0,-1),x.dep=1),g==="scale")this._pt=new Gi(this._pt,b,"scaleY",b.scaleY,(y?Rs(b.scaleY,y+d):d)-b.scaleY||0,Wd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(en,0,a[en]),h=Pw(h),b.svg?qd(e,h,0,w,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==b.zOrigin&&es(this,b,"zOrigin",b.zOrigin,_),es(this,a,g,su(c),su(h)));continue}else if(g==="svgOrigin"){qd(e,h,1,w,0,this);continue}else if(g in Og){Nw(this,b,g,f,y?Rs(f,y+h):h);continue}else if(g==="smoothOrigin"){es(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){Fw(this,h,e);continue}}else g in a||(g=Oo(g)||g);if(S||(d||d===0)&&(f||f===0)&&!mw.test(h)&&g in a)m=(c+"").substr((f+"").length),d||(d=0),_=Si(h)||(g in ji.units?ji.units[g]:m),m!==_&&(f=is(e,g,c,_)),this._pt=new Gi(this._pt,S?b:a,g,f,(y?Rs(f,y+d):d)-f,!S&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?xw:Wd),this._pt.u=_||0,S&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=vw):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=_w);else if(g in a)Rw.call(this,e,g,c,y?y+h:h);else if(g in e)this.add(e,g,c||e[g],y?y+h:h,n,s);else if(g!=="parseTransform"){jh(g,h);continue}S||(g in a?M.push(g,0,a[g]):typeof e[g]=="function"?M.push(g,2,e[g]()):M.push(g,1,c||e[g])),o.push(g)}}v&&Gd(this)},render:function(e,t){if(t.tween._time||!Jd())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Ar,aliases:rr,getSetter:function(e,t,i){var n=rr[t];return n&&n.indexOf(",")<0&&(t=n),t in Er&&t!==en&&(e._gsap.x||Ar(e,"x"))?i&&yg===i?t==="scale"?bw:Mw:(yg=i||{})&&(t==="scale"?ww:Tw):e.style&&!Qh(e.style[t])?yw:~t.indexOf("-")?Sw:nu(e,t)},core:{_removeProperty:ts,_getMatrix:Kd}};Ii.utils.checkPrefix=Oo;Ii.core.getStyleSaver=Lg;(function(r,e,t,i){var n=Vi(r+","+e+","+t,function(s){Er[s]=1});Vi(e,function(s){ji.units[s]="deg",Og[s]=1}),rr[n[13]]=r+","+e,Vi(i,function(s){var o=s.split(":");rr[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ji.units[r]="px"});Ii.registerPlugin(Qd);var Fs=Ii.registerPlugin(Qd)||Ii,lR=Fs.core.Tween;function zg(r,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function Ow(r,e,t){return e&&zg(r.prototype,e),t&&zg(r,t),r}var Mi,lu,Uw,tn,ns,rs,Bo,Vg,Os,zo,Gg,Cr,Gn,Hg,Wg=function(){return Mi||typeof window<"u"&&(Mi=window.gsap)&&Mi.registerPlugin&&Mi},Xg=1,Uo=[],lt=[],Hn=[],al=Date.now,jd=function(e,t){return t},Bw=function(){var e=zo.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,lt),n.push.apply(n,Hn),lt=i,Hn=n,jd=function(o,a){return t[o](a)}},Pr=function(e,t){return~Hn.indexOf(e)&&Hn[Hn.indexOf(e)+1][t]},ll=function(e){return!!~Gg.indexOf(e)},Wi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:n!==!1,capture:!!s})},Hi=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},ou="scrollLeft",au="scrollTop",ep=function(){return Cr&&Cr.isPressed||lt.cache++},cu=function(e,t){var i=function n(s){if(s||s===0){Xg&&tn.history.scrollRestoration!=="manual"&&(tn.history.scrollRestoration="manual");var o=Cr&&Cr.isPressed;s=n.v=Math.round(s)||(Cr&&Cr.iOS?1:0),e(s),n.cacheID=lt.cache,o&&jd("ss",s)}else(t||lt.cache!==n.cacheID||jd("ref"))&&(n.cacheID=lt.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},Li={s:ou,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:cu(function(r){return arguments.length?tn.scrollTo(r,ni.sc()):tn.pageXOffset||ns[ou]||rs[ou]||Bo[ou]||0})},ni={s:au,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Li,sc:cu(function(r){return arguments.length?tn.scrollTo(Li.sc(),r):tn.pageYOffset||ns[au]||rs[au]||Bo[au]||0})},Xi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mi.utils.toArray)(e)[0]||(typeof e=="string"&&Mi.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},zw=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},Rr=function(e,t){var i=t.s,n=t.sc;ll(e)&&(e=ns.scrollingElement||rs);var s=lt.indexOf(e),o=n===ni.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+o]||Wi(e,"scroll",ep);var a=lt[s+o],l=a||(lt[s+o]=cu(Pr(e,i),!0)||(ll(e)?n:cu(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=Mi.getProperty(e,"scrollBehavior")==="smooth"),l},hu=function(e,t,i){var n=e,s=e,o=al(),a=o,l=t||50,c=Math.max(500,l*3),h=function(p,g){var m=al();g||m-o>l?(s=n,n=p,a=o,o=m):i?n+=p:n=s+(p-s)/(m-a)*(o-a)},d=function(){s=n=i?0:n,a=o=0},f=function(p){var g=a,m=s,_=al();return(p||p===0)&&p!==n&&h(p),o===a||_-a>c?0:(n+(i?m:-m))/((i?_:o)-g)*1e3};return{update:h,reset:d,getVelocity:f}},ol=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},kg=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},Yg=function(){zo=Mi.core.globals().ScrollTrigger,zo&&zo.core&&Bw()},qg=function(e){return Mi=e||Wg(),!lu&&Mi&&typeof document<"u"&&document.body&&(tn=window,ns=document,rs=ns.documentElement,Bo=ns.body,Gg=[tn,ns,rs,Bo],Uw=Mi.utils.clamp,Hg=Mi.core.context||function(){},Os="onpointerenter"in Bo?"pointer":"mouse",Vg=Jt.isTouch=tn.matchMedia&&tn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in tn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gn=Jt.eventTypes=("ontouchstart"in rs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in rs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Xg=0},500),lu=1),zo||Yg(),lu};Li.op=ni;lt.cache=0;var Jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(i){lu||qg(Mi)||console.warn("Please gsap.registerPlugin(Observer)"),zo||Yg();var n=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,h=i.preventDefault,d=i.onStop,f=i.onStopDelay,u=i.ignore,p=i.wheelSpeed,g=i.event,m=i.onDragStart,_=i.onDragEnd,y=i.onDrag,S=i.onPress,x=i.onRelease,b=i.onRight,w=i.onLeft,v=i.onUp,M=i.onDown,P=i.onChangeX,E=i.onChangeY,L=i.onChange,N=i.onToggleX,G=i.onToggleY,I=i.onHover,V=i.onHoverEnd,H=i.onMove,U=i.ignoreCheck,j=i.isNormalizer,k=i.onGestureStart,C=i.onGestureEnd,q=i.onWheel,we=i.onEnable,ze=i.onDisable,J=i.onClick,fe=i.scrollSpeed,Te=i.capture,Pe=i.allowClicks,me=i.lockAxis,De=i.onLockAxis;this.target=a=Xi(a)||rs,this.vars=i,u&&(u=Mi.utils.toArray(u)),n=n||1e-9,s=s||0,p=p||1,fe=fe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(tn.getComputedStyle(Bo).lineHeight)||22);var ve,oe,Ue,Ee,K,ce,ae,B=this,he=0,qe=0,Oe=i.passive||!h&&i.passive!==!1,ke=Rr(a,Li),Ke=Rr(a,ni),et=ke(),F=Ke(),ot=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gn[0]==="pointerdown",Je=ll(a),$e=a.ownerDocument||ns,pe=[0,0,0],ut=[0,0,0],Ie=0,Ye=function(){return Ie=al()},R=function(Se,se){return(B.event=Se)&&u&&zw(Se.target,u)||se&&ot&&Se.pointerType!=="touch"||U&&U(Se,se)},T=function(){B._vx.reset(),B._vy.reset(),oe.pause(),d&&d(B)},W=function(){var Se=B.deltaX=kg(pe),se=B.deltaY=kg(ut),ie=Math.abs(Se)>=n,Ae=Math.abs(se)>=n;L&&(ie||Ae)&&L(B,Se,se,pe,ut),ie&&(b&&B.deltaX>0&&b(B),w&&B.deltaX<0&&w(B),P&&P(B),N&&B.deltaX<0!=he<0&&N(B),he=B.deltaX,pe[0]=pe[1]=pe[2]=0),Ae&&(M&&B.deltaY>0&&M(B),v&&B.deltaY<0&&v(B),E&&E(B),G&&B.deltaY<0!=qe<0&&G(B),qe=B.deltaY,ut[0]=ut[1]=ut[2]=0),(Ee||Ue)&&(H&&H(B),Ue&&(m&&Ue===1&&m(B),y&&y(B),Ue=0),Ee=!1),ce&&!(ce=!1)&&De&&De(B),K&&(q(B),K=!1),ve=0},le=function(Se,se,ie){pe[ie]+=Se,ut[ie]+=se,B._vx.update(Se),B._vy.update(se),c?ve||(ve=requestAnimationFrame(W)):W()},re=function(Se,se){me&&!ae&&(B.axis=ae=Math.abs(Se)>Math.abs(se)?"x":"y",ce=!0),ae!=="y"&&(pe[2]+=Se,B._vx.update(Se,!0)),ae!=="x"&&(ut[2]+=se,B._vy.update(se,!0)),c?ve||(ve=requestAnimationFrame(W)):W()},_e=function(Se){if(!R(Se,1)){Se=ol(Se,h);var se=Se.clientX,ie=Se.clientY,Ae=se-B.x,ne=ie-B.y,Ne=B.isDragging;B.x=se,B.y=ie,(Ne||(Ae||ne)&&(Math.abs(B.startX-se)>=s||Math.abs(B.startY-ie)>=s))&&(Ue||(Ue=Ne?2:1),Ne||(B.isDragging=!0),re(Ae,ne))}},Me=B.onPress=function(ue){R(ue,1)||ue&&ue.button||(B.axis=ae=null,oe.pause(),B.isPressed=!0,ue=ol(ue),he=qe=0,B.startX=B.x=ue.clientX,B.startY=B.y=ue.clientY,B._vx.reset(),B._vy.reset(),Wi(j?a:$e,Gn[1],_e,Oe,!0),B.deltaX=B.deltaY=0,S&&S(B))},Y=B.onRelease=function(ue){if(!R(ue,1)){Hi(j?a:$e,Gn[1],_e,!0);var Se=!isNaN(B.y-B.startY),se=B.isDragging,ie=se&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Ae=ol(ue);!ie&&Se&&(B._vx.reset(),B._vy.reset(),h&&Pe&&Mi.delayedCall(.08,function(){if(al()-Ie>300&&!ue.defaultPrevented){if(ue.target.click)ue.target.click();else if($e.createEvent){var ne=$e.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,tn,1,Ae.screenX,Ae.screenY,Ae.clientX,Ae.clientY,!1,!1,!1,!1,0,null),ue.target.dispatchEvent(ne)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,d&&se&&!j&&oe.restart(!0),Ue&&W(),_&&se&&_(B),x&&x(B,ie)}},te=function(Se){return Se.touches&&Se.touches.length>1&&(B.isGesturing=!0)&&k(Se,B.isDragging)},ge=function(){return(B.isGesturing=!1)||C(B)},D=function(Se){if(!R(Se)){var se=ke(),ie=Ke();le((se-et)*fe,(ie-F)*fe,1),et=se,F=ie,d&&oe.restart(!0)}},ee=function(Se){if(!R(Se)){Se=ol(Se,h),q&&(K=!0);var se=(Se.deltaMode===1?l:Se.deltaMode===2?tn.innerHeight:1)*p;le(Se.deltaX*se,Se.deltaY*se,0),d&&!j&&oe.restart(!0)}},Q=function(Se){if(!R(Se)){var se=Se.clientX,ie=Se.clientY,Ae=se-B.x,ne=ie-B.y;B.x=se,B.y=ie,Ee=!0,d&&oe.restart(!0),(Ae||ne)&&re(Ae,ne)}},xe=function(Se){B.event=Se,I(B)},de=function(Se){B.event=Se,V(B)},ye=function(Se){return R(Se)||ol(Se,h)&&J(B)};oe=B._dc=Mi.delayedCall(f||.25,T).pause(),B.deltaX=B.deltaY=0,B._vx=hu(0,50,!0),B._vy=hu(0,50,!0),B.scrollX=ke,B.scrollY=Ke,B.isDragging=B.isGesturing=B.isPressed=!1,Hg(this),B.enable=function(ue){return B.isEnabled||(Wi(Je?$e:a,"scroll",ep),o.indexOf("scroll")>=0&&Wi(Je?$e:a,"scroll",D,Oe,Te),o.indexOf("wheel")>=0&&Wi(a,"wheel",ee,Oe,Te),(o.indexOf("touch")>=0&&Vg||o.indexOf("pointer")>=0)&&(Wi(a,Gn[0],Me,Oe,Te),Wi($e,Gn[2],Y),Wi($e,Gn[3],Y),Pe&&Wi(a,"click",Ye,!0,!0),J&&Wi(a,"click",ye),k&&Wi($e,"gesturestart",te),C&&Wi($e,"gestureend",ge),I&&Wi(a,Os+"enter",xe),V&&Wi(a,Os+"leave",de),H&&Wi(a,Os+"move",Q)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=Ee=Ue=!1,B._vx.reset(),B._vy.reset(),et=ke(),F=Ke(),ue&&ue.type&&Me(ue),we&&we(B)),B},B.disable=function(){B.isEnabled&&(Uo.filter(function(ue){return ue!==B&&ll(ue.target)}).length||Hi(Je?$e:a,"scroll",ep),B.isPressed&&(B._vx.reset(),B._vy.reset(),Hi(j?a:$e,Gn[1],_e,!0)),Hi(Je?$e:a,"scroll",D,Te),Hi(a,"wheel",ee,Te),Hi(a,Gn[0],Me,Te),Hi($e,Gn[2],Y),Hi($e,Gn[3],Y),Hi(a,"click",Ye,!0),Hi(a,"click",ye),Hi($e,"gesturestart",te),Hi($e,"gestureend",ge),Hi(a,Os+"enter",xe),Hi(a,Os+"leave",de),Hi(a,Os+"move",Q),B.isEnabled=B.isPressed=B.isDragging=!1,ze&&ze(B))},B.kill=B.revert=function(){B.disable();var ue=Uo.indexOf(B);ue>=0&&Uo.splice(ue,1),Cr===B&&(Cr=0)},Uo.push(B),j&&ll(a)&&(Cr=B),B.enable(g)},Ow(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Jt.version="3.15.1";Jt.create=function(r){return new Jt(r)};Jt.register=qg;Jt.getAll=function(){return Uo.slice()};Jt.getById=function(r){return Uo.filter(function(e){return e.vars.id===r})[0]};Wg()&&Mi.registerPlugin(Jt);var Ve,Ho,ht,wt,vn,Mt,pp,Au,Sl,ml,hl,uu,Di,Ru,ap,qi,Zg,Jg,Wo,u_,tp,f_,Yi,lp,d_,p_,ss,cp,mp,Xo,gp,os,hp,ip,fu=1,Ni=Date.now,np=Ni(),Pn=0,ul=0,$g=function(e,t,i){var n=_n(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},Kg=function(e,t){return t&&(!_n(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},kw=function r(){return ul&&requestAnimationFrame(r)},Qg=function(){return Ru=1},jg=function(){return Ru=0},sr=function(e){return e},fl=function(e){return Math.round(e*1e5)/1e5||0},m_=function(){return typeof window<"u"},g_=function(){return Ve||m_()&&(Ve=window.gsap)&&Ve.registerPlugin&&Ve},Gs=function(e){return!!~pp.indexOf(e)},__=function(e){return(e==="Height"?gp:ht["inner"+e])||vn["client"+e]||Mt["client"+e]},v_=function(e){return Pr(e,"getBoundingClientRect")||(Gs(e)?function(){return Tu.width=ht.innerWidth,Tu.height=gp,Tu}:function(){return Ir(e)})},Vw=function(e,t,i){var n=i.d,s=i.d2,o=i.a;return(o=Pr(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?__(s):e["client"+s])||0}},Gw=function(e,t){return!t||~Hn.indexOf(e)?v_(e):function(){return Tu}},or=function(e,t){var i=t.s,n=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+n)&&(o=Pr(e,i))?o()-v_(e)()[s]:Gs(e)?(vn[i]||Mt[i])-__(n):e[i]-e["offset"+n])},du=function(e,t){for(var i=0;i<Wo.length;i+=3)(!t||~t.indexOf(Wo[i+1]))&&e(Wo[i],Wo[i+1],Wo[i+2])},_n=function(e){return typeof e=="string"},Fi=function(e){return typeof e=="function"},dl=function(e){return typeof e=="number"},Us=function(e){return typeof e=="object"},cl=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},ko=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},Vo=Math.abs,x_="left",y_="top",_p="right",vp="bottom",zs="width",ks="height",gl="Right",_l="Left",vl="Top",xl="Bottom",ri="padding",Cn="margin",qo="Width",xp="Height",di="px",Rn=function(e){return ht.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Hw=function(e){var t=Rn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},e_=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Ir=function(e,t){var i=t&&Rn(e)[ap]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ve.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},Eu=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},S_=function(e){var t=[],i=e.labels,n=e.duration(),s;for(s in i)t.push(i[s]/n);return t},Ww=function(e){return function(t){return Ve.utils.snap(S_(e),t)}},yp=function(e){var t=Ve.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,s){return n-s});return i?function(n,s,o){o===void 0&&(o=.001);var a;if(!s)return t(n);if(s>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,s,o){o===void 0&&(o=.001);var a=t(n);return!s||Math.abs(a-n)<o||a-n<0==s<0?a:t(s<0?n-e:n+e)}},Xw=function(e){return function(t,i){return yp(S_(e))(t,i.direction)}},pu=function(e,t,i,n){return i.split(",").forEach(function(s){return e(t,s,n)})},vi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:!n,capture:!!s})},_i=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},mu=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},t_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},gu={toggleActions:"play",anticipatePin:0},Cu={top:0,left:0,center:.5,bottom:1,right:1},Su=function(e,t){if(_n(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in Cu?Cu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},_u=function(e,t,i,n,s,o,a,l){var c=s.startColor,h=s.endColor,d=s.fontSize,f=s.indent,u=s.fontWeight,p=wt.createElement("div"),g=Gs(i)||Pr(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Mt:i.tagName==="IFRAME"?i.contentDocument.body:i,y=e.indexOf("start")!==-1,S=y?c:h,x="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(x+=(n===ni?_p:vp)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=x,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+n.op.d2],Mu(p,0,n,y),p},Mu=function(e,t,i,n){var s={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];e._isFlipped=n,s[i.a+"Percent"]=n?-100:0,s[i.a]=n?"1px":0,s["border"+o+qo]=1,s["border"+a+qo]=0,s[i.p]=t+"px",Ve.set(e,s)},ct=[],up={},Ml,i_=function(){return Ni()-Pn>34&&(Ml||(Ml=requestAnimationFrame(Lr)))},Go=function(){(!Yi||!Yi.isPressed||Yi.startX>Mt.clientWidth)&&(lt.cache++,Yi?Ml||(Ml=requestAnimationFrame(Lr)):Lr(),Pn||Ws("scrollStart"),Pn=Ni())},rp=function(){p_=ht.innerWidth,d_=ht.innerHeight},pl=function(e){lt.cache++,(e===!0||!Di&&!f_&&!wt.fullscreenElement&&!wt.webkitFullscreenElement&&(!lp||p_!==ht.innerWidth||Math.abs(ht.innerHeight-d_)>ht.innerHeight*.25))&&Au.restart(!0)},Hs={},Yw=[],M_=function r(){return _i(Qe,"scrollEnd",r)||Bs(!0)},Ws=function(e){return Hs[e]&&Hs[e].map(function(t){return t()})||Yw},gn=[],b_=function(e){for(var t=0;t<gn.length;t+=5)(!e||gn[t+4]&&gn[t+4].query===e)&&(gn[t].style.cssText=gn[t+1],gn[t].getBBox&&gn[t].setAttribute("transform",gn[t+2]||""),gn[t+3].uncache=1)},w_=function(){lt.cache++,lt.forEach(function(e){return Fi(e)&&(e.rec=e())})},Sp=function(e,t){var i;for(qi=0;qi<ct.length;qi++)i=ct[qi],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));os=!0,t&&b_(t),t||Ws("revert")},T_=function(e,t){lt.cache++,(t||!Zi)&&lt.forEach(function(i){return Fi(i)&&i.cacheID++&&(i.rec=0)}),_n(e)&&(mp=e,ht.history.scrollRestoration!==e&&(ht.history.scrollRestoration=e))},Zi,Vs=0,n_,qw=function(){if(n_!==Vs){var e=n_=Vs;requestAnimationFrame(function(){return e===Vs&&Bs(!0)})}},A_=function(){Mt.appendChild(Xo),gp=!Yi&&Xo.offsetHeight||ht.innerHeight,Mt.removeChild(Xo)},r_=function(e){return Sl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Bs=function(e,t){if(vn=wt.documentElement,Mt=wt.body,pp=[ht,wt,vn,Mt],Pn&&!e&&!os){vi(Qe,"scrollEnd",M_);return}A_(),Zi=Qe.isRefreshing=!0,os||w_();var i=Ws("refreshInit");u_&&Qe.sort(),t||Sp(),lt.forEach(function(n){Fi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),ct.slice(0).forEach(function(n){return n.refresh()}),os=!1,ct.forEach(function(n){if(n._subPinOffset&&n.pin){var s=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[s];n.revert(!0,1),n.adjustPinSpacing(n.pin[s]-o),n.refresh()}}),hp=1,r_(!0),ct.forEach(function(n){var s=or(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>s,a=n._startClamp&&n.start>=s;(o||a)&&n.setPositions(a?s-1:n.start,o?Math.max(a?s:n.start+1,s):n.end,!0)}),r_(!1),hp=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),lt.forEach(function(n){Fi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),T_(mp,1),Au.pause(),Vs++,Zi=2,Lr(2),ct.forEach(function(n){return Fi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),Zi=Qe.isRefreshing=!1,Ws("refresh")},fp=0,bu=1,yl,Lr=function(e){if(e===2||!Zi&&!os){Qe.isUpdating=!0,yl&&yl.update(0);var t=ct.length,i=Ni(),n=i-np>=50,s=t&&ct[0].scroll();if(bu=fp>s?-1:1,Zi||(fp=s),n&&(Pn&&!Ru&&i-Pn>200&&(Pn=0,Ws("scrollEnd")),hl=np,np=i),bu<0){for(qi=t;qi-- >0;)ct[qi]&&ct[qi].update(0,n);bu=1}else for(qi=0;qi<t;qi++)ct[qi]&&ct[qi].update(0,n);Qe.isUpdating=!1}Ml=0},dp=[x_,y_,vp,_p,Cn+xl,Cn+gl,Cn+vl,Cn+_l,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],wu=dp.concat([zs,ks,"boxSizing","max"+qo,"max"+xp,"position",Cn,ri,ri+vl,ri+gl,ri+xl,ri+_l]),Zw=function(e,t,i){Yo(i);var n=e._gsap;if(n.spacerIsNative)Yo(n.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},sp=function(e,t,i,n){if(!e._gsap.swappedIn){for(var s=dp.length,o=t.style,a=e.style,l;s--;)l=dp[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[vp]=a[_p]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[zs]=Eu(e,Li)+di,o[ks]=Eu(e,ni)+di,o[ri]=a[Cn]=a[y_]=a[x_]="0",Yo(n),a[zs]=a["max"+qo]=i[zs],a[ks]=a["max"+xp]=i[ks],a[ri]=i[ri],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Jw=/([A-Z])/g,Yo=function(e){if(e){var t=e.t.style,i=e.length,n=0,s,o;for((e.t._gsap||Ve.core.getCache(e.t)).uncache=1;n<i;n+=2)o=e[n+1],s=e[n],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Jw,"-$1").toLowerCase())}},vu=function(e){for(var t=wu.length,i=e.style,n=[],s=0;s<t;s++)n.push(wu[s],i[wu[s]]);return n.t=e,n},$w=function(e,t,i){for(var n=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],n.push(a,a in t?t[a]:e[o+1]);return n.t=e.t,n},Tu={left:0,top:0},s_=function(e,t,i,n,s,o,a,l,c,h,d,f,u,p){Fi(e)&&(e=e(l)),_n(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Su("0"+e.substr(3),i):0));var g=u?u.time():0,m,_,y;if(u&&u.seek(0),isNaN(e)||(e=+e),dl(e))u&&(e=Ve.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,e)),a&&Mu(a,i,n,!0);else{Fi(t)&&(t=t(l));var S=(e||"0").split(" "),x,b,w,v;y=Xi(t,l)||Mt,x=Ir(y)||{},(!x||!x.left&&!x.top)&&Rn(y).display==="none"&&(v=y.style.display,y.style.display="block",x=Ir(y),v?y.style.display=v:y.style.removeProperty("display")),b=Su(S[0],x[n.d]),w=Su(S[1]||"0",i),e=x[n.p]-c[n.p]-h+b+s-w,a&&Mu(a,w,n,i-w<20||a._isStart&&w>20),i-=i-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+i,P=o._isStart;m="scroll"+n.d2,Mu(o,M,n,P&&M>20||!P&&(d?Math.max(Mt[m],vn[m]):o.parentNode[m])<=M+1),d&&(c=Ir(a),d&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+di))}return u&&y&&(m=Ir(y),u.seek(f),_=Ir(y),u._caScrollDist=m[n.p]-_[n.p],e=e/u._caScrollDist*f),u&&u.seek(g),u?e:Math.round(e)},Kw=/(webkit|moz|length|cssText|inset)/i,o_=function(e,t,i,n){if(e.parentNode!==t){var s=e.style,o,a;if(t===Mt){e._stOrig=s.cssText,a=Rn(e);for(o in a)!+o&&!Kw.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=n}else s.cssText=e._stOrig;Ve.core.getCache(e).uncache=1,t.appendChild(e)}},E_=function(e,t,i){var n=t,s=n;return function(o){var a=Math.round(e());return a!==n&&a!==s&&Math.abs(a-n)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=n,n=Math.round(o),n}},xu=function(e,t,i){var n={};n[t.p]="+="+i,Ve.set(e,n)},a_=function(e,t){var i=Rr(e,t),n="_scroll"+t.p2,s=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,p={};c=c||i();var g=E_(i,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[n]=a,l.inherit=!1,l.modifiers=p,p[n]=function(){return g(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){lt.cache++,o.tween&&Lr()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=Ve.to(e,l),f};return e[n]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},vi(e,"wheel",i.wheelHandler),Qe.isTouch&&vi(e,"touchmove",i.wheelHandler),s},Qe=(function(){function r(t,i){Ho||r.register(Ve)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),cp(this),this.init(t,i)}var e=r.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ul){this.update=this.refresh=this.kill=sr;return}i=e_(_n(i)||dl(i)||i.nodeType?{trigger:i}:i,gu);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,d=s.scrub,f=s.trigger,u=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,y=s.onSnapComplete,S=s.once,x=s.snap,b=s.pinReparent,w=s.pinSpacer,v=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,E=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Li:ni,L=!d&&d!==0,N=Xi(i.scroller||ht),G=Ve.core.getCache(N),I=Gs(N),V=("pinType"in i?i.pinType:Pr(N,"pinType")||I&&"fixed")==="fixed",H=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],U=L&&i.toggleActions.split(" "),j="markers"in i?i.markers:gu.markers,k=I?0:parseFloat(Rn(N)["border"+E.p2+qo])||0,C=this,q=i.onRefreshInit&&function(){return i.onRefreshInit(C)},we=Vw(N,I,E),ze=Gw(N,I),J=0,fe=0,Te=0,Pe=Rr(N,E),me,De,ve,oe,Ue,Ee,K,ce,ae,B,he,qe,Oe,ke,Ke,et,F,ot,Je,$e,pe,ut,Ie,Ye,R,T,W,le,re,_e,Me,Y,te,ge,D,ee,Q,xe,de;if(C._startClamp=C._endClamp=!1,C._dir=E,m*=45,C.scroller=N,C.scroll=v?v.time.bind(v):Pe,oe=Pe(),os&&Pe.rec==null&&(Pe.rec=oe),C.vars=i,n=n||i.animation,"refreshPriority"in i&&(u_=1,i.refreshPriority===-9999&&(yl=C)),G.tweenScroll=G.tweenScroll||{top:a_(N,ni),left:a_(N,Li)},C.tweenTo=me=G.tweenScroll[E.p],C.scrubDuration=function(ie){te=dl(ie)&&ie,te?Y?Y.duration(ie):Y=Ve.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return _&&_(C)}}):(Y&&Y.progress(1).kill(),Y=0)},n&&(n.vars.lazy=!1,n._initted&&!C.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),C.animation=n.pause(),n.scrollTrigger=C,C.scrubDuration(d),_e=0,l||(l=n.vars.id)),x&&((!Us(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Mt.style&&Ve.set(I?[Mt,vn]:N,{scrollBehavior:"auto"}),lt.forEach(function(ie){return Fi(ie)&&ie.target===(I?wt.scrollingElement||vn:N)&&(ie.smooth=!1)}),ve=Fi(x.snapTo)?x.snapTo:x.snapTo==="labels"?Ww(n):x.snapTo==="labelsDirectional"?Xw(n):x.directional!==!1?function(ie,Ae){return yp(x.snapTo)(ie,Ni()-fe<500?0:Ae.direction)}:Ve.utils.snap(x.snapTo),ge=x.duration||{min:.1,max:2},ge=Us(ge)?ml(ge.min,ge.max):ml(ge,ge),D=Ve.delayedCall(x.delay||te/2||.1,function(){var ie=Pe(),Ae=Ni()-fe<500,ne=me.tween;if((Ae||Math.abs(C.getVelocity())<10)&&!ne&&!Ru&&J!==ie){var Ne=(ie-Ee)/ke,dt=n&&!L?n.totalProgress():Ne,nt=Ae?0:(dt-Me)/(Ni()-hl)*1e3||0,Nt=Ve.utils.clamp(-Ne,1-Ne,Vo(nt/2)*nt/.185),Qt=Ne+(x.inertia===!1?0:Nt),Ft,At,yt=x,si=yt.onStart,Et=yt.onInterrupt,bi=yt.onComplete;if(Ft=ve(Qt,C),dl(Ft)||(Ft=Qt),At=Math.max(0,Math.round(Ee+Ft*ke)),ie<=K&&ie>=Ee&&At!==ie){if(ne&&!ne._initted&&ne.data<=Vo(At-ie))return;x.inertia===!1&&(Nt=Ft-Ne),me(At,{duration:ge(Vo(Math.max(Vo(Qt-dt),Vo(Ft-dt))*.185/nt/.05||0)),ease:x.ease||"power3",data:Vo(At-ie),onInterrupt:function(){return D.restart(!0)&&Et&&ko(C,Et)},onComplete:function(){C.update(),J=Pe(),n&&!L&&(Y?Y.resetTo("totalProgress",Ft,n._tTime/n._tDur):n.progress(Ft)),_e=Me=n&&!L?n.totalProgress():C.progress,y&&y(C),bi&&ko(C,bi)}},ie,Nt*ke,At-ie-Nt*ke),si&&ko(C,si,me.tween)}}else C.isActive&&J!==ie&&D.restart(!0)}).pause()),l&&(up[l]=C),f=C.trigger=Xi(f||u!==!0&&u),de=f&&f._gsap&&f._gsap.stRevert,de&&(de=de(C)),u=u===!0?f:Xi(u),_n(a)&&(a={targets:f,className:a}),u&&(p===!1||p===Cn||(p=!p&&u.parentNode&&u.parentNode.style&&Rn(u.parentNode).display==="flex"?!1:ri),C.pin=u,De=Ve.core.getCache(u),De.spacer?Ke=De.pinState:(w&&(w=Xi(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),De.spacerIsNative=!!w,w&&(De.spacerState=vu(w))),De.spacer=ot=w||wt.createElement("div"),ot.classList.add("pin-spacer"),l&&ot.classList.add("pin-spacer-"+l),De.pinState=Ke=vu(u)),i.force3D!==!1&&Ve.set(u,{force3D:!0}),C.spacer=ot=De.spacer,re=Rn(u),Ye=re[p+E.os2],$e=Ve.getProperty(u),pe=Ve.quickSetter(u,E.a,di),sp(u,ot,re),F=vu(u)),j){qe=Us(j)?e_(j,t_):t_,B=_u("scroller-start",l,N,E,qe,0),he=_u("scroller-end",l,N,E,qe,0,B),Je=B["offset"+E.op.d2];var ye=Xi(Pr(N,"content")||N);ce=this.markerStart=_u("start",l,ye,E,qe,Je,0,v),ae=this.markerEnd=_u("end",l,ye,E,qe,Je,0,v),v&&(xe=Ve.quickSetter([ce,ae],E.a,di)),!V&&!(Hn.length&&Pr(N,"fixedMarkers")===!0)&&(Hw(I?Mt:N),Ve.set([B,he],{force3D:!0}),T=Ve.quickSetter(B,E.a,di),le=Ve.quickSetter(he,E.a,di))}if(v){var ue=v.vars.onUpdate,Se=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){C.update(0,0,1),ue&&ue.apply(v,Se||[])})}if(C.previous=function(){return ct[ct.indexOf(C)-1]},C.next=function(){return ct[ct.indexOf(C)+1]},C.revert=function(ie,Ae){if(!Ae)return C.kill(!0);var ne=ie!==!1||!C.enabled,Ne=Di;ne!==C.isReverted&&(ne&&(ee=Math.max(Pe(),C.scroll.rec||0),Te=C.progress,Q=n&&n.progress()),ce&&[ce,ae,B,he].forEach(function(dt){return dt.style.display=ne?"none":"block"}),ne&&(Di=C,C.update(ne)),u&&(!b||!C.isActive)&&(ne?Zw(u,ot,Ke):sp(u,ot,Rn(u),R)),ne||C.update(ne),Di=Ne,C.isReverted=ne)},C.refresh=function(ie,Ae,ne,Ne){if(!((Di||!C.enabled)&&!Ae)){if(u&&ie&&Pn){vi(r,"scrollEnd",M_);return}!Zi&&q&&q(C),Di=C,me.tween&&!ne&&(me.tween.kill(),me.tween=0),Y&&Y.pause(),g&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var dt=we(),nt=ze(),Nt=v?v.duration():or(N,E),Qt=ke<=.01||!ke,Ft=0,At=Ne||0,yt=Us(ne)?ne.end:i.end,si=i.endTrigger||f,Et=Us(ne)?ne.start:i.start||(i.start===0||!f?0:u?"0 0":"0 100%"),bi=C.pinnedContainer=i.pinnedContainer&&Xi(i.pinnedContainer,C),nn=f&&Math.max(0,ct.indexOf(C))||0,Xt=nn,jt,oi,rn,Xs,ai,Yt,xn,Zo,El,Dr,A,O,$;for(j&&Us(ne)&&(O=Ve.getProperty(B,E.p),$=Ve.getProperty(he,E.p));Xt-- >0;)Yt=ct[Xt],Yt.end||Yt.refresh(0,1)||(Di=C),xn=Yt.pin,xn&&(xn===f||xn===u||xn===bi)&&!Yt.isReverted&&(Dr||(Dr=[]),Dr.unshift(Yt),Yt.revert(!0,!0)),Yt!==ct[Xt]&&(nn--,Xt--);for(Fi(Et)&&(Et=Et(C)),Et=$g(Et,"start",C),Ee=s_(Et,f,dt,E,Pe(),ce,B,C,nt,k,V,Nt,v,C._startClamp&&"_startClamp")||(u?-.001:0),Fi(yt)&&(yt=yt(C)),_n(yt)&&!yt.indexOf("+=")&&(~yt.indexOf(" ")?yt=(_n(Et)?Et.split(" ")[0]:"")+yt:(Ft=Su(yt.substr(2),dt),yt=_n(Et)?Et:(v?Ve.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Ee):Ee)+Ft,si=f)),yt=$g(yt,"end",C),K=Math.max(Ee,s_(yt||(si?"100% 0":Nt),si,dt,E,Pe()+Ft,ae,he,C,nt,k,V,Nt,v,C._endClamp&&"_endClamp"))||-.001,Ft=0,Xt=nn;Xt--;)Yt=ct[Xt]||{},xn=Yt.pin,xn&&Yt.start-Yt._pinPush<=Ee&&!v&&Yt.end>0&&(jt=Yt.end-(C._startClamp?Math.max(0,Yt.start):Yt.start),(xn===f&&Yt.start-Yt._pinPush<Ee||xn===bi)&&isNaN(Et)&&(Ft+=jt*(1-Yt.progress)),xn===u&&(At+=jt));if(Ee+=Ft,K+=Ft,C._startClamp&&(C._startClamp+=Ft),C._endClamp&&!Zi&&(C._endClamp=K||-.001,K=Math.min(K,or(N,E))),ke=K-Ee||(Ee-=.01)&&.001,Qt&&(Te=Ve.utils.clamp(0,1,Ve.utils.normalize(Ee,K,ee))),C._pinPush=At,ce&&Ft&&(jt={},jt[E.a]="+="+Ft,bi&&(jt[E.p]="-="+Pe()),Ve.set([ce,ae],jt)),u&&!(hp&&C.end>=or(N,E)))jt=Rn(u),Xs=E===ni,rn=Pe(),ut=parseFloat($e(E.a))+At,!Nt&&K>1&&(A=(I?wt.scrollingElement||vn:N).style,A={style:A,value:A["overflow"+E.a.toUpperCase()]},I&&Rn(Mt)["overflow"+E.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+E.a.toUpperCase()]="scroll")),sp(u,ot,jt),F=vu(u),oi=Ir(u,!0),Zo=V&&Rr(N,Xs?Li:ni)(),p?(R=[p+E.os2,ke+At+di],R.t=ot,Xt=p===ri?Eu(u,E)+ke+At:0,Xt&&(R.push(E.d,Xt+di),ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=Xt+di)),Yo(R),bi&&ct.forEach(function(X){X.pin===bi&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),V&&Pe(ee)):(Xt=Eu(u,E),Xt&&ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=Xt+di)),V&&(ai={top:oi.top+(Xs?rn-Ee:Zo)+di,left:oi.left+(Xs?Zo:rn-Ee)+di,boxSizing:"border-box",position:"fixed"},ai[zs]=ai["max"+qo]=Math.ceil(oi.width)+di,ai[ks]=ai["max"+xp]=Math.ceil(oi.height)+di,ai[Cn]=ai[Cn+vl]=ai[Cn+gl]=ai[Cn+xl]=ai[Cn+_l]="0",ai[ri]=jt[ri],ai[ri+vl]=jt[ri+vl],ai[ri+gl]=jt[ri+gl],ai[ri+xl]=jt[ri+xl],ai[ri+_l]=jt[ri+_l],et=$w(Ke,ai,b),Zi&&Pe(0)),n?(El=n._initted,tp(1),n.render(n.duration(),!0,!0),Ie=$e(E.a)-ut+ke+At,W=Math.abs(ke-Ie)>1,V&&W&&et.splice(et.length-2,2),n.render(0,!0,!0),El||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),tp(0)):Ie=ke,A&&(A.value?A.style["overflow"+E.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+E.a));else if(f&&Pe()&&!v)for(oi=f.parentNode;oi&&oi!==Mt;)oi._pinOffset&&(Ee-=oi._pinOffset,K-=oi._pinOffset),oi=oi.parentNode;Dr&&Dr.forEach(function(X){return X.revert(!1,!0)}),C.start=Ee,C.end=K,oe=Ue=Zi?ee:Pe(),!v&&!Zi&&!os&&(oe<ee&&Pe(ee),C.scroll.rec=0),C.revert(!1,!0),fe=Ni(),D&&(J=-1,D.restart(!0)),Di=0,n&&L&&(n._initted||Q)&&n.progress()!==Q&&n.progress(Q||0,!0).render(n.time(),!0,!0),(Qt||Te!==C.progress||v||g||n&&!n._initted)&&(n&&!L&&(n._initted||Te||n.vars.immediateRender!==!1)&&n.totalProgress(v&&Ee<-.001&&!Te?Ve.utils.normalize(Ee,K,0):Te,!0),C.progress=Qt||(oe-Ee)/ke===Te?0:Te),u&&p&&(ot._pinOffset=Math.round(C.progress*Ie)),Y&&Y.invalidate(),isNaN(O)||(O-=Ve.getProperty(B,E.p),$-=Ve.getProperty(he,E.p),xu(B,E,O),xu(ce,E,O-(Ne||0)),xu(he,E,$),xu(ae,E,$-(Ne||0))),Qt&&!Zi&&C.update(),h&&!Zi&&!Oe&&(Oe=!0,h(C),Oe=!1)}},C.getVelocity=function(){return(Pe()-Ue)/(Ni()-hl)*1e3||0},C.endAnimation=function(){cl(C.callbackAnimation),n&&(Y?Y.progress(1):n.paused()?L||cl(n,C.direction<0,1):cl(n,n.reversed()))},C.labelToScroll=function(ie){return n&&n.labels&&(Ee||C.refresh()||Ee)+n.labels[ie]/n.duration()*ke||0},C.getTrailing=function(ie){var Ae=ct.indexOf(C),ne=C.direction>0?ct.slice(0,Ae).reverse():ct.slice(Ae+1);return(_n(ie)?ne.filter(function(Ne){return Ne.vars.preventOverlaps===ie}):ne).filter(function(Ne){return C.direction>0?Ne.end<=Ee:Ne.start>=K})},C.update=function(ie,Ae,ne){if(!(v&&!ne&&!ie)){var Ne=Zi===!0?ee:C.scroll(),dt=ie?0:(Ne-Ee)/ke,nt=dt<0?0:dt>1?1:dt||0,Nt=C.progress,Qt,Ft,At,yt,si,Et,bi,nn;if(Ae&&(Ue=oe,oe=v?Pe():Ne,x&&(Me=_e,_e=n&&!L?n.totalProgress():nt)),m&&u&&!Di&&!fu&&Pn&&(!nt&&Ee<Ne+(Ne-Ue)/(Ni()-hl)*m?nt=1e-4:nt===1&&K>Ne+(Ne-Ue)/(Ni()-hl)*m&&(nt=.9999)),nt!==Nt&&C.enabled){if(Qt=C.isActive=!!nt&&nt<1,Ft=!!Nt&&Nt<1,Et=Qt!==Ft,si=Et||!!nt!=!!Nt,C.direction=nt>Nt?1:-1,C.progress=nt,si&&!Di&&(At=nt&&!Nt?0:nt===1?1:Nt===1?2:3,L&&(yt=!Et&&U[At+1]!=="none"&&U[At+1]||U[At],nn=n&&(yt==="complete"||yt==="reset"||yt in n))),P&&(Et||nn)&&(nn||d||!n)&&(Fi(P)?P(C):C.getTrailing(P).forEach(function(rn){return rn.endAnimation()})),L||(Y&&!Di&&!fu?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",nt,n._tTime/n._tDur):(Y.vars.totalProgress=nt,Y.invalidate().restart())):n&&n.totalProgress(nt,!!(Di&&(fe||ie)))),u){if(ie&&p&&(ot.style[p+E.os2]=Ye),!V)pe(fl(ut+Ie*nt));else if(si){if(bi=!ie&&nt>Nt&&K+1>Ne&&Ne+1>=or(N,E),b)if(!ie&&(Qt||bi)){var Xt=Ir(u,!0),jt=Ne-Ee;o_(u,Mt,Xt.top+(E===ni?jt:0)+di,Xt.left+(E===ni?0:jt)+di)}else o_(u,ot);Yo(Qt||bi?et:F),W&&nt<1&&Qt||pe(ut+(nt===1&&!bi?Ie:0))}}x&&!me.tween&&!Di&&!fu&&D.restart(!0),a&&(Et||S&&nt&&(nt<1||!ip))&&Sl(a.targets).forEach(function(rn){return rn.classList[Qt||S?"add":"remove"](a.className)}),o&&!L&&!ie&&o(C),si&&!Di?(L&&(nn&&(yt==="complete"?n.pause().totalProgress(1):yt==="reset"?n.restart(!0).pause():yt==="restart"?n.restart(!0):n[yt]()),o&&o(C)),(Et||!ip)&&(c&&Et&&ko(C,c),H[At]&&ko(C,H[At]),S&&(nt===1?C.kill(!1,1):H[At]=0),Et||(At=nt===1?1:3,H[At]&&ko(C,H[At]))),M&&!Qt&&Math.abs(C.getVelocity())>(dl(M)?M:2500)&&(cl(C.callbackAnimation),Y?Y.progress(1):cl(n,yt==="reverse"?1:!nt,1))):L&&o&&!Di&&o(C)}if(le){var oi=v?Ne/v.duration()*(v._caScrollDist||0):Ne;T(oi+(B._isFlipped?1:0)),le(oi)}xe&&xe(-Ne/v.duration()*(v._caScrollDist||0))}},C.enable=function(ie,Ae){C.enabled||(C.enabled=!0,vi(N,"resize",pl),I||vi(N,"scroll",Go),q&&vi(r,"refreshInit",q),ie!==!1&&(C.progress=Te=0,oe=Ue=J=Pe()),Ae!==!1&&C.refresh())},C.getTween=function(ie){return ie&&me?me.tween:Y},C.setPositions=function(ie,Ae,ne,Ne){if(v){var dt=v.scrollTrigger,nt=v.duration(),Nt=dt.end-dt.start;ie=dt.start+Nt*ie/nt,Ae=dt.start+Nt*Ae/nt}C.refresh(!1,!1,{start:Kg(ie,ne&&!!C._startClamp),end:Kg(Ae,ne&&!!C._endClamp)},Ne),C.update()},C.adjustPinSpacing=function(ie){if(R&&ie){var Ae=R.indexOf(E.d)+1;R[Ae]=parseFloat(R[Ae])+ie+di,R[1]=parseFloat(R[1])+ie+di,Yo(R)}},C.disable=function(ie,Ae){if(ie!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Ae||Y&&Y.pause(),ee=0,De&&(De.uncache=1),q&&_i(r,"refreshInit",q),D&&(D.pause(),me.tween&&me.tween.kill()&&(me.tween=0)),!I)){for(var ne=ct.length;ne--;)if(ct[ne].scroller===N&&ct[ne]!==C)return;_i(N,"resize",pl),I||_i(N,"scroll",Go)}},C.kill=function(ie,Ae){C.disable(ie,Ae),Y&&!Ae&&Y.kill(),l&&delete up[l];var ne=ct.indexOf(C);ne>=0&&ct.splice(ne,1),ne===qi&&bu>0&&qi--,ne=0,ct.forEach(function(Ne){return Ne.scroller===C.scroller&&(ne=1)}),ne||Zi||os||(C.scroll.rec=0),n&&(n.scrollTrigger=null,ie&&n.revert({kill:!1}),Ae||n.kill()),ce&&[ce,ae,B,he].forEach(function(Ne){return Ne.parentNode&&Ne.parentNode.removeChild(Ne)}),yl===C&&(yl=0),u&&(De&&(De.uncache=1),ne=0,ct.forEach(function(Ne){return Ne.pin===u&&ne++}),ne||(De.spacer=0)),i.onKill&&i.onKill(C)},ct.push(C),C.enable(!1,!1),de&&de(C),n&&n.add&&!ke){var se=C.update;C.update=function(){C.update=se,lt.cache++,Ee||K||C.refresh()},Ve.delayedCall(.01,C.update),ke=.01,Ee=K=0}else C.refresh();u&&qw()},r.register=function(i){return Ho||(Ve=i||g_(),m_()&&window.document&&r.enable(),Ho=ul),Ho},r.defaults=function(i){if(i)for(var n in i)gu[n]=i[n];return gu},r.disable=function(i,n){ul=0,ct.forEach(function(o){return o[n?"kill":"disable"](i)}),_i(ht,"wheel",Go),_i(wt,"scroll",Go),clearInterval(uu),_i(wt,"touchcancel",sr),_i(Mt,"touchstart",sr),pu(_i,wt,"pointerdown,touchstart,mousedown",Qg),pu(_i,wt,"pointerup,touchend,mouseup",jg),Au.kill(),du(_i);for(var s=0;s<lt.length;s+=3)mu(_i,lt[s],lt[s+1]),mu(_i,lt[s],lt[s+2])},r.enable=function(){if(ht=window,wt=document,vn=wt.documentElement,Mt=wt.body,Ve){if(Sl=Ve.utils.toArray,ml=Ve.utils.clamp,cp=Ve.core.context||sr,tp=Ve.core.suppressOverwrites||sr,mp=ht.history.scrollRestoration||"auto",fp=ht.pageYOffset||0,Ve.core.globals("ScrollTrigger",r),Mt){ul=1,Xo=document.createElement("div"),Xo.style.height="100vh",Xo.style.position="absolute",A_(),kw(),Jt.register(Ve),r.isTouch=Jt.isTouch,ss=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),lp=Jt.isTouch===1,vi(ht,"wheel",Go),pp=[ht,wt,vn,Mt],Ve.matchMedia?(r.matchMedia=function(h){var d=Ve.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Ve.addEventListener("matchMediaInit",function(){w_(),Sp()}),Ve.addEventListener("matchMediaRevert",function(){return b_()}),Ve.addEventListener("matchMedia",function(){Bs(0,1),Ws("matchMedia")}),Ve.matchMedia().add("(orientation: portrait)",function(){return rp(),rp})):console.warn("Requires GSAP 3.11.0 or later"),rp(),vi(wt,"scroll",Go);var i=Mt.hasAttribute("style"),n=Mt.style,s=n.borderTopStyle,o=Ve.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Ir(Mt),ni.m=Math.round(a.top+ni.sc())||0,Li.m=Math.round(a.left+Li.sc())||0,s?n.borderTopStyle=s:n.removeProperty("border-top-style"),i||(Mt.setAttribute("style",""),Mt.removeAttribute("style")),uu=setInterval(i_,250),Ve.delayedCall(.5,function(){return fu=0}),vi(wt,"touchcancel",sr),vi(Mt,"touchstart",sr),pu(vi,wt,"pointerdown,touchstart,mousedown",Qg),pu(vi,wt,"pointerup,touchend,mouseup",jg),ap=Ve.utils.checkPrefix("transform"),wu.push(ap),Ho=Ni(),Au=Ve.delayedCall(.2,Bs).pause(),Wo=[wt,"visibilitychange",function(){var h=ht.innerWidth,d=ht.innerHeight;wt.hidden?(Zg=h,Jg=d):(Zg!==h||Jg!==d)&&pl()},wt,"DOMContentLoaded",Bs,ht,"load",Bs,ht,"resize",pl],du(vi),ct.forEach(function(h){return h.enable(0,1)}),l=0;l<lt.length;l+=3)mu(_i,lt[l],lt[l+1]),mu(_i,lt[l],lt[l+2])}else if(wt){var c=function h(){r.enable(),wt.removeEventListener("DOMContentLoaded",h)};wt.addEventListener("DOMContentLoaded",c)}}},r.config=function(i){"limitCallbacks"in i&&(ip=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(uu)||(uu=n)&&setInterval(i_,n),"ignoreMobileResize"in i&&(lp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(du(_i)||du(vi,i.autoRefreshEvents||"none"),f_=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,n){var s=Xi(i),o=lt.indexOf(s),a=Gs(s);~o&&lt.splice(o,a?6:2),n&&(a?Hn.unshift(ht,n,Mt,n,vn,n):Hn.unshift(s,n))},r.clearMatchMedia=function(i){ct.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},r.isInViewport=function(i,n,s){var o=(_n(i)?Xi(i):i).getBoundingClientRect(),a=o[s?zs:ks]*n||0;return s?o.right-a>0&&o.left+a<ht.innerWidth:o.bottom-a>0&&o.top+a<ht.innerHeight},r.positionInViewport=function(i,n,s){_n(i)&&(i=Xi(i));var o=i.getBoundingClientRect(),a=o[s?zs:ks],l=n==null?a/2:n in Cu?Cu[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return s?(o.left+l)/ht.innerWidth:(o.top+l)/ht.innerHeight},r.killAll=function(i){if(ct.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var n=Hs.killAll||[];Hs={},n.forEach(function(s){return s()})}},r})();Qe.version="3.15.1";Qe.saveStyles=function(r){return r?Sl(r).forEach(function(e){if(e&&e.style){var t=gn.indexOf(e);t>=0&&gn.splice(t,5),gn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ve.core.getCache(e),cp())}}):gn};Qe.revert=function(r,e){return Sp(!r,e)};Qe.create=function(r,e){return new Qe(r,e)};Qe.refresh=function(r){return r?pl(!0):(Ho||Qe.register())&&Bs(!0)};Qe.update=function(r){return++lt.cache&&Lr(r===!0?2:0)};Qe.clearScrollMemory=T_;Qe.maxScroll=function(r,e){return or(r,e?Li:ni)};Qe.getScrollFunc=function(r,e){return Rr(Xi(r),e?Li:ni)};Qe.getById=function(r){return up[r]};Qe.getAll=function(){return ct.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Qe.isScrolling=function(){return!!Pn};Qe.snapDirectional=yp;Qe.addEventListener=function(r,e){var t=Hs[r]||(Hs[r]=[]);~t.indexOf(e)||t.push(e)};Qe.removeEventListener=function(r,e){var t=Hs[r],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};Qe.batch=function(r,e){var t=[],i={},n=e.interval||.016,s=e.batchMax||1e9,o=function(c,h){var d=[],f=[],u=Ve.delayedCall(n,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),s<=d.length&&u.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&Fi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Fi(s)&&(s=s(),vi(Qe,"refresh",function(){return s=e.batchMax()})),Sl(r).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,t.push(Qe.create(c))}),t};var l_=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},op=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===vn&&r(Mt,t)},yu={auto:1,scroll:1},Qw=function(e){var t=e.event,i=e.target,n=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ve.core.getCache(s),a=Ni(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Mt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(yu[(l=Rn(s)).overflowY]||yu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!Gs(s)&&(yu[(l=Rn(s)).overflowY]||yu[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},C_=function(e,t,i,n){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&Qw,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&vi(wt,Jt.eventTypes[0],h_,!1,!0)},onDisable:function(){return _i(wt,Jt.eventTypes[0],h_,!0)}})},jw=/(input|label|select|textarea)/i,c_,h_=function(e){var t=jw.test(e.target.tagName);(t||c_)&&(e._gsapAllow=!0,c_=t)},eT=function(e){Us(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Xi(e.target)||vn,h=Ve.core.globals().ScrollSmoother,d=h&&h.get(),f=ss&&(e.content&&Xi(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),u=Rr(c,ni),p=Rr(c,Li),g=1,m=(Jt.isTouch&&ht.visualViewport?ht.visualViewport.scale*ht.visualViewport.width:ht.outerWidth)/ht.innerWidth,_=0,y=Fi(n)?function(){return n(a)}:function(){return n||2.8},S,x,b=C_(c,e.type,!0,s),w=function(){return x=!1},v=sr,M=sr,P=function(){l=or(c,ni),M=ml(ss?1:0,l),i&&(v=ml(0,or(c,Li))),S=Vs},E=function(){f._gsap.y=fl(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},L=function(){if(x){requestAnimationFrame(w);var j=fl(a.deltaY/2),k=M(u.v-j);if(f&&k!==u.v+u.offset){u.offset=k-u.v;var C=fl((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",u.cacheID=lt.cache,Lr()}return!0}u.offset&&E(),x=!0},N,G,I,V,H=function(){P(),N.isActive()&&N.vars.scrollY>l&&(u()>l?N.progress(1)&&u(l):N.resetTo("scrollY",l))};return f&&Ve.set(f,{y:"+=0"}),e.ignoreCheck=function(U){return ss&&U.type==="touchmove"&&L(U)||g>1.05&&U.type!=="touchstart"||a.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){x=!1;var U=g;g=fl((ht.visualViewport&&ht.visualViewport.scale||1)/m),N.pause(),U!==g&&op(c,g>1.01?!0:i?!1:"x"),G=p(),I=u(),P(),S=Vs},e.onRelease=e.onGestureStart=function(U,j){if(u.offset&&E(),!j)V.restart(!0);else{lt.cache++;var k=y(),C,q;i&&(C=p(),q=C+k*.05*-U.velocityX/.227,k*=l_(p,C,q,or(c,Li)),N.vars.scrollX=v(q)),C=u(),q=C+k*.05*-U.velocityY/.227,k*=l_(u,C,q,or(c,ni)),N.vars.scrollY=M(q),N.invalidate().duration(k).play(.01),(ss&&N.vars.scrollY>=l||C>=l-1)&&Ve.to({},{onUpdate:H,duration:k})}o&&o(U)},e.onWheel=function(){N._ts&&N.pause(),Ni()-_>1e3&&(S=0,_=Ni())},e.onChange=function(U,j,k,C,q){if(Vs!==S&&P(),j&&i&&p(v(C[2]===j?G+(U.startX-U.x):p()+j-C[1])),k){u.offset&&E();var we=q[2]===k,ze=we?I+U.startY-U.y:u()+k-q[1],J=M(ze);we&&ze!==J&&(I+=J-ze),u(J)}(k||j)&&Lr()},e.onEnable=function(){op(c,i?!1:"x"),Qe.addEventListener("refresh",H),vi(ht,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){op(c,!0),_i(ht,"resize",H),Qe.removeEventListener("refresh",H),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new Jt(e),a.iOS=ss,ss&&!u()&&u(1),ss&&Ve.ticker.add(sr),V=a._dc,N=Ve.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:E_(u,u(),function(){return N.pause()})},onUpdate:Lr,onComplete:V.vars.onComplete}),a};Qe.sort=function(r){if(Fi(r))return ct.sort(r);var e=ht.pageYOffset||0;return Qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ht.innerHeight}),ct.sort(r||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Qe.observe=function(r){return new Jt(r)};Qe.normalizeScroll=function(r){if(typeof r>"u")return Yi;if(r===!0&&Yi)return Yi.enable();if(r===!1){Yi&&Yi.kill(),Yi=r;return}var e=r instanceof Jt?r:eT(r);return Yi&&Yi.target===e.target&&Yi.kill(),Gs(e.target)&&(Yi=e),e};Qe.core={_getVelocityProp:hu,_inputObserver:C_,_scrollers:lt,_proxies:Hn,bridge:{ss:function(){Pn||Ws("scrollStart"),Pn=Ni()},ref:function(){return Di}}};g_()&&Ve.registerPlugin(Qe);var R_="1.3.30";function L_(r,e,t){return Math.max(r,Math.min(e,t))}function tT(r,e,t){return(1-t)*r+t*e}function iT(r,e,t,i){return tT(r,e,1-Math.exp(-t*i))}function nT(r,e){return(r%e+e)%e}var rT=.05,sT=class{constructor(){Be(this,"isRunning",!1);Be(this,"value",0);Be(this,"from",0);Be(this,"to",0);Be(this,"currentTime",0);Be(this,"lerp");Be(this,"duration");Be(this,"easing");Be(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=L_(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=iT(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<rT&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:i,easing:n,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function oT(r,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,i)},e)}}var aT=class{constructor(r,e,{autoResize:t=!0,debounce:i=250}={}){Be(this,"wrapper");Be(this,"content");Be(this,"width",0);Be(this,"height",0);Be(this,"scrollHeight",0);Be(this,"scrollWidth",0);Be(this,"debouncedResize");Be(this,"wrapperResizeObserver");Be(this,"contentResizeObserver");Be(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Be(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Be(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=oT(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},D_=class{constructor(){Be(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},lT=100/6,as={passive:!1};function P_(r,e){return r===1?lT:r===2?e:1}var cT=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Be(this,"element");Be(this,"options");Be(this,"touchStart",{x:0,y:0});Be(this,"lastDelta",{x:0,y:0});Be(this,"window",{width:0,height:0});Be(this,"emitter",new D_);Be(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Be(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:r})});Be(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Be(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:i}=r,n=P_(i,this.window.width),s=P_(i,this.window.height);e*=n,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});Be(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,as),this.element.addEventListener("touchstart",this.onTouchStart,as),this.element.addEventListener("touchmove",this.onTouchMove,as),this.element.addEventListener("touchend",this.onTouchEnd,as)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,as),this.element.removeEventListener("touchstart",this.onTouchStart,as),this.element.removeEventListener("touchmove",this.onTouchMove,as),this.element.removeEventListener("touchend",this.onTouchEnd,as)}},I_=r=>Math.min(1,1.001-2**(-10*r)),bl=new WeakMap,N_=class F_{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:_,virtualScroll:y,overscroll:S=!0,autoRaf:x=!1,anchors:b=!1,autoToggle:w=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:P=M,stopInertiaOnNavigate:E=!1,respectReducedMotion:L=!0}={}){Be(this,"_isScrolling",!1);Be(this,"_isStopped",!1);Be(this,"_isLocked",!1);Be(this,"_isManuallyLocked",!1);Be(this,"_preventNextNativeScrollEvent",!1);Be(this,"_resetVelocityTimeout",null);Be(this,"_rafId",null);Be(this,"_isDraggingSelection",!1);Be(this,"nestedInstances",new Set);Be(this,"_nestedSweepFrame",0);Be(this,"_adopter",null);Be(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Be(this,"isTouching");Be(this,"isIos");Be(this,"time",0);Be(this,"userData",{});Be(this,"lastVelocity",0);Be(this,"velocity",0);Be(this,"direction",0);Be(this,"options");Be(this,"targetScroll");Be(this,"animatedScroll");Be(this,"animate",new sT);Be(this,"emitter",new D_);Be(this,"dimensions");Be(this,"virtualScroll");Be(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Be(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Be(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Be(this,"onClick",e=>{let t=e.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(n){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(n.hash);this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Be(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Be(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:i,event:n}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:i,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let s=n.type.includes("touch"),o=n.type.includes("wheel");if(s&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";let a=t===0&&i===0;if(this.options.syncTouch&&s&&n.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=n.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=x=>typeof f=="function"&&f?.(x)||x.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||s&&x.hasAttribute?.("data-lenis-prevent-touch")||o&&x.hasAttribute?.("data-lenis-prevent-wheel"),p=d.find(x=>x instanceof HTMLElement&&(u(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:t,deltaY:i})));if(p){c&&(o&&this.options.smoothWheel||s&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(x=>x instanceof HTMLElement&&u(x))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(l)return;let g=this.options.syncTouch&&s||this.options.smoothWheel&&o,m=!g&&n.type==="touchmove"&&!n.cancelable;if(this.isStopped||this.isLocked&&!m){n.cancelable&&n.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),n.lenisStopPropagation=!0;return}let _=i;this.options.gestureOrientation==="both"?_=Math.abs(i)>Math.abs(t)?i:t:this.options.gestureOrientation==="horizontal"&&(_=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:i)>0||this.animatedScroll===this.limit&&(this._adopter?_:i)<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();let y=s&&this.options.syncTouch,S=s&&n.type==="touchend";S&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...y?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Be(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Be(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=R_,window.lenis||(window.lenis={}),window.lenis.version=R_,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=I_:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:p,wheelMultiplier:g,autoResize:m,prevent:_,virtualScroll:y,overscroll:S,autoRaf:x,anchors:b,autoToggle:w,allowNestedScroll:v,naiveDimensions:P,stopInertiaOnNavigate:E,respectReducedMotion:L},this.dimensions=new aT(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new cT(i,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),bl.set(this.rootElement,this)}static get(e){return bl.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),bl.get(this.rootElement)===this&&bl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let s=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=e,p=t;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let g=null;if(typeof u=="string"?(g=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),g||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(g=u),g){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=g.getBoundingClientRect(),_=getComputedStyle(g),y=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(x)?0:x)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let g=u-this.animatedScroll;g>this.limit/2?u-=this.limit:g<-this.limit/2&&(u+=this.limit)}}else u=L_(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=I_:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),s&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(bl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new F_({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,h,d,f,u,p,g;if(n-(s.time??0)>2e3){s.time=Date.now();let v=window.getComputedStyle(e);if(s.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),h=["auto"].includes(v.overscrollBehaviorX),d=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,u=e.scrollHeight,p=e.clientWidth,g=e.clientHeight,l=f>p,c=u>g,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=u,s.clientWidth=p,s.clientHeight=g,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,u=s.scrollHeight,p=s.clientWidth,g=s.clientHeight,h=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",_,y,S,x,b,w;if(m==="horizontal")_=Math.round(e.scrollLeft),y=f-p,S=t,x=o,b=l,w=h;else if(m==="vertical")_=Math.round(e.scrollTop),y=u-g,S=i,x=a,b=c,w=d;else return!1;return!w&&(_>=y||_<=0)?!0:(S>0?_<y:_>0)&&x&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?nT(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};Fs.registerPlugin(Qe);Qe.config({ignoreMobileResize:!0});var wl={projects:[{id:"hyperhelz",poster:"assets/images/sample-hyperhelz-v2.webp",video:"assets/videos/sample-hyperhelz-scroll.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/hyper-helz-site/",glowRgb:"34, 232, 138",tint:[.14,.92,.56]},{id:"aria",poster:"assets/images/sample-tasisat-aria.webp",video:"assets/videos/sample-tasisat-aria.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/tasisat-aria-demo/",glowRgb:"56, 214, 255",tint:[.22,.86,1]},{id:"ramin",poster:"assets/images/sample-ramin-cover.webp",video:"assets/videos/sample-ramin.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/ramin-berger/",glowRgb:"255, 172, 54",tint:[1,.68,.22]},{id:"coffeenozhe",poster:"assets/images/sample-nozhe.webp",video:"assets/videos/sample-nozhe.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/coffee-nozhe/",glowRgb:"251, 146, 60",tint:[.98,.57,.24]},{id:"noir",poster:"assets/images/sample-noir.webp",video:"assets/videos/sample-noir.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/noir/",glowRgb:"212, 175, 55",tint:[.83,.69,.22]},{id:"gym",poster:"assets/images/sample-gym.webp",video:"assets/videos/sample-gym.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/gym-site-demo/",glowRgb:"52, 211, 153",tint:[.2,.83,.6]},{id:"satpa",poster:"assets/images/sample-satpa.webp",video:"",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/satpa-hero/",glowRgb:"251, 191, 36",tint:[.98,.75,.14]},{id:"parsgold",poster:"assets/images/sample-pars-gold.webp",video:"assets/videos/sample-pars-gold.mp4",preload:"none",live:"",glowRgb:"245, 158, 11",tint:[.96,.62,.04]}],webapps:[{id:"loyalty",poster:"assets/images/sample-loyalty.webp",video:"assets/videos/sample-loyalty.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/loyalty-club/",glowRgb:"176, 98, 255",tint:[.69,.38,1]},{id:"hala",poster:"assets/images/sample-hala.webp",video:"assets/videos/sample-hala.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/hala-football-analytics/",glowRgb:"129, 140, 248",tint:[.51,.55,.97]},{id:"nozheapp",poster:"assets/images/sample-nozhe-app.webp",video:"",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/nozhe-app/",glowRgb:"45, 212, 191",tint:[.18,.83,.75]},{id:"ramiclub",poster:"assets/images/sample-rami-club.webp",video:"",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/rami-burger-club-demo/",glowRgb:"251, 146, 60",tint:[.98,.57,.24]},{id:"rakht",poster:"assets/images/sample-rakht.jpg",video:"",preload:"none",live:"https://hamedhoseyni110-create.github.io/interactive-brochure-samples/rakht-v2/",glowRgb:"232, 163, 61",tint:[.91,.64,.24]}],motion:[{id:"qatre",poster:"assets/images/sample-qatre.webp",video:"assets/videos/sample-qatre-full.mp4",preload:"none",live:"",glowRgb:"34, 211, 238",tint:[.13,.83,.93]},{id:"banger",poster:"assets/images/sample-banger.webp",video:"assets/videos/sample-banger-full.mp4",preload:"none",live:"",glowRgb:"244, 114, 182",tint:[.96,.45,.71]},{id:"nozhe",poster:"assets/images/sample-nozhe.webp",video:"assets/videos/sample-nozhe-full.mp4",preload:"none",live:"https://hamedhoseyni110-create.github.io/coffee-nozhe/",glowRgb:"251, 146, 60",tint:[.98,.57,.24]},{id:"parfum",poster:"assets/images/sample-parfum.webp",video:"assets/videos/sample-parfum-full.mp4",preload:"none",live:"",glowRgb:"212, 175, 55",tint:[.83,.69,.22]},{id:"prism",poster:"assets/images/sample-prism.webp",video:"assets/videos/sample-prism-full.mp4",preload:"none",live:"",glowRgb:"56, 189, 248",tint:[.22,.74,.97]},{id:"gta",poster:"assets/images/sample-gta.webp",video:"assets/videos/sample-gta-full.mp4",preload:"none",live:"",glowRgb:"232, 121, 249",tint:[.91,.47,.98]},{id:"wpadmin",poster:"assets/images/sample-wp-admin.jpg",video:"assets/videos/sample-wp-admin.mp4",preload:"none",live:"",glowRgb:"96, 165, 250",tint:[.38,.65,.98]}]};function hT(r,e){let t=wl[r]||wl.projects,i=t[e]||t[0],n=typeof window.H2GetLang=="function"?window.H2GetLang():"fa",o=(window.H2I18N?.[n]||window.H2I18N?.fa||{})?.items?.[r]?.[i.id]||{};return{id:i.id,title:o.title||i.id,short:o.short||o.title||i.id,tag:o.tag||"",desc:o.desc||"",poster:i.poster,video:i.video,preload:i.preload,live:i.live,glowRgb:i.glowRgb||"117, 217, 199",tint:i.tint||[.46,.85,.78]}}var Tl=window.matchMedia("(prefers-reduced-motion: reduce)").matches,In=null;Tl||(In=new N_({duration:1.15,easing:r=>Math.min(1,1.001-Math.pow(2,-10*r)),smoothWheel:!0,touchMultiplier:1.2}),window.H2Lenis=In,In.on("scroll",Qe.update),Fs.ticker.add(r=>{In.raf(r*1e3)}),Fs.ticker.lagSmoothing(0));document.querySelectorAll('a[href^="#"]').forEach(r=>{r.addEventListener("click",e=>{let t=r.getAttribute("href");if(t&&t.length>1){if(t==="#projects"&&Al(),t==="#top"){e.preventDefault(),In?In.scrollTo(0):window.scrollTo({top:0,behavior:Tl?"auto":"smooth"});return}let i=document.querySelector(t);i&&(e.preventDefault(),In?In.scrollTo(i,{offset:t==="#projects"?0:-88}):i.scrollIntoView({behavior:Tl?"auto":"smooth"}))}})});var Iu="projects",Pu=null,k_=!1;function Al(){k_=!0,document.querySelectorAll(".orbit-card-media img[data-src]").forEach(r=>{r.src=r.dataset.src,r.removeAttribute("data-src")})}var st={targetProgress:0,currentProgress:0,activeIndex:0,activeTint:new it(.14,.92,.56),targetTint:new it(.14,.92,.56),orbitPresence:0,cards:[],pills:[],items:[]};function O_(r){Al();let e=document.getElementById("orbit-runway");if(!e)return;let t=st.items.length,i=Math.max(1,e.offsetHeight-window.innerHeight),n=t>1?r/(t-1):0,s=e.getBoundingClientRect().top+window.scrollY+i*n;In?In.scrollTo(s,{duration:1}):window.scrollTo({top:s,behavior:Tl?"auto":"smooth"})}function wp(r){let e=document.getElementById("curved-cards-track"),t=document.getElementById("orbit-nav-pills"),i=document.getElementById("orbit-runway");if(!e)return;Pu&&(Pu.kill(),Pu=null);let n=wl[r]||wl.projects,s=typeof window.H2GetLang=="function"?window.H2GetLang():"fa",o=window.H2I18N?.[s]||window.H2I18N?.fa||{},a=o["orbit.play"]||"\u067E\u062E\u0634 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634",l=o["orbit.live"]||"\u0645\u0634\u0627\u0647\u062F\u0647 \u0633\u0627\u06CC\u062A \u0632\u0646\u062F\u0647 \u2197";if(e.textContent="",t&&(t.textContent=""),st.cards=[],st.pills=[],st.items=[],st.targetProgress=0,st.currentProgress=0,st.activeIndex=0,n.forEach((c,h)=>{let d=hT(r,h);st.items.push(d);let f=document.createElement("article");f.className="orbit-glass-card",f.style.setProperty("--card-glow-rgb",d.glowRgb),f.dataset.orbitIndex=String(h);let u=document.createElement("div");u.className="orbit-card-shell";let p=document.createElement("div");p.className="orbit-card-media";let g=document.createElement("img");g.alt=d.title,g.loading="lazy",g.decoding="async",g.fetchPriority="low",k_?g.src=d.poster:g.dataset.src=d.poster,p.appendChild(g);let m=document.createElement("div");m.className="orbit-card-body";let _=document.createElement("span");_.className="orbit-card-num",_.dir="ltr",_.textContent=`${String(h+1).padStart(2,"0")} / ${String(n.length).padStart(2,"0")}`;let y=document.createElement("h3");y.className="orbit-card-title",y.textContent=d.title;let S=document.createElement("p");S.className="orbit-card-desc",S.textContent=d.desc,m.append(_,y,S);let x=document.createElement("div");if(x.className="orbit-card-actions",d.video){let b=document.createElement("button");b.type="button",b.className="btn btn-prism btn-sm",b.textContent=a,b.addEventListener("click",()=>{typeof window.H2OpenLightbox=="function"&&window.H2OpenLightbox(d)}),x.appendChild(b)}if(d.live){let b=document.createElement("a");b.href=d.live,b.className=d.video?"btn btn-glass btn-sm":"btn btn-prism btn-sm",b.target="_blank",b.rel="noopener noreferrer",b.textContent=r==="webapps"&&o["orbit.openApp"]||l,x.appendChild(b)}if(u.append(p,m,x),f.appendChild(u),f.addEventListener("click",b=>{if(b.target.closest("button, a"))return;parseFloat(f.style.getPropertyValue("--focus")||"0")<.78&&O_(h)}),e.appendChild(f),st.cards.push(f),t){let b=document.createElement("button");b.type="button",b.className=`orbit-nav-pill${h===0?" is-active":""}`,b.style.setProperty("--pill-rgb",d.glowRgb),b.textContent=d.short,b.addEventListener("click",()=>O_(h)),t.appendChild(b),st.pills.push(b)}}),st.items[0]){let c=st.items[0].tint;st.targetTint.setRGB(c[0],c[1],c[2]),st.activeTint.copy(st.targetTint)}i&&(i.style.minBlockSize=`${Math.max(240,n.length*46)}svh`,Pu=Qe.create({trigger:i,start:"top top",end:"bottom bottom",scrub:!0,onUpdate(c){st.targetProgress=c.progress*Math.max(0,n.length-1)}})),Lu(0,0,1),Qe.refresh()}function Lu(r,e,t){let i=st.cards,n=i.length;if(!n)return;let s=window.innerWidth<=768,o=t>=1?1:1-Math.exp(-t*(s?12:7.5));st.currentProgress=un.lerp(st.currentProgress,st.targetProgress,o);let a=document.documentElement.dir==="rtl",l=s?Math.max(window.innerWidth*.98,360):Math.min(window.innerWidth*.36,480),c=s?150:360,h=152,d=0,f=-1;for(let u=0;u<n;u++){let p=u-st.currentProgress,g,m,_,y,S,x,b,w,v;if(s){let P=Math.abs(p),E=a?-1:1;if(g=Math.max(0,1-P*1.9),m=p*E*l,_=P*14,y=-P*c,S=Math.max(-18,Math.min(18,-p*E*20)),x=0,b=0,w=.88+g*.12,P<=.24)v=1;else if(P<.7){let L=(P-.24)/.46;v=Math.pow(1-L,1.6)}else v=0}else{let P=p*.94,E=Math.sin(P),L=Math.cos(P);g=Math.exp(-p*p*1.35),m=E*l+r*26*g,_=-p*h-12*g+e*14*g,y=(L-1)*c-Math.abs(p)*115+g*42,S=-E*50+r*11*g,x=p*10-e*7*g,b=-E*7.5,w=.5+Math.pow(g,1.25)*.54,v=Math.abs(p)>2.35?0:Math.min(1,.22+Math.pow(g,1.15)*.78)}let M=i[u];M.style.transform=`translate(-50%, -50%) translate3d(${m.toFixed(1)}px, ${_.toFixed(1)}px, ${y.toFixed(1)}px) rotateY(${S.toFixed(1)}deg) rotateX(${x.toFixed(1)}deg) rotateZ(${b.toFixed(1)}deg) scale(${w.toFixed(3)})`,M.style.opacity=v.toFixed(3),M.style.visibility=v<.01?"hidden":"visible",M.style.pointerEvents=v<.08?"none":"auto",M.style.zIndex=String(Math.round(g*100)),M.style.setProperty("--focus",g.toFixed(3)),M.style.setProperty("--mx",`${(50+r*26).toFixed(1)}%`),M.style.setProperty("--my",`${(38-e*24).toFixed(1)}%`),g>f&&(f=g,d=u)}if(d!==st.activeIndex){st.activeIndex=d;let u=st.items[d];u&&st.targetTint.setRGB(u.tint[0],u.tint[1],u.tint[2]);let p=st.pills[d],g=document.getElementById("orbit-nav-pills");if(p&&g&&g.scrollWidth>g.clientWidth){let m=g.getBoundingClientRect(),_=p.getBoundingClientRect(),y=_.left+_.width/2-(m.left+m.width/2);g.scrollBy({left:y,behavior:"smooth"})}}st.activeTint.lerp(st.targetTint,Math.min(1,t*5.5));for(let u=0;u<n;u++)i[u].classList.toggle("is-focused",u===d),st.pills[u]&&st.pills[u].classList.toggle("is-active",u===d)}Qe.create({trigger:"#projects",start:"top 85%",end:"bottom 20%",scrub:!0,onUpdate(r){let e=r.progress;e<.1?st.orbitPresence=e/.1:e>.86?st.orbitPresence=Math.max(0,1-(e-.86)/.14):st.orbitPresence=1},onLeave(){st.orbitPresence=0},onLeaveBack(){st.orbitPresence=0}});function V_(r){Al();let e=document.getElementById("orbit-runway"),t=!!(e&&e.getBoundingClientRect().top<-2);if(Iu=Object.prototype.hasOwnProperty.call(wl,r)?r:"projects",document.querySelectorAll("[data-orbit-tab]").forEach(i=>{i.setAttribute("aria-selected",i.dataset.orbitTab===Iu?"true":"false")}),wp(Iu),t&&e){let i=Math.max(0,e.getBoundingClientRect().top+window.scrollY);In?In.scrollTo(i,{immediate:!0}):window.scrollTo({top:i,behavior:"auto"}),st.targetProgress=0,st.currentProgress=0,Lu(0,0,1),Qe.refresh()}}document.querySelectorAll("[data-orbit-tab]").forEach(r=>{r.addEventListener("click",()=>V_(r.dataset.orbitTab))});window.addEventListener("h2:switch-tab",r=>{r.detail?.tab&&V_(r.detail.tab)});window.addEventListener("h2:lang",()=>{let r=st.targetProgress;wp(Iu),st.targetProgress=r,st.currentProgress=r,Lu(0,0,1)});wp("projects");var U_=document.getElementById("projects");if(U_&&"IntersectionObserver"in window){let r=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(Al(),r.disconnect())},{rootMargin:"0px 0px",threshold:.01});r.observe(U_)}else Al();var B_=`
  vec3 studioPrismEnv(vec3 dir, float t) {
    vec3 d = normalize(dir);
    float stripCyan = pow(max(0.0, dot(d, normalize(vec3(-0.75, 0.55, 0.35)))), 5.0);
    float stripCyan2 = pow(max(0.0, dot(d, normalize(vec3(0.45, -0.70, 0.55)))), 6.0);
    float stripViolet = pow(max(0.0, dot(d, normalize(vec3(0.75, 0.40, -0.45)))), 4.0);
    float stripMag = pow(max(0.0, dot(d, normalize(vec3(-0.35, -0.78, -0.40)))), 5.0);
    float keyWhite = pow(max(0.0, dot(d, normalize(vec3(0.28, 0.82, 0.50)))), 14.0);

    float wave = 0.5 + 0.5 * sin(d.x * 3.5 + d.y * 2.5 - t * 0.7);
    vec3 col = vec3(0.05, 0.96, 1.00) * (stripCyan * 1.75 + stripCyan2 * 1.25);
    col += vec3(0.46, 0.24, 1.00) * stripViolet * (0.95 + 0.35 * wave);
    col += vec3(0.98, 0.28, 0.88) * stripMag * (1.05 + 0.3 * (1.0 - wave));
    col += vec3(0.92, 0.96, 1.00) * keyWhite * 1.45;
    return col;
  }
`;function uT(r,e,t,i){let n=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vH2LocalPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vH2LocalPos = position;`)},s=new xr({matcap:e,side:li,transparent:!0,depthWrite:!1,blending:ci});s.customProgramCacheKey=()=>"h2-refract-back",s.onBeforeCompile=a=>{a.uniforms.uMatcapPrism={value:e},a.uniforms.uMatcapViolet={value:t},a.uniforms.uTime=i.uTime,a.uniforms.uScroll=i.uScroll,a.uniforms.uHeroFade=i.uHeroFade,a.uniforms.uLightMode=i.uLightMode,a.uniforms.uPointer=i.uPointer,n(a),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uScroll;
        uniform float uHeroFade;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vH2LocalPos;
        ${B_}`).replace("#include <dithering_fragment>",`
        vec3 bV = normalize(vViewPosition);
        vec3 bN = normalize(normal);
        vec3 bI = -bV;

        // 3-channel Optical Chromatic Dispersion
        vec3 rR = refract(bI, -bN, 1.0 / 1.46);
        vec3 rG = refract(bI, -bN, 1.0 / 1.52);
        vec3 rB = refract(bI, -bN, 1.0 / 1.59);
        if (dot(rG, rG) < 0.001) rG = reflect(bI, -bN);
        if (dot(rR, rR) < 0.001) rR = rG;
        if (dot(rB, rB) < 0.001) rB = rG;

        vec3 envRefract = vec3(
          studioPrismEnv(rR, uTime).r,
          studioPrismEnv(rG, uTime).g,
          studioPrismEnv(rB, uTime).b
        );

        vec3 bX = normalize(vec3(bV.z, 0.0, -bV.x));
        vec3 bY = cross(bV, bX);
        vec2 bUv = vec2(dot(bX, bN), dot(bY, bN)) * 0.49 + 0.5;
        vec2 bShift = vec2(0.038 * sin(uTime * 0.6 + uPointer.x), 0.038 * cos(uTime * 0.5 + uPointer.y));
        vec3 bPrism = vec3(
          texture2D(uMatcapPrism, clamp(bUv + bShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(bUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(bUv - bShift, 0.02, 0.98)).b
        );
        vec3 bViolet = texture2D(uMatcapViolet, clamp(bUv - bShift * 0.6, 0.02, 0.98)).rgb;

        float bNdotV = clamp(abs(dot(bN, bV)), 0.0, 1.0);
        float bFacet = pow(1.0 - bNdotV, 1.35);

        float grad = clamp(0.5 + 0.48 * sin(vH2LocalPos.x * 1.35 - vH2LocalPos.y * 0.9 + bN.x * 1.1 - uTime * 0.5), 0.0, 1.0);
        vec3 causticTint = grad < 0.5
          ? mix(vec3(0.05, 0.96, 1.00), vec3(0.52, 0.28, 1.00), grad * 2.0)
          : mix(vec3(0.52, 0.28, 1.00), vec3(0.98, 0.28, 0.88), (grad - 0.5) * 2.0);

        vec3 backCol = envRefract * 0.68 + mix(bPrism, bViolet, 0.35) * 0.45 + causticTint * (0.28 + bFacet * 0.45);
        float backAlpha = clamp(0.18 + bFacet * 0.62, 0.16, 0.82) * mix(1.0, 0.42, uLightMode) * uHeroFade;
        gl_FragColor = vec4(backCol, backAlpha);
        #include <dithering_fragment>
        `)};let o=new xr({matcap:r,side:bn,transparent:!0,depthWrite:!1});return o.customProgramCacheKey=()=>"h2-refract-front",o.onBeforeCompile=a=>{a.uniforms.uMatcapCrystal={value:r},a.uniforms.uMatcapPrism={value:e},a.uniforms.uMatcapViolet={value:t},a.uniforms.uTime=i.uTime,a.uniforms.uScroll=i.uScroll,a.uniforms.uHeroFade=i.uHeroFade,a.uniforms.uLightMode=i.uLightMode,a.uniforms.uPointer=i.uPointer,n(a),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatcapCrystal;
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uScroll;
        uniform float uHeroFade;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vH2LocalPos;
        ${B_}`).replace("#include <dithering_fragment>",`
        vec3 gV = normalize(vViewPosition);
        vec3 gN = normalize(normal);
        vec3 gI = -gV;
        vec3 gX = normalize(vec3(gV.z, 0.0, -gV.x));
        vec3 gY = cross(gV, gX);
        vec2 gUv = vec2(dot(gX, gN), dot(gY, gN)) * 0.49 + 0.5;

        // 3-Channel Chromatic Dispersion (R/G/B refractive indices) + Mirror Reflection
        vec3 reflDir = reflect(gI, gN);
        vec3 refrR = refract(gI, gN, 1.0 / 1.46);
        vec3 refrG = refract(gI, gN, 1.0 / 1.52);
        vec3 refrB = refract(gI, gN, 1.0 / 1.59);
        if (dot(refrG, refrG) < 0.001) refrG = reflDir;
        if (dot(refrR, refrR) < 0.001) refrR = refrG;
        if (dot(refrB, refrB) < 0.001) refrB = refrG;

        vec3 envRefr = vec3(
          studioPrismEnv(refrR, uTime).r,
          studioPrismEnv(refrG, uTime).g,
          studioPrismEnv(refrB, uTime).b
        );
        vec3 envRefl = studioPrismEnv(reflDir, uTime + 0.8);

        vec2 cShift = vec2(0.034 * sin(uTime * 0.65 + uPointer.x), 0.034 * cos(uTime * 0.55 + uPointer.y));
        vec3 prismCol = vec3(
          texture2D(uMatcapPrism, clamp(gUv + cShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(gUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(gUv - cShift, 0.02, 0.98)).b
        );
        vec3 crystalCol = texture2D(uMatcapCrystal, clamp(gUv, 0.02, 0.98)).rgb;
        vec3 violetCol  = texture2D(uMatcapViolet, clamp(gUv - cShift * 0.6, 0.02, 0.98)).rgb;

        float ndotv = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float schlickF = 0.06 + 0.94 * pow(1.0 - ndotv, 3.2);
        float bevelGlow = smoothstep(0.95, 0.58, ndotv) * smoothstep(0.06, 0.34, ndotv);

        // Multi-light diamond specular glints
        vec3 L1 = normalize(vec3(0.65 + uPointer.x * 0.4, 0.85 + uPointer.y * 0.3, 0.88));
        vec3 L2 = normalize(vec3(-0.75, -0.45, 0.68));
        float spec1 = pow(max(dot(gN, normalize(L1 + gV)), 0.0), 84.0);
        float spec2 = pow(max(dot(gN, normalize(L2 + gV)), 0.0), 56.0);
        float spec = clamp(spec1 + spec2 * 0.78, 0.0, 1.0);

        float gradT = clamp(0.5 + 0.46 * sin(vH2LocalPos.x * 1.15 - vH2LocalPos.y * 0.75 + gN.x * 1.2 - uTime * 0.55 + uPointer.x * 0.6), 0.0, 1.0);
        vec3 flowTint = gradT < 0.5
          ? mix(vec3(0.05, 0.96, 1.00), vec3(0.46, 0.28, 1.00), gradT * 2.0)
          : mix(vec3(0.46, 0.28, 1.00), vec3(0.98, 0.32, 0.90), (gradT - 0.5) * 2.0);

        vec3 refrMix = mix(envRefr, prismCol * 1.15 + flowTint * 0.35, 0.46);
        vec3 reflMix = mix(envRefl, crystalCol * 0.65 + violetCol * 0.55, 0.42);
        vec3 outCol = mix(refrMix, reflMix * 1.35, clamp(schlickF * 0.92 + bevelGlow * 0.35, 0.0, 1.0));
        outCol = mix(outCol, outCol * 0.88, uLightMode * 0.5);
        outCol += vec3(0.95, 0.99, 1.00) * (spec * 1.55 + pow(1.0 - ndotv, 4.2) * mix(0.85, 0.42, uLightMode));

        float glassAlpha = clamp(0.14 + schlickF * 0.82 + bevelGlow * 0.45 + spec * 0.65, 0.14, 0.97) * uHeroFade;
        gl_FragColor = vec4(outCol, glassAlpha);
        #include <dithering_fragment>
        `)},{backMat:s,frontMat:o}}var fT=`
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vTwinkle;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    vTwinkle = 0.55 + 0.45 * sin(uTime * 2.1 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((24.0 + vTwinkle * 18.0) * uPixelRatio * (4.4 / max(-mvPos.z, 1.0)), 12.0, 56.0);
  }
`,dT=`
  precision highp float;
  uniform float uLightMode;
  uniform float uHeroFade;
  varying float vTwinkle;
  varying float vPhase;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float star = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 3.4)
               + exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 3.4)
               + exp(-length(p) * 8.0) * 0.85;
    if (star < 0.03) discard;

    vec3 col = mix(vec3(0.42, 0.98, 1.0), vec3(0.98, 0.58, 0.96), fract(vPhase * 1.7));
    col = mix(col, vec3(1.0), clamp(star * 0.72, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(star * vTwinkle * mix(0.88, 0.42, uLightMode) * uHeroFade, 0.0, 1.0));
  }
`;function pT(r,e,t,i){let n=new vr((()=>{let w=new Kn;return w.moveTo(-1.28,-.82),w.lineTo(-.92,-.82),w.lineTo(-.92,-.15),w.lineTo(-.4,-.15),w.lineTo(-.4,-.82),w.lineTo(-.06,-.82),w.lineTo(-.06,.82),w.lineTo(-.4,.82),w.lineTo(-.4,.16),w.lineTo(-.92,.16),w.lineTo(-.92,.82),w.lineTo(-1.28,.82),w.closePath(),w})(),{depth:.56,bevelEnabled:!0,bevelThickness:.11,bevelSize:.085,bevelOffset:0,bevelSegments:1,curveSegments:12}).toNonIndexed();n.computeVertexNormals(),n.translate(0,0,-.56*.5-.14);let s=new vr((()=>{let w=new Kn;return w.moveTo(-.1,.34),w.bezierCurveTo(.02,.68,.44,.74,.78,.64),w.bezierCurveTo(1.12,.54,1.22,.24,1.12,-.02),w.bezierCurveTo(1.02,-.24,.76,-.4,.38,-.64),w.lineTo(1.18,-.64),w.lineTo(1.18,-.88),w.lineTo(-.16,-.88),w.lineTo(-.16,-.64),w.bezierCurveTo(.28,-.32,.62,-.1,.72,.08),w.bezierCurveTo(.8,.22,.72,.36,.56,.38),w.bezierCurveTo(.38,.4,.26,.3,.2,.16),w.closePath(),w})(),{depth:.54,bevelEnabled:!0,bevelThickness:.1,bevelSize:.075,bevelOffset:0,bevelSegments:2,curveSegments:24});s.translate(0,0,-.54*.5+.24);let o=t.uLightMode.value>.5,a=new mr({color:new it("#e8ffff"),transparent:!0,opacity:o?.1:.24,blending:ci,depthWrite:!1,depthTest:!0}),l=new Mn,c=new Dt(n,r),h=new Dt(s,r);c.renderOrder=2,h.renderOrder=2;let d=new Dt(n,e),f=new Dt(s,e);d.renderOrder=3,f.renderOrder=3;let u=new Jn(new $n(n,32),a),p=new Jn(new $n(s,32),a);u.renderOrder=4,p.renderOrder=4;let g=new Float32Array([-1.28,.82,.22,-1.28,-.82,.22,-.06,.82,.22,.84,.6,.6,1.18,-.88,.6]),m=new Float32Array([0,.26,.52,.16,.74]),_=new $t;_.setAttribute("position",new bt(g,3)),_.setAttribute("aPhase",new bt(m,1));let y=new ii({vertexShader:fT,fragmentShader:dT,uniforms:{uTime:t.uTime,uPixelRatio:{value:i},uLightMode:t.uLightMode,uHeroFade:t.uHeroFade},transparent:!0,depthWrite:!1,blending:ci}),S=new gr(_,y);S.renderOrder=5;let x=new ii({uniforms:{uLightMode:t.uLightMode,uHeroFade:t.uHeroFade},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      precision highp float;
      uniform float uLightMode;
      uniform float uHeroFade;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5);
        float edgeFade = smoothstep(0.5, 0.14, d);
        float g = exp(-d * d * 11.5) * edgeFade;
        vec3 c1 = vec3(0.14, 0.92, 0.96);
        vec3 c2 = vec3(0.54, 0.34, 0.98);
        vec3 c3 = vec3(0.95, 0.38, 0.88);
        vec3 col = vUv.x < 0.5 ? mix(c1, c2, vUv.x * 2.0) : mix(c2, c3, (vUv.x - 0.5) * 2.0);
        gl_FragColor = vec4(col, g * mix(0.32, 0.12, uLightMode) * uHeroFade);
      }
    `,transparent:!0,depthWrite:!1,blending:ci}),b=new Dt(new Hr(8.4,6.2),x);return b.position.z=-1.35,b.renderOrder=0,l.add(b,c,h,d,f,u,p,S),{group:l,edgeFrontMat:a,sparkleMat:y}}var mT=`
  attribute float aU;
  attribute float aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uPhase;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vU;
  varying float vMistWave;

  void main() {
    vU = aU;
    vec3 pos = position;

    // Gentle curl undulation along the volumetric nebula trail
    float curlA = sin(aU * 12.5663 - uTime * 1.15 + uPhase) * 0.14;
    float curlB = cos(aU * 6.28318 + uTime * 0.85 + uPhase) * 0.12;
    pos.y += curlA;
    pos.z += curlB;

    float expand = 1.0 + uScroll * 0.62;
    pos.xy *= expand;

    // Fluid mouse wave ripple
    vec3 toP = pos - uPointer3D;
    float dist = length(toP);
    float push = smoothstep(2.35, 0.0, dist) * uPointerStrength;
    vec3 dir = dist > 0.001 ? toP / dist : vec3(0.0, 1.0, 0.0);
    pos += dir * push * 0.72;

    vMistWave = 0.5 + 0.5 * sin(aU * 18.8495 - uTime * 1.45 + uPhase);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((58.0 + aSeed * 34.0 + vMistWave * 20.0) * uPixelRatio * (4.6 / max(-mvPos.z, 1.0)), 24.0, 132.0);
  }
`,gT=`
  precision highp float;
  uniform float uTime;
  uniform float uPhase;
  uniform float uLightMode;
  uniform float uHeroFade;
  varying float vU;
  varying float vMistWave;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 13.0) * smoothstep(0.5, 0.15, d);

    vec3 cCyan   = vec3(0.10, 0.95, 1.00);
    vec3 cViolet = vec3(0.52, 0.32, 1.00);
    vec3 cMag    = vec3(0.96, 0.32, 0.92);

    float t = fract(vU * 1.4 - uTime * 0.11 + uPhase * 0.25);
    vec3 col = t < 0.5
      ? mix(cCyan, cViolet, t * 2.0)
      : mix(cViolet, cMag, (t - 0.5) * 2.0);

    float alpha = g * (0.055 + vMistWave * 0.025) * mix(1.0, 0.35, uLightMode) * uHeroFade;
    gl_FragColor = vec4(col, alpha);
  }
`;function _T(r,e,t,i,n){let s=new _s(r,!0,"centripetal"),o=280,a=new Float32Array(o*3),l=new Float32Array(o),c=new Float32Array(o),h=new z;for(let p=0;p<o;p++){let g=p/o;s.getPointAt(g,h);let m=e*.16;a[p*3]=h.x+(Math.random()*2-1)*m,a[p*3+1]=h.y+(Math.random()*2-1)*m,a[p*3+2]=h.z+(Math.random()*2-1)*m,l[p]=g,c[p]=Math.random()}let d=new $t;d.setAttribute("position",new bt(a,3)),d.setAttribute("aU",new bt(l,1)),d.setAttribute("aSeed",new bt(c,1));let f=new ii({vertexShader:mT,fragmentShader:gT,uniforms:{uTime:n.uTime,uScroll:n.uScroll,uPhase:{value:t},uPixelRatio:n.uPixelRatio,uPointer3D:n.uPointer3D,uPointerStrength:n.uPointerStrength,uLightMode:n.uLightMode,uHeroFade:n.uHeroFade},transparent:!0,depthWrite:!1,blending:ci}),u=new gr(d,f);return u.renderOrder=i,{mesh:u,curve:s}}var vT=`
  attribute vec3 aTargetB;
  attribute vec3 aTargetC;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uOrbitActive;
  uniform float uOrbitProgress;
  uniform float uPrismActive;
  uniform float uServicesActive;
  uniform float uMorph1;
  uniform float uMorphPrism;
  uniform float uMorph2;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;
  uniform vec2 uRingMouse;

  attribute vec3 aTargetPrism;

  varying float vHue;
  varying float vAlpha;
  varying float vDisp;
  varying float vStar;

  vec3 fastCurl(vec3 p, float t) {
    float x = p.x * 0.68 + t * 0.34;
    float y = p.y * 0.68 - t * 0.26;
    float z = p.z * 0.68 + t * 0.22;
    return vec3(
      sin(y * 1.65 + cos(z * 1.35)),
      cos(z * 1.55 + sin(x * 1.45)),
      sin(x * 1.60 - cos(y * 1.25))
    );
  }

  void main() {
    vec3 pAB = mix(position, aTargetB, uMorph1);
    vec3 pPrism = mix(pAB, aTargetPrism, uMorphPrism);
    vec3 pos = mix(pPrism, aTargetC, uMorph2);

    // Keep central tornado currents upright, lock concentric rings on fixed XZ plane before single tilt
    float radialXZ = length(pos.xz);
    float coreMask = smoothstep(1.52, 0.45, radialXZ) * uOrbitActive;
    float ringMask = smoothstep(1.42, 1.64, radialXZ) * uOrbitActive;

    float spread = mix(1.0 + sin(uScroll * 3.14159) * 0.14, 1.0, max(ringMask, uPrismActive));
    pos *= spread;

    float vortexAngle = (uTime * 0.46 + pos.y * 0.34 + uScroll * 2.0) * coreMask;
    float vcs = cos(vortexAngle);
    float vsn = sin(vortexAngle);
    pos.xz = mat2(vcs, -vsn, vsn, vcs) * pos.xz;
    pos.y *= 1.0 + coreMask * (0.05 + 0.08 * sin(uScroll * 6.28318));

    // Gentle spiraling rotation around crystal prism during Transition stage
    if (uPrismActive > 0.005) {
      float prismWrap = smoothstep(2.45, 0.72, radialXZ) * uPrismActive;
      float pAng = (uTime * 0.24 + pos.y * 0.16) * prismWrap;
      float pcs = cos(pAng);
      float psn = sin(pAng);
      pos.xz = mat2(pcs, -psn, psn, pcs) * pos.xz;
    }

    // Serene horizontal depth current across Services, About & Footer
    float svcFlow = uServicesActive * (1.0 - uPrismActive);
    if (svcFlow > 0.005) {
      pos.x += sin(uTime * 0.28 + aSeed.y * 6.2831 + pos.z * 0.45) * 0.24 * svcFlow;
      pos.y += cos(uTime * 0.22 + aSeed.x * 6.2831 + pos.x * 0.35) * 0.16 * svcFlow;
    }

    float ringGlow = 0.0;
    if (ringMask > 0.001) {
      // 1) Spin cleanly in-plane in sync with card orbit progress
      float ringSpin = -uTime * 0.10 - uOrbitProgress * 0.72;
      float rcs = cos(ringSpin);
      float rsn = sin(ringSpin);
      pos.xz = mat2(rcs, -rsn, rsn, rcs) * pos.xz;

      // 2) Coherent gentle curve deflection on mouse motion (no chaotic scatter/jitter)
      float mAmp = length(uRingMouse);
      float thetaR = atan(pos.z, pos.x);
      float mouseAng = atan(uRingMouse.y, uRingMouse.x + 0.0001);
      float bend = sin(thetaR - mouseAng) * (mAmp * 0.14) * ringMask;
      pos.y += bend;
      pos.xz *= 1.0 + cos(thetaR - mouseAng) * (mAmp * 0.022) * ringMask;
      ringGlow = mAmp * 0.45 * ringMask;

      // 3) Fixed rock-steady cosmic tilt aligned with the real card orbit diagonal
      float tX = 0.34 * ringMask;
      float cX = cos(tX); float sX = sin(tX);
      pos.yz = mat2(cX, -sX, sX, cX) * pos.yz;
      float tZ = -0.34 * ringMask;
      float cZ = cos(tZ); float sZ = sin(tZ);
      pos.xy = mat2(cZ, -sZ, sZ, cZ) * pos.xy;
    }

    float stageCurl = mix(0.028, 0.045, uPrismActive);
    float calmCurl = mix(0.16 + 0.11 * sin(uTime * 0.55 + aSeed.x * 6.2831), 0.068, uServicesActive);
    float curlAmp = mix(calmCurl, mix(stageCurl, 0.0, ringMask), max(uOrbitActive, uPrismActive));
    pos += fastCurl(pos + aSeed * 1.45, uTime + aSeed.y * 4.0) * curlAmp;

    // Fluid mouse wave ripple + tangential swirl (vortex & prism ribbons; rings use coherent harmonic bend above)
    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float zWeight = smoothstep(4.2, 0.0, abs(pos.z - uPointer3D.z));
    float influence = smoothstep(2.35, 0.0, distXY) * mix(0.65, 1.0, zWeight) * uPointerStrength;
    vec2 dirXY = distXY > 0.0001 ? toXY / distXY : vec2(0.0, 1.0);
    vec2 perpXY = vec2(-dirXY.y, dirXY.x);
    float wave = 0.72 + 0.28 * sin(distXY * 4.5 - uTime * 5.2);
    float dispScale = mix(mix(mix(1.0, 0.55, uServicesActive), 0.78, uPrismActive), 0.0, ringMask);
    pos.xy += (dirXY * 0.92 + perpXY * 0.68) * influence * wave * dispScale * (0.55 + aSeed.z * 0.70);
    pos.z += influence * 0.34 * dispScale * sin(distXY * 3.0 - uTime * 4.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float isStar = step(0.84, aSeed.x);
    float baseSize = (0.82 + aSeed.x * 1.42 + isStar * 2.0 + coreMask * 0.45 + ringMask * 0.42 + uPrismActive * 0.22 + uServicesActive * 0.12 + influence * 1.6) * uPointScale;
    gl_PointSize = clamp(baseSize * uPixelRatio * (5.0 / max(-mvPos.z, 1.0)), 1.0, 13.5);

    vHue = fract(aSeed.y * 0.58 + pos.y * 0.14 + uScroll * 0.28 + influence * 0.25);
    vAlpha = clamp(0.52 + aSeed.z * 0.44 + coreMask * 0.18 + ringMask * 0.18 + uPrismActive * 0.28 + influence * 0.30, 0.24, 1.0);
    vDisp = clamp(influence + ringGlow, 0.0, 1.2);
    vStar = isStar;
  }
`,xT=`
  precision highp float;
  uniform float uLightMode;
  uniform float uHeroFade;
  uniform float uOrbitActive;
  uniform float uPrismActive;
  uniform float uServicesActive;
  uniform vec3 uOrbitTint;
  uniform vec3 uServiceTint;
  varying float vHue;
  varying float vAlpha;
  varying float vDisp;
  varying float vStar;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    float soft = pow(1.0 - d * 2.0, 2.2);
    float crossFlare = exp(-abs(c.x) * 18.0) * exp(-abs(c.y) * 5.0)
                     + exp(-abs(c.y) * 18.0) * exp(-abs(c.x) * 5.0);
    float shape = mix(soft, max(soft, crossFlare * 0.85), vStar);

    vec3 cCyan   = vec3(0.14, 0.96, 1.00);
    vec3 cViolet = vec3(0.56, 0.40, 1.00);
    vec3 cPink   = vec3(0.95, 0.36, 0.94);

    vec3 col = vHue < 0.5
      ? mix(cCyan, cViolet, vHue * 2.0)
      : mix(cViolet, cPink, (vHue - 0.5) * 2.0);

    col = mix(col, uOrbitTint, 0.64 * uOrbitActive);
    col = mix(col, uServiceTint, 0.52 * uServicesActive);
    col = mix(col, vec3(0.98, 0.99, 1.0), shape * (0.42 + vStar * 0.38) + vDisp * 0.35);
    float vis = max(0.32, max(uHeroFade, max(uOrbitActive, max(uPrismActive * 0.96, uServicesActive * 0.64))));
    float a = shape * vAlpha * mix(0.95, 0.54, uLightMode) * vis;
    gl_FragColor = vec4(col, a);
  }
`,yT=`
  attribute float aPhase;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uScroll;
  uniform float uOrbitActive;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;

    // Straight upright helical rotation around Y
    float hNorm = clamp((pos.y + 4.6) / 9.2, 0.0, 1.0);
    float angle = uTime * 0.48 + aPhase + hNorm * 3.4 + uScroll * 1.8;
    float cs = cos(angle * 0.32);
    float sn = sin(angle * 0.32);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    pos.y *= 0.90 + uOrbitActive * 0.26 + uScroll * 0.16;

    // Fluid XY-focused mouse wave ripple + tangential swirl
    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float push = smoothstep(2.6, 0.0, distXY) * uPointerStrength;
    vec2 dirXY = distXY > 0.001 ? toXY / distXY : vec2(0.0, 1.0);
    vec2 perpXY = vec2(-dirXY.y, dirXY.x);
    float wave = 0.72 + 0.28 * sin(distXY * 4.2 - uTime * 4.6);
    pos.xy += (dirXY * 0.62 + perpXY * 0.48) * push * wave * (0.65 + aSeed * 0.55);
    pos.z += push * 0.25 * sin(distXY * 3.0 - uTime * 3.6);

    vT = fract(hNorm * 1.5 - uTime * 0.18 + aPhase * 0.16);
    vBoost = push;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((32.0 + aSize * 62.0) * uPixelRatio * (4.8 / max(-mvPos.z, 1.0)), 18.0, 120.0);
  }
`,ST=`
  precision highp float;
  uniform float uOrbitActive;
  uniform vec3 uOrbitTint;
  uniform float uLightMode;
  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    if (uOrbitActive < 0.01) discard;
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 11.5) * smoothstep(0.5, 0.10, d);
    vec3 cCyan   = vec3(0.14, 0.96, 1.00);
    vec3 cViolet = vec3(0.54, 0.34, 1.00);
    vec3 cMag    = vec3(0.95, 0.34, 0.92);

    vec3 col = vT < 0.5
      ? mix(cCyan, cViolet, vT * 2.0)
      : mix(cViolet, cMag, (vT - 0.5) * 2.0);
    col = mix(col, uOrbitTint, 0.68);
    col += vec3(0.95, 0.98, 1.0) * g * (0.34 + vBoost * 0.24);

    float alpha = g * (0.115 + vSeed * 0.055 + vBoost * 0.045) * uOrbitActive * mix(1.0, 0.34, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`;function G_(r,e=2.8,t=.03,i=.22,n=.6){let s=[];for(let a=0;a<=48;a++){let l=a/48,c=(l*2-1)*4.6,h=Math.abs(c)/4.6,d=i+n*Math.pow(h,1.45)+t*Math.sin(l*6+r),f=l*Math.PI*2*e+r;s.push(new z(Math.cos(f)*d,c,Math.sin(f)*d))}return new _s(s,!1,"centripetal")}function MT(r,e){let t=e?800:1150,i=new Float32Array(t*3),n=new Float32Array(t),s=new Float32Array(t),o=new Float32Array(t),a=[{phase:0,turns:2.6,wobble:.025,waist:.18,flare:.5},{phase:1.047,turns:2.9,wobble:.03,waist:.21,flare:.56},{phase:2.094,turns:2.7,wobble:.028,waist:.2,flare:.54},{phase:3.141,turns:3,wobble:.035,waist:.24,flare:.62},{phase:4.189,turns:2.6,wobble:.026,waist:.22,flare:.58},{phase:5.236,turns:2.8,wobble:.032,waist:.28,flare:.68}],l=a.map(p=>G_(p.phase,p.turns,p.wobble,p.waist,p.flare)),c=new z,h=Math.floor(t*.78);for(let p=0;p<t;p++){let g=p%l.length,m=p<h,_=m?p/h:Math.random();l[g].getPointAt(_,c);let y=m?.04+.035*Math.abs(c.y/4.6):.18+.16*Math.abs(c.y/4.6);i[p*3]=c.x+(Math.random()*2-1)*y,i[p*3+1]=c.y+(Math.random()*2-1)*(m?.03:.12),i[p*3+2]=c.z+(Math.random()*2-1)*y,n[p]=a[g].phase,s[p]=Math.random(),o[p]=m?.22+Math.random()*.26:.58+Math.random()*.34}let d=new $t;d.setAttribute("position",new bt(i,3)),d.setAttribute("aPhase",new bt(n,1)),d.setAttribute("aSeed",new bt(s,1)),d.setAttribute("aSize",new bt(o,1));let f=new ii({vertexShader:yT,fragmentShader:ST,uniforms:{uTime:r.uTime,uScroll:r.uScroll,uOrbitActive:r.uOrbitActive,uOrbitTint:r.uOrbitTint,uPixelRatio:r.uPixelRatio,uPointer3D:r.uPointer3D,uPointerStrength:r.uPointerStrength,uLightMode:r.uLightMode},transparent:!0,depthWrite:!1,blending:ci}),u=new gr(d,f);return u.position.set(0,0,-1.15),u.renderOrder=1,u.visible=!1,u}function bT(r){let e=new Float32Array(r*3),t=new z,i=0,n=Math.floor(r*.54),s=[{phase:0,turns:2.6,wobble:.025,waist:.18,flare:.5},{phase:1.047,turns:2.9,wobble:.03,waist:.21,flare:.56},{phase:2.094,turns:2.7,wobble:.028,waist:.2,flare:.54},{phase:3.141,turns:3,wobble:.035,waist:.24,flare:.62},{phase:4.189,turns:2.6,wobble:.026,waist:.22,flare:.58},{phase:5.236,turns:2.8,wobble:.032,waist:.28,flare:.68}],o=Math.floor(n/s.length);s.forEach((h,d)=>{let f=d===s.length-1?n-i:o,u=G_(h.phase,h.turns,h.wobble,h.waist,h.flare);for(let p=0;p<f;p++){let g=Math.random();u.getPointAt(g,t);let m=Math.pow(Math.random(),2.6)*.085,_=Math.random()*Math.PI*2;e[i*3]=t.x+Math.cos(_)*m,e[i*3+1]=t.y+(Math.random()-.5)*.04,e[i*3+2]=t.z+Math.sin(_)*m,i++}});let a=Math.floor(r*.12);for(let h=0;h<a;h++){let d=(Math.random()*2-1)*4.6,f=Math.abs(d)/4.6,u=(.14+.55*Math.pow(f,1.3))*Math.pow(Math.random(),.7),p=Math.random()*Math.PI*2;e[i*3]=Math.cos(p)*u,e[i*3+1]=d,e[i*3+2]=Math.sin(p)*u,i++}let l=r-i;for([{share:.21,r:1.66,band:.045,start:.35,span:4.85,thickY:.018},{share:.25,r:2.16,band:.055,start:2.1,span:5.2,thickY:.022},{share:.24,r:2.7,band:.065,start:3.95,span:4.95,thickY:.025},{share:.16,r:3.26,band:.075,start:.9,span:4.45,thickY:.028}].forEach(h=>{let d=Math.floor(l*h.share);for(let f=0;f<d;f++){let u=Math.max(0,Math.min(1,.5+(Math.random()-.5)*Math.pow(Math.random(),.22))),p=h.start+u*h.span,g=(Math.random()<.5?-1:1)*Math.pow(Math.random(),2.2)*h.band,m=h.r+g;e[i*3]=Math.cos(p)*m,e[i*3+1]=(Math.random()-.5)*h.thickY,e[i*3+2]=Math.sin(p)*m,i++}});i<r;){let h=Math.random()*Math.PI*2,d=1.6+Math.random()*1.75;e[i*3]=Math.cos(h)*d,e[i*3+1]=(Math.random()-.5)*.04,e[i*3+2]=Math.sin(h)*d,i++}return e}function wT(r){let e=new Float32Array(r*3),t=Math.floor(r*.42);for(let i=0;i<r;i++)if(i<t){let n=i%2===0,s=Math.random()*2-1,o=(Math.random()-.5)*.65,a=s*5.6,l=n?1.15-s*.42+Math.sin(s*2.4)*.32:-1.18-s*.38-Math.cos(s*2.2)*.3,c=Math.exp(-a*a*.35)*(n?.34:-.34);e[i*3]=a,e[i*3+1]=l+o+c,e[i*3+2]=-1.25-Math.random()*1.35}else e[i*3]=(Math.random()*2-1)*6.2,e[i*3+1]=(Math.random()*2-1)*3.6,e[i*3+2]=-.9-Math.random()*2.1;return e}var TT=`
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,AT=`
  precision highp float;
  uniform float uTime;
  uniform float uPrismActive;
  uniform float uLightMode;
  uniform vec2 uPointer;

  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    if (uPrismActive < 0.005) discard;
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(vViewPos);
    float ndotv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndotv, 1.65);
    float scan = 0.92 + 0.08 * sin(vLocalPos.y * 24.0 - uTime * 3.2);

    vec3 hL = normalize(vec3(0.45 + uPointer.x * 0.45, 0.72 + uPointer.y * 0.30, 0.85));
    float hSpec = pow(max(abs(dot(N, normalize(hL + V))), 0.0), 36.0);

    vec3 cCyan   = vec3(0.28, 0.96, 1.00);
    vec3 cViolet = vec3(0.64, 0.46, 1.00);
    vec3 cMag    = vec3(0.96, 0.44, 0.94);
    float grad = clamp(0.5 + 0.45 * sin(vLocalPos.x * 1.8 + vLocalPos.y * 1.4 - uTime * 0.7 + uPointer.x), 0.0, 1.0);
    vec3 holoCol = grad < 0.5
      ? mix(cCyan, cViolet, grad * 2.0)
      : mix(cViolet, cMag, (grad - 0.5) * 2.0);

    vec3 coreWhite = vec3(0.92, 0.98, 1.00);
    vec3 col = mix(holoCol, coreWhite, 0.48 + 0.36 * fresnel) + vec3(0.88, 0.98, 1.00) * (fresnel * 0.62 + hSpec * 0.55);
    float alpha = (0.15 + fresnel * 0.76 + hSpec * 0.25) * scan * uPrismActive * mix(1.0, 0.72, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`,ET=`
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,CT=`
  precision highp float;
  uniform float uTime;
  uniform float uPrismActive;
  uniform float uLightMode;
  uniform vec2 uPointer;

  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    if (uPrismActive < 0.005) discard;
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8);

    // Sleek semi-transparent smoked obsidian glass with focused internal caustic reflection pool
    vec3 baseCol = mix(vec3(0.018, 0.028, 0.068), vec3(0.14, 0.16, 0.24), uLightMode);
    float radial = dot(vLocalPos.xz, vLocalPos.xz);
    float caustic = exp(-radial * 6.4) * smoothstep(-1.42, -1.24, vLocalPos.y);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.4 - radial * 2.5 + uPointer.x);

    vec3 causticCol = mix(vec3(0.18, 0.94, 1.00), vec3(0.84, 0.38, 0.96), clamp(0.5 + 0.4 * sin(vLocalPos.x * 2.2 + uTime * 0.5), 0.0, 1.0));
    vec3 rimCol = mix(vec3(0.32, 0.90, 1.00), vec3(0.68, 0.44, 1.00), 0.45);

    vec3 col = baseCol + causticCol * caustic * 0.92 * pulse + rimCol * fresnel * 0.85;
    float alpha = clamp(0.30 + fresnel * 0.56 + caustic * 0.28, 0.0, 0.92) * uPrismActive;
    gl_FragColor = vec4(col, alpha);
  }
`,RT=`
  attribute float aPhase;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPrismActive;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;
    float hNorm = clamp((pos.y + 1.8) / 3.9, 0.0, 1.0);
    float ang = uTime * 0.26 + aPhase + hNorm * 1.8;
    float cs = cos(ang);
    float sn = sin(ang);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float push = smoothstep(2.4, 0.0, distXY) * uPointerStrength;
    vec2 dirXY = distXY > 0.001 ? toXY / distXY : vec2(0.0, 1.0);
    pos.xy += dirXY * push * 0.34;

    vT = fract(hNorm * 1.4 - uTime * 0.16 + aPhase * 0.18);
    vBoost = push;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((26.0 + aSeed * 36.0) * uPixelRatio * (4.6 / max(-mvPos.z, 1.0)), 12.0, 74.0);
  }
`,PT=`
  precision highp float;
  uniform float uPrismActive;
  uniform float uLightMode;
  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    if (uPrismActive < 0.005) discard;
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 8.8) * smoothstep(0.5, 0.06, d);
    vec3 cCyan   = vec3(0.16, 0.96, 1.00);
    vec3 cViolet = vec3(0.56, 0.36, 1.00);
    vec3 cMag    = vec3(0.95, 0.36, 0.92);

    vec3 col = vT < 0.5
      ? mix(cCyan, cViolet, vT * 2.0)
      : mix(cViolet, cMag, (vT - 0.5) * 2.0);
    col += vec3(0.94, 0.98, 1.00) * g * (0.24 + vBoost * 0.22);

    float alpha = g * (0.038 + vSeed * 0.020 + vBoost * 0.032) * uPrismActive * mix(1.0, 0.34, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`;function IT(r,e,t,i){let n=`
    vec3 prismJewelEnv(vec3 dir, float t, vec2 ptr) {
      vec3 d = normalize(dir + vec3(ptr.x * 0.24, ptr.y * 0.16, 0.0));
      float sCyan1   = pow(max(0.0, dot(d, normalize(vec3(-0.78, 0.52, 0.36)))), 6.5);
      float sCyan2   = pow(max(0.0, dot(d, normalize(vec3(0.55, -0.68, 0.48)))), 7.5);
      float sViolet  = pow(max(0.0, dot(d, normalize(vec3(0.76, 0.38, -0.44)))), 5.0);
      float sMagenta = pow(max(0.0, dot(d, normalize(vec3(-0.36, -0.80, -0.42)))), 6.0);
      float keyStrip = pow(max(0.0, dot(d, normalize(vec3(0.32, 0.84, 0.46)))), 24.0);
      float razorKey = pow(max(0.0, dot(d, normalize(vec3(-0.42, 0.78, 0.48)))), 48.0);

      float ripple = 0.5 + 0.5 * sin(d.x * 4.2 + d.y * 3.1 - t * 0.75);
      vec3 col = vec3(0.05, 0.98, 1.00) * (sCyan1 * 2.05 + sCyan2 * 1.48);
      col += vec3(0.54, 0.24, 1.00) * sViolet * (1.20 + 0.38 * ripple);
      col += vec3(1.00, 0.26, 0.88) * sMagenta * (1.30 + 0.35 * (1.0 - ripple));
      col += vec3(0.92, 0.98, 1.00) * (keyStrip * 1.65 + razorKey * 2.15);
      return col;
    }
  `,s=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vPrismLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPrismLocal = position;`)},o=new xr({matcap:e,side:li,transparent:!0,depthWrite:!1,blending:ci});o.customProgramCacheKey=()=>"prism-refract-back",o.onBeforeCompile=c=>{c.uniforms.uMatcapPrism={value:e},c.uniforms.uMatcapViolet={value:t},c.uniforms.uTime=i.uTime,c.uniforms.uPrismActive=i.uPrismActive,c.uniforms.uLightMode=i.uLightMode,c.uniforms.uPointer=i.uPointer,s(c),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${n}`).replace("#include <dithering_fragment>",`
        vec3 bV = normalize(vViewPosition);
        vec3 bN = normalize(normal);
        vec3 bI = -bV;

        vec3 rR = refract(bI, -bN, 1.0 / 1.38);
        vec3 rG = refract(bI, -bN, 1.0 / 1.54);
        vec3 rB = refract(bI, -bN, 1.0 / 1.72);
        if (dot(rG, rG) < 0.001) rG = reflect(bI, -bN);
        if (dot(rR, rR) < 0.001) rR = rG;
        if (dot(rB, rB) < 0.001) rB = rG;

        vec3 envRefract = vec3(
          prismJewelEnv(rR, uTime, uPointer).r,
          prismJewelEnv(rG, uTime, uPointer).g,
          prismJewelEnv(rB, uTime, uPointer).b
        );

        vec3 bX = normalize(vec3(bV.z, 0.0, -bV.x));
        vec3 bY = cross(bV, bX);
        vec2 bUv = vec2(dot(bX, bN), dot(bY, bN)) * 0.49 + 0.5;
        vec2 bShift = vec2(0.048 * sin(uTime * 0.55 + uPointer.x), 0.048 * cos(uTime * 0.48 + uPointer.y));
        vec3 bPrism = vec3(
          texture2D(uMatcapPrism, clamp(bUv + bShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(bUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(bUv - bShift, 0.02, 0.98)).b
        );
        vec3 bViolet = texture2D(uMatcapViolet, clamp(bUv - bShift * 0.6, 0.02, 0.98)).rgb;

        float bNdotV = clamp(abs(dot(bN, bV)), 0.0, 1.0);
        float bFacet = pow(1.0 - bNdotV, 1.30);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));
        float grad = clamp(0.5 + 0.48 * sin(vPrismLocal.x * 1.5 - vPrismLocal.y * 0.9 + bN.x * 1.2 - uTime * 0.45), 0.0, 1.0);
        vec3 causticTint = grad < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), grad * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (grad - 0.5) * 2.0);

        vec3 backCol = envRefract * (0.85 + capBoost * 0.55) + mix(bPrism, bViolet, 0.34) * 0.52 + causticTint * (0.32 + bFacet * 0.62 + capBoost * 0.42);
        float backAlpha = clamp((0.06 + centerClear * 0.20) + bFacet * 0.62 + capBoost * 0.32, 0.06, 0.88) * mix(1.0, 0.42, uLightMode) * uPrismActive;
        gl_FragColor = vec4(backCol, backAlpha);
        #include <dithering_fragment>
        `)};let a=new xr({matcap:t,side:li,transparent:!0,depthWrite:!1,blending:ci});a.customProgramCacheKey=()=>"prism-refract-inner",a.onBeforeCompile=c=>{c.uniforms.uMatcapPrism={value:e},c.uniforms.uMatcapViolet={value:t},c.uniforms.uTime=i.uTime,c.uniforms.uPrismActive=i.uPrismActive,c.uniforms.uLightMode=i.uLightMode,c.uniforms.uPointer=i.uPointer,s(c),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${n}`).replace("#include <dithering_fragment>",`
        vec3 iV = normalize(vViewPosition);
        vec3 iN = normalize(normal);
        vec3 iI = -iV;

        vec3 irR = refract(iI, -iN, 1.0 / 1.34);
        vec3 irG = refract(iI, -iN, 1.0 / 1.54);
        vec3 irB = refract(iI, -iN, 1.0 / 1.76);
        if (dot(irG, irG) < 0.001) irG = reflect(iI, -iN);
        if (dot(irR, irR) < 0.001) irR = irG;
        if (dot(irB, irB) < 0.001) irB = irG;

        vec3 innerEnv = vec3(
          prismJewelEnv(irR, uTime + 1.1, -uPointer * 0.6).r,
          prismJewelEnv(irG, uTime + 1.1, -uPointer * 0.6).g,
          prismJewelEnv(irB, uTime + 1.1, -uPointer * 0.6).b
        );

        vec3 iX = normalize(vec3(iV.z, 0.0, -iV.x));
        vec3 iY = cross(iV, iX);
        vec2 iUv = vec2(dot(iX, iN), dot(iY, iN)) * 0.49 + 0.5;
        vec2 iShift = vec2(0.056 * cos(uTime * 0.52 - uPointer.x), 0.056 * sin(uTime * 0.46 + uPointer.y));
        vec3 iPrism = vec3(
          texture2D(uMatcapPrism, clamp(iUv + iShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(iUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(iUv - iShift, 0.02, 0.98)).b
        );
        vec3 iViolet = texture2D(uMatcapViolet, clamp(iUv + iShift * 0.5, 0.02, 0.98)).rgb;

        float iNdotV = clamp(abs(dot(iN, iV)), 0.0, 1.0);
        float iFacet = pow(1.0 - iNdotV, 1.45);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));
        float igrad = clamp(0.5 + 0.48 * cos(vPrismLocal.y * 1.4 + vPrismLocal.x * 1.2 + iN.y - uTime * 0.5), 0.0, 1.0);
        vec3 iCaustic = igrad < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), igrad * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (igrad - 0.5) * 2.0);

        vec3 innerCol = innerEnv * (0.65 + capBoost * 0.80) + mix(iPrism, iViolet, 0.48) * 0.44 + iCaustic * (0.26 + capBoost * 0.74 + iFacet * 0.48);
        float innerAlpha = clamp((0.03 + centerClear * 0.14) + capBoost * 0.46 + iFacet * 0.44, 0.03, 0.76) * centerClear * mix(1.0, 0.36, uLightMode) * uPrismActive;
        gl_FragColor = vec4(innerCol, innerAlpha);
        #include <dithering_fragment>
        `)};let l=new xr({matcap:r,side:bn,transparent:!0,depthWrite:!1});return l.customProgramCacheKey=()=>"prism-refract-front",l.onBeforeCompile=c=>{c.uniforms.uMatcapCrystal={value:r},c.uniforms.uMatcapPrism={value:e},c.uniforms.uMatcapViolet={value:t},c.uniforms.uTime=i.uTime,c.uniforms.uPrismActive=i.uPrismActive,c.uniforms.uLightMode=i.uLightMode,c.uniforms.uPointer=i.uPointer,s(c),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMatcapCrystal;
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${n}`).replace("#include <dithering_fragment>",`
        vec3 gV = normalize(vViewPosition);
        vec3 gN = normalize(normal);
        vec3 gI = -gV;
        vec3 gX = normalize(vec3(gV.z, 0.0, -gV.x));
        vec3 gY = cross(gV, gX);
        vec2 gUv = vec2(dot(gX, gN), dot(gY, gN)) * 0.49 + 0.5;

        vec3 reflDir = reflect(gI, gN);
        vec3 refrR = refract(gI, gN, 1.0 / 1.38);
        vec3 refrG = refract(gI, gN, 1.0 / 1.54);
        vec3 refrB = refract(gI, gN, 1.0 / 1.72);
        if (dot(refrG, refrG) < 0.001) refrG = reflDir;
        if (dot(refrR, refrR) < 0.001) refrR = refrG;
        if (dot(refrB, refrB) < 0.001) refrB = refrG;

        vec3 envRefr = vec3(
          prismJewelEnv(refrR, uTime, uPointer).r,
          prismJewelEnv(refrG, uTime, uPointer).g,
          prismJewelEnv(refrB, uTime, uPointer).b
        );
        vec3 envRefl = prismJewelEnv(reflDir, uTime + 0.5, uPointer);

        vec2 cShift = vec2(0.044 * sin(uTime * 0.6 + uPointer.x), 0.044 * cos(uTime * 0.5 + uPointer.y));
        vec3 prismCol = vec3(
          texture2D(uMatcapPrism, clamp(gUv + cShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(gUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(gUv - cShift, 0.02, 0.98)).b
        );
        vec3 crystalCol = texture2D(uMatcapCrystal, clamp(gUv, 0.02, 0.98)).rgb;
        vec3 violetCol  = texture2D(uMatcapViolet, clamp(gUv - cShift * 0.6, 0.02, 0.98)).rgb;

        float ndotv = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float schlickF = 0.04 + 0.96 * pow(1.0 - ndotv, 2.75);
        float facetRim = smoothstep(0.93, 0.42, ndotv);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));

        vec3 L1 = normalize(vec3(0.60 + uPointer.x * 0.55, 0.85 + uPointer.y * 0.40, 0.88));
        vec3 L2 = normalize(vec3(-0.75 + uPointer.x * 0.25, -0.35, 0.70));
        vec3 L3 = normalize(vec3(-0.35 + uPointer.x * 0.65, 0.92 + uPointer.y * 0.25, 0.52));
        vec3 L4 = normalize(vec3(0.82 - uPointer.x * 0.45, -0.58 + uPointer.y * 0.30, 0.55));
        float spec1 = pow(max(dot(gN, normalize(L1 + gV)), 0.0), 140.0);
        float spec2 = pow(max(dot(gN, normalize(L2 + gV)), 0.0), 84.0);
        float spec3 = pow(max(dot(gN, normalize(L3 + gV)), 0.0), 115.0);
        float spec4 = pow(max(dot(gN, normalize(L4 + gV)), 0.0), 92.0);
        float prismBar = pow(clamp(1.0 - abs(gN.x - uPointer.x * 0.42), 0.0, 1.0), 22.0) * smoothstep(0.28, 0.86, facetRim);
        float spec = clamp(spec1 + spec2 * 0.82 + spec3 * 0.72 + spec4 * 0.68 + prismBar * 0.65, 0.0, 1.38);

        float gradT = clamp(0.5 + 0.45 * sin(vPrismLocal.x * 1.2 - vPrismLocal.y * 0.7 + gN.x * 1.1 - uTime * 0.5 + uPointer.x * 0.7), 0.0, 1.0);
        vec3 flowTint = gradT < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), gradT * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (gradT - 0.5) * 2.0);
        vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (ndotv * 1.28 + vPrismLocal.y * 0.34 + uPointer.x * 0.38 + vec3(0.0, 0.28, 0.58)));

        vec3 refrMix = mix(envRefr, prismCol * 1.22 + flowTint * 0.38 + rainbow * (0.34 * facetRim + 0.24 * capBoost), 0.52);
        vec3 reflMix = mix(envRefl, crystalCol * 0.74 + violetCol * 0.62 + rainbow * 0.28, 0.46);
        vec3 outCol = mix(refrMix, reflMix * 1.48, clamp(schlickF * 0.94 + facetRim * 0.38, 0.0, 1.0));
        outCol = mix(outCol, outCol * 0.88, uLightMode * 0.5);

        vec3 fresnelRimTint = mix(vec3(0.32, 0.98, 1.00), vec3(1.00, 0.36, 0.90), clamp(0.5 + 0.5 * gN.y, 0.0, 1.0));
        outCol += vec3(0.97, 0.99, 1.00) * (spec * 2.05) + mix(vec3(0.92, 0.98, 1.00), fresnelRimTint, 0.45) * pow(1.0 - ndotv, 3.0) * mix(1.05, 0.46, uLightMode);

        // Ultra-clear center window so sleek etched H2 shines inside deep faceted crystal
        float glassAlpha = clamp((0.04 + centerClear * 0.10) + schlickF * 0.88 + facetRim * 0.38 + capBoost * 0.24 + spec * 0.68, 0.04, 0.98) * uPrismActive;
        gl_FragColor = vec4(outCol, glassAlpha);
        #include <dithering_fragment>
        `)},{backMat:o,innerMat:a,frontMat:l}}function LT(){let i=[[-.27,.32],[.27,.32],[.43,.16],[.43,-.16],[.27,-.32],[-.27,-.32],[-.43,-.16],[-.43,.16]],n=[{y:-1.16,sx:.5,sz:.5},{y:-.88,sx:.94,sz:.94},{y:-.1,sx:1,sz:1},{y:.9,sx:.96,sz:.96},{y:1.24,sx:.54,sz:.54}],s=[0,-1.34,0],o=[0,1.68,0],a=n.map(f=>i.map(([u,p])=>[u*f.sx,f.y,p*f.sz])),l=[],c=(f,u,p)=>{l.push(f[0],f[1],f[2],u[0],u[1],u[2],p[0],p[1],p[2])},h=i.length;for(let f=0;f<h;f++){let u=(f+1)%h;c(s,a[0][u],a[0][f]);for(let p=0;p<a.length-1;p++){let g=a[p][f],m=a[p][u],_=a[p+1][u],y=a[p+1][f];c(g,m,_),c(g,_,y)}c(a[4][f],a[4][u],o)}let d=new $t;return d.setAttribute("position",new bt(new Float32Array(l),3)),d.computeVertexNormals(),d}function DT(r,e,t,i){let{backMat:n,innerMat:s,frontMat:o}=IT(r,e,t,i),a=LT(),l=new Dt(a,n);l.renderOrder=1;let c=new Dt(a,s);c.scale.set(.74,.86,.7),c.rotation.y=.16,c.renderOrder=1;let h=new Dt(a,o);h.renderOrder=3;let d=i.uLightMode.value>.5,f=new mr({color:new it("#e6fbff"),transparent:!0,opacity:d?.03:.095,blending:ci,depthWrite:!1,depthTest:!0}),u=new Jn(new $n(a,34),f);u.renderOrder=4;let p=new vr((()=>{let k=new Kn;return k.moveTo(-.78,-.92),k.lineTo(-.6,-.92),k.lineTo(-.6,-.06),k.lineTo(-.2,-.06),k.lineTo(-.2,-.92),k.lineTo(-.02,-.92),k.lineTo(-.02,.92),k.lineTo(-.2,.92),k.lineTo(-.2,.08),k.lineTo(-.6,.08),k.lineTo(-.6,.92),k.lineTo(-.78,.92),k.closePath(),k})(),{depth:.2,bevelEnabled:!0,bevelThickness:.026,bevelSize:.016,bevelSegments:1});p.translate(0,.02,-.1);let g=new vr((()=>{let k=new Kn;return k.moveTo(-.04,.32),k.bezierCurveTo(.06,.62,.4,.68,.68,.58),k.bezierCurveTo(.92,.48,.96,.22,.86,-.02),k.bezierCurveTo(.76,-.26,.52,-.44,.18,-.74),k.lineTo(.88,-.74),k.lineTo(.88,-.92),k.lineTo(-.08,-.92),k.lineTo(-.08,-.74),k.bezierCurveTo(.32,-.38,.58,-.18,.68,.04),k.bezierCurveTo(.76,.22,.7,.4,.5,.44),k.bezierCurveTo(.3,.46,.18,.34,.12,.18),k.closePath(),k})(),{depth:.2,bevelEnabled:!0,bevelThickness:.026,bevelSize:.016,bevelSegments:1,curveSegments:24});g.translate(0,.02,-.02);let m=new ii({vertexShader:TT,fragmentShader:AT,uniforms:{uTime:i.uTime,uPrismActive:i.uPrismActive,uLightMode:i.uLightMode,uPointer:i.uPointer},transparent:!0,depthWrite:!1,side:wn,blending:ci}),_=new mr({color:new it("#9bf8ff"),transparent:!0,opacity:d?.1:.26,blending:ci,depthWrite:!1}),y=new Mn,S=new Dt(p,m),x=new Dt(g,m);S.renderOrder=2,x.renderOrder=2;let b=new Jn(new $n(p,30),_),w=new Jn(new $n(g,30),_);b.renderOrder=2,w.renderOrder=2,y.add(S,x,b,w),y.scale.set(.24,.29,.26),y.position.set(0,.08,0);let v=new Mn;v.add(l,c,y,h,u);let M=new Kn,P=.54,E=.03;M.moveTo(-P+E,-P),M.lineTo(P-E,-P),M.lineTo(P,-P+E),M.lineTo(P,P-E),M.lineTo(P-E,P),M.lineTo(-P+E,P),M.lineTo(-P,P-E),M.lineTo(-P,-P+E),M.closePath();let L=new vr(M,{depth:.11,bevelEnabled:!0,bevelThickness:.014,bevelSize:.016,bevelSegments:1});L.rotateX(-Math.PI/2),L.translate(0,-1.46,0);let N=new ii({vertexShader:ET,fragmentShader:CT,uniforms:{uTime:i.uTime,uPrismActive:i.uPrismActive,uLightMode:i.uLightMode,uPointer:i.uPointer},transparent:!0,depthWrite:!0,side:bn}),G=new Dt(L,N);G.rotation.y=.34,G.renderOrder=1;let I=new mr({color:new it("#88ecff"),transparent:!0,opacity:d?.06:.18,blending:ci,depthWrite:!1}),V=new Jn(new $n(L,24),I);V.rotation.y=.34,V.renderOrder=2;let H=new ii({uniforms:{uPrismActive:i.uPrismActive,uLightMode:i.uLightMode},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      precision highp float;
      uniform float uPrismActive;
      uniform float uLightMode;
      varying vec2 vUv;
      void main() {
        if (uPrismActive < 0.005) discard;
        float d = length(vUv - 0.5);
        float g = exp(-d * d * 12.0) * smoothstep(0.5, 0.12, d);
        vec3 c1 = vec3(0.14, 0.94, 1.00);
        vec3 c2 = vec3(0.56, 0.36, 1.00);
        vec3 c3 = vec3(0.95, 0.38, 0.90);
        vec3 col = vUv.x < 0.5 ? mix(c1, c2, vUv.x * 2.0) : mix(c2, c3, (vUv.x - 0.5) * 2.0);
        gl_FragColor = vec4(col, g * mix(0.42, 0.16, uLightMode) * uPrismActive);
      }
    `,transparent:!0,depthWrite:!1,blending:ci}),U=new Dt(new Hr(4.4,2.5),H);U.rotation.x=-Math.PI/2,U.position.y=-1.52,U.renderOrder=0;let j=new Mn;return j.add(U,G,V,v),j.visible=!1,{group:j,obeliskPivot:v,holoGroup:y,prismEdgeMat:f,holoEdgeMat:_,plinthEdgeMat:I}}function NT(r){let e=new Float32Array(r*3),t=Math.floor(r*.78),i=2;for(let n=0;n<r;n++)if(n<t){let s=n%i,o=Math.random(),a=-1.75+o*3.85,l=.68+.58*Math.sin(o*Math.PI*.9),c=o*Math.PI*2*2.15+s*Math.PI,h=(Math.random()-.5)*.035,d=(Math.random()-.5)*.14;e[n*3]=Math.cos(c)*(l+h),e[n*3+1]=a+d,e[n*3+2]=Math.sin(c)*(l+h)}else{let s=n%2,o=(Math.random()*2-1)*5.2,a=(Math.random()-.5)*.28,l=s===0?.56*Math.sin(o*.5):-.42*Math.cos(o*.44);e[n*3]=o,e[n*3+1]=l+a,e[n*3+2]=-.85-Math.random()*1.55}return e}function FT(r,e){let t=e?280:440,i=new Float32Array(t*3),n=new Float32Array(t),s=new Float32Array(t),o=Math.floor(t*.72);for(let h=0;h<t;h++){if(h<o){let d=h%2,f=h/o,u=-1.65+f*3.75,p=.74+.54*Math.sin(f*Math.PI*.88),g=f*Math.PI*2*2.2+d*3.14159;i[h*3]=Math.cos(g)*p+(Math.random()*2-1)*.08,i[h*3+1]=u+(Math.random()*2-1)*.06,i[h*3+2]=Math.sin(g)*p+(Math.random()*2-1)*.08,n[h]=d*3.14159}else{let d=h%2,f=(h-o)/Math.max(1,t-o)*10.2-5.1;i[h*3]=f,i[h*3+1]=(d===0?.58*Math.sin(f*.52):-.42*Math.cos(f*.45))+(Math.random()-.5)*.24,i[h*3+2]=-1.05-Math.random()*.9,n[h]=d*1.57}s[h]=Math.random()}let a=new $t;a.setAttribute("position",new bt(i,3)),a.setAttribute("aPhase",new bt(n,1)),a.setAttribute("aSeed",new bt(s,1));let l=new ii({vertexShader:RT,fragmentShader:PT,uniforms:{uTime:r.uTime,uPrismActive:r.uPrismActive,uPixelRatio:r.uPixelRatio,uPointer3D:r.uPointer3D,uPointerStrength:r.uPointerStrength,uLightMode:r.uLightMode},transparent:!0,depthWrite:!1,blending:ci}),c=new gr(a,l);return c.renderOrder=1,c.visible=!1,c}function OT(r,e,t){let i=Math.floor(e*.85),n=Math.floor(i/r.length),s=new Float32Array(e*3),o=new z,a=0;r.forEach((u,p)=>{let g=p===r.length-1?i-a:n,m=Math.floor(g*.45),_=g-m,y=[{n:m,r:.045},{n:_,r:.22}];for(let S of y){let x=new Ea(u.curve,110,S.r,6,!0);x.rotateX(u.rot[0]),x.rotateY(u.rot[1]),x.rotateZ(u.rot[2]);let b=new Dt(x,new ms),w=new Wa(b).build();for(let v=0;v<S.n;v++)w.sample(o),s[a*3]=o.x,s[a*3+1]=o.y+t,s[a*3+2]=o.z,a++;x.dispose(),b.material.dispose()}});let l=e-a,c=new Aa(3.4,2),h=new Dt(c,new ms),d=new Wa(h).build(),f=1.6;for(let u=0;u<l;u++){d.sample(o);let p=Math.hypot(o.x/1.35,o.y);if(p<f){let g=f/Math.max(p,.2);o.x*=g,o.y*=g}o.z>-.15&&(o.z-=.75),s[a*3]=o.x,s[a*3+1]=o.y+t,s[a*3+2]=o.z,a++}return c.dispose(),h.material.dispose(),s}function Mp(r,e,t,i,n){let s=[];for(let a=0;a<40;a++){let l=a/40*Math.PI*2,c=Math.cos(l)*r+Math.sin(l*2+n)*.09,h=Math.sin(l)*e+Math.cos(l*2+n)*.08+Math.cos(l)*i,d=Math.sin(l*2+n*.5)*t;s.push(new z(c,h,d))}return s}var bp=document.getElementById("scene-canvas"),z_=document.getElementById("scene-poster");function UT(){if(!bp)return;let r=window.matchMedia("(max-width: 768px)").matches||navigator.maxTouchPoints>0&&window.innerWidth<=900,e=Math.min(window.devicePixelRatio||1,r?1.5:2),t=r?12800:26e3,i;try{i=new Uh({canvas:bp,antialias:!r,alpha:!0,powerPreference:"high-performance",stencil:!1,depth:!0})}catch{document.documentElement.classList.add("no-webgl");return}i.setPixelRatio(e),i.setSize(window.innerWidth,window.innerHeight,!1),i.setClearColor(new it("#050507"),0);let n=new ua,s=new Bi(r?52:44,window.innerWidth/window.innerHeight,.1,55);s.position.set(0,.08,r?6.65:5.45);let o=new Ra,a=ve=>{let oe=o.load(ve);return oe.colorSpace=Ui,oe},l=a("assets/matcaps/crystal-glass.webp"),c=a("assets/matcaps/prismatic-holo.webp"),h=a("assets/matcaps/iridescent-violet.webp"),d=()=>!1,f=new it(window.H2ActiveService?.hex||"#22d3ee"),u=f.clone(),p={uTime:{value:0},uScroll:{value:0},uHeroFade:{value:1},uOrbitActive:{value:0},uOrbitProgress:{value:0},uPrismActive:{value:0},uServicesActive:{value:0},uOrbitTint:{value:st.activeTint},uServiceTint:{value:f},uPixelRatio:{value:e},uLightMode:{value:d()?1:0},uPointer:{value:new be(0,0)},uPointer3D:{value:new z(10,10,0)},uPointerStrength:{value:0},uRingMouse:{value:new be(0,0)}},{backMat:g,frontMat:m}=uT(l,c,h,p),{group:_,edgeFrontMat:y,sparkleMat:S}=pT(g,m,p,e),x=r?.8:.72,b=r?.6:.72;_.position.set(0,x,0),_.scale.setScalar(b),n.add(_);let v=[{pts:Mp(2.25,.86,1.15,.34,0),width:.56,phase:0,order:1,rot:[.3,.22,-.34]},{pts:Mp(2.55,1.05,1.32,-.28,2.1),width:.68,phase:2.1,order:4,rot:[-.24,-.18,.3]},{pts:Mp(1.92,.72,.96,.24,4.2),width:.44,phase:4.2,order:1,rot:[.38,-.24,.42]}].map(ve=>{let oe=_T(ve.pts,ve.width,ve.phase,ve.order,p);return oe.mesh.position.y=x,oe.mesh.rotation.set(ve.rot[0],ve.rot[1],ve.rot[2]),n.add(oe.mesh),{mesh:oe.mesh,curve:oe.curve,rot:ve.rot}}),M=OT(v,t,x*.55),P=bT(t),E=NT(t),L=wT(t),N=MT(p,r);n.add(N);let G=DT(l,c,h,p);n.add(G.group);let I=FT(p,r);n.add(I);let V=new Float32Array(t*3);for(let ve=0;ve<t;ve++)V[ve*3]=Math.random(),V[ve*3+1]=Math.random(),V[ve*3+2]=Math.random();let H=new $t;H.setAttribute("position",new bt(M,3)),H.setAttribute("aTargetB",new bt(P,3)),H.setAttribute("aTargetPrism",new bt(E,3)),H.setAttribute("aTargetC",new bt(L,3)),H.setAttribute("aSeed",new bt(V,3));let U={uTime:p.uTime,uScroll:p.uScroll,uHeroFade:p.uHeroFade,uOrbitActive:p.uOrbitActive,uOrbitProgress:p.uOrbitProgress,uPrismActive:p.uPrismActive,uServicesActive:p.uServicesActive,uOrbitTint:p.uOrbitTint,uServiceTint:p.uServiceTint,uMorph1:{value:0},uMorphPrism:{value:0},uMorph2:{value:0},uPixelRatio:{value:e},uPointScale:{value:r?.94:1},uPointer3D:p.uPointer3D,uPointerStrength:p.uPointerStrength,uRingMouse:p.uRingMouse,uLightMode:p.uLightMode},j=new ii({vertexShader:vT,fragmentShader:xT,uniforms:U,transparent:!0,depthWrite:!1,blending:ci}),k=new gr(H,j);k.position.y=x*.45,k.renderOrder=2,n.add(k);let C={scroll:0,heroProgress:0,morph1:0,morphPrism:0,morph2:0,pointerNdc:new be(0,0),pointerTarget3D:new z(0,0,0),pointerActive:0},q={presence:0,progress:0,enter:0,exit:0},we=document.querySelector(".prism-caption-wrap");Qe.create({trigger:"main",start:"top top",end:"bottom bottom",scrub:!0,onUpdate(ve){C.scroll=ve.progress}}),Qe.create({trigger:"#hero",start:"top top",end:"bottom top",scrub:!0,onUpdate(ve){C.heroProgress=ve.progress,C.morph1=Fs.utils.clamp(0,1,ve.progress/.85)},onLeave(){C.heroProgress=1,C.morph1=1},onLeaveBack(){C.heroProgress=0,C.morph1=0}}),Qe.create({trigger:"#prism-transition",start:"top 98%",end:"top 25%",scrub:!0,onUpdate(ve){C.morphPrism=ve.progress},onLeave(){C.morphPrism=1},onLeaveBack(){C.morphPrism=0}}),Qe.create({trigger:"#prism-transition",start:"top 86%",end:"bottom 36%",scrub:!0,onUpdate(ve){let oe=ve.progress,Ue=Ee=>{let K=Math.max(0,Math.min(1,Ee));return K*K*(3-2*K)};q.progress=oe,oe<.24?(q.enter=Ue(oe/.24),q.exit=0,q.presence=q.enter):oe>.6?(q.enter=1,q.exit=Ue((oe-.6)/.4),q.presence=1-q.exit):(q.enter=1,q.exit=0,q.presence=1)},onLeave(){q.presence=0,q.exit=1,q.enter=1},onLeaveBack(){q.presence=0,q.exit=0,q.enter=0}}),Qe.create({trigger:"#services",start:"top 98%",end:"top 28%",scrub:!0,onUpdate(ve){C.morph2=ve.progress},onLeave(){C.morph2=1},onLeaveBack(){C.morph2=0}}),window.addEventListener("h2:service",ve=>{ve.detail?.hex&&u.set(ve.detail.hex)});let ze=ve=>{let oe=ve.touches?ve.touches[0].clientX:ve.clientX,Ue=ve.touches?ve.touches[0].clientY:ve.clientY,Ee=oe/window.innerWidth*2-1,K=-(Ue/window.innerHeight)*2+1;C.pointerNdc.set(Ee,K),C.pointerTarget3D.set(Ee*(r?2.6:3.6),K*2.3,-.8),C.pointerActive=1};window.addEventListener("pointermove",ze,{passive:!0}),window.addEventListener("touchmove",ze,{passive:!0}),window.addEventListener("pointerleave",()=>{C.pointerActive=0},{passive:!0});let J=window.innerWidth,fe=window.innerHeight;window.addEventListener("resize",()=>{let ve=window.innerWidth,oe=window.innerHeight,Ue=ve<=768;if(Ue&&ve===J&&Math.abs(oe-fe)<160)return;J=ve,fe=oe;let Ee=Math.min(window.devicePixelRatio||1,Ue?1.5:2);i.setPixelRatio(Ee),i.setSize(ve,oe,!1),s.fov=Ue?52:44,s.aspect=ve/oe,s.position.z=Ue?6.65:5.45,s.updateProjectionMatrix(),p.uPixelRatio.value=Ee,U.uPixelRatio.value=Ee,S.uniforms.uPixelRatio.value=Ee,_.scale.setScalar(Ue?.6:.72)},{passive:!0});let Te=!1;document.addEventListener("visibilitychange",()=>{Te=document.hidden});let Pe=new Ia,me=!1,De=()=>{if(requestAnimationFrame(De),Te)return;let ve=Math.min(Pe.getDelta(),.05),oe=Pe.elapsedTime*(Tl?.15:1);p.uTime.value=oe,p.uScroll.value=C.scroll,p.uPointer.value.lerp(C.pointerNdc,ve*5.5),p.uPointer3D.value.lerp(C.pointerTarget3D,ve*6.5),C.pointerActive=Math.max(0,C.pointerActive-ve*1.8);let Ue=C.pointerActive>p.uPointerStrength.value?5:4;p.uPointerStrength.value=un.lerp(p.uPointerStrength.value,C.pointerActive,Math.min(1,ve*Ue));let Ee=C.pointerNdc.x*C.pointerActive,K=C.pointerNdc.y*C.pointerActive,ce=C.pointerActive>.05?4.8:4.2;p.uRingMouse.value.x=un.lerp(p.uRingMouse.value.x,Ee,Math.min(1,ve*ce)),p.uRingMouse.value.y=un.lerp(p.uRingMouse.value.y,K,Math.min(1,ve*ce)),U.uMorph1.value=C.morph1,U.uMorphPrism.value=C.morphPrism,U.uMorph2.value=C.morph2;let ae=C.scroll,B=Fs.utils.clamp(0,1,C.heroProgress/.75),he=B*B*(3-2*B),qe=Math.max(0,1-he);p.uHeroFade.value=qe,p.uOrbitActive.value=un.lerp(p.uOrbitActive.value,st.orbitPresence,ve*6.5),p.uOrbitProgress.value=st.currentProgress,p.uPrismActive.value=un.lerp(p.uPrismActive.value,q.presence,ve*6.5),p.uServicesActive.value=un.lerp(p.uServicesActive.value,C.morph2,ve*5.2),f.lerp(u,Math.min(1,ve*3.4));let Oe=d(),ke=qe>.005;_.visible=ke,y.opacity=(Oe?.1:.24)*qe;let Ke=p.uOrbitActive.value>.01;N.visible=Ke,Ke&&(N.position.z=-1.15,N.rotation.y=oe*.16+st.currentProgress*.55);let et=window.innerWidth<=768,F=p.uPrismActive.value,ot=F>.005;if(G.group.visible=ot,I.visible=ot,ot){let Ie=et?.28:.24,Ye=(1-q.enter)*-.38,R=q.exit*.58,T=-((1-q.enter)*1.15+q.exit*2.85),W=(et?.74:.85)*(.86+q.enter*.14)*(1-q.exit*.44);G.group.position.set(0,Ie+Ye+R+Math.sin(oe*.65)*.03,T),G.group.scale.setScalar(W),G.obeliskPivot.rotation.y=.22+Math.sin(oe*.42)*.14+(q.progress-.5)*.75+q.exit*.65+C.pointerNdc.x*.42,G.obeliskPivot.rotation.x=.04+C.pointerNdc.y*.14,G.holoGroup.rotation.y=-G.obeliskPivot.rotation.y*.52+Math.sin(oe*.6)*.06,G.prismEdgeMat.opacity=(Oe?.03:.095)*F,G.holoEdgeMat.opacity=(Oe?.1:.26)*F,G.plinthEdgeMat.opacity=(Oe?.06:.18)*F,I.position.set(0,Ie+Ye+R,T*.45)}we&&(we.style.opacity=Math.min(1,F*1.18).toFixed(3),we.style.transform=`translate3d(0, ${((1-F)*12).toFixed(1)}px, 0)`),Lu(C.pointerNdc.x,C.pointerNdc.y,ve);let Je=et?.8:.72,$e=et?.6:.72;ke&&(_.rotation.y=.38+Math.sin(oe*.45)*.14+ae*Math.PI*1.15+C.pointerNdc.x*.32,_.rotation.x=.08+Math.cos(oe*.36)*.05+C.pointerNdc.y*.18-ae*.15,_.position.y=Je+Math.sin(oe*.8)*.05+he*.45,_.position.z=-he*5.6,_.scale.setScalar($e*(1-he*.42))),v.forEach((Ie,Ye)=>{if(Ie.mesh.visible=ke,!ke)return;let R=Ye%2===0?1:-1;Ie.mesh.position.y=Je+he*.25,Ie.mesh.position.z=-he*3.2,Ie.mesh.rotation.z=Ie.rot[2]+R*(oe*.09+ae*.95),Ie.mesh.rotation.y=Ie.rot[1]+R*(oe*.06)+C.pointerNdc.x*.15,Ie.mesh.rotation.x=Ie.rot[0]+Math.sin(oe*.22+Ye)*.05+C.pointerNdc.y*.12}),k.position.y=Je*.45*qe+(et?.28:.24)*p.uPrismActive.value,k.position.z=un.lerp(un.lerp(-he*1.2,-1.15,p.uOrbitActive.value),-.45,p.uPrismActive.value);let pe=Math.max(0,1-p.uOrbitActive.value-p.uPrismActive.value-p.uServicesActive.value);k.rotation.y=(-oe*.065+ae*Math.PI*.75+C.pointerNdc.x*.14)*pe+C.pointerNdc.x*.06*p.uServicesActive.value,k.rotation.x=(Math.sin(oe*.18)*.08+C.pointerNdc.y*.1)*pe+C.pointerNdc.y*.04*p.uServicesActive.value;let ut=1-Math.max(p.uOrbitActive.value,p.uPrismActive.value)*.52;s.position.x=un.lerp(s.position.x,C.pointerNdc.x*.36*ut,ve*3),s.position.y=un.lerp(s.position.y,.08+C.pointerNdc.y*.24*ut,ve*3),s.lookAt(0,.12,0),i.render(n,s),me||(me=!0,bp.classList.add("is-ready"),z_&&z_.classList.add("is-hidden"))};De()}UT();})();
